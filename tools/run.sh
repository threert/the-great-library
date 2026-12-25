#!/bin/zsh
# tools/run.sh entry.ts name [host flags]: builds an entry and runs it in ThreeRT's hybrid host, without a window unless told so.
# PRELUDE is a script put before the entry's own. TAG keeps the scripts of two runs apart. NOBUILD=1 takes the last build.
set -e
project=${0:a:h:h}
engine=$project/engine
entry=$1
dir=$project/out/run/$2
shift 2
[ -e $engine/out/hybrid/threert-hybrid ] || { echo "Run tools/setup.sh first."; exit 1; }
mkdir -p $dir

if [ -z "$NOBUILD" ]; then
  (
    cd $engine
    node cli/threert.ts build --renderer hybrid --project $project --entry $entry --assets $project/assets \
      --js-only --out $dir --quality high --denoiser temporal > $dir/build.log 2>&1
  ) || { tail -30 $dir/build.log; exit 1; }
fi

# macOS gives JavaScriptCore its JIT only in a program that is signed for it. Without, scripts run ten times slower.
host=$project/out/host
if [ ! -e $host -o $engine/out/hybrid/threert-hybrid -nt $host ]; then
  cp $engine/out/hybrid/threert-hybrid $host.new
  codesign -s - -f --entitlements $project/tools/jit.entitlements $host.new 2> /dev/null
  touch $host.new
  mv $host.new $host
fi
[ $dir/threert-hybrid -ef $host ] || ln -f $host $dir/threert-hybrid

script=$dir/s${TAG:+_$TAG}.js
{ print -r -- "$PRELUDE"; cat $dir/sample.js; } > $script
exec $dir/threert-hybrid --script $script "$@" 2>&1
