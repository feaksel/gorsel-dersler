<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan PCB'ye — Şemadan Üretime

Elektronik ve PCB tasarımını sıfırdan öğrenmek isteyenler için **sesli, animasyonlu, etkileşimli Türkçe PCB ve sinyal bütünlüğü ansiklopedisi**. Bir şemanın kâğıttan fabrikadan çıkmış karta dönüşme yolculuğunu 13 bölüm ve 54 özel canvas sahnesinde adım adım anlatır: katman yığını, 50 Ω empedans kontrollü yollar, dönüş akımları, PDN, diferansiyel çiftler, DFM, EMC ve bring-up.

- **13 bölüm · 54 sahne · 44:03 Türkçe nöral anlatım** (`yazgi-tts-1`, `yazgi:male-01`; 54 MP3 + kelime zamanlamalı `manifest.json`)
- **Kelime bazlı karaoke altyazı**, CC aç/kapat, 0.75×–1.75× hız, sessize alma, sahne dilimli zaman çizelgesi
- **6 interaktif laboratuvar**: Stackup Kurucu · 50 Ω Mikroşerit & Diferansiyel Hesap · Dönüş Yolu & Via Görselleştirici · Decoupling & PDN Seçici · DRC/DFM Kural Denetçisi · Bring-up Test Sırası
- **Ansiklopedi çekmecesi (5 sekme)**: 13 bölüm KaTeX'li derinleşme notu (~123,6 bin karakter), 26 açıklamalı mini test sorusu, 159 terimlik sözlük, 16 duraklı görselli tarihçe, 4 bölümlük **PCB Tasarım Kontrol Listesi**
- **23 gerçek Wikimedia Commons fotoğrafı** (PD / CC0 / CC BY / CC BY-SA; lisans tablosu `docs/KAYNAKCA.md`), 16'sı tarihçe tünelinde
- **Doğrulanmış sayılar**: `npm run verify` 143 kontrol; formüller, laboratuvarlar, sahneler ve doğrulama betiği aynı `src/engine/em.js` + `src/labs/*.js` fonksiyonlarını paylaşır
- **Erişilebilir ve responsive**: klavye kısayolları, odak tuzağı, azaltılmış hareket; mobil (390×844) ve tablet (768×1024) düzenleri

