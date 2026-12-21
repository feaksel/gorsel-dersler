# Sıfırdan Kodlamaya — Hamming'den LDPC'ye

> Gürültülü bir kanaldan neredeyse hatasız veri çıkarmanın matematiği: Hamming'den Reed–Solomon'a, Viterbi'den Turbo ve LDPC'ye, Erdal Arıkan'ın Polar kodlarından 5G NR'ye. Sesli anlatım, karaoke altyazı, 6 interaktif laboratuvar ve KaTeX'li derinleşme notlarıyla Türkçe görsel ders.

![Kapak](docs/qa/cover.png)

**Künye:** 13 bölüm · 56 sahne · 43:26 Türkçe nöral anlatım (`yazgi-tts-1`, `male-01`) · 6 lab · 26 açıklamalı soru · 157 terimlik sözlük · 15 duraklı tarihçe (11 fotoğraf) · 14 Wikimedia Commons fotoğrafı · 13 bölüm KaTeX derinleşme (≈ 92 bin karakter) · ek "Kod Karşılaştırma Tablosu" sekmesi.

## Hızlı başlangıç

```powershell
cd courses/kodlama
npm install          # bağımlılıklar (Vite, KaTeX, playwright-core)
npm run dev          # geliştirme sunucusu (http://127.0.0.1:4173)
npm run build        # üretim derlemesi → dist/
npm run preview      # derlemeyi önizle (http://127.0.0.1:4173)
npm run verify       # 89 sayısal/metin/standart doğrulaması
npm test             # 152 Playwright kontrolü (önce build)
```

Hub entegrasyonu için worktree kökünden: `node scripts/build-site.mjs --only=kodlama --skip-install`.

### Ses üretimi

```powershell
npm run audio:extract                     # src/data/chapters → script/narration.json
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
# tek sahne yenilemek için:
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --only ch10-s3 --force
```

- Global GPU kilidi (`../../scripts/tts-lock.mjs`) zorunludur; kilit doluysa sıra beklenir.
- Çıktı: `public/audio/chXX-sY.mp3` (56 dosya) + `public/audio/manifest.json` (sahne `duration` ve kelime zamanlamaları).
- Telaffuz düzeltmeleri `scripts/generate_audio.py` içindeki `KODLAMA_PRONUNCIATIONS` sözlüğündedir.
- Alternatif motor: `generate_audio.py --engine edge` (varsayılan değil; kalite/hizalama farklıdır).

### Görsel QA

```powershell
npm run qa:shots -- --all --ui --labs      # docs/qa/ altına kapak, 56 sahne, UI, 6 lab kareleri
npm run qa:shots -- --ch 8 --sc 3 --p 0.62 --name c08s4.png
```

Betik boş port bulur, `vite preview` başlatır ve iş bitince süreci kapatır (sabit port yok). Kontak sayfaları: `docs/qa/_sheet-*.jpg`.

## İçerik haritası

