#!/bin/zsh
# tools/sheet.sh name '{layer:3,span:.5}' [host flags]: a piece of the printed spines, flat, as out/name.png.
cd ${0:a:h}/..
mkdir -p out
PRELUDE="globalThis.VIEW=${2:-{\}}" tools/run.sh src/sheet.ts sheet \
  --frames 2 --size 1400x1400 --shot $PWD/out/$1.png --timeout 60 ${@:3} |
  grep -v "^\[log\] entry" | cut -c1-500 | head -${N:-30}
