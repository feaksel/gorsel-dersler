<img src="public/favicon.svg" width="64" height="64" alt="">

# Sıfırdan Elektroniğe — Dirençten Yükseltece

Elektrik-elektronik mühendisliği öğrencileri ve teknik meraklılar için **sesli, animasyonlu, etkileşimli Türkçe analog elektronik ansiklopedisi**. Bir pilin iki ucundaki gerilimden başlayıp diyot, BJT/MOSFET, op-amp, filtre, gürültü ve güç kaynağı üzerinden breadboard'dan PCB'ye uzanan zinciri 54 özgün canvas sahnesinde anlatır.

- **13 bölüm · 54 sahne · 46:16 Türkçe nöral erkek anlatım** (`erkamk/yazgi-tts-1`, `yazgi:male-01` — yerel nöral Türkçe ses, `ffmpeg` −16 LUFS yayın mastering'i, 96 kbps MP3)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` kelime zamanlamalarından), CC aç/kapat, hız (0,75×–1,75×), sessize alma
- **6 interaktif laboratuvar**: Devre Çözücü & Thevenin, RC Zaman Sabiti Osiloskobu, Diyot Doğrultucu Tezgâhı, Transistör Karakteristik & Q Noktası, Op-Amp Laboratuvarı, Aktif Filtre Tasarımcısı
- **Ansiklopedi çekmecesi**: 13 bölüm derinleşme notu (KaTeX formüllü, toplam **98.876 karakter**), 26 açıklamalı mini test sorusu, **174 terimlik** sözlük, **16 duraklı** görselli tarihçe, **Formül Föyü**
- **21 gerçek Wikimedia Commons fotoğrafı** (WebP, ≤180 KB; 11'i sahnelerde, 14'ü tarihçede) + lisans/atıf tablosu
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`localStorage`: `sifirdan-elektronik-v1`), klavye kısayolları

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

| Lab: Transistör Karakteristik & Q Noktası | Lab: Aktif Filtre Tasarımcısı |
|---|---|
| ![Transistör labı](docs/qa/lab-transistor.png) | ![Filtre labı](docs/qa/lab-filter.png) |

| Mobil kapak (390×844) | Formül Föyü (mobil) |
|---|---|
| ![Mobil kapak](docs/qa/ui-mobile-cover.png) | ![Formül Föyü mobil](docs/qa/device-ency-formulas-390.png) |

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (isteğe bağlı).

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme
```

Test ve görsel QA:

```bash
npm run verify                          # 173 sayısal kontrol + 14 metin koruması
npm test                                # 138 Playwright smoke testi (boş port bulur, dist/ preview başlatır, kapatır)
npm run qa:shots -- --all --ui --labs   # 54 sahne + kapak + UI + 6 lab → docs/qa/
```

> `tests/smoke.mjs` ve `scripts/qa-screenshots.mjs` sabit port kullanmaz: boş port bulur, `vite preview` başlatır ve iş bitince süreci öldürür. `APP_URL` ile çalışan bir sunucuya bağlanılabilir.

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|-------|------:|-----|-------------|
| 00 | Elektriğin ABC'si | 4 | 3:05 | — |
| 01 | Devre Yasaları ve Ağ Teoremleri | 4 | 3:06 | Devre Çözücü & Thevenin |
| 02 | Kapasitör ve İndüktör: Enerjinin Geçici Hâli | 4 | 3:17 | RC Zaman Sabiti Osiloskobu |
| 03 | Yarı İletkenin Doğuşu: Diyot | 4 | 3:20 | Diyot Doğrultucu Tezgâhı |
| 04 | BJT: Akımla Kontrol | 4 | 3:12 | Transistör Karakteristik & Q Noktası |
| 05 | MOSFET: Gerilimle Kontrol | 4 | 3:33 | Transistör Karakteristik & Q Noktası |
| 06 | Küçük Sinyal ve Yükselteçler | 4 | 3:34 | — |
| 07 | Geri Besleme ve Kararlılık | 4 | 3:28 | Op-Amp Laboratuvarı |
| 08 | Op-Amp: Analogun İsviçre Çakısı | 5 | 4:10 | Op-Amp Laboratuvarı |
| 09 | Filtreler ve Frekans Dünyası | 4 | 3:43 | Aktif Filtre Tasarımcısı |
| 10 | Gürültü, Bozulma ve Gerçek Dünya | 4 | 3:42 | — |
| 11 | Güç Kaynağı ve Regülasyon | 4 | 3:40 | — |
| 12 | PCB'ye Doğru: Breadboard'dan Ürüne | 5 | 4:26 | — |
| **Toplam** | **13 bölüm** | **54** | **46:16** | **6 lab** |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, mini testi (2 soru) ve KaTeX'li derinleşme notları vardır. Tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını açar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe · Formül Föyü). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki `Laboratuvar` (`L`), açılışta aktif bölümün laboratuvarı; laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir. Bölüme bağlı olmayan durumlarda son açılan laboratuvar hatırlanır.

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

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler tarayıcıda `sifirdan-elektronik-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Proje Yapısı

