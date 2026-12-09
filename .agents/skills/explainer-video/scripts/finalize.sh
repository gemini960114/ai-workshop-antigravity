#!/bin/bash
# finalize.sh PROJECT_DIR RAW_RENDER.mp4 OUT.mp4
# Rebuilds the narration track from timeline + public/vo (exact offsets, no Remotion audio mixing), then muxes it onto the
# rendered video with a 10 kHz low-pass (tames sibilant crackle in 24 kHz TTS) and EBU R128 loudness normalisation (-16 LUFS).
# Never overwrites OUT (ffmpeg -n): always save a new version number.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
proj="$1"; raw="$2"; out="$3"
PY="${PYTHON:-python3}"
tmp="$(mktemp -d)"
"$PY" "$here/build_vo_track.py" "$proj" "$tmp/vo.wav"
ffmpeg -nostdin -v error -n -i "$raw" -i "$tmp/vo.wav" -map 0:v -map 1:a -c:v copy \
  -af "lowpass=f=10000:poles=2,loudnorm=I=-16:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 -shortest "$out"
rm -rf "$tmp"
"$PY" "$here/check_audio.py" "$out"
