# -*- coding: utf-8 -*-
"""Wikimedia Commons'tan tarihsel elektronik fotoğraflarını indirir, doğrular ve WebP'e çevirir.

Kullanım:  py -3.12 scripts/fetch_images.py [slug ...]
Çıktı:     public/img/history/<slug>.webp + public/img/history/_downloads.json
Her dosya için Commons API'den lisans doğrulanır; yalnızca PD / CC0 / CC BY / CC BY-SA kabul edilir.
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
UA = "GorselDerslerBot/1.0 (https://github.com/feaksel/gorsel-dersler; feaksel@users.noreply.github.com)"
API = "https://commons.wikimedia.org/w/api.php"

# (slug, Commons dosya adı, hedef genişlik)
IMAGES = [
    ("voltaic-pile", "Voltaic pile, circa 1805.jpg", 900),
    ("ohm", "Georg Simon Ohm (1789-1854).jpg", 720),
    ("faraday", "Michael Faraday, by Mathew Brady studio, between 1844 and 1860.jpg", 800),
    ("kirchhoff", "Gustav Kirchhoff (mezzo busto).jpg", 320),
    ("edison", "Thomas Edison2.jpg", 800),
    ("fleming-valve", "Fleming valve.jpg", 300),
    ("deforest-audion", "Lee De Forest with Audion tubes.jpg", 900),
    ("bardeen-brattain", "Bardeen Shockley Brattain 1948.JPG", 1000),
    ("shockley", "William Shockley, Stanford University.jpg", 800),
    ("kilby", "Kilby's Circuit.jpeg", 220),
    ("noyce", "Robert Noyce with Motherboard 1959.png", 640),
    ("ua741", "Ua741 opamp.jpg", 1000),
    ("tektronix-465", "Tektronix 465 Oscilloscope.jpg", 1100),
    ("arduino", "Arduino Uno.jpg", 900),
    ("transistor-replica", "Replica-of-first-transistor.jpg", 500),
    ("breadboard", "Breadboard.jpg", 1100),
    ("soldering", "Soldering iron in holder.jpg", 900),
    ("bench-psu", "Bench power supply.jpg", 800),
    ("components", "Resistor, LED, Capacitor.jpg", 1000),
    ("electrolytic-caps", "Electrolytic capacitors.jpg", 1000),
    ("pcb", "Printed circuit board.jpg", 1100),
]

ALLOW = ("public domain", "cc0", "cc by", "cc-by", "cc by-sa", "cc-by-sa")


def clean(s):
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = s.replace("&amp;", "&").replace("&nbsp;", " ")
    return re.sub(r"\s+", " ", s).strip()


def api(params, retries=4):
    url = API + "?" + urllib.parse.urlencode(params)
    last = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:  # noqa: BLE001
            last = e
            time.sleep(2.0 * (attempt + 1))
    raise RuntimeError(f"Commons API hatası: {last}")


def fetch_binary(url, retries=4):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  indirme denemesi {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(2.5 * (attempt + 1))
    return None


def save_webp(im, dest, max_w, quality=84):
    im = im.convert("RGB")
    if im.width > max_w:
        h = round(im.height * max_w / im.width)
        im = im.resize((max_w, h), Image.LANCZOS)
    for q in (quality, 80, 76, 72, 68, 64, 60, 55):
        im.save(dest, "WEBP", quality=q, method=6)
        if dest.stat().st_size <= 180 * 1024:
            break
    if dest.stat().st_size > 180 * 1024 and im.width > 520:
        im2 = im.resize((round(im.width * 0.82), round(im.height * 0.82)), Image.LANCZOS)
        for q in (78, 72, 66, 60):
            im2.save(dest, "WEBP", quality=q, method=6)
            if dest.stat().st_size <= 180 * 1024:
                break
        im = im2
    return im.width, im.height


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    manifest_path = OUT / "_downloads.json"
    manifest = {}
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            manifest = {}
    for slug, filename, width in IMAGES:
        if only and slug not in only:
            continue
        title = "File:" + filename
        print(f"[api] {slug} ← {title}", flush=True)
        data = api({
            "action": "query", "titles": title, "prop": "imageinfo",
            "iiprop": "url|extmetadata|size", "iiurlwidth": str(min(1280, max(width, 1200))), "format": "json",
        })
        pages = data.get("query", {}).get("pages", {})
        pg = next(iter(pages.values()))
        if "missing" in pg or not pg.get("imageinfo"):
            print(f"  [HATA] dosya bulunamadı: {title}")
            continue
        ii = pg["imageinfo"][0]
        em = ii.get("extmetadata", {})
        lic = clean(em.get("LicenseShortName", {}).get("value")) or "?"
        lic_low = lic.lower()
        if not any(k in lic_low for k in ALLOW) or "nc" in lic_low.split("-") or "-nd" in lic_low:
            print(f"  [ATLA] uygun olmayan lisans: {lic}")
            continue
        author = clean(em.get("Artist", {}).get("value")) or "Bilinmeyen"
        desc = clean(em.get("ImageDescription", {}).get("value"))
        if len(desc) > 220:
            desc = desc[:217] + "…"
        lic_url = clean(em.get("LicenseUrl", {}).get("value"))
        commons = "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"))
        src_url = ii.get("thumburl") or ii.get("url")
        src_url = src_url.split("?")[0]
        dest = OUT / f"{slug}.webp"
        ok = False
        if dest.exists() and dest.stat().st_size > 4000 and not only:
            try:
                tw, th = Image.open(dest).size
                ok = True
            except Exception:  # noqa: BLE001
                ok = False
        if not ok:
            print(f"  [indir] {src_url}", flush=True)
            raw = fetch_binary(src_url)
            if not raw:
                print(f"  [HATA] {slug} indirilemedi")
                continue
            try:
                im = Image.open(io.BytesIO(raw))
                tw, th = save_webp(im, dest, width)
                print(f"  → {dest.name} {tw}x{th} {dest.stat().st_size // 1024} KB · {lic}", flush=True)
            except Exception as e:  # noqa: BLE001
                print(f"  [HATA] {slug} işlenemedi: {e}")
                continue
        manifest[slug] = {
            "slug": slug, "title": title, "file": f"img/history/{slug}.webp",
            "width": tw, "height": th, "author": author, "license": lic, "licenseUrl": lic_url,
            "commons": commons, "description": desc,
        }
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        time.sleep(1.0)
    manifest_path.write_text(json.dumps(dict(sorted(manifest.items())), ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[bitti] {len(manifest)} fotoğraf kayıtlı → {manifest_path.name}")


if __name__ == "__main__":
    main()
