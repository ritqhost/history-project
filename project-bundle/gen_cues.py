#!/usr/bin/env python3
"""Make the subtitle cues for the final video (INSTRUCTIONS 0b item 32).

Output (all in project-bundle/):
  subtitle_cues.json            list of {"start": frame, "end": frame, "text": "line1\\nline2"}  (absolute frames, 30 fps)
  subtitles/subtitles_FINAL.srt
  subtitles/subtitles_FINAL.ass

Sources:
  - Scenes A to E (S02 to S24): scenes.json (unit length) + cues.json (cue text).
    Timing = same rule as make_subs.py: the cues of a unit share the window
    [unit start + 0.35 s, unit end - 0.25 s], in proportion to their characters.
    Units without text in cues.json are split at a comma near the middle if longer than 80 characters.
  - Scenes F to L (S25 to S51): the exact frame cues in INSTRUCTIONS.md section 6
    (frames are counted from the start of the real scene).
  - S01 (title) and S52 (credits) have no subtitles.

Run:  python3 gen_cues.py
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30

# Real scene lengths in frames (same numbers as REAL_<X>_FRAMES in src/scenes/Real<X>.tsx).
SCENE_FRAMES = {
    'A': 849, 'B': 1206, 'C': 990, 'D': 945, 'E': 1272, 'F': 1260,
    'G': 972, 'H': 1119, 'I': 1131, 'J': 1101, 'K': 1071, 'L': 858,
}
# Item 36 (owner, 2026-11-30: final video under 7:00, preferably under 6:59):
#  - scene A intro plays in 105 instead of 240 frames (A_SKIP = 135 frames less; the intro has no subtitle)
#  - scene L has no credits (S52, 240 frames less; S52 had no subtitle)
#  - SPEED must stay 1.0 (owner, 2026-11-30: "please don't do speed up, it is already fast for our narrator"). INSTRUCTIONS item 37.
#    The code path stays (cue frames are divided by SPEED, written to final_plan.json) but it is OFF. Do NOT change SPEED.
A_SKIP = 135
SPEED = 1.0
ORDER = list(SCENE_FRAMES)
SCENE_START = {}
_t = 0
for _L in ORDER:
    SCENE_START[_L] = _t
    _t += SCENE_FRAMES[_L]
TOTAL_FRAMES = _t  # joined length BEFORE the item 38 cuts (the cue frames below are computed on this timeline)

# Item 38 (owner, 2026-11-30: "2, the content stay the same"): shorter pause between sentences, 0.6 s -> 0.4 s (12 frames).
# CUTS[scene] = list of (start, length): `length` still frames are skipped from the scene timeline at `start`
# (frames on the pre-cut timeline, counted from the scene start). Each cut sits in the still hold at the end of a Beat
# (or just before the end Transition). The same numbers are CUTS_<X> in src/scenes/Real<X>.tsx (they must match).
# Built so far: B (test), C to K (item 41). A and L: not yet.
CUTS = {
    'B': [(226, 6), (403, 6), (607, 6), (803, 5), (1042, 6), (1187, 6)],
    'C': [(719, 6), (970, 6)],
    'D': [(197, 6), (464, 6), (769, 6), (926, 6)],
    'E': [(279, 6), (502, 6), (796, 6), (1104, 6), (1253, 6)],
    'F': [(343, 6), (758, 6), (1006, 6), (1241, 6)],
    'G': [(287, 6), (470, 6), (653, 6), (944, 6)],
    'H': [(266, 6), (490, 6), (665, 6), (874, 6), (1100, 6)],
    'I': [(283, 6), (515, 6), (818, 6), (1112, 6)],
    'J': [(298, 6), (643, 6), (889, 6), (1082, 6)],
    'K': [(413, 6), (623, 6), (1052, 6)],
}
CUT_TOTAL = sum(l for v in CUTS.values() for _, l in v)
NEW_TOTAL_FRAMES = TOTAL_FRAMES - CUT_TOTAL
_GCUTS = sorted((SCENE_START[L] + st, ln) for L, v in CUTS.items() for st, ln in v)  # global, pre-cut timeline


def cut_start(x):
    """Cue START on the pre-cut timeline -> the new timeline (every cut that lies fully before x is removed)."""
    out = x
    for g, ln in _GCUTS:
        if g + ln <= x:
            out -= ln
        elif g < x:
            raise ValueError(f'cue frame {x} lies inside the cut {g}-{g + ln}')
    return out

STOPW = {'của', 'và', 'là', 'các', 'những', 'một', 'trong', 'với', 'để', 'chưa', 'đã', 'được', 'có', 'về', 'cho',
         'tại', 'bị', 'sự', 'việc', 'như', 'thuộc', 'khi', 'nhưng', 'mà', 'nội', 'thắng', 'đặc', 'tình', 'nước',
         'tiếp', 'thế'}


def wrap2(c, maxw=42):
    """Break one cue into two balanced lines when it is long (same idea as make_subs.py)."""
    if len(c) <= maxw:
        return c
    w = c.split(' ')
    best = None
    for i in range(2, len(w) - 1):
        a = ' '.join(w[:i])
        b = ' '.join(w[i:])
        if w[i - 1].lower().strip(',.') in STOPW:
            continue
        sc = abs(len(a) - len(b))
        if best is None or sc < best[0]:
            best = (sc, a, b)
    if best is None:
        return c
    return best[1] + '\n' + best[2]


def cue_text(raw):
    """' / ' in the plan is a manual line break."""
    if ' / ' in raw:
        return raw.replace(' / ', '\n')
    return wrap2(raw)


def split_long(txt):
    """Same split as make_subs.py for a unit without cues and with more than 80 characters."""
    if len(txt) <= 80:
        return [txt]
    mid = len(txt) // 2
    best = None
    for i, ch in enumerate(txt):
        if ch == ',' and abs(i - mid) < len(txt) * 0.25:
            if best is None or abs(i - mid) < abs(best - mid):
                best = i
    if best is None:
        best = txt.rfind(' ', 0, mid)
        while best > 10 and txt[:best].split(' ')[-1].lower().strip(',.') in STOPW:
            best = txt.rfind(' ', 0, best)
    return [txt[:best + 1].strip(), txt[best + 1:].strip()]


# Per-unit cue window (lead, tail) in seconds, instead of the default (0.35, 0.25).
# INSTRUCTIONS item 34 (b): S13 has 176 chars in 10.0 s (18.7 chars/s with the default). It borrows time from the
# end of S12 and the start of S14 (their cues stay under 16.5 chars/s). Negative = starts before / ends after the unit.
UNIT_WINDOW = {'S12': (0.35, 0.50), 'S13': (-0.20, -0.35), 'S14': (0.75, 0.25)}


def cues_a_to_e():
    scenes = json.load(open(os.path.join(HERE, 'scenes.json'), encoding='utf-8'))
    cues = json.load(open(os.path.join(HERE, 'cues.json'), encoding='utf-8'))
    out = []
    t0 = 8.0 - A_SKIP / FPS  # S01 (title) was 8.0 s; the intro now plays in 3.5 s
    limit = SCENE_START['F'] / FPS
    for s in scenes:
        if t0 >= limit - 1e-6:
            break
        parts = cues.get(s['id']) or split_long(s['text'])
        lead, tail = UNIT_WINDOW.get(s['id'], (0.35, 0.25))
        a = t0 + lead
        b = t0 + s['dur'] - tail
        total = sum(len(p.replace(' / ', ' ')) for p in parts)
        cur = a
        for p in parts:
            d = (b - a) * len(p.replace(' / ', ' ')) / total
            out.append({'start': round(cur * FPS), 'end': round((cur + d) * FPS), 'text': cue_text(p), 'unit': s['id']})
            cur += d
        t0 += s['dur']
    return out


def cues_f_to_l():
    md = open(os.path.join(HERE, '..', 'INSTRUCTIONS.md'), encoding='utf-8').read()
    start = md.index('## 6. Plan for real scenes F to L')
    end = md.index('### Sources for the fact cards')
    sec = md[start:end]
    out = []
    letter = None
    unit = None
    for line in sec.splitlines():
        m = re.match(r'### Real scene ([A-L]) =', line)
        if m:
            letter = m.group(1)
            continue
        m = re.match(r'#### (S\d+) \|', line)
        if m:
            unit = m.group(1)
            continue
        m = re.match(r'\s+- (\d+)-(\d+): (.+)$', line)
        if m and letter and unit:
            f0, f1, txt = int(m.group(1)), int(m.group(2)), m.group(3).strip()
            base = SCENE_START[letter]
            out.append({'start': base + f0, 'end': base + f1, 'text': cue_text(txt), 'unit': unit})
    return out


def srt_time(f):
    ms = round(f * 1000 / FPS)
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


def ass_time(f):
    cs = round(f * 100 / FPS)
    h, cs = divmod(cs, 360000)
    m, cs = divmod(cs, 6000)
    s, cs = divmod(cs, 100)
    return f'{h}:{m:02d}:{s:02d}.{cs:02d}'


ASS_HEADER = (
    '[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 2\n\n'
    '[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,'
    'Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\n'
    'Style: Default,Be Vietnam Pro,58,&H00FFFFFF,&H000000FF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,4,1,2,120,120,64,1\n\n'
    '[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n'
)


def main():
    cues = cues_a_to_e() + cues_f_to_l()
    cues.sort(key=lambda c: c['start'])
    problems = []
    for i, c in enumerate(cues):
        if c['end'] <= c['start']:
            problems.append(f"cue {i} ({c['unit']}) has no length: {c['start']}-{c['end']}")
        if i and c['start'] < cues[i - 1]['end'] - 1:
            problems.append(f"cue {i} ({c['unit']}) starts at {c['start']} before the cue before it ends at {cues[i - 1]['end']}")
        if c['end'] > TOTAL_FRAMES:
            problems.append(f"cue {i} ({c['unit']}) ends after the video ({TOTAL_FRAMES})")
    for p in problems:
        print('PROBLEM:', p)

    # item 38: move every cue to the new timeline. The start moves by the cuts before it; the LENGTH of the cue stays
    # (the narrator needs the same time for each sentence, only the pause after it gets shorter).
    for c in cues:
        length = c['end'] - c['start']
        c['start'] = cut_start(c['start'])
        c['end'] = c['start'] + length

    # item 36: the final video is played SPEED times faster, so every cue frame is divided by SPEED
    for c in cues:
        c['start'] = round(c['start'] / SPEED)
        c['end'] = max(c['start'] + 1, round(c['end'] / SPEED))
    frames_out = round(NEW_TOTAL_FRAMES / SPEED)
    json.dump({'speed': SPEED, 'frames_in': NEW_TOTAL_FRAMES, 'frames_out': frames_out},
              open(os.path.join(HERE, 'final_plan.json'), 'w'), indent=1)

    json.dump([{k: c[k] for k in ('start', 'end', 'text')} for c in cues],
              open(os.path.join(HERE, 'subtitle_cues.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    os.makedirs(os.path.join(HERE, 'subtitles'), exist_ok=True)
    with open(os.path.join(HERE, 'subtitles', 'subtitles_FINAL.srt'), 'w', encoding='utf-8') as f:
        for n, c in enumerate(cues, 1):
            f.write(f"{n}\n{srt_time(c['start'])} --> {srt_time(c['end'])}\n{c['text']}\n\n")
    with open(os.path.join(HERE, 'subtitles', 'subtitles_FINAL.ass'), 'w', encoding='utf-8') as f:
        f.write(ASS_HEADER)
        for c in cues:
            f.write(f"Dialogue: 0,{ass_time(c['start'])},{ass_time(c['end'])},Default,,0,0,0,,{c['text'].replace(chr(10), chr(92) + 'N')}\n")

    # reading speed report (characters per second, without line breaks)
    worst = []
    for c in cues:
        chars = len(c['text'].replace('\n', ' '))
        sec = (c['end'] - c['start']) / FPS
        worst.append((chars / sec, c['start'], c['text'].replace('\n', ' ')))
    worst.sort(reverse=True)
    print(f'cues: {len(cues)} | joined scenes: {NEW_TOTAL_FRAMES} frames (cut {CUT_TOTAL}) | speed x{SPEED} | FINAL video: {frames_out} frames = {frames_out / FPS:.1f} s = {int(frames_out / FPS // 60)}:{frames_out / FPS % 60:04.1f} | last cue ends at {cues[-1]["end"]}')
    if frames_out / FPS >= 6 * 60 + 59:
        print('PROBLEM: final video is NOT under 6:59')
        problems.append('too long')
    print('fastest cues (chars/s):')
    for cps, st, txt in worst[:5]:
        print(f'  {cps:4.1f}  frame {st}  {txt[:50]}')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
