<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan Radara — Yankıdan AESA’ya, Denizlerin Dijital Gözlerine

Elektrik-elektronik mühendisliği öğrencileri, teknik meraklılar ve savunma teknolojileri okurları için **sesli, animasyonlu, etkileşimli Türkçe radar ansiklopedisi**. Bir yankının gecikmesinden yola çıkıp radar denklemine, darbe sıkıştırmaya, Doppler ve CFAR’a, faz dizilerinden AESA’nın T/R modüllerine, gemi radarlarına ve Türkiye’nin millî radar ekosistemine — **CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP, KALKAN** — uzanan zinciri 52 özel canvas sahnesinde anlatır.

- **12 bölüm · 52 sahne · 43:20 Türkçe nöral erkek anlatım** (`erkamk/yazgi-tts-1`, `male-01`, `ffmpeg` -16 LUFS yayın mastering’i, 96 kbps MP3; 52/52 kelime hizalı manifest)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` zamanlamalarıyla), CC aç/kapat, hız (0.75×–1.75×), sessize alma
- **6 interaktif laboratuvar**: Radar Denklemi, Darbe & Sıkıştırma, Doppler & MTI, Faz Dizisi & Hüzme, CFAR & Tespit, Deniz Ufku & Radar Süiti
- **Ansiklopedi çekmecesi**: 12 bölüm derinleşme notu (KaTeX formüllü), 24 açıklamalı mini test sorusu, 126 terimlik sözlük, 14 duraklı görselli tarihçe
- **Türkiye’ye özel derin kapsam**: CENK ailesi (200/300/400-N ve 500/600/700-N), ÇAFRAD süiti (UMR, ÇFR, AYR, IFF) ve ÇAFRAD METE, AKREP ailesi (100-G, 100-N, 300-N, AKREP-NI, 1000-G), ALPER LPI ailesi, MURAD, ALP, KALKAN, TCG İstanbul ve TF-2000
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`localStorage`), klavye kısayolları

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (isteğe bağlı; yedek `edge-tts`).

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme, http://127.0.0.1:4173
```

Test ve sayısal doğrulama:

```bash
npm test                          # Playwright smoke testleri (sunucu yoksa dist üzerinden preview başlatır)
npm run verify                    # 64 sayısal kontrol + 9 metin koruması
npm run qa:shots -- --all --ui    # 52 sahne + kapak + UI + 6 lab ekran görüntüsü → docs/qa/
```

> `APP_URL` ile test edilecek adres değiştirilebilir (ör. canlı GitHub Pages URL’si). QA betiği headless Chrome’da CSS geçişlerini kapatır.

## İçerik Haritası

| # | Bölüm | Sahne | Laboratuvar | Ana odak |
|---|-------|------:|-------------|----------|
| 00 | Yankıyla Başlayan Hikâye | 3 | — | Radarın temel ilkesi, sinyal zinciri, bir asırlık tarih |
| 01 | Görünmeyen Dalganın Grameri | 4 | Radar Denklemi | EM dalga, bantlar, desibel, anten kazancı/hüzme, yakın-uzak alan, polarizasyon |
| 02 | Bir Yankının Güç Bütçesi | 4 | Radar Denklemi | Radar denklemi, R⁴ laneti, RKA, gürültü/kayıp/SNR |
| 03 | Zamanın İçinden Gelen Yankı | 4 | Darbe & Sıkıştırma | Darbe menzili, çözünürlük, PRF belirsizliği, LFM darbe sıkıştırma |
| 04 | Hareketin Frekans İmzası | 4 | Doppler & MTI | Doppler, clutter, MTI/kör hızlar, MTD, CFAR |
| 05 | Hüzmenin Elektronik Dansı | 4 | Faz Dizisi & Hüzme | Dizi faktörü, grating lob, ağırlıklandırma, monopulse, mekanik/PESA/AESA |
| 06 | Radarın Dijital Devrimi | 5 | Faz Dizisi & Hüzme | T/R modülü, zarif bozulma, GaN/ısı, dijital hüzmeleme, ECCM |
| 07 | Denizlerin Dijital Gözleri | 5 | Deniz Ufku & Radar Süiti | Radar ufku, gemi radar süiti, deniz clutter’ı/multipath, dönen vs sabit yüzey, dünya örnekleri |
| 08 | Millî Gözün Doğuşu: CENK ve ÇAFRAD | 5 | Deniz Ufku & Radar Süiti | ASELSAN radar yolculuğu, CENK ailesi, ÇAFRAD/ÇAFRAD METE, görev zamanlaması, platform karşılaştırması |
| 09 | Atış Kontrolünden Göklere: AKREP ve Millî Radar Ailesi | 5 | Deniz Ufku & Radar Süiti | AKREP ailesi, ALPER/LPI, MURAD, ALP, KALKAN, katmanlı hava savunma ağı, broşür okuma |
| 10 | Radar Tasarımı: Sıfırdan Sahaya | 5 | — | Tasarım akışı, sayısal bütçe, dalga biçimi seçimi, AESA boyutlandırma, test/kalibrasyon |
| 11 | Yarının Radarı ve Büyük Sentez | 4 | — | Gelecek teknolojiler, elektronik harp, SAR/ISAR, on ilke |
| **Toplam** | **12 bölüm** | **52** | **6 lab** | |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, mini testi (2 soru) ve KaTeX’li derinleşme notları vardır.

