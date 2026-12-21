"""docs/qa içindeki sahne karelerinden kontak sayfaları üretir.
Kullanım: py -3.12 scripts/contact.py
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
QA = ROOT / "docs" / "qa"

def build(name, files, cols=2, cw=800, ch=450):
    files = [f for f in files if (QA / f).exists()]
    if not files:
        return
    rows = (len(files) + cols - 1) // cols
    pad, head = 8, 26
    sheet = Image.new("RGB", (cols * cw + (cols + 1) * pad, rows * (ch + head + pad) + pad), (10, 14, 24))
    d = ImageDraw.Draw(sheet)
    for i, f in enumerate(files):
        im = Image.open(QA / f).convert("RGB")
        im.thumbnail((cw, ch), Image.LANCZOS)
        x = pad + (i % cols) * (cw + pad)
        y = pad + (i // cols) * (ch + head + pad)
        sheet.paste(im, (x, y))
        d.text((x + 4, y + ch + 5), f.replace(".png", ""), fill=(190, 214, 240))
    out = QA / name
    sheet.save(out, quality=82)
    print("✓", out.name, len(files), "kare")

groups = {
    "sheet-01-ch00-ch02.jpg": ["ch00-s1.png", "ch00-s2.png", "ch00-s3.png", "ch01-s1.png", "ch01-s2.png", "ch01-s3.png", "ch01-s4.png", "ch02-s1.png", "ch02-s2.png", "ch02-s3.png", "ch02-s4.png", "ch02-s5.png"],
    "sheet-02-ch03-ch04.jpg": ["ch03-s1.png", "ch03-s2.png", "ch03-s3.png", "ch03-s4.png", "ch03-s5.png", "ch04-s1.png", "ch04-s2.png", "ch04-s3.png", "ch04-s4.png"],
    "sheet-03-ch05-ch06.jpg": ["ch05-s1.png", "ch05-s2.png", "ch05-s3.png", "ch05-s4.png", "ch06-s1.png", "ch06-s2.png", "ch06-s3.png", "ch06-s4.png", "ch06-s5.png"],
    "sheet-04-ch07-ch08.jpg": ["ch07-s1.png", "ch07-s2.png", "ch07-s3.png", "ch07-s4.png", "ch08-s1.png", "ch08-s2.png", "ch08-s3.png", "ch08-s4.png"],
    "sheet-05-ch09-ch10.jpg": ["ch09-s1.png", "ch09-s2.png", "ch09-s3.png", "ch09-s4.png", "ch09-s5.png", "ch10-s1.png", "ch10-s2.png", "ch10-s3.png", "ch10-s4.png", "ch10-s5.png"],
    "sheet-06-ch11-ch12.jpg": ["ch11-s1.png", "ch11-s2.png", "ch11-s3.png", "ch11-s4.png", "ch11-s5.png", "ch12-s1.png", "ch12-s2.png", "ch12-s3.png", "ch12-s4.png"],
    "sheet-07-ui-labs.jpg": ["cover.png", "ui-cinema.png", "ui-sidebar.png", "ui-ency-deep.png", "ui-ency-fieldguide.png", "ui-ency-quiz.png", "ui-ency-glossary.png", "ui-ency-timeline.png", "lab-iq.png", "lab-ddc.png", "lab-demod.png", "lab-constellation.png", "lab-adsb.png", "lab-spectrum.png"],
}
for name, files in groups.items():
    build(name, files)
