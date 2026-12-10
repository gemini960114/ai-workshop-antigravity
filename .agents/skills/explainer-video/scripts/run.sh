#!/usr/bin/env bash
# run.sh SCRIPT [ARGS...]      run a bundled script (e.g. tts_full.py, finalize.sh) from any working directory
# run.sh python [ARGS...]      run the venv's Python directly (e.g. `run.sh python -c "..."` for a one-off QA question)
#
# Python : $EXPLAINER_PYTHON, else $EXPLAINER_WORK/venv311/bin/python (create it with setup.sh).
#          Also exported as $PYTHON, which finalize.sh uses for its helper scripts.
# Workdir: $EXPLAINER_WORK, default ${XDG_CACHE_HOME:-~/.cache}/explainer-video.
# Gemini key (lookup order in key.sh: $GEMINI_API_KEY -> ./.env -> <git root>/.env -> apikey files -> ~/.config/explainer-video/),
#   exported to the child process only, never printed. Required for tts_full.py, voice_samples.py, qa_pieces.py;
#   passed through (if found) for everything else.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
work="${EXPLAINER_WORK:-${XDG_CACHE_HOME:-$HOME/.cache}/explainer-video}"
py="${EXPLAINER_PYTHON:-$work/venv311/bin/python}"

[ $# -ge 1 ] || { sed -n '2,10p' "${BASH_SOURCE[0]}" >&2; exit 2; }
[ -x "$py" ] || { echo "run.sh: no Python at $py — run $here/setup.sh first (or set EXPLAINER_PYTHON)" >&2; exit 2; }

target="$1"; shift
if [ "$target" != python ]; then
  case "$target" in */*) ;; *) target="$here/$target" ;; esac
  [ -f "$target" ] || { echo "run.sh: no such script: $target" >&2; exit 2; }
fi

# shellcheck source=key.sh
. "$here/key.sh"
find_gemini_key || true
case "$(basename "$target")" in
  tts_full.py|voice_samples.py|qa_pieces.py)
    [ -n "${GEMINI_API_KEY:-}" ] || { echo "run.sh: no Gemini API key. $KEY_HELP" >&2; exit 2; } ;;
esac
[ -z "${GEMINI_API_KEY:-}" ] || export GEMINI_API_KEY
export PYTHON="$py"

case "$target" in
  python) exec "$py" "$@" ;;
  *.sh)   exec bash "$target" "$@" ;;
  *)      exec "$py" "$target" "$@" ;;
esac
