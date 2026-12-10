"""Transcribe each split piece and score it against its segment text. usage: qa_pieces.py DIR segments.json [--zh]"""
import difflib, json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
from google import genai
from google.genai import types
d, segf = sys.argv[1], sys.argv[2]
c = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
segs = [s for s in json.load(open(segf, encoding="utf-8")) if os.path.exists(os.path.join(d, s["id"] + ".wav"))]
ZH = "--zh" in sys.argv
def norm(t):
    if ZH:
        return [c for c in re.sub(r"[^\w]", "", t.lower()) if not c.isdigit()]
    return re.sub(r"[^a-z0-9 ]", " ", t.lower().replace("-", " ")).split()
def go(s):
    data = open(os.path.join(d, s["id"] + ".wav"), "rb").read()
    for _ in range(3):
        try:
            t = (c.models.generate_content(model="gemini-3.8-flash", contents=[types.Part.from_bytes(data=data, mime_type="audio/wav"),
                 ("逐字轉寫這段音訊（繁體中文，英文詞保留英文），只輸出聽到的文字。" if ZH else "Transcribe this audio verbatim. Output only the words spoken.")]).text or "").strip(); break
        except Exception: t = "<QA failed>"
    r = difflib.SequenceMatcher(None, norm(s["text"]), norm(t)).ratio()
    return f"{s['id']:>4} {r*100:5.1f}% | {t}"
with ThreadPoolExecutor(8) as ex:
    for l in ex.map(go, segs): print(l)
