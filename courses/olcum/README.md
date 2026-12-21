# Sıfırdan Ölçüme — Osiloskoptan VNA'ya

Elektrik-elektronik mühendisliği öğrencileri ve test–ölçüm meraklıları için **sesli, animasyonlu, etkileşimli Türkçe test ve ölçüm ansiklopedisi**. Bir ölçümün neden yanlış olabileceğini bilmek, doğru ölçmekten daha değerlidir: galvanometreden VNA'ya, osiloskop problarından belirsizlik bütçesine, LISN'den SCPI otomasyonuna kadar laboratuvarın gerçek dünyasını 54 özgün canvas sahnesinde anlatır.

- **13 bölüm · 54 sahne · 45:19 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `male-01`, 96 kbps mono MP3, `ffmpeg` -16 LUFS mastering)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` kelime zamanlamaları), CC aç/kapat, hız (0.75×–1.75×), sessize alma
- **6 interaktif laboratuvar**: Osiloskop Tezgâhı, Spektrum Analizörü, VNA Kalibrasyon & S11, Belirsizlik Bütçesi Kurucu, Göz Diyagramı & Jitter, SCPI Komut Konsolu
- **Ansiklopedi çekmecesi**: 13 bölüm KaTeX'li derinleşme notu (toplam 74.107 karakter), 26 açıklamalı mini test sorusu, 150 terimlik sözlük, 16 duraklı görselli tarihçe, 24 maddelik Ölçüm Kontrol Listesi
- **Gerçek arşiv fotoğrafları**: Wikimedia Commons'tan 16 fotoğraf (PD/CC0/CC BY/CC BY-SA), 11 bölümde sahnelerde ve 16 tarihçe durağında
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu ve final kartı, ilerleme kaydı (`gorsel-dersler-olcum-v1`), klavye kısayolları

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)
![Spektrum laboratuvarı](docs/qa/lab-spectrum.png)
![VNA laboratuvarı](docs/qa/lab-vna.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (isteğe bağlı; yedek `edge-tts`).

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme
```

Test ve görsel QA:

```bash
npm run verify                         # 144 sayısal/veri kontrolü + 6 metin koruması
npm test                               # 125 Playwright smoke testi (dinamik port)
npm run qa:shots -- --all --ui --labs  # 54 sahne + kapak + UI + 6 lab → docs/qa/
```

> `npm test` ve `npm run qa:shots` sabit port kullanmaz: boş port bulur, `dist/` yoksa hata verir, `vite preview`ı geçici başlatır ve iş bitince süreci kapatır.

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|---|---:|---|---|
| 00 | Ölçmenin Felsefesi | 3 | 02:16 | — |
| 01 | Sinyal Kaynakları ve Yük | 4 | 02:56 | — |
| 02 | Osiloskop | 5 | 03:52 | Osiloskop Tezgâhı |
| 03 | Probe'lar ve Bağlantı | 4 | 03:09 | Osiloskop Tezgâhı |
| 04 | Spektrum Analizörü | 5 | 04:09 | Spektrum Analizörü |
| 05 | Ağ Analizörü (VNA) | 5 | 04:16 | VNA Kalibrasyon & S11 |
| 06 | Güç ve Enerji Ölçümü | 4 | 03:17 | — |
| 07 | Dijital Sinyaller ve Sinyal Bütünlüğü | 5 | 04:26 | Göz Diyagramı & Jitter |
| 08 | Frekans, Zaman ve Sayaçlar | 3 | 02:39 | — |
| 09 | EMC Ön Ölçüm ve Saha Testi | 4 | 03:34 | — |
| 10 | Kalibrasyon, İzlenebilirlik, Belirsizlik | 4 | 03:43 | Belirsizlik Bütçesi Kurucu |
| 11 | Otomasyon: SCPI, PyVISA ve Test Dizileri | 4 | 03:30 | SCPI Komut Konsolu |
| 12 | Bir Test Sisteminin Doğuşu | 4 | 03:33 | — |
| **Toplam** | **13 bölüm** | **54** | **45:19** | **6 lab** |

