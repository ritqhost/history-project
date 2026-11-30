#!/usr/bin/env python3
"""Get word times from the voice file (INSTRUCTIONS 0b item 40).

Why: Claude cannot download a speech model on its machine. Your computer can.
Claude needs the real start time of each sentence to put the voice at the
right place in the video. Silence length alone is not good enough (tested).

Run (in project-bundle/audio/):
    pip install faster-whisper
    python3 transcribe.py voice_ban2.m4a

Output: voice_ban2.words.json (same folder). Push it with git. Do not edit it.

Options (environment): MODEL=medium|large-v3  DEVICE=cpu|cuda  COMPUTE=int8|float16
Default = CPU, int8, medium model (about 3 to 6 minutes for 7 minutes of voice).
"""
import json
import os
import sys

from faster_whisper import WhisperModel

src = sys.argv[1] if len(sys.argv) > 1 else 'voice_ban2.m4a'
base = os.path.splitext(src)[0]
model = WhisperModel(
    os.environ.get('MODEL', 'medium'),
    device=os.environ.get('DEVICE', 'cpu'),
    compute_type=os.environ.get('COMPUTE', 'int8'),
)
segments, info = model.transcribe(src, language='vi', word_timestamps=True, vad_filter=False)
out = []
for s in segments:
    out.append({
        'start': round(s.start, 3),
        'end': round(s.end, 3),
        'text': s.text.strip(),
        'words': [{'w': w.word.strip(), 'start': round(w.start, 3), 'end': round(w.end, 3)} for w in (s.words or [])],
    })
    print(f'{s.start:7.2f} {s.end:7.2f}  {s.text.strip()[:70]}')
with open(base + '.words.json', 'w', encoding='utf-8') as f:
    json.dump({'file': src, 'duration': info.duration, 'segments': out}, f, ensure_ascii=False, indent=1)
print('written', base + '.words.json', 'segments', len(out))
