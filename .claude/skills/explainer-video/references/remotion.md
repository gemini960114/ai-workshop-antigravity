# Remotion production notes

## Project
- Copy `<SKILL_DIR>/assets/template/` to `PROJECT` (location rules in SKILL.md "Paths"), `npm i`, then edit `src/config.ts`, `src/timeline.json`,
  `src/Scenes.tsx`, `src/Video.tsx` (COMPONENTS map). Intermediates (takes, bundle, stills, raw renders) go to `$EXPLAINER_WORK/<name>/`, not the repo.
- Run the CLI through node: `node node_modules/@remotion/cli/remotion-cli.js …` (`node_modules/.bin/*` may lack the exec bit).
  Typecheck: `node node_modules/typescript/bin/tsc --noEmit`.
- Animate only with `useCurrentFrame()/interpolate()/spring()` (via the template hooks) — no CSS animations.

## Timeline and the time warp
`timeline.json` scene = `{id, name, chapter, lead, audio, tail, cueAudio?}`; scene length = lead + audio + tail.
Defaults: lead 0.8 s for the first scene, 0.5 s otherwise; tail 0.7 s; last scene tail 4.0 s (sign-off + 0.8 s fade to black).
Author cues against the current take; when a new take is installed, set `cueAudio` = the old `audio` (first time only) and
update `audio`. `useSceneFrame()` stretches the scene clock by audio/cueAudio so all cues follow. Re-check with stills.
Transitions and end-of-scene fades use the real `useCurrentFrame()`.

## Cue placement
`run.sh phrases.py PROJECT` prints each scene's pauses in scene time. Put every element on the phrase that names it
(a card appears when its subject is said, a highlight when the number is said). Mid-scene stills confirm it.

## Performance
- Backdrop with SVG filters / drop-shadows must NOT render live every frame: `remotion still Backdrop public/img/backdrop.png`
  once; the video uses `<Img>`.
- Test render 60 frames first to estimate time: `render … --frames=0-59`. ~5–10 min for 90 s at concurrency 32 on a big host.
- Kill stray `chrome-headless-shell` / `remotion-cli` / `ffmpeg` processes if a render is stopped.

## Source video clips (glibc < 2.35 hosts)
Remotion's frame extractor needs glibc ≥ 2.35; `<OffthreadVideo>` fails and `@remotion/media <Video>` fails intermittently under
load. Always use JPEG sequences (works on every host): `run.sh extract_clip.py SRC.mp4 PROJECT name FROM TO --crop W:H:X:Y` (ffmpeg crop is W:H:X:Y)
and `<ClipFrame src="name" … playAt rate>`. Cut ~1 s inside the source's slide transitions; check first/last frames for ghosting.
To translate on-screen UI text in a clip, use `ClipFrame overlay/native` patches positioned in the crop's pixel space
(measure positions on a gridded frame: `ffmpeg -i 0020.jpg -vf drawgrid=w=50:h=50:t=1:c=red@0.35 grid.jpg`).
Chat/terminal transcripts in another language are better rebuilt as an English panel (label it "English translation").

## Fonts
Inter / IBM Plex Mono / Caveat via `@remotion/google-fonts`. CJK: set `CONFIG.cjk = true` and run
`run.sh subset_font.py PROJECT` (subset of a local Noto Sans TC .ttf/.otf, found via `$EXPLAINER_CJK_FONT` / fc-match / common
font dirs — `subset_font.py --find` shows which; Google's TC web font has 100+ chunks per weight).
Emoji/symbols like ⏱ ⏸ ⏩ are not in these fonts — they render as boxes; use words.

## QA before the full render
1. Bundle once: `remotion-cli bundle --out-dir $EXPLAINER_WORK/<name>/bundle`.
2. One still per scene, ~14 frames before its end, `--scale=0.5`; tile them with ffmpeg `hstack/vstack` and look:
   text cut off / overflowing, overlaps, labels covering clip titles, empty areas, wrong highlight positions.
3. A few mid-scene stills at phrase times to confirm sync.

## Output
`render <bundle> <Comp> $EXPLAINER_WORK/<name>/raw.mp4 --codec=h264 --crf=18 --concurrency=24..32`, then
`run.sh finalize.sh PROJECT raw.mp4 OUT_vN.mp4` (rebuilt narration track + 10 kHz low-pass + loudnorm −16 LUFS; never overwrites)
and `run.sh check_audio.py OUT.mp4 PROJECT` (peak, clicks, joins). New version number every time; keep old files.
