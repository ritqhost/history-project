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
