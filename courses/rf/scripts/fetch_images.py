"""Wikimedia Commons'tan dersin gerçek arşiv fotoğraflarını indirir.

- Yalnızca Public Domain / CC0 / CC BY / CC BY-SA lisanslı dosyaları kabul eder.
- Görselleri en fazla 1400 px genişliğe küçültür, WebP (kalite 82-86, <= 180 KB) olarak kaydeder.
- Kaynak, yazar ve lisans meta verilerini public/img/history/_downloads.json içine yazar.

Kullanım:
  python scripts/fetch_images.py [slug ...]
"""
import io
import json
import re
import ssl
import sys
import time
import urllib.parse
import urllib.request
from html import unescape
from pathlib import Path

SSL_CTX = ssl._create_unverified_context()
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanRFe-EducationalProject/1.0 (https://t3.codes; educational use) Python-urllib"

# (slug, Commons dosya adı)
IMAGES = [
    ("maxwell", "James Clerk Maxwell big.jpg"),
    ("hertz", "Heinrich Rudolf Hertz.jpg"),
    ("marconi", "Guglielmo Marconi.jpg"),
    ("marconi-spark", "Marconi spark transmitter on SS Minnetonka 1902.jpg"),
    ("lodge", "Oliver Joseph Lodge.jpg"),
    ("smith-chart", "Bare Bones Smith Chart - with annotations.png"),
    ("vna", "Netzwerkanalysator ZVA40 RSD.jpg"),
    ("waveguide", "Waveguide collection.jpg"),
    ("magnetron", "Magnetron2.jpg"),
    ("helical", "Traqueur acquisition.JPG"),
    ("horn", "Schwarzbeck BBHA 9120 D.jpg"),
    ("dish", "Erdfunkstelle Raisting 2.jpg"),
    ("patch", "Antenne patch 2.4 GHz.JPG"),
    ("radar-antenna", "Radar antenna.jpg"),
    ("yagi", "Yagi TV antenna 1954.png"),
    ("amateur-radio", "Amateurfunkstation.jpg"),
    ("spectrum-analyzer", "Spektrumanalysator FSL von Rohde & Schwarz.jpg"),
    ("coax", "RG-59.jpg"),
    ("anechoic", "360 anechoic chamber salford university uk.jpg"),
    ("telstar", "Telstar 1 replica.jpg"),
]

ALLOWED = re.compile(r"(public domain|cc0|cc[ -]?by([ -]?sa)?|cc[ -]?by)", re.I)
BAD = re.compile(r"(\bnc\b|non[- ]?commercial|\bnd\b|no[- ]?deriv)", re.I)


def api(params):
    params = dict(params)
    params["format"] = "json"
    params["action"] = "query"
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
        return json.load(r)


def clean_html(s):
    s = re.sub(r"<[^>]+>", "", s or "")
    s = unescape(s)
    return re.sub(r"\s+", " ", s).strip()


def fetch_url(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  indirme denemesi {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(4 * (attempt + 1))
    return None


def query_meta(batch):
    data = api({
        "titles": "|".join("File:" + f for _, f in batch),
        "prop": "imageinfo",
        "iiprop": "url|size|extmetadata",
        "iiurlwidth": 1400,
    })
    pages = (data.get("query") or {}).get("pages", {})
    by_title = {}
    for p in pages.values():
        title = p.get("title", "").replace("_", " ")
        if "missing" in p or not p.get("imageinfo"):
            by_title[title.lower()] = None
        else:
            by_title[title.lower()] = p["imageinfo"][0]
    # API başlıkları büyük harfle normalize eder; dosya adına göre eşleştir
    out = {}
    for slug, fname in batch:
        norm = ("File:" + fname).replace("_", " ").lower()
        ii = by_title.get(norm)
        if ii is None:
            # ilk harf büyük hâliyle dene
            norm2 = ("File:" + fname[0].upper() + fname[1:]).replace("_", " ").lower()
            ii = by_title.get(norm2)
        out[slug] = ii
    return out


def save_webp(im, dest, max_w=1400, max_kb=180):
    im = im.convert("RGB")
    if im.width > max_w:
        h = round(im.height * max_w / im.width)
        im = im.resize((max_w, h), Image.LANCZOS)
    cur = im
    for _ in range(4):
        q = 86
        while q >= 60:
            buf = io.BytesIO()
            cur.save(buf, "WEBP", quality=q, method=6)
            if buf.tell() <= max_kb * 1024:
                dest.write_bytes(buf.getvalue())
                return len(buf.getvalue()), q
            q -= 3
        # hâlâ büyükse genişliği azalt
        cur = cur.resize((max(480, round(cur.width * 0.84)), round(cur.height * 0.84)), Image.LANCZOS)
    buf = io.BytesIO()
    cur.save(buf, "WEBP", quality=60, method=6)
    dest.write_bytes(buf.getvalue())
    return len(buf.getvalue()), 60


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    wanted = [(s, f) for s, f in IMAGES if not only or s in only]
    manifest_path = OUT / "_downloads.json"
    manifest = {}
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            manifest = {}

    for i in range(0, len(wanted), 8):
        batch = wanted[i:i + 8]
        print(f"[meta] {', '.join(s for s, _ in batch)}", flush=True)
        try:
            metas = query_meta(batch)
        except Exception as e:  # noqa: BLE001
            print("  API hatası:", e, flush=True)
            time.sleep(8)
            try:
                metas = query_meta(batch)
            except Exception as e2:  # noqa: BLE001
                print("  API ikinci hata:", e2, flush=True)
                continue
        for slug, fname in batch:
            dest = OUT / f"{slug}.webp"
            ii = metas.get(slug)
            if not ii:
                print(f"[HATA] {slug}: Commons dosyası bulunamadı ({fname})", flush=True)
                continue
            em = ii.get("extmetadata", {})
            lic = clean_html(em.get("LicenseShortName", {}).get("value", ""))
            lic_url = clean_html(em.get("LicenseUrl", {}).get("value", ""))
            author = clean_html(em.get("Artist", {}).get("value", "")) or "Wikimedia Commons"
            desc_url = ii.get("descriptionurl", "")
            credit = clean_html(em.get("Credit", {}).get("value", ""))
            if not lic or not ALLOWED.search(lic) or BAD.search(lic):
                print(f"[ATLA] {slug}: lisans uygun değil ({lic})", flush=True)
                continue
            if dest.exists() and dest.stat().st_size > 4000 and not only:
                print(f"[atla] {slug} zaten var ({lic})", flush=True)
            else:
                src_url = ii.get("thumburl") or ii.get("url")
                print(f"[indir] {slug} <- {src_url[:90]}… ({lic})", flush=True)
                data = fetch_url(src_url)
                if not data and ii.get("url") and ii.get("url") != src_url:
                    data = fetch_url(ii["url"])
                time.sleep(1.4)
                if not data:
                    print(f"[HATA] {slug}: indirilemedi", flush=True)
                    continue
                try:
                    im = Image.open(io.BytesIO(data))
                    size, q = save_webp(im, dest)
                    print(f"  -> {dest.name} {im.width if im.width <= 1400 else 1400}px {size // 1024} KB (q={q})", flush=True)
                except Exception as e:  # noqa: BLE001
                    print(f"[HATA] {slug}: işlenemedi: {e}", flush=True)
                    continue
            im2 = Image.open(dest)
            manifest[slug] = {
                "file": f"img/history/{slug}.webp",
                "title": fname,
                "commonsTitle": ii.get("title", "File:" + fname),
                "commonsUrl": desc_url,
                "author": author,
                "license": lic,
                "licenseUrl": lic_url,
                "credit": credit,
                "width": im2.width,
                "height": im2.height,
                "bytes": dest.stat().st_size,
            }
            manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        time.sleep(2.0)

    print(f"[bitti] {len(manifest)} görsel meta verisi kayıtlı.", flush=True)


if __name__ == "__main__":
    main()
