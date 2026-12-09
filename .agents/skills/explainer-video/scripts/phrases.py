"""Print phrase boundaries (pauses) of each voice piece, as scene-relative times, for placing on-screen cues.

usage: python phrases.py PROJECT_DIR [--db -30] [--min 0.1]
For each scene: voice length and the pauses as [start ]end in *scene* seconds (voice offset by the scene lead).
Use them to put each visual element on the phrase that names it.
"""
import json, os, re, subprocess, sys

proj = sys.argv[1]
db = sys.argv[sys.argv.index("--db") + 1] if "--db" in sys.argv else "-30"
mn = sys.argv[sys.argv.index("--min") + 1] if "--min" in sys.argv else "0.1"
tl = json.load(open(os.path.join(proj, "src", "timeline.json")))
for s in tl["scenes"]:
    p = os.path.join(proj, "public", "vo", s["id"] + ".wav")
    if not os.path.exists(p):
        continue
    err = subprocess.run(["ffmpeg", "-nostdin", "-hide_banner", "-i", p, "-af", f"silencedetect=n={db}dB:d={mn}", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    marks = re.findall(r"silence_(start|end): ([0-9.]+)", err)
    txt = " ".join(("[" if k == "start" else "]") + f"{float(v) + s['lead']:.2f}" for k, v in marks)
    print(f"{s['id']:>4} voice {s['audio']:5.2f}s (lead {s['lead']}): {txt}")
