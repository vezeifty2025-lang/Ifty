V=$1
ffmpeg -y -loglevel error -framerate 24 -i $V/fr/f_%04d.jpg -i $V/mix.wav -vf "unsharp=5:5:0.5:5:5:0" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $V/final.mp4
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of csv=p=0 $V/final.mp4
ffmpeg -hide_banner -i $V/final.mp4 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_vol|max_vol"
ffmpeg -y -loglevel error -i $V/final.mp4 -vf "fps=1,scale=480:-1,tile=4x6" -frames:v 1 st/Q_$V.jpg
