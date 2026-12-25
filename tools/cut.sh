#!/bin/zsh
# tools/cut.sh pictures [music]: joins the pictures of the film and its music. CRF sets the quality, OUT the name.
set -e
cd ${0:a:h}/..
inputs=(-framerate 30 -i $1/%05d.png)
filter="[0:v]fade=t=in:d=1.2,fade=t=out:st=78.2:d=1.8,format=yuv420p[v]"
sound=()
if [ -n "$2" ]; then
  # One gain for the whole piece, so that loud and soft stay as they were played: to -17 LUFS, but no peak over -1.5 dB.
  gain=$(ffmpeg -hide_banner -nostats -t 80 -i $2 -af ebur128=peak=true -f null - 2>&1 |
    awk '/^ +I:/ { a = -17 - $2 } /^ +Peak:/ { b = -1.5 - $2 } END { print (a < b ? a : b) }')
  inputs+=(-t 80 -i $2)
  filter+=";[1:a]volume=${gain}dB,afade=t=in:d=0.15,afade=t=out:st=77.4:d=2.4:curve=qsin,aresample=48000[a]"
  sound=(-map "[a]" -c:a aac -b:a 256k -ac 2)
fi
ffmpeg -v error -y $inputs -filter_complex $filter -map "[v]" -c:v libx264 -preset slow -crf ${CRF:-19} $sound \
  -t 80 -movflags +faststart ${OUT:-out/the-great-library.mp4}
