"""Wikimedia Commons arşiv fotoğraflarını indirir, WebP'ye küçültür ve lisans/atıf kaydı yazar.
Kullanım: py -3.12 scripts/fetch_images.py [slug ...]
"""
import io
import json
import ssl
import sys
import time
import urllib.request
from pathlib import Path

SSL_CTX = ssl._create_unverified_context()
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "history"
OUT.mkdir(parents=True, exist_ok=True)
UA = "SifirdanKodlamaya-EducationalCourse/1.0 (educational use; python-urllib)"

# (slug, Commons dosya adı, hash dizini, hedef genişlik, lisans, yazar, başlık)
IMAGES = [
    ("shannon", "ClaudeShannon_MFO3807.jpg", "9/99", 720, "CC BY-SA 2.0 DE", "Konrad Jacobs / MFO (Oberwolfach)", "Claude E. Shannon, 1975 dolayları"),
    ("viterbi", "10-08ViterbiBIG.jpg", "6/6d", 600, "CC BY-SA 4.0", "Canyigitozen", "Andrew J. Viterbi (2005)"),
    ("gallager", "Robert_Gallager.jpg", "9/96", 720, "CC BY-SA 4.0", "Marie Gallager", "Robert G. Gallager (2014)"),
    ("mackay", "David_John_Cameron_MacKay_by_David_Stern.jpg", "8/8f", 720, "CC BY-SA 4.0", "David Stern", "David J. C. MacKay (2008 dolayları)"),
    ("voyager", "Voyager_spacecraft_model.png", "6/60", 900, "Public domain (PD-USGov-NASA)", "NASA", "Voyager uzay aracı çizimi (NASA)"),
    ("goldstone", "Goldstone_Deep_Space_Communication_Complex_-_GPN-2000-000506.jpg", "e/ea", 1000, "Public domain (PD-USGov-NASA)", "NASA / JPL", "Goldstone Derin Uzay İletişim Kompleksi (1990)"),
    ("dish", "Sat_TV_dishes.jpg", "8/88", 1000, "CC BY-SA 4.0", "Vsatinet", "Uydu TV çanakları (2017)"),
    ("tower5g", "Antennes_5G_o2_Munich.jpg", "a/a8", 1000, "CC BY-SA 4.0", "Yumikember", "o2 5G baz istasyonu antenleri, Münih (2023)"),
    ("tower5g2", "5G_cell_tower.JPG", "9/9b", 800, "CC BY 4.0", "Jeffrey Beall", "5G baz istasyonu kulesi, Denver (2021)"),
    ("cd", "Compact_Disc.jpg", "e/ed", 900, "CC BY-SA 2.5", "Arun Kulshreshtha", "Compact Disc"),
    ("fiber", "Optical_fiber.jpg", "6/6b", 900, "CC BY-SA 4.0", "Stalinets", "Optik fiber demeti"),
    ("ssd", "2023_Dysk_SSD_Kingston_NV2_2TB.jpg", "7/75", 1000, "CC BY-SA 4.0", "Jacek Halicki", "Kingston NV2 2 TB NVMe SSD (2023)"),
    ("antenna", "Satellite_antenna.JPG", "3/39", 1000, "CC BY-SA 4.0", "Coekon", "Parabolik uydu anteni (2010)"),
    ("eniac", "Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg", "d/d3", 1000, "Public domain (PD-USGov-Military-Army)", "U.S. Army (isimsiz)", "Glen Beck ve Betty Snyder ENIAC başında (1940'lar)"),
    ("transistor", "Replica-of-first-transistor.jpg", "b/bf", 800, "Public domain (PD-USGov-POTUS)", "Federal employee / Lucent (1997 kopyası)", "İlk nokta-temaslı transistörün 50. yıl kopyası (1997)"),
]

def commons_url(hash_dir, filename):
    return f"https://upload.wikimedia.org/wikipedia/commons/{hash_dir}/{filename}"

def fetch(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(2 * (attempt + 1))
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
    for slug, filename, hash_dir, width, lic, author, title in IMAGES:
        if only and slug not in only:
            continue
        dest = OUT / f"{slug}.webp"
        url = commons_url(hash_dir, filename)
        if dest.exists() and dest.stat().st_size > 3000:
            print(f"[atla] {slug} zaten var ({dest.stat().st_size // 1024} KB)")
            meta = manifest.get(slug, {})
            meta.update({"file": f"img/history/{slug}.webp", "width": Image.open(dest).width, "license": lic, "author": author, "title": title})
            manifest[slug] = meta
            continue
        print(f"[indir] {slug} <- {url}", flush=True)
        data = fetch(url)
        if not data:
            print(f"[HATA] {slug} indirilemedi")
            continue
        try:
            im = Image.open(io.BytesIO(data)).convert("RGB")
            if im.width > width:
                h = round(im.height * width / im.width)
                im = im.resize((width, h), Image.LANCZOS)
            im.save(dest, "WEBP", quality=84, method=6)
            manifest[slug] = {
                "file": f"img/history/{slug}.webp", "width": im.width, "height": im.height,
                "license": lic, "author": author, "title": title, "url": url,
            }
            print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB", flush=True)
            time.sleep(1.0)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {e}")
    mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"manifest: {len(manifest)} fotoğraf")

if __name__ == "__main__":
    main()
