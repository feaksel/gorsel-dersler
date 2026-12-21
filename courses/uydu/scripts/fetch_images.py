"""Sıfırdan Uyduya — Wikimedia Commons'tan gerçek arşiv fotoğraflarını indirir,
WebP'ye (≤1400 px, ≤180 KB) dönüştürür ve lisans/atıf meta verilerini kaydeder.

Çalıştırma: py -3.12 scripts/fetch_images.py
"""
import io
import json
import re
import shutil
import ssl
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanUyduya-EducationalProject/1.0 (https://t3.codes; educational use) Python-urllib"
SSL_CTX = ssl._create_unverified_context()

# (slug, Wikimedia Commons dosya adı, hedef genişlik)
IMAGES = [
    ("kepler", "File:Johannes Kepler, portrait by Hans von Aachen.jpg", 720),
    ("newton", "File:GodfreyKneller-IsaacNewton-1689.jpg", 720),
    ("tsiolkovsky", "File:Chertrg Tsiolkovsky.jpg", 408),
    ("clarke", "File:Arthur C. Clarke 1965.jpg", 1024),
    ("sputnik", "File:Sputnik 1.jpg", 800),
    ("explorer1", "File:America's First Satellite (Explorer 1).jpg", 800),
    ("telstar", "File:Telstar 1 replica.jpg", 800),
    ("syncom", "File:Syncom 2 side.jpg", 663),
    ("apollo-launch", "File:Apollo 11 Launch - GPN-2000-000630.jpg", 800),
    ("gps", "File:Navstar-2F.jpg", 1100),
    ("hubble", "File:HST-SM4.jpeg", 1200),
    ("iss", "File:International Space Station after undocking of STS-132.jpg", 1300),
    ("cubesat", "File:AAUSAT3-FM.jpg", 1200),
    ("dsn", "File:Goldstone Deep Space Communication Complex - GPN-2000-000506.jpg", 1300),
    ("dish", "File:Antenna for receiving for the satellite television service DigiTV.Satelit..jpg", 1100),
    ("earthrise", "File:Earthrise.jpg", 1200),
]

ALLOWED = ("public domain", "cc0", "cc by 2.0", "cc by 4.0", "cc by 3.0", "cc by-sa 3.0", "cc by-sa 4.0")


def strip_html(v):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", str(v or ""))).strip()


def has_curl():
    return shutil.which("curl") is not None


def api_query(titles):
    params = {
        "action": "query", "titles": "|".join(titles), "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    if has_curl():
        for attempt in range(4):
            p = subprocess.run(["curl", "-sS", "-A", UA, url], capture_output=True, timeout=60)
            try:
                return json.loads(p.stdout.decode("utf-8"))
            except Exception as exc:  # noqa: BLE001
                print("  api retry:", str(exc)[:100], flush=True)
                time.sleep(2)
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as exc:  # noqa: BLE001
            print("  api retry:", str(exc)[:100], flush=True)
            time.sleep(3)
    return {}


def fetch_bytes(url):
    url = url.split("?")[0]
    if has_curl():
        p = subprocess.run(["curl", "-sS", "-L", "-A", UA, "-o", "-", url], capture_output=True, timeout=120)
        if p.returncode == 0 and len(p.stdout) > 2000:
            return p.stdout
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                data = r.read()
                if len(data) > 2000:
                    return data
        except Exception as exc:  # noqa: BLE001
            print(f"  indirme denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(3 * (attempt + 1))
    return None


def save_webp(im, dest, width):
    im = im.convert("RGB")
    if im.width > width:
        h = round(im.height * width / im.width)
        im = im.resize((width, h), Image.LANCZOS)
    if im.height > 1400:
        w = round(im.width * 1400 / im.height)
        im = im.resize((w, 1400), Image.LANCZOS)
    for q in (85, 82, 78, 74, 70):
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=q, method=6)
        if buf.tell() <= 180 * 1024 or q == 70:
            dest.write_bytes(buf.getvalue())
            return im.size, buf.tell(), q
    return im.size, dest.stat().st_size, 70


def main():
    titles = [title for _, title, _ in IMAGES]
    data = api_query(titles)
    pages = {}
    for p in data.get("query", {}).get("pages", {}).values():
        pages[p.get("title")] = p
    # API normalize eşlemesi
    norm = {n["from"]: n["to"] for n in data.get("query", {}).get("normalized", [])}
    metadata = {}
    for slug, title, width in IMAGES:
        key = norm.get(title, title)
        page = pages.get(key) or pages.get(title)
        dest = OUT / f"{slug}.webp"
        if dest.exists() and dest.stat().st_size > 5000:
            old = {}
            mpath = OUT / "_downloads.json"
            if mpath.exists():
                try:
                    old = json.loads(mpath.read_text(encoding="utf-8"))
                except Exception:  # noqa: BLE001
                    old = {}
            print(f"[atla] {slug} zaten var ({dest.stat().st_size // 1024} KB)")
            if slug in old:
                metadata[slug] = old[slug]
            continue
        if not page or "imageinfo" not in page:
            print(f"[HATA] {slug}: Commons sayfası bulunamadı ({title})")
            continue
        ii = page["imageinfo"][0]
        em = ii.get("extmetadata", {})
        g = lambda k: strip_html((em.get(k, {}) or {}).get("value", ""))
        license_name = g("LicenseShortName")
        low = license_name.lower()
        if not any(a in low for a in ALLOWED):
            print(f"[ATLA] {slug}: lisans uygun değil ({license_name})")
            continue
        url = ii.get("url", "")
        print(f"[indir] {slug} <- {url.split('?')[0]}", flush=True)
        raw = fetch_bytes(url)
        time.sleep(0.6)
        if not raw:
            print(f"[HATA] {slug} indirilemedi")
            continue
        try:
            im = Image.open(io.BytesIO(raw))
            size, nbytes, quality = save_webp(im, dest, width)
            metadata[slug] = {
                "file": f"img/history/{slug}.webp",
                "commonsTitle": title,
                "commonsUrl": f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}",
                "descriptionUrl": ii.get("descriptionurl", ""),
                "author": g("Artist") or g("Credit") or "Bilinmiyor",
                "license": license_name,
                "licenseUrl": g("LicenseUrl"),
                "credit": g("Credit"),
                "description": g("ImageDescription")[:300],
                "width": size[0],
                "height": size[1],
                "bytes": nbytes,
                "quality": quality,
            }
            print(f"  -> {dest.name} {size[0]}x{size[1]} {nbytes // 1024} KB (q{quality})", flush=True)
        except Exception as exc:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {exc}")
    mpath = OUT / "_downloads.json"
    old = {}
    if mpath.exists():
        try:
            old = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            old = {}
    old.update(metadata)
    old = {k: old[k] for k, _, _ in IMAGES if k in old}
    mpath.write_text(json.dumps(old, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n[özet] {len(old)} foto meta verisi -> {mpath}")


if __name__ == "__main__":
    main()
