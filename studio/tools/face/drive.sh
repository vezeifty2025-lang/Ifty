#!/bin/sh
cd /home/claude/ifty/studio/work/face
for n in $NS; do
  while [ ! -f ../../public/face/b$n.done ]; do sleep 20; done
  while [ ! -f spec_$n.json ]; do sleep 20; done
  [ -s final/face_$n.mp4 ] && continue
  /home/claude/ifty/studio/tools/face/render_chunks.sh $n >> drive_$n.log 2>&1 || { echo FAIL $n >> drive.log; continue; }
  mkdir -p final
  ffmpeg -v error -y -i r$n.mp4 -vf "noise=alls=2:allf=t" -c:v libx264 -preset medium -crf 21 -maxrate 9M -bufsize 18M -profile:v high -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k final/face_$n.mp4 && echo DONE $n >> drive.log
done