## Türkiye’ye Özel Kapsam

- **CENK:** CENK 200-N (X, 100 km etkin, 15/30/60 rpm, 200 iz, <450 kg), CENK 300-N (S, 30 rpm, 1000 iz, <900 kg), CENK 400-N (S, GaN 2 eksen AESA, 400 km enstrümantasyon / >160 km avcı tespiti [2022 broşürü], 1000 iz, <1,8 t; TCG İstanbul’un ana radarı), CENK 500/600/700-N süiti.
- **ÇAFRAD:** UMR (S, 450 km, >2000 iz), ÇFR (X, 150 km, >1000 iz), AYR (X, 150 km, yarı aktif aydınlatma), IFF (450 km, STANAG 4193 Mod 1/2/3/C/S/5); 2018 TCG Göksu ESSM canlı atışı; TF-2000; dört panelli X-bandı **ÇAFRAD METE**.
- **AKREP:** AKREP 100-G (KORKUT), AKREP 100-N (Ku, 30 km, EO paketi), AKREP 300-N (X+Ka, 120 km, CW aydınlatma), AKREP-NI (X CW, 150 km, ESSM), AKREP 1000-G (AESA ÇFAKR).
- **Diğerleri:** ALPER 100-N/200-N/210-N (LPI), MURAD 100-A (AESA burun radarı; F-16 Özgür ve Bayraktar Kızılelma testleri), ALP 100-G/300-G/500-G erken ihbar, KALKAN 050/100-G aile, FULMAR, SERDAR, ACAR, STR, HTRS, YENER.
- **Okuma kültürü:** Enstrümantasyon / etkin / tespit menzili ayrımı, iz kapasitesi ≠ angajman sayısı, üretici toleransı ve yayımlanmayan parametreler için “yayımlanmamış” disiplini.

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`), açılışta aktif bölümün laboratuvarı; laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir.

### Klavye kısayolları

| Tuş | İşlev |
|-----|-------|
| `Boşluk` | Oynat / duraklat (kapakta: başlat) |
| `←` / `→` | 5 saniye geri / ileri |
| `Shift + ←` / `→` | Önceki / sonraki sahne |
| `N` | Sonraki sahne (bölüm sonundaysa sonraki bölüm) |
| `S` | Oynatma hızını döndür |
| `C` | Altyazıları aç / kapat |
| `M` | Sesi aç / kapat |
| `B` | Bölümler çekmecesi |
| `D` | Derinleşme / Ansiklopedi çekmecesi |
| `L` | Laboratuvarı aç |
| `F` | Tam ekran |
| `Esc` | Açık çekmece / laboratuvarı kapat |

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler tarayıcıda `sifirdan-radara-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Proje Yapısı

