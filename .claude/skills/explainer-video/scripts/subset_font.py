"""Subset a CJK font to the characters a Remotion project uses (src/*.tsx, src/*.json) -> public/fonts/NotoSansTC-subset.woff2.
usage: subset_font.py PROJECT_DIR [font.ttf]   (default font: ~/.local/share/fonts/NotoSansTC-Regular.ttf; needs fonttools + brotli)"""
import glob, os, sys
from fontTools import subset
root = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.getcwd()
chars = set()
for p in glob.glob(os.path.join(root, "src", "*.tsx")) + glob.glob(os.path.join(root, "src", "*.json")):
    chars |= set(open(p, encoding="utf-8").read())
chars |= set("0123456789０１２３４５６７８９，。：；！？「」、（）《》・…—")
src = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.local/share/fonts/NotoSansTC-Regular.ttf")
os.makedirs(os.path.join(root, "public", "fonts"), exist_ok=True)
out = os.path.join(root, "public", "fonts", "NotoSansTC-subset.woff2")
opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]
font = subset.load_font(src, opts); s = subset.Subsetter(opts); s.populate(text="".join(chars)); s.subset(font)
subset.save_font(font, out, opts)
print(f"{len(chars)} chars -> {out} ({os.path.getsize(out)//1024} KB)")
