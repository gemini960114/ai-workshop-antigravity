"""Absolute subtitle timing from a Remotion timeline + the narration segments (input for make_srt_plain.py / make_srt_zh.py).

usage: python build_segments_final.py PROJECT_DIR segments.json OUT.json
Each scene: voice starts at scene start + lead; the entry ends at the scene end; `take` points at public/vo/<id>.wav.
Scenes in the timeline without a matching segment (e.g. a silent title card) are skipped.
"""
import json, os, sys

proj, segf, out = sys.argv[1], sys.argv[2], sys.argv[3]
tl = json.load(open(os.path.join(proj, "src", "timeline.json"), encoding="utf-8"))
segs = {s["id"]: s for s in json.load(open(segf, encoding="utf-8"))}
fps, f, res = tl["fps"], 0, []
for s in tl["scenes"]:
    dur = round((s["lead"] + s["audio"] + s["tail"]) * fps)
    if s["id"] in segs:
        res.append(dict(id=s["id"], start=round((f + round(s["lead"] * fps)) / fps, 3), end=round((f + dur) / fps, 3),
                        text=segs[s["id"]]["text"], take=os.path.abspath(os.path.join(proj, "public", "vo", s["id"] + ".wav"))))
    f += dur
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(res)} segments, total {f / fps:.2f}s")
