#!/usr/bin/env python3
"""Line timings of one clip, measured on its final WAV files (README §3), into video/src/clips/timing/clipNN.json.

    python3 scripts/vo_timing.py 7

Voiced segments come from ffmpeg `silencedetect` (README: −35 dB, 0.28 s). Each line boundary is placed with word
timestamps from `raw-vo/words/` (made by vo_words.py: the transcript is aligned to the scenario text letter by letter)
and snapped to the nearest pause; with word timestamps the finer pauses (−40 dB, 0.12 s) are used, because some
paragraph breaks in the voice are only ~0.2 s.
Without word timestamps it falls back to a text-length estimate. Every boundary is printed for checking.
Frames are at 30 fps; `start` is the first voiced frame (floor), `end` the last (ceil).
"""
import json, math, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from clip_text import clip  # noqa: E402

VIDEO = os.path.join(HERE, '..')
FPS = 30


def duration(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)


def segments(path, noise='-35dB', d=0.28):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', f'silencedetect=noise={noise}:d={d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    starts = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', out)]
    ends = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', out)]
    total = duration(path)
    sil = list(zip(starts, ends + [total] * (len(starts) - len(ends))))
    segs, t = [], 0.0
    for s, e in sil:
        if s > t + 0.02:
            segs.append([t, s])
        t = e
    if t < total - 0.02:
        segs.append([t, total])
    return segs, total


def weight(text):
    # spoken length ~ letters; tone tags are not spoken
    return max(1, len(re.sub(r'\[[^\]]*\]|[^\w]', '', text)))


def group(segs, texts):
    """Split `segs` into len(texts) consecutive groups (DP). Each cut between lines should fall where the elapsed time
    matches the elapsed share of the text (cumulative, so errors do not drift); longer pauses are mildly preferred."""
    n, k = len(texts), len(segs)
    if k == n:
        return [[i] for i in range(k)]
    if k < n:
        sys.exit(f'only {k} voiced segments for {n} lines: listen to the file, a line boundary has no pause')
    W = [weight(t) for t in texts]
    cum = [sum(W[: i + 1]) / sum(W) for i in range(n)]
    t0, span = segs[0][0], segs[-1][1] - segs[0][0]
    # position of a cut after segment j: middle of the pause that follows it
    pos = [((segs[j][1] + segs[j + 1][0]) / 2 - t0) / span for j in range(k - 1)]
    gap = [segs[j + 1][0] - segs[j][1] for j in range(k - 1)]
    INF = float('inf')
    best = [[INF] * k for _ in range(n)]  # best[i][j]: line i ends with segment j
    back = [[0] * k for _ in range(n)]
    for j in range(k):
        best[0][j] = 0 if n == 1 else (1000 * (pos[j] - cum[0]) ** 2 - 0.3 * math.log(gap[j] + 1e-3) if j < k - 1 else INF)
    for i in range(1, n):
        for j in range(i, k):
            if i < n - 1 and j == k - 1:
                continue
            here = 0 if i == n - 1 else 1000 * (pos[j] - cum[i]) ** 2 - 0.3 * math.log(gap[j] + 1e-3)
            if i == n - 1 and j != k - 1:
                continue
            for s in range(i - 1, j):
                c = best[i - 1][s] + here
                if c < best[i][j]:
                    best[i][j], back[i][j] = c, s
    ends, j = [], k - 1
    for i in range(n - 1, -1, -1):
        ends.append(j)
        j = back[i][j]
    ends = ends[::-1]
    out, s = [], 0
    for e in ends:
        out.append(list(range(s, e + 1)))
        s = e + 1
    return out



DIAC = re.compile('[\u064B-\u0652\u0670\u0654\u0655\u200c\u200d]')


def norm(text):
    """Letters only, for aligning the transcript to the scenario: no tone tags, diacritics, half-spaces or punctuation."""
    text = re.sub(r'\[[^\]]*\]', ' ', text)
    text = DIAC.sub('', text)
    text = text.translate(str.maketrans({'ي': 'ی', 'ك': 'ک', 'ۀ': 'ه', 'ة': 'ه', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ؤ': 'و'}))
    return ''.join(ch for ch in text.lower() if ch.isalnum())


def word_times(path):
    """Per-letter times of the transcript: [(letter, time)]."""
    if not os.path.exists(path):
        return None
    out = []
    for w in json.load(open(path, encoding='utf-8')):
        letters = norm(w['w'])
        for i, ch in enumerate(letters):
            out.append((ch, w['start'] + (w['end'] - w['start']) * i / max(1, len(letters))))
    return out


def starts_from_words(texts, letters):
    """Estimated start time of each text, from the letter alignment."""
    import difflib
    scen, owner = [], []
    for i, t in enumerate(texts):
        for ch in norm(t):
            scen.append(ch)
            owner.append(i)
    trans = [c for c, _ in letters]
    sm = difflib.SequenceMatcher(None, scen, trans, autojunk=False)
    m = {}
    for a, b, size in sm.get_matching_blocks():
        for k in range(size):
            m[a + k] = b + k
    span = letters[-1][1] - letters[0][1]
    per = span / max(1, len(trans))
    starts, pos = [], 0
    for i, t in enumerate(texts):
        first = pos
        k = first
        while k < len(scen) and owner[k] == i and k not in m:
            k += 1
        if k < len(scen) and owner[k] == i:
            starts.append(letters[m[k]][1] - (k - first) * per)
        else:
            starts.append(None)
        pos += len(norm(t))
    return starts


def group_by_words(segs, texts, letters):
    """Groups of segments per line, each line starting at the segment start nearest its word-aligned start."""
    est = starts_from_words(texts, letters)
    cuts, prev = [0], 0
    for i in range(1, len(texts)):
        t = est[i]
        options = range(prev + 1, len(segs) - (len(texts) - 1 - i))
        if t is None:
            return None, est
        j = min(options, key=lambda j: abs(segs[j][0] - t))
        cuts.append(j)
        prev = j
    cuts.append(len(segs))
    return [list(range(cuts[i], cuts[i + 1])) for i in range(len(texts))], est


def main(n):
    c = clip(n)
    body = os.path.join(VIDEO, 'public', 'vo', f'clip{n:02d}-fa.wav')
    outro = os.path.join(VIDEO, 'public', 'vo', f'clip{n:02d}-outro-fa.wav')
    segs, total = segments(body)
    texts = [l['text'] for l in c['lines']]
    words = word_times(os.path.join(VIDEO, 'raw-vo', 'words', f'clip{n:02d}-body.json'))
    est = [None] * len(texts)
    groups = None
    if words:
        # ElevenLabs sometimes leaves only ~0.2 s between paragraphs, under README's d=0.28: with word timestamps the
        # boundaries are chosen among the finer pauses (−40 dB, 0.12 s), each next to its word-aligned line start.
        segs, total = segments(body, '-40dB', 0.12)
        groups, est = group_by_words(segs, texts, words)
    if groups is None:
        groups = group(segs, texts)
        print('  (no word timestamps: boundaries estimated from text length — check them)')
    lines = []
    for l, g, e in zip(c['lines'], groups, est):
        a, b = segs[g[0]][0], segs[g[-1]][1]
        lines.append({'id': l['id'], 'start': math.floor(a * FPS), 'end': math.ceil(b * FPS), 'text': l['text']})
        flag = '' if e is None or abs(e - a) < 0.5 else f'   ! words say {e:.2f} s'
        print(f"{l['id']:>4}  {a:6.2f}–{b:6.2f} s  frames {lines[-1]['start']:>4}–{lines[-1]['end']:<4}  ({len(g)} segment{'s' if len(g) > 1 else ''}){flag}")
    voice_frames = math.ceil(total * FPS)
    body_frames = voice_frames + 30
    osegs, ototal = segments(outro)
    of = [{'start': math.floor(a * FPS), 'end': math.ceil(b * FPS)} for a, b in osegs]
    # Rows tick with the outro narration, as in clip 01: row 1 at 30, row 2 six frames after the second clause
    # starts, the button one frame after «بزن بریم» starts (the voice starts at outro frame 6). The clause starts come
    # from the pauses when there are three, otherwise from the word timestamps.
    if len(of) >= 3:
        c2, c3 = of[1]['start'], of[-1]['start']
    else:
        ow = word_times(os.path.join(VIDEO, 'raw-vo', 'words', f'clip{n:02d}-outro.json'))
        # clause 1 up to the first comma, clause 2 up to the full stop, then «بزن بریم!»
        parts = re.split(r'(?<=،) |(?<=\.) ', c['outro'], maxsplit=2)
        st = starts_from_words(parts, ow) if ow and len(parts) == 3 else [None, None, None]
        if st[1] is None or st[2] is None:
            sys.exit('outro: cannot place the clauses (no pauses, no word timestamps)')
        # snap «بزن بریم» to the last segment start if one is near
        c2 = round(st[1] * FPS)
        c3 = min([s['start'] for s in of] + [round(st[2] * FPS)], key=lambda v: abs(v - st[2] * FPS)) if of else round(st[2] * FPS)
        print(f'  outro clauses from words: «و …» at frame {c2}, «بزن بریم» at frame {c3}')
    row2 = 6 + c2 + 6
    button = 6 + c3 + 1
    data = {
        'clip': n,
        'lines': lines,
        'voiceFrames': voice_frames,
        'bodyFrames': body_frames,
        'posterFrame': 75 + body_frames - 30,
        'outro': {'voiceFrames': math.ceil(ototal * FPS), 'segments': of, 'rows': [30, row2], 'button': button},
    }
    print(f'body voice {total:.2f} s → body {body_frames} frames; outro voice {ototal:.2f} s, segments {of}')
    if math.ceil(ototal * FPS) + 59 > 225:
        print(f'  outro voice {math.ceil(ototal * FPS)} frames: the outro grows to {math.ceil(ototal * FPS) + 59} frames (kit outroFrames)')
    os.makedirs(os.path.join(VIDEO, 'src', 'clips', 'timing'), exist_ok=True)
    path = os.path.join(VIDEO, 'src', 'clips', 'timing', f'clip{n:02d}.json')
    json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('wrote', os.path.relpath(path, VIDEO))


if __name__ == '__main__':
    main(int(sys.argv[1]))
