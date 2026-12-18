"""docs/qa/cover.png (kapak ekran görüntüsü) → hub/cover.webp (1200×675, ≤ 120 KB)."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "qa" / "cover.png"
OUT = ROOT / "hub" / "cover.webp"
OUT.parent.mkdir(parents=True, exist_ok=True)


def main():
    im = Image.open(SRC).convert("RGB")
    # 16:9 oranını koruyarak merkezden kırp
    w, h = im.size
    target_ratio = 16 / 9
    if w / h > target_ratio:
        nw = round(h * target_ratio)
        x0 = (w - nw) // 2
        im = im.crop((x0, 0, x0 + nw, h))
    else:
        nh = round(w / target_ratio)
        y0 = (h - nh) // 2
        im = im.crop((0, y0, w, y0 + nh))
    im = im.resize((1200, 675), Image.LANCZOS)
    q = 84
    while q >= 60:
        im.save(OUT, "WEBP", quality=q, method=6)
        if OUT.stat().st_size <= 120 * 1024:
            break
        q -= 3
    print(f"[ok] {OUT.relative_to(ROOT)} {im.size[0]}x{im.size[1]} {OUT.stat().st_size // 1024} KB (q={q})")


if __name__ == "__main__":
    main()