```
courses/elektronik/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ course.json                Hub kartı/modal meta verisi
├─ hub/cover.webp             1200×675 kapak görseli (54 KB)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css              Sinematik “gece laboratuvarı” arayüzü, bölüm paletleri, responsive
│  ├─ engine/                 draw.js, stage.js, captions.js, cover.js, elec.js (derse özgü devre çizim dili)
│  ├─ chapters/ch00.js–ch12.js  54 sahnenin özel canvas animasyonları
│  ├─ labs/                   6 interaktif laboratuvar + ortak denetim (index.js, common.js)
│  ├─ data/
│  │  ├─ chapters/ch00–ch12   Bölüm anlatıları, sahneler, quiz soruları
│  │  ├─ deep/ch00–ch12       KaTeX'li derinleşme HTML'leri
│  │  ├─ chapters.js, labs.js, glossary.js (174 terim), timeline.js (16 durak), formulas.js (Formül Föyü)
│  ├─ ui/icons.js             SVG ikon kütüphanesi
├─ public/
│  ├─ audio/                  chXX-sY.mp3 + manifest.json (süre ve kelime zamanlamaları)
│  ├─ img/history/            Wikimedia Commons'tan 21 WebP + _downloads.json
│  └─ favicon.svg
├─ scripts/
│  ├─ qa-screenshots.mjs      Playwright görsel QA (--all, --ui, --labs, --ch/--sc/--p)
│  ├─ verify-numbers.mjs      173 sayısal kontrol + 14 metin koruması
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg mastering + faster-whisper → mp3 + manifest.json
│  └─ fetch_images.py         Wikimedia görselleri indirme/küçültme
├─ tests/smoke.mjs            138 uçtan uca smoke testi (Playwright)
├─ docs/
│  ├─ PLAN.md                 Ürün ve prodüksiyon planı, kalite kapıları
│  ├─ QA-RAPORU.md            Doğruluk/görsel/cihaz/dinamizm rötüş günlüğü, test sonuçları
│  ├─ SUNUM_METNI.md          Tam anlatı metni (54 sahne + 26 test sorusu)
│  ├─ KAYNAKCA.md             Ders kitapları, standartlar, 21 fotoğrafın lisans/atıf tablosu
│  ├─ arastirma/*.md          3 doğrulanmış araştırma notu
│  └─ qa/                     Ekran görüntüleri (kapak, sinema, lablar, mobil, cihaz)
└─ script/                    narration.json (üretim çıktısı)
```

## Ses Üretim Hattı (gerekirse)

Anlatı metinleri `src/data/chapters/chXX.js` içindedir. Ses ve altyazı zamanlamalarını yeniden üretmek için:

