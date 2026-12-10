"""Subset a CJK font to the characters a Remotion project uses (src/*.tsx, src/*.json) -> public/fonts/NotoSansTC-subset.woff2.
usage: subset_font.py PROJECT_DIR [font.ttf|.otf]   (needs fonttools + brotli)
       subset_font.py --find                       (print the font that would be used, exit 1 if none)
Font lookup when none is given: $EXPLAINER_CJK_FONT -> `fc-match "Noto Sans TC"` -> NotoSansTC*.ttf/.otf under
~/.local/share/fonts, ~/.fonts, /usr/local/share/fonts, /usr/share/fonts, /Library/Fonts, ~/Library/Fonts.
(.ttc collections are not used: pick a single-face Noto Sans TC file, e.g. the variable NotoSansTC-[wght].ttf from Google Fonts.)"""
import glob, os, subprocess, sys


def find_font():
    env = os.environ.get("EXPLAINER_CJK_FONT")
    if env:
        return env if os.path.isfile(env) else None
    try:
        f = subprocess.run(["fc-match", "-f", "%{file}", "Noto Sans TC"], capture_output=True, text=True, timeout=10).stdout.strip()
        if f and "TC" in os.path.basename(f) and f.lower().endswith((".ttf", ".otf")):
            return f
    except (OSError, subprocess.SubprocessError):
        pass
    dirs = ["~/.local/share/fonts", "~/.fonts", "/usr/local/share/fonts", "/usr/share/fonts", "/Library/Fonts", "~/Library/Fonts"]
    hits = []
    for d in dirs:
        for ext in ("ttf", "otf"):
            hits += glob.glob(os.path.join(os.path.expanduser(d), "**", f"NotoSansTC*.{ext}"), recursive=True)
    hits.sort(key=lambda p: (0 if "Regular" in p or "wght" in p else 1, len(p)))
    return hits[0] if hits else None


if len(sys.argv) > 1 and sys.argv[1] == "--find":
    f = find_font()
    print(f or "")
    sys.exit(0 if f else 1)

from fontTools import subset

root = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.getcwd()
src = sys.argv[2] if len(sys.argv) > 2 else find_font()
if not src:
    sys.exit("subset_font.py: no Noto Sans TC .ttf/.otf found — pass one as the 2nd argument or set EXPLAINER_CJK_FONT")
chars = set()
for p in glob.glob(os.path.join(root, "src", "*.tsx")) + glob.glob(os.path.join(root, "src", "*.json")):
    chars |= set(open(p, encoding="utf-8").read())
chars |= set("0123456789０１２３４５６７８９，。：；！？「」、（）《》・…—")
os.makedirs(os.path.join(root, "public", "fonts"), exist_ok=True)
out = os.path.join(root, "public", "fonts", "NotoSansTC-subset.woff2")
opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]
font = subset.load_font(src, opts); s = subset.Subsetter(opts); s.populate(text="".join(chars)); s.subset(font)
subset.save_font(font, out, opts)
print(f"{len(chars)} chars from {src} -> {out} ({os.path.getsize(out)//1024} KB)")
