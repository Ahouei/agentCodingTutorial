#!/usr/bin/env python3
"""Word timestamps of a voice file with faster-whisper (local model), for checking line boundaries.

    <venv>/bin/python scripts/vo_words.py public/vo/clip07-fa.wav raw-vo/words/clip07-body.json

Needs `pip install faster-whisper` in a separate venv (the medium model downloads once). Only used to place line
boundaries; the timings themselves are snapped to the pauses measured by ffmpeg in vo_timing.py.
"""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

src, dst = sys.argv[1], sys.argv[2]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], check=True, capture_output=True).stdout
audio = np.frombuffer(raw, np.float32)
model = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=2)
segs, _ = model.transcribe(audio, language='fa', word_timestamps=True, beam_size=5, vad_filter=False)
words = [{'w': w.word.strip(), 'start': round(w.start, 3), 'end': round(w.end, 3)} for s in segs for w in s.words]
json.dump(words, open(dst, 'w', encoding='utf-8'), ensure_ascii=False)
print(dst, len(words), 'words')
