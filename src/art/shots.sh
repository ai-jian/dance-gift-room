#!/usr/bin/env bash
# Saves screenshots of the art demo page (src/art/demo.html) to
# production/qa/evidence/art/, using headless Chrome against the running dev
# server. One Chrome per shot, so no long render loop builds up in one context.
# Usage: bash src/art/shots.sh [name query]...   (no arguments = the standard set)
# SIZE=720,960 changes the window from 1280,720.
set -uo pipefail
cd "$(dirname "$0")/../.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="${OUT:-production/qa/evidence/art}"
BASE="${BASE:-http://127.0.0.1:5180/src/art/demo.html}"
PROFILE="$(mktemp -d)"
mkdir -p "$OUT"
shot() { # name, query
  local try
  for try in 1 2; do
    rm -f "$OUT/$1.png"
    "$CHROME" --headless=new --hide-scrollbars --window-size="${SIZE:-1280,720}" --enable-gpu --use-angle=metal \
      --user-data-dir="$PROFILE" --virtual-time-budget=20000 --enable-logging=stderr --v=0 \
      --screenshot="$OUT/$1.png" "$BASE?still=1&$2" >"$PROFILE/$1.log" 2>&1 &
    local pid=$! waited=0
    while kill -0 "$pid" 2>/dev/null && [ "$waited" -lt 70 ]; do sleep 1; waited=$((waited + 1)); done
    if kill -0 "$pid" 2>/dev/null; then kill -9 "$pid" 2>/dev/null || true; pkill -9 -f "user-data-dir=$PROFILE" 2>/dev/null || true; fi
    wait "$pid" 2>/dev/null || true
    grep -E "CONSOLE.*(rror|WARN|poke)" "$PROFILE/$1.log" | grep -v "GPU stall" | head -8
    if [ -s "$OUT/$1.png" ]; then echo "$OUT/$1.png"; return 0; fi
  done
  echo "FAILED $1"
}
if [ "$#" -gt 0 ]; then
  while [ "$#" -gt 1 ]; do shot "$1" "$2"; shift 2; done
else
  shot vibe-cozy      "vibe=cozy&run=a6.2"
  shot vibe-disco     "vibe=disco&run=a6.2"
  shot vibe-ocean     "vibe=ocean&run=a6.2"
  shot vibe-starlight "vibe=starlight&run=a6.2"
  shot change-1-hush  "vibe=cozy&run=a4,v:disco,a0.45"
  shot change-2-wave  "vibe=cozy&run=a4,v:disco,a0.95"
  shot change-3-wave  "vibe=cozy&run=a4,v:disco,a1.35"
  shot change-4-done  "vibe=cozy&run=a4,v:disco,a2.6"
  shot prop-lamp-shy  "vibe=cozy&shot=wide&run=a4,p:lamp,a0.5"
  shot prop-sofa      "vibe=cozy&shot=wide&run=a4,p:sofa,a0.42"
  shot prop-plant     "vibe=cozy&shot=wide&run=a4,p:plant,a0.3,p:plant,a0.3,p:plant,a0.4"
  shot fragment-poke  "vibe=cozy&shot=wide&run=a5,f:0,f:1,f:2,a0.25"
  shot orbit-left     "vibe=starlight&run=a6,c:-50"
  shot orbit-right    "vibe=ocean&run=a6,c:50"
  shot far            "vibe=cozy&run=a6,c:0/1.45"
  shot models-in-room "vibe=cozy&shot=wide&residents=6&show=mug,carton,sofa,jukebox,lamp,plant&run=a2"
  shot title-carousel "vibe=cozy&title=1&carousel=6&run=a7.1"
  shot meet-focus-celebrate "vibe=cozy&run=a3,M:3/5,a0.8,C,a0.45"
  shot learn-marker   "vibe=cozy&shot=wide&run=a3,L:2/7,L:6/0,L:9/3,a0.3"
  shot movein-1-comet "vibe=cozy&residents=6&shot=wide&run=a2,A:10,a0.7"
  shot movein-2-landed "vibe=cozy&residents=6&shot=wide&run=a2,A:10,a1.25"
  shot movein-floor   "vibe=cozy&residents=2&shot=wide&run=a2,A:9,a1.3"
  shot movein-window  "vibe=cozy&residents=2&shot=wide&run=a2,A:10,a1.3"
  shot movein-ceiling "vibe=cozy&residents=2&shot=wide&run=a2,A:5,a1.3"
  shot props-watch    "vibe=cozy&run=a3,M:3/5,a1.4"
  shot props-greet    "vibe=cozy&shot=wide&run=a3,G:2,a0.5"
  shot props-crowd    "vibe=cozy&shot=wide&residents=8&run=a3,m:4/-2.2/-2.0,m:5/-5.1/-1.9,m:6/1.8/-2.0,m:7/4.0/-1.9,a0.35"
  shot perfect-ribbon "vibe=cozy&run=a3,M:3/5,a0.8,F:Perfect!,a0.7"
  shot egg-1-clean    "vibe=cozy&residents=3&run=a1,E,a0.5"
  shot egg-2-cracking "vibe=cozy&residents=3&run=a1,E,e:0.6,a2"
  shot egg-3-cracked  "vibe=cozy&residents=3&run=a1,E,e:1,a3"
  shot egg-4-hatch    "vibe=cozy&residents=3&run=a1,E,e:1,a3,H,a0.28"
  shot sheet-icons-fonts "vibe=cozy&residents=0&sheet=1&run=a0.2"
fi
rm -rf "$PROFILE"
