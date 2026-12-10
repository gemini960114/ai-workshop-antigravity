# Subtitles and YouTube metadata

## SRT
1. `run.sh build_segments_final.py PROJECT segments.json $EXPLAINER_WORK/<name>/segments_final.json`
2. English: `make_srt_plain.py segments_final.json OUT.en.srt 42` — ≤ 2 lines × 42 chars, breaks at punctuation, never across a
   sentence end; timing spread over each voice piece by character share.
3. Chinese voice: `make_srt_zh.py segments_final.json OUT.zh-TW.srt 20` — ≤ 2 lines × 20 CJK chars, punctuation dropped, quotes 「」 kept whole.
4. Subtitles in the *other* language (e.g. zh-TW subtitles for English voice): translate cue by cue yourself, keep numbering and
   timecodes identical (diff the `-->` lines to prove it) — only the text lines change, so no script is needed.
   Keep product names in English (nf-core, FreeSurfer, Slurm, Nano4…); use the org's established Chinese terms.
Naming: `<Video>_vN.en.srt`, `<Video>_vN.zh-TW.srt` next to the mp4.

## YouTube title + description (when asked)
- Title ≤ 70 chars (limit 100; ~70 visible in search). Lead with the payoff (number, outcome), end with `| ORG`.
- Description: first 150 chars = the hook (shown before "Show more"); then "What you'll see" bullets; caveats (e.g. "not a
  diagnosis"); Chapters; links/contact; 3 hashtags.
- Chapters: first at 0:00, ≥ 3 chapters, each ≥ 10 s — compute from timeline.json (merge short scenes); recompute if the
  uploaded version's timing differs.
- Only facts from the source material; flag any contact detail or date that came from a screenshot so the user confirms it.
