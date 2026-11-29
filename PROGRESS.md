# PROGRESS

Claude: read this file at the start of every session (see INSTRUCTIONS.md, section 0).
Update it while you work, not only at the end. Do not claim work that was not done.

Last update: 2026-11-29

## Now (current task)
- Task A: build Part 1 (S01 to S11, 73 s) as **two real scenes** in the new style.
  - Real scene A = S01 to S05 (about 33 s): title, tsarist Russia, hard life, 1917.
  - Real scene B = S06 to S11 (about 40 s): Soviet power, civil war, ruined economy, republics map, need for union.
  - Look: continuous real-photo background, soft dissolves between photos, VFX all the time.
  - Transition only at the start and end of each real scene.
- Status: in progress. Plan below is step 1 (done). Code is step 2.
- Plan for real scene A (984 frames = 32.8 s, id `RealA`, file `src/scenes/RealA.tsx`):
  - Background: one layer of real photos (`public/photo`) with soft dissolves (24 frames) and a slow sideways drift (translation only, no zoom), dimmed so text is readable.
  - Beats (absolute frames): title 0-240 (S01) | timeline 240-390 (S02) | cards 390-621 (S03, same cards the owner liked) | hard life 621-780 (S04) | 1917 and Lenin 780-984 (S05).
  - Each beat's elements fade and slide out softly while the next beat arrives. No full-screen cover between beats.
  - Light-leak Transition only at the end of the scene. White flash at frame 0 (start of the video).
  - Photos: bg = nicholas, bloody_sunday, women_1917, palace_storm (quick dissolves), lenin_speech (title), palace_painting (S02), guards (S03), brodsky (S04), palace_storm (S05). Frames in front: the 3 S03 cards and the Lenin portrait.
  - New kit parts: `PhotoBg`, `Beat`, `RealScene` in `kit.tsx`; `CardsContent` split out of `CardsScene` (same look).

## Done
- [x] 2026-11-29 Cloned the repo. Read INSTRUCTIONS.md, README.md, STATUS.md, STORYBOARD.md.
- [x] 2026-11-29 Task C (setup test):
  - `npm install` OK (349 packages, 10 s).
  - `npx tsc` = 0 errors.
  - Chromium from `@sparticuz/chromium` = v158 at `/tmp/chromium` (run `node get.mjs`).
  - Still frame of S06 (frame 120) rendered in 6 s: 1920 x 1080 PNG, looked at it, looks correct.
  - Not checked: a full video render, `ffprobe`, `check_cuts.py`.
- [x] 2026-11-29 Added `PROGRESS.md` (this file) and a rule in INSTRUCTIONS.md to follow it.
- [x] 2026-11-29 Added `.gitignore` (node_modules, out, render logs).

## Next (in order)
1. Plan real scene A: list the real photos, the beats, and the in-scene motion. Done when: plan is written in this file.
2. Build real scene A in code (one component, one continuous background). Done when: `tsc` = 0 errors and a still frame looks right.
3. Render real scene A. Done when: `ffprobe` = 1920x1080, 30 fps, and `check_cuts.py` finds no hard cut inside the scene.
4. Repeat steps 1 to 3 for real scene B.
5. Update STATUS.md, rebuild project-bundle.zip, commit, push. Done when: GitHub shows the commit.
6. Later: Parts 2 to 6, credits scene S52, subtitles, final merge.

## Open questions and decisions
- Only 13 real photos are in the repo. The 79 sorted images are not in the repo. Photos will repeat in a 30 to 45 s scene. Owner: send more photos, or accept repeats?
- project-bundle.zip is about 50 MB. Committing it at every push grows the repo fast (GitHub limit: 100 MB per file). Current choice: build the zip and give it to the owner in the chat, do not commit it. Owner: confirm or change.
- Token: owner gave a GitHub token in chat. Use only for push. Never save it. Owner must delete it after the session.

## Log (newest first)
- 2026-11-29 Owner rule added (INSTRUCTIONS 0b item 6 and section 3): a file over 100 MB is split into parts under 90 MB and pushed in separate pushes, with a join note.
- 2026-11-29 Owner rule added (INSTRUCTIONS 0b, item 5): push the code BEFORE running it, so the owner can run and test it; then run; then push the finished product. RealA code was already on GitHub (commit 00225e7) while the render runs.
- 2026-11-29 Owner rules added to INSTRUCTIONS.md section 0b: (1) write every owner prompt into INSTRUCTIONS.md at once, (2) push every generated file at once, all folders, (3) push every change and progress at once. Pushed code, notes and docs while RealA renders.
- 2026-11-29 RealA code written (`src/scenes/RealA.tsx`, `kit.tsx` PhotoBg/Beat/RealScene, `CardsContent`). 9 stills checked and fixed: ghost text at beat changes, red text hard to read, V.I./LE-NIN touching, Beat crash with zero-length range. Full render started (about 12 min).
- 2026-11-29 Task C finished. Setup works on this machine (1 CPU core, Node 22). PROGRESS.md added.
