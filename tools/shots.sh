#!/usr/bin/env bash
# Saves one screenshot per stage of the game (UI included) to
# production/qa/evidence/shared-room/, using headless Chrome against the
# running dev server (npm run dev).
# Usage: bash tools/shots.sh [extra query, e.g. method=shapes] [only these stages...]
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="${OUT:-production/qa/evidence/shared-room}"
BASE="http://127.0.0.1:5180/"
EXTRA="${1:-method=draw}"
shift || true
PROFILE="$(mktemp -d)"
mkdir -p "$OUT"
shot() { # name, query — a hung Chrome is killed after 60 s and tried once more
  local try
  for try in 1 2; do
    rm -f "$OUT/$1.png"
    "$CHROME" --headless=new --hide-scrollbars --window-size=1280,720 --enable-gpu --use-angle=metal \
      --user-data-dir="$PROFILE" --virtual-time-budget=30000 \
      --screenshot="$OUT/$1.png" "$BASE?$2" >/dev/null 2>&1 &
    local pid=$! waited=0
    while kill -0 "$pid" 2>/dev/null && [ "$waited" -lt 60 ]; do sleep 1; waited=$((waited + 1)); done
    if kill -0 "$pid" 2>/dev/null; then kill -9 "$pid" 2>/dev/null || true; pkill -9 -f "user-data-dir=$PROFILE" 2>/dev/null || true; fi
    wait "$pid" 2>/dev/null || true
    if [ -s "$OUT/$1.png" ]; then echo "$OUT/$1.png"; return 0; fi
  done
  echo "FAILED $1"
}
STAGES=(create card hatch born signature joined meet1 answer1 rhythm1 friend1 friend3 jukebox together share)
if [ "$#" -gt 0 ]; then
  for stage in "$@"; do shot "x-$stage" "auto=1&warp=1&speed=4&stop=$stage&$EXTRA"; done
else
  shot 01-title ""
  n=2
  for stage in "${STAGES[@]}"; do
    shot "$(printf '%02d' $n)-$stage" "auto=1&warp=1&speed=4&stop=$stage&$EXTRA"
    n=$((n + 1))
  done
fi
rm -rf "$PROFILE"
