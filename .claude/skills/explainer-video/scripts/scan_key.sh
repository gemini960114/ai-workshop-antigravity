#!/usr/bin/env bash
# scan_key.sh PATH...   (run via run.sh so GEMINI_API_KEY is set) — list files under PATH that contain the API key.
# Prints only file names, never the key. Skips node_modules and .git. Exit 0 = clean, 1 = key found, 2 = no key to check.
set -uo pipefail
[ -n "${GEMINI_API_KEY:-}" ] || { echo "scan_key.sh: GEMINI_API_KEY not set — run it as: run.sh scan_key.sh PATH..." >&2; exit 2; }
hits="$(grep -rlaF --exclude-dir=node_modules --exclude-dir=.git -e "$GEMINI_API_KEY" "$@" 2>/dev/null)"
if [ -n "$hits" ]; then echo "API key found in:"; echo "$hits"; exit 1; fi
echo "clean: no API key in $*"
