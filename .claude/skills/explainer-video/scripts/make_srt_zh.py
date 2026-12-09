"""zh-TW SRT from segments_final.json: split at Chinese punctuation, <=2 lines x MAX chars, punctuation dropped like the v11 SRT."""
import json, re, subprocess, sys
src, dst, MAX = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 18
def dur(p): return float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p],capture_output=True,text=True).stdout)
def w(s): return sum(1 if ord(c) > 0x2E80 else 0.55 for c in s)  # CJK width 1, latin ~0.55
def clean(s): return s.replace("。」", "」").replace("！」", "」").strip("，。：；！？、 ").replace("，", "　").replace("；", "　").replace("：", "　")
def pieces(text):
    parts = [p for p in re.split(r"(?<=[，。：；！？」])(?!」)", text) if p.strip()]
    out = []
    for p in parts:
        p = clean(p)
        while w(p) > MAX:  # split overlong clause near its middle, never inside a latin word
            ok = [i for i in range(1, len(p)) if not (p[i-1].isascii() and p[i-1].isalnum() and p[i].isascii() and p[i].isalnum())
                  and w(p[:i]) <= (MAX * 1.15 if (p[i - 1] > '\u2e80' or p[i] > '\u2e80') else MAX) and w(p[i:]) <= MAX * 2]  # a CJK/Latin boundary may run 15 % long to keep English names whole
            cut = min(ok, key=lambda i: abs(w(p[:i]) - w(p) / 2) - (8 if p[i - 1] == '、' or (p[i - 1] == ' ' and not (p[i - 2:i - 1].isascii() and p[i:i + 1].isascii())) else 0) + (12 if p[i - 1] == ' ' and p[i - 2:i - 1].isascii() and p[i:i + 1].isascii() else 0) + (6 if '\u3400' <= p[i - 1] <= '\u9fff' and '\u3400' <= p[i] <= '\u9fff' else 0)) if ok else max(i for i in range(1, len(p)) if w(p[:i]) <= MAX)
            out.append(p[:cut].strip().rstrip("、")); p = p[cut:].strip()
        if p: out.append(p)
    return out
def ts(t):
    ms = int(round(t * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
cues, n = [], 0
for seg in json.load(open(src, encoding="utf-8")):
    lines = pieces(seg["text"]); groups = []
    i = 0
    while i < len(lines):  # pair short lines into 2-line cues
        if i + 1 < len(lines) and w(lines[i]) + w(lines[i+1]) <= MAX * 1.6 and not re.search(r"[。！？」]$", lines[i]):
            groups.append([lines[i], lines[i+1]]); i += 2
        else:
            groups.append([lines[i]]); i += 1
    end = min(seg["end"], seg["start"] + dur(seg["take"]) + 0.25)
    total = sum(w("".join(g)) for g in groups); t = seg["start"]
    for g in groups:
        t2 = t + (end - seg["start"]) * w("".join(g)) / total
        n += 1; cues.append(f"{n}\n{ts(t)} --> {ts(t2)}\n" + "\n".join(g) + "\n"); t = t2
open(dst, "w", encoding="utf-8").write("\n".join(cues)); print(n, "cues")
