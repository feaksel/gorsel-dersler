"""Tarihsel gömülü sistem fotoğraflarını Wikimedia Commons'tan indirir,
WebP'ye küçültür ve lisans/atıf meta verilerini `_downloads.json` içine yazar.

Kullanım:
  py -3.12 scripts/fetch_images.py            # eksik olanları indir
  py -3.12 scripts/fetch_images.py arm1 z80   # yalnızca seçili slug'lar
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
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "GorselDerslerGomuluBot/1.0 (https://github.com/feaksel/gorsel-dersler; educational course; contact: feaksel@users.noreply.github.com) python-urllib"

# (slug, Commons dosya adı, en fazla genişlik)
IMAGES = [
    ("intel4004", "Intel C4004.jpg", 1100),
    ("z80", "Zilog Z80.jpg", 900),
    ("intel8051", "8051 microcontroller.jpg", 1100),
    ("arm1", "Acorn-ARM-Evaluation-System.jpg", 1200),
    ("pic", "Bico64 avec PICkit 2.jpg", 1200),
    ("avr", "AVR-production-demo.jpg", 1000),
    ("agc", "Apollo Guidance Computer.jpg", 1100),
    ("arduino", "Arduino Uno board.jpg", 1200),
    ("stm32f1", "Core Learning Board module Arduino STM32 F103 C8T6.jpg", 1200),
    ("stm32f4", "STM32F4 Discovery (9067299045).jpg", 720),
    ("nucleo", "Embedded World 2016, STM Nucleo 401.jpg", 1000),
    ("logic-analyzer", "Tektronix LogicAnalyzer TLA5204.jpg", 1024),
    ("oscilloscope", "Modern Digital Oscilloscope.jpg", 1200),
    ("jtag", "JTAG LOGIC ANALYZER.png", 814),
    ("esp32c3", "ESP32-C3 RISC-V NodeMCU board.jpg", 1000),
    ("riscv", "SiFive HiFive1 (31575892674).png", 1200),
    ("robot-arm", "Comau robotics.jpg", 1200),
    ("drone", "Quadcopter Bottom Removed.jpg", 1200),
    ("breadboard", "Breadboard.jpg", 1100),
    ("smartcard", "SmartCardChip-2014.jpg", 826),
]


def api(titles):
    params = {
        "action": "query",
        "titles": "|".join("File:" + t for t in titles),
        "prop": "imageinfo",
        "iiprop": "url|extmetadata|size",
        "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:  # noqa: BLE001
            print(f"  API deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(6 * (attempt + 1))
    return None


def clean_html(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()


def fetch_meta(titles):
    out = {}
    for i in range(0, len(titles), 10):
        data = api(titles[i : i + 10])
        if not data or "query" not in data:
            continue
        for p in data["query"]["pages"].values():
            if "missing" in p:
                print(f"[UYARI] Commons dosyası bulunamadı: {p['title']}", flush=True)
                continue
            ii = p["imageinfo"][0]
            em = ii.get("extmetadata", {})
            out[p["title"]] = {
                "title": p["title"].replace("File:", ""),
                "page": ii.get("descriptionurl", ""),
                "url": ii["url"].split("?")[0],
                "author": clean_html(em.get("Artist", {}).get("value", "")) or "Wikimedia Commons",
                "license": em.get("LicenseShortName", {}).get("value", "?"),
                "licenseUrl": em.get("LicenseUrl", {}).get("value", ""),
                "description": clean_html(em.get("ImageDescription", {}).get("value", ""))[:220],
            }
        time.sleep(3.0)
    return out


def fetch_bytes(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  indirme deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(4 * (attempt + 1))
    return None


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    wanted = [x for x in IMAGES if not only or x[0] in only]
    meta = fetch_meta([x[1] for x in wanted])
    mpath = OUT / "_downloads.json"
    manifest = {}
    if mpath.exists():
        try:
            manifest = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            manifest = {}
    for slug, filename, max_w in wanted:
        info = meta.get("File:" + filename)
        if not info:
            print(f"[HATA] meta yok: {slug} ({filename})", flush=True)
            continue
        dest = OUT / f"{slug}.webp"
        entry = {
            "file": f"img/history/{slug}.webp",
            "commonsTitle": info["title"],
            "commonsPage": info["page"],
            "sourceUrl": info["url"],
            "author": info["author"],
            "license": info["license"],
            "licenseUrl": info["licenseUrl"],
            "description": info["description"],
        }
        if dest.exists() and dest.stat().st_size > 5000 and not only:
            with Image.open(dest) as im:
                entry["width"], entry["height"] = im.size
            manifest[slug] = entry
            print(f"[atla] {slug} zaten var ({entry['width']}x{entry['height']})", flush=True)
            continue
        print(f"[indir] {slug} <- {info['url']}", flush=True)
        data = fetch_bytes(info["url"])
        time.sleep(1.5)
        if not data:
            print(f"[HATA] {slug} indirilemedi", flush=True)
            continue
        try:
            im = Image.open(io.BytesIO(data)).convert("RGB")
            if im.width > max_w:
                im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
            im.save(dest, "WEBP", quality=84, method=6)
            entry["width"], entry["height"] = im.size
            entry["bytes"] = dest.stat().st_size
            manifest[slug] = entry
            print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB | {info['license']}", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {e}", flush=True)
    ordered = {k: manifest[k] for k in sorted(manifest)}
    mpath.write_text(json.dumps(ordered, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[bitti] {len(ordered)} fotoğraf meta verisi → {mpath.name}", flush=True)


if __name__ == "__main__":
    main()
