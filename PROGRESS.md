# PROGRESS

Claude: read this file at the start of every session (see INSTRUCTIONS.md, section 0).
Update it while you work, not only at the end. Do not claim work that was not done.

Last update: 2026-11-29 (scene C built, rendered, checked; code and video pushed)

## Now (current task)
- **2026-11-29 (new chat) owner: "clone and continue, check problems" + scene A at 19 s: the red dot appears, 3 branches (kinh tế, xã hội, chính trị) grow up, but one mark is missing at XÃ HỘI. INSTRUCTIONS 0b item 15.** Steps: (1) rule written [done]; (2) set up (`npm install`, `tsc` = no output, Chromium) and looked at stills 590 (B3) and 760 (B4) BEFORE the fix: tick at CHÍNH TRỊ and KINH TẾ, **no tick at XÃ HỘI**; B4 also had **no tick at NÔNG DÂN** [done]; (3) cause: in `Bracket` (`src/scenes/RealA.tsx`) tick height used `w - (x - X0)` but `w` stops at the line length, so the LAST tick always had height 0 (confirmed by the frames). Fix: tick height now uses a virtual length `wv = (len + 24 + lead) * p` that runs 24 px past the line end, so the last tick grows to full height; the line leads the first tick by 16 px (no tiny block at the start); the line is 4 px longer at each end (clean corners, no notch) [done]; (4) `npx tsc` = no output; stills AFTER the fix looked at: 562, 563, 566, 569, 575, 590, 610 (B3) and 730, 760 (B4): all ticks show, ticks follow the line, no tick or dash before the line starts, corners clean [done]; (5) code push [open]; (6) render scene A in chunks, check with ffprobe, frame scan and frames at 19 s [open]; (7) push video `partA_<MMDD>_<HHMMSS>.mp4`, update PROGRESS and STATUS [open]. Only scene A uses `Bracket`; scenes B and C have no such code (grep).
- **2026-11-29 (new chat) owner: "clone and continue on part C" -> "yes PART 2" = real scene C = S12 to S15 (33.0 s = 990 frames). INSTRUCTIONS 0b item 14.** Composition id `RealC`, file `src/scenes/RealC.tsx`.
  - Plan (frames at 30 fps; S12 0-213, S13 213-513, S14 513-717, S15 717-990):

