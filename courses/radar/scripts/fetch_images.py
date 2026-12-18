"""Tarihçe için Wikimedia Commons/Wikipedia görsellerini indirir ve WebP'ye çevirir.

Kullanım: py -3.12 scripts/fetch_images.py
"""
import json
import ssl
import urllib.parse
import urllib.request

SSL_CTX = ssl._create_unverified_context()
from pathlib import Path
from io import BytesIO
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanRadara-Educational/1.0 (educational project; contact: local)"

PAGES = [
    ("hertz", "en", "Heinrich Hertz"),
    ("hulsmeyer", "en", "Christian Hülsmeyer"),
    ("chain-home", "en", "Chain Home"),
    ("magnetron", "en", "Cavity magnetron"),
]


def get_json(url: str):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30, context=SSL_CTX) as r:
        return json.loads(r.read().decode("utf-8"))


def main():
    for slug, lang, title in PAGES:
        api = (
            f"https://{lang}.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages"
            f"&piprop=thumbnail%7Cname&pithumbsize=1000&redirects=1&titles={urllib.parse.quote(title)}"
        )
        data = get_json(api)
        page = next(iter(data["query"]["pages"].values()))
        thumb = page.get("thumbnail", {}).get("source")
        if not thumb:
            print(f"[atla] {slug}: sayfa görseli bulunamadı")
            continue
        print(f"[indir] {slug}: {page.get('pageimage')} -> {thumb}")
        req = urllib.request.Request(thumb, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
            raw = r.read()
        im = Image.open(BytesIO(raw)).convert("RGB")
        # 1000 px genişliğe sınırla
        if im.width > 1000:
            im = im.resize((1000, int(im.height * 1000 / im.width)), Image.LANCZOS)
        out = OUT / f"{slug}.webp"
        im.save(out, "WEBP", quality=82, method=6)
        print(f"  -> {out.name} ({out.stat().st_size // 1024} KB, {im.width}x{im.height})")


if __name__ == "__main__":
    main()
