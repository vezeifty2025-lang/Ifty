#!/bin/sh
# render_chunks.sh <n> : renders spec_<n>.json in 300-frame chunks (resumable), then concatenates
n=$1; cd /home/claude/ifty/studio
DUR=$(python3 -c "import json;print(round(json.load(open('work/face/spec_$n.json'))['dur']*30))")
mkdir -p work/face/ch_$n; i=0
while [ $i -lt $DUR ]; do e=$((i+299)); [ $e -ge $DUR ] && e=$((DUR-1))
  f=work/face/ch_$n/c$(printf %05d $i).mp4
  if [ ! -s $f ]; then npx remotion render src/index.ts FaceEdit $f --props=work/face/spec_$n.json --frames=$i-$e --concurrency=2 --crf=14 --log=error || exit 1; fi
  i=$((e+1)); done
ls work/face/ch_$n/c*.mp4 | sed "s#^work/face/ch_$n/#file '#;s#\$#'#" > work/face/ch_$n/list.txt
ffmpeg -v error -y -f concat -safe 0 -i work/face/ch_$n/list.txt -c copy work/face/r$n.mp4 && echo RENDERED $n
