"""Wikimedia Commons'tan gerçek arşiv fotoğraflarını indirir, lisans doğrular, WebP'e küçültür ve atıf meta verisini kaydeder.

Kullanım:
  py -3.12 scripts/fetch_images.py            # eksik olanları indir
  py -3.12 scripts/fetch_images.py --force    # hepsini yeniden indir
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

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
SSL_CTX = ssl._create_unverified_context()
UA = "SifirdanKontrole-EducationalProject/1.0 (https://t3.codes; educational use) Python-urllib"
API = "https://commons.wikimedia.org/w/api.php"

# (slug, Commons dosya adı, hedef genişlik px)
IMAGES = [
    ("watt-governor", "File:Boulton and Watt centrifugal governor-MJ.jpg", 900),
    ("maxwell", "File:James Clerk Maxwell big.jpg", 581),
    ("lyapunov", "File:Aleksandr Lyapunov.jpg", 600),
    ("sperry-gyrocompass", "File:Flight-gyro-compass hg.jpg", 1000),
    ("sperry-gyroscope", "File:Gyroscope hg.jpg", 1000),
    ("harold-black", "File:Harold Stephen Black - Worcester Polytechnic Institute yearbook 1921.jpg", 450),
    ("bode", "File:Hendrik Wade Bode.png", 900),
    ("norbert-wiener", "File:Norbert Wiener.png", 360),
    ("kalman", "File:Rudolf Kalman.jpg", 321),
    ("agc", "File:Apollo Guidance Computer (AGC).jpg", 1200),
    ("apollo-dsky", "File:Apollo DSKY CHM.agr.jpg", 1000),
    ("dc-motor", "File:DC motor.JPG", 1100),
    ("inverted-pendulum", "File:Balancer with wine 3.JPG", 753),
    ("dji-phantom", "File:2015 Dron DJI Phantom 3 Advanced.JPG", 1200),
    ("dji-gimbal", "File:DJI OSMO camera and gimbal.jpg", 1000),
    ("bayraktar-tb2", "File:Bayraktar TB2 Runway.jpg", 1200),
    ("sperry-factory", "File:Sperry Gyro FBE day jeh.JPG", 1100),
]

ALLOWED = re.compile(r"^(Public domain|PD|CC0|CC BY|CC BY-SA)", re.I)
FORBIDDEN = re.compile(r"(-NC|-ND|NonCommercial|NoDeriv)", re.I)


def clean_html(s: str) -> str:
    if not s:
        return ""
    s = re.sub(r"<style.*?</style>", " ", s, flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    s = s.replace("&amp;", "&").replace("&nbsp;", " ").replace("&#160;", " ").replace("&quot;", '"').replace("&#39;", "'")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def fetch(url: str, retries: int = 3) -> bytes:
    last = None
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            last = e
            print(f"  deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(2.5 * (attempt + 1))
    raise RuntimeError(f"indirilemedi: {url} ({last})")


def get_info(title: str, width: int) -> dict:
    params = {
        "action": "query", "titles": title, "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata", "iiurlwidth": str(width), "format": "json",
    }
    url = API + "?" + urllib.parse.urlencode(params)
    data = json.loads(fetch(url).decode("utf-8"))
    pages = data.get("query", {}).get("pages", {})
    page = next(iter(pages.values()))
    if "missing" in page or "imageinfo" not in page:
        raise RuntimeError(f"Commons'ta bulunamadı: {title}")
    ii = page["imageinfo"][0]
    em = ii.get("extmetadata", {})
    g = lambda k: clean_html(em.get(k, {}).get("value", ""))
    return {
        "title": page["title"],
        "pageUrl": ii.get("descriptionurl", ""),
        "originalUrl": ii.get("url", ""),
        "thumbUrl": ii.get("thumburl") or ii.get("url", ""),
        "origWidth": ii.get("width"), "origHeight": ii.get("height"), "mime": ii.get("mime"),
        "license": g("LicenseShortName"), "licenseUrl": g("LicenseUrl"),
        "author": g("Artist"), "credit": g("Credit"), "description": g("ImageDescription"),
        "objectName": g("ObjectName"), "date": g("DateTimeOriginal"),
    }


def main():
    force = "--force" in sys.argv
    only = {a for a in sys.argv[1:] if not a.startswith("--")} or None
    manifest_path = OUT / "_downloads.json"
    manifest = {}
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            manifest = {}

    for slug, title, width in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        if dest.exists() and dest.stat().st_size > 4000 and not force and slug in manifest:
            print(f"[atla] {slug} zaten var ({dest.stat().st_size // 1024} KB)")
            continue
        print(f"[indir] {slug} <- {title}", flush=True)
        try:
            info = get_info(title, width)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug}: {e}", flush=True)
            continue
        lic = info["license"]
        if not ALLOWED.match(lic) or FORBIDDEN.search(lic):
            print(f"[ATLA] {slug}: lisans uygun değil ({lic})", flush=True)
            continue
        try:
            raw = fetch(info["thumbUrl"])
            im = Image.open(io.BytesIO(raw))
            im = im.convert("RGB")
            if im.width > width:
                h = round(im.height * width / im.width)
                im = im.resize((width, h), Image.LANCZOS)
            im.save(dest, "WEBP", quality=84, method=6)
            manifest[slug] = {
                "file": f"img/history/{slug}.webp",
                "title": info["title"], "pageUrl": info["pageUrl"],
                "license": info["license"], "licenseUrl": info["licenseUrl"],
                "author": info["author"], "credit": info["credit"], "description": info["description"],
                "date": info["date"], "width": im.width, "height": im.height,
                "bytes": dest.stat().st_size,
            }
            manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB | {lic} | {info['author'][:50]}", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug}: {e}", flush=True)
        time.sleep(1.0)
    print(f"[bitti] {len(manifest)} görsel kayıtlı → {manifest_path}")


if __name__ == "__main__":
    main()
