#!/bin/zsh
# tools/cut.sh [music]: joins the pictures of the film (out/film), those of the mark (out/outro) and the music.
# CRF sets the quality, OUT the name.
set -e
cd ${0:a:h}/..
inputs=(-framerate 60 -start_number 30 -i out/film/%05d.png -framerate 60 -i out/outro/%05d.png)
filter="[0:v]trim=end=26.5,fade=t=out:st=26.2:d=0.3:color=#050608,setsar=1[hall];[1:v]setsar=1[mark];[hall][mark]concat=n=2,format=yuv420p[v]"
sound=()
if [ -n "$1" ]; then
  # One gain for the whole piece, so that loud and soft stay as they were played: to -15 LUFS, but no peak over -1 dB.
  gain=$(ffmpeg -hide_banner -nostats -t 30 -i $1 -af ebur128=peak=true -f null - 2>&1 |
    awk '/^ +I:/ { a = -15 - $2 } /^ +Peak:/ { b = -1 - $2 } END { print (a < b ? a : b) }')
  inputs+=(-t 30 -i $1)
  filter+=";[2:a]volume=${gain}dB,afade=t=out:st=29.4:d=0.6,aresample=48000[a]"
  sound=(-map "[a]" -c:a aac -b:a 256k -ac 2)
fi
ffmpeg -v error -y $inputs -filter_complex $filter -map "[v]" -c:v libx264 -preset slow -crf ${CRF:-18} $sound \
  -t 30 -movflags +faststart ${OUT:-out/the-great-library.mp4}
