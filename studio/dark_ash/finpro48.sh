#!/bin/bash
# finhd.sh raw voice vo_end dur "fx" out  -- full HD, high bitrate (no Drive cap)
set -e; RAW=$1; VO=$2; VE=$3; DUR=$4; FX=$5; OUT=$6; S=/home/claude/work/sr/public/sfx; B=$(basename $OUT .mp4)
IN="-stream_loop -1 -i ${BGM:-$S/bgm.wav} -i $VO"; F="[0:a]atrim=0:$DUR,volume=${BGV:-0.10}[bed0];[1:a]atrim=0:$VE,aresample=48000,highpass=f=70,loudnorm=I=-16,asplit[vo1][vo2];"; k=2; X=""; n=0
for e in $FX; do nm=${e%%:*}; t=${e##*:}; IN="$IN -i $S/$nm.wav"; d=$(python3 -c "print(int($t*1000))"); F="$F[$k:a]aresample=48000,volume=0.3,adelay=$d|$d[x$k];"; X="$X[x$k]"; k=$((k+1)); n=$((n+1)); done
ffmpeg -v error -y $IN -filter_complex "${F}[bed0][vo1]sidechaincompress=threshold=0.03:ratio=6:release=300[bd];${X}amix=inputs=$n:normalize=0[fx];[bd][vo2][fx]amix=inputs=3:normalize=0,atrim=0:$DUR,loudnorm=I=-14[out]" -map "[out]" /tmp/${B}_mix.wav
ffmpeg -v error -y -i $RAW -i /tmp/${B}_mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -tune animation -profile:v high -pix_fmt yuv420p -crf 17 -maxrate 12M -bufsize 24M -c:a aac -b:a 192k -ar 48000 -movflags +faststart $OUT
ls -la $OUT
