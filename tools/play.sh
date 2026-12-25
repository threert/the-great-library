#!/bin/zsh
# tools/play.sh ['{ppm:1536}'] [host flags]: opens the library in a window.
cd ${0:a:h}/..
TAG=play PRELUDE="globalThis.VIEW=${1:-{\}}" exec tools/run.sh src/main.ts play --window --size 1600x900 ${@:2}
