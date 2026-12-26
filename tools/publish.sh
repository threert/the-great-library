#!/bin/zsh
# tools/publish.sh: builds the page, puts it on library.threert.app (web/wrangler.jsonc) and looks whether it is there.
set -e
cd ${0:a:h}/..
node tools/web.ts
for f in film.mp4 card.jpg; do [ -e out/web/$f ] || { echo "Run tools/web-film.sh first."; exit 1; }; done
node --test tests/worker.test.ts > /dev/null || { echo "web/worker.ts fails its test."; exit 1; }
npx --yes wrangler@4 deploy --config web/wrangler.jsonc

# A new name takes a while until every server knows it, and an old version a few seconds until it is gone.
page=https://library.threert.app
for try in {1..30}; do
  curl -sf -m 20 $page/ | grep -q $page/card.jpg &&
    curl -sf -m 20 $page/app.js | cmp -s - out/web/app.js &&
    curl -sf -m 20 $page/threert/v1/files.json | cmp -s - out/package/files.json &&
    [ "$(curl -s -m 20 -o /dev/null -w '%{http_code} %{size_download}' -H 'Range: bytes=16-47' $page/film.mp4)" = "206 32" ] &&
    { echo "$page is there."; exit 0; }
  sleep 5
done
echo "Deployed, but $page does not answer with this version yet."
exit 1
