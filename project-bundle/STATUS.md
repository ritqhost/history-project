# STATUS - USSR documentary video (Vietnamese, 1920x1080, 5-7 min)

## Decisions
- Style: dramatic documentary, fast cuts, NO slow zoom, burned-in VN subtitles
- No voice-over, no music (user adds later)
- Scenes 5-10 s each, ~48 scenes, sent one by one
- Images: user uploads (network blocks Openverse/Commons)

## Toolchain (tested 2026-11-27)
- Remotion project: /home/claude/doc/ussr-video (ASCII name only! VN letters break create-video)
- Chrome: remotion.media blocked -> use npm package @sparticuz/chromium
  (/home/claude/doc/chr, run `node get.mjs` -> /tmp/chromium, v158)
- Render cmd: npx remotion render src/index.ts <Comp> out/x.mp4 --browser-executable=/tmp/chromium --gl=swangle
- Test: 60 frames 720p = 6 s, h264 OK
- ffmpeg has libass (subtitles filter) OK. VN fonts OK: Oswald-Bold, BeVietnamPro (TTF in public/fonts, glyphs checked)
- SPEED RULE: no CSS filter, no mix-blend-mode, no blurred text-shadow (3x slower). Bake looks with bake.py.
- Render detached: setsid nohup ./render.sh S02 > render_S02.log & (plain nohup dies when tool call ends)

## Images received (11) - baked to public/photo/*.jpg by bake.py
1 Brodsky painting - Lenin speaks to workers (license check needed)
2 Lenin portrait (B/W)
3 Bloody Sunday 1905 painting (Vladimirov)
4 Women march, Petrograd 1917
5 Lenin speech, Sverdlov Sq. 1920
6 Winter Palace watercolor | 7 storming of Winter Palace (maybe staged re-enactment) | 8 guards with bayonets, snow | 9 Nicholas II portrait | 10 assembly hall (has watermark, identity unverified) | 11 crowd of delegates (identity unverified)
RULE: do not caption 10 and 11 as '1922 Congress' unless user confirms

## Done
- [x] Script read (6 parts, ~1400 words)
- [x] Toolchain test: Chrome + render OK

## Open
- [x] Scene 1 (title, 8 s) rendered + checked: out/S01.mp4, 1920x1080 30fps h264, 32 MB, 188 s render
- [x] Look approved by user (kept tint)
- [x] Part 1 done: S02-S11 rendered + sent (specs in src/specs.ts, engine src/scenes/Generic.tsx + MapScene.tsx)
- Plan: 50 scenes total, 6:50 (scenes.json has all text + durations for S02-S50)
- [ ] Part 2 S12-S18, Part 3 S19-S29, Part 4 S30-S41, Part 5 S42-S47, Part 6 S48-S50
- [ ] Subtitles + merge + ffprobe check

## Feedback round 1 (user, after Part 1)
- Images repeat too much -> asked user for more PD images (list given)
- Too much text on static photos, no reading time -> add narrative motion graphics (S03 cards = sample), burned subtitles preview
- Map stiff -> Moscow kept (script: Congress in Moscow 30.12.1922, Bolshoi), moved to open spot, soft fade + ripple + curved links (S10, S11 v2)
- Subtitle tools: make_subs.py + cues.json (manual cue breaks with ' / '), part1.ass, preview = /mnt/user-data/outputs/Part1_subtitled_preview.mp4 (73 s)
- Reading speed Part 1: 14-17 chars/s, max 17.1 (S05). Target <=16.
- TODO if approved: redo S02, S04-S09 with narrative graphics (timeline, icons, cards); old v1 of S03/S10/S11 in out/v1

## Notes
- Queue render: setsid nohup ./queue.sh S12 S13 ... & ; done markers in queue_done.log; copies to /mnt/user-data/outputs
- Speed: photo scenes ~16 s render per 1 s video; MAP scenes 3-4x slower (SVG) -> keep map scenes few
- Map uses MODERN borders (approx). Label as illustrative.
- S05/S08 use palace_storm (maybe staged) as mood, not as proof. S08/S09 use mood images, not literal civil-war photos -> better images wanted.

