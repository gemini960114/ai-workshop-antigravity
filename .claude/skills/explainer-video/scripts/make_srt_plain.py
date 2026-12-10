"""Plain SRT from segments_final.json (stand-in for narrated-video's make_srt.py --style plain --max N).

Each segment is split at clause punctuation into cues of at most 2 lines x MAX chars;
cue times are spread over the spoken audio (start .. start + take duration) by character share.
"""
import json, re, subprocess, sys

src, dst, MAX = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 42


def dur(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                         capture_output=True, text=True, check=True).stdout
    return float(out)


def wrap(text):
    """Balanced wrap into <=2 lines of <=MAX chars, or None."""
    if len(text) <= MAX:
        return [text]
    words = text.split()
    best = None
    for i in range(1, len(words)):
        a, b = " ".join(words[:i]), " ".join(words[i:])
        if len(a) <= MAX and len(b) <= MAX:
            score = abs(len(a) - len(b)) - (20 if a[-1] in ",.:;" else 0)
            if best is None or score < best[0]:
                best = (score, [a, b])
    return best[1] if best else None


def chunks(text):
    # split after , . : ; ? ! (keeping punctuation), but not inside numbers like 2.0 or nf-core/rnaseq
    clauses = [c.strip() for c in re.split(r"(?<=[,.:;?!”\"])\s+", text) if c.strip()]
    cues, cur = [], ""
    for c in clauses:
        cand = (cur + " " + c).strip()
        if wrap(cand) and not re.search(r"[.?!]$", cur):  # never run a cue across a sentence end
            cur = cand
            continue
        if cur:
            cues.append(cur)
        cur = c
        while not wrap(cur):  # a single clause too long: cut at the last word that fits
            words, head = cur.split(), ""
            for w in words:
                if wrap((head + " " + w).strip()):
                    head = (head + " " + w).strip()
                else:
                    break
            cues.append(head)
            cur = cur[len(head):].strip()
    if cur:
        cues.append(cur)
    return cues


def ts(t):
    ms = int(round(t * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


out, n = [], 0
for seg in json.load(open(src, encoding="utf-8")):
    speech_end = min(seg["end"], seg["start"] + dur(seg["take"]) + 0.25)
    parts = chunks(seg["text"])
    total = sum(len(p) for p in parts)
    t = seg["start"]
    for p in parts:
        t2 = t + (speech_end - seg["start"]) * len(p) / total
        n += 1
        out.append(f"{n}\n{ts(t)} --> {ts(t2)}\n" + "\n".join(wrap(p)) + "\n")
        t = t2
open(dst, "w", encoding="utf-8").write("\n".join(out))
print(n, "cues")
