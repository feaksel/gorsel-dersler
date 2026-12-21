"""Wikimedia Commons'tan gerçek arşiv fotoğraflarını indirir.

Her aday için Commons API'den lisans/atıf meta verisi çekilir; yalnızca
Public Domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar kabul edilir.
Görseller 1200 px genişliğe küçültülüp WebP (<= 180 KB) olarak kaydedilir.
Meta veriler public/img/history/_downloads.json içine yazılır.

Kullanım:
  py -3.12 scripts/fetch_images.py            # eksikleri indir
  py -3.12 scripts/fetch_images.py --force    # hepsini yeniden indir
  py -3.12 scripts/fetch_images.py --check    # yalnızca lisans doğrula
"""
import argparse
import html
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
UA = "GorselDerslerBot/1.0 (https://github.com/feaksel/gorsel-dersler; educational) python-urllib"
SSL_CTX = ssl._create_unverified_context()

# (slug, Commons dosya adı, kısa konu)
IMAGES = [
    ("volta-pile", "Voltaic pile.jpg", "Volta'nın pili (1800) — Tempio Voltiano, Como"),
    ("faraday", "Michael Faraday sitting crop.jpg", "Michael Faraday portresi (1831 indüksiyon deneyleri)"),
    ("edison-dynamo", "Edison Dynamo.jpg", "Edison dinamosu — Pearl Street DC santrali çağı"),
    ("tesla", "Nikola Tesla, with his equipment EDIT.jpg", "Nikola Tesla laboratuvarında (AC motor ve transformatörler)"),
    ("westinghouse", "George Westinghouse.jpg", "George Westinghouse — AC/DC savaşı"),
    ("mercury-arc", "Mercury arc rectifier.jpg", "Cıva ark doğrultucusu (1900'ler)"),
    ("first-transistor", "Replica-of-first-transistor.jpg", "Bell Labs ilk transistörünün kopyası (1947)"),
    ("thyristor", "Thyristoren.jpg", "Tristörler (SCR) — saplamalı güç yarı iletkenleri"),
    ("power-mosfet", "Power MOSFET.jpg", "Güç MOSFET'i (TO-220/TO-247 kılıf)"),
    ("igbt-module", "IGBT 2441.JPG", "IGBT güç modülü"),
    ("power-lab", "CETB Power Electronics and Drives Laboratory.jpg", "Güç elektroniği ve sürücüler laboratuvarı"),
    ("thyr-valve", "ABB Thyristor Valve.jpg", "HVDC tristör vanası (ABB)"),
    ("transformer", "High-voltage transformer 750 kV Трансформатор 750 кВ.jpg", "750 kV yüksek gerilim güç transformatörü"),
    ("turbine", "Turbine power-plant hg.jpg", "Santral buhar türbini ve jeneratör"),
    ("ev-charging", "Electric vehicle charging stations in Stuttgart 1X7A6287.jpg", "Elektrikli araç şarj istasyonları (Stuttgart)"),
    ("solar-inverter", "Solar park inverter and mounts.jpg", "Güneş parkı inverteri ve DC-DC dönüştürücüler"),
    ("battery-pack", "Power electronics associated with battery packs (49711886793).jpg", "Batarya paketleri için güç elektroniği"),
    ("sic-wafer", "SiC wafers 6inch.jpg", "6 inç SiC (silisyum karbür) gofretleri"),
    ("gan-hemt", "FBH GaN High electron mobility transistor.jpg", "GaN yüksek elektron hareketli transistör (HEMT)"),
    ("iss-solar", "International Space Station after undocking of STS-132.jpg", "Uluslararası Uzay İstasyonu ve güneş panelleri"),
    ("electric-motor", "Industrial Electric Motor and Drive Mechanism.jpg", "Endüstriyel elektrik motoru ve tahrik düzeneği"),
]

ALLOWED = re.compile(r"^(public domain|cc0|cc by|cc by-sa)", re.I)
BAD = re.compile(r"\b(nc|nd)\b", re.I)


def plain(s):
    if not s:
        return ""
    s = re.sub(r"<style.*?</style>", " ", s, flags=re.S)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()


