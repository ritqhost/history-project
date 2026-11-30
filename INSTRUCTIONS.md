# INSTRUCTIONS for Claude (read this first, then PROGRESS.md, README.md and project-bundle/STATUS.md)

This file holds the owner's rules for the video. If a rule here conflicts with an old note in `project-bundle/STATUS.md`, **this file wins**.
Rules marked (owner) were said by the owner. Rules marked (technical) are lessons from earlier sessions.

## 0. Follow PROGRESS.md (owner)
- `PROGRESS.md` (repo root) is the live plan. **Read it at the start of every session**, right after this file.
- Do the task listed under **Now**, in the order listed under **Next**. Do not start another task without the owner's OK.
- **Update it while you work**, not only at the end: after each finished step write what you did, what you did not check, and what comes next.
- When the owner changes a rule or a task, change `PROGRESS.md` (and this file if it is a rule) in the same push.
- If `PROGRESS.md` and `project-bundle/STATUS.md` disagree, `PROGRESS.md` is newer for the current task; this file still wins for rules.
- Keep entries short, plain English. Every step has a "done" condition.

## 0b. Keep INSTRUCTIONS.md and GitHub always current (owner, 2026-11-29)
1. **Update this file first.** When the owner sends a prompt about anything (a new rule, a change, a new task, a preference, a correction), write it into `INSTRUCTIONS.md` **at once, before you do the work**. The owner must never have to remind you. If it is only a task, put it in `PROGRESS.md` too. Say in the reply what you added.
2. **Push every file as soon as you generate it.** Do not wait for the task to end. This covers every folder of the repo: `project-bundle/` (source, `public/`, scripts, subtitles, catalog, `STATUS.md`), `generated-example/` (every video, named by item 12: `part<LETTER>_<MMDD>_<HHMMSS>.mp4`), `learn-the-code/` (copies, notes, commands), and the root files (`INSTRUCTIONS.md`, `PROGRESS.md`, `README.md`). Read the repo folder names to decide where a new file belongs. Only scratch is excluded by `.gitignore` (`node_modules/`, `out/`, render logs).
3. **Push every change and every step of progress as soon as it happens**: code, docs, `PROGRESS.md`, `STATUS.md`, videos. Use small commits with clear messages (what changed and why). Before a push: fetch and merge if the remote is newer; never overwrite the owner's changes. A render may run while you push (a push does not change `src/`).
4. If a push fails or there is no token: commit locally, say it clearly in the reply, and push at the next chance. Never claim a push that did not finish. Check it: the remote hash from `git ls-remote` must equal `git rev-parse HEAD`.
5. **REPLACED by item 21 for video renders.** **Push the code before you run it (owner, 2026-11-29).** Before any render, test or long run, commit and push the code and the commands to run it, so the owner can run and test it too. Then run it yourself. After the run, push the finished product (video, results, notes) as well. Order: **push code -> run -> check -> push result.** If you change the code after the first push (for example a fix after a test), push the new code again before the next run.
6. **Files over 100 MB: split and push in parts** (details in section 3). Never leave a finished file out of GitHub because of its size.
7. These rules replace the older wording "after each finished task" in section 3: now it is **after every change**.

8. **Images: search the repo first (owner, 2026-11-29).** The owner says the repo has enough images. Do not ask the owner for more photos. Search the repo first: `project-bundle/public/photo` and `public/img` (13 full-size images, 2000x1160), `project-bundle/catalog` (catalog of 79 images, 12 contact sheets, `KEEP_overview.png`), and git history. Plan every real scene from what the repo holds. Use a photo twice only with a new crop, a new place and a new motion. Say which images are only thumbnails (too small for a full-screen background) and do not stretch them.

9. **Less VFX (owner, 2026-11-29): too much VFX looks like AI.** In real scenes keep VFX rare and quiet: few or no embers, no spark bursts and no ring pings on every arrival, no light sweep every few seconds, no camera rotation. Photo, clean type and soft easing carry the scene. At most one small accent per beat, and only where it helps the story. This applies to real scene A (reduce it now) and to every new real scene (B and later). It replaces the older rule "give each arrival a small VFX beat" (section 4) and "add atmosphere" (section 2).
   - **Style target (owner, 2026-11-29): the look of `generated-example/first11scene.mp4`** ("more like a YouTube video"). Combine that look with calm motion. The look: a full-screen real photo that fills the picture and is only lightly dimmed (the photos are already red-graded); ONE short caption (1 to 3 words, Oswald, cream, sometimes red) near the top and centered, with a thin red underline bar the same width as the text; the next caption replaces it; no cards, no icons, no dark panels, no photo frames, no timelines in real scenes. Maps stay dark with red lit countries and the same caption style.
   - **Narrative layer (owner, 2026-11-29): the YouTube version (`partA_real_scene_S01-S05_youtube.mp4`) is "very good", but the owner also likes the narrative nature of the old graphics version and finds too much blank space.** Combine them: keep the full-screen photo and the top caption, and fill the empty lower area with light narrative graphics that tell the story: timeline that draws on, icons that draw on with a label, a short progress rail, a bracket line for a conclusion word. Graphics sit on a feathered dark gradient (no solid cards, no boxes with borders). Captions overlap in time so the top is never empty. Animation: draw-on lines and icons, labels that rise softly, small float. Still no sparks, pings, glints, sweeps or embers. The motion is calm: soft photo dissolves, slow sideways drift, letter-by-letter caption rise, no noisy VFX.

10. **New images in the catalog (owner, 2026-11-29, commit 52ae92e "add missing images").** The owner added the full-size images to `project-bundle/catalog/` (78 image files; many are 1280 px or larger, 11 are 2000 px or larger). Item 8 above ("66 images are only thumbnails") is **outdated**. Use these files for scene B and every later scene. To use one as a background: bake it to `public/photo/<name>.jpg` (2000 x 1160, same red grade as the old photos, `bake_catalog.py`). Small files (under 1000 px wide) go in a small frame or get a gentle crop, never stretched. Keep the catalog rules: use `IMAGE_CATALOG.md` status (DÙNG / DỰ PHÒNG / CẦN XÁC NHẬN / LOẠI BỎ), and do not name a person or a place that the catalog marks as not verified.

11. **Redo real scene A: fill the empty space, combine politics, economy and society (owner, 2026-11-29).** The owner says scene A still has a lot of empty space, and that it makes the video feel empty. Rules: (a) add more animation and story graphics so no large area stays blank (use the full frame, not only the top caption and a small strip); (b) **combine "chính trị, kinh tế, xã hội" on ONE screen** (all three stay visible together and then join into "mâu thuẫn"); do not change page for each word; (c) fewer separate "pages": one idea flows into the next with overlap; (d) still calm (item 9): no sparks, pings, glints, sweeps, embers; motion = draw-on lines, soft rise, slow drift, parallax of photo layers. The owner keeps his GitHub token in the chat until this task is done; use it only for the push, never save it.

12. **Name every new output video with the push time (owner, 2026-11-29).** Format: `part<LETTER>_<MMDD>_<HHMMSS>.mp4`. `<LETTER>` is the real scene (A, B, C, ...). The time is the push time: month, day, hour, minute, second (24 h, two digits each, no year). Example: `partA_1129_041530.mp4` = scene A, pushed on 29 November at 04:15:30.
   - Make the name with the machine clock (UTC on this machine) **right before the commit and push of that video**: `T=$(date +%m%d_%H%M%S); cp out/RealA.mp4 generated-example/partA_$T.mp4`. Use the same name in the commit message, in `PROGRESS.md` and in `STATUS.md`.
   - Put the video in `generated-example/`. Each push gets a new name, so no old video is overwritten.
   - Videos that are already in the repo keep their names (do not rename them). If a big video is split (section 3), the parts keep the same time: `partA_1129_041530_part01.mp4`, `partA_1129_041530_part02.mp4`, ...
   - This rule replaces the older example names in section 5 for new videos.

13. **Scene A faults, round 2 (owner, 2026-11-29, in Vietnamese):** (a) at 11 s two captions overlap (text on text): fix it, and check every caption change in every real scene for the same fault; (b) in the parts that have icons, **small dots appear before the graphic**: no dot, tick or cap may show before its graphic starts; (c) the icon effect must **run from the bottom up** (a reveal that rises from the bottom of the icon), **not start from dots** (not a stroke draw-on that starts at a point). Rules: never draw a zero-length line with a round cap (it shows as a dot): do not render a line or path until its length is above 1 px; never show a node or circle before its line starts; icons reveal bottom to top with a clip, a small rise and a fade, not with a dash draw-on.

