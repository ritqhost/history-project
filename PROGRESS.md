# PROGRESS

Claude: read this file at the start of every session (see INSTRUCTIONS.md, section 0).
Update it while you work, not only at the end. Do not claim work that was not done.

Last update: 2026-11-29 (scene A in first11scene style finished and pushed)

## Now (current task)
- See "Now: owner request, less VFX in real scene A" below first. Then scene B.
- Task A (real scene A = S01-S05, 32.8 s): **finished and pushed**. Video: `generated-example/partA_real_scene_S01-S05.mp4`.
- Next task: **real scene B** = S06 to S11 (about 40 s): Soviet power, civil war, ruined economy, republics map, need for union. Start it in a **new chat** (INSTRUCTIONS: one task per chat). Scene B must start with the light-leak Transition in (scene A ends in full red).

## Now: scene A in the style of first11scene.mp4 (2026-11-29)
- Owner: "I meant the style of first11scene.mp4, it looks more like a YouTube video." (Not the first render of scene A.) Rule: INSTRUCTIONS.md section 0b item 9 (style target).
- Change: `src/scenes/RealA.tsx` rewritten. Full-screen real photos (dim 0.28 to 0.36), ONE short caption with a red bar as wide as the text. Removed: cards, icons, dark panels, photo frames, timeline. Photos follow first11scene: palace_painting, nicholas, guards, women_1917, brodsky, palace_storm, lenin_portrait. Calm motion stays (no VFX). Old version of the file: commit c01ed2a9 (git history), copy in /tmp only.
- Captions are my wording from the S01-S05 script (CHÍNH TRỊ, KINH TẾ, XÃ HỘI, MÂU THUẪN ...). Not checked against the narration.
- Checked before render: `npx tsc` no output; 8 stills looked at. Fixed: "1917" bar touched the next caption.
- Render DONE (691 s): `generated-example/partA_real_scene_S01-S05_youtube.mp4` (26.2 MB, the two earlier versions stay). Checked: ffprobe = 1920x1080, 30 fps, 984 frames, 32.8 s, h264; first frame white (flash), last frame red (211,19,27); frame scan after the flash: biggest jumps are the closing sweep (frames 975-977), then the quick opening dissolves (frames 24, 25, 38, about 12 on a 0-255 scale; soft, 6-frame fades); 7 frames of the mp4 looked at. NOT checked: playback feel in a real player, caption wording against the narration, red caption readability on red photos (CÔNG NHÂN · NÔNG DÂN).
- Scene B will be built in this same style (full-screen photo + one caption + calm motion; map stays dark with red countries). Plan table above still holds for photos and timing, but replace frames, icons and panels with captions.

## Done earlier today: less VFX in real scene A (calm version)
- Owner: "too much VFX in part A, it feels like AI". Rule added: INSTRUCTIONS.md section 0b item 9.
- Change (code pushed before the render): new `Calm` mode in `src/kit.tsx`, ON by default in `RealScene`. It switches off embers, ambient glows, light sweeps, camera rotation, Ping, Sparks, Glint, text glow and photo bobbing. `RealA.tsx`: removed the ring circles in B2 and B5. Kept: photo dissolves, drift, letter rise, light-leak Transition at the end, white flash at frame 0.
- Checked: `npx tsc` = no output; 5 stills looked at (frames 90, 300, 450, 700, 860): no embers, no glow, text and photos clean.
- Re-render DONE (835 s): `generated-example/partA_real_scene_S01-S05_calm.mp4` (27.1 MB; the first version stays). Checked: ffprobe = 1920x1080, 30 fps, 984 frames, 32.8 s, h264. First frame white (intended flash), last frame red (211,19,27). Frame scan after the flash: only jumps are the closing sweep (frames 975-977); no hard cut inside. 6 frames of the mp4 looked at: no embers, no glow.
- Not checked: how the motion feels in a real player.
- Scene B (plan above) uses the same calm mode. Start it after A is accepted.

## Plan: real scene B = S06 to S11 (task B, step 1)
Length: 40.2 s = 1206 frames at 30 fps (S06 8.0 + S07 5.9 + S08 6.8 + S09 6.5 + S10 8.0 + S11 5.0). Composition id: `RealB`, file `src/scenes/RealB.tsx`. Built only with kit parts (`RealScene`, `PhotoBg`, `Beat`, `PhotoFrame`, `WipeText`, `Icon`, `Ping`, `Sparks`, `Glint`, map). The light-leak Transition goes only at the start (scene A ends in full red) and at the end. No cut inside.

| Beat | Time (s) | Story | Background (real photo, drift only) | In-scene motion and VFX |
|---|---|---|---|---|
| B1 (S06) | 0 - 8.0 | Soviet power begins | `lenin_speech` | Flag rises, `brodsky` in a PhotoFrame, WipeText, Sparks at the flag pole |
| B2 (S07) | 8.0 - 13.9 | Victory does not end the hard times | dissolve to `palace_storm` (mood only) | "VICTORY" bar fills, then cracks; red flash, Sparks, 3 rings |
| B3 (S08) | 13.9 - 20.7 | Civil war and foreign intervention | dissolve to `army_poster`, then `foreign_parade` | 2 icons (clash, encirclement), Ping at the clash |
| B4 (S09) | 20.7 - 27.2 | Ruined economy | dissolve to `guards` (snow, mood only) | 3 icon cards (falling bars, pause, empty bowl), Glint |
| B5 (S10) | 27.2 - 35.2 | Soviet republics appear one by one | photo `crowd` fades down; soft map rises from it | Water lights up, Ping rings, labels |
| B6 (S11) | 35.2 - 40.2 | Need for union | map stays (same scene) | Curved links to Moscow, glowing dots, then the end Transition |

