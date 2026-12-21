"""Wikimedia Commons'tan gerçek arşiv fotoğraflarını indirir, 1400 px'e küçültür ve WebP kaydeder.

Lisans/atıf meta verileri `public/img/history/_downloads.json` dosyasına yazılır.
Yalnızca Public Domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar kullanılır.

Kullanım: py -3.12 scripts/fetch_images.py [slug ...]
"""
import html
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
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SertifikasyonEdu/1.0 (educational project; contact: example@example.com) Python-urllib"

IMAGES = [
    ("wright-flyer", "First flight2.jpg"),
    ("dc3", "2017-08-27 02 Icelandair Douglas DC-3 (TF-NPK) at Reykjavik, Iceland.jpg"),
    ("faa-hq", "Federal Aviation Administration headquarters and sign.jpg"),
    ("easa-hq", "Building of the European Aviation Safety Agency in Cologne 2013 PD.JPG"),
    ("glass-cockpit", "787-flight-deck.jpg"),
    ("avionics-repair", "Military avionics repair.jpg"),
    ("transponder", "CessnaARC-RT-359ATransponder04.jpg"),
    ("flight-test", "NASA's F-15B carrying thermal insulation foam on its flight test fixture is shadowed by a NASA F-18B chase aircraft during a LIFT experiment research flight (EC05-0030-10).jpg"),
    ("wind-tunnel", "Researchers from NASA and JAXA tested a scale model of the X-59 experimental aircraft in a supersonic wind tunnel located in Chofu, Japan.jpg"),
    ("vibration-shaker", "Shaker test of 8-tonne cooling system ESA393962.jpg"),
    ("climatic-chamber", "F-35B Lightning II STOVL aircraft completes icing cloud testing at the McKinley Climatic Lab 150125-D-MJ303-037.jpg"),
    ("wiring-harness", "23 0073221 Convair Negative Image - Wiring harness (54268435939).jpg"),
    ("cable-lacing", "Cable-lacing-harness-mockup.jpg"),
    ("airworthiness-certificate", "23 0066847 Convair Negative Image - Convair 880 cockpit - certificate of airworthiness 12-11-1961 (54157985194).jpg"),
    ("assembly-line", "Airbus A350-941 on the assembly line in Toulouse.jpg"),
    ("maintenance-hangar", "Aircraft Maintenance, AMN, Teuge Airport.jpg"),
    ("altitude-encoder", "ACK A-30 Altitude Encoder.jpg"),
]

ALLOWED = ("public domain", "cc0", "cc by", "cc by-sa")
MAX_WIDTH = 1400
MAX_BYTES = 180 * 1024


def strip_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()


def api(params, tries=6):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return json.load(r)
        except Exception as exc:  # noqa: BLE001
            print(f"  API denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(6 + attempt * 5)
    return None


def fetch(url, tries=4):
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=90, context=SSL_CTX) as r:
                return r.read()
        except Exception as exc:  # noqa: BLE001
            print(f"  indirme denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(4 + attempt * 4)
    return None


def get_imageinfo(title, width=1400):
    data = api({
        "action": "query", "format": "json", "titles": "File:" + title,
        "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": str(width),
    })
    if not data:
        return None
    for p in data.get("query", {}).get("pages", {}).values():
        if "imageinfo" in p:
            return p
    return None


def thumb_url_for(title, width=1400):
    """thumb.wikimedia.org üzerinden ölçeklenmiş URL döndürür; gerekirse genişliği düşürür."""
    info = get_imageinfo(title, width)
    if not info:
        return None, None
    ii = info["imageinfo"][0]
    w = width
    while w >= 480:
        url = ii.get("thumburl") or ""
        if "thumb.wikimedia.org" in url or (ii.get("width", 9999) <= w and "upload.wikimedia.org" not in url):
            return info, url
        w = int(w * 0.8)
        time.sleep(1.2)
        info = get_imageinfo(title, w)
        if not info:
            return None, None
        ii = info["imageinfo"][0]
        if ii.get("thumburl") and "thumb.wikimedia.org" in ii["thumburl"]:
            return info, ii["thumburl"]
    # Son çare: Special:FilePath
    return info, "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(title) + f"?width={w}"


def encode_webp(im: Image.Image) -> tuple[bytes, int, Image.Image]:
    if im.mode != "RGB":
        im = im.convert("RGB")
    scale = 1.0
    while True:
        cur = im
        if max(cur.width, cur.height) > MAX_WIDTH:
            s = MAX_WIDTH / max(cur.width, cur.height)
            cur = cur.resize((round(cur.width * s), round(cur.height * s)), Image.LANCZOS)
        for q in (84, 80, 76, 72, 68, 64, 60, 56, 52):
            buf = io.BytesIO()
            cur.save(buf, "WEBP", quality=q, method=6)
            if buf.tell() <= MAX_BYTES:
                return buf.getvalue(), q, cur
        scale *= 0.88
        im = im.resize((max(320, round(im.width * 0.88)), max(320, round(im.height * 0.88))), Image.LANCZOS)


def main():
    only = set(sys.argv[1:]) or None
    wanted = [(slug, title) for slug, title in IMAGES if not only or slug in only]
    meta_out = {}
    mpath = OUT / "_downloads.json"
    if mpath.exists():
        try:
            meta_out = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            meta_out = {}

    for slug, title in wanted:
        dest = OUT / f"{slug}.webp"
        existing_ok = (
            dest.exists() and dest.stat().st_size > 5000 and dest.stat().st_size <= MAX_BYTES
            and slug in meta_out and meta_out[slug].get("file")
        )
        if existing_ok:
            print(f"[atla] {slug} ({dest.stat().st_size // 1024} KB)", flush=True)
            continue
        print(f"[indir] {slug} <- {title[:70]}", flush=True)
        info, url = thumb_url_for(title, 1400)
        if not info or not url:
            print(f"[HATA] {slug}: Commons bilgisi alınamadı", flush=True)
            continue
        ii = info["imageinfo"][0]
        em = ii.get("extmetadata", {})
        lic = strip_html(em.get("LicenseShortName", {}).get("value", ""))
        if not any(a in lic.lower() for a in ALLOWED):
            print(f"[ATLA] {slug}: izin verilmeyen lisans '{lic}'", flush=True)
            continue
        raw = fetch(url)
        if not raw:
            print(f"[HATA] {slug} indirilemedi ({url[:90]})", flush=True)
            continue
        try:
            im = Image.open(io.BytesIO(raw))
            data, q, out_im = encode_webp(im)
            dest.write_bytes(data)
            meta_out[slug] = {
                "file": f"img/history/{slug}.webp",
                "commonsTitle": info["title"],
                "descriptionUrl": ii.get("descriptionurl"),
                "license": lic,
                "licenseUrl": em.get("LicenseUrl", {}).get("value", ""),
                "author": strip_html(em.get("Artist", {}).get("value", "")),
                "credit": strip_html(em.get("Credit", {}).get("value", "")),
                "width": out_im.width,
                "height": out_im.height,
                "bytes": len(data),
            }
            print(f"  -> {dest.name} {out_im.width}x{out_im.height} {len(data) // 1024} KB (q={q})", flush=True)
        except Exception as exc:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {exc}", flush=True)
        time.sleep(1.5)

    mpath.write_text(json.dumps(meta_out, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