Her bölümün kendi anlatımı, özgün canvas sahneleri, 2 soruluk mini testi ve KaTeX'li derinleşme notları vardır. Tam anlatım metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md). Plan: [`docs/PLAN.md`](docs/PLAN.md). Kaynakça ve fotoğraf lisansları: [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md).

## Öne Çıkanlar

- **Enstrüman panelleri:** Osiloskop, spektrum analizörü, VNA/Smith diyagramı, DMM, güç ölçer, frekans sayacı ve PLL ekranları gerçekçi HUD tipografisiyle; ızgara, eksen, birim ve imleç okumaları formüllerden hesaplanır.
- **Gerçek formüller:** `tr ≈ 0,35/BW`, `DANL = −174 + NF + 10log(RBW)`, `Γ=(Z−50)/(Z+50)`, `VSWR`, `TDR d=v·t/2`, `u_c=√Σu_i²`, `U=k·u_c`, `E=√(30PG)/d`, `Cpk` ve daha fazlası hem sahnelerde hem lablarda hem `npm run verify` içinde aynı sabitlerle doğrulanır.
- **Gerçek fotoğraflar:** `docs/qa` dışında `public/img/history/` altındaki 16 WebP fotoğraf; lisans ve atıf tablosu `docs/KAYNAKCA.md` + `public/img/history/_downloads.json`.
- **Ek sekme — Ölçüm Kontrol Listesi:** güç açmadan önce, probe seçimi, kalibrasyon/belirsizlik, ölçüm sırasında ve raporlama adımlarını işaretleyerek takip edin.

## QA Özeti

| Kapı | Sonuç |
|---|---|
| `npm run verify` | ✅ 144/144 sayısal/veri + 6/6 metin koruması |
| `npm test` | ✅ 125/125 Playwright kontrolü, 0 konsol hatası |
| `npm run build` | ✅ temiz üretim derlemesi |
| `node scripts/build-site.mjs --only=olcum --skip-install` | ✅ hub + `_site/courses/olcum/` |
| Görsel QA | ✅ 54/54 sahne (%62), kapak, UI, 6 lab, mobil/tablet — 3 rötüş turu |
| Ses | ✅ 54 MP3 · 2718,8 sn (45:19) · `yazgi:male-01` |
| Ansiklopedi | ✅ 74.107 karakter derinleşme · 26 soru · 150 terim · 16 tarihçe · 16 fotoğraf |

Ayrıntılı bulgu → düzeltme → doğrulama tabloları ve cihaz/dinamizm kontrolleri: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md).

## Klasör Yapısı

```
courses/olcum/
├─ index.html, package.json, vite.config.js, course.json
├─ hub/cover.webp                 1200×675 WebP hub kapak küçük resmi
├─ src/
│  ├─ main.js, styles.css
│  ├─ engine/                     draw, hud, stage, cover, captions
│  ├─ chapters/ch00.js…ch12.js    54 özgün sahne
│  ├─ labs/                       scope, spectrum, vna, uncertainty, eye, scpi + common/index
│  ├─ data/                       chapters, deep, glossary, timeline, labs, checklist
│  └─ ui/icons.js
├─ public/audio/                  54 MP3 + manifest.json (kelime zamanlamaları)
├─ public/img/history/            16 WebP + _downloads.json
├─ scripts/                       extract-narration, generate_audio, fetch_images, verify-numbers, qa-screenshots
├─ tests/smoke.mjs
├─ docs/                          PLAN, QA-RAPORU, SUNUM_METNI, KAYNAKCA, README, arastirma/, qa/
└─ course.json                    hub kaydı (order 10, track donanim, icon gauge)
```

## Yeniden Ses Üretimi (isteğe bağlı)

```bash
npm run audio:extract
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

Üretim global GPU kilidi altında yapılır; çıktı `public/audio/chXX-sY.mp3` + `public/audio/manifest.json` olur. Fotoğrafları yeniden indirmek için: `py -3.12 scripts/fetch_images.py`.
