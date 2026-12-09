# Gemini TTS voices (gemini-3.8-flash-tts)

The catalog describes **character · pitch** only — it does not label gender. Never tell the user a voice "is male/female";
instead offer pitch/character groups and render audition clips (`scripts/voice_samples.py`) so they choose by ear.
Rough guide when the user asks for "male"/"female": deep/low pitch voices tend to read as lower (often perceived male),
medium-high/very-high as higher (often perceived female) — say it is a tendency and let the samples decide.

**Default: Kira** — "Cool and confident · Medium pitch". Proven in this user's videos (EN and zh-TW) with the one-call recipe.

| Category | Voice | Character | Pitch |
|---|---|---|---|
| Instructional | **Kira** | Cool and confident | Medium |
| Instructional | Ludo | Confident and clear | Low |
| Instructional | Mako | Energetic and colorful | Low |
| Commercial Voiceover | Koda | Direct and helpful | Medium-low |
| Commercial Voiceover | Nika | Warm and approachable | Medium |
| Commercial Voiceover | Tavi | Quiet and intimate | Medium-high |
| Tutor | Bodi | Quiet and intimate | Low |
| Tutor | Lumi | Warm and approachable | Low |
| Tutor | Sola | Gentle and relaxed | Very high |
| Podcast | Brio | Quiet and intimate | Medium-low |
| Podcast | Jori | Warm and approachable | Medium-low |
| Podcast | Rami | Warm and approachable | Low |
| Storyteller | Enzo | Crisp and eager | Low |
| Storyteller | Riko | Confident and clear | Deep |
| Storyteller | Sami | Cool and confident | Low |
| Digital Assistant | Gero | Clear and friendly | Low |
| Digital Assistant | Neno | Deep and velvety | Deep |
| Digital Assistant | Olin | Light and precise | Low |
| Call Center | Daro | Confident and clear | Low |
| Call Center | Fola | Clear and friendly | Medium |
| Call Center | Hali | Calm and comforting | Medium-high |
| Concierge | Arlo | Confident and clear | Deep |
| Concierge | Cleo | Warm and engaging | Medium-high |
| Concierge | Finn | Warm and approachable | Low |
| Tech Support | Enya | Direct and professional | Medium |
| Tech Support | Jett | Warm and empathetic | Deep |
| Tech Support | Knox | Warm and conversational | Low |
| Professional | Cruz | Poised and professional | Deep |
| Professional | Elio | Calm and comforting | Medium |
| Professional | Tova | Resonant and soothing | Medium-low |

The full catalog has more voices per category ("View all"); older Gemini names (Puck, Zephyr, Laomedeia, …) also still work.

## Suggested audition sets (pick 3–4, always include Kira)
- **Confident presenter (default family):** Kira, Ludo, Sami, Enya
- **Warm / friendly host:** Nika, Cleo, Fola, Knox
- **Deep / authoritative:** Riko, Arlo, Cruz, Neno
- **Calm / soft explainer:** Elio, Hali, Tova, Lumi
- **Energetic:** Mako, Enzo, Cleo

## History with this user (why Kira)
- Puck (upbeat) sounded livelier but per-segment calls made the timbre drift between scenes and joins popped → rejected.
- Kira + one-call generation + `speech_metadata.style` gave consistent voice, pace, tone and clean joins → "very good".