## Changelog
- 2026-11-27: S03 -> narrative cards; S10/S11 -> soft map v2; subtitles v2 (manual breaks).
- 2026-11-27: Part 1 (S02-S11) built and sent. Map lines in S11 are thin (weak point).
- 2026-11-27: Render too slow (0.7 fps). Fix: bake filters into JPG, cheap grain -> 1.3 fps. Est. 48 scenes = ~2.5 h.
- 2026-11-27: Fixed Chrome problem (remotion.media blocked) with npm Chromium.

## Round 4 (2026-11-28)
- Received 84 image files -> 79 unique (5 dup). Sorted into assets_sorted/<category>/, catalog in catalog/. 36 KEEP, 18 SPARE, 5 REVIEW, 20 DISCARD.
- Scene count corrected: 52 scenes (S01 + S02-S51 + S52 credits) = 418.5 s = 6:58.
- Draft subtitles for all scenes in subtitles/. 11 scenes read too fast (>16.5 cps); comfortable pace = 7:20 total. USER DECISION PENDING.
- Code written but NOT compiled/rendered: src/kit.tsx, src/scenes/P1.tsx (S02,S05,S06,S07,S08), CardsScene (extended). Not wired into specs.ts/Root.tsx yet.
- TODO: map label fix (NGA vs MAT-XCO-VA), S04, S09 specs, wire new scenes, bake new images, render Part 1 v2, then Parts 2-6, credits scene S52.

## Round 5 (2026-11-28) - session start, v1 bundle read in full
- Decision (user): use v1 bundle. No v2. No new images. Option B (comfortable reading speed, allow >10 s scenes).
- Recount from scenes.json (code: cue window = dur - 0.6 s): 9 scenes need >10 s at 16.5 cps: S13 S22 S25 S26 S43 S46 S48 S49 S50.
  (Old note said 5: S13 S25 S26 S46 S48 -> wrong. It missed S22 S43 S49 S50.)
  Over 11 s (split in two): S13 S25 S26 S43 S46 S48 S50. Slightly over 10 s: S22 (10.6) S49 (10.5).
- 11 scenes read >16.5 cps now: S05 S13 S19 S22 S25 S26 S43 S46 S48 S49 S50 (matches old note).
- Total at 16.5 cps = 436.9 s (7:17). At 16 cps = 441.6 s (7:22).
- Code state: specs.ts has old S02-S11 only. P1.tsx (S02,S05-S08) NOT in Root.tsx. S08 photo strip is a placeholder. No S04/S09 v2. Nothing compiled. No node_modules.
- Paths in render.sh/queue.sh point to /home/claude/doc/ussr-video and /tmp/chromium: must be fixed.
- Not read in detail: 12 sheets_by_category PNG, 79 sorted images (only KEEP overview seen), mapdata.ts path data.
- Decision (user): S22 and S49 may run ~10.6 s (allowed). Split S13 S25 S26 S43 S46 S48 S50 in two halves.

