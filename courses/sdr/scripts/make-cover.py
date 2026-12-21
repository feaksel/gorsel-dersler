"""docs/qa/cover.png (1600×900) → hub/cover.webp (1200×675, ≤120 KB).
Kullanım: py -3.12 scripts/make-cover.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "qa" / "cover.png"
DST = ROOT / "hub" / "cover.webp"
DST.parent.mkdir(parents=True, exist_ok=True)

im = Image.open(SRC).convert("RGB")
# 16:9 oranını koruyarak 1200×675'e ölçekle (gerekirse merkezden kırp)
tw, th = 1200, 675
scale = max(tw / im.width, th / im.height)
nw, nh = round(im.width * scale), round(im.height * scale)
im = im.resize((nw, nh), Image.LANCZOS)
left = (nw - tw) // 2
top = (nh - th) // 2
im = im.crop((left, top, left + tw, top + th))
for q in (86, 84, 82, 80, 78):
    im.save(DST, "WEBP", quality=q, method=6)
    if DST.stat().st_size <= 120 * 1024:
        break
print(f"[cover] {DST.relative_to(ROOT)} {im.width}x{im.height} {DST.stat().st_size/1024:.1f} KB (q={q})")
