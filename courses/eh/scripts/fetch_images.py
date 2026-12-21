"""Tarihsel ve teknik görselleri Wikimedia Commons'tan indirir, WebP'ye küçültür.

Kaynak: Commons API (imageinfo + extmetadata). Yalnızca PD / CC0 / CC BY / CC BY-SA
lisanslı dosyalar listelenmiştir. Küçük görsellerde (≤1400 px) orijinal kullanılır.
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
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:  # noqa: BLE001
    pass

SSL_CTX = ssl._create_unverified_context()
OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanElektronikHarbe-EducationalProject/1.0 (educational use; Python-urllib)"

API = "https://commons.wikimedia.org/w/api.php"

# (slug, Commons dosya adı, hedef genişlik)
IMAGES = [
    ("chain-home-rye", "File:Chain Home radar station, Rye - geograph.org.uk - 307048.jpg", 1200),
    ("chain-home-mast", "File:Chain Home Radar Mast - geograph.org.uk - 3221459.jpg", 1200),
    ("watson-watt", "File:Robert Watson-Watt.jpg", 900),
    ("waaf-plotter", "File:WAAF radar operator Denise Miley plotting aircraft on a cathode ray tube in the Receiver Room at Bawdsey 'Chain Home' station, May 1945. CH15332.jpg", 1400),
    ("waaf-operations-room", "File:WAAF plotters at work in the Operations Room at No. 11 Group HQ at Uxbridge in Middlesex, 1942. CH7698.jpg", 1400),
    ("lancaster-window", "File:Window - Lancaster Dropping Window.jpg", 1200),
    ("raf-window", "File:RAF \"Window\" radar countermeasures.jpg", 1200),
    ("spo15-rwr", "File:Ту-22М СПО-15.jpg", 1000),
    ("ea18g-sunrise", "File:EA-18G at sunrise.jpg", 1400),
    ("ea6b-prowlers", "File:Grumman EA-6B Prowlers of VAQ-139 in flight, in 2004 (6640863).jpg", 1400),
    ("e3-sentry", "File:Boeing E-3 Sentry 000629-F-0966E-006.jpg", 1400),
    ("spy1-antenna", "File:USS Antietam-AN-SPY-1 Antenna.JPG", 1400),
    ("arleigh-burke", "File:USS Arleigh Burke (DDG 51) steams through the Mediterranean Sea.jpg", 1400),
    ("apg63-radar", "File:AN-APG-63, view 2, X-band pulse-doppler radar, Hughes Aircraft, 1973 - National Electronics Museum - DSC00398.JPG", 1400),
    ("uttam-aesa", "File:Uttam AESA radar on display at Aero India 2019.jpg", 1400),
    ("f16-flares", "File:F-16 releases four flares.jpg", 1400),
    ("spectrum-analyzer", "File:A modern real time spectrum analyzer.jpg", 1400),
    ("dmsp-satellite", "File:DMSP Satellite arrives at SMC (4052047).jpeg", 1400),
    ("signal-generator", "File:General Radio signal generator 805-C.jpg", 1200),
]


def clean_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = s.replace("&amp;", "&").replace("&quot;", '"').replace("&#039;", "'").replace("&nbsp;", " ")
    return re.sub(r"\s+", " ", s).strip()


def get_json(url: str, retries: int = 8):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
                raw = r.read().decode("utf-8")
            if raw.lstrip().startswith("{"):
                data = json.loads(raw)
                if "error" not in data:
                    return data
                print(f"    API hatası: {data['error'].get('code')}", flush=True)
            else:
                print(f"    API meşgul (deneme {attempt + 1})", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"    API istisnası (deneme {attempt + 1}): {e}", flush=True)
        time.sleep(3.5 + attempt * 2.0)
    return None


def fetch_bytes(url: str, retries: int = 5):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"    indirme hatası (deneme {attempt + 1}): {e}", flush=True)
            time.sleep(3.0 * (attempt + 1))
    return None


def fetch_meta(filename: str):
    params = {
        "action": "query", "format": "json", "prop": "imageinfo",
        "iiprop": "url|size|extmetadata|mime", "iiurlwidth": "1400",
        "titles": filename,
    }
    url = API + "?" + urllib.parse.urlencode(params)
    data = get_json(url)
    if not data:
        return None
    pages = data.get("query", {}).get("pages", {})
    for page in pages.values():
        ii = page.get("imageinfo", [{}])[0]
        if ii:
            return page.get("title", filename), ii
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

    for slug, filename, target_w in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        print(f"[{slug}] {filename}", flush=True)
        got = fetch_meta(filename)
        time.sleep(1.4)
        if not got:
            print(f"  [HATA] meta alınamadı: {slug}", flush=True)
            continue
        title, ii = got
        md = ii.get("extmetadata", {})
        author = clean_html(md.get("Artist", {}).get("value", "Bilinmiyor")) or "Bilinmiyor"
        license_name = md.get("LicenseShortName", {}).get("value", "?")
        license_url = md.get("LicenseUrl", {}).get("value", "")
        credit = clean_html(md.get("Credit", {}).get("value", ""))
        desc = clean_html(md.get("ImageDescription", {}).get("value", ""))[:320]
        commons_page = ii.get("descriptionurl", "")
        width = int(ii.get("width", 0)); height = int(ii.get("height", 0))

        if not dest.exists() or dest.stat().st_size < 5000 or only:
            src = ii.get("thumburl") or ii.get("url")
            data = fetch_bytes(src)
            time.sleep(0.8)
            if not data and ii.get("thumburl"):
                data = fetch_bytes(ii.get("url"))
            if not data:
                print(f"  [HATA] indirilemedi: {slug}", flush=True)
                continue
            try:
                im = Image.open(io.BytesIO(data))
                if im.mode in ("RGBA", "LA", "P"):
                    im = im.convert("RGB")
                else:
                    im = im.convert("RGB")
                if im.width > target_w:
                    nh = round(im.height * target_w / im.width)
                    im = im.resize((target_w, nh), Image.LANCZOS)
                if im.width > 1400:
                    nh = round(im.height * 1400 / im.width)
                    im = im.resize((1400, nh), Image.LANCZOS)
                q = 84
                for _ in range(14):
                    buf = io.BytesIO()
                    im.save(buf, "WEBP", quality=q, method=6)
                    if buf.tell() <= 175 * 1024:
                        break
                    if q > 58:
                        q -= 6
                    else:
                        # Hâlâ büyükse boyutu kademeli küçült
                        im = im.resize((round(im.width * 0.86), round(im.height * 0.86)), Image.LANCZOS)
                        q = 72
                dest.write_bytes(buf.getvalue())
                print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB (q={q}, lisans={license_name})", flush=True)
            except Exception as e:  # noqa: BLE001
                print(f"  [HATA] işlenemedi {slug}: {e}", flush=True)
                continue
        else:
            print("  [atla] mevcut", flush=True)

        try:
            w_now, h_now = Image.open(dest).size
        except Exception:  # noqa: BLE001
            w_now, h_now = width, height
        manifest[slug] = {
            "slug": slug,
            "file": f"img/history/{slug}.webp",
            "commonsTitle": title,
            "commonsUrl": commons_page,
            "originalUrl": ii.get("url", ""),
            "author": author,
            "license": license_name,
            "licenseUrl": license_url,
            "credit": credit,
            "description": desc,
            "originalWidth": width,
            "originalHeight": height,
            "width": w_now,
            "height": h_now,
            "bytes": dest.stat().st_size if dest.exists() else 0,
        }
        mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        time.sleep(1.2)

    total = sum(1 for v in manifest.values() if v.get("bytes", 0) > 5000)
    print(f"\n[özet] {total} fotoğraf hazır → {mpath}")


if __name__ == "__main__":
    main()
