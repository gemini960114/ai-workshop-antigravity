"""Render short audition clips so the user can pick a voice by ear (the catalog lists pitch and character, not gender).

usage: GEMINI_API_KEY=... python voice_samples.py OUTDIR --voices Kira,Nika,Ludo,Cleo [--lang en|zh] [--text "..."] [--style "..."]
writes OUTDIR/<Voice>.wav and prints duration + median pitch for each.
"""
import argparse, os, struct, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from google import genai
from google.genai import types

DEFAULT_TEXT = {
    "en": "Hi everyone, and welcome. In the next two minutes, I'll show you how one simple request turns into verified results on a supercomputer.",
    "zh": "大家好，歡迎收看。接下來兩分鐘，我會帶大家看，一句簡單的需求，怎麼在超級電腦上變成可以驗證的成果。",
}
DEFAULT_STYLE = ("Style: Cool and confident host presenting a demo to an international audience. Clear, medium pace, "
                 "warm and engaging but understated, a natural pause between sentences.")

ap = argparse.ArgumentParser()
ap.add_argument("out"); ap.add_argument("--voices", required=True)
ap.add_argument("--lang", default="en", choices=["en", "zh"]); ap.add_argument("--text"); ap.add_argument("--style", default=DEFAULT_STYLE)
ap.add_argument("--model", default="gemini-3.8-flash-tts")
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)
client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
text = a.text or DEFAULT_TEXT[a.lang]


def median_f0(pcm, sr=24000):
    x = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
    n, h, out = int(0.04 * sr), int(0.01 * sr), []
    for i in range(0, len(x) - n, h):
        f = x[i:i + n] * np.hanning(n)
        if np.sqrt((f ** 2).mean()) < 0.02:
            continue
        ac = np.correlate(f, f, "full")[n - 1:]; ac /= ac[0] + 1e-9
        lo, hi = int(sr / 400), int(sr / 70); k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] > 0.45:
            out.append(sr / k)
    return float(np.median(out)) if out else 0.0


def go(v):
    contents = [types.Content(role="user", parts=[types.Part(text="## Transcript:\n" + text, speech_metadata=types.SpeechMetadata(style=a.style))])]
    cfg = types.GenerateContentConfig(response_modalities=["audio"], speech_config=types.SpeechConfig(
        voice_config=types.VoiceConfig(prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=v))))
    try:
        buf = bytearray()
        for ch in client.models.generate_content_stream(model=a.model, contents=contents, config=cfg):
            if ch.parts and ch.parts[0].inline_data and ch.parts[0].inline_data.data:
                buf.extend(ch.parts[0].inline_data.data)
        pcm = bytes(buf)
        hdr = struct.pack("<4sI4s4sIHHIIHH4sI", b"RIFF", 36 + len(pcm), b"WAVE", b"fmt ", 16, 1, 1, 24000, 48000, 2, 16, b"data", len(pcm))
        open(os.path.join(a.out, f"{v}.wav"), "wb").write(hdr + pcm)
        return f"{v:8s} {len(pcm) / 48000:5.1f}s  median pitch {median_f0(pcm):4.0f} Hz"
    except Exception as e:
        return f"{v:8s} FAILED {type(e).__name__}: {str(e)[:80]}"


with ThreadPoolExecutor(6) as ex:
    for line in ex.map(go, [v.strip() for v in a.voices.split(",") if v.strip()]):
        print(line, flush=True)
