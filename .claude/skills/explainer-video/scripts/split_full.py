"""Split a one-call narration take into N segment wavs at its N-1 longest pauses.

usage: python split_full.py full.wav segments.json OUTDIR [--only ids]
Each piece: cut at the middle of the pause, leading/trailing silence trimmed to 60 ms, 8 ms fade-in, 25 ms fade-out
(no clicks: every cut lands in silence). Prints piece durations and the pause lengths used.
"""
import json, os, re, subprocess, sys, wave
import numpy as np

src, segf, out = sys.argv[1], sys.argv[2], sys.argv[3]
only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
segs = json.load(open(segf, encoding="utf-8"))
if only:
    segs = [s for s in segs if s["id"] in only]
n = len(segs)
w = wave.open(src); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
win = int(0.01 * sr)
rms = np.sqrt(np.convolve(x ** 2, np.ones(win) / win, mode="same"))
silent = rms < 10 ** (-40 / 20)
# runs of silence (in samples)
runs, i = [], 0
while i < len(silent):
    if silent[i]:
        j = i
        while j < len(silent) and silent[j]:
            j += 1
        runs.append((i, j)); i = j
    else:
        i += 1
speech = [k for k, v in enumerate(silent) if not v]
first, last = speech[0], speech[-1]
inner = [(a, b) for a, b in runs if a > first and b < last]
# Expected boundary times from each segment's share of the script, then a monotonic DP that picks one pause per
# boundary, trading distance from the expected time against pause length (segment pauses are the longer ones).
cand = [r for r in inner if (r[1] - r[0]) / sr >= 0.25]
if len(cand) < n - 1:
    sys.exit(f"only {len(cand)} pauses found for {n} segments")
def spoken_len(t):  # CJK char = 1, latin word = 1.5, else ~ chars (English-only scripts keep char counts)
    cjk = len(re.findall(r"[\u3400-\u9fff]", t))
    if cjk == 0:
        return len(t)
    return cjk + 1.5 * len(re.findall(r"[A-Za-z]+|\d+(?:\.\d+)?", t))
L = [spoken_len(s["say"]) for s in segs]; tot = sum(L)
exp = [first + (last - first) * sum(L[: k + 1]) / tot for k in range(n - 1)]
mid = [((a + b) / 2) / sr for a, b in cand]; plen = [(b - a) / sr for a, b in cand]
LAM = float(os.environ.get("SPLIT_LAMBDA", "6"))
INF = float("inf")
cost = [[INF] * len(cand) for _ in range(n - 1)]; back = [[-1] * len(cand) for _ in range(n - 1)]
for j in range(len(cand)):
    cost[0][j] = abs(mid[j] - exp[0] / sr) - LAM * plen[j]
for k in range(1, n - 1):
    best, bi = INF, -1
    for j in range(len(cand)):
        if j > 0 and cost[k - 1][j - 1] < best:
            best, bi = cost[k - 1][j - 1], j - 1
        if bi >= 0:
            cost[k][j] = best + abs(mid[j] - exp[k] / sr) - LAM * plen[j]; back[k][j] = bi
j = min(range(len(cand)), key=lambda j: cost[n - 2][j]); pick = []
for k in range(n - 2, -1, -1):
    pick.append(j); j = back[k][j]
pick = list(reversed(pick))
# manual nudges: --nudge "4:+1,13:-1" moves boundary k (after segment k, 1-based) to the next/previous candidate pause
if "--nudge" in sys.argv:
    for item in sys.argv[sys.argv.index("--nudge") + 1].split(","):
        k, dlt = item.split(":"); pick[int(k) - 1] += int(dlt)
cuts = [cand[j] for j in pick]
bounds = [first] + [(a + b) // 2 for a, b in cuts] + [last]
os.makedirs(out, exist_ok=True)
pad = int(0.06 * sr)
for k, s in enumerate(segs):
    a, b = bounds[k], bounds[k + 1]
    seg = x[a:b]
    loud = np.where(np.abs(seg) > 10 ** (-40 / 20))[0]
    lo, hi = max(0, loud[0] - pad), min(len(seg), loud[-1] + pad)
    seg = seg[lo:hi].copy()
    fi, fo = int(0.008 * sr), int(0.025 * sr)
    seg[:fi] *= np.linspace(0, 1, fi); seg[-fo:] *= np.linspace(1, 0, fo)
    p = os.path.join(out, s["id"] + ".wav")
    with wave.open(p, "wb") as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(seg, -1, 1) * 32767).astype(np.int16).tobytes())
    print(f"{s['id']:>4} {len(seg) / sr:6.2f}s")
pauses = sorted(((b - a) / sr for a, b in inner), reverse=True)
print("pauses used (s):", " ".join(f"{(b - a) / sr:.2f}" for a, b in cuts), "| longest unused:", f"{max([(b-a)/sr for a,b in inner if (a,b) not in cuts] or [0]):.2f}")
