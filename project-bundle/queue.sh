#!/bin/bash
# usage: queue.sh S02 S03 ...   renders each scene, copies to outputs, writes queue_done.log
cd "$(dirname "$0")"
[ -x /tmp/chromium ] || node get.mjs >/dev/null
mkdir -p out /mnt/user-data/outputs
for id in "$@"; do
  S=$(date +%s)
  npx remotion render src/index.ts "$id" "out/$id.mp4" --browser-executable=/tmp/chromium --gl=swangle --concurrency=1 --jpeg-quality=92 --crf=20 --log=error > "render_$id.log" 2>&1
  cp "out/$id.mp4" "/mnt/user-data/outputs/$id.mp4"
  echo "$id secs=$(( $(date +%s)-S ))" >> queue_done.log
done
echo ALLDONE >> queue_done.log