```bash
npm run audio:extract                                  # script/narration.json
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --only ch11-s1
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

`generate_audio.py`, yerel nöral Türkçe model `erkamk/yazgi-tts-1` (`yazgi:male-01`) ve elektroniğe özel telaffuz sözlüğüyle 24 kHz ses üretir; `ffmpeg` ile yayın mastering'i (−16 LUFS, 44,1 kHz, 96 kbps MP3) uygular ve `faster-whisper` ile kelime zamanlamalarını çıkarıp `public/audio/manifest.json` dosyasına yazar. Üretim global `tts-lock` kilidiyle yapılır. Ses dosyası eksik/bozuksa uygulama sahne süresini koruyarak sessiz zamanlayıcı moduna düşer.

## Kalite ve Test

- `npm run verify` — **173/173** sayısal kontrol + **14/14** metin koruması: Ohm/güç, ağ teoremleri, RC/RL/RLC, diyot/doğrultucu (PSU ripple 0,692 V pp dahil), BJT/MOSFET, küçük sinyal, geri besleme, op-amp, filtreler (Butterworth/Chebyshev/Bessel), gürültü, güç kaynağı, PCB/termal.
- `npm test` — **138/138** kontrol: veri bütünlüğü (13 bölüm, 54 sahne, 54 manifest kaydı, 6 lab, 26 soru, 174 terim, 16 tarihçe, ≥14 fotoğraf), kapaktan başlatma, oynat/duraklat, sahne geçişleri, zaman çizelgesi, hız/CC/ses/kısayollar, altyazı doluluğu, KaTeX, quiz skorlama + `localStorage`, sözlük arama, tarihçe, Formül Föyü, 13 bölüm çekmecesi, 6 labın açılışı/etkileşimi/kapanışı ve “İlgili bölümü aç”, bölüm sonu ve final kartı, yenilemede devam, mobil (390×844, 844×390) + tablet (768×1024) taşma/çakışma yok, sıfır konsol hatası.
- `npm run qa:shots -- --all --ui --labs` — 54 sahnenin %62 anı, kapak, UI sekmeleri, 6 lab görüntüsü; konsol hatası yoksa `console-errors.log` oluşmaz/silinir.
- Cihaz QA — 390×844 ve 768×1024'te kapak, 4 sahne, çekmeceler, 5 Ansiklopedi sekmesi ve 6 lab: **34/34**, sıfır taşma, sıfır konsol hatası. Formül Föyü mobil taşması, lab başlık düğmesi ve okuma kutuları bu turda düzeltildi.
- Dinamizm — 54 sahnenin tamamı iki zaman karesi arasında görünür hareket gösterir (en düşük piksel farkı %0,43, medyan %2,96).
- `npm run build` — üretim paketi `dist/` (JS 849,70 kB / gzip 259,39 kB; CSS 83,31 kB / gzip 23,10 kB; Vite'ın 500 kB chunk uyarısı bilinçli kabul edildi).
- Ayrıntılar, bulgu → düzeltme → doğrulama tabloları: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md).

## Dokümanlar

- [`docs/PLAN.md`](docs/PLAN.md) — vizyon, içerik haritası, mimari, riskler, kalite kapıları, durum
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — QA metodolojisi, rötüş bulguları, test/build sonuçları
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — tam anlatı metni ve mini testler
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — kaynaklar, standartlar, 21 fotoğrafın lisans/atıf tablosu
- [`docs/arastirma/`](docs/arastirma/) — doğrulanmış araştırma notları (3 dosya)

## Notlar ve Sınırlar

- Masaüstünde 1600×900 sinematik tuval; mobil/dar ekranlarda arayüz uyarlanır, ancak en iyi deneyim geniş ekranda ve tam ekrandadır.
- Seslendirme dosyaları projeyle birlikte gelir; internet bağlantısı gerekmez.
- Tarihsel fotoğraflar Wikimedia Commons'tan alınmıştır; lisans ve atıf zinciri [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve tarihçe kartlarında belirtilmiştir. CC BY-SA lisanslı görsellerin türev kullanımlarında aynı lisans ve atıf korunmalıdır.
- Güç kaynağı ve şebeke bölümleri teorik eğitimdir; yüksek gerilim altında çalışmak özel yetki ve ekipman gerektirir. Uyarılar derinleşme notlarında ve sahnelerde yer alır.