| Beat | Frames | Story | Background (real photo) | Graphics (calm) |
|---|---|---|---|---|
| C1 (S12) | 0-213 | Early 1920s: a union state becomes an objective need | `hall` (mood only, no claim) | 4 nodes converge, a shield draws on, label LIÊN BANG |
| C2 (S13) | 213-513 | Reason 1: defend October gains, resist hostile forces, strengthen power | `guards` (mood only) | 3 icons (shield, inward, people), then red MỤC TIÊU CHUNG |
| C3 (S14) | 513-717 | Reason 2: war left the economy badly damaged | `crowd`, dimmed (mood only) | 2 icons (falling bars, factory) |
| C4 (S15) | 717-990 | Mutual help restores production and life | `poster_labour` (#70) new crop, dim 0.6 | 3 posters (#63, #75, #55) slide in from left / bottom / right, flat, red-graded |

  - Rules used: no photo claim in captions; posters carry Russian text, no caption names them; subtitle zone y >= 860 stays empty; the end Transition stays (scene D will start with a Transition in).
  - Steps: (1) task and plan written [done]; (2) bake posters + new crop (`bake_catalog.py`: `poster_labour_c`, `post63`, `post75`, `post55`), add `shield` icon (`kit.tsx`), `lw` option in `IconLabel`, write `RealC.tsx`, register `RealC` in `Root.tsx` [done]; (3) `npx tsc` = no output; 18 stills looked at in 3 rounds; faults found and fixed: C1 and C2/C3/C4 captions overlapped at the changes (each `until` + 12 now ends before the next caption starts), C2 labels touched each other (labels shortened, icons spaced) [done]; Also after merging INSTRUCTIONS item 13: new shared `RiseIcon` in `realparts.tsx` (bottom-up reveal, same method as RealA `Col`); `IconLabel` now uses it (so a future re-render of scene B shows icons the same way); C1 nodes show only after the line reaches them, line hidden under 1 px, shield rises as the nodes merge; stills 20, 60, 118, 136-166, 236, 262, 560, 575 looked at [done]; (4) code pushed (commit 8786ef5) before the render [done]; render in 4 chunks (`--frames=0-247`, `248-495`, `496-743`, `744-989`; 217 to 253 s each) joined with `ffmpeg -f concat -c copy` [done] -> `generated-example/partC_1129_051241.mp4` (22.7 MB); (5) checked [done]: ffprobe = 1920x1080, 30 fps, 990 frames, 33.0 s, h264. First and last frame = (211,19,27) = same red as the last and first frame of scene B (join B -> C has no colour jump). Frame scan: median diff 0.42; only big jumps are the start light-leak (frames 4-7) and the end light-leak (981-984), plus poster arrivals (frames 785, 787, diff 5.1). Chunk joins 247/248, 495/496, 743/744 = 0.56, 1.63, 4.44; the last one equals its neighbours (4.5), so it is poster motion, not a join fault. 5 frames of the mp4 looked at (3.7, 11, 18, 24.8, 29.5 s): no caption overlap, no stray dot, posters flat. NOT checked: playback in a real player (motion feel); caption wording and timing against the voice-over; posters carry Russian text that nobody has read here; the three mood photos (`hall`, `guards`, `crowd`) are unverified in date and place and carry no claim in the captions. Next: owner looks at the video, then scene D (S16-S19) in a NEW chat.
  - Scene A: `partA_real_scene_S01-S05_full_v2.mp4` already exists on the remote (made in another session, merged here); scene A round 2 (INSTRUCTIONS item 13) is a separate task and is NOT part of this chat.
  - **New rules merged from the remote that apply to scene C:** item 12 (video name `partC_<MMDD>_<HHMMSS>.mp4`, push time) and item 13 (no dot, node or cap before its graphic; icons reveal bottom to top, no dash draw-on; no zero-length lines). Scene C must follow them: see steps below.
- **2026-11-29 owner (Vietnamese): scene A still has faults.** (a) 11 s: captions overlap; (b) in the parts with icons, dots appear before the graphic; (c) the icon effect must run from the bottom up, not from dots. Rule: INSTRUCTIONS 0b item 13. Steps: (1) rule written [done]; (2) 11 s looked at: caption 2 stacked under caption 1 and crossed its bar and the globe; dot sources found: zero-length round-cap lines (Bracket stem and bar, B1 corners, B5 chain line), Bracket ticks shown before the line, dash draw-on of icons and globe ring, B5 year node and chain nodes shown before their line [done]; (3) `RealA.tsx`: B2 caption 2 now replaces caption 1 (same place); icons and globe reveal from the bottom up (clip + rise + fade, no dash draw-on); no zero-length lines (butt caps, drawn only when length > 1 px); ticks and nodes appear when their line reaches them [done]; (4) `npx tsc` = no output; stills 270, 330, 424, 570, 878 looked at [done]; (5) code pushed (commit 3526832) [done]; render in 6 chunks (`--frames=0-245`, `246-491`, `492-614`, `615-737`, `738-860`, `861-983`) joined with `ffmpeg -f concat -c copy` [done]; checked [done]; video `generated-example/partA_1129_045003.mp4` (name by item 12, UTC) [done, push in the commit that adds it].
  - Checked: ffprobe = 1920x1080, 30 fps, 984 frames, 32.8 s, h264, 25.0 MB. First frame white flash (255,253,255); last frame (211,19,27) = first frame of scene B. Frame scan: no hard cut; diff at chunk joins 0.30 to 0.35, except 615 (2.42) and 861 (3.11), and both are the same in v2 (beat change and content, not join faults). 36 frames of the mp4 looked at in 3 contact sheets: (a) no caption overlap at 11 s (frames 310 to 340) or at the other caption changes (B3 at 554 to 572, B5 at 860 to 872); (b) no dot before any graphic: icons, bracket, chain line, nodes; (c) icons (crown, factory, people) and the globe rise from the bottom; chain line starts before its first node.
  - NOT checked (still): playback in a real player (motion feel); the gear and wheat icons are round, so their bottom-up reveal is hard to see; B1 corner brackets at frames 0-40 were not looked at; voice-over sync; scene B (it has the same Icon and Bracket kind of code in `realparts.tsx`, not fixed here).
- **2026-11-29 (later) owner: "check problems" on the repo.** Found by looking at frames of `partA_real_scene_S01-S05_full.mp4` (5 frames): (1) B3 caption CHẾ ĐỘ NGA HOÀNG overlapped MÂU THUẪN at 20 s; (2) stray small CHÍNH TRỊ label (the bottom `Rail`, which repeated the column labels and sat in the subtitle zone y >= 860); (3) B5 bottom `Rail` year labels touched the ĐẦU THẾ KỈ XX label; (4) hard edge of the lower dark `Strip` at y = 890 (visible band at 14 s). Also: the `_full` video was rendered from commit 253ccde, before the TS fix in 6e3aa81, so it may not match HEAD.
  - [done] Fix in `src/scenes/RealA.tsx`: first B3 caption ends (`until={164}`) before MÂU THUẪN starts (176); three `Rail` uses and the unused `Rail` component removed; `Strip` now runs to the bottom of the frame (610 px, no hard edge). `npx tsc` = no output. Stills at frames 420, 600, 810 looked at: no overlap, no stray label, no band.
  - [done] code pushed (commit 8e21d84). [done] render of 984 frames in 5 chunks (`--frames=0-245`, `246-491`, `492-737`, `738-860`, `861-983`; about 200 s per 246 frames) joined with `ffmpeg -f concat -c copy`, because one long render call did not survive here. [done] -> `generated-example/partA_real_scene_S01-S05_full_v2.mp4` (25.2 MB; the old `_full` file stays).
  - Checked: ffprobe = 1920x1080, 30 fps, 984 frames, 32.8 s, h264. First frame white flash (255,253,255), last frame (211,19,27) = first frame of scene B. Frame scan vs the old video: new differs only in frames 402-776 (B3, B4: the parts I changed); frames 0-390 identical. No hard cut inside; diff at the 4 chunk joins is 0.3 to 0.35, and the 3.2 jump at frame 861 is also in the old video (content, not a join fault). Frames of the mp4 looked at: 20 s, 23.3 s, 27 s; stills 14 s, 20 s, 27 s. Result: no overlap, no stray label, no hard-edged band.
  - NOT checked (still): playback in a real player; every caption change; scene B frames; voice-over sync; the small jumps at frames 617, 776, 792, 808 (about 7; they sit at beat changes, same as in the old video).
  - NOT checked: playback in a real player; every caption change in A and B; scene B frames this session; voice-over sync; the small frame jumps at frames 617, 776, 792, 808 (about 7 on the diff scale) were not looked at.
- **2026-11-29 owner: redo real scene A (too much empty space; combine politics + economy + society on one screen, more animation, fewer page changes). INSTRUCTIONS 0b item 11.** Steps: (1) rules written [done]; (2) look at the old A frames; (3) rewrite `src/scenes/RealA.tsx` (same length 984 frames so voice-over sync stays) [done]; (4) tsc + stills [done]; (5) push code [done], render [done], check [done], push video `partA_real_scene_S01-S05_full.mp4` [done, commit 6e3aa81].
- **2026-11-29 new chat: owner said "clone and continue, I just added images to project-bundle/catalog/".** Task = real scene B (S06-S11), planned with the new full-size catalog images (INSTRUCTIONS 0b item 10).
  - [done] INSTRUCTIONS + PROGRESS updated. [done] 6 catalog images baked (`bake_catalog.py`): smolny #44, winter_group #41, army_parade #54, army_poster18 #17, poster_labour #70, kremlin #57. [done] `src/scenes/RealB.tsx` + `src/realparts.tsx`, `RealB` registered in `Root.tsx`. [done] `tsc` = no output; 11 stills looked at, B4 background dimmed (0.36 -> 0.52) after the first look.
  - [done] full render `./render.sh RealB` (1006 s) -> `generated-example/partB_real_scene_S06-S11_youtube.mp4` (29.0 MB). Checked: ffprobe = 1920x1080, 30 fps, 1206 frames, 40.2 s, h264. First and last frame = red (211,19,27), same red as the end of scene A (join A->B has no colour jump). Frame scan: only jumps are the start and end light-leak (frames 5-8, 1198-1201); median diff 0.24; no hard cut inside. 8 frames of the mp4 and 11 stills looked at.
  - NOT checked: playback in a real player (motion feel); caption wording and timing against the voice-over; the map borders are modern (marked "BẢN ĐỒ MINH HỌA"); `smolny` is a July 1920 photo (gate sign shows the Comintern congress) used as mood only, no date or claim in the captions; `lenin_speech` and `foreign_parade` are reused from scene A / old plan (new place and caption).
  - Code pushed before the render (commit 98b8d33). Token: owner gave one in chat; used only for the push, not saved. Owner must delete it.
- See "Now: owner request, less VFX in real scene A" below first. Then scene B.
- Task A (real scene A = S01-S05, 32.8 s): **finished and pushed**. Video: `generated-example/partA_real_scene_S01-S05.mp4`.
- (older note) Next task was **real scene B** = S06 to S11 (about 40 s): Soviet power, civil war, ruined economy, republics map, need for union. Start it in a **new chat** (INSTRUCTIONS: one task per chat). Scene B must start with the light-leak Transition in (scene A ends in full red).

## Now: scene A = YouTube look + narrative graphics (2026-11-29)
- Owner: the YouTube version is "very good", but he also likes the narrative nature of the old version, and there is too much blank space. Combine them, maybe add animations. Rule: INSTRUCTIONS.md section 0b item 9 (narrative layer).
- Change (`src/scenes/RealA.tsx`): kept full-screen photos + top caption (Cap). Added a feathered dark gradient (`Strip`) and story graphics in the lower area: B2 timeline 1900-1920 draws on; B3 three icons (crown, factory, people) arrive one by one with labels, then a red bracket for MÂU THUẪN; B4 two icons (gear, wheat) CÔNG NHÂN / NÔNG DÂN; B5 timeline from ĐẦU THẾ KỈ XX to a red 1917 node, then Lenin's name. Captions now overlap in time so the top is never empty. Animation: draw-on lines and icons, labels that rise, icon float of 3 px. No sparks, pings, glints, sweeps, embers.
- Previous version of the file: commit e141285e (git history), copy in /tmp only.
- Checked before render: `npx tsc` no output; 12 stills looked at; graphics enlarged (icons 200 px, labels 52 px) because the first try looked too small for the empty space.
- Render: `generated-example/partA_real_scene_S01-S05_narrative.mp4` (new name). Done condition: ffprobe 1920x1080, 30 fps, 984 frames; no hard cut; frames checked.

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
1. [done] Plan real scene B.
2. [done] Build and render B (see Now).
3. [done] Cut check A -> B with `check_cuts.py`: A last = (211,19,27), B first = (211,19,27). Not yet joined into one file (no join render made).
4. Owner looks at `partB_real_scene_S06-S11_youtube.mp4` and says what to change. Then Part 2 (S12 onward) as real scene C, in a NEW chat.
5. Later: Parts 2 to 6, credits scene S52, subtitles (check reading speed against the new beats), final merge.

## Open questions and decisions
- Photos: owner says the repo has enough images (2026-11-29). Fact: 13 full-size images; the other 66 are only thumbnails in the contact sheets. Plan B uses 7 full-size images, no repeats. Open: for Parts 2 to 6, are thumbnails acceptable as small framed photos?
- Zip: decided by the owner. No more `project-bundle.zip` (the repo on GitHub is the delivery). The old zip (47.6 MB, commit 620cea6) is still in the repo. Open: delete it from the repo tree? (It stays in git history either way.)
- Token: owner gave a GitHub token in chat. Use only for push. Never save it. Owner must delete it after the session.

## Log (newest first)
- 2026-11-29 Scene C (S12-S15) built, rendered in 4 chunks, checked, pushed: `partC_1129_051241.mp4`. Code pushed first (8786ef5). New: `RiseIcon` (bottom-up reveal, INSTRUCTIONS item 13) used by `IconLabel` (scene B re-render would now show icons the same way), `shield` icon, 4 baked images. Merged the remote (scene A v2, items 12 and 13) with no conflict loss. Token used only for the push, not saved; owner must delete it.
- 2026-11-29 Scene A round 2 (INSTRUCTIONS 0b item 13): B2 caption overlap fixed, icons and globe reveal bottom-up, no dots before graphics. Code 3526832, render in 6 chunks, checked, video `partA_1129_045003.mp4`.
- 2026-11-29 Owner rule: name every new output video `part<LETTER>_<MMDD>_<HHMMSS>.mp4` (push time). Written in INSTRUCTIONS.md 0b item 12 (also section 0b item 2, section 3). Old videos keep their names.
- 2026-11-29 Scene A `_full_v2` rendered in chunks, checked, pushed: `partA_real_scene_S01-S05_full_v2.mp4`.
- 2026-11-29 Check of the repo: tsc clean, local = remote, ffprobe OK for A_full and B, A last frame = B first frame (211,19,27). Fixed 4 visual faults in `RealA.tsx` (see Now). Code push first, then render, then video push. Owner token used only for the push, not saved; owner must delete it.
- 2026-11-29 Scene A full-frame narrative version (INSTRUCTIONS 0b item 11): `RealA.tsx` rewritten with continuous Strip gradient, Rail timelines in B2-B5, three columns (politics/economy/society) joined by Bracket into MÂU THUẪN, two columns (workers/peasants) joined by bracket, year wire 1900→1917 + chain Cách mạng→Đảng→Lê-nin. Beats overlap (leave=8). Calm mode (no VFX). Render 186 s -> `partA_real_scene_S01-S05_full.mp4` (25.4 MB). Checked: ffprobe 1920x1080 30fps 984 frames 32.8s; first frame white flash, last frame red (211,19,30) matches RealB; check_cuts.py: no hard cuts inside. Code commit 253ccde ready to push.
- 2026-11-29 Scene B built from the new catalog images (INSTRUCTIONS 0b item 10): `RealB.tsx`, `realparts.tsx`, `bake_catalog.py`, 6 photos baked. Code pushed (98b8d33) before the render, render 1006 s, checked, video pushed: `partB_real_scene_S06-S11_youtube.mp4`.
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
