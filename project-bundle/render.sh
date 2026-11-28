#!/bin/bash
# usage: render.sh S01   -> out/S01.mp4
cd "$(dirname "$0")"
[ -x /tmp/chromium ] || node get.mjs >/dev/null
S=$(date +%s)
npx remotion render src/index.ts "$1" "out/$1.mp4" --browser-executable=/tmp/chromium --gl=swangle --concurrency=1 --jpeg-quality=92 --crf=20 --log=warn
echo "DONE secs=$(( $(date +%s)-S ))"
