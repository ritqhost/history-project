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
5. **Push the code before you run it (owner, 2026-11-29).** Before any render, test or long run, commit and push the code and the commands to run it, so the owner can run and test it too. Then run it yourself. After the run, push the finished product (video, results, notes) as well. Order: **push code -> run -> check -> push result.** If you change the code after the first push (for example a fix after a test), push the new code again before the next run.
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
