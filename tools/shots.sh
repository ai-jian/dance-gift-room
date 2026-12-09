#!/usr/bin/env bash
# Saves one screenshot per stage of the game (UI included) to
# production/qa/evidence/playable/, using headless Chrome against the running
# dev server (npm run dev). Usage: bash tools/shots.sh [extra query, e.g. body=morph]
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT=production/qa/evidence/playable
BASE="http://127.0.0.1:5180/"
EXTRA="${1:-body=limb}"
PROFILE="$(mktemp -d)"
mkdir -p "$OUT"
shot() { # name, query
  "$CHROME" --headless=new --hide-scrollbars --window-size=1280,720 --enable-gpu --use-angle=metal \
    --user-data-dir="$PROFILE" --virtual-time-budget=20000 \
    --screenshot="$OUT/$1.png" "$BASE?$2" >/dev/null 2>&1
  echo "$OUT/$1.png"
}
shot 01-title ""
shot 02-create "auto=1&stop=create"
n=3
for stage in card hatch born morning visit1 visit2 visit3 diary party score together end encore; do
  shot "$(printf '%02d' $n)-$stage" "auto=1&warp=1&speed=4&stop=$stage&$EXTRA&direct=开心地转圈"
  n=$((n + 1))
done
rm -rf "$PROFILE"
