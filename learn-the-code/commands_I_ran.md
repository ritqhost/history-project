# Commands I ran, in order (and why)

All commands run inside `project-bundle/` (it was called `A/` before you renamed it).

## 1. Build the project (from the repo's own instructions)
```bash
npm install                      # install Remotion + React (about 1 minute)
npx tsc                          # type-check: must print nothing = 0 errors
node get.mjs                     # unpack a Chromium browser to /tmp/chromium (no browser is installed here)
```

## 2. Look at ONE frame before a long render (cheap, 4 seconds)
```bash
npx remotion still src/index.ts S02 out/S02_still.png --frame=60 \
  --browser-executable=/tmp/chromium --gl=swangle --log=error
```
`--gl=swangle` = software graphics (this machine has no GPU). `--frame=60` = the frame at 2.0 s (30 fps).

## 3. Render real videos, one scene after another, in the background
```bash
setsid nohup ./queue.sh S01 S02 S03 S04 S05 S06 S07 S08 S09 S10 S11 > queue_run.log 2>&1 &
cat queue_done.log               # one line per finished scene, with seconds
```
`queue.sh` calls `render.sh` for each scene id, then copies the MP4 to the outputs folder.
`setsid nohup ... &` keeps it running while I do other work.

## 4. Check the result (never trust a render without a check)
```bash
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate:format=duration \
        -of csv=p=0 out/S01.mp4          # size, fps, length
python3 tools/check_cuts.py out/S0*.mp4  # first/last frame colour of every scene
```

## 5. Join the scenes into one video (no re-encoding, so it is fast)
```bash
# list.txt contains lines like:  file 'S01.mp4'
ffmpeg -f concat -safe 0 -i list.txt -c copy part1.mp4
```

## 6. Git
```bash
git add -A && git commit -m "..."
git fetch origin && git merge origin/main     # your rename A -> project-bundle merged cleanly
git push origin main                          # used a one-time auth header, nothing saved on disk
# (zip is not used anymore: the owner decided on 2026-11-29 that the GitHub repo is the delivery)
```

## Things that went wrong (so you can learn from them)
- `time` is not available in this shell: use `S=$(date +%s)` and subtract.
- `pkill -f "remotion render"` killed my own shell, because my command text contained that phrase. Kill by PID.
- Do not edit `src/` while a render queue is running: each scene re-reads the code when it starts, so you get a mix of old and new.
- My first render of the new effects was 3x slower than the old look (1 CPU core, software graphics).

## Real scene A (2026-11-29)
```bash
cd project-bundle
npm install --no-audit --no-fund                 # 10 s
npx tsc                                          # must print nothing (0 errors)
node get.mjs                                     # Chromium -> /tmp/chromium
# look at single frames first (6 s each):
npx remotion still src/index.ts RealA out/stills/A_130.png --frame=130 --browser-executable=/tmp/chromium --gl=swangle
# full render, detached so it survives the end of the tool call (about 12 min for 984 frames):
setsid nohup ./render.sh RealA > render_RealA.log 2>&1 < /dev/null &
tail -2 render_RealA.log                         # progress
```
Mistake found by looking at frames, not by tsc: `ease(f, 984, 984)` (a range with zero length) crashes the render. Fixed in `Beat` in `kit.tsx`.

## Round 11 - real scene B (2026-11-29)
```bash
cd project-bundle
python3 bake_catalog.py                    # catalog/*.jpg -> public/photo/*.jpg (red grade, 2000x1160)
npx tsc                                     # must print nothing
node get.mjs                                # Chromium -> /tmp/chromium
npx remotion still src/index.ts RealB out/b_330.png --frame=330 --browser-executable=/tmp/chromium --gl=swangle
./render.sh RealB                           # 1206 frames, about 17 min on 1 CPU core -> out/RealB.mp4
python3 ../learn-the-code/tools/check_cuts.py ../generated-example/partA_real_scene_S01-S05_youtube.mp4 out/RealB.mp4
```
