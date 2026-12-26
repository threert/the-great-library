#!/bin/zsh
# tools/film.sh [music] ['{...}']: the one take of src/take.ts and ThreeRT's mark, as out/the-great-library.mp4:
# 30 seconds, 1080p, 60 pictures a second. The pictures are drawn one by one in full quality. `music` is a sound file.
# It needs ffmpeg, about 6 GB of disk and the memory of the full hall, which it takes without asking. KEEP=1 keeps the pictures in out/film.
set -e
cd ${0:a:h}/..
pictures=$PWD/out/film
mkdir -p $pictures
rm -f $pictures/*.png(N)
[ -n "$KEEP" ] || trap "rm -rf $pictures $PWD/out/outro" EXIT

# It begins half a second early: the first 30 pictures only let the light settle.
TAG=film PRELUDE="globalThis.VIEW={ppm:2048,take:true,from:-0.5,step:1/60,lang:'en',...${2:-{\}}}" tools/run.sh src/main.ts film \
  --frames 1620 --size 1920x1080 --fps 60 --sequence $pictures --timeout 1700 > out/film.log
node tools/outro.ts out/outro 3.5
tools/cut.sh "$1"