```
radar-visualization/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css              Sinematik “gece laboratuvarı” arayüzü, bölüm paletleri, responsive
│  ├─ engine/                 draw.js (canvas primitifleri), radar.js (gemi/uçak/PPI/polar desen/blok motifleri),
│  │                          stage.js, cover.js (PPI taraması + yankı morph’u), captions.js
│  ├─ chapters/ch00.js–ch11.js  52 sahnenin özel canvas animasyonları
│  ├─ labs/                   radareq, pulse, doppler, phased, cfar, naval + ortak denetim
│  ├─ data/
│  │  ├─ chapters/ch00–ch11   Bölüm anlatıları, sahneler, quiz soruları
│  │  ├─ deep/ch00–ch11       KaTeX’li derinleşme HTML’leri
│  │  ├─ chapters.js, labs.js, glossary.js (126 terim), timeline.js (14 durak)
│  ├─ ui/icons.js             SVG ikon kütüphanesi
├─ public/
│  ├─ audio/                  chXX-sY.mp3 + manifest.json (süre ve kelime zamanlamaları)
│  ├─ img/history/            Wikimedia Commons’tan WebP tarihsel görseller
│  └─ favicon.svg
├─ scripts/
│  ├─ qa-screenshots.mjs      Playwright görsel QA (--all, --ui, --labs, --chapters)
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg mastering + faster-whisper → mp3 + manifest
│  ├─ radar_pronunciations.py Radar terimleri ve millî sistem adları için Türkçe okunuşlar
│  ├─ fetch_images.py         Wikimedia tarihçe görselleri (WebP)
│  ├─ verify-numbers.mjs      64 sayısal kontrol + 9 metin koruması
│  └─ contact.py              QA kontak sayfası yardımcısı
├─ tests/smoke.mjs            Playwright uçtan uca smoke testleri
├─ docs/
│  ├─ PLAN.md                 Ürün ve prodüksiyon planı, kalite kapıları
│  ├─ QA-RAPORU.md            Test sonuçları, bulgu-giderme günlüğü
│  ├─ KAYNAKCA.md             Resmî üretici kaynakları, açık kaynaklar, görsel lisansları
│  ├─ SUNUM_METNI.md          52 sahnenin tam anlatı metni + 24 quiz + lab yönlendirmeleri
│  ├─ arastirma/*.md          Doğrulanmış araştırma paketleri
│  └─ qa/                     Ekran görüntüleri (kapak + seçili UI)
└─ .github/workflows/deploy.yml  GitHub Pages otomatik dağıtım
```

## Ses Üretim Hattı (gerekirse)

Anlatı metinleri `src/data/chapters/chXX.js` içindedir. Ses ve altyazı zamanlamalarını yeniden üretmek için:

```bash
npm run audio:extract                                  # script/narration.json
py -3.12 scripts/generate_audio.py --only ch00-s1      # belirli sahneler (yazgi + CUDA ortamı)
py -3.12 scripts/generate_audio.py --force             # tümünü yeniden üret
```

`generate_audio.py`, `radar_pronunciations.py` sözlüğüyle (AESA → eysa, ÇAFRAD, CENK, AKREP, dBm, GaN, X-bandı vb.) metni normalize eder; `yazgi-tts-1` (`male-01`) ile 24 kHz ses üretir, `ffmpeg` ile -16 LUFS yayın mastering’i uygular ve `faster-whisper` ile kelime zamanlamalarını çıkarıp `public/audio/manifest.json` dosyasına yazar (`--engine edge` yedek motor).

## Kalite ve Test

- `npm test` — Playwright smoke testleri: veri bütünlüğü (12 bölüm, 52 sahne, 52 manifest kaydı), kapak, oynat/duraklat, gezinme, zaman çizelgesi, hız/CC/ses/kısayollar, KaTeX derinleşme, quiz skorlama + `localStorage`, sözlük arama, tarihçe görselleri/yerleşimi, 12 bölüm çekmecesi, 6 laboratuvarın açılışı/etkileşimi/özel doğrulamaları (“İlgili bölümü aç”, CFAR sabit eşik yanlış alarmı, radar denklemi çıktıları, darbe 15 m çözünürlük, deniz ufku), bölüm sonu/final kartları, devam etme, mobil/tablet altyazı çakışma kontrolü, sıfır konsol hatası.
- `npm run verify` — 64/64 sayısal kontrol + 20/20 metin koruması (radar denklemi, R⁴, çözünürlük, PRF, Doppler, CFAR α, anten, AESA boyutlandırma, zarif bozulma, radar ufku, SAR, metin regresyonları).
- Ayrıntılar: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md), kaynaklar: [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md), tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Notlar ve Sınırlar

- Masaüstünde 1600×900 sinematik tuval; mobil/dar ekranlarda arayüz uyarlanır, altyazılar videonun üstüne binmez; en iyi deneyim geniş ekranda ve tam ekrandadır.
- Seslendirme dosyaları projeyle birlikte gelir; internet bağlantısı gerekmez.
- Tarihsel fotoğraflar Wikimedia Commons’tan alınmıştır; lisans ve atıf zinciri [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve tarihçe kartlarında belirtilmiştir.
- Askerî radar değerleri üretici/basın beyanıdır; ±%10 tolerans içerir ve broşür sürümüne göre değişebilir. Kamuya açıklanmayan parametreler için tahmin yapılmamıştır. 2024–2026 standart ve ürün tarihleri araştırma tarihi olan **18 Aralık 2026** itibarıyla geçerlidir.
