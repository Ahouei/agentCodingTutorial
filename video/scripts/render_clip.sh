#!/usr/bin/env bash
# Render one chapter clip, then the web version and the poster (README §6).
#   scripts/render_clip.sh 07 meet-the-agents [posterFrame]
# posterFrame defaults to `posterFrame` in src/clips/timing/clipNN.json (one second before the end of the body).
# Prints length, size and integrated loudness of the web file. ENTRY=out/entry-NN.tsx renders from a private entry
# (scripts/clip_entry.py) instead of src/index.ts.
set -euo pipefail
cd "$(dirname "$0")/.."
NN="$1"; SLUG="$2"
BROWSER="${BROWSER:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}"
CONC="${CONCURRENCY:-2}"
ENTRY="${ENTRY:-src/index.ts}"
POSTER="${3:-$(python3 -c "import json;print(json.load(open('src/clips/timing/clip$NN.json'))['posterFrame'])")}"
mkdir -p out ../public/media/ch
npx remotion render "$ENTRY" "Clip${NN}Fa" "out/Clip${NN}Fa.mp4" --browser-executable="$BROWSER" --concurrency="$CONC" --crf=23 --audio-bitrate=320k --log=error
ffmpeg -v error -y -i "out/Clip${NN}Fa.mp4" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "../public/media/ch/${SLUG}-fa.mp4"
npx remotion still "$ENTRY" "Clip${NN}Fa" "../public/media/ch/${SLUG}-fa.jpg" --frame="$POSTER" --image-format=jpeg --jpeg-quality=88 --browser-executable="$BROWSER" --log=error
F="../public/media/ch/${SLUG}-fa.mp4"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")
SIZE=$(stat -c %s "$F")
LUFS=$(ffmpeg -hide_banner -nostats -i "$F" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated loudness" | grep -o "I: *-\?[0-9.]* LUFS" | tail -1)
echo "Clip${NN}Fa  ${SLUG}-fa.mp4  ${DUR} s  ${SIZE} bytes  ${LUFS}  poster frame ${POSTER}"
