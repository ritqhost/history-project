# item 38 check, step 1: render frames around each cut (new code). Edit the cut list for the scene. See INSTRUCTIONS item 38.
#!/bin/bash
RN=/home/claude/history-project/project-bundle
OPT="--sequence --image-format=png --browser-executable=/tmp/chromium --gl=swangle --concurrency=1"
rm -rf /tmp/seam; mkdir -p /tmp/seam
# new-timeline ranges: bg cut new start = bgstart - C ; content cut new start = cstart - C ; C = cuts before
i=0; C=0
for spec in "210 226 6" "387 403 6" "591 607 6" "787 803 5" "1042 1042 6" "1187 1187 6"; do
  set -- $spec; b=$1; c=$2; l=$3; i=$((i+1))
  na=$((b-C-3)); nb=$((c-C+3))
  (cd $RN && npx remotion render src/index.ts RealB /tmp/seam/n$i $OPT --frames=$na-$nb > /tmp/seam/n$i.log 2>&1)
  echo "$i $na $nb $b $c $l $C" >> /tmp/seam/progress.txt
  C=$((C+l))
done
echo ALLDONE >> /tmp/seam/progress.txt
