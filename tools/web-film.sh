#!/bin/zsh
# tools/web-film.sh: from the film, what the page shows where the scene cannot run, and the picture for links to it.
set -e
cd ${0:a:h}/..
mkdir -p out/page
ffmpeg -v error -y -i out/the-great-library.mp4 -vf scale=1280:-2,fps=30 -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart out/page/film.mp4
ffmpeg -v error -y -ss ${1:-22.6} -i out/the-great-library.mp4 -frames:v 1 -vf "scale=1200:-2,crop=1200:630" -q:v 3 out/page/card.jpg