![Kapak ekranı](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)
![Stackup laboratuvarı](docs/qa/lab-stackup.png)
![PDN laboratuvarı](docs/qa/lab-pdn.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için). Ses üretimi isteğe bağlıdır; hazır MP3'ler ve `manifest.json` repodadır.

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme, http://127.0.0.1:4173
```

Test ve kalite:

```bash
npm run verify                      # 143 sayısal/veri/metin kontrolü
npm test                            # 119 Playwright smoke testi (build + boş portta preview; APP_URL verilebilir)
npm run qa:shots -- --all --ui --labs   # 54 sahne + kapak + UI + 6 lab → docs/qa/ (boş port, süreç kapatılır)
npm run qa:devices                  # mobil 390×844 + tablet 768×1024: 90 cihaz/taşma/lab kontrolü
```

Ses yeniden üretilecekse (yalnızca anlatı metni değişirse gerekir):

```bash
npm run audio:extract
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
```

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|---|---:|---|---|
| 00 | Kartın Anatomisi | 3 | 02:28 | — |
| 01 | Şemadan Netlist'e | 4 | 03:12 | — |
| 02 | Katman Yığını ve Malzemeler | 5 | 03:56 | Stackup Kurucu |
| 03 | Empedans Kontrollü Yollar | 5 | 04:26 | 50 Ω Mikroşerit & Diferansiyel |
| 04 | Dönüş Yolları ve Toprak | 4 | 03:03 | Dönüş Yolu & Via |
| 05 | Güç Bütünlüğü | 4 | 03:19 | Decoupling & PDN Seçici |
| 06 | Diferansiyel Çiftler ve Yüksek Hız | 5 | 03:55 | — |
| 07 | Yerleşim ve Yönlendirme | 4 | 03:24 | — |
| 08 | Isı ve Güç Elektroniği Yerleşimi | 4 | 03:17 | — |
| 09 | DFM, DFA ve Üretim Çıktıları | 4 | 03:18 | DRC/DFM Kural Denetçisi |
| 10 | EMC ve Sinyal Temizliği | 4 | 03:16 | — |
| 11 | Bring-up ve Test | 4 | 03:12 | Bring-up Test Sırası |
| 12 | Vaka: Bir Kartın Doğuşu | 4 | 03:16 | — |
| **Toplam** | **13 bölüm** | **54** | **44:03** | **6 lab** |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, 2 soruluk mini testi ve KaTeX'li derinleşme notları vardır. Tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

### Laboratuvarlar

1. **Stackup Kurucu** — 2/4/6 katman, 1/2 oz bakır, prepreg/core kalınlığı, Dk; toplam kalınlık toleransı, 50 Ω mikroşerit ve stripline genişliği, katman tablosu.
2. **50 Ω Mikroşerit & Diferansiyel** — h, t, εr, w, s; Z₀, εeff, t_pd, Zdiff ve hedef sapması; canlı kesit + empedans eğrisi.
3. **Dönüş Yolu & Via** — dönüş viası ve split plane; çevrim alanı, endüktans, L·di/dt gürültüsü; iyi/kötü senaryo karşılaştırması.
4. **Decoupling & PDN Seçici** — hedef empedans, ESR/ESL'li kondansatör bankı, |Z(f)| grafiği, SRF ve yerleşim önerisi.
5. **DRC/DFM Kural Denetçisi** — 7 kural noktası: iz genişliği, boşluklar, halka genişliği, silkscreen-ped, asit tuzağı; bul ve düzelt.
6. **Bring-up Test Sırası** — enerjisiz direnç ölçümü, akım sınırlı ilk enerji, 3V3/1V2/8 MHz ölçümü, kısa devre senaryosu, doğrulama kaydı.

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; ses, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesi (tıkla/sürükle), hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (ilerleme, bölüm listesi, sıfırlama) ve `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe · Kontrol Listesi). Çekmece açılınca ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`), aktif bölümün labını açar; lab içi gezinme çubuğu 6 lab arasında geçirir. Her labın “İlgili bölümü aç” düğmesi vardır.
- **Mobil/tablet:** Laboratuvar tuvali 1024 px altındaki genişliklerde 920×374 px okunaklı boyutta kalır ve yatay kaydırılır (“↔ yatay kaydırarak inceleyin” ipucuyla); sayfa yatay taşmaz.

### Klavye kısayolları

| Tuş | İşlev |
|---|---|
| `Boşluk` | Oynat / duraklat (kapakta: başlat) |
| `←` / `→` | 5 saniye geri / ileri |
| `Shift + ←` / `→` | Önceki / sonraki sahne |
| `N` | Sonraki sahne |
| `S` | Oynatma hızını döndür |
| `C` | Altyazıları aç / kapat |
| `M` | Sesi aç / kapat |
| `B` | Bölümler çekmecesi |
| `D` | Derinleşme (Ansiklopedi) çekmecesi |
| `L` | Laboratuvarı aç |
| `F` | Tam ekran |
| `Esc` | Açık çekmece / laboratuvarı kapat |

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler `gorsel-dersler-pcb-v1` anahtarıyla `localStorage`'da saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Proje Yapısı

```text
courses/pcb/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ course.json                Hub kartı meta verisi (metrics, chapters, labs, extras)
├─ hub/cover.webp             1200×675 kapak görseli (≤120 KB)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css              Tema, bölüm paletleri, 5 sekmeli ansiklopedi, responsive + mobil lab kaydırma
│  ├─ engine/                 draw.js, stage.js, cover.js (izometrik 4 katman + sinyal nehri), pcb.js, em.js, captions.js
│  ├─ chapters/ch00–ch12.js   54 sahnenin özel canvas animasyonları
│  ├─ labs/                   6 lab + common.js + index.js (saf hesaplama fonksiyonları export edilir)
│  ├─ data/
│  │  ├─ chapters/ch00–ch12   Anlatı, sahne, mini test
│  │  ├─ deep/ch00–ch12       KaTeX'li derinleşme HTML'leri
│  │  ├─ chapters.js, labs.js, glossary.js (159), timeline.js (16), checklist.js (4 bölüm)
│  └─ ui/icons.js             SVG ikon seti
├─ public/
│  ├─ audio/                  54 MP3 + manifest.json (süre + kelime zamanlamaları)
│  ├─ img/history/            23 WebP fotoğraf + _downloads.json lisans metadata
│  └─ favicon.svg
├─ scripts/
│  ├─ verify-numbers.mjs      143 sayısal/veri/metin doğrulaması
│  ├─ qa-screenshots.mjs      Playwright görsel QA (--all, --ui, --labs, --ch/--sc/--p)
│  ├─ qa-devices.mjs          Mobil/tablet görsel + taşma QA
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg + faster-whisper → MP3 + manifest.json
│  └─ fetch_images.py         Wikimedia Commons indirme/küçültme + lisans metadata
├─ tests/smoke.mjs            119 Playwright uçtan uca smoke testi
├─ docs/
│  ├─ PLAN.md                 Hedef kitle, harita, riskler, kalite kapıları, durum
│  ├─ QA-RAPORU.md            Doğruluk + görsel + cihaz rötüşleri, bulgu→düzeltme→doğrulama, test sonuçları
│  ├─ SUNUM_METNI.md          54 sahne anlatısı + 26 test sorusu
│  ├─ KAYNAKCA.md             Standartlar/kaynaklar + 23 fotoğraf lisans tablosu
│  ├─ arastirma/              Doğrulanmış araştırma notları (2 dosya)
│  └─ qa/                     Kapak, UI, 54 sahne karesi, 6 lab, mobil/tablet ve kontak sayfaları
└─ package.json, vite.config.js
```

## Doğrulama ve Kaynaklar

- **Doğruluk:** `scripts/verify-numbers.mjs` 143 kontrolle birimleri, bakır direncini, IPC-2221 akımını, stackup toplamını, dielektrik kaybı, mikroşerit/stripline/diferansiyel empedansları, yansımayı, dönüş yolu endüktansını, PDN hedeflerini, kapasitör SRF'lerini, termal via direncini, DRC/bring-up senaryolarını ve içerik korumalarını denetler.
- **Kaynaklar:** IPC-2141A, Hammerstad–Jensen (1980), IPC-2221B, IPC-2152, IPC-6012E, IPC-A-610H, IEC 61000-4-2:2008, IEC 60664-1:2020 ve FR-4/bakır malzeme verileri. Ayrıntılar [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve [`docs/arastirma/`](docs/arastirma/) içinde; sayısal varsayımlar ve sınırlar açıkça belirtilmiştir.
- **Fotoğraflar:** 23 Wikimedia Commons görseli (PD/CC0/CC BY/CC BY-SA), her biri sahnede kısa atıfla kullanılır; lisans tablosu `KAYNAKCA.md`'dedir.

## QA Özeti

| Kapı | Sonuç |
|---|---|
| `npm run verify` | **143 / 143** geçti |
| `npm test` | **119 / 119** geçti (0 konsol hatası; mobil 390×844, yatay 844×390, tablet 768×1024 taşma ve altyazı kontrolleri dahil) |
| `npm run qa:devices` | **90 / 90** cihaz kontrolü geçti (mobil + tablet; kapak, sinema, çekmeceler, 6 lab) |
| `npm run qa:shots -- --all --ui --labs` | 54 sahne + kapak + 7 UI + 6 lab karesi; konsol hatası yok |
| `npm run build` | temiz derleme (`dist/`) |
| Hub kaydı | `node scripts/build-site.mjs --only=pcb --skip-install` ile doğrulandı |

Görsel rötüşte 2 tur (ilk inceleme + düzeltme sonrası yeniden inceleme) yapıldı; bulgular ve düzeltmeler [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) içinde izlenebilir. Cihaz kontrolleri için `qa-devices.mjs`, sabit port kullanmadan boş portta `vite preview` başlatır ve iş bitince kapatır.

## Belgeler

- [`docs/PLAN.md`](docs/PLAN.md) — hedef kitle, bölüm haritası, laboratuvarlar, riskler, kalite kapıları, durum
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — doğruluk rötüşü, görsel rötüş turları, cihaz kontrolleri, test/verify/build sonuçları
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — tüm sahnelerin anlatı metni + 26 test sorusu
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — teknik kaynaklar, standartlar ve 23 fotoğrafın lisans/atıf tablosu
- [`docs/arastirma/`](docs/arastirma/) — empedans/stackup/PDN ve ESD/izolasyon/termal doğrulama notları

## Not

Bu ders bağımsız bir Vite projesidir (`base: './'`). Monorepo kökünden `node scripts/build-site.mjs --only=pcb --skip-install` ile `_site/courses/pcb/` altına kopyalanır; hub kartı `course.json` ve `hub/cover.webp` üzerinden otomatik üretilir. Yayın adresi: `https://feaksel.github.io/gorsel-dersler/courses/pcb/`.
