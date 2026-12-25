#!/bin/zsh
# tools/setup.sh [ThreeRT checkout]: builds ThreeRT's hybrid host and links the checkout to ./engine.
# Without an argument it uses ../ThreeRT, and clones it there if there is none.
set -e
cd ${0:a:h}/..
engine=${1:-../ThreeRT}
[ -d $engine ] || git clone --depth 1 https://github.com/meshy-dev/ThreeRT $engine
ln -sfn ${engine:a} engine
ln -sfn engine/node_modules node_modules
cd engine
[ -d node_modules ] || npm ci
npm run build:hybrid