14. **Real scene C = S12 to S15 (owner, 2026-11-29: "yes PART 2").** After scene B, the owner confirms: build real scene C from generation units S12 to S15 (Part 2 of the script: reasons for the union, 33.0 s = 990 frames). Same rules as A and B (item 9: YouTube look, calm, narrative graphics on a feathered gradient, no sparks, pings, glints, sweeps or embers). S16 to S18 go to a later scene D with S19. Start of scene C = light-leak Transition in (scene B ends in full red). Posters (S15) are shown as flat, red-graded cut-outs that slide in; no frames with borders.

15. **Scene A fault, round 3 (owner, 2026-11-29, in Vietnamese): the third branch mark is missing at 19 s.** At 19 s of scene A (beat B3, frame about 570) the red dot appears and 3 branches grow up from the bracket (CHÍNH TRỊ, KINH TẾ, XÃ HỘI). One mark is missing at XÃ HỘI. Rule: every column in a `Bracket` must get its own tick mark, **including the last one**. A tick may not depend on a line length that the line never reaches. After any change to `Bracket`, look at a still of the full bracket (all ticks, then the red node) in B3 and in B4, and check the end frame of each bracket, not only the middle of the draw-on.

16. **Real scene D = S16 to S19 (owner, 2026-11-29: "continue with part D").** Build real scene D from generation units S16 to S19 (reason 3, need for one state structure, summary of 4 reasons, Lenin's role). Length 31.5 s = 945 frames (S16 6.5 + S17 9.1 + S18 10.0 + S19 5.9). Composition id `RealD`, file `src/scenes/RealD.tsx`. Same rules as A, B and C (items 9, 12, 13, 14, 15: YouTube look, calm, narrative graphics on a feathered gradient, no sparks, pings, glints, sweeps or embers; no dot before a graphic; icons reveal bottom to top; check every caption change; push code before the render). Start = light-leak Transition in (scene C ends in full red). Catalog status: image #06 = DUNG (verified, Lenin 1920); image #64 = DUNG but source not verified, so it carries no name or date claim.

17. **Real scene E = S20 to S24 (owner, 2026-11-29: "continue on part E, check problems").** Proposed: build real scene E from generation units S20 to S24 (Part 3 of the script: Lenin's idea of a voluntary, equal federation; 42.4 s = 1272 frames; S20 9.7 + S21 7.4 + S22 10.0 + S23 9.7 + S24 5.6). Composition id `RealE`, file `src/scenes/RealE.tsx`. Same rules as A to D (items 9, 12, 13, 14, 15: YouTube look, calm, narrative graphics on a feathered gradient, no sparks, pings, glints, sweeps or embers; no dot before a graphic; icons reveal bottom to top; check every caption change; push code before the render). Start = light-leak Transition in (scene D ends in full red). S25 to S29 (compare with the Tsar regime, the Soviets) go to a later scene F. **Open before build:** scene D is built and pushed but its render and video are NOT done (no `partD_*.mp4` in `generated-example/`); the owner must say if D is rendered first. "Check problems" = check the repo and the built scenes for faults (tsc, overlaps, dots, sync) and list them. **Owner answer (2026-11-29, new chat): "continue with scene E, you don't have to fix D, and yes everything in the project is correct."** So: build E now; scene D is already rendered (`partD_1129_061043.mp4`) and its two known faults (spoke ends inside circles; tiny ring for 1-2 frames) are NOT to be fixed in this task; every rule in this file and in PROGRESS.md is confirmed as correct.

18. **Fix scene D first (owner, 2026-11-29: "You will fix D").** Before scene E: fix the known scene D faults in `RealD.tsx` and re-render D. (a) S17 spoke lines must end at the member circle edge (`len - SAT_R`), not at its centre; a member circle grows only after its line has fully arrived (no stray circle, no dot before its graphic, item 13). (b) A ring must not show as a tiny circle when it starts to grow. Then push the code, render in chunks, check, and push the new video with a new item 12 name. Scene E waits for the owner's OK.

19. **Plan for the next parts (owner, 2026-11-29: "Use the old Instructions.md").** Parts A to E: verify information only. Split S25-S52 into real scenes F to L with fact cards and new times, in section 6 of this file. This is a plan, not a build order.

20. **Shield icon uses the owner's hammer-and-sickle image (owner, 2026-11-29: "i added a webp liên xô icon, on the shield icons, use that").** File: `project-bundle/catalog/Hammer_and_sickle_transparent.svg.webp`, copied to `public/img/hammer_sickle.webp`. Reading used: the image replaces the star inside every shield icon (scenes C, D, E and later). The shield outline stays. Videos need a new render.

21. **The owner renders the videos (owner, 2026-11-29: "I'll run the code myself, just verify that the code can run, and give me one time command to render the video and put it in rendered example folder").** This replaces the render and video-push steps in items 2, 5 and section 3. Claude: (a) verifies that the code runs (type check, test images, a short test render); (b) does **not** do full renders unless the owner asks; (c) pushes the code and gives one command. The command is `node render_examples.mjs` in `project-bundle/` (all scenes A to E, or letters, for example `C D E`). Output goes to `generated-example/` as `part<LETTER>_<MMDD>_<HHMMSS>.mp4` (local time of the run) plus `full_<LETTERS>_<time>.mp4`. The full file is not committed (it can be over 100 MB).

22. **The owner renders only the video part (owner, 2026-11-29: "I will only render the video part because I render faster, ignore renders that are fast").** Clarifies item 21. The owner's computer renders the full videos faster than the Claude machine (1 CPU core). So: Claude never runs a full video render and never pushes a rendered video, unless the owner asks. Claude does not wait for, or plan around, renders. Claude still does the quick checks that need no video render: `npm install`, `npx tsc`, still images (`remotion still`) and file checks. Claude writes code, pushes it, and tells the owner which command to run. **Open question to the owner:** does "ignore renders that are fast" also mean that Claude skips the short test render (about 30 frames) from item 21 (a)? Until the owner answers, Claude keeps the short test render only when the render script itself changed.

23. **Owner's render machine (owner, 2026-11-29: "my laptop uses 12450HX and 3050Ti, update that to the render script, so I get the fastest render").** Intel i5-12450HX (8 cores, 12 threads) + NVIDIA RTX 3050 Ti. `render_examples.mjs` is tuned for it: `--concurrency=75%` (9 tabs; env `CONCURRENCY`), GPU encoding with NVENC via `--hardware-acceleration=if-possible` and `--video-bitrate=12M` (env `HWACCEL`, `BITRATE`), with an automatic retry on the CPU encoder (`--crf=20`) if the GPU encode fails. Reason for the bitrate: Remotion turns GPU encoding off when `--crf` is set (seen in a test). `--gl` is NOT set: the project uses no WebGL, so the GPU does not speed up drawing frames; the frame drawing (Chrome, CPU) is the main cost. Not measured on the owner's laptop; Claude's machine has no NVIDIA GPU.

24. **Fix section 7 problems 1 and 2 (owner, 2026-11-29: answer "B").** (1) Scene A: `palace_storm` (#11) is replaced where it sits next to a date (B5, 1917) and in the opening flashes, by photos that carry no date claim (`guards` #12, `crowd`). (2) Scene B map (B5, B6): lit areas follow an APPROXIMATE 1922 shape, made with clip paths from lon/lat lines: Ukraine only east of the 1921 Riga line (about 27 degrees E) and without Crimea; Crimea lit with Russia (RSFSR); Belarus east of about 27 degrees E; Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan and Tajikistan lit with Russia; Kaliningrad not lit. The note on the map says "approximate 1922 borders". Dark countries keep modern borders. This is a rough map, not an exact historical one. Videos B and A need a new render by the owner (item 22).

25. **Keep only the newest video per scene (owner, 2026-11-29: "delete every old videos, only keep the newest one so the repo doesn't require long to download").** In `generated-example/` keep ONE video per real scene (the newest `part<LETTER>_<MMDD>_<HHMMSS>.mp4`) plus the owner's reference `first11scene.mp4`. When a new video of a scene is pushed, delete the older video of that scene in the same commit. This replaces the rule "each push gets a new name, no old video is overwritten" in item 12 only as far as old files are removed. Old files stay in git history; use `git clone --depth 1` for a fast download.

26. **Real scene F = S25 to S28 (owner, 2026-11-29: "clone and continue with F", then "yes").** Build real scene F exactly as in section 6 (1260 frames = 42.0 s, composition id `RealF`, file `src/scenes/RealF.tsx`). Same rules as A to E (items 9, 12, 13, 15, 20, 22: calm, YouTube look, narrative graphics, no dot before a graphic, hammer-and-sickle on shields, owner renders the video). Owner accepted the extra idea: in S26 one thin red line moves from the left side (Tsar) to the right side (1922 treaty) so the comparison reads as one flow. Claude does not render the full video.
27. **Images are for education only (owner, 2026-11-29): "ignore all images, those are only used for educational purpose, not publishing".** Claude does not stop or warn about image source, licence or rights any more (this replaces the BLOCKER notes about image sources in section 6 and section 7 item 4; the notes stay as history). Facts in captions must still be correct (item 9 and section 6 limits stay). The owner renders all videos (item 22); Claude does not render. **Real scene G = S29 to S32** (owner, 2026-11-29: "now build G"): build it as in section 6 (972 frames = 32.4 s, composition id `RealG`, file `src/scenes/RealG.tsx`). Same rules as A to F (items 9, 12, 13, 15, 20, 22, 26). Claude checks with `tsc` and stills only.
28. **Real scene H = S33 to S37 (owner, 2026-11-29: "H", after the owner pushed the render of G).** Build it as in section 6 (1119 frames = 37.3 s, composition id `RealH`, file `src/scenes/RealH.tsx`). Same rules as A to G (items 9, 12, 13, 15, 20, 22, 26, 27). Claude checks with `tsc` and stills only; the owner renders. Scene G video (`partG_1129_153056.mp4`) was checked by Claude: 972 frames, 1920x1080, 30 fps, first and last frame (211,19,27), no hard cut. Extra rules for H: (a) the scene has no Lenin on screen in S36 (he was absent); (b) the two documents in S37 use the same red grade (flat cut-outs, no frame border); (c) the label under the date and the pin only use words from the script (Mát-xcơ-va, Đại hội Xô viết toàn Liên bang lần thứ nhất).
29. **Real scene I = S38 to S41, and check H (owner, 2026-11-29: "continue build I, check H").** Build it as in section 6 (1131 frames = 37.7 s, composition id `RealI`, file `src/scenes/RealI.tsx`). Same rules as A to H (items 9, 12, 13, 15, 20, 22, 26, 27, 28). Claude checks with `tsc` and stills only; the owner renders. "Check H" = check the scene H video `partH_1129_160149.mp4` (ffprobe, first and last frame, hard cuts, frames looked at) and list faults. Extra rules for I: (a) the highlights on page #37 follow the subtitle cues (S38 and S39 order: Nga, Ukraina, then Belarus, then Ngoai Kavkaz; page order is РСФСР, УССР, ЗСФСР, БССР); (b) the 1922 cover (#34) is not called the 1922 emblem; (c) no 1924 constitution image exists: a 1922 document must not be shown as the Constitution.
30. **Real scene J = S42 to S45 (owner, 2026-11-29: "clone and continue", then "yes" to "build scene J now?").** Build it as in section 6 (1101 frames = 36.7 s, composition id `RealJ`, file `src/scenes/RealJ.tsx`). Same rules as A to I (items 9, 12, 13, 15, 20, 22, 26, 27, 28, 29). Claude checks with `tsc` and stills only; the owner renders. The owner did not answer the open questions (S37 arrow 8 frames early, shared `Strip` hard edge, portrait #13 source), so they stay open and are NOT fixed in this task. Extra rules for J: (a) S44 limit: the script means the first federal socialist state made of several Soviet republics; do not say that no federal Soviet state existed before (RSFSR, 1918); (b) S45: if an end mark shows the USSR, it is 1991; (c) S43: no economic numbers.

31. **Real scenes K and L = S46 to S48 and S49 to S52, built one after the other (owner, 2026-11-29: "continue build K and L continuously, no question").** Build K (1071 frames = 35.7 s, composition `RealK`, file `src/scenes/RealK.tsx`), then L (1098 frames = 36.6 s, composition `RealL`, file `src/scenes/RealL.tsx`) as in section 6, in this one session, with no question to the owner between them. For these two scenes this replaces "do not start another task without the owner's OK" (section 0) and "start a new chat for a new task". Same rules as A to J (items 9, 12, 13, 15, 20, 22, 26, 27, 28, 29, 30). Claude checks with `tsc` and stills only; the owner renders (item 22). The open questions (S37 arrow, shared `Strip` hard edge, portrait #13 source, S44 wording) stay open and are NOT fixed in this task. Extra rules for K: (a) the world map is a schematic and it says so on screen; no country is lit and no country or person is named that the script does not name; (b) #65 and #49 are flat cut-outs without a frame border; #03 and #43 are not used (older than the USSR). Extra rules for L: (a) S49 mirrors the layout of S29 (portrait #06 on the left, not a mirrored image); no invented quote; (b) S52 credits show only what `catalog/IMAGE_CATALOG.*` states for each image used in A to L; a field that the catalog does not state shows as "chưa xác minh" and is never guessed; (c) L is the last scene: its closing transition covers to red and the video ends there. The token is used per command for fetch and push and is not saved.

## 1. What a "scene" is (owner)
- The numbers S01 ... S52 are **generation units**. They exist only so each piece is easier to write and render.
- They are **not** real scenes and they are **not** cuts in the final video.
- A **real scene lasts 30 to 45 seconds**. A transition happens **only between real scenes**.
- Inside a real scene the picture keeps flowing: one continuous background, elements arrive, change and leave without a full-screen cut, motion and VFX run all the time.
- Plan every part as real scenes first (about 30 to 45 s each), then split each one into S-units for rendering.
- Part 1 (S01 to S11, 73 s) is proposed as two real scenes: A = S01 to S05 (about 33 s), B = S06 to S11 (about 40 s). Not built yet; confirm with the owner before a long render.

## 2. Look and feel (owner)
- Combine **real images** and Remotion. Prefer **real image backgrounds** (YouTube documentary style). Reference look: `generated-example/first11scene.mp4` (see section 0b item 9).
- One style for the whole video. No PowerPoint look, no mixed styles.
- Transitions and animation must be seamless, flowy and smooth. Add VFX to every scene so the video feels alive.
- "Hard" or "bricked" motion is a fault: use soft easing, overlap motion, add atmosphere (see technical rules).

32. **One-click final video, then fix the open problems (owner, 2026-11-29: "Give me the command one click script to merge, add subtitle first. push to github. then fix the problems").** (a) One script, `project-bundle/make_final.mjs` (`npm run final` in `project-bundle/`): finds the newest `part<A..L>_*.mp4` per scene in `generated-example/` (renders only the missing scenes), joins them without re-encode, burns the subtitles (all cues in `project-bundle/subtitle_cues.json`, absolute frames, made by `gen_cues.py` from `scenes.json`, `cues.json` and section 6), writes `subtitles/subtitles_FINAL.srt` and `.ass`, splits the result into parts under 90 MB (section 3), and pushes to GitHub (item 25: only the newest final stays). Order: join -> subtitles -> push. (b) Then Claude fixes the open problems that are still open: S37 arrow about 8 frames early in scene H, and the hard edge of the shared `Strip` in scenes B to H. Portrait #13 source is not a problem any more (item 27). Claude does not render (item 22); the owner re-renders the changed scenes and runs the script again. **Status (2026-11-29): (a) built and tested with `LIMIT=25`; (b) both fixes are in code (S37 shield first, then arrow; `Strip` runs to the frame bottom). The owner re-renders B to H, then runs `npm run final`.**

33. **Clone and continue = check the videos and fix bugs (owner, 2026-11-30: "clone and continue", with the skills remotion-create and remotion-best-practices).** Do the task under **Now** in `PROGRESS.md` ("owner rendered all new scenes, check for bug, error and fix"): (1) check the final video and every scene video (frames, size, fps, codec, joins, hard edge at y 890, subtitle zone y >= 860); (2) fix each bug in code, `npx tsc` must print nothing, push the code BEFORE the stills check; (3) tell the owner which scene to render again. Claude does not render (item 22). Remotion skill rules: keep the existing project, do not scaffold a new one, do not overwrite changes the owner made outside the chat. The token is given in the chat: use it per command only, never save it; the owner must delete it afterwards.

34. **Make dead moments alive, and fix scene C (owner, 2026-11-30: "I still want to improve the video, first there are some part that doesnt feel alive, like 6:02 or 0:44, it feels weird, check for similar issue also fix scene C").** (a) Time 0:44 and 6:02 of `final_1130_105205` feel not alive. Find the cause, find every similar moment in the final video (still or empty stretches), and fix them in code (same rules as items 9 and 13: calm, no sparks, pings, glints, sweeps, embers; photo drift, draw-on lines, soft rise are fine). (b) Fix scene C (`RealC.tsx`), including the S13 subtitle cues that read at 18.7 and 18.6 chars per second (target 16). Claude does not render (item 22); the owner re-renders the changed scenes, then runs `npm run final`. Push code BEFORE the stills check (item 5/21).
35. **Sub-animation / "soul" attempts are cancelled (owner, 2026-11-30: "eh ignore it, revert all changes").** Claude tried secondary motion (wiggle on every letter, icon, photo; then a wind-up/stretch version of scene C1; then a black-hole version). The owner disliked all of them. **All of it is reverted: the code is back at commit `277f9f3` (RealC, RealA, kit, realparts); `src/life.ts` is deleted.** Do NOT add wind-up, stretch, overshoot, tilt, wiggle or idle sway anywhere. The only change that stays from that chat is the item 36 below.
36. **Final video under 7:00, preferably under 6:59 (owner, 2026-11-30: "make video under 7:00 preferably under 6:59 so no mistake occur, you can speed up the intro, remove the credits, I will add them to the description; if it is still not under 6:59, you think").** Was 7:18 = 13149 frames. Now (all numbers are in `gen_cues.py`, `make_final.mjs`, `src/scenes/RealA.tsx`, `RealL.tsx`): (a) **credits removed**: scene L is 858 frames (was 1098); S52 had no subtitle; L3 (the date) fades out at 846 to 858 under the closing red cover, so the video ends on the date; the credits text stays in `src/credits.ts` for the owner's description. (b) **intro faster**: the first 240 frames of scene A (title, no subtitle) play in 105 frames (time runs 2.29 times faster there, `warp()` in `RealA.tsx`); scene A is 849 frames (was 984); from content frame 240 on nothing changes; `RealScene` got an optional `total` prop so the end transition stays right. (c) **The 3% speed-up is REMOVED** (owner, 2026-11-30: "please don't do speed up, it is already fast for our narrator"). `SPEED = 1.0` in `gen_cues.py`; `make_final.mjs` adds no `setpts` filter when speed is 1. Result: 12774 frames = **7:05.8**. This is still OVER 6:59, so `make_final.mjs` refuses to run until at least **205 more frames (6.8 s)** are cut. OPEN: the owner says how to cut (item 37). **The owner must re-render A and L** (`node render_examples.mjs A L`) once the new cut is built. B to K are NOT re-rendered unless the cut changes them; the old `partA` and `partL` videos in `generated-example/` have the old frame counts and `make_final.mjs` will refuse them.
37. **NO speed-up of the video, ever (owner, 2026-11-30: "please don't do speed up, it is already fast for our narrator").** The narrator already reads at 16 to 17 chars/s in the cues. Do not use `setpts`, `atempo`, a SPEED factor, or shorter units that push the reading speed higher. Keep `SPEED = 1.0`. To get under 6:59 (12569 frames or fewer) cut something else: a longer intro cut, a shorter pause between sentences (now about 0.5 s, 48 of them), or a cut of narration text (about 7 s = one sentence). Facts measured on 2026-11-30: no silent gap over 1.5 s exists except the intro (116 frames before the first cue); all 48 pauses between units are 10 to 19 frames; scenes add up to exactly the unit times (no hidden slack).

38. **Owner chose option 2 (2026-11-30): shorten the pause between sentences from 0.6 s to 0.4 s; "the content stay the same"; "yes, just make sure nothing changes".** Rules: (a) same text, same images, same order, same narrator reading speed: the cue window of each sentence keeps its length (`gen_cues.py` moves each cue START by the cuts before it and keeps the cue LENGTH, so chars/s stay 16 to 17); (b) every pause is cut to 12 frames, never below (measured: 46 pauses of 18 frames, 1 of 17, 1 of 12, 1 of 9; cutting to 12 saves 281 frames: 12774 -> 12493 = **6:56.4**, 2.6 s under 6:59; 0.47 s would give 6:59.6 = too long); (c) no speed-up (item 37).
   **Method (built for scene B, 2026-11-30): the scene code stays on its OLD timeline.** `kit.tsx` has `cutFrame(frame, cuts)` and `cutLen(cuts)`. The scene does `const f = cutFrame(useCurrentFrame(), CUTS_X)` once; all its own frame numbers are unchanged; `REAL_X_FRAMES = OLD - cutLen(CUTS_X)`; `RealScene` gets `total={OLD}` so the end Transition stays right. `CUTS_X` = list of `[start, length]` on the old timeline, each one in a STILL hold: the last frames before a Beat's `to`, and for the scene end just before the end Transition (`OLD - 13 - 6`, `TL` = 12). The same list is `CUTS['X']` in `gen_cues.py`; `make_final.mjs` `FRAMES` gets the new length. **The background photo has its own list `CUTS_X_BG`** (same lengths): a photo dissolve (24 frames before a Beat starts) must NOT be cut, so the bg cut sits just before the dissolve starts (the old photo only drifts there); the dissolve and the next Beat still end on the same frame. The scene passes `frame={fb}` to `RealScene` (bg, ambient, camera sway, grain, end Transition) and `f` to the Beats and graphics.
   **Check (done for B):** `npx tsc` = no output; frames of old code vs new code, same content frame: equal within render noise (old vs old rerun differs by 0.1 of 255 too); frame-to-frame step at each of the 6 cuts = normal step (grain gives about 1.7 to 2.4); one exception: bg cut 3 has a 1 px camera-sway step for one frame. Tools: `learn-the-code/tools/item38_seam_render.sh` and `item38_seam_check.py`. **Status: scene B built (1206 -> 1171 frames, `CUTS['B']` in `gen_cues.py`). Scenes A, C to L: NOT built. The final video is still 12739 frames = 7:04.6 until all scenes are cut (target 12493).** The owner renders B (`node render_examples.mjs B`) and looks at it first; do the other scenes after the owner says OK.

39. **One-time final command; voice, SFX and music (owner, 2026-11-30: "give me a one time run command to render the final, one more thing, i have the voice file, can you add sfx and background music and voice to the final if i send it to you").** (a) `npm run final` in `project-bundle/` is the one-time command: it renders every scene video that is missing OR has the wrong frame count (new, `make_final.mjs`), joins, burns the subtitles, splits under 90 MB and pushes. It checks the plan length (under 6:59) BEFORE any render and stops at once if the plan is too long; today it stops (plan 12739 frames = 7:04.6) because scenes A and C to L are not cut yet (item 38). (b) Audio: NOT started. Claude cannot download music (network limit) and cannot listen: it can only measure (duration, loudness, silence gaps, sync). Needs from the owner: the voice file (mp3/wav/m4a), a licensed music file or a mood, and a choice: Claude makes simple SFX (whoosh at scene transitions, soft hit at the end) or the owner sends a pack. Plan: measure the real voice (sentence starts by silence detection) against the 50 sentences and 117 cues BEFORE cutting the other scenes, because the real voice may change the cuts (item 38). Then a new step `mix_audio` (ffmpeg: voice 0 dB, music about -20 dB and ducked under the voice, SFX low, loudness -16 LUFS, video copied without re-encode). Owner listens: that check cannot be done by Claude.

40. **Voice: cut the empty time, Claude makes the SFX, owner adds the music (owner, 2026-11-30: "you can cut the voice file, there is empty duration in them, you make the sfx, ill add background music myself").** This is option 2 of the question in `PROGRESS.md`. (a) The voice files (`project-bundle/audio/voice_*.m4a`, 431.4 s and 433.9 s) are longer than the plan (12493 frames = 416.4 s). Claude cuts the EMPTY time (silence at the start, at the end and in the pauses between sentences) with ffmpeg. No speed-up (item 37). Never cut inside a word. Never cut a pause below 0.4 s (item 38). The original files stay unchanged; work files go in `project-bundle/audio/work/` (not pushed); the cut voice file is pushed as `project-bundle/audio/voice_cut.m4a`. (b) Claude makes the SFX with ffmpeg (no download): a soft whoosh at each scene join and a soft hit at the end. SFX stay low. (c) The owner adds the background music himself, so Claude adds NO music and the mix has no music track. (d) The final video must be under 6:59 (item 36). If the cut voice is still longer than 6:59, Claude reports the exact number and asks; it does not speed up the voice. (e) Claude cannot listen: it measures (duration, silence, loudness) and the owner listens. Order: write rule -> measure -> cut -> sync check with the 117 cues -> SFX -> `mix_audio` step in `make_final.mjs`.

41. **Owner question (2026-11-30, new chat: "clone and continue ... can i render the under 7 minute video now").** Answer: NOT yet. Checked: `NOPUSH=1 node make_final.mjs` stops at once: plan 12739 frames = 7:04.6 (limit 12569 frames, so at least 170 frames must go). Only scene B (1171) is cut; scenes A (849) and L (858) are cut by item 36; C to K still have the old pauses. The voice is not aligned to the cues and not cut (item 40 steps 2 to 7 are open). Blocker for the owner: run `project-bundle/audio/transcribe.py` once and push `voice_ban2.words.json`. No code change in this chat.

42. **Cut scenes C to K first (owner, 2026-11-30: "cut scene C to K first, before doing anything else").** Method = item 38 (pause 18 -> 12 frames, same text, same images, cue length unchanged, no speed-up). 35 cuts of 6 frames in C to K (C 2, D 4, E 5, F 4, G 4, H 5, I 4, J 4, K 3); pauses already shorter than 18 frames (C: 9 and 12) are not cut. Cut places were MEASURED, not guessed: Claude rendered the frames around every pause (old code, 25% size) and took the 6-frame window with the smallest picture jump; a join cut always ends before the end Transition (it starts 13 frames before the scene end). Result: C 978, D 921, E 1242, F 1236, G 948, H 1089, I 1107, J 1077, K 1053 frames; with B 1171, A 849, L 858 the plan is **12529 frames = 6:57.6** (under 6:59). Files: `CUTS_<X>`, `<X>_OLD`, `cutFrame` in `src/scenes/Real<C..K>.tsx` (same numbers as CUTS in `gen_cues.py`, which also regenerated `subtitle_cues.json`, `subtitles_FINAL.*`, `final_plan.json`), `FRAMES` in `make_final.mjs`. Scenes A and L are NOT cut (not needed for 6:59). The owner must re-render C to K (`node render_examples.mjs C D E F G H I J K`; B too if the owner has not re-rendered it since item 38).

## 3. Delivery (owner)
- **No zip (owner, 2026-11-29).** Do **not** build or send `project-bundle.zip` anymore. The GitHub repo is the delivery: the owner clones it or downloads it from GitHub. The old line in `README.md` that says to reproduce `project-bundle.zip` is **obsolete**; this file wins. Do not add the zip back. (The old `project-bundle.zip` that is already in the repo stays until the owner says to delete it.)
- Show the video file first when the owner asks for it.
- Keep a clear record in `project-bundle/STATUS.md`: what changed, what is done, what is open.
- Explanations for the owner follow the style in the owner's Claude preferences (short, simple English, steps with a "done" condition, a short 80/20 summary at the end).

- **Put everything that is done on GitHub (owner).** See section 0b: push after **every** change, not only after a finished task. Add all the results to the GitHub repo: code and docs, `STATUS.md`, `PROGRESS.md`, and every generated video. Put videos in `generated-example/` (do not overwrite the owner's files there; name it by section 0b item 12: `part<LETTER>_<MMDD>_<HHMMSS>.mp4`). Do not leave finished work only in the chat.
- Pushing needs a GitHub token from the owner (fine-grained, only this repo, Contents = Read and write, short expiry). Use it only for the push, never save it in a file or in the git config, and remind the owner to delete it afterwards. If there is no token, say so clearly, commit locally, and tell the owner which files changed.
- GitHub rejects any single file over 100 MB. **If a file is over 100 MB, split it into parts under 90 MB and push the parts in separate commits and pushes (owner, 2026-11-29).** Do not drop the file and do not skip the push. Rules for splitting:
  - **Video:** cut by time at clean points, no re-encode, so each part plays alone: `ffmpeg -i big.mp4 -c copy -f segment -segment_time 60 -reset_timestamps 1 name_part%02d.mp4`. Lower `-segment_time` until every part is under 90 MB. Name parts `name_part01.mp4`, `name_part02.mp4`, ... in `generated-example/` (`name` = the item 12 name without `.mp4`).
  - **Any other big file:** `split -b 90M -d file file.part_` and push the parts.
  - **Always** add a short `README` line (next to the parts, or in `PROGRESS.md`) that says how to join them: video `ffmpeg -f concat -safe 0 -i list.txt -c copy name.mp4`; other file `cat file.part_* > file`.
  - A single push may also fail when it is very large: push the parts one by one (`git add part01 && commit && push`, then part 02, ...).
  - Check each part: size under 90 MB, and the join test gives the same size as the original (`ls -l`) or, for video, the same duration (`ffprobe`).
  - If the remote has new commits, fetch and merge first; never overwrite the owner's changes.

## 4. Technical rules (technical)
- Layout 1920 x 1080 at 30 fps. Title zone y 40 to 150. Content y 160 to 840. **Subtitle zone y >= 860 stays empty.**
- Build only with `Scene`, `Head`, `PhotoFrame`, `WipeText`, `Icon`, `Ping`, `Sparks`, `Glint` from `project-bundle/src/kit.tsx`. Do not use the old `Generic.tsx` slam style.
- Easing: `EXPO` for arrivals, `BACK` for small overshoot, `SMOOTH` for lines and sweeps. Never linear, never hard cubic.
- No slow zoom. Nothing stays fully still. VFX: rare and quiet (see section 0b item 9).
- Speed: this machine has 1 CPU core and software graphics. Do not use CSS `filter`, `mix-blend-mode` or blurred shadows. Use gradients, small divs and SVG.
- Do not edit `src/` while a render queue is running (each scene re-reads the code when it starts).
- The `Transition` in `kit.tsx` goes only at the start and end of a **real** scene (see section 1), not at every S-unit.
- Verify every render: size and fps with `ffprobe`, cut frames with `learn-the-code/tools/check_cuts.py`, and look at frames. Say clearly what was **not** checked.
- Do not claim work that was not done. Say when a render or push did not finish.

## 5. Where things are
- `project-bundle/` the Remotion project (source, public assets, scripts, subtitles).
- `project-bundle/STATUS.md` progress log and open to-do list.
- `learn-the-code/` annotated copies of the animation code and the commands used (for the owner to read and learn).
- `generated-example/` example videos: `first11scene.mp4` from the owner, and the videos Claude generates (for example `part1_smooth_S01-S11.mp4`, Part 1 in the smooth style, 73 s).
- `PROGRESS.md` live plan: Now, Done, Next, open questions, log. Read it first, update it while you work.
- `INSTRUCTIONS.md` this file.

## 6. Plan for real scenes F to L (owner approved the section on 2026-11-29)

Status: **plan only. Nothing is built.** This plan replaces the S25-S52 rows of `project-bundle/STORYBOARD.md` where they differ. Scene times are longer than in `scenes.json` where subtitles were too fast (16 characters per second). `scenes.json` and `cues.json` hold these times and cues (updated 2026-11-29).

| Scene | Units | Topic | Frames | Seconds | Starts at |
|---|---|---|---|---|---|
| F | S25-S28 | Equality, the Tsar comparison, the Soviets | 1260 | 42.0 | 2:59.90 |
| G | S29-S32 | Lenin summary, start of the process | 972 | 32.4 | 3:41.90 |
| H | S33-S37 | 1919-1922, the Congress, the documents | 1119 | 37.3 | 4:14.30 |
| I | S38-S41 | Four republics, USSR, Constitution 1924 | 1131 | 37.7 | 4:51.60 |
| J | S42-S45 | Meaning | 1101 | 36.7 | 5:29.30 |
| K | S46-S48 | World effect, first conclusion | 1071 | 35.7 | 6:06.00 |
| L | S49-S52 | Conclusion and credits | 1098 | 36.6 | 6:41.70 |

End of video: 7:18.30. Start times assume A to E = 179.9 s.

### Rules for all scenes F to L
- Items 9, 12, 13 and 15 of section 0b apply: full-screen photo, calm motion, narrative graphics on a feathered gradient, no dot before a graphic, icons reveal bottom to top.
- One top caption at a time. A caption leaves 12 frames before the next one starts (`until` = next `at` - 12). No caption in the last 12 frames of a scene except the one that is already on screen.
- Light-leak Transition only at the start and end of a real scene.
- Subtitle zone y >= 860 stays empty in the picture. Subtitles come from the cues below.
- Image numbers (#) are from `project-bundle/catalog/IMAGE_CATALOG.md`. "New crop" = not the crop used before. Photos are mood only unless a card says otherwise. Look at each baked image before use.
- A "Source: script" card was checked only against the owner's script, not an outside source.

### Real scene F = S25-S28: Equality, the Tsar comparison, the Soviets
`RealF`, `src/scenes/RealF.tsx`, **1260 frames = 42.0 s**, video time 2:59.90 to 3:41.90.

#### S25 | frames 0-360 | 12.0 s
- Subtitles (frames in this scene):
  - 10-90: Tư tưởng ấy thể hiện một quan điểm tiến bộ
  - 90-161: trong việc giải quyết vấn đề dân tộc,
  - 161-241: hướng tới xây dựng một nhà nước thống nhất
  - 241-352: nhưng vẫn tôn trọng quyền bình / đẳng của các nước cộng hòa.
- Show: Background #72 (peasant family, 1909-1915, mood only, new bake). Large scales icon, centre: left pan THỐNG NHẤT, right pan BÌNH ĐẲNG. The beam tilts, then settles level.
- Top captions: `QUAN ĐIỂM TIẾN BỘ` at 12; `NHÀ NƯỚC THỐNG NHẤT` at 161; `TÔN TRỌNG BÌNH ĐẲNG` at 241.
- Limits: "Progressive" is the judgement of the script. Do not add a claim that equality was complete in practice.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S26 | frames 360-774 | 13.8 s
- Subtitles (frames in this scene):
  - 370-441: Đây cũng là điểm khác biệt đáng chú ý
  - 441-526: khi so sánh với chế độ Nga hoàng trước đây –
  - 526-585: một chế độ quân chủ chuyên chế,
  - 585-664: trong đó quyền lực tập trung vào hoàng đế
  - 664-766: và tồn tại sự bất bình đẳng, / áp bức giữa các dân tộc.
- Show: Split screen, the divider wipes down. Left: #13 crop (portrait, source NOT verified, no name on screen) with crown icon and arrows into one point. Right: three equal circles under the label HIỆP ƯỚC 1922. Left words arrive on cues 3-5.
- Top captions: `ĐIỂM KHÁC BIỆT` at 370; `CHẾ ĐỘ NGA HOÀNG` at 441; `QUÂN CHỦ CHUYÊN CHẾ` at 526; `QUYỀN LỰC Ở HOÀNG ĐẾ` at 585; `BẤT BÌNH ĐẲNG DÂN TỘC` at 664.
- Limits: A Duma existed from 1906, so do not write "no parliament". Keep to the script words.
- Source: script; Fundamental Laws 1906 (search result only, page not read) [L1].
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S27 | frames 774-1020 | 8.2 s
- Subtitles (frames in this scene):
  - 784-874: Bên cạnh đó, nhà nước Xô viết đề cao vai trò
  - 874-1012: của công nhân, nông dân và binh / lính thông qua hệ thống các Xô viết.
- Show: Background #03 poster 1921, lower crop (marchers; scene E used the top). Three icons rise bottom to top: gear, wheat, helmet (new icon). Three lines join into one node XÔ VIẾT.
- Top captions: `NHÀ NƯỚC XÔ VIẾT` at 784; `CÔNG · NÔNG · BINH` at 874.
- Limits: No claim about how free the elections of the Soviets were.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S28 | frames 1020-1260 | 8.0 s
- Subtitles (frames in this scene):
  - 1030-1123: Đây là mô hình tổ chức / chính quyền được xây dựng
  - 1123-1252: trên cơ sở những quan điểm chính / trị mới sau Cách mạng tháng Mười.
- Show: Background #36 (treaty articles page, dim 0.75). Vertical diagram, top to bottom: ĐẠI HỘI XÔ VIẾT -> BAN CHẤP HÀNH TRUNG ƯƠNG -> HỘI ĐỒNG DÂN ỦY. Small label: THEO HIỆP ƯỚC 1922. Each box is a label on the gradient, no bordered card.
- Top captions: `MÔ HÌNH CHÍNH QUYỀN` at 1030; `QUAN ĐIỂM CHÍNH TRỊ MỚI` at 1123.
- Limits: Write HỘI ĐỒNG DÂN ỦY. The storyboard phrase "Hội đồng Bộ trưởng Dân ủy" is wrong. The Presidium is left out for simplicity.
- Source: Treaty articles 2 and 11 [S1].
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

### Real scene G = S29-S32: Lenin summary, start of the process
`RealG`, `src/scenes/RealG.tsx`, **972 frames = 32.4 s**, video time 3:41.90 to 4:14.30.

#### S29 | frames 0-303 | 10.1 s
- Subtitles (frames in this scene):
  - 10-82: Có thể khẳng định, tư tưởng của Lê-nin
  - 82-175: về một liên bang tự nguyện, / bình đẳng và đoàn kết
  - 175-295: đã đặt nền tảng quan trọng cho / sự ra đời của Liên bang Xô viết.
- Show: Flat portrait #06 right side. Three bars build a base from the bottom: TỰ NGUYỆN, BÌNH ĐẲNG, ĐOÀN KẾT; the label LIÊN BANG XÔ VIẾT stands on them. Background #77, new crop.
- Top captions: `TƯ TƯỞNG CỦA LÊ-NIN` at 12; `NỀN TẢNG QUAN TRỌNG` at 175.
- Limits: Principles only. No quotation marks and no invented quote from Lenin.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S30 | frames 303-477 | 5.8 s
- Subtitles (frames in this scene):
  - 313-384: Quá trình thành lập Liên bang Xô viết
  - 384-469: được đánh dấu bằng những sự kiện quan trọng.
- Show: Background #57, left crop. One timeline draws on: 1917 | 1919-1922 | 30.12.1922 | 31.1.1924. Nodes show only after the line reaches them.
- Top captions: `QUÁ TRÌNH THÀNH LẬP` at 313; `NHỮNG MỐC QUAN TRỌNG` at 384.
- Limits: Use only these four marks.
- Source: script; [S1] [S2].
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S31 | frames 477-669 | 6.4 s
- Subtitles (frames in this scene):
  - 487-579: Sau thắng lợi của Cách / mạng tháng Mười năm 1917,
  - 579-661: chính quyền Xô viết được thành lập tại Nga.
- Show: Keep the timeline. Node 1917 turns red. Background #08 (women, Petrograd 1917, verified), new crop.
- Top captions: `CÁCH MẠNG THÁNG MƯỜI 1917` at 487; `CHÍNH QUYỀN XÔ VIẾT` at 579.
- Limits: #08 shows a march of women, not the October rising. No caption on the photo.
- Source: script; catalog #08.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S32 | frames 669-972 | 10.1 s
- Subtitles (frames in this scene):
  - 679-821: Trong những năm tiếp theo, cùng với sự / phát triển của phong trào cách mạng,
  - 821-964: các nước cộng hòa Xô viết lần lượt ra / đời tại những vùng lãnh thổ khác nhau.
- Show: Dark map, outline draw-on (different from scene B). Light in time order: Nga -> Ukraina -> Bê-la-rút -> Ngoại Kavkaz. BLOCKER: correct the map to 1922 borders first, or remove inner borders and mark it as a schematic.
- Top captions: `PHONG TRÀO CÁCH MẠNG` at 679; `CÁC NƯỚC CỘNG HÒA RA ĐỜI` at 821.
- Limits: No dates on the map. Ukraine: first proclaimed 25.12.1917; Belarus: 1.1.1919. The federation of Transcaucasia dates from 1922; do not light it as a 1917-1919 state.
- Source: [S4] [S5] [S6].
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

### Real scene H = S33-S37: 1919-1922, the Congress, the documents
`RealH`, `src/scenes/RealH.tsx`, **1119 frames = 37.3 s**, video time 4:14.30 to 4:51.60.

#### S33 | frames 0-273 | 9.1 s
- Subtitles (frames in this scene):
  - 10-92: Trong giai đoạn từ năm 1919 đến năm 1922,
  - 92-183: các nước cộng hòa Xô / viết từng bước tăng cường
  - 183-265: hợp tác về quân sự, kinh tế và chính trị.
- Show: Background #54 (drill, 1920, no names), new crop. A bar 1919-1922 fills. Icons: helmet (QUÂN SỰ), factory (KINH TẾ), people (CHÍNH TRỊ).
- Top captions: `GIAI ĐOẠN 1919-1922` at 12; `TĂNG CƯỜNG HỢP TÁC` at 183.
- Limits: Add no treaty or date that the script does not give.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S34 | frames 273-504 | 7.7 s
- Subtitles (frames in this scene):
  - 283-390: Mối quan hệ liên kết ngày / càng chặt chẽ đã tạo tiền đề
  - 390-496: cho việc thành lập một nhà / nước liên bang thống nhất.
- Show: Background #78 (Prokudin-Gorsky, mood only; 800 px, dim 0.65). Four steps rise from left to right and end at the shield LIÊN BANG.
- Top captions: `LIÊN KẾT CHẶT CHẼ` at 283; `TIỀN ĐỀ THỐNG NHẤT` at 390.
- Limits: Mood photo only.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S35 | frames 504-681 | 5.9 s
- Subtitles (frames in this scene):
  - 514-610: Đến năm 1922, vấn đề thống / nhất các nước cộng hòa
  - 610-673: được đặt ra một cách chính thức.
- Show: Large year counts 1919 -> 1922 and stops red. Background #56, new crop.
- Top captions: `NĂM 1922` at 514; `VẤN ĐỀ THỐNG NHẤT` at 610.
- Limits: No day or month here.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S36 | frames 681-888 | 6.9 s
- Subtitles (frames in this scene):
  - 691-771: Ngày 30 tháng 12 năm 1922, tại Mát-xcơ-va,
  - 771-880: Đại hội Xô viết toàn Liên bang / lần thứ nhất được tổ chức.
- Show: Background #76, new crop (Bolshoi; date and licence NOT verified). Large 30.12.1922, a pin MÁT-XCƠ-VA.
- Top captions: `30.12.1922 · MÁT-XCƠ-VA` at 691; `ĐẠI HỘI XÔ VIẾT LẦN I` at 771.
- Limits: Do NOT show Lenin (ill, absent). Do not use #14, #15, #22 or `hall` as the Congress. Do not say the building photo was taken that day.
- Source: [S3]; catalog #76.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S37 | frames 888-1119 | 7.7 s
- Subtitles (frames in this scene):
  - 898-1023: Đại hội đã thông qua Tuyên ngôn / thành lập và Hiệp ước thành lập
  - 1023-1111: Liên bang Cộng hòa Xã hội chủ nghĩa Xô viết.
- Show: Cover #34 slides in flat, then page 1 #66 slides in beside it. Full colour or the red grade, one choice for all documents.
- Top captions: `THÔNG QUA HAI VĂN KIỆN` at 898; `TUYÊN NGÔN VÀ HIỆP ƯỚC` at 1023.
- Limits: Say THÔNG QUA as the script does. Final confirmation came with the 1924 Constitution (not verified in this check; do not add it on screen).
- Source: script; catalog #34 #66.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

### Real scene I = S38-S41: Four republics, USSR, Constitution 1924
`RealI`, `src/scenes/RealI.tsx`, **1131 frames = 37.7 s**, video time 4:51.60 to 5:29.30.

#### S38 | frames 0-291 | 9.7 s
- Subtitles (frames in this scene):
  - 10-92: Ban đầu, Liên bang gồm bốn nước cộng hòa:
  - 92-183: Một là, Cộng hòa Xã hội / chủ nghĩa Xô viết Nga.
  - 183-283: Hai là, Cộng hòa Xã hội / chủ nghĩa Xô viết Ukraina.
- Show: Page #37 cut-out, signature block. Highlight column 1 (РСФСР), then column 2 (УССР). Source px (797x1100 file): column 1 x 35-237, column 2 x 237-382, y from 310. Check on a still.
- Top captions: `BỐN NƯỚC CỘNG HÒA` at 12; `1. NGA` at 92; `2. UKRAINA` at 183.
- Limits: Highlight starts with the matching subtitle cue.
- Source: [S1]; image #37.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S39 | frames 291-531 | 8.0 s
- Subtitles (frames in this scene):
  - 301-396: Ba là, Cộng hòa Xã hội / chủ nghĩa Xô viết Belarus.
  - 396-523: Bốn là, Cộng hòa Xã hội chủ nghĩa / Xô viết Liên bang Ngoại Kavkaz.
- Show: Same page, no cut. Page order is РСФСР, УССР, ЗСФСР, БССР. So highlight column 4 (БССР, x 527-750) for Belarus, THEN column 3 (ЗСФСР, x 382-527). End: all four lit.
- Top captions: `3. BÊ-LA-RÚT` at 301; `4. NGOẠI KAVKAZ` at 396.
- Limits: Do not light the columns from left to right.
- Source: [S1]; image #37.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S40 | frames 531-831 | 10.0 s
- Subtitles (frames in this scene):
  - 541-670: Sự kiện ngày 30 tháng 12 năm 1922 / đánh dấu sự ra đời chính thức
  - 670-768: của Liên bang Cộng hòa / Xã hội chủ nghĩa Xô viết,
  - 768-823: thường được gọi là Liên Xô.
- Show: Cover #34, crop to the emblem and title. The words LIÊN XÔ rise large and red.
- Top captions: `SỰ RA ĐỜI CHÍNH THỨC` at 541; `LIÊN XÔ` at 768.
- Limits: Do not call the emblem on the cover "the 1922 emblem" (its date is not verified).
- Source: script; catalog #34.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S41 | frames 831-1131 | 10.0 s
- Subtitles (frames in this scene):
  - 841-898: Đến ngày 31 tháng 1 năm 1924,
  - 898-989: Hiến pháp đầu tiên của / Liên Xô được thông qua,
  - 989-1123: tiếp tục hoàn thiện cơ sở pháp lý / và tổ chức của nhà nước liên bang.
- Show: Background #57, new crop. Large 31.1.1924, book icon, line to LIÊN BANG.
- Top captions: `31.1.1924` at 841; `HIẾN PHÁP ĐẦU TIÊN` at 898; `HOÀN THIỆN PHÁP LÝ` at 989.
- Limits: The repo has no 1924 constitution image. Do not present a 1922 document as the Constitution.
- Source: [S2].
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

### Real scene J = S42-S45: Meaning
`RealJ`, `src/scenes/RealJ.tsx`, **1101 frames = 36.7 s**, video time 5:29.30 to 6:06.00.

#### S42 | frames 0-300 | 10.0 s
- Subtitles (frames in this scene):
  - 10-131: Sự ra đời của Liên bang Xô viết / mang ý nghĩa lịch sử to lớn,
  - 131-224: không chỉ đối với các / nước cộng hòa thành viên
  - 224-292: mà còn đối với tình hình thế giới.
- Show: Globe (as scene A) with two ripples: inner = member republics, outer = world. Background #50 (drawing, 1924).
- Top captions: `Ý NGHĨA LỊCH SỬ` at 12; `VỚI CÁC NƯỚC THÀNH VIÊN` at 131; `VỚI THẾ GIỚI` at 224.
- Limits: This is the judgement of the script.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S43 | frames 300-660 | 12.0 s
- Subtitles (frames in this scene):
  - 310-423: Trước hết, đây là kết quả của / quá trình đoàn kết và hợp tác
  - 423-483: giữa các nước cộng hòa Xô viết,
  - 483-573: tạo điều kiện để cùng / nhau củng cố chính quyền,
  - 573-652: khôi phục kinh tế và xây dựng xã hội mới.
- Show: Background #49 (painting, 1926). Four shields join into a chain; three labels: CHÍNH QUYỀN, KINH TẾ, XÃ HỘI MỚI.
- Top captions: `ĐOÀN KẾT VÀ HỢP TÁC` at 310; `CỦNG CỐ CHÍNH QUYỀN` at 483; `XÂY DỰNG XÃ HỘI MỚI` at 573.
- Limits: No economic numbers.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S44 | frames 660-906 | 8.2 s
- Subtitles (frames in this scene):
  - 670-769: Thứ hai, sự thành lập / Liên Xô đánh dấu sự ra đời
  - 769-898: của nhà nước liên bang xã hội / chủ nghĩa đầu tiên trên thế giới.
- Show: Dark schematic map. One red area glows. Large words ĐẦU TIÊN.
- Top captions: `NHÀ NƯỚC LIÊN BANG XHCN` at 670; `ĐẦU TIÊN TRÊN THẾ GIỚI` at 769.
- Limits: CHECK WITH TEACHER: Soviet Russia (RSFSR, 1918) already called itself a socialist federative republic. The script means the union of several Soviet republics.
- Source: script; [S7] (search result only).
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S45 | frames 906-1101 | 6.5 s
- Subtitles (frames in this scene):
  - 916-997: Đây là một sự kiện có ảnh hưởng sâu rộng
  - 997-1093: đến tiến trình phát triển / của lịch sử hiện đại.
- Show: Timeline from 1922 along THẾ KỈ XX. A wave moves along it. Background #20 (1927 map page).
- Top captions: `ẢNH HƯỞNG SÂU RỘNG` at 916; `LỊCH SỬ HIỆN ĐẠI` at 997.
- Limits: If an end mark shows the USSR, it is 1991.
- Source: script; 1991 is general knowledge.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

### Real scene K = S46-S48: World effect, first conclusion
`RealK`, `src/scenes/RealK.tsx`, **1071 frames = 35.7 s**, video time 6:06.00 to 6:41.70.

#### S46 | frames 0-417 | 13.9 s
- Subtitles (frames in this scene):
  - 10-98: Thứ ba, sự ra đời của / Liên Xô đã cổ vũ mạnh mẽ
  - 98-218: phong trào cách mạng và phong / trào đấu tranh giải phóng dân tộc
  - 218-300: tại nhiều quốc gia, đặc biệt là các dân tộc
  - 300-409: đang đấu tranh chống chủ nghĩa / thực dân và giành độc lập.
- Show: Flat cut-outs: #65 (1920s) and #49 (1926), plus thin ripples on a schematic world map.
- Top captions: `CỔ VŨ MẠNH MẼ` at 12; `GIẢI PHÓNG DÂN TỘC` at 98; `GIÀNH ĐỘC LẬP` at 300.
- Limits: Do not use #03 or #43 here: they are older than the USSR. Name no country or person that the script does not name.
- Source: script; [S8] (search result only).
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S47 | frames 417-621 | 6.8 s
- Subtitles (frames in this scene):
  - 427-524: Từ đó, Liên Xô trở thành / một nhân tố quan trọng
  - 524-613: trong đời sống chính trị quốc tế thế kỉ XX.
- Show: Schematic world map. Ripples go out from Moscow.
- Top captions: `NHÂN TỐ QUAN TRỌNG` at 427; `CHÍNH TRỊ QUỐC TẾ` at 524.
- Limits: Mark the map as a schematic.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S48 | frames 621-1071 | 15.0 s
- Subtitles (frames in this scene):
  - 631-740: Sự ra đời của Liên bang Cộng / hòa Xã hội chủ nghĩa Xô viết
  - 740-788: ngày 30 tháng 12 năm 1922
  - 788-876: là kết quả của những / điều kiện lịch sử cụ thể,
  - 876-948: xuất phát từ nhu cầu đoàn kết, hợp tác
  - 948-1063: và bảo vệ thành quả cách mạng / của các nước cộng hòa Xô viết.
- Show: Background #77, new crop. Date 30.12.1922, then icons arrive: link (ĐOÀN KẾT), gear (HỢP TÁC), shield (BẢO VỆ).
- Top captions: `30.12.1922` at 631; `ĐIỀU KIỆN LỊCH SỬ` at 788; `ĐOÀN KẾT · HỢP TÁC` at 876; `BẢO VỆ THÀNH QUẢ` at 948.
- Limits: Summary only. No new fact.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

### Real scene L = S49-S52: Conclusion and credits
`RealL`, `src/scenes/RealL.tsx`, **1098 frames = 36.6 s**, video time 6:41.70 to 7:18.30.

#### S49 | frames 0-318 | 10.6 s
- Subtitles (frames in this scene):
  - 10-98: Đặc biệt, tư tưởng của / Lê-nin về sự tự nguyện,
  - 98-171: bình đẳng và đoàn kết giữa các dân tộc
  - 171-310: đã góp phần quan trọng định hướng quá / trình thành lập nhà nước liên bang.
- Show: Flat portrait #06 left side (mirror of the layout of unit 29, not of the image). Three words cross the screen one by one.
- Top captions: `TỰ NGUYỆN` at 12; `BÌNH ĐẲNG · ĐOÀN KẾT` at 98; `ĐỊNH HƯỚNG LIÊN BANG` at 171.
- Limits: No invented quote.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S50 | frames 318-672 | 11.8 s
- Subtitles (frames in this scene):
  - 328-414: Sự kiện này không chỉ / đánh dấu một bước ngoặt
  - 414-513: trong lịch sử nước Nga và / các nước cộng hòa Xô viết,
  - 513-586: mà còn tạo nên những ảnh hưởng sâu sắc
  - 586-664: đối với lịch sử thế giới trong thế kỉ XX.
- Show: Two marks 1917 and 1922 on one line; a ripple goes to THẾ GIỚI. Background #57, wide crop.
- Top captions: `MỘT BƯỚC NGOẶT` at 328; `NƯỚC NGA VÀ CỘNG HÒA` at 414; `ẢNH HƯỞNG SÂU SẮC` at 513; `THẾ KỈ XX` at 586.
- Limits: No new fact.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S51 | frames 672-858 | 6.2 s
- Subtitles (frames in this scene):
  - 682-736: Liên bang Xô viết ra đời –
  - 736-850: một dấu mốc quan trọng trong / lịch sử thế giới hiện đại.
- Show: Cover #34 centre. Final title, then 30.12.1922. No flag unless a checked image is added.
- Top captions: `LIÊN BANG XÔ VIẾT RA ĐỜI` at 682; `DẤU MỐC LỊCH SỬ` at 736.
- Limits: No new fact.
- Source: script.
- Done when: subtitles match the text, each graphic starts with its cue, and stills show no overlap.

#### S52 | frames 858-1098 | 8.0 s
- Subtitle: none.
- The caption of S51 leaves before this unit starts.
- Show: image credits for every image used in A to L (number, short title, author or archive, licence), slow soft scroll.
- Limits: **BLOCKER**: several licences and sources are not verified (for example #13, #61, #76). #32 needs Bundesarchiv CC BY-SA credit if used. Verify or replace before publication.
- Done when: each used image has one credit line with a checked source, and the text is readable.

### Sources for the fact cards
- [S1] Union Treaty, translation: https://en.wikisource.org/wiki/Translation:Agreement_on_the_formation_of_the_USSR
- [S2] 1924 Constitution: https://en.wikipedia.org/wiki/1924_Constitution_of_the_Soviet_Union
- [S3] Lenin in December 1922: https://history.com/articles/lenin-stalin-differences-soviet-union
- [S4] Ukraine 1917: https://en.wikipedia.org/wiki/Ukrainian_People%27s_Republic_of_Soviets
- [S5] Belarus 1919: https://en.wikipedia.org/wiki/Socialist_Soviet_Republic_of_Byelorussia
- [S6] Transcaucasia 1922: https://en.wikipedia.org/wiki/Transcaucasian_Socialist_Federative_Soviet_Republic
- [S7] RSFSR Constitution 1918 (search result, page not read): https://en.wikipedia.org/wiki/1918_Constitution_of_Soviet_Russia
- [S8] Soviet anti-colonial influence (search result, page not read): https://www.britannica.com:443/topic/Western-colonialism/The-United-States-and-the-Soviet-Union
- [L1] Fundamental Laws 1906 (search result, page not read): https://en.wikipedia.org/wiki/Russian_Constitution_of_1906

## 7. Open problems in A to E (found 2026-11-29; items 1 and 2 are fixed in code by item 24, items 3 and 4 stay open)
1. Scene A uses `palace_storm` (#11) with the year 1917. The photo is from a rehearsal of the 1920 re-enactment: https://pushkin-house.squarespace.com/blog/2018/11/25/the-1920-mass-spectacle-which-blurred-the-lines-between-of-the-october-revolution . Proposed: label it "Ảnh dàn dựng năm 1920" or replace it.
2. Scene B map uses modern borders. Central Asia is dark although parts were in Soviet Russia; Crimea and western Ukraine do not fit 1922. Proposed: correct the map.
3. [closed 2026-11-29] Scene E video exists: `generated-example/partE_1129_141343.mp4`.
4. The source of the portrait #13 is not verified. (2026-11-29, owner chose "B" and said "I'm the one who renders": Claude checks the source and does not render.) Result of the check: `public/img/nicholas.png` is 772x862, no EXIF, added in commit 5cd3d96; `catalog_data.py` says it looks sharpened by software and the source is not verified; the name "Nicholas II" comes from the owner's label, not from Claude. A web search found public-domain Commons files of Nicholas II (for example Boissonnas & Eggler c1909), but Claude could NOT match any of them to this file (no reverse image search here). Still open: the owner runs a reverse image search (Google Lens or TinEye) on `nicholas.png` and sends the page URL; Claude then writes the source into `catalog_data.py`. If no source is found: replace #13 with a Commons file that has a page URL and licence.
