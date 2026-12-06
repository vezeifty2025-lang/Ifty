#!/bin/bash
# finalize.sh N "TOPIC" "MONEY" -> /home/claude/oml/rohan_epN_final.mp4 (cover appended 0.5s)
set -e
N=$1; cd /home/claude/work/sr
python3 - "$N" "$2" "$3" <<'PY'
import json,sys
n,t,m=sys.argv[1:]
d=json.load(open(f'specs_ep{n}.json'))
d['coverOnly']=True
d['txt'].update({'epLabel':f'EPISODE {n}' if n.isdigit() else d['txt'].get('epLabel',''),'coverTopic':t,'coverMoney':m})
json.dump(d,open(f'/tmp/cover{n}.json','w'),ensure_ascii=False)
PY
npx remotion still src/index.ts Ash /home/claude/oml/cover_ep$N.png --props=/tmp/cover$N.json --frame=12 --log=error
IN=/home/claude/oml/rohan_ep${N}_HD.mp4
ffmpeg -v error -y -i $IN -loop 1 -t 0.5 -framerate 30 -i /home/claude/oml/cover_ep$N.png -f lavfi -t 0.5 -i anullsrc=r=48000:cl=stereo \
 -filter_complex "[1:v]scale=1080:1920,format=yuv420p,setsar=1[c];[0:v]format=yuv420p,setsar=1[v0];[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];[v0][a0][c][2:a]concat=n=2:v=1:a=1[v][a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 19 -r 30 -c:a aac -b:a 192k -movflags +faststart /home/claude/oml/rohan_ep${N}_final.mp4
echo FINAL $N $(ffprobe -v error -show_entries format=duration -of csv=p=0 /home/claude/oml/rohan_ep${N}_final.mp4)
