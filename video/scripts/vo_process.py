#!/usr/bin/env python3
"""Turn a raw ElevenLabs voice file into the final narration WAV (README §3), processing it once.

    python3 scripts/vo_process.py raw.mp3 public/vo/clip07-fa.wav

1. Decode once to 48 kHz mono float.
2. Every pause between words longer than 0.6 s is shortened to 0.45 s (the owner does not want long pauses);
   the silence before the first word is cut to 0.05 s and after the last word to 0.15 s.
3. One pass of the chain from README §3: high-pass 75 Hz, −2 dB at 220 Hz, +3.5 dB at 3.2 kHz, +1.5 dB at 6 kHz,
   compressor 3.2:1, loudness −15 LUFS (true peak −1.5 dB). No noise reduction, no high-shelf "air".
4. Written as 16-bit PCM WAV.
"""
import subprocess, sys
import numpy as np

SR = 48000
CHAIN = ('highpass=f=75,equalizer=f=220:t=q:w=1.1:g=-2,equalizer=f=3200:t=q:w=0.9:g=3.5,'
         'equalizer=f=6000:t=q:w=1.2:g=1.5,acompressor=threshold=-22dB:ratio=3.2:attack=6:release=110:makeup=3,'
         'loudnorm=I=-15:TP=-1.5:LRA=6')


def silences(x, thresh_db=-35.0, win=0.01):
    """Spans (start, end) in samples where the 10 ms RMS stays under `thresh_db` dBFS."""
    n = int(SR * win)
    frames = len(x) // n
    rms = np.sqrt(np.mean(x[: frames * n].reshape(frames, n) ** 2, axis=1) + 1e-12)
    quiet = 20 * np.log10(rms) < thresh_db
    spans, start = [], None
    for i, q in enumerate(quiet):
        if q and start is None:
            start = i
        if not q and start is not None:
            spans.append((start * n, i * n))
            start = None
    if start is not None:
        spans.append((start * n, len(x)))
    return spans


def main(src, dst, max_gap=0.6, gap=0.45, lead=0.05, tail=0.15):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).copy()
    keep, cursor, cut = [], 0, 0
    sp = silences(x)
    for s, e in sp:
        if s == 0:  # leading silence
            keep.append(x[max(0, e - int(lead * SR)):e] if e > int(lead * SR) else x[:e])
            cursor = e
            cut += max(0, e - int(lead * SR))
            continue
        if e >= len(x):  # trailing silence
            keep.append(x[cursor:s + int(tail * SR)])
            cut += max(0, len(x) - s - int(tail * SR))
            cursor = len(x)
            break
        if (e - s) / SR > max_gap:
            half = int(gap * SR / 2)
            keep.append(x[cursor:s + half])
            keep.append(x[e - half:e])
            cut += (e - s) - 2 * half
            cursor = e
    if cursor < len(x):
        keep.append(x[cursor:])
    y = np.concatenate(keep).astype(np.float32)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', CHAIN, '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s16le', dst], input=y.tobytes(), check=True)
    print(f'{dst}: {len(x) / SR:.2f} s → {len(y) / SR:.2f} s (removed {cut / SR:.2f} s of silence)')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
