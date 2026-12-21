"""Wikimedia Commons'tan tarihsel/kamu malı görselleri indirir, WebP'ye çevirir ve
lisans/atıf meta verilerini `_downloads.json` ile `_samples.json` dosyalarına yazar.

Kullanım:
  python scripts/fetch_images.py            # eksik olanları indir
  python scripts/fetch_images.py --force    # hepsini yeniden indir
  python scripts/fetch_images.py niepce     # yalnızca seçili slug'lar
"""
import argparse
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

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:  # noqa: BLE001
    pass

SSL_CTX = ssl._create_unverified_context()
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
SAMPLES = ROOT / "public" / "img" / "samples"
OUT.mkdir(parents=True, exist_ok=True)
SAMPLES.mkdir(parents=True, exist_ok=True)
UA = "GorselDersler-GoruntuCourse/1.0 (https://github.com/feaksel/gorsel-dersler; educational) Python-urllib"
API = "https://commons.wikimedia.org/w/api.php"

# (slug, Commons dosya başlığı, hedef genişlik, alt metin)
IMAGES = [
    ("niepce", "File:View from the Window at Le Gras, Joseph Nicéphore Niépce.jpg", 1100,
     "Niépce'in Le Gras'taki pencereden görünümü (1826/27), bilinen ilk kalıcı fotoğraf"),
    ("muybridge", "File:The Horse in Motion high res.jpg", 1200,
     "Eadweard Muybridge'in Hareket Halindeki At dizisi (1878)"),
    ("kirsch", "File:NBSFirstScanImageRestored.jpg", 900,
     "Russell Kirsch'in SEAC tarayıcısıyla elde ettiği ilk dijital görüntü (1957)"),
    ("mariner4", "File:First close up image of another planet - Mars by Mariner 4.jpg", 900,
     "Mariner 4'ün Mars yakın çekimi (1965), başka bir gezegenin ilk yakın görüntüsü"),
    ("earthrise", "File:NASA-Apollo8-Dec24-Earthrise.jpg", 1100,
     "Apollo 8 mürettebatının Dünya'nın doğuşunu görüntülediği Earthrise fotoğrafı (1968)"),
    ("earth", "File:The Earth seen from Apollo 17.jpg", 1100,
     "Apollo 17'den Mavi Bilye: Dünya'nın tam diski (1972)"),
    ("landsat1", "File:Landsat 1.jpg", 1000,
     "Landsat 1 (ERTS-1) yer gözlem uydusu (1972)"),
    ("landsat-la", "File:Landsat 1 image of Los Angeles (PIA02988).jpg", 1100,
     "Landsat 1'in Los Angeles görüntüsü (1972)"),
    ("landsat-lena", "File:Lena River Delta - Landsat 2000.jpg", 1100,
     "Lena Nehri deltası, Landsat mozaiği (2000)"),
    ("seasat", "File:Seasat.jpg", 420,
     "Seasat: ilk sivil SAR uydusu (1978)"),
    ("venus-sar", "File:Venus globe.jpg", 1100,
     "Magellan SAR verileriyle oluşturulmuş Venüs küresi (NASA/JPL)"),
    ("mri", "File:MRI-Philips.JPG", 1100,
     "Manyetik rezonans görüntüleme (MRI) cihazı"),
    ("ultrasound", "File:Medical ultrasound.jpg", 1100,
     "Tıbbi ultrason incelemesi (ABD Donanması)"),
    ("hubble-udf", "File:Hubble ultra deep field.jpg", 1100,
     "Hubble Uzay Teleskobu Ultra Derin Alan görüntüsü"),
    ("srtm", "File:20180328 SRTM payload Udvar-Hazy.jpg", 1000,
     "SRTM radar yükü, Smithsonian Udvar-Hazy merkezinde sergileniyor (2018)"),
    ("thermal", "File:Thermal image of Dexter.png", 640,
     "Termal kamera görüntüsü: kızılötesi termogram (CC BY-SA 4.0)"),
    ("cmos", "File:CMOS Image-Sensor Big (35mm) and Small.jpg", 1100,
     "Farklı boyutlarda CMOS görüntü sensörleri"),
    ("hinton", "File:Geoffrey E. Hinton, 2024 Nobel Prize Laureate in Physics (cropped1).jpg", 800,
     "Geoffrey Hinton, 2024 Nobel Fizik Ödülü sahibi"),
    ("feifei", "File:Fei-Fei Li at AI for Good 2017.jpg", 800,
     "Fei-Fei Li, AI for Good Zirvesi 2017 (ImageNet'in mimarı)"),
    ("lecun", "File:Yann LeCun - 2018 (cropped).jpg", 800,
     "Yann LeCun (2018), evrişimli ağların öncüsü"),
]

# Lab örnekleri: (hedef dosya, kaynak slug, kırpma modu, boyut)
SAMPLE_DEFS = [
    ("earth", "earth", "center", 512),
    ("hubble", "hubble-udf", "center", 512),
    ("delta", "landsat-lena", "center", 512),
]


def api(params, tries=6):
    params = dict(params, format="json")
    url = API + "?" + urllib.parse.urlencode(params)
    last = None
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:  # noqa: BLE001
            last = e
            print(f"  [api deneme {attempt + 1}] {e}", flush=True)
            time.sleep(5 * (attempt + 1))
    raise RuntimeError(f"Commons API yanıt vermedi: {last}")


