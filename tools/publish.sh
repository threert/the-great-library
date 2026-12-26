#!/bin/zsh
# tools/publish.sh: builds the page and puts it on the branch gh-pages, which GitHub serves.
set -e
cd ${0:a:h}/..
node tools/web.ts
for f in film.mp4 card.jpg; do [ -e out/web/$f ] || { echo "Run tools/web-film.sh first."; exit 1; }; done
pages=$PWD/out/pages
git worktree prune
if [ ! -e $pages ]; then
  git fetch -q origin gh-pages 2> /dev/null && git worktree add -B gh-pages $pages origin/gh-pages || git worktree add --orphan -b gh-pages $pages
fi
rsync -a --delete --exclude .git out/web/ $pages/
touch $pages/.nojekyll
cd $pages
git add -A
git diff --cached --quiet && { echo "Nothing new."; exit 0; }
git commit -q -m "The page at $(git -C ../.. rev-parse --short HEAD)" ${TRAILER:+-m $TRAILER}
git push origin gh-pages
