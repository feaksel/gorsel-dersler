"""Tarihsel görselleri Wikimedia Commons'tan indirir, 900 px genişliğe küçültür ve WebP olarak kaydeder."""
import io
import json
import os
import ssl
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

SSL_CTX = ssl._create_unverified_context()

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanGigabite-EducationalProject/1.0 (https://t3.codes; educational use) Python-urllib"

# (slug, dosya adı, Commons dosya yolu, genişlik)
IMAGES = [
    ("maxwell", "James_Clerk_Maxwell_big.jpg", "1/1e", 720),
    ("hertz", "Heinrich_Rudolf_Hertz.jpg", "5/50", 720),
    ("marconi", "Guglielmo_Marconi.jpg", "0/0d", 720),
    ("marconi-spark", "Marconi_spark_transmitter_on_SS_Minnetonka_1902.jpg", "4/49", 900),
    ("bell", "Alexander_Graham_Bell.jpg", "1/10", 720),
    ("bell-telephone", "Bell_Centennial_telephone_receiver_%26_transmitter_1876.png", "f/f6", 760),
    ("morse-telegraph", "Morse_Telegraph_1837_cropped.jpg", "6/6c", 900),
    ("shannon", "ClaudeShannon_MFO3807.jpg", "9/99", 720),
    ("transistor", "Replica-of-first-transistor.jpg", "b/bf", 800),
    ("eniac", "Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg", "d/d3", 900),
    ("dynatac", "DynaTAC8000X.jpg", "7/74", 720),
    ("arpanet", "Arpanet_logical_map%2C_march_1977.png", "b/bf", 900),
    # Yedek adaylar (429 olursa atlanır)
    ("optical-fiber", "Optical_fiber.jpg", "6/6b", 900),
    ("sputnik", "Sputnik_1.jpg", "b/b0", 800),
    ("telstar", "Telstar_1_replica.jpg", "6/6f", 800),
]

def commons_url(hash_dir, filename):
    # Orijinal dosya URL'si (özel karakterler korunur)
    return f"https://upload.wikimedia.org/wikipedia/commons/{hash_dir}/{filename}"

def fetch(url, retries=2):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(3 * (attempt + 1))
    return None

def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    manifest = {}
    for slug, filename, hash_dir, width in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        if dest.exists() and dest.stat().st_size > 5000:
            print(f"[atla] {slug} zaten var")
            manifest[slug] = {"file": f"img/history/{slug}.webp", "width": Image.open(dest).width}
            continue
        url = commons_url(hash_dir, filename)
        print(f"[indir] {slug} <- {url}", flush=True)
        data = fetch(url)
        time.sleep(1.2)
        if not data:
            print(f"[HATA] {slug} indirilemedi")
            continue
        try:
            im = Image.open(io.BytesIO(data))
            im = im.convert("RGB")
            if im.width > width:
                h = round(im.height * width / im.width)
                im = im.resize((width, h), Image.LANCZOS)
            dest = OUT / f"{slug}.webp"
            im.save(dest, "WEBP", quality=84, method=6)
            manifest[slug] = {"file": f"img/history/{slug}.webp", "width": im.width, "height": im.height}
            print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {e}", flush=True)
    mpath = OUT / "_downloads.json"
    old = {}
    if mpath.exists():
        try:
            old = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            old = {}
    old.update(manifest)
    mpath.write_text(json.dumps(old, ensure_ascii=False, indent=2), encoding="utf-8")

if __name__ == "__main__":
    main()
