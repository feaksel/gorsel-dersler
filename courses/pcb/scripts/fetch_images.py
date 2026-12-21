"""Wikimedia Commons'tan gerçek PCB arşiv fotoğraflarını indirir, WebP'ye küçültür ve
lisans/atıf meta verilerini `public/img/history/_downloads.json` içine yazar.

Kullanım:
  py -3.12 scripts/fetch_images.py            # eksik olanları indir
  py -3.12 scripts/fetch_images.py --force    # hepsini yeniden indir
  py -3.12 scripts/fetch_images.py slug1 slug2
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

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:  # noqa: BLE001
    pass

SSL_CTX = ssl._create_unverified_context()
OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanPCBYe-EducationalProject/1.0 (https://t3.codes; educational use) Python-urllib"
API = "https://commons.wikimedia.org/w/api.php"

# İzin verilen lisanslar (PD / CC0 / CC BY / CC BY-SA)
ALLOWED = ("public domain", "cc0", "cc by", "cc by-sa", "pd")
MAX_W = 1400
MAX_KB = 180

# (slug, Commons dosya başlığı, konu)
IMAGES = [
    ("breadboard", "File:Breadboard.png", "Lehim gerektirmeyen breadboard prototip tahtası"),
    ("radio-pcb", "File:Arvin Eight Transistor 64R38 Radio printed circuit board.jpg", "Tek taraflı baskılı devre: Arvin 64R38 radyo kartı"),
    ("pth-cross-section", "File:Cross-section of PCB pins, magnification x50.jpg", "Kaplı geçiş deliklerinin (PTH) 50× kesit mikrografı"),
    ("pth-holes", "File:Plated-through holes on an electronic circuit board.jpg", "Elektronik kart üzerinde kaplı geçiş delikleri"),
    ("pcb-cross-section", "File:Microscopic observation of PCB component cross-section.jpg", "Çok katmanlı PCB ve bileşen kesiti mikrografı"),
    ("multilayer-8l", "File:Multi Layer Baord 8Layers Immersion Gold.jpg", "8 katmanlı, altın kaplama (ENIG) çok katmanlı kart"),
    ("arcade-pcb", "File:Pitfall II printed circuit board.jpg", "Pitfall II oyun kartuşu baskılı devresi"),
    ("soldering-0805", "File:Soldering a 0805.jpg", "0805 SMD bileşeninin elle lehimlenmesi"),
    ("smt-reels", "File:Surface mount electronic parts on reels.agr.jpg", "Dizgi makinesi için SMD bileşen makaraları"),
    ("solder-paste", "File:Solder Paste Printed on a PCB.jpg", "Şablonla PCB'ye lehim pastası baskısı"),
    ("motherboard", "File:Computer motherboard 2.jpg", "Modern bilgisayar anakartı"),
    ("eda-layout", "File:Horizon EDA Finished PCB Layout.png", "EDA yazılımında tamamlanmış PCB yerleşimi"),
    ("bga-balls", "File:BGA (ball grid array).jpg", "BGA kılıfının lehim topu dizisi"),
    ("flex-pcb", "File:Nikon D90 - Flexible circuit board with buttons-1761.jpg", "Esnek baskılı devre (FPC)"),
    ("rf-board", "File:Panasonic RF-D10 - board 2-8583.jpg", "RF alıcı kartı"),
    ("power-board", "File:Marantz SD-60 power supply board 01.jpg", "Güç kaynağı kartı"),
    ("factory-1973", "File:Salora electronics factory in Salo, in South-Western Finland, in 1973 (JOKAVKH2E09-4).tif", "Salora elektronik fabrikası, Salo, Finlandiya (1973)"),
    ("oscilloscope", "File:Digital oscilloscope in use.jpg", "Kullanım halinde dijital osiloskop"),
    ("soldering-iron", "File:Soldering iron in holder.jpg", "Havya ve standı"),
    ("fab-plating", "File:PCB copper layer electroplating machine.jpg", "PCB bakır katmanı elektrokaplama makinesi"),
    ("milled-pcb", "File:Milled PCB.JPG", "Masaüstü freze ile üretilmiş prototip PCB"),
    ("eagle-schematic", "File:Eagle schematic capture.png", "Eagle şema yakalama ekranı"),
    ("pcb-bare", "File:RS 42471-12 PCB.jpg", "Boş (çıplak) baskılı devre kartı"),
]


def strip_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = re.sub(r"\s+", " ", s)
    return s.strip()


def api_get(title: str):
    params = {
        "action": "query", "titles": title, "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": str(MAX_W), "format": "json",
    }
    url = f"{API}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
        return json.loads(r.read().decode("utf-8"))


def fetch(url: str, retries: int = 3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(2.5 * (attempt + 1))
    return None


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    force = "--force" in sys.argv
    only = set(args) if args else None
    meta_path = OUT / "_downloads.json"
    meta = {}
    if meta_path.exists():
        try:
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            meta = {}
    for slug, title, subject in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        if dest.exists() and dest.stat().st_size > 5000 and not force and slug in meta:
            print(f"[atla] {slug}")
            continue
        print(f"[api] {slug} ← {title}", flush=True)
        try:
            data = api_get(title)
        except Exception as e:  # noqa: BLE001
            print(f"  [HATA] API: {e}")
            continue
        pages = data.get("query", {}).get("pages", {})
        page = next(iter(pages.values()), None)
        ii = (page or {}).get("imageinfo", [None])[0]
        if not ii or "missing" in page:
            print(f"  [HATA] dosya bulunamadı: {title}")
            continue
        md = ii.get("extmetadata", {})
        lic = strip_html(md.get("LicenseShortName", {}).get("value", ""))
        lic_l = lic.lower()
        if not any(k in lic_l for k in ALLOWED) or "nc" in lic_l or "nd" in lic_l:
            print(f"  [RED] lisans uygun değil: {lic}")
            continue
        author = strip_html(md.get("Artist", {}).get("value", "")) or "Wikimedia Commons"
        credit = strip_html(md.get("Credit", {}).get("value", ""))
        desc = strip_html(md.get("ImageDescription", {}).get("value", ""))
        lic_url = strip_html(md.get("LicenseUrl", {}).get("value", ""))
        src_url = ii.get("thumburl") or ii["url"]
        print(f"  indiriliyor ({ii.get('width')}×{ii.get('height')}, {lic})…", flush=True)
        raw = fetch(src_url)
        time.sleep(0.8)
        if not raw:
            print("  [HATA] indirilemedi")
            continue
        try:
            im = Image.open(io.BytesIO(raw))
            if im.mode in ("RGBA", "LA", "P"):
                bg = Image.new("RGB", im.size, (8, 12, 20))
                im2 = im.convert("RGBA")
                bg.paste(im2, mask=im2.split()[-1])
                im = bg
            else:
                im = im.convert("RGB")
            if max(im.width, im.height) > MAX_W:
                scale = MAX_W / max(im.width, im.height)
                im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
            q = 84
            out_bytes = None
            work = im
            while True:
                buf = io.BytesIO()
                work.save(buf, "WEBP", quality=q, method=6)
                out_bytes = buf.getvalue()
                if len(out_bytes) <= MAX_KB * 1024 or (q <= 58 and max(work.size) <= 760):
                    break
                if q > 58:
                    q -= 4
                else:
                    work = work.resize((round(work.width * 0.86), round(work.height * 0.86)), Image.LANCZOS)
                    q = 72
            im = work
            dest.write_bytes(out_bytes)
            meta[slug] = {
                "file": f"img/history/{slug}.webp",
                "subject": subject,
                "commonsTitle": title,
                "sourcePage": f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}",
                "originalUrl": ii.get("url"),
                "author": author,
                "credit": credit,
                "license": lic,
                "licenseUrl": lic_url,
                "description": desc[:400],
                "width": im.width,
                "height": im.height,
                "bytes": len(out_bytes),
                "quality": q,
                "retrieved": "2026-12-18",
            }
            meta_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"  -> {dest.name} {im.width}×{im.height} {len(out_bytes)//1024} KB (q={q})")
        except Exception as e:  # noqa: BLE001
            print(f"  [HATA] işlenemedi: {e}")
    ok = sum(1 for k in meta if (OUT / f"{k}.webp").exists())
    print(f"\n[özet] {ok} fotoğraf hazır → {OUT}")


if __name__ == "__main__":
    main()
