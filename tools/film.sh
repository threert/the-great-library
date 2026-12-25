#!/bin/zsh
# tools/film.sh [music] ['{...}']: the one take of src/take.ts as out/the-great-library.mp4, 1080p, 30 pictures a second.
# The pictures are drawn one by one in full quality. `music` is a sound file, put under them from its beginning.
# It needs ffmpeg, about 8 GB of disk and the memory of the full hall. KEEP=1 keeps the pictures in out/film.
set -e
cd ${0:a:h}/..
pictures=$PWD/out/film
mkdir -p $pictures
rm -f $pictures/*.png(N)
[ -n "$KEEP" ] || trap "rm -rf $pictures" EXIT

TAG=film PRELUDE="globalThis.VIEW={take:true,step:1/30,lang:'en',...${2:-{\}}}" tools/run.sh src/main.ts film \
  --frames 2400 --size 1920x1080 --fps 30 --sequence $pictures --timeout 1700 > out/film.log
tools/cut.sh $pictures "$1"
