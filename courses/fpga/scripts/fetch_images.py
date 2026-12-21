"""Wikimedia Commons'tan gerçek tarihsel fotoğrafları indirir, lisanslarını doğrular,
WebP olarak küçültür ve atıf meta verilerini public/img/history/_downloads.json içine yazar.

Kullanım (Pillow kurulu Python ile):
    py -3.12 scripts/fetch_images.py            # eksikleri indir
    py -3.12 scripts/fetch_images.py --force    # hepsini yeniden indir
    py -3.12 scripts/fetch_images.py relay ttl  # yalnızca seçili slug'lar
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
UA = "GorselDerslerFpga/1.0 (educational; https://github.com/feaksel/gorsel-dersler) Python-urllib"

# (slug, Commons dosya adı (File: olmadan), hedef genişlik)
IMAGES = [
    ("relay", "AZ7 small-signal relay, ca.1985 - bottom.jpg", 1000),
    ("vacuum-tube", "Triodes-IMG 6999.jpg", 1000),
    ("eniac", "ENIAC-changing a tube.jpg", 1000),
    ("transistor", "Replica-of-first-transistor.jpg", 900),
    ("ttl", "74LS00.jpg", 1000),
    ("gal", "AE National Semiconductor B9212 GAL16V8QS-25QNC c AST91237217-001B AD.jpg", 860),
    ("intel4004", "Intel 4004 open.jpg", 1000),
    ("intel4004-layout", "Chip layout from the development phase of the Intel 4004 from 1971, the first microprocessor of the world (cropped and edited image).jpg", 1000),
    ("xc2018", "Xilinx XC2018 LCA.jpg", 700),
    ("altera-fpga", "Cisco Systems 3800 Series Server - Altera ACEX EP1K50FC256-1.jpg", 1000),
    ("zedboard", "Embedded World 2014 Xilinx ZedBoard Developer Board.jpg", 1100),
    ("fpga-module", "Embedded World 2014 Enclustra FPGA.jpg", 900),
    ("hifive1", "SiFive HiFive1 (31575892674).png", 1100),
    ("nanofront", "Sipeed Nano front.jpg", 1100),
    ("licheerv", "LicheeRV Dock.jpg", 1000),
    ("tangnano", "Sipeed Tang Nano 9K FPGA.jpg", 1000),
]

ALLOWED = re.compile(r"^(CC0|Public domain|PD|CC BY( [0-9.]+)?|CC BY-SA( [0-9.]+)?( [a-z]{2})?)$", re.I)


def strip_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = s.replace("&amp;", "&").replace("&nbsp;", " ").replace("&#160;", " ")
    return re.sub(r"\s+", " ", s).strip()


def api(params: dict) -> dict:
    params = {**params, "action": "query", "format": "json"}
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
        return json.load(r)


def fetch(url: str, retries: int = 4) -> bytes | None:
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as exc:  # noqa: BLE001
            print(f"  indirme denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(2.5 * (attempt + 1))
    return None


def info_for(title: str, width: int) -> dict | None:
    d = api({
        "titles": "File:" + title,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata|size",
        "iiurlwidth": str(width),
    })
    pages = (d.get("query") or {}).get("pages") or {}
    page = next(iter(pages.values()), None)
    if not page or "imageinfo" not in page:
        return None
    ii = page["imageinfo"][0]
    em = ii.get("extmetadata") or {}
    def meta(key):
        return strip_html((em.get(key) or {}).get("value", ""))
    license_short = meta("LicenseShortName")
    if not ALLOWED.match(license_short):
        raise RuntimeError(f"İzin verilmeyen lisans: {license_short} ({title})")
    return {
        "commonsTitle": page.get("title", "File:" + title),
        "commonsPage": ii.get("descriptionurl", ""),
        "originalUrl": ii.get("url", ""),
        "thumbUrl": ii.get("thumburl") or ii.get("url", ""),
        "author": meta("Artist") or "Bilinmiyor",
        "license": license_short,
        "licenseUrl": meta("LicenseUrl"),
        "description": re.sub(r"\s+", " ", meta("ImageDescription"))[:240],
        "credit": meta("Credit")[:160],
        "date": meta("DateTimeOriginal")[:60],
        "sourceWidth": ii.get("width"),
        "sourceHeight": ii.get("height"),
    }


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    force = "--force" in sys.argv
    only = set(args) if args else None
    meta_path = OUT / "_downloads.json"
    old = {}
    if meta_path.exists():
        try:
            old = json.loads(meta_path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            old = {}
    failed = []
    for slug, title, width in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        if dest.exists() and dest.stat().st_size > 4000 and not force and slug in old:
            print(f"[atla] {slug} ({dest.stat().st_size // 1024} KB)")
            continue
        print(f"[indir] {slug} <- File:{title}", flush=True)
        try:
            info = info_for(title, width + 80)
        except Exception as exc:  # noqa: BLE001
            print(f"  [HATA] meta: {exc}", flush=True)
            failed.append(slug)
            continue
        if not info:
            print("  [HATA] dosya bulunamadı", flush=True)
            failed.append(slug)
            continue
        data = fetch(info["thumbUrl"]) or fetch(info["originalUrl"])
        time.sleep(1.0)
        if not data:
            print("  [HATA] görsel indirilemedi", flush=True)
            failed.append(slug)
            continue
        try:
            im = Image.open(io.BytesIO(data))
            if im.mode in ("RGBA", "LA", "P"):
                im = im.convert("RGBA")
                bg = Image.new("RGB", im.size, (10, 15, 26))
                bg.paste(im, mask=im.split()[-1])
                im = bg
            else:
                im = im.convert("RGB")
            if im.width > width:
                h = round(im.height * width / im.width)
                im = im.resize((width, h), Image.LANCZOS)
            quality = 82
            while True:
                buf = io.BytesIO()
                im.save(buf, "WEBP", quality=quality, method=6)
                if len(buf.getvalue()) <= 175 * 1024 or quality <= 46:
                    break
                quality -= 5
            dest.write_bytes(buf.getvalue())
            rec = {
                "file": f"img/history/{slug}.webp",
                "width": im.width,
                "height": im.height,
                "bytes": dest.stat().st_size,
                "quality": quality,
                **{k: info[k] for k in ("commonsTitle", "commonsPage", "author", "license", "licenseUrl", "description", "credit", "date")},
            }
            old[slug] = rec
            meta_path.write_text(json.dumps(old, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB · {info['license']} · {info['author'][:50]}", flush=True)
        except Exception as exc:  # noqa: BLE001
            print(f"  [HATA] işlenemedi: {exc}", flush=True)
            failed.append(slug)
    print(f"\n[bitti] {len(old)} kayıt; başarısız: {failed or 'yok'}")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()

