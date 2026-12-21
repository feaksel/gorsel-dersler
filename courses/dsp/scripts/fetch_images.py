"""Wikimedia Commons'tan tarihsel DSP fotoğraflarını indirir, WebP'ye küçültür.

Kullanım: py -3.12 scripts/fetch_images.py [slug ...]
Çıktı: public/img/history/<slug>.webp + _downloads.json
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
UA = "GorselDerslerDSP/1.0 (https://github.com/feaksel/gorsel-dersler; educational) Python-urllib"

# (slug, Commons dosya başlığı, hedef genişlik)
IMAGES = [
    ("fourier", "File:Fourier2_-_restoration1.jpg", 760),
    ("nyquist", "File:Harry_Nyquist_minnessten.jpg", 900),
    ("shannon", "File:C.E._Shannon._Tekniska_museet_43069_(2x3_crop).jpg", 760),
    ("hartley", "File:Hartley_ralph-vinton-lyon-001.jpg", 700),
    ("kalman", "File:Rudolf_Kalman.jpg", 640),
    ("tms32020", "File:KL_TI_TMS32020.jpg", 900),
    ("dsp32010", "File:GI_DSP32010_die.JPG", 1000),
    ("dsp-chip", "File:Digital_Signal_Processor_9997.jpg", 1100),
    ("dsp-guitar", "File:Digital_signal_processor_chip_Texas_Instruments_TMS320_built_into_a_guitar_effects_processor_(cropped).jpg", 900),
    ("oscilloscope", "File:Tektronix_Oscilloscope_475A.jpg", 1100),
    ("spectrum-analyzer", "File:Spectrum_analyzer_at_868.8_MHz.jpg", 1100),
    ("rohde-spectrum", "File:Spektrumanalysator_FSL_von_Rohde_%26_Schwarz.jpg", 800),
    ("rtl-sdr", "File:Rtl-sdr.jpg", 1000),
    ("sdr-dongle", "File:DVB-T_USB_dongle_with_RTL2832U_and_R820T_(cropped).jpg", 900),
    ("funcube", "File:FUNcube_Dongle_Pro.jpg", 1000),
    ("perseus", "File:Perseus_SDR_receiver.jpg", 800),
    ("rad1o", "File:Rad1o_(2).jpg", 1000),
    ("usb-sdr", "File:USB-SDR-stick.jpg", 900),
    ("nokia-1011", "File:Nokia_1011.jpg", 700),
    ("compact-disc", "File:Compact_Disc.jpg", 900),
]


def api_metadata(titles):
    params = {
        "action": "query", "titles": "|".join(titles),
        "prop": "imageinfo", "iiprop": "url|size|extmetadata", "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for attempt in range(6):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
                data = json.loads(r.read())
            out = {}
            for p in data.get("query", {}).get("pages", {}).values():
                ii = (p.get("imageinfo") or [None])[0]
                if not ii:
                    continue
                em = ii.get("extmetadata", {})
                artist = re.sub(r"<[^>]+>", "", em.get("Artist", {}).get("value", "")).strip()
                artist = re.sub(r"\s+", " ", artist)[:120] or "Bilinmiyor"
                out[p["title"]] = {
                    "url": ii.get("url", "").split("?")[0],
                    "page": ii.get("descriptionurl", ""),
                    "license": em.get("LicenseShortName", {}).get("value", "?"),
                    "artist": artist,
                    "width": ii.get("width"), "height": ii.get("height"),
                }
            return out
        except Exception as e:  # noqa: BLE001
            print(f"  [api retry {attempt + 1}] {e}", flush=True)
            time.sleep(8 * (attempt + 1))
    return {}


def fetch(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  [indirme {attempt + 1}] {e}", flush=True)
            time.sleep(4 * (attempt + 1))
    return None


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    mpath = OUT / "_downloads.json"
    meta_all = {}
    if mpath.exists():
        try:
            meta_all = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            meta_all = {}
    selected = [im for im in IMAGES if not only or im[0] in only]
    # API başlıkları normalize etmek için parça parça sorgula
    api = {}
    for i in range(0, len(selected), 8):
        chunk = selected[i:i + 8]
        api.update(api_metadata([c[1] for c in chunk]))
        time.sleep(1.5)
    by_norm = {}
    for t, m in api.items():
        by_norm[t.replace("_", " ").lower()] = m

    for slug, title, width in selected:
        dest = OUT / f"{slug}.webp"
        meta = by_norm.get(title.replace("_", " ").lower()) or api.get(title)
        if meta is None:
            # API'de başlık biçimi farklıysa eşleştir
            for k, v in api.items():
                if k.replace("_", " ") == title.replace("_", " "):
                    meta = v
                    break
        if not meta:
            print(f"[HATA] {slug}: metadata yok ({title})", flush=True)
            continue
        lic = meta["license"]
        if not re.search(r"public domain|cc0|cc by|pd", lic, re.I) or re.search(r"\bNC\b|\bND\b", lic):
            print(f"[ATLA] {slug}: lisans uygun değil ({lic})", flush=True)
            continue
        if dest.exists() and dest.stat().st_size > 5000 and only is None:
            # Mevcut dosyayı koru, meta güncelle
            pass
        else:
            print(f"[indir] {slug} <- {title}", flush=True)
            data = fetch(meta["url"])
            if not data:
                print(f"[HATA] {slug}: indirilemedi", flush=True)
                continue
            try:
                im = Image.open(io.BytesIO(data)).convert("RGB")
                if im.width > width:
                    h = round(im.height * width / im.width)
                    im = im.resize((width, h), Image.LANCZOS)
                # 180 KB sınırı için kaliteyi kademeli düşür
                q = 84
                while True:
                    buf = io.BytesIO()
                    im.save(buf, "WEBP", quality=q, method=6)
                    if buf.tell() <= 180 * 1024 or q <= 58:
                        break
                    q -= 4
                dest.write_bytes(buf.getvalue())
                print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB q={q}", flush=True)
            except Exception as e:  # noqa: BLE001
                print(f"[HATA] {slug}: işlenemedi {e}", flush=True)
                continue
            time.sleep(1.0)
        meta_all[slug] = {
            "file": f"img/history/{slug}.webp",
            "title": title,
            "commonsUrl": meta["page"],
            "imageUrl": meta["url"],
            "license": lic,
            "artist": meta["artist"],
            "sourceWidth": meta["width"], "sourceHeight": meta["height"],
        }
    mpath.write_text(json.dumps(meta_all, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