| # | Bölüm | Sahne | Lab | Ana fikir |
|---|---|--:|---|---|
| 00 | Neden Kodluyoruz? | 3 | — | Hata, artıklık, kod oranı, kod kazancı, uygulama haritası |
| 01 | Bilgi, Entropi ve Kapasite | 4 | BER & AWGN Kanalı | Entropi, karşılıklı bilgi, kapasite, Shannon sınırı |
| 02 | Doğrusal Blok Kodlar | 5 | Hamming Kodlayıcı | GF(2), G/H matrisi, sendrom, d_min, sınırlar |
| 03 | Hamming ve Sendrom Çözme | 4 | Hamming Kodlayıcı | Hamming(7,4), sendrom tablosu, SECDED |
| 04 | Galois Cisimleri ve Reed–Solomon | 5 | Reed–Solomon & GF(2⁸) | GF(256) aritmetiği, RS kodlama, Berlekamp–Massey/Chien/Forney, CD/DVD/QR |
| 05 | Evrişimli Kodlar ve Viterbi | 5 | Evrişimli Kod & Viterbi | K, üretici polinomlar, kafes, Viterbi, serbest mesafe, sert/yumuşak karar |
| 06 | Turbo Kodlar | 4 | — | Paralel birleştirme, QPP serpiştirici, BCJR, dışsal bilgi, EXIT |
| 07 | LDPC Kodları | 5 | LDPC İnanç Yayılımı | Tanner çizgesi, inanç yayılımı, min-sum, düzensiz kodlar, DVB-S2/5G |
| 08 | Polar Kodlar | 5 | Polar Kod & SC/SCL | Kanal kutuplaşması, Arıkan dönüşümü, SC/SCL/CA-SCL, 5G NR |
| 09 | HARQ, Interleaving ve Rate Matching | 4 | — | ARQ/HARQ, Chase/IR, RV, dairesel tampon, delme/kısaltma/tekrar, CBG |
| 10 | Modülasyon ve Kodlama Birlikte | 4 | QPSK/QAM Takımyıldızı | BICM, LLR, Gray eşleme, 16–256-QAM, MCS |
| 11 | Kod Kazancı ve BER Analizi | 4 | BER & AWGN Kanalı | Şelale/taban, Q fonksiyonu, birleşim sınırı, Monte Carlo güveni |
| 12 | Donanımda Kodlayıcılar | 4 | — | LFSR/CRC, Gold dizisi, paralel Viterbi ACS, QC-LDPC, ASIC/FPGA |

### Laboratuvarlar (gerçek hesaplama)

| # | Lab | Çekirdek | Ne yapar? |
|---|---|---|---|
| 01 | Hamming Kodlayıcı & Sendrom Düzeltici | `src/labs/cores/hamming.js` | 4 veri biti → (7,4) / (8,4) SECDED kod; hata enjekte et, sendromla bul/düzelt; çift hatayı sez |
| 02 | BER & AWGN Kanalı | `cores/ber.js`, `cores/conv.js` | Gerçek bit dizilerini AWGN'e sokup kodlayıp çözerek BER eğrileri; teorik eğriler + Shannon sınırı |
| 03 | Evrişimli Kod & Viterbi Çözücü | `cores/conv.js` | K=3/4/5, d_free (Dijkstra), kafes adım adım Viterbi; sert/yumuşak karar |
| 04 | Reed–Solomon & GF(2⁸) | `cores/gf256.js`, `cores/rs.js` | GF(256) hesap makinesi; RS(255,223) 16 hata / 32 silinme onarımı (BM+Chien+Forney) |
| 05 | LDPC İnanç Yayılımı | `cores/ldpc.js` | (20,8) düzenli (3,5) girth-6 kod; sum-product / min-sum, Tanner animasyonu, canlı yineleme |
| 06 | Polar Kod & SC/SCL | `cores/polar.js` | BEC/BSC kutuplaşması (Z), SC, SCL, CA-SCL; N=8/16/32, liste + CRC |

Her lab "İlgili bölümü aç" ile bağlı bölüme döner (sırasıyla 03, 01, 05, 04, 07, 08).

## Ansiklopedi

- **Derinleşme:** 13 bölüm KaTeX'li not; her bölümde en az 3 çözümlü örnek, "Sık yapılan hata" ve "Sahadan not" kutuları; 3GPP/IEEE/ETSI/CCSDS göndermeleri.
- **Mini test:** 26 soru, 4 seçenek, anında açıklama, skor `localStorage` (`gorsel-dersler-kodlama-v1`).
- **Sözlük:** 157 terim; Türkçe karaktersiz aramayı destekleyen katlama (ı→i, ş→s…), bölüm filtresi.
- **Tarihçe:** 1948 → 2020'ler, 15 durak; 11 fotoğraf + özgün teknik illüstrasyonlar.
- **Kod Karşılaştırma Tablosu:** Hamming, Reed–Solomon, evrişimli, Turbo, LDPC, Polar için oran/mesafe/kazanç/kullanım.

## Ekran görüntüleri

| Sinema görünümü | BER & AWGN labı |
|---|---|
| ![Sinema](docs/qa/ui-cinema.png) | ![BER labı](docs/qa/lab-ber.png) |

