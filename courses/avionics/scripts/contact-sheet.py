from pathlib import Path
from PIL import Image, ImageDraw
root = Path(__file__).resolve().parent.parent
qa = root / 'docs' / 'qa'
out = qa / '_sheets'
out.mkdir(exist_ok=True)
counts = [3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
for c, n in enumerate(counts):
    files = [qa / f'c{c:02d}s{s}.png' for s in range(1, n + 1)]
    files = [f for f in files if f.exists()]
    if not files:
        continue
    cols = 2
    rows = (len(files) + 1) // 2
    tw, th = 800, 450
    sheet = Image.new('RGB', (cols * tw, rows * th), '#0a0f18')
    for i, f in enumerate(files):
        im = Image.open(f).convert('RGB').resize((tw, th), Image.LANCZOS)
        sheet.paste(im, ((i % cols) * tw, (i // cols) * th))
    sheet.save(out / f'ch{c:02d}.jpg', quality=88)
    print('sheet', c, len(files))
