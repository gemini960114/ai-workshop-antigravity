---
name: explainer-video
description: Produce narrated explainer / promo / demo videos (1920×1080 MP4) from a brochure, slide deck, PDF, poster, screen recording or existing video — Gemini TTS voice-over in English or Traditional Chinese, animated Remotion scenes, and .srt subtitles in English, Chinese or both. Walks the user through choices (voice by pitch/character with audition clips, language, subtitles, visual style, transitions, length) with proven defaults (voice Kira, soft fade, calm-confident host style). Use this whenever the user wants to turn material into a narrated video, re-voice or translate an existing video, add a closing card, change transitions, make subtitles, or prepare YouTube titles/descriptions for such a video — even if they just say "做成影片", "配音", "宣傳影片", "介紹影片", "explainer", or "make a video from this brochure".
---

# Explainer video

Turn source material into a narrated 1920×1080 video: script → one-call Gemini TTS → split + QA → Remotion scenes timed to the
voice → render → clean audio mix → subtitles. Everything below has been proven on real videos for this user; the defaults are
what they liked. Reply to the user in their language (they usually write Traditional Chinese).

Bundled files (paths relative to this skill directory, called `<SKILL_DIR>` below):
- `scripts/setup.sh` — checks tools, creates/reuses the Python venv; `scripts/run.sh` — runs any bundled script from any
  working directory with that venv (and the Gemini key when needed)
- `scripts/` — `voice_samples.py`, `tts_full.py`, `split_full.py`, `qa_pieces.py`, `hf_bursts.py`, `declick.py`,
  `extract_clip.py`, `phrases.py`, `build_segments_final.py`, `make_srt_plain.py`, `make_srt_zh.py`, `subset_font.py`,
  `build_vo_track.py`, `finalize.sh`, `check_audio.py`, `scan_key.sh` (each has usage in its docstring/header)
- `assets/template/` — Remotion project (themes, transitions, time warp, clip frames, chapter bar, example scenes)
- `references/voices.md`, `styles.md`, `tts.md`, `remotion.md`, `subtitles-youtube.md` — read the one you need when you get there
- `.env.example` — API key template (copy to `.env`)
- `DEPENDENCIES.md` — every dependency with versions and install commands; `README.md` — setup and known environment issues

## Paths (nothing is tied to one machine or repo)
- `<SKILL_DIR>` — this skill's directory (`.claude/skills/explainer-video` or `.agents/skills/explainer-video` in the project).
- **Run every bundled script as `<SKILL_DIR>/scripts/run.sh <script> ARGS…`** (works from any cwd; uses the venv; exports
  `GEMINI_API_KEY` only to the child). Ad-hoc Python (e.g. a targeted QA question): `run.sh python -c "…"`.
- `$EXPLAINER_WORK` (default `~/.cache/explainer-video`) — venv and scratch. If the user's environment notes say large files
  belong on another disk, export `EXPLAINER_WORK` there in every command. Per-video scratch: `$EXPLAINER_WORK/<name>/`
  (TTS takes, bundle, stills, raw renders) — never in the repo.
- Video project (`PROJECT`) — where the user wants it. If unspecified, follow the repo's existing convention (look for earlier
  `*-video/` projects with `src/timeline.json`), else `./<name>-video/` in the current project. Ask once if unclear.
