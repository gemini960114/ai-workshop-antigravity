"""Find short high-frequency bursts (clicks/glitches) in wavs: 5-9 kHz band envelope spikes. usage: hf_bursts.py files..."""
import subprocess, sys, numpy as np, os
for p in sys.argv[1:]:
    x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",p,"-af","highpass=f=5000,lowpass=f=9000","-ac","1","-ar","24000","-f","f32le","-"],capture_output=True).stdout, np.float32)
    w = 120; env = np.sqrt(np.convolve(x**2, np.ones(w)/w, mode="same"))  # 5 ms
    hits = np.where(env > 0.35)[0]
    if len(hits):
        groups = np.split(hits, np.where(np.diff(hits) > 240)[0] + 1)
        print(f"{p}: " + ", ".join(f"{g[0]/24000:.2f}s(peak {env[g].max():.2f})" for g in groups))
