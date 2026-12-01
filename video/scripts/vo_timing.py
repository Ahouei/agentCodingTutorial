#!/usr/bin/env python3
"""Line timings of one clip, measured on its final WAV files (README §3), into video/src/clips/timing/clipNN.json.

    python3 scripts/vo_timing.py 7

Voiced segments come from ffmpeg `silencedetect=noise=-35dB:d=0.28`. If there are more segments than scenario lines
(a comma or an ellipsis inside a line), segments are grouped into lines so that the cuts fall on the longest pauses and
each line's share of the time matches its share of the text; the result is printed for checking.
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


def segments(path):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'silencedetect=noise=-35dB:d=0.28', '-f', 'null', '-'], capture_output=True, text=True).stderr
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


def main(n):
    c = clip(n)
    body = os.path.join(VIDEO, 'public', 'vo', f'clip{n:02d}-fa.wav')
    outro = os.path.join(VIDEO, 'public', 'vo', f'clip{n:02d}-outro-fa.wav')
    segs, total = segments(body)
    groups = group(segs, [l['text'] for l in c['lines']])
    lines = []
    for l, g in zip(c['lines'], groups):
        a, b = segs[g[0]][0], segs[g[-1]][1]
        lines.append({'id': l['id'], 'start': math.floor(a * FPS), 'end': math.ceil(b * FPS), 'text': l['text']})
        print(f"{l['id']:>4}  {a:6.2f}–{b:6.2f} s  frames {lines[-1]['start']:>4}–{lines[-1]['end']:<4}  ({len(g)} segment{'s' if len(g) > 1 else ''})")
    voice_frames = math.ceil(total * FPS)
    body_frames = voice_frames + 30
    osegs, ototal = segments(outro)
    of = [{'start': math.floor(a * FPS), 'end': math.ceil(b * FPS)} for a, b in osegs]
    # Rows tick with the outro narration, as in clip 01: row 1 at 30, row 2 six frames after the second clause starts,
    # the button one frame after «بزن بریم» starts (the voice starts at outro frame 6).
    row2 = 6 + of[1]['start'] + 6 if len(of) >= 3 else 88
    button = 6 + of[-1]['start'] + 1 if len(of) >= 3 else 146
    data = {
        'clip': n,
        'lines': lines,
        'voiceFrames': voice_frames,
        'bodyFrames': body_frames,
        'posterFrame': 75 + body_frames - 30,
        'outro': {'voiceFrames': math.ceil(ototal * FPS), 'segments': of, 'rows': [30, row2], 'button': button},
    }
    print(f'body voice {total:.2f} s → body {body_frames} frames; outro voice {ototal:.2f} s, segments {of}')
    if len(of) != 3:
        print(f'  ! outro has {len(of)} voiced segments (expected 3: clause, «و …», «بزن بریم»): check rows/button by ear')
    if 6 + math.ceil(ototal * FPS) + 9 > 225 - 25:
        print('  ! outro voice leaves less than 25 frames of full music inside the 225-frame outro')
    os.makedirs(os.path.join(VIDEO, 'src', 'clips', 'timing'), exist_ok=True)
    path = os.path.join(VIDEO, 'src', 'clips', 'timing', f'clip{n:02d}.json')
    json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('wrote', os.path.relpath(path, VIDEO))


if __name__ == '__main__':
    main(int(sys.argv[1]))
