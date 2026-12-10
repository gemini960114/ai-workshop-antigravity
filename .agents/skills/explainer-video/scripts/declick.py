"""Repair a short HF burst: crossfade [t0,t1] of a wav into a 4 kHz low-passed copy. usage: declick.py in.wav out.wav t0 t1"""
import subprocess, sys, wave, numpy as np
src, dst, t0, t1 = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
w = wave.open(src); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
lp = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",src,"-af","lowpass=f=4000:poles=2,lowpass=f=4000:poles=2","-f","f32le","-ac","1","-ar",str(sr),"-"],capture_output=True).stdout, np.float32)[: len(x)]
m = np.zeros_like(x); a, b, r = int(t0 * sr), int(t1 * sr), int(0.008 * sr)
m[a:b] = 1; m[a - r:a] = np.linspace(0, 1, r); m[b:b + r] = np.linspace(1, 0, r)
y = x * (1 - m) + lp * m
with wave.open(dst, "wb") as o:
    o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