Rules for this plan: no caption on `hall`, `crowd`, `foreign_parade` (identity not checked). The map uses modern borders: label it "illustrative". Keep subtitle zone y >= 860 empty. Photos left for later parts: `women_1917`, `bloody_sunday`, `nicholas`, `lenin_portrait`, `palace_painting`, `hall`.
Done condition for step 1: this plan is in the file (done).
Image note: the repo holds 13 full-size images. The other 66 images exist only as small thumbnails in `catalog/sheets_by_category` (about 150 px each), so they cannot be a full-screen background.

## Done
- [x] 2026-11-29 Cloned the repo. Read INSTRUCTIONS.md, README.md, STATUS.md, STORYBOARD.md.
- [x] 2026-11-29 Task C (setup test): `npm install` OK, `tsc` = 0 errors, Chromium v158 at `/tmp/chromium`, still frame rendered.
- [x] 2026-11-29 Added PROGRESS.md, `.gitignore`, and owner rules in INSTRUCTIONS.md (section 0 and 0b).
- [x] 2026-11-29 Task A: real scene A built, rendered (999 s), checked, pushed. See STATUS.md Round 8 for details and what was NOT checked.

## Run it yourself (owner)
```bash
git clone https://github.com/ritqhost/history-project && cd history-project/project-bundle
npm install --no-audit --no-fund
npx tsc                                   # must print nothing
node get.mjs                              # Chromium -> /tmp/chromium (needed here because remotion.media is blocked)
npx remotion studio                       # open the "RealScenes / RealA" composition and scrub the timeline
npx remotion still src/index.ts RealA out/a.png --frame=130 --browser-executable=/tmp/chromium --gl=swangle
./render.sh RealA                         # full render, about 17 min on 1 CPU core -> out/RealA.mp4
```
(On your own computer with a normal Chrome you can use `npx remotion render RealA out/RealA.mp4` without the Chromium flags.)

## Next (in order)
1. New chat. Plan real scene B (list photos, beats, in-scene motion) and write the plan here. Done when: plan is in this file.
2. Push the code, then build and render B. Done when: `tsc` = 0 errors, stills checked, `ffprobe` = 1920x1080 30 fps, no hard cut inside B.
3. Join A + B and check the cut between them (`check_cuts.py`). Push the result.
4. Later: Parts 2 to 6, credits scene S52, subtitles (check reading speed against the new beats), final merge.

## Open questions and decisions
- Photos: owner says the repo has enough images (2026-11-29). Fact: 13 full-size images; the other 66 are only thumbnails in the contact sheets. Plan B uses 7 full-size images, no repeats. Open: for Parts 2 to 6, are thumbnails acceptable as small framed photos?
- Zip: decided by the owner. No more `project-bundle.zip` (the repo on GitHub is the delivery). The old zip (47.6 MB, commit 620cea6) is still in the repo. Open: delete it from the repo tree? (It stays in git history either way.)
- Token: owner gave a GitHub token in chat. Use only for push. Never save it. Owner must delete it after the session.

## Log (newest first)
- 2026-11-29 Scene A in first11scene style rendered (691 s), checked, pushed: `partA_real_scene_S01-S05_youtube.mp4`. Code pushed before the render (commit ac12c241).
- 2026-11-29 Scene A calm version rendered (835 s), checked, pushed: `partA_real_scene_S01-S05_calm.mp4`. Code pushed before the render (commit c01ed2a9). Rule: INSTRUCTIONS 0b item 9.
- 2026-11-29 Owner: the repo has enough images; search it. Searched: 13 full-size, 66 thumbnails only. Rule added to INSTRUCTIONS.md (0b item 8). Task B plan written in PROGRESS.md.
- 2026-11-29 Owner rule: no more project-bundle.zip. Removed the zip rules from INSTRUCTIONS.md (section 3), marked the README line obsolete, cleaned PROGRESS.md and learn-the-code notes.
- 2026-11-29 Task A finished: RealA.mp4 (984 frames, 32.8 s) rendered in 999 s, pushed, checked with ffprobe, frame scan and 8 video frames. STATUS.md Round 8 written.
- 2026-11-29 Owner rule added (INSTRUCTIONS 0b item 6 and section 3): a file over 100 MB is split into parts under 90 MB and pushed in separate pushes, with a join note.
- 2026-11-29 Owner rule added (INSTRUCTIONS 0b, item 5): push the code BEFORE running it, so the owner can run and test it; then run; then push the finished product. RealA code was already on GitHub (commit 00225e7) while the render runs.
- 2026-11-29 Owner rules added to INSTRUCTIONS.md section 0b: (1) write every owner prompt into INSTRUCTIONS.md at once, (2) push every generated file at once, all folders, (3) push every change and progress at once. Pushed code, notes and docs while RealA renders.
- 2026-11-29 RealA code written (`src/scenes/RealA.tsx`, `kit.tsx` PhotoBg/Beat/RealScene, `CardsContent`). 9 stills checked and fixed: ghost text at beat changes, red text hard to read, V.I./LE-NIN touching, Beat crash with zero-length range. Full render started (about 12 min).
- 2026-11-29 Task C finished. Setup works on this machine (1 CPU core, Node 22). PROGRESS.md added.
