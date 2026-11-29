#!/bin/bash
# usage: sheet_sets.sh out.png set1 set2 ...   (composited frame-crops with fg layer)
out=$1; shift; args=(); fc=""; i=0
for s in "$@"; do f=cache/sets/$s.jpg; g=cache/sets/$s.fg.png
 args+=(-i $f); 
 if [ -f $g ]; then args+=(-i $g); fc+="[$((i*2+1))]format=rgba[g$i];[$((i*2))][g$i]overlay=0:0,crop=1080:1920:216:384,scale=360:640[v$i];"; else args+=(-i $f); fc+="[$((i*2))]crop=1080:1920:216:384,scale=360:640[v$i];"; fi; i=$((i+1)); done
ins=""; for ((j=0;j<i;j++)); do ins+="[v$j]"; done
ffmpeg -y -loglevel error "${args[@]}" -filter_complex "${fc}${ins}hstack=inputs=$i" $out
