#!/bin/zsh
# tools/wall.sh '{ppm:1024,...}' ...: the mean time of a frame for each of some settings, one after the other.
# It takes the last build of tools/still.sh.
cd ${0:a:h}/..
for view in "$@"; do
  TAG=wall PRELUDE="globalThis.VIEW=$view" NOBUILD=1 tools/run.sh src/main.ts still \
    --frames ${FRAMES:-70} --size ${SIZE:-1920x1080} --timeout 60 --offscreen-bench > out/wall.log
  mean=$(grep -oE 'offscreen-us.*' out/wall.log | tr -d ',]' |
    awk '{ for (i = NF - 39; i <= NF; i++) s += $i; printf "%.1f ms", s / 40000 }')
  print -r -- "$mean  $view"
done
