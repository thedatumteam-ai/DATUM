set -e
ffmpeg -v error -y -i voz_E.mp3 -af "atempo=1.1,loudnorm=I=-15:TP=-1.5" -ar 48000 -ac 1 voz_E48.wav
python3 mktl.py; rm -rf frames; node render.js; node wt.js; python3 audio12.py
ffmpeg -v error -y -framerate 30 -i frames/f%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest DATUM_video12_prohibir_los_toros.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 DATUM_video12_prohibir_los_toros.mp4
