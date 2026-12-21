"""docs/qa içindeki sahne, lab ve arayüz karelerinden kontak sayfaları üretir."""
import json
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
QA = ROOT / "docs" / "qa"


def load_font(size):
    for name in ("segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except Exception:  # noqa: BLE001
            continue
    return ImageFont.load_default()


def sheet(files, out, cols=2, cell=(800, 450), title=None, labels=None):
    rows = (len(files) + cols - 1) // cols
    pad, top = 14, 42 if title else 14
    W = cols * cell[0] + (cols + 1) * pad
    H = top + rows * (cell[1] + 26) + (rows + 1) * pad
    canvas = Image.new("RGB", (W, H), (8, 11, 19))
    draw = ImageDraw.Draw(canvas)
    f_title = load_font(22)
    f_label = load_font(14)
    if title:
        draw.text((pad, 10), title, fill=(240, 245, 252), font=f_title)
    for i, fp in enumerate(files):
        r, c = divmod(i, cols)
        x = pad + c * (cell[0] + pad)
        y = pad + top + r * (cell[1] + 26 + pad)
        try:
            im = Image.open(fp).convert("RGB")
            im.thumbnail(cell, Image.LANCZOS)
            canvas.paste(im, (x + (cell[0] - im.width) // 2, y + (cell[1] - im.height) // 2))
        except Exception as e:  # noqa: BLE001
            draw.text((x + 10, y + 10), f"HATA: {e}", fill=(255, 120, 130), font=f_label)
        label = labels[i] if labels else fp.stem
        draw.text((x + 4, y + cell[1] + 5), label, fill=(205, 220, 242), font=f_label)
    canvas.save(out, "JPEG", quality=86)
    print(f"✓ {out.name} ({len(files)} kare)")


def main():
    only = set(sys.argv[1:])
    chapters = json.loads((ROOT / "script" / "narration.json").read_text(encoding="utf-8"))
    by_ch = {}
    for item in chapters:
        ch = item["chapter"]
        by_ch.setdefault(ch, []).append(item["id"])
    for ch, ids in sorted(by_ch.items()):
        if only and f"ch{ch:02d}" not in only:
            continue
        files = []
        labels = []
        for sid in ids:
            fp = QA / f"{sid}.png"
            if fp.exists():
                files.append(fp)
                labels.append(sid)
        if files:
            sheet(files, QA / f"_sheet-ch{ch:02d}.jpg", cols=2, title=f"Bölüm {ch:02d} — {len(files)} sahne (%62 anı)")
    if not only or "labs" in only:
        labs = [QA / f"lab-{i}.png" for i in ("gpio", "nvic", "timer", "proto", "rtos", "ringcrc")]
        labs = [p for p in labs if p.exists()]
        if labs:
            sheet(labs, QA / "_sheet-labs.jpg", cols=2, title="6 Laboratuvar")
    if not only or "ui" in only:
        ui = [QA / f for f in ("cover.png", "ui-cinema.png", "ui-sidebar.png", "ui-ency-deep.png", "ui-ency-quiz.png", "ui-ency-glossary.png", "ui-ency-timeline.png", "ui-ency-foy.png")]
        ui = [p for p in ui if p.exists()]
        if ui:
            sheet(ui, QA / "_sheet-ui.jpg", cols=2, title="Kapak & Arayüz (1600×900)")
        mob = [QA / f for f in ("mobile-cover.png", "mobile-cinema.png", "mobile-sidebar.png", "mobile-lab.png", "tablet-cover.png", "tablet-cinema.png")]
        mob = [p for p in mob if p.exists()]
        if mob:
            sheet(mob, QA / "_sheet-mobile.jpg", cols=3, cell=(420, 560), title="Mobil (390×844) & Tablet (768×1024)")


if __name__ == "__main__":
    main()
