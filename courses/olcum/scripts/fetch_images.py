"""Tarihsel ve teknik fotoğrafları Wikimedia Commons'tan indirir, 1400 px sınırına küçültür ve WebP olarak kaydeder."""
import io
import json
import ssl
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

SSL_CTX = ssl._create_unverified_context()

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "OlcumKursu-EducationalProject/1.0 (https://t3.codes; educational use) Python-urllib"

# (slug, Commons dosya adı, hedef genişlik)
IMAGES = [
    ("galvanometer", "A moving coil galvanometer. Wellcome M0016397.jpg", 1100),
    ("weston-standard", "Weston cell illustration.jpg", 900),
    ("hp200a", "Hp200a-front-panel.JPG", 1100),
    ("tek475a", "Tektronix Oscilloscope 475A.jpg", 1200),
    ("probe", "Oscilloscope probe.jpg", 1100),
    ("tds1001b", "Tektronix TDS 1001B Oscilloscope.jpg", 1200),
    ("hp8560e", "HP-8560E-Spectrum-Analyzer 23.jpg", 1200),
    ("vna-cal", "Network Analyzer Calibration (5940499893).jpg", 1200),
    ("vna-zva40", "Netzwerkanalysator ZVA40 RSD.jpg", 1200),
    ("fluke87", "Fluke 87 multimeter.jpg", 1100),
    ("power-meter", "Metrix power meter showing voltage, curren, active power.jpg", 800),
    ("logic-analyzer", "Hewlett-Packard 1653B Logic analyzer.jpg", 1200),
    ("lisn", "Schwarzbeck NSLK 8127.jpg", 1200),
    ("bench1967", "AN-APQ-120 in test bench, 1967 - National Electronics Museum - DSC00368.JPG", 1200),
    ("pxi-chassis", "NI PXI-1033 20080915.jpg", 1100),
    ("metrolab", "Metrolab.jpg", 1200),
]


def api_imageinfo(title):
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "titles": f"File:{title}", "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": "1400", "format": "json",
    })
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
        data = json.loads(r.read().decode("utf-8"))
    page = next(iter(data["query"]["pages"].values()))
    if "imageinfo" not in page:
        raise RuntimeError(f"Commons dosyası bulunamadı: {title}")
    ii = page["imageinfo"][0]
    em = ii.get("extmetadata", {})
    meta = {
        "title": f"File:{title}",
        "page": ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(title.replace(' ', '_'))}",
        "license": em.get("LicenseShortName", {}).get("value", ""),
        "artist": em.get("Artist", {}).get("value", ""),
        "credit": em.get("Credit", {}).get("value", ""),
        "description": em.get("ImageDescription", {}).get("value", ""),
        "width": ii.get("width"),
        "height": ii.get("height"),
    }
    return ii.get("thumburl") or ii.get("url"), meta


def fetch(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(3 * (attempt + 1))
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
    for slug, filename, width in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        if dest.exists() and dest.stat().st_size > 5000 and slug in manifest:
            print(f"[atla] {slug} zaten var")
            continue
        print(f"[indir] {slug} <- {filename}", flush=True)
        try:
            img_url, meta = api_imageinfo(filename)
            data = fetch(img_url)
            if not data:
                print(f"[HATA] {slug} indirilemedi")
                continue
            im = Image.open(io.BytesIO(data)).convert("RGB")
            if im.width > min(width, 1400):
                target_w = min(width, 1400)
                im = im.resize((target_w, round(im.height * target_w / im.width)), Image.LANCZOS)
            # 180 KB sınırı için kaliteyi kademeli düşür
            q = 84
            while True:
                buf = io.BytesIO()
                im.save(buf, "WEBP", quality=q, method=6)
                if buf.tell() <= 178 * 1024 or q <= 62:
                    break
                q -= 4
            dest.write_bytes(buf.getvalue())
            manifest[slug] = {
                "file": f"img/history/{slug}.webp",
                "width": im.width,
                "height": im.height,
                "bytes": len(buf.getvalue()),
                "commons": meta["title"],
                "page": meta["page"],
                "license": meta["license"],
                "artist": meta["artist"],
            }
            print(f"  -> {dest.name} {im.width}x{im.height} {len(buf.getvalue()) // 1024} KB | {meta['license']}", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {e}")
        time.sleep(0.8)
    mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
