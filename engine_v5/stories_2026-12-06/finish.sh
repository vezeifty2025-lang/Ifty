#!/bin/bash
# usage: finish.sh N  (renders 2 chunks in parallel, concat, mux)
n=$1; cd /home/claude/w/v$n; dur=$(cat dur.txt); N=$(python3 -c "print(round($dur*30))"); mid=$((N/2))
rm -f part_*.mp4
node ../rec.js $n 0 $mid 0 > rec0.log 2>&1 &
node ../rec.js $n $mid $N 1 > rec1.log 2>&1 &
wait
printf "file 'part_0.mp4'\nfile 'part_$mid.mp4'\n" > list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c copy video_only.mp4
ffmpeg -y -loglevel error -i video_only.mp4 -i voice.mp3 -f lavfi -i "sine=f=196:d=$dur" -f lavfi -i "sine=f=294:d=$dur" -filter_complex "[1:a]apad=whole_dur=$dur[v];[2:a]volume=0.03,afade=t=in:d=1,afade=t=out:st=$(python3 -c "print($dur-1.5)"):d=1.5[m1];[3:a]volume=0.03,afade=t=in:d=1,afade=t=out:st=$(python3 -c "print($dur-1.5)"):d=1.5[m2];[v][m1][m2]amix=inputs=3:normalize=0:duration=first[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t $dur final.mp4
echo FINISHED $n