## Round 5 progress (2026-11-28)
- [x] Step 1: npm install OK (Node 22.23.5). Fixed 2 unused vars in P1.tsx. tsc = 0 errors. render.sh/queue.sh now use relative paths. @sparticuz/chromium installed (/tmp/chromium). Still render = ~4 s.
- [x] Step 2: S02, S05, S06, S07, S08 wired into Root.tsx (CUSTOM list); old specs removed from specs.ts. Sample stills checked.
- FIXED BUG: WipeText clipPath cut Vietnamese tone marks (THANG -> THAG). Now inset(-45% ... -45% 0) in kit.tsx. Check this for any new text component.
- S08 finished: 2 PhotoFrames (army_poster #17, foreign_parade #23) baked by bake_extra.py. No captions (#23 not verified).
- S07: title moved y 300 -> 262 (red crack box touched title).
- TODO next: S04, S09 v2; map labels (S10,S11); split 7 long scenes + stretch S22,S49 (scenes.json, cues); Parts 2-6; S52 credits.
- OPEN: colour images/posters: keep original colour or red tint? (user not answered)

## Round 6 (2026-11-28) - one style for all scenes + smooth cuts (user feedback: old and new scenes looked like 2 different styles)
- Problem: S01/S04/S09 used the old language (full-bleed photo, slam text with shake, red flash, whip). S02/S05-S08 used the new language (generated bg, framed photos, wipe text). S03 + maps were in between. Each scene started with its own fade, so cuts looked random.
- Fix 1 (one language): every scene now = generated bg (bg/*.jpg) + framed photos / icons + WipeText + same grain (0.14). No slam text, no red flash, no shake. Titles use the shared Head (same place, same red bar).
  - S04 rebuilt in kit style (src/scenes/P1.tsx). S09 rebuilt as 3 icon cards (bars, pause, bowl). S03 cards restyled (bg 'circle', Head, cards moved up: nothing below y=860 now).
  - Maps (S10, S11): title now WipeText/Head style, own fade-in removed. S11 title is cream (red on red map was unreadable). Label NGA moved to [1250,292] so it no longer touches MÁT-XCƠ-VA (R15 done).
  - Background order, no neighbour repeats: S02 diag, S03 circle, S04 paper, S05 grid, S06 rays, S07 crackdark, S08 stripes, S09 grid, S10/S11 map.
- Fix 2 (smooth cuts): shared Transition in src/kit.tsx. A slanted red band (cream edge) sweeps in during the last 8 frames of scene N and sweeps out during the first 8 frames of scene N+1. Last frame of N and first frame of N+1 are both fully red, so ffmpeg concat gives a seamless cut. Scene wrapper adds it; MapScene and S01 call it directly (S01: out only, it keeps its white-flash opening).
  - Cost: about 0.27 s at each end of a scene is covered by the band. Keep subtitle cues away from the first/last 8 frames.
- src/scenes/Generic.tsx is now unused (kept for reference).
- Render check: ./queue.sh S01 ... S11; verify first/last frames with ffmpeg.
- TODO: Parts 2-6 must use Scene/Head/Transition only (do not use Generic or Kick). S52 credits too.

## Round 7 (2026-11-28) - smoother, more dynamic, VFX (user: "animation is hard and bricked ... smoother like the map ... add some vfx, not just moving parts")
- Cause: hard cubic easing, rectangular parts sliding in a straight line, a hard-edged red band at cuts, static bg between events.
- Motion rules now (src/kit.tsx): expo-out (bezier 0.16,1,0.3,1) for entrances, back-out (small overshoot) for photos and cards, smooth in-out for lines. Things overlap, settle, and float after landing (bob, tilt, photo drift inside the frame: translation only, NO zoom).
- Text: WipeText is now a letter-by-letter rise (stagger) with a warm glow behind it and a glint across the red bar. No hard clip, so tone marks are safe (NFC split with Array.from).
- Photos: fly in with tilt + overshoot, 3 stacked soft shadows (no blur), glint sweep + one ripple on landing.
- VFX (all cheap: gradients, divs, svg; NO css filter / blend-mode / blurred shadow): Ambient (2 drifting red glows), Embers (34 rising glowing specks), Sweep (light streak every ~3.5 s), Ping (soft ripples like the map), Sparks (burst), Glint (diagonal shine), vignette, gentle camera drift of all content (+-6 px, +-0.2 deg).
- Per-scene VFX: S02 sparks at shock point; S05 ping+sparks on 1917 node (label moved down to y=314); S06 light rays behind flag + sparks at pole top; S07 glow on crack + red flash + spark burst + 3 rings; S08 sparks at clash, rings at encirclement; S04 rings at icons; cards: glint + ripple + float + sparks on badge; S01 title no longer slams/glitches (soft rise), has ambient light.
- Transition (kit.tsx Transition, TL=12 frames each side): was a hard slanted band, now a soft light-leak sweep (feathered edge, warm seam, rotated -7 deg). Same full-red cover on last frame of N and first frame of N+1 = seamless.
- Render check done on stills for S01-S08; videos rendered with ./queue.sh S01..S11.
- Rule for Parts 2-6: build ONLY with Scene/Head/PhotoFrame/WipeText/Icon + Ping/Sparks/Glint. Add at least one Ping or Sparks beat per scene where something "arrives".
- Round 7 render result: S01-S11 rendered 1920x1080 30fps, all in the new style. First and last frame of every scene is the same red (211,19,27) except S01 first (white flash, intended) = seamless cuts. S11 title swap fixed (old title leaves at 76, new rises at 90, no overlap).
- Render time per scene is about 3x higher than before (S01 315 s, S02 209 s, S03 333 s, S04 235 s, S05 283 s, S06 293 s, S07 179 s, S08 225 s, S09 198 s, S10 351 s, S11 225 s). 1 CPU core: no parallel render. Light mode idea if needed: fewer Embers (n=34 -> 14) and drop Ambient blobs.

## RULE (user, 2026-11-28): scenes S01...S52 are GENERATION UNITS, not real scenes
- The S-numbers only split the work so each piece is easier to generate and render. They are NOT cuts in the final video.
- A real scene lasts 30-45 s. A transition happens only BETWEEN real scenes, not between every S-number.
- Inside a real scene the picture must keep flowing: one continuous background (real photo layers), elements arrive, evolve and leave without a cut, camera/parallax moves on, VFX run all the time.
- Consequence: the red/light-leak Transition in src/kit.tsx must be used ONLY at the start/end of a real scene (30-45 s), not at every S-unit. Sub-beats inside a scene use in-scene motion (slide, morph, dissolve, parallax), never a full cover.
- README also asks: real image backgrounds (YouTube style), one style for the whole video, no PowerPoint look.
- Part 1 (S01-S11, 73 s) proposed as 2 real scenes: A = S01-S05 (about 33 s: title, tsarist Russia, hard life, 1917), B = S06-S11 (about 40 s: Soviet power, civil war, ruined economy, republics map, need for union). Not built yet.

## Round 8 (2026-11-29) - real scene A built and rendered
- Real scene A = S01-S05 as ONE scene, 984 frames = 32.8 s, id `RealA` (src/scenes/RealA.tsx). Output: generated-example/partA_real_scene_S01-S05.mp4 (31.4 MB).
- New kit parts (src/kit.tsx): `PhotoBg` (real photos dissolve, drift only, no zoom), `Beat` (content block that arrives, then leaves softly), `RealScene` (wrapper: photo bg + ambient + embers + sweep + vignette + grain + Transition at the ends only). `CardsScene` split into `CardsContent` + wrapper (same look, S03 unchanged). `Sweep` has an optional `starts` list.
- Checked: ffprobe = 1920x1080, 30 fps, 984 frames, 32.8 s, h264. First frame white (intended flash at video start), last frame red (211,19,27) = ready to join real scene B. Frame-difference scan: no hard cut inside the scene (median diff 0.42; only jumps are the opening flash and the closing sweep). Looked at 8 frames of the mp4 and 9 stills.
- Bugs found and fixed by looking at frames: ghost text at beat changes (beats now leave 8 frames early); red text unreadable on photos (now cream on a dark panel); V.I. / LE-NIN lines touched (more space); `ease` with a zero-length range crashed the render (fixed in `Beat`).
- NOT checked: playback in a real player (motion feel), subtitle timing on the new scene (no subtitles burned yet), reading speed against the new beat timing, render on another machine.
- Render time: 999 s for 984 frames (about 1 s per frame, 1 CPU core).
- Photo repeat: nicholas, palace_storm and others appear in the quick opening dissolves and again later. Only 13 photos in the repo.
- Next: real scene B (S06-S11, about 40 s).

## Round 9 (2026-11-29) - less VFX (owner: "too much VFX in part A, it feels like AI")
- New `Calm` context in `src/kit.tsx`, ON by default in `RealScene` (prop `calm`, `embers` default 0). Off in calm mode: Embers, Ambient glows, Sweep, camera rotation/drift, Ping, Sparks, Glint, text glow, photo bobbing. Old `Scene` (S01-S11 units) is unchanged.
- `RealA.tsx`: removed the ring circles in B2 and B5.
- Kept: photo dissolves with slow drift, letter-by-letter text rise, panels, icons draw-on, soft Beat leave, vignette, grain, white flash at frame 0, light-leak Transition at the end.
- Output: generated-example/partA_real_scene_S01-S05_calm.mp4 (984 frames, 32.8 s, rendered in 835 s).
- NOT checked: playback in a real player; whether the owner finds this level enough. Open: tune further (for example remove the white flash, or the vignette).

## Round 10 (2026-11-29) - style of first11scene.mp4 (owner: "more like a YouTube video")
- `src/scenes/RealA.tsx` rewritten: full-screen real photo (dim 0.28 to 0.36), one caption with a red bar as wide as the text (`Cap` helper). No cards, icons, panels, frames or timelines. Calm motion stays (Calm mode from Round 9).
- Output: generated-example/partA_real_scene_S01-S05_youtube.mp4 (984 frames, 32.8 s, rendered in 691 s).
- Cards, `PhotoFrame`, `Icon`, map and timeline code stay in the kit for older scenes; real scenes do not use them now.
- NOT checked: playback in a real player; caption wording vs narration; red caption on red photo.

## Round 11 (2026-11-29) - real scene B (S06-S11) built from the new catalog images
- Owner added full-size images to `catalog/` (commit 52ae92e, 78 files). New tool `bake_catalog.py` bakes a catalog file to `public/photo/<name>.jpg` (2000x1160, same red grade and vignette as `bake.py`). Baked: smolny (#44), winter_group (#41), army_parade (#54), army_poster18 (#17, crop of the poster), poster_labour (#70, 789 px wide: upscaled 2.5x, dimmed 0.52, soft), kremlin (#57).
- `src/scenes/RealB.tsx` (id `RealB`, 1206 frames = 40.2 s) + `src/realparts.tsx` (Cap, Strip, IconLabel; RealA keeps its own copies). Same rules as RealA: Calm mode, one caption with red bar, light narrative graphics on a feathered gradient, no sparks/pings/glints/sweeps.
- Beats: B1 S06 0-240 (lenin_speech -> smolny; rail NGA -> THẾ GIỚI) | B2 S07 240-417 (winter_group; rail fills, right part breaks) | B3 S08 417-621 (army_poster18 -> army_parade -> foreign_parade; icons TRONG NƯỚC / BÊN NGOÀI) | B4 S09 621-816 (poster_labour; icons TÀN PHÁ / ĐÌNH TRỆ / THIẾU THỐN) | B5 S10 816-1056 (kremlin photo, dark map rises at 846, 4 groups light up) | B6 S11 1056-1206 (curved links to Moscow, end Transition).
- Output: generated-example/partB_real_scene_S06-S11_youtube.mp4 (29.0 MB, rendered in 1006 s). Checked: ffprobe 1920x1080, 30 fps, 1206 frames; first/last frame (211,19,27); no hard cut inside.
- Image notes: #73 (girl with bowl, needs owner confirmation) NOT used. #25 (860 px) and #23 (860 px, `foreign_parade`) are small: only mood, no captions with names or places.
- NOT checked: playback in a real player, caption timing against the voice-over, map borders are modern (labelled illustrative).

## Round 12 (2026-11-29) - real scene A full-frame redo (INSTRUCTIONS 0b item 11) and fix of faults found by frame check
- `src/scenes/RealA.tsx` was rewritten in commit 253ccde (full frame: politics + economy + society on one screen, bracket into MÂU THUẪN, workers + peasants, year wire 1900-1917, chain Cách mạng -> Đảng -> Lê-nin). Video `generated-example/partA_real_scene_S01-S05_full.mp4` came from that commit (before the TS fix in 6e3aa81).
- Faults found on 5 frames of that video: B3 caption overlap at 20 s; stray CHÍNH TRỊ label; B5 year labels touching ĐẦU THẾ KỈ XX; hard edge of the lower `Strip` at y = 890.
- Fix: first B3 caption gets `until={164}`; the three bottom `Rail` blocks and the `Rail` component are removed (they repeated other labels and sat in the subtitle zone); `Strip` runs to the bottom (height 610, no hard edge).
- Checked: `npx tsc` no output; stills at frames 420, 600, 810 looked at.
- NOT checked: playback in a real player; all other caption changes; scene B frames; voice-over sync. Output: `generated-example/partA_real_scene_S01-S05_full_v2.mp4` (984 frames, 32.8 s, 25.2 MB, rendered in 5 chunks and joined with `-c copy`). Checked: ffprobe, frame scan (differs from the old video only in frames 402-776), first/last colour, 3 mp4 frames. Details in PROGRESS.md.

## Round 13 (2026-11-29) - scene A round 2 (owner, Vietnamese): overlap at 11 s, dots before icons, icon effect bottom-up
- Faults: (a) B2 second caption stacked under the first and crossed its red bar and the globe; (b) dots before graphics: zero-length round-cap lines (Bracket bar and stem, B1 corners, B5 chain line), Bracket ticks shown before the line reached them, B5 year node and chain nodes shown before their line; (c) icons and the globe ring used a dash draw-on that starts at a point.
- Fix in `src/scenes/RealA.tsx` only: B2 caption 2 replaces caption 1 (`until={70}`, same y); `Col` shows the icon at `p = 1` inside a clip (`clipPath inset`) that opens from the bottom, with a small rise and fade (the gear rotation is on an inner div so the clip edge stays level); Globe svg is clipped from the bottom the same way; lines use butt caps and are drawn only when longer than 1 px; Bracket ticks appear when the line reaches them; B5 chain line is faster (frames 90-140) and nodes appear when the line reaches them.
- Output: `generated-example/partA_1129_045003.mp4` (984 frames, 32.8 s, 6 chunks joined with `-c copy`). Checked: ffprobe, frame scan, first/last colour, 36 mp4 frames in 3 contact sheets. Details and NOT-checked list in PROGRESS.md.
- Open: `src/realparts.tsx` (scene B) is not changed; check scene B for the same dot and overlap faults.

## Round 14 (2026-11-29) - real scene C = S12 to S15 (INSTRUCTIONS 0b item 14)
- New: `src/scenes/RealC.tsx` (990 frames = 33.0 s, composition `RealC`): C1 nodes converge into a shield (`hall`), C2 three aims (`guards`), C3 two icons (`crowd`), C4 three flat posters #63, #75, #55 over a new crop of #70. Shared: `RiseIcon` and `lw` option in `src/realparts.tsx`, `shield` icon in `src/kit.tsx`, poster baking in `bake_catalog.py`.
- Video: `generated-example/partC_1129_051241.mp4` (render in 4 chunks, joined with ffmpeg concat). Checked: ffprobe 1920x1080, 30 fps, 990 frames, 33.0 s; first and last frame (211,19,27); no hard cut inside; 5 frames looked at.
- NOT checked: playback in a real player; voice-over sync; Russian poster text; date and place of `hall`, `guards`, `crowd` (mood only).
- Open: scene D (S16-S19), credits, subtitles, final merge.
- Note on scene B: the open item of Round 13 (`src/realparts.tsx` not changed) is now partly answered: `IconLabel` uses the new `RiseIcon` (bottom-up reveal), so a re-render of scene B would show icons the new way. The scene B video itself is NOT re-rendered and was NOT checked for caption overlap.

## Round 15 (2026-11-29) - scene A round 3 (owner, Vietnamese): missing mark at XÃ HỘI at 19 s (INSTRUCTIONS 0b item 15)
- Fault: in `Bracket` (`src/scenes/RealA.tsx`) the tick height used the line length, which stops at the bracket end, so the LAST tick always had height 0: no tick at XÃ HỘI (B3, frame about 590) and none at NÔNG DÂN (B4, frame about 760). Confirmed on stills before the fix.
- Fix (`RealA.tsx` only): virtual draw length `wv = (len + 24 + lead) * p` so the last tick grows to full height; the line leads the first tick by 16 px; the line is 4 px longer at each end (clean corners). Code commit 510c191.
- Output: `generated-example/partA_1129_055259.mp4` (984 frames, 32.8 s, 4 chunks joined with `-c copy`). Checked: tsc, ffprobe, jump list equal to the old video, first/last colour, 9 stills and 13 mp4 frames looked at.
- NOT checked: playback in a real player; voice-over sync; scene B and C videos for dot and overlap faults.
- Open: scene B check, scene D (S16-S19), credits, subtitles, final merge.

## Round 16: real scene D (S16-S19)
- Built `src/scenes/RealD.tsx` (945 frames, 31.5 s): rings -> shield hub -> 4-item checklist -> flat Lenin portrait (#06). Backgrounds: village #77, Bolshoi #76, Kremlin #57 (right-side crop), treaty page #66; all mood only.
- Video: `generated-example/partD_1129_061043.mp4` (1920x1080, 30 fps, 945 frames). Checked with ffprobe, frame scan, 12 mp4 frames.
- Open: spokes run into the member circles (fix `len - SAT_R`, re-render frames 237-709); playback and voice-over sync not checked.


## Round 17 (2026-11-29) - scene D fault fix
- Owner: "You will fix D" (INSTRUCTIONS 0b item 18).
- Fixed in `RealD.tsx`: S17 spoke lines end at the circle edge (`len - SAT_R`); member circle grows after its line arrives; ring drawn only when r > 6.
- Code pushed first (990528a). Render in 4 chunks, joined. ffprobe 1920x1080, 30 fps, 945 frames, 31.5 s. Video: `generated-example/partD_1129_063520.mp4`.
- Not checked: real player, voice-over sync, treaty page text.
- Open: scene E (S20-S24) waits for owner OK; scene B video not re-checked for dot and overlap faults.

## Round 18 (2026-11-29) - fact check of A-E, plan for F-L
- INSTRUCTIONS.md: item 19, section 6 (scene cards S25-S52, new times, subtitle frames), section 7 (open A-E problems).
- Type check `npx tsc --noEmit`: exit 0 (before the doc edits). No code change, no render. Pushed after owner OK.
- Option B: scenes.json durations and cues.json (S25-S51) updated from the plan. cues.json still has no entries for S12-S24. Draft files in subtitles/ not rebuilt.

## Round 19 (2026-11-29) - shield icon emblem
- Hammer-and-sickle webp inside the shield icon (INSTRUCTIONS item 20). tsc OK, 4 stills checked. No video render, not pushed.

## Round 20 (2026-11-29) - one-command render, owner runs renders (item 21)
- New `project-bundle/render_examples.mjs` (also `npm run render:examples`). Output: `generated-example/`.
- Tested from a clean clone on Linux: `npm ci`, `tsc` no errors, script with FRAMES=0-29 rendered A-E and joined them; 126 sample frames (every 45th frame and the last frame of each scene) rendered with 0 failures; contact sheet looked at (small size).
- NOT tested: full-length render, Windows, macOS, the default Remotion browser download (test used a local Chromium with swangle).

## Round 21 (2026-11-29) - real scene J (S42-S45)
- `src/scenes/RealJ.tsx` (1101 frames = 36.7 s), 3 baked images (`vogeler_j`, `vogeler49_j`, `map27_j`), `J` in `render_examples.mjs`. `tsc` clean, 58 stills looked at, 6 faults fixed, short test render OK. No full render (owner renders, item 22).
- Scenes F to I are recorded in `PROGRESS.md` (newer than this file). Details of J, open items and the S44 wording question are in `PROGRESS.md` under Now.

## Round 22 (2026-11-29) - real scenes K (S46-S48) and L (S49-S52)
- Code: `RealK.tsx`, `RealL.tsx`, `credits.ts`, `gen_world.mjs`, `worldmap.ts`; `K` and `L` in `render_examples.mjs`.
- Checked: `npx tsc` = no output; 11 stills of K and 10 of L looked at (no overlap, no stray dot); 10-frame test render of K and L = 1920x1080, 30 fps, h264.
- NOT checked: full render (owner renders), motion in a player, voice-over sync.
- Open: S52 credits are mostly "chưa xác minh" (sources and licences not verified) = blocker before publication.
- Owner command: `git pull`, then `cd project-bundle && node render_examples.mjs K L`.

## Item 32 (2026-11-29)
- Added `make_final.mjs` (`npm run final`), `gen_cues.py`, `subtitle_cues.json`, `subtitles/subtitles_FINAL.srt|ass`: join A-L, burn subtitles, split under 90 MB, push.
- Fixed in code: S37 shield before arrow (RealH); shared `Strip` runs to the frame bottom (realparts.tsx). Scenes B-H need a new render.
