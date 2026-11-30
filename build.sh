#!/bin/bash
# build.sh [sign ...]: score, film and poster for each sign (all twelve when no sign is given), then the 12-up sheet.
# Needs python3 with numpy, scipy, pillow, playwright (Chrome channel) and ffmpeg.
set -euo pipefail
cd "$(dirname "$0")"
ALL=(aries taurus gemini cancer leo virgo libra scorpio sagittarius capricorn aquarius pisces)
TR=(4 5 -6 -5 -4 -3 -2 -1 0 1 2 3)   # one key per sign, in semitones from D minor
SIGNS=("${@:-${ALL[@]}}")
for s in "${SIGNS[@]}"; do
  for i in "${!ALL[@]}"; do [[ "${ALL[$i]}" == "$s" ]] && tr="${TR[$i]}"; done
  python3 tools/music.py "out/$s.wav" "$tr"
  python3 tools/capture.py film "$s" "out/$s.mp4" "out/$s.wav" | tail -1
  ffmpeg -y -loglevel error -ss 5.6 -i "out/$s.mp4" -frames:v 1 -vf scale=540:960 -q:v 3 "out/$s.jpg"
  echo "done $s"
done
python3 tools/sheet.py
