"""Cut a region of a source video into a 15 fps JPEG sequence for the Remotion <ClipFrame> (works on hosts whose glibc is too
old for Remotion's video frame extractor, and never decodes video inside the render).

usage: python extract_clip.py SOURCE.mp4 PROJECT_DIR NAME FROM_S TO_S [--crop W:H:X:Y] [--fps 15]
writes PROJECT_DIR/public/seq/NAME/0001.jpg … and updates PROJECT_DIR/src/clips.json {"fps": 15, "frames": {NAME: count}}.
Tip: stay ~1 s inside slide transitions of the source, or the next slide ghosts into the last frames (check first/last frame).
"""
import argparse, json, os, subprocess

ap = argparse.ArgumentParser()
ap.add_argument("source"); ap.add_argument("project"); ap.add_argument("name")
ap.add_argument("start", type=float); ap.add_argument("end", type=float)
ap.add_argument("--crop", default=""); ap.add_argument("--fps", type=int, default=15)
a = ap.parse_args()
d = os.path.join(a.project, "public", "seq", a.name)
os.makedirs(d, exist_ok=True)
for f in os.listdir(d):
    if f.endswith(".jpg"):
        os.remove(os.path.join(d, f))
vf = (f"crop={a.crop}," if a.crop else "") + f"fps={a.fps}"
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", str(a.start), "-t", str(a.end - a.start), "-i", a.source,
                "-vf", vf, "-q:v", "4", os.path.join(d, "%04d.jpg")], check=True)
n = len([f for f in os.listdir(d) if f.endswith(".jpg")])
mp = os.path.join(a.project, "src", "clips.json")
m = json.load(open(mp)) if os.path.exists(mp) else {"fps": a.fps, "frames": {}}
m["fps"] = a.fps; m["frames"][a.name] = n
json.dump(m, open(mp, "w"), indent=1)
print(f"{a.name}: {n} frames ({n / a.fps:.1f}s) -> {d}")