| LDPC inanç yayılımı labı | Polar SC/SCL labı |
|---|---|
| ![LDPC labı](docs/qa/lab-ldpc.png) | ![Polar labı](docs/qa/lab-polar.png) |

Diğer lab kareleri: `docs/qa/lab-hamming.png`, `lab-conv.png`, `lab-rs.png`.

## Klasör yapısı

```
courses/kodlama/
├─ index.html · vite.config.js · package.json · course.json
├─ hub/cover.webp                  (1200×675, 52 KB)
├─ public/
│  ├─ favicon.svg
│  ├─ audio/                       (56 mp3 + manifest.json)
│  └─ img/history/                 (14 photo WebP + _downloads.json)
├─ src/
│  ├─ main.js · styles.css         (uygulama, çekmeceler, lab denetleyicisi)
│  ├─ engine/                      (cover, draw, code-vis, captions, stage)
│  ├─ chapters/ch00…ch12.js        (56 sahne canvas renderer'ı)
│  ├─ labs/                        (common + 6 UI + cores/ 7 saf JS modül)
│  └─ data/                        (chapters, labs, compare, glossary, timeline, deep/)
├─ scripts/
│  ├─ extract-narration.mjs · generate_audio.py · fetch_images.py
│  ├─ verify-numbers.mjs · qa-screenshots.mjs
├─ tests/smoke.mjs                 (Playwright, 152 kontrol)
└─ docs/                           (PLAN, SUNUM_METNI, KAYNAKCA, QA-RAPORU, arastirma/, qa/)
```

## Doğrulama özeti

| Kapı | Sonuç |
|---|---|
| `npm run verify` | ✅ 89 / 89 kontrol |
| `npm test` | ✅ 152 / 152 kontrol, sıfır konsol hatası; mobil 390×844 + tablet 768×1024 taşma/altyazı kontrolleri |
| `npm run build` | ✅ temiz |
| `qa:shots -- --all --ui --labs` | ✅ 56 sahne + kapak + 6 UI + 6 lab; konsol hatası yok |
| Ses | ✅ 56 sahne, 43:26 (2606,2 sn), hedef 40–55 dk |
| Fotoğraf | ✅ 14 gerçek WebP; lisanslar PD / CC BY / CC BY-SA; tablo `docs/KAYNAKCA.md` |

Ayrıntılı bulgu → düzeltme → doğrulama tablosu: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md).

## Notlar ve sınırlamalar

- **Arıkan/Polar:** Erdal Arıkan için lisanslı portre bulunamadığından özgün kutuplaşma illüstrasyonu kullanılır; künye (Bilkent, 1958 Ankara, MIT–Gallager, 2009 IEEE Trans. IT 55(7):3051–3073, 2010 Paper Award, 2018 Hamming Medal, 2019 Shannon Award) `docs/arastirma/01-…md` ile doğrulanmıştır.
- **5G NR:** Veri kanalları LDPC (BG1 46×68, BG2 42×52; Z=2…384), kontrol kanalları Polar (+ CA-SCL, CRC24C); PBCH N=512, E=864; UCI ≥12 bit Polar, ≤11 bit küçük blok kodları.
- **Fotoğraf:** 15. aday (uydu anteni) Wikimedia 429 nedeniyle indirilemedi; 14 gerçek fotoğraf standart minimumunu karşılar.
- **Kapsam dışı:** Kodlama dışı modülasyon ayrıntıları, 6G taslakları ve tam LDPC taban matris içerikleri ders kapsamı dışındadır; yapısal parametreler ve küçük örnek kodlar üzerinden öğretilir.

## Lisans ve kaynaklar

Teknik kaynaklar ve fotoğraf lisans/atıf tablosu [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) dosyasındadır. Wikimedia Commons fotoğrafları kendi lisanslarıyla (PD / CC BY / CC BY-SA) kullanılmıştır; CC BY-SA türevleri aynı lisansla paylaşılır. Ders içeriği eğitim amaçlıdır.
