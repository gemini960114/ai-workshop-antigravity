# Visual styles, transitions, narration style

Set `CONFIG.theme` / `CONFIG.transition` in `src/config.ts`. All components read the theme palette `C`.

## Themes
| Theme | Look | Good for | Signature elements |
|---|---|---|---|
| `broadcast` (default) | dark teal "lab broadcast", dot grid, soft glow | demos, screen recordings, results, long videos (3–5 min) | chapter bar, stat callouts, clip frames, chat bubbles |
| `blueprint` | deep navy blueprint grid, cyan lines | security, architecture, systems, infrastructure | zone boxes, flow arrows, rubber stamps (`Stamp`), draw-on highlight boxes |
| `kraft` | cardboard + torn kraft paper, tape, sticky notes | friendly brochure explainers, short promos (60–90 s), social clips | `Sticky`, red handwriting `Hand`, photo cards, typewriter mono |
| `light` | clean off-white, teal accents | formal/corporate, print-like, bright rooms/projectors | cards, ticks, numbered points |

Pick by content first (what is shown) and by audience second. Show the user the table and recommend one.

## Transitions
| Name | Feel | Notes |
|---|---|---|
| `fade` (default) | soft 8-frame fade out → fade in | the user's favourite (epilepsy v13, SAFES v4) — calm, never distracting |
| `fadeScale` | fade + tiny 1.2 % settle-in | a touch more polish; fine everywhere |
| `slide` | fade + 60 px horizontal drift | storytelling / step-by-step sequences |
| `cut` | next scene appears, old fades in 7 frames | brisk, short promos |
| `scanline` | teal line sweeps down revealing the scene | techy, but the user disliked it on SAFES — offer only on request |

## Narration style (goes in `speech_metadata.style`; never spoken)
Default (user-approved, epilepsy v13 / Nano4 v7 / SAFES v3):
```
Style: Cool and confident host presenting an NCHC demo to an international audience. Clear international English, medium pitch,
steady medium pace, warm and engaging but understated, a natural pause between sentences. Quoted requests sound like a researcher
casually giving an instruction. Pronunciation: <only the terms in THIS script>
```
zh-TW default:
```
Style: 冷靜、自信、親切的台灣科技節目主持人，向觀眾介紹國網中心的示範。台灣華語，自然口語，中音，節奏穩定清楚，句子之間自然停頓。
英文詞照英文念：<term> 念 <how>；…（只列本稿出現的詞）
```
Swap the audience/topic phrase for the user's context; keep the rest. Adjectives that worked: cool, confident, warm, engaging,
understated, steady. Avoid "energetic/excited/hype" unless asked — they push pitch up and pace unevenly.

## Layout conventions (1920×1080)
- Margins x 110…1810. Header (chapter tag + title) at top-left y 64. Content y 200…880. Burned-in caption bottom-left.
- Subtitles (.srt) are rendered by the player at the bottom — keep burned-in text short and away from the bottom centre.
- One idea per scene; each visual element appears on the phrase that names it.
- Source clips: left column `{x:110, y:200, w:1290, h:660}`, stat column at x 1440 w 380.
