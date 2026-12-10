"""Mix the narration track from timeline.json + public/vo/*.wav (each piece at scene start + lead). usage: build_vo_track.py PROJECT out.wav"""
import json, sys, wave, numpy as np, os
proj, out = sys.argv[1], sys.argv[2]
t = json.load(open(os.path.join(proj, "src", "timeline.json"))); fps = t["fps"]; sr = 48000
total = sum(round((s["lead"] + s["audio"] + s["tail"]) * fps) for s in t["scenes"]) / fps
mix = np.zeros(int(total * sr) + sr, np.float32); f = 0
import subprocess
for s in t["scenes"]:
    start = f / fps + round(s["lead"] * fps) / fps; f += round((s["lead"] + s["audio"] + s["tail"]) * fps)
    x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",os.path.join(proj,"public","vo",s["id"]+".wav"),"-f","f32le","-ac","1","-ar",str(sr),"-"],capture_output=True).stdout, np.float32)
    i = int(round(start * sr)); mix[i:i + len(x)] += x
mix = mix[: int(total * sr)]
with wave.open(out, "wb") as o:
    o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print(f"{out}: {total:.2f}s")