- API key (found by `run.sh`, logic in `scripts/key.sh`): `$GEMINI_API_KEY` → `$EXPLAINER_APIKEY_FILE` → `./.env` →
  `<git root>/.env` (line `GEMINI_API_KEY=…`) → `./apikey` / `<git root>/apikey` (older one-line file) →
  `~/.config/explainer-video/.env`. If none is found, have the user `cp <SKILL_DIR>/.env.example .env` in the repo root (or
  use the repo's own `.env.example`) and fill it in themselves; make sure `.gitignore` covers `.env`. Never open `.env`
  yourself, print the key, or pass it on a command line; `.env.example` stays empty.

## Defaults (use unless the user picks otherwise)
| Setting | Default |
|---|---|
| Voice | **Kira** (Cool and confident · medium pitch), `gemini-3.8-flash-tts`; QA model `gemini-3.8-flash` |
| Narration style | calm-confident host, warm but understated (exact text in `references/styles.md`) |
| Generation | whole script in **one** TTS call, style in `speech_metadata.style`, split at pauses |
| Theme / transition | `broadcast` / `fade` (soft 8-frame fade) |
| Format | 1920×1080, 30 fps, H.264 CRF 18, AAC 192k, −16 LUFS, 10 kHz low-pass |
| Timing | lead 0.8 s (first) / 0.5 s, tail 0.7 s, last tail 4 s with fade to black |
| Subtitles | same language as the voice; ≤ 42 chars/line EN, ≤ 20 CJK chars/line |
| Output | new version number every time (`…_vN.mp4` + `.en.srt` / `.zh-TW.srt`), never overwrite |

## Step 0 — Environment
Run `<SKILL_DIR>/scripts/setup.sh` once per session (with `EXPLAINER_WORK` set if needed). It checks Node / npm / ffmpeg /
uv, creates or reuses the Python 3.11 venv with `requirements.txt` (`types.SpeechMetadata` must exist), finds the API key and
checks it is git-ignored, and lists optional tools (poppler, LibreOffice, CJK font, glibc version). Fix every ✗ line before
asking the user anything else — install commands in `DEPENDENCIES.md`; ask the user only for the API key itself.

## Step 1 — Understand the material
Read the source (PDF/PPTX text, images in `ppt/media`, video contact sheet: `ffmpeg -vf fps=1/9,scale=480:-1,tile=4x6`).
Note the facts, numbers, names, contacts, event info, and any clips worth reusing. If a previous version of the project
exists (timeline, vo/*.wav, segments.json), reuse it instead of rebuilding.

## Step 2 — Ask (use AskUserQuestion; ≤ 4 questions per call, defaults first and marked "(Recommended)")
Skip anything the user already specified. Round A:
1. **Narration language** — English / 繁體中文 / both (two videos).
2. **Subtitles** — same as voice / English / 繁體中文 / both.
3. **Voice** — Kira (default) / audition alternatives by feel: confident presenter, warm host, deep authoritative, calm soft,
   energetic (sets in `references/voices.md`). The catalog has no gender labels: if the user asks for 男聲/女聲, explain that
   and offer low/deep vs medium-high voices plus audition clips.
4. **Length** — ~90 s promo / 2–3 min explainer / 4–5 min walkthrough (or "let the content decide").

If they want alternatives: `run.sh voice_samples.py $EXPLAINER_WORK/<name>/voices --voices Kira,X,Y,Z --lang en|zh` and give the paths
(plus median pitch) so they can listen; continue only after they pick.

Round B (use `preview` mock-ups for styles):
5. **Visual style** — broadcast / blueprint / kraft / light (table + recommendation in `references/styles.md`).
6. **Transition** — fade (Recommended) / fadeScale / slide / cut / scanline.
7. **Closing card** — e.g. event + booth + logos + contact/QR (only details present in the material or given by the user).

## Step 3 — Script, then approval
Write `segments.json` (one segment per scene, `text` for subtitles, `say` for TTS spelling — rules in `references/tts.md`).
Use only facts from the material. Show the user the script (table: scene, on-screen idea, text) and get approval before
spending TTS calls. Save script + style notes with the project (e.g. `PROJECT/narration/segments.json`, `direction.md`).

## Step 4 — Voice (details: `references/tts.md`)
All through `run.sh` (venv + key handled); takes and pieces go to `$EXPLAINER_WORK/<name>/`.
1. `tts_full.py` — 3 takes of the whole script with the chosen voice + style (+ only the pronunciation hints this script needs).
2. `split_full.py` each take → `qa_pieces.py` (`--zh` for Chinese). A take qualifies when every piece matches its own segment.
3. Name/number doubts → targeted questions to the QA model before rejecting. Prefer the take with clean names, complete pieces,
   clear pauses and a pace like the approved videos.
4. `hf_bursts.py` on the chosen pieces; `declick.py` any burst. Install into `public/vo/<id>.wav`.

## Step 5 — Scenes (details: `references/remotion.md`)
Copy `<SKILL_DIR>/assets/template/` → `PROJECT`, `mkdir -p PROJECT/public/{img,vo,seq}` (empty dirs are not in git), `npm i`, set `src/config.ts`, put assets in `public/img`, clips via `extract_clip.py`.
Fill `timeline.json` from the voice pieces (`audio` = piece duration). Write scenes in `Scenes.tsx`; run `phrases.py` and put
every element on the phrase that names it. Render the backdrop still once. Bundle; render one still per scene and a few
mid-scene stills; look at them (tile with ffmpeg) and fix overflow, overlaps, empty areas, wrong highlight positions before
the full render. If the voice is replaced later, keep `cueAudio` and update `audio` — the time warp re-syncs the cues.

## Step 6 — Render, mix, subtitles
1. Full render to `$EXPLAINER_WORK/<name>/raw.mp4`; then `run.sh finalize.sh PROJECT raw.mp4 <out>_vN.mp4` (rebuilt narration track, low-pass, loudnorm) and
   `check_audio.py <out> PROJECT` — fix any join/click it flags.
2. `build_segments_final.py` → `make_srt_plain.py` / `make_srt_zh.py`; translated subtitles keep identical timecodes
   (`references/subtitles-youtube.md`).
3. `run.sh scan_key.sh PROJECT <outputs…>` — must report clean (it skips node_modules, prints file names only); confirm no
   render processes linger.

## Step 7 — Hand over
List the files (clickable paths), what changed vs the previous version, durations, and the QA results (pronunciation checks,
peak/clicks, joins). Ask the user to listen once, naming the specific words/moments worth checking. Offer YouTube title +
description (`references/subtitles-youtube.md`) when the video is for upload.

## Re-runs and variants (common follow-ups)
- **Re-voice only** (new voice/style/language): new takes → install → `cueAudio` warp → re-render → new version.
- **Same visuals, other-language voice**: copy the project (hard-link `public/seq`), install the new pieces, keep `cueAudio`.
- **Translate the video** (e.g. Chinese → English): translate `segments.json` and every on-screen string; rebuild foreign
  chat/terminal clips as translated panels; patch UI labels in clips with `ClipFrame overlay`; grep sources for leftover CJK
  (`grep -nP "[\x{3400}-\x{9fff}]" src/*`).
- **Change transitions / add a closing card**: edit config/scene, re-render, reuse the existing narration track.
