"""One-call narration: the whole script in a single Gemini TTS request (consistent voice), then split into segments.

usage: GEMINI_API_KEY=... python tts_full.py segments.json OUTDIR --style "..." [--voice Kira] [--takes 3] [--lang en|zh] [--only s1,s2] [--first 4]
  writes OUTDIR/full_t<k>.wav, OUTDIR/full_t<k>.txt (QA transcript)
Style goes in speech_metadata.style (not spoken). Segments are joined with <long pause> tags so the splitter can find them.
The API key is read from the environment only.
"""
import argparse, json, os, struct, sys, time
from concurrent.futures import ThreadPoolExecutor
from google import genai
from google.genai import types

ap = argparse.ArgumentParser()
ap.add_argument("segments"); ap.add_argument("out")
ap.add_argument("--style", required=True); ap.add_argument("--voice", default="Kira")
ap.add_argument("--takes", type=int, default=2); ap.add_argument("--first", type=int, default=1)
ap.add_argument("--only", default=""); ap.add_argument("--tag", default="full"); ap.add_argument("--lang", default="en", choices=["en", "zh"])
ap.add_argument("--model", default="gemini-3.8-flash-tts"); ap.add_argument("--qa-model", default="gemini-3.8-flash")
a = ap.parse_args()
client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
segs = json.load(open(a.segments, encoding="utf-8"))
if a.only:
    keep = a.only.split(","); segs = [s for s in segs if s["id"] in keep]
os.makedirs(a.out, exist_ok=True)
transcript = "\n<long pause>\n".join(s["say"] for s in segs)


def wav(pcm, rate=24000):
    return struct.pack("<4sI4s4sIHHIIHH4sI", b"RIFF", 36 + len(pcm), b"WAVE", b"fmt ", 16, 1, 1, rate, rate * 2, 2, 16, b"data", len(pcm)) + pcm


def tts():
    contents = [types.Content(role="user", parts=[types.Part(text="## Transcript:\n" + transcript,
                                                              speech_metadata=types.SpeechMetadata(style=a.style))])]
    cfg = types.GenerateContentConfig(temperature=1, response_modalities=["audio"], speech_config=types.SpeechConfig(
        voice_config=types.VoiceConfig(prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=a.voice))))
    buf, rate = bytearray(), 24000
    for ch in client.models.generate_content_stream(model=a.model, contents=contents, config=cfg):
        if ch.parts and ch.parts[0].inline_data and ch.parts[0].inline_data.data:
            buf.extend(ch.parts[0].inline_data.data)
            mt = ch.parts[0].inline_data.mime_type or ""
            if "rate=" in mt:
                rate = int(mt.split("rate=")[1].split(";")[0])
    return bytes(buf), rate


def qa(path):
    data = open(path, "rb").read()
    r = client.models.generate_content(model=a.qa_model, contents=[types.Part.from_bytes(data=data, mime_type="audio/wav"),
        ("逐字轉寫這段音訊（繁體中文，英文詞保留英文），只輸出聽到的文字。" if a.lang == "zh" else "Transcribe this audio verbatim. Output only the words spoken, nothing else.")])
    return (r.text or "").strip()


def job(k):
    for i in range(4):
        try:
            pcm, rate = tts()
            break
        except Exception as e:
            print(f"t{k} retry: {type(e).__name__} {str(e)[:100]}", file=sys.stderr); time.sleep(5 * (i + 1))
    p = os.path.join(a.out, f"{a.tag}_t{k}.wav")
    open(p, "wb").write(wav(pcm, rate))
    try:
        txt = qa(p)
    except Exception as e:
        txt = f"<QA failed {type(e).__name__}>"
    open(p[:-4] + ".txt", "w").write(txt)
    print(f"{a.tag} t{k}: {len(pcm) / 2 / rate:6.2f}s  words {len(txt.split())} (script {len(transcript.split()) - transcript.count('<long pause>') * 2})", flush=True)


with ThreadPoolExecutor(a.takes) as ex:
    list(ex.map(job, range(a.first, a.first + a.takes)))
