# Narration pipeline (Gemini TTS) — the recipe that sounds right

## Why one call
Generating each scene separately makes timbre, energy and pace drift from scene to scene, and per-take cuts/blips pop at joins.
Generating the **whole script in one request** keeps one consistent performance; we then split it at pauses.

## Setup
- google-genai >= 2.x is needed for `types.SpeechMetadata` (style that is NOT spoken). Python 3.9 caps at 1.47 → `setup.sh`
  makes a 3.11 venv in `$EXPLAINER_WORK/venv311` from `requirements.txt`.
- Run every script as `<SKILL_DIR>/scripts/run.sh <script> …`: it picks the venv and exports the key (lookup order in SKILL.md
  "Paths") to the child only. Never print the key, write it to a file, or put it in a commit; `setup.sh` checks the key file is
  git-ignored. At the end, `run.sh scan_key.sh PROJECT <outputs…>`.
- Below, `OUT` = `$EXPLAINER_WORK/<name>/takes` (scratch, not the repo).

## segments.json
```json
[{"id": "s1", "text": "Subtitle text (what viewers read).", "say": "What the voice reads: N C H C, Nano Four, twenty-six."}]
```
- `text` = subtitles; `say` = TTS spelling. Spell acronyms as letters ("N C H C", "G P U"), numbers as words where the reading
  matters ("two point oh", "fourteen forty-six"), product names phonetically ("Mad Co-work", "Nano Four", "Safes").
- One scene = one segment. ~2.3–2.6 words/s in English, ~4–4.5 CJK chars/s in Mandarin at this style.

## Steps
1. `tts_full.py segments.json OUT --style "<style>" --voice Kira --takes 3 [--lang zh]` → `OUT/full_t<k>.wav` + QA transcript.
   Reject takes whose duration/word count is far off (repeats or improvisation).
2. `split_full.py OUT/full_t<k>.wav segments.json OUT/split_t<k>` — DP over pauses near the expected boundaries.
   `SPLIT_LAMBDA=12` favours long pauses (good for zh). Fix a misplaced boundary with `--nudge "4:+1,13:-1"`.
3. `qa_pieces.py OUT/split_t<k> segments.json [--zh]` — every piece must match its own segment (start AND end).
   An empty transcript is usually a QA-model hiccup, not an empty piece: re-ask with a different prompt before rejecting.
4. Transcribers mangle names ("Mad coworker", "Nanopore", "SC23"). Before rejecting a take for a name, ask a targeted question
   about that piece ("how does the speaker say the product name?", "which number follows S C?") 2–3 times.
5. `hf_bursts.py pieces/*.wav` — 5–9 kHz bursts are TTS glitches that sound like pops; repair with
   `declick.py in.wav out.wav t0 t1` (crossfades that window into a low-passed copy).
6. Copy pieces to `public/vo/<id>.wav`; update `timeline.json` `audio` (keep `cueAudio`, see remotion.md).

## Adding one line later (e.g. an extra closing line)
Generate 4 takes of just that segment with the same voice + style, pick the one whose median pitch/range (pitch tool in
voice_samples.py) and loudness (ffmpeg ebur128) are closest to its neighbour, then match gain (e.g. `-af volume=-1.3dB`).

## Pitfalls seen
- Putting directions as plain text before the transcript → the model reads them aloud (esp. Puck). Use `speech_metadata.style`.
- `system_instruction` is rejected by the TTS model.
- Takes can repeat the whole script or a passage → word count / duration check catches it.
- `ffmpeg` inside `while read` loops eats stdin → always `-nostdin`.
