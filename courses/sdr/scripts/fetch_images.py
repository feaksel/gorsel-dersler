"""Wikimedia Commons'tan dersin arşiv fotoğraflarını indirir, WebP'ye dönüştürür ve lisans meta verisini yazar.

Kullanım:
  py -3.12 scripts/fetch_images.py            # eksikleri indir
  py -3.12 scripts/fetch_images.py --force    # hepsini yeniden indir
"""
import io
import json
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
UA = "SDRVisualCourseBot/1.0 (https://github.com/feaksel/gorsel-dersler; educational-project) Python-urllib"

# slug, Commons dosya adı, doğrudan yükleme URL'si, hedef genişlik, konu, yazar, lisans, lisans URL'si
IMAGES = [
    ("lamarr", "Hedy Lamarr Publicity Photo for The Heavenly Body 1944.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/8/83/Hedy_Lamarr_Publicity_Photo_for_The_Heavenly_Body_1944.jpg",
     720, "Hedy Lamarr, 1944 film tanıtım fotoğrafı", "Bilinmeyen stüdyo fotoğrafçısı (MGM)", "Public domain", ""),
    ("tesla", "Tesla circa 1890.jpeg",
     "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg",
     720, "Nikola Tesla, 1890 dolayları", "Napoleon Sarony", "Public domain", ""),
    ("antheil", "Antheil 1927.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/3/3b/Antheil_1927.jpg",
     720, "George Antheil, 1927", "Berenice Abbott", "Public domain", ""),
    ("marconi", "Guglielmo Marconi.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/0/0d/Guglielmo_Marconi.jpg",
     720, "Guglielmo Marconi portresi", "Pach Brothers", "Public domain", ""),
    ("hertz", "HEINRICH HERTZ.JPG",
     "https://upload.wikimedia.org/wikipedia/commons/3/30/HEINRICH_HERTZ.JPG",
     720, "Heinrich Rudolf Hertz portresi", "Robert Krewaldt (özgün fotoğraf); restorasyon Wikimedia Commons", "Public domain", ""),
    ("usrp", "USRP1.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/e/eb/USRP1.jpg",
     640, "Ettus USRP1 yazılım tanımlı radyo kartı", "Polvi", "Public domain", ""),
    ("hackrf", "SDR HackRF one PCB.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/0/0b/SDR_HackRF_one_PCB.jpg",
     1100, "HackRF One açık donanım SDR kartı", "wdwd", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
    ("gnurdio", "GNU Radio Companion (3.8.1.0) Screenshot.png",
     "https://upload.wikimedia.org/wikipedia/commons/5/5d/GNU_Radio_Companion_%283.8.1.0%29_Screenshot.png",
     1200, "GNU Radio Companion 3.8.1.0 akış grafiği ekran görüntüsü", "Marcusmueller ettus", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
    ("ham-radio", "Amateurfunkstation.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/2/22/Amateurfunkstation.jpg",
     1000, "Amatör telsiz istasyonu (DJ4PI)", "Emil Neuerer, DJ4PI", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"),
    ("spectrum-analyzer", "Mini-Ubiquitous Spectrum Analyzer (6882804105).jpg",
     "https://upload.wikimedia.org/wikipedia/commons/b/b1/Mini-Ubiquitous_Spectrum_Analyzer_%286882804105%29.jpg",
     900, "El tipi spektrum analizörü", "Jeff Keyzer", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"),
    ("aircraft", "Airbus A320-214, Airbus Industrie JP7617615.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/c/c1/Airbus_A320-214%2C_Airbus_Industrie_JP7617615.jpg",
     1100, "Airbus A320-214 uçağı (ADS-B yayını yapan sivil hava taşıtı örneği)", "Pedro Aragão", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"),
    ("noaa-sat", "NOAA-N' satellite in Vandenberg AFB clean room.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/6/63/NOAA-N%27_satellite_in_Vandenberg_AFB_clean_room.jpg",
     800, "NOAA-N' (NOAA-19) meteoroloji uydusu temiz odada", "NASA / Vandenberg AFB", "Public domain", ""),
    ("yagi", "2yagi144MHz.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/c/cb/2yagi144MHz.jpg",
     1000, "144 MHz için iki adet Yagi anten", "Henryk Kotowski (Kotoviski)", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5/"),
    ("fpga", "TEI0009 Altera Cyclone 10 LP FPGA RefKit.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/2/2b/TEI0009_Altera_Cyclone_10_LP_FPGA_RefKit.jpg",
     1000, "Altera Cyclone 10 LP FPGA geliştirme kartı", "Antti Lukats", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"),
    ("ground-station", "Aalto-1, ground station antenna.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/6/6e/Aalto-1%2C_ground_station_antenna.jpg",
     1100, "Aalto-1 uydu yer istasyonu anteni", "Aalto-1 / Aalto-yliopisto", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
    ("rtl-sdr", "Rtl-sdr.jpg",
     "https://upload.wikimedia.org/wikipedia/commons/2/2f/Rtl-sdr.jpg",
     1000, "RTL-SDR alıcı düzeneği", "Joeceads", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
    ("limesdr", "LimeSDR case (35112161395).jpg",
     "https://upload.wikimedia.org/wikipedia/commons/8/81/LimeSDR_case_%2835112161395%29.jpg",
     900, "LimeSDR yazılım tanımlı radyo kartı", "Adam Greig", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0/"),
]

ALLOWED = ("Public domain", "CC0", "CC BY", "CC BY-SA")


def fetch(url, retries=3):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=50, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  deneme {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(2.5 * (attempt + 1))
    return None


def main():
    force = "--force" in sys.argv[1:]
    only = {a for a in sys.argv[1:] if not a.startswith("--")}
    manifest = {}
    mpath = OUT / "_downloads.json"
    if mpath.exists():
        try:
            manifest = json.loads(mpath.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            manifest = {}
    for slug, filename, url, width, subject, author, license_name, license_url in IMAGES:
        if only and slug not in only:
            continue
        if not any(license_name.startswith(a) for a in ALLOWED):
            print(f"[ATLA] {slug}: izin verilmeyen lisans {license_name}")
            continue
        dest = OUT / f"{slug}.webp"
        meta = {
            "file": f"img/history/{slug}.webp",
            "commonsTitle": f"File:{filename}",
            "commonsUrl": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(f"File:{filename}".replace(" ", "_")),
            "sourceUrl": url,
            "subject": subject,
            "author": author,
            "license": license_name,
            "licenseUrl": license_url,
        }
        if dest.exists() and dest.stat().st_size > 5000 and not force:
            try:
                with Image.open(dest) as im:
                    meta["width"], meta["height"] = im.size
            except Exception:  # noqa: BLE001
                pass
            manifest[slug] = meta
            print(f"[atla] {slug} zaten var ({dest.stat().st_size // 1024} KB)")
            continue
        print(f"[indir] {slug} <- {filename}", flush=True)
        data = fetch(url)
        time.sleep(0.8)
        if not data:
            print(f"[HATA] {slug} indirilemedi")
            continue
        try:
            im = Image.open(io.BytesIO(data))
            if im.mode in ("RGBA", "LA", "P"):
                bg = Image.new("RGB", im.size, (8, 12, 22))
                rgba = im.convert("RGBA")
                bg.paste(rgba, mask=rgba.split()[-1])
                im = bg
            else:
                im = im.convert("RGB")
            if im.width > width:
                h = round(im.height * width / im.width)
                im = im.resize((width, h), Image.LANCZOS)
            im.save(dest, "WEBP", quality=83, method=6)
            meta["width"], meta["height"] = im.size
            manifest[slug] = meta
            size_kb = dest.stat().st_size / 1024
            print(f"  -> {dest.name} {im.width}x{im.height} {size_kb:.0f} KB")
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {e}")
    ordered = {slug: manifest[slug] for slug, *_ in IMAGES if slug in manifest}
    mpath.write_text(json.dumps(ordered, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[bitti] {len(ordered)} fotoğraf meta verisi → {mpath.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
