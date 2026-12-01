#!/bin/sh
# Renders cards.html into public/work/preview-*.webp. Needs Google Chrome and cwebp.
set -e
cd "$(dirname "$0")"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
tmp=$(mktemp -d)
for id in express najik liar; do
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --window-size=800,500 --force-device-scale-factor=2 --virtual-time-budget=3000 \
    --screenshot="$tmp/$id.png" "file://$PWD/cards.html#$id" 2>/dev/null
  cwebp -quiet -q 86 "$tmp/$id.png" -o "../../public/work/preview-$id.webp"
done
rm -r "$tmp"
