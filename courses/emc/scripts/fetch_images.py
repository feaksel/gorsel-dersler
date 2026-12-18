"""Wikimedia Commons'tan ders fotoğraflarını indirir, WebP'ye küçültür ve lisans/atıf meta verisini kaydeder.

Kullanım: py -3.12 scripts/fetch_images.py [slug ...]
Çıktı: public/img/history/<slug>.webp + _downloads.json
Yalnızca Public Domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar kabul edilir.
"""
import io
import json
import os
import re
import ssl
import sys
import time
import urllib.parse
import requests
from pathlib import Path
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "EMC-GorselDersler/1.0 (https://github.com/feaksel/gorsel-dersler; educational) python-requests"
API = "https://commons.wikimedia.org/w/api.php"
HEADERS = {"User-Agent": UA, "Accept": "image/*,*/*"}

# (slug, Commons dosya adı, hedef genişlik px)
IMAGES = [
    ("faraday", "File:M Faraday Th Phillips oil 1842.jpg", 900),
    ("faraday-cage", "File:Cage de Faraday.jpg", 900),
    ("maxwell", "File:James Clerk Maxwell, G.J. Stodart, 1890.jpg", 900),
    ("hertz", "File:Heinrich Hertz.jpg", 800),
    ("marconi", "File:Guglielmo Marconi.jpg", 800),
    ("radio-1920s", "File:Vintage Atwater Kent Breadboard Radio, Circa 1920s (9178625618).jpg", 1100),
    ("radio-station-1936", "File:Lahti longwave transmitter and radio station, 1936.jpg", 1000),
    ("fcc-hq", "File:FCC HQ.jpg", 1100),
    ("radio-interference-test", "File:Radio Frequency Interference Test - Launch Complex (LC)-37A - Cape (S64-30617).jpg", 1100),
    ("avionics", "File:TRT Philips avionics equipment maintenance 1980.jpg", 1100),
    ("do160-1975", "File:DO-160 cover of 1975 original issue.jpg", 1000),
    ("lisn", "File:Schwarzbeck NSLK 8127.jpg", 1200),
    ("emc-chamber", "File:Anechoic chamber for EMC testing (Electromagnetic Compatibility) Nemko Norway.jpg", 1200),
    ("esd-simulator", "File:Baytems ESDzap and EUT.jpg", 1100),
    ("goes-emi", "File:GOES-U EMI-EMC Testing (53186499457).jpg", 1200),
    ("tem-cell", "File:Schwarzbeck TEMZ 5233.jpg", 1000),
    ("spectrum-analyzer", "File:Spectrum analyzer at 868.8 MHz.jpg", 1100),
    ("ferrite-clamp", "File:Ferrite clamp-on.jpg", 1100),
    ("shielded-cable", "File:Cross section of a shielded Cat6 patch cable.jpg", 1100),
    ("oscilloscope", "File:Tektronix Oscilloscope 475A.jpg", 1100),
    ("lightning", "File:Lightning strike over the Danube (Budapest, Hungary).jpg", 1200),
    ("coax-usb", "File:Braid and foil shielded usb cable.jpg", 900),
]

ALLOWED = ("public domain", "cc0", "cc by", "cc-by", "pd")


def strip_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = s.replace("&amp;", "&").replace("&#039;", "'").replace("&quot;", '"')
    return re.sub(r"\s+", " ", s).strip()


def clean_license(s: str) -> str:
    s = strip_html(s)
    s = s.replace("CC BY-SA", "CC BY-SA").replace("CC-BY-SA", "CC BY-SA").replace("CC-BY", "CC BY")
    s = s.replace("CC0", "CC0").replace("Public domain", "Public domain")
    return s


def license_ok(lic: str) -> bool:
    l = lic.lower()
    if "nc" in re.sub(r"[^a-z]", " ", l).split() or "-nc" in l or "nd" in re.split(r"[\s\-]", l):
        return False
    return any(k in l for k in ("public domain", "cc0", "cc by", "cc-by", "pd"))


def api_info(title: str):
    r = requests.get(API, params={
        "action": "query", "titles": title, "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": 1400, "format": "json",
    }, headers={"User-Agent": UA}, timeout=45)
    r.raise_for_status()
    pages = r.json().get("query", {}).get("pages", {})
    page = next(iter(pages.values()))
    if "imageinfo" not in page:
        raise RuntimeError("dosya bulunamadı")
    return page["imageinfo"][0]


def fetch(url: str, retries: int = 3):
    for attempt in range(retries + 1):
        try:
            r = requests.get(url, headers=HEADERS, timeout=60)
            if r.status_code == 200 and len(r.content) > 1000:
                return r.content
            print(f"  HTTP {r.status_code} (deneme {attempt + 1})", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"  deneme {attempt + 1} başarısız: {e}", flush=True)
        time.sleep(2.5 * (attempt + 1))
    return None


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    mpath = OUT / "_downloads.json"
    manifest = {}
    if mpath.exists():
        try:
            manifest = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            manifest = {}

    for slug, title, width in IMAGES:
        if only and slug not in only:
            continue
        print(f"[bilgi] {slug}: {title}", flush=True)
        try:
            ii = api_info(title)
        except Exception as e:  # noqa: BLE001
            print(f"  [HATA] metadata: {e}", flush=True)
            continue
        em = ii.get("extmetadata") or {}
        lic = clean_license((em.get("LicenseShortName") or {}).get("value", ""))
        if not license_ok(lic):
            print(f"  [ATLA] lisans uygun değil: {lic}", flush=True)
            continue
        artist = strip_html((em.get("Artist") or {}).get("value", ""))[:90] or "Bilinmiyor"
        credit = strip_html((em.get("Credit") or {}).get("value", ""))[:70]
        desc = strip_html((em.get("ImageDescription") or {}).get("value", ""))[:150]
        date = strip_html((em.get("DateTimeOriginal") or em.get("DateTime") or {}).get("value", ""))[:40]
        page_url = ii.get("descriptionurl", "")
        src_url = ii.get("thumburl") or ii["url"]

        dest = OUT / f"{slug}.webp"
        if dest.exists() and dest.stat().st_size > 5000 and only is None and slug in manifest:
            im = Image.open(dest)
            print(f"  [atla] zaten var ({im.width}x{im.height}, {dest.stat().st_size // 1024} KB)", flush=True)
            continue

        data = fetch(src_url)
        time.sleep(1.0)
        if not data:
            print(f"  [HATA] indirilemedi: {src_url}", flush=True)
            continue
        try:
            im = Image.open(io.BytesIO(data)).convert("RGB")
            if im.width > width:
                h = round(im.height * width / im.width)
                im = im.resize((width, h), Image.LANCZOS)
            q = 84
            for _ in range(5):
                buf = io.BytesIO()
                im.save(buf, "WEBP", quality=q, method=6)
                if buf.tell() <= 175_000 or q <= 68:
                    break
                q -= 4
            dest.write_bytes(buf.getvalue())
            manifest[slug] = {
                "file": f"img/history/{slug}.webp",
                "title": title.replace("File:", ""),
                "descriptionurl": page_url,
                "source": src_url.split("?")[0],
                "author": artist,
                "credit": credit,
                "license": lic,
                "date": date,
                "description": desc,
                "width": im.width,
                "height": im.height,
                "bytes": dest.stat().st_size,
            }
            print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB · {lic} · {artist[:40]}", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"  [HATA] işlenemedi: {e}", flush=True)

    mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[bitti] {len(manifest)} fotoğraf kayıtlı.", flush=True)


if __name__ == "__main__":
    main()
