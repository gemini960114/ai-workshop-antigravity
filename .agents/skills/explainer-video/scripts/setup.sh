#!/usr/bin/env bash
# setup.sh — check the tools this skill needs and create/reuse its Python venv. Safe to re-run (only installs what is missing).
#   EXPLAINER_WORK  workdir for the venv and scratch files (default ${XDG_CACHE_HOME:-~/.cache}/explainer-video).
#                   Put it on a large disk if home space is limited.
#   UV_CACHE_DIR    uv's package cache (default $EXPLAINER_WORK/uv-cache).
# Exit code 0 = all required items OK; 1 = something required is missing (see the ✗ lines).
set -uo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
skill="$(dirname "$here")"
work="${EXPLAINER_WORK:-${XDG_CACHE_HOME:-$HOME/.cache}/explainer-video}"
export UV_CACHE_DIR="${UV_CACHE_DIR:-$work/uv-cache}"
venv="$work/venv311"
fail=0
ok()   { printf '  ✓ %s\n' "$*"; }
bad()  { printf '  ✗ %s\n' "$*"; fail=1; }
opt()  { printf '  - %s\n' "$*"; }

echo "Required"
if command -v node >/dev/null; then
  if node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>=24||(a===22&&b>=13)||(a===20&&b>=19)?0:1)'; then
    ok "node $(node -v)"; else bad "node $(node -v) — need ^20.19, ^22.13 or >= 24"; fi
else bad "node — install Node.js >= 20.19 (https://nodejs.org or nvm)"; fi
command -v npm >/dev/null && ok "npm $(npm -v)" || bad "npm"
for t in ffmpeg ffprobe; do
  command -v $t >/dev/null && ok "$t $($t -version 2>/dev/null | head -1 | awk '{print $3}')" \
    || bad "$t — install ffmpeg >= 6 (static build: https://johnvansickle.com/ffmpeg/)"
done
if command -v uv >/dev/null; then ok "uv $(uv --version | awk '{print $2}')"
else bad "uv — curl -LsSf https://astral.sh/uv/install.sh | sh"; fi

if command -v uv >/dev/null; then
  mkdir -p "$work"
  [ -x "$venv/bin/python" ] || uv venv -q -p 3.11 "$venv" || bad "could not create $venv"
  if [ -x "$venv/bin/python" ]; then
    VIRTUAL_ENV="$venv" uv pip install -q -r "$skill/requirements.txt" || bad "pip install -r requirements.txt"
    if "$venv/bin/python" -c 'from google.genai import types; assert hasattr(types, "SpeechMetadata")' 2>/dev/null; then
      ok "venv $venv (google-genai with SpeechMetadata)"
    else bad "venv $venv: google-genai lacks types.SpeechMetadata (need >= 2.0, < 3)"; fi
  fi
fi

echo "Gemini API key (value not shown)"
# shellcheck source=key.sh
. "$here/key.sh"
if find_gemini_key; then
  ok "found: $KEY_SOURCE"
  if [ -f "$KEY_SOURCE" ] && git -C "$(dirname "$KEY_SOURCE")" rev-parse 2>/dev/null >/dev/null \
     && ! git -C "$(dirname "$KEY_SOURCE")" check-ignore -q "$(basename "$KEY_SOURCE")"; then
    bad "$KEY_SOURCE is inside a git repo but NOT git-ignored — add it to .gitignore"
  fi
else bad "none — $KEY_HELP"; fi
root="$(git rev-parse --show-toplevel 2>/dev/null || true)"
seen=""
for ex in ./.env.example ${root:+"$root/.env.example"}; do
  [ -f "$ex" ] || continue
  real="$(cd "$(dirname "$ex")" && pwd -P)/.env.example"; case " $seen " in *" $real "*) continue ;; esac; seen="$seen $real"
  _env_value "$ex" >/dev/null && bad "$ex has a non-empty GEMINI_API_KEY — the example file is committed; keep the real key only in .env"
done

echo "Optional"
command -v pdftoppm >/dev/null && ok "pdftoppm (PDF -> images)" || opt "pdftoppm not found (poppler-utils; only for PDF sources)"
command -v soffice >/dev/null && ok "soffice (PPTX -> PDF)" || opt "soffice not found (LibreOffice; only for PPTX sources)"
if [ -x "$venv/bin/python" ] && cjk="$("$venv/bin/python" "$here/subset_font.py" --find 2>/dev/null)"; then
  ok "CJK font: $cjk"
else opt "Noto Sans TC (.ttf/.otf) not found — only needed for Chinese on-screen text; set EXPLAINER_CJK_FONT or install it"; fi
command -v ldd >/dev/null && {
  g="$(ldd --version 2>/dev/null | head -1 | grep -oE '[0-9]+\.[0-9]+$')"
  [ -n "$g" ] && opt "glibc $g$(awk -v g="$g" 'BEGIN{split(g,a,".");if(a[1]<2||(a[1]==2&&a[2]<35))print " (< 2.35: use scripts/extract_clip.py for source-video clips)"}')"
}

echo
echo "EXPLAINER_WORK=$work"
[ $fail -eq 0 ] && echo "Ready. Run scripts with: $here/run.sh <script> ..." || echo "Fix the ✗ items above."
exit $fail
