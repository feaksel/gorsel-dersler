"""Tarihsel ve teknik fotoğrafları Wikimedia Commons'tan indirir, WebP'ye küçültür.

- Kaynak: Commons API (imageinfo + extmetadata); yalnızca PD / CC0 / CC BY / CC BY-SA lisansları.
- Çıktı: public/img/history/<slug>.webp (en uzun kenar ≤ 1400 px, ≤ 180 KB) + _downloads.json
- Kullanım: py -3.12 scripts/fetch_images.py [slug ...]
"""
import io
import json
import re
import ssl
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

SSL_CTX = ssl._create_unverified_context()
OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanNavigasyona-EducationalProject/1.0 (https://t3.codes; educational use) Python-urllib"
API = "https://commons.wikimedia.org/w/api.php"

ALLOWED = re.compile(r"^(Public domain|PD|CC0|CC BY(?:-SA)?\s*\d(?:\.\d)?(?:\s+[A-Z]{2})?|CC BY(?:-SA)?)$", re.I)

# (slug, Commons dosya başlığı, hedef en uzun kenar)
IMAGES = [
    ("compass", "File:Chinese compass.jpg", 620),
    ("south-chariot", "File:South-pointing Chariot Model (9883195115).jpg", 1100),
    ("harrison-h4", "File:Harrison H4 chronometer.jpg", 1100),
    ("gyrocompass", "File:Algonquin gyro compass2.jpg", 1200),
    ("v2", "File:V-2 Rocket On Meillerwagen.jpg", 1200),
    ("sputnik", "File:Sputnik 1.jpg", 1000),
    ("kalman", "File:Rudolf Kalman.jpg", 640),
    ("apollo-agc", "File:Apollo Guidance Computer (AGC).jpg", 1200),
    ("apollo-imu", "File:Inertial Measurement Unit, Apollo Guidance and Navigation System, fabricated for vibration testing, 1961-1966, view 1 - MIT Museum - Cambridge, MA - DSC09135.jpg", 1200),
    ("navstar", "File:Navstar-2F.jpg", 1200),
    ("gps-receiver", "File:Magellan Triton 2000 handheld GPS receiver 02.jpg", 1100),
    ("imu-9dof", "File:SparkFun 9DoF-IMU-Breakout LSM9DS1 13284-03.jpg", 600),
    ("accel-mems", "File:FreescaleSemiconductor 3-Axis-MEMS-Accelerometer MMA8452Q 10953-01b.jpg", 600),
    ("magnetometer", "File:Fluxgate magnetometer, of the type installed in a lunar surface probe for the Apollo Project - National Museum of Nature and Science, Tokyo - DSC07833.JPG", 1100),
    ("timu", "File:DARPA TIMU Michigan Penny.jpg", 1200),
    ("rtk-receiver", "File:Trimble GNSS Messausrüstung R980 Empfänger.jpg", 1100),
    ("drone", "File:Quadcopter camera drone in flight.jpg", 1200),
    ("waymo", "File:Waymo self-driving car front view.gk.jpg", 1200),
    ("ship-bridge", "File:US Navy 070716-N-2510R-002 Lt. Cmdr. George Brickhouse looks through a bearing circle to check his true bearing with a gyrocompass repeater at the Marine Safety International ship-handling complex.jpg", 1200),
    ("gnss-antenna", "File:GNSS antenna.jpg", 1200),
]


def api_get(params, retries=4):
    url = API + "?" + urllib.parse.urlencode(params)
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as exc:  # noqa: BLE001
            print(f"  API denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(3 * (attempt + 1))
    return None


def fetch_image(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as exc:  # noqa: BLE001
            print(f"  İndirme denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(3 * (attempt + 1))
    return None


def plain(html):
    txt = re.sub(r"<[^>]+>", " ", html or "")
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def to_webp(data, dest: Path, max_dim: int):
    im = Image.open(io.BytesIO(data)).convert("RGB")
    if max(im.size) > max_dim:
        scale = max_dim / max(im.size)
        im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    quality = 84
    while True:
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=quality, method=6)
        if buf.tell() <= 180 * 1024 or quality <= 58:
            break
        quality -= 5
    dest.write_bytes(buf.getvalue())
    return im.size, buf.tell(), quality


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    manifest_path = OUT / "_downloads.json"
    old = {}
    if manifest_path.exists():
        try:
            old = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            old = {}
    manifest = dict(old)

    for slug, title, max_dim in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        # Meta her zaman API'den taze çekilir (lisans/atıf doğru kalsın)
        data = api_get({
            "action": "query", "titles": title, "prop": "imageinfo",
            "iiprop": "url|extmetadata|size|mime", "format": "json",
        })
        time.sleep(1.5)
        if not data:
            print(f"[HATA] {slug}: API yanıtı yok")
            continue
        pages = data.get("query", {}).get("pages", {})
        page = next(iter(pages.values()), None)
        if not page or page.get("missing") is not None:
            print(f"[HATA] {slug}: dosya bulunamadı ({title})")
            continue
        ii = (page.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        license_name = plain(em.get("LicenseShortName", {}).get("value", ""))
        artist = plain(em.get("Artist", {}).get("value", "")) or "Bilinmiyor"
        credit = plain(em.get("Credit", {}).get("value", ""))
        desc = plain(em.get("ImageDescription", {}).get("value", ""))
        license_url = em.get("LicenseUrl", {}).get("value", "")
        if not ALLOWED.match(license_name):
            print(f"[ATLA] {slug}: izin verilmeyen lisans '{license_name}'")
            continue
        if dest.exists() and dest.stat().st_size > 4000 and not only:
            im = Image.open(dest)
            size = im.size
            kb = dest.stat().st_size // 1024
            print(f"[atla] {slug} zaten var ({size[0]}×{size[1]}, {kb} KB)")
        else:
            url = ii.get("url")
            print(f"[indir] {slug} <- {title} ({license_name})", flush=True)
            raw = fetch_image(url)
            if not raw:
                print(f"[HATA] {slug}: indirilemedi")
                continue
            size, nbytes, q = to_webp(raw, dest, max_dim)
            kb = nbytes // 1024
            print(f"  -> {dest.name} {size[0]}×{size[1]} {kb} KB (kalite {q})")
        manifest[slug] = {
            "file": f"img/history/{slug}.webp",
            "commonsTitle": page.get("title", title),
            "commonsUrl": ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(page.get('title', title).replace(' ', '_'))}",
            "author": artist,
            "credit": credit,
            "license": license_name,
            "licenseUrl": license_url,
            "description": desc[:500],
            "width": Image.open(dest).width,
            "height": Image.open(dest).height,
        }
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[bitti] {len(manifest)} fotoğraf kayıtlı → {manifest_path.name}")


if __name__ == "__main__":
    main()