def fetch(url, tries=5):
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  [indirme deneme {attempt + 1}] {e}", flush=True)
            time.sleep(4 * (attempt + 1))
    return None


def strip_html(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()


def image_info(title, width):
    d = api({
        "action": "query", "titles": title, "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": width,
    })
    pages = d.get("query", {}).get("pages", {})
    for p in pages.values():
        if "missing" in p:
            raise RuntimeError(f"Dosya bulunamadı: {title}")
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        return {
            "title": p.get("title", title),
            "thumburl": ii.get("thumburl") or ii.get("url"),
            "descriptionurl": ii.get("descriptionurl") or "",
            "origWidth": ii.get("width"),
            "origHeight": ii.get("height"),
            "artist": strip_html(em.get("Artist", {}).get("value", "")),
            "license": strip_html(em.get("LicenseShortName", {}).get("value", "")),
            "licenseUrl": strip_html(em.get("LicenseUrl", {}).get("value", "")),
            "credit": strip_html(em.get("Credit", {}).get("value", "")),
        }
    raise RuntimeError(f"imageinfo boş: {title}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("only", nargs="*")
    args = ap.parse_args()
    only = set(args.only) if args.only else None

    mpath = OUT / "_downloads.json"
    manifest = {}
    if mpath.exists():
        try:
            manifest = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            manifest = {}

    for slug, title, width, alt in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        meta = dict(manifest.get(slug, {}))
        if dest.exists() and 3000 < dest.stat().st_size <= 176 * 1024 and not args.force and meta.get("license"):
            print(f"[atla] {slug} zaten var")
            continue
        try:
            print(f"[bilgi] {slug} <- {title}", flush=True)
            info = image_info(title, width)
            time.sleep(1.6)
            data = fetch(info["thumburl"])
            time.sleep(1.4)
            if not data:
                print(f"[HATA] {slug} indirilemedi")
                continue
            im = Image.open(io.BytesIO(data))
            if im.mode in ("RGBA", "LA", "P"):
                im = im.convert("RGBA")
                bg = Image.new("RGB", im.size, (8, 12, 20))
                bg.paste(im, mask=im.split()[-1])
                im = bg
            else:
                im = im.convert("RGB")
            if im.width > width:
                h = round(im.height * width / im.width)
                im = im.resize((width, h), Image.LANCZOS)
            # ≤180 KB hedefi: kaliteyi kademeli düşür, gerekirse yeniden ölçekle
            quality = 82
            im.save(dest, "WEBP", quality=quality, method=6)
            while dest.stat().st_size > 178 * 1024 and quality > 56:
                quality -= 4
                im.save(dest, "WEBP", quality=quality, method=6)
            while dest.stat().st_size > 178 * 1024 and im.width > 760:
                im = im.resize((round(im.width * 0.86), round(im.height * 0.86)), Image.LANCZOS)
                im.save(dest, "WEBP", quality=72, method=6)
            meta = {
                "slug": slug,
                "file": f"img/history/{slug}.webp",
                "alt": alt,
                "commonsTitle": info["title"],
                "commonsUrl": info["descriptionurl"],
                "author": info["artist"] or "Bilinmiyor",
                "license": info["license"] or "Belirsiz",
                "licenseUrl": info["licenseUrl"],
                "width": im.width,
                "height": im.height,
                "quality": quality,
                "kb": round(dest.stat().st_size / 1024, 1),
            }
            manifest[slug] = meta
            mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"  -> {dest.name} {im.width}x{im.height} {meta['kb']} KB | {meta['license']} | {meta['author'][:40]}", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug}: {e}", flush=True)

    # Lab örnekleri (kaynağı indirilmiş tarihsel/kamu malı görsellerden 512×512 kırpılır)
    smanifest = {}
    for name, src, mode, size in SAMPLE_DEFS:
        src_path = OUT / f"{src}.webp"
        if not src_path.exists():
            print(f"[uyarı] örnek {name} için kaynak yok: {src}")
            continue
        dest = SAMPLES / f"{name}.webp"
        meta = manifest.get(src, {})
        if not (dest.exists() and not args.force) or (only and name in only):
            im = Image.open(src_path).convert("RGB")
            w, h = im.size
            side = min(w, h)
            if mode == "center":
                left, top = (w - side) // 2, (h - side) // 2
                im = im.crop((left, top, left + side, top + side)).resize((size, size), Image.LANCZOS)
            else:
                im = im.resize((size, round(h * size / w)), Image.LANCZOS)
            im.save(dest, "WEBP", quality=82, method=6)
        smanifest[name] = {
            "file": f"img/samples/{name}.webp",
            "sourceSlug": src,
            "commonsTitle": meta.get("commonsTitle"),
            "commonsUrl": meta.get("commonsUrl"),
            "author": meta.get("author"),
            "license": meta.get("license"),
            "licenseUrl": meta.get("licenseUrl"),
            "width": size,
            "height": size,
            "kb": round(dest.stat().st_size / 1024, 1) if dest.exists() else None,
        }
        print(f"[örnek] {dest.name} <= {src} ({meta.get('license')})", flush=True)
    (SAMPLES / "_samples.json").write_text(json.dumps(smanifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[bitti] {len(manifest)} tarihsel görsel, {len(smanifest)} lab örneği.", flush=True)


if __name__ == "__main__":
    main()
