"""Tarihsel ve teknik fotoğrafları Wikimedia Commons'tan indirir, WebP'ye küçültür.

- Kaynak: Commons API (toplu imageinfo + extmetadata); yalnızca PD / CC0 / CC BY / CC BY-SA lisansları.
- Çıktı: public/img/history/<slug>.webp (en uzun kenar ≤ 1200 px, ≤ 180 KB) + _downloads.json
- Kullanım: py -3.12 scripts/fetch_images.py [slug ...]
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
OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanBelirsizlige-EducationalProject/1.0 (https://github.com/feaksel/gorsel-dersler; educational use) Python-urllib"
API = "https://commons.wikimedia.org/w/api.php"

ALLOWED = re.compile(r"^(Public domain|PD|CC0|CC BY(?:-SA)?\s*\d(?:\.\d)?(?:\s+[A-Z]{2,3})?|CC BY(?:-SA)?)$", re.I)

# (slug, Commons dosya başlığı, hedef en uzun kenar)
IMAGES = [
    ("gauss", "File:Carl Friedrich Gauss 1840 by Jensen.jpg", 900),
    ("laplace", "File:Pierre-Simon, marquis de Laplace (1745-1827) - Guérin.jpg", 900),
    ("ceres", "File:Ceres RC3 - Haulani Crater (22381131691) (cropped).jpg", 1000),
    ("galton", "File:Galton box.jpg", 900),
    ("kolmogorov", "File:Andrey Kolmogorov.jpg", 720),
    ("eniac", "File:Glen Beck and Betty Snyder program the ENIAC in building 328 at the Ballistic Research Laboratory.jpg", 1100),
    ("ulam", "File:Stanislaw Ulam ID badge.png", 720),
    ("kalman", "File:Rudolf Kalman.jpg", 720),
    ("apollo-imu", "File:Inertial Measurement Unit, Apollo Guidance and Navigation System, fabricated for vibration testing, 1961-1966, view 1 - MIT Museum - Cambridge, MA - DSC09135.jpg", 1100),
    ("apollo-agc", "File:Apollo Guidance Computer (AGC).jpg", 1100),
    ("gyrocompass", "File:Algonquin gyro compass2.jpg", 1100),
    ("accel-mems", "File:FreescaleSemiconductor 3-Axis-MEMS-Accelerometer MMA8452Q 10953-01b.jpg", 720),
    ("navstar", "File:Navstar-2F.jpg", 1100),
    ("dsn", "File:Goldstone Deep Space Communication Complex - GPN-2000-000506.jpg", 1100),
    ("radome", "File:NEXRAD radar dome.jpg", 1100),
    ("phased-array", "File:PAVE PAWS Radar Site at Cape Cod AFS.jpg", 1100),
    ("waymo", "File:Waymo self-driving car front view.gk.jpg", 1100),
    ("gnss-antenna", "File:GNSS antenna.jpg", 1000),
    ("rtk-receiver", "File:Trimble GNSS Messausrüstung R980 Empfänger.jpg", 1000),
    ("flight-test", "File:NASA's F-15B carrying thermal insulation foam on its flight test fixture is shadowed by a NASA F-18B chase aircraft during a LIFT experiment research flight (EC05-0030-10).jpg", 1100),
]


def api_get(params, retries=4):
    url = API + "?" + urllib.parse.urlencode(params)
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=40, context=SSL_CTX) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as exc:  # noqa: BLE001
            print(f"  API denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(3 * (attempt + 1))
    return None


def fetch_image(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as exc:  # noqa: BLE001
            print(f"  İndirme denemesi {attempt + 1} başarısız: {exc}", flush=True)
            time.sleep(3 * (attempt + 1))
    return None


def plain(html):
    txt = re.sub(r"<[^>]+>", " ", html or "")
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def to_webp(data, dest: Path, max_dim: int):
    im = Image.open(io.BytesIO(data)).convert("RGB")
    if max(im.size) > max_dim:
        scale = max_dim / max(im.size)
        im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    quality = 84
    while True:
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=quality, method=6)
        if buf.tell() <= 170 * 1024 or quality <= 58:
            break
        quality -= 5
    dest.write_bytes(buf.getvalue())
    return im.size, buf.tell(), quality


def main():
    only = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    manifest_path = OUT / "_downloads.json"
    old = {}
    if manifest_path.exists():
        try:
            old = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            old = {}
    manifest = dict(old)

    items = [it for it in IMAGES if not only or it[0] in only]
    # Toplu API sorgusu (rate-limit dostu)
    title_to_meta = {}
    for i in range(0, len(items), 10):
        batch = items[i:i + 10]
        titles = "|".join(t for _, t, _ in batch)
        data = api_get({
            "action": "query",
            "titles": titles,
            "prop": "imageinfo",
            "iiprop": "url|extmetadata|size|mime",
            "iiurlwidth": 1200,
            "redirects": 1,
            "format": "json",
        })
        if data:
            norm_map = {n["from"]: n["to"] for n in data.get("query", {}).get("normalized", [])}
            redir_map = {r["from"]: r["to"] for r in data.get("query", {}).get("redirects", [])}
            pages = data.get("query", {}).get("pages", {})
            by_title = {p.get("title"): p for p in pages.values() if p.get("title")}
            for slug, orig_title, _ in batch:
                t1 = norm_map.get(orig_title, orig_title)
                t2 = redir_map.get(t1, t1)
                if t2 in by_title:
                    title_to_meta[slug] = by_title[t2]
        time.sleep(2.0)

    for slug, title, max_dim in items:
        dest = OUT / f"{slug}.webp"
        page = title_to_meta.get(slug)
        if not page or page.get("missing") is not None:
            print(f"[HATA] {slug}: dosya bulunamadı ({title})")
            continue
        ii = (page.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        license_name = plain(em.get("LicenseShortName", {}).get("value", ""))
        artist = plain(em.get("Artist", {}).get("value", "")) or "Bilinmiyor"
        credit = plain(em.get("Credit", {}).get("value", ""))
        desc = plain(em.get("ImageDescription", {}).get("value", ""))
        license_url = em.get("LicenseUrl", {}).get("value", "")
        if not ALLOWED.match(license_name):
            print(f"[ATLA] {slug}: izin verilmeyen lisans '{license_name}'")
            continue
        if dest.exists() and dest.stat().st_size > 4000 and not only:
            im = Image.open(dest)
            print(f"[atla] {slug} zaten var ({im.size[0]}x{im.size[1]}, {dest.stat().st_size // 1024} KB)")
        else:
            url = ii.get("thumburl") or ii.get("url")
            print(f"[indir] {slug} <- {page.get('title')} ({license_name})", flush=True)
            raw = fetch_image(url)
            if not raw and ii.get("url") and ii.get("url") != url:
                raw = fetch_image(ii.get("url"))
            if not raw:
                print(f"[HATA] {slug}: indirilemedi")
                continue
            size, nbytes, q = to_webp(raw, dest, max_dim)
            print(f"  -> {dest.name} {size[0]}x{size[1]} {nbytes // 1024} KB (kalite {q})")
            time.sleep(1.5)
        manifest[slug] = {
            "file": f"img/history/{slug}.webp",
            "commonsTitle": page.get("title", title),
            "commonsUrl": ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(page.get('title', title).replace(' ', '_'))}",
            "author": artist,
            "credit": credit,
            "license": license_name,
            "licenseUrl": license_url,
            "description": desc[:400],
            "width": Image.open(dest).width,
            "height": Image.open(dest).height,
            "sizeKB": round(dest.stat().st_size / 1024, 1),
        }
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[bitti] {len(manifest)} fotoğraf kayıtlı -> {manifest_path.name}")


if __name__ == "__main__":
    main()
