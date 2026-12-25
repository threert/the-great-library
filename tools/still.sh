#!/bin/zsh
# tools/still.sh name '{view:"court",ppm:1024}' [size] [frames] [host flags]: a picture, out/name.png, without a window.
cd ${0:a:h}/..
mkdir -p out
TAG=$1 PRELUDE="globalThis.VIEW=${2:-{\}}" tools/run.sh src/main.ts still \
  --frames ${4:-90} --size ${3:-1280x720} --shot $PWD/out/$1.png --timeout ${LIMIT:-150} ${@:5} > out/$1.log
grep -v "^\[log\] entry" out/$1.log | cut -c1-${WIDE:-420} | head -${N:-40}
