"""Audio QA for a finished video (or a wav): duration, peak, largest sample step (clicks), speech-level spread.
Optionally checks every scene join when given the project: the signal should be near silence at each voice start/end and cut.

usage: python check_audio.py OUT.mp4 [PROJECT_DIR]
Rules of thumb: peak <= ~0.9; max step < ~1.0 after the 10 kHz low-pass; join |x| < 0.01; speech p10..p90 within ~8 dB.
"""
import json, os, subprocess, sys
import numpy as np

src = sys.argv[1]; sr = 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", src, "-vn", "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                                 capture_output=True).stdout, np.float32)
d = np.abs(np.diff(x)); i = int(np.argmax(d))
w = int(0.4 * sr)
lv = np.array([20 * np.log10(np.sqrt((x[k:k + w] ** 2).mean()) + 1e-9) for k in range(0, len(x) - w, w)])
sp = lv[lv > -35]
print(f"{os.path.basename(src)}: {len(x) / sr:.1f}s  peak {np.abs(x).max():.3f}  max step {d.max():.3f} @ {i / sr:.2f}s  "
      f"speech median {np.median(sp):.1f} dB (p10 {np.percentile(sp, 10):.1f}, p90 {np.percentile(sp, 90):.1f})")
if len(sys.argv) > 2:
    tl = json.load(open(os.path.join(sys.argv[2], "src", "timeline.json"))); f = 0; bad = 0
    for s in tl["scenes"]:
        dur = round((s["lead"] + s["audio"] + s["tail"]) * tl["fps"]); st = f / tl["fps"]; f += dur
        for name, T in (("start", st + s["lead"]), ("end", st + s["lead"] + s["audio"]), ("cut", f / tl["fps"])):
            k = int(T * sr)
            # look only where silence is expected: 15 ms before a voice start, 15 ms after a voice end / scene cut
            seg = x[max(0, k - 720):k] if name == "start" else x[k:k + 720]
            if len(seg) and np.abs(seg).max() > 0.02:
                bad += 1; print(f"  ! {s['id']} {name} at {T:.2f}s: |x| {np.abs(seg).max():.3f}")
    print("  joins OK" if bad == 0 else f"  {bad} join(s) to inspect")