def api(params, retries=5):
    params = dict(params)
    params.update({"format": "json", "formatversion": "2"})
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=45, context=SSL_CTX) as r:
                return json.load(r)
        except Exception as e:  # noqa: BLE001
            print(f"  API denemesi {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(3 * (attempt + 1))
    return None


def fetch_bytes(url, retries=4):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=60, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            print(f"  indirme denemesi {attempt + 1} başarısız: {e}", flush=True)
            time.sleep(4 * (attempt + 1))
    return None


def process_width(width):
    return 1200


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()

    meta_path = OUT / "_downloads.json"
    old = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.exists() else {}

    # 1) Meta verileri toplu çek
    titles = [f"File:{t}" for _, t, _ in IMAGES]
    info = {}
    for i in range(0, len(titles), 10):
        batch = titles[i:i + 10]
        d = api({
            "action": "query", "titles": "|".join(batch),
            "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": str(process_width(1200)),
        })
        if not d:
            print("[HATA] API yanıtı alınamadı; mevcut meta korunuyor.")
            continue
        norm = {n["to"]: n["from"] for n in d.get("query", {}).get("normalized", [])}
        for p in d.get("query", {}).get("pages", []):
            title = norm.get(p["title"], p["title"])
            info[title] = p
        time.sleep(1.6)

    manifest = dict(old)
    skipped = []
    for slug, filename, subject in IMAGES:
        key = f"File:{filename}"
        p = info.get(key)
        if p is None:
            # normalization çeşitliliği: ilk harf büyük/küçük eşleşmesi
            for k, v in info.items():
                if k.lower() == key.lower():
                    p = v
                    break
        if p is None or p.get("missing"):
            print(f"[YOK] {slug}: {filename} Commons'ta bulunamadı")
            skipped.append(slug)
            continue
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        lic = plain(em.get("LicenseShortName", {}).get("value", ""))
        lic_url = plain(em.get("LicenseUrl", {}).get("value", ""))
        artist = plain(em.get("Artist", {}).get("value", "")) or plain(em.get("Credit", {}).get("value", ""))
        artist = re.sub(r"\s+", " ", artist)[:160]
        if not ALLOWED.match(lic) or BAD.search(lic):
            print(f"[LİSANS RED] {slug}: '{lic}' izin verilen listede değil — atlanıyor")
            skipped.append(slug)
            continue
        thumb = ii.get("thumburl") or ii.get("url")
        desc_url = ii.get("descriptionurl", "")
        rec = {
            "file": f"img/history/{slug}.webp",
            "commonsTitle": p["title"],
            "subject": subject,
            "descriptionUrl": desc_url,
            "artist": artist,
            "license": lic,
            "licenseUrl": lic_url,
            "originalWidth": ii.get("width"),
            "originalHeight": ii.get("height"),
        }
        dest = OUT / f"{slug}.webp"
        if args.check:
            print(f"[OK] {slug}: {lic} | {artist[:60]} | {ii.get('width')}x{ii.get('height')}")
            manifest[slug] = {**manifest.get(slug, {}), **rec}
            continue
        if dest.exists() and dest.stat().st_size > 4000 and not args.force:
            try:
                im = Image.open(dest)
                rec["width"], rec["height"] = im.width, im.height
                rec["bytes"] = dest.stat().st_size
                manifest[slug] = rec
                print(f"[atla] {slug} ({im.width}x{im.height}, {dest.stat().st_size // 1024} KB)")
                continue
            except Exception:  # noqa: BLE001
                pass
        print(f"[indir] {slug} <- {thumb}", flush=True)
        data = None
        for url in [thumb, ii.get("url")]:
            if not url:
                continue
            data = fetch_bytes(url)
            if data:
                break
        time.sleep(1.3)
        if not data:
            print(f"[HATA] {slug} indirilemedi")
            skipped.append(slug)
            continue
        try:
            im = Image.open(io.BytesIO(data))
            if im.mode in ("RGBA", "LA", "P"):
                bg = Image.new("RGB", im.size, (8, 12, 22))
                im = im.convert("RGBA")
                bg.paste(im, mask=im.split()[-1])
                im = bg
            else:
                im = im.convert("RGB")
            target_w = process_width(1200)
            if im.width > target_w:
                h = round(im.height * target_w / im.width)
                im = im.resize((target_w, h), Image.LANCZOS)
            # <= 180 KB hedefi: önce kaliteyi düşür, yetmezse boyutu küçült
            buf = None
            for _scale in (1.0, 0.88, 0.78, 0.68):
                im_try = im if _scale == 1.0 else im.resize((round(im.width * _scale), round(im.height * _scale)), Image.LANCZOS)
                for q in (84, 78, 72, 66, 60):
                    buf = io.BytesIO()
                    im_try.save(buf, "WEBP", quality=q, method=6)
                    if buf.tell() <= 180 * 1024:
                        im = im_try
                        break
                if buf.tell() <= 180 * 1024:
                    break
            dest.write_bytes(buf.getvalue())
            rec["width"], rec["height"] = im.width, im.height
            rec["bytes"] = dest.stat().st_size
            rec["quality"] = q
            manifest[slug] = rec
            print(f"  -> {dest.name} {im.width}x{im.height} {dest.stat().st_size // 1024} KB (q={q})", flush=True)
        except Exception as e:  # noqa: BLE001
            print(f"[HATA] {slug} işlenemedi: {e}")
            skipped.append(slug)

    if not args.check:
        meta_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n[özet] {len([k for k in manifest if (OUT / f'{k}.webp').exists()])} fotoğraf hazır; atlanan: {skipped}")


if __name__ == "__main__":
    main()
