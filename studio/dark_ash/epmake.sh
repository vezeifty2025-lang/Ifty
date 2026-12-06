#!/bin/bash
# epmake.sh N URL  -> /home/claude/oml/rohan_ep$N.mp4 (raw render + mix, no sfx list = generic)
set -e
N=$1; URL=$2; cd /home/claude/cbx
curl -s -o eps/vo$N.mp3 "$URL"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 eps/vo$N.mp3)
python3 comp.py eps/vo$N.mp3 eps/vo${N}_c.wav $D ${TEMPO:-1.0}
sed -e "s#('vo_quiz.mp3','q.json')#('eps/vo${N}_c.wav','eps/w$N.json')#" trq.py > eps/trq$N.py
python3 eps/trq$N.py > /dev/null 2>&1
python3 fixgaps.py eps/vo${N}_c.wav eps/w$N.json eps/w$N.json > /dev/null 2>&1 || true
python3 epbuild.py eps/ep$N.py spec eps/w$N.json eps/vo${N}_c.wav /home/claude/work/sr/specs_ep$N.json
cd /home/claude/work/sr
DUR=$(python3 -c "import json;print(round(json.load(open('specs_ep$N.json'))['dur']*30))")
i=0; rm -f /tmp/ep${N}_*.mp4
while [ $i -lt $DUR ]; do e=$((i+899)); [ $e -ge $DUR ] && e=$((DUR-1))
  npx remotion render src/index.ts Ash /tmp/ep${N}_$(printf %05d $i).mp4 --props=specs_ep$N.json --frames=$i-$e --crf=14 --muted --concurrency=1 --log=error
  i=$((e+1)); done
ls /tmp/ep${N}_*.mp4 | sed "s#^#file '#;s#\$#'#" > /tmp/ep${N}_list.txt
ffmpeg -v error -y -f concat -safe 0 -i /tmp/ep${N}_list.txt -c copy /tmp/ep${N}_raw.mp4
cd /home/claude/cbx
VD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/ep${N}_raw.mp4)
VO=$(ffprobe -v error -show_entries format=duration -of csv=p=0 eps/vo${N}_c.wav)
SFX=$(python3 -c "
import json;d=json.load(open('/home/claude/work/sr/specs_ep$N.json'))
fx={'S1':'impact','S1b':'impact','S2':'cash','S3':'swell','S4':'pop','S5':'whoosh','S6':'pop','S7':'cash','S8':'click','S9':'tickroll','S10':'riser','S11':'pen','S12':'cash','S13':'trap','S14':'impact','S15':'tickroll','S16':'impact','S17':'thud','S18b':'squeak','S19':'swell','S20':'ding','S21':'whoosh','Chat':'pop','App':'click'}
out=['impact:0.0']
for x in d['seq']: out+= [f\"whoosh:{x['t']}\", f\"{fx.get(x['k'],'pop')}:{round(x['t']+0.3,2)}\"]
out.append(f\"ding:{d['likeAt']}\")
print(' '.join(out))")
bash finpro48.sh /tmp/ep${N}_raw.mp4 eps/vo${N}_c.wav $VO $VD "$SFX" /home/claude/oml/rohan_ep${N}_HD.mp4
rm -f /tmp/ep${N}_*.mp4
echo DONE $N
