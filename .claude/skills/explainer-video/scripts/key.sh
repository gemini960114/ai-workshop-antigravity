# key.sh — sourced by run.sh and setup.sh (not run directly).
# find_gemini_key: sets GEMINI_API_KEY (not exported) and KEY_SOURCE; returns 1 if no key is found. First match wins:
#   $GEMINI_API_KEY
#   $EXPLAINER_APIKEY_FILE                       (.env format or a one-line key)
#   ./.env  -> <git root>/.env                   (line GEMINI_API_KEY=...; template: .env.example)
#   ./apikey -> <git root>/apikey                (one-line key, older layout)
#   ~/.config/explainer-video/.env -> ~/.config/explainer-video/apikey
# .env files are parsed, never sourced: only the GEMINI_API_KEY line is read; `export`, quotes and `# comments` are handled.
# An empty value (e.g. an unfilled copy of .env.example) counts as "not found" and the search continues.

_env_value() {  # FILE -> value of its last GEMINI_API_KEY= line; status 1 if there is no such line or it is empty
  local line v
  line="$(grep -E '^[[:space:]]*(export[[:space:]]+)?GEMINI_API_KEY[[:space:]]*=' "$1" 2>/dev/null | tail -n 1)"
  [ -n "$line" ] || return 1
  v="$(printf '%s' "${line#*=}" | tr -d '\r' | sed -E 's/^[[:space:]]+//; s/[[:space:]]+$//')"
  case "$v" in
    \"*) v="${v#\"}"; v="${v%%\"*}" ;;
    \'*) v="${v#\'}"; v="${v%%\'*}" ;;
    *)   v="${v%%[[:space:]]#*}"; v="$(printf '%s' "$v" | sed -E 's/[[:space:]]+$//')" ;;
  esac
  [ -n "$v" ] || return 1
  printf '%s' "$v"
}

find_gemini_key() {
  KEY_SOURCE=""
  if [ -n "${GEMINI_API_KEY:-}" ]; then KEY_SOURCE='$GEMINI_API_KEY'; return 0; fi
  local root f v
  root="$(git rev-parse --show-toplevel 2>/dev/null || true)"
  for f in "${EXPLAINER_APIKEY_FILE:-}" ./.env ${root:+"$root/.env"} ./apikey ${root:+"$root/apikey"} \
           "$HOME/.config/explainer-video/.env" "$HOME/.config/explainer-video/apikey"; do
    { [ -n "$f" ] && [ -s "$f" ]; } || continue
    if v="$(_env_value "$f")"; then :
    elif grep -qE '^[[:space:]]*(export[[:space:]]+)?[A-Za-z_][A-Za-z0-9_]*[[:space:]]*=' "$f"; then continue  # .env without our key
    else v="$(tr -d '\r\n ' < "$f")"; fi
    [ -n "$v" ] || continue
    GEMINI_API_KEY="$v"; KEY_SOURCE="$f"; return 0
  done
  return 1
}

KEY_HELP='Copy .env.example to .env (repo root or the current folder) and fill in GEMINI_API_KEY=..., or set GEMINI_API_KEY / EXPLAINER_APIKEY_FILE. Get a key at https://aistudio.google.com/apikey'
