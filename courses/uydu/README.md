<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan Uyduya — Yörüngeden Yer İstasyonuna

Elektrik-elektronik, haberleşme ve bilgisayar mühendisliği öğrencileri ile uydu sistemlerine yeni başlayanlar için **sesli, animasyonlu ve etkileşimli Türkçe uydu ansiklopedisi**. Bir cismi yörüngeye koymaktan yer istasyonunda sinyali çözmeye uzanan zinciri — Kepler yasaları, fırlatma, uzay ortamı, uydu mimarisi, link bütçesi, modülasyon/kodlama, yer istasyonu, TT&C, geçiş tahmini, GNSS, CubeSat ve derin uzay — 55 özel canvas sahnesinde anlatır.

- **13 bölüm · 55 sahne · 45:47 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `male-01` — yerel nöral Türkçe ses, `ffmpeg` yayın mastering'i, 96 kbps MP3)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` kelime zamanlamalarından), CC aç/kapat, hız (0.75×–1.75×), sessize alma
- **6 interaktif laboratuvar**: Yörünge & Kepler Simülatörü, Geçiş Tahmini & Yer İzi, Link Bütçesi & Yağmur Zayıflaması, Doppler Eğrisi & Alıcı, CubeSat Güç Bütçesi, GNSS Trilaterasyon & DOP
- **Ansiklopedi çekmecesi (5 sekme)**: 13 bölüm KaTeX'li derinleşme notu (toplam 83 143 karakter; bölüm başına 3 çözümlü örnek, sık hata, sahadan not), 26 açıklamalı mini test sorusu, 180 terimlik kategorili sözlük, **Yörünge & Bant Föyü** (yörünge tipleri, bantlar, DVB-S2X MODCOD tablosu, sabitler, formül föyü), 16 duraklı görselli tarihçe
- **Gerçek fizik ve standartlar**: gerçek ölçekli yörüngeler (Dünya R = 6 371 km), Kepler denklemi Newton çözümü, canlı yer izi + gündüz/gece sınırlayıcısı, ITU-R P.838-3 yağmur katsayıları, DVB-S2/S2X, IS-GPS-200, CCSDS uzay paketi, Cal Poly CDS Rev. 14
- **16 gerçek arşiv fotoğrafı** (Wikimedia Commons; PD / CC0 / CC BY / CC BY-SA), lisans ve atıf tablosu `docs/KAYNAKCA.md`
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`localStorage`: `gorsel-dersler-uydu-v1`), klavye kısayolları

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)
![Yörünge & Kepler labı](docs/qa/lab-orbit.png)
![Link bütçesi labı](docs/qa/lab-linkbudget.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24.14.1 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (isteğe bağlı; yedek `edge-tts`).

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme, http://127.0.0.1:4173
```

Doğrulama ve görsel QA:

```bash
npm run verify                            # 118 sayısal kontrol + 12 metin koruması
npm test                                  # 120 Playwright smoke testi (boş portta kendi preview'ını başlatır, iş bitince kapatır)
npm run qa:shots -- --all --ui --labs --devices   # 55 sahne + kapak + UI + 6 lab + mobil/tablet → docs/qa/
```

> `qa-screenshots.mjs` ve `tests/smoke.mjs` sabit port kullanmaz: boş port bulur, `vite preview` başlatır ve iş bitince süreci sonlandırır. Yerel QA çalışmasında `--ch <bölüm> --sc <sahne> --p 0.62 --name <dosya>` ile tek kare alınabilir.

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|---|---|--:|---|
| 00 | Uydu Neden Düşmez? | 3 | 02:21 | — |
| 01 | Yörünge Mekaniği | 5 | 04:02 | Yörünge & Kepler Simülatörü |
| 02 | Fırlatma ve Yerleştirme | 4 | 03:18 | — |
| 03 | Uzay Ortamı | 4 | 03:11 | — |
| 04 | Uydu Mimarisi | 4 | 03:22 | CubeSat Güç Bütçesi |
| 05 | Uydu Haberleşmesi ve Link Bütçesi | 5 | 04:08 | Link Bütçesi & Yağmur Zayıflaması |
| 06 | Modülasyon ve Kodlama Uyduda | 4 | 03:19 | — |
| 07 | Yer İstasyonu ve Antenler | 5 | 04:02 | Geçiş Tahmini & Yer İzi |
| 08 | TT&C ve Uçuş Yazılımı | 4 | 03:23 | — |
| 09 | Yörünge ve Geçiş Tahmini | 4 | 03:23 | Geçiş Tahmini & Yer İzi |
| 10 | GNSS ve Konumlama | 4 | 03:28 | GNSS Trilaterasyon & DOP |
| 11 | CubeSat ve Yeni Uzay | 5 | 04:29 | CubeSat Güç Bütçesi |
| 12 | Derin Uzay ve Gelecek | 4 | 03:20 | — |
| **Toplam** | **13 bölüm** | **55** | **45:47** | **6 lab** |

Her bölümün kendi renk paleti, gerçek ölçekli/etiketli özel canvas sahneleri, anlatı metni, 2 soruluk mini testi ve KaTeX'li derinleşme notları vardır. Tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Föy · Tarihçe). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`), açılışta aktif bölümün laboratuvarı; laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir. Her labın “İlgili bölümü aç” düğmesi bağlı bölüme döner.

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

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler tarayıcıda `gorsel-dersler-uydu-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Proje Yapısı

```
uydu/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ course.json                Hub kaydı (sıra 17, iz haberlesme, ikon orbit, gerçek metrikler)
├─ hub/cover.webp             1200×675 kapak küçük resmi (55,8 KB ≤ 120 KB)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css              Sinematik “gece laboratuvarı” arayüzü, bölüm paletleri, Föy/sözlük stilleri, responsive
│  ├─ engine/                 draw.js (canvas primitifleri + fotoğraf kartı), orbit.js (WGS-84 sabitleri, Kepler
│  │                          çözücü, geçiş geometrisi, tutulma, FSPL, Dünya/uydu/çanak/dünya haritası),
│  │                          stage.js, cover.js, captions.js
│  ├─ chapters/ch00–ch12.js   55 sahnenin özel canvas animasyonları
│  ├─ labs/                   orbit, pass, linkbudget, doppler, cubesat, gnss + common.js/index.js
│  ├─ data/
│  │  ├─ chapters/ch00–ch12   Bölüm anlatıları, sahneler (3–5), quiz soruları (2)
│  │  ├─ deep/ch00–ch12       KaTeX'li derinleşme HTML'leri (83 143 karakter)
│  │  ├─ p838.js              ITU-R P.838-3 k ve α katsayıları (yatay kutuplaşma)
│  │  ├─ sheet.js             Yörünge & Bant Föyü tabloları
│  │  └─ chapters.js, labs.js, glossary.js (180 terim), timeline.js (16 durak)
│  └─ ui/icons.js             SVG ikon kütüphanesi
├─ public/
│  ├─ audio/                  55 sahne MP3'ü (chXX-sY.mp3) + manifest.json (süre ve kelime zamanlamaları)
│  ├─ img/history/            Wikimedia Commons'tan 16 WebP fotoğraf + _downloads.json (lisans/atıf)
│  └─ favicon.svg
├─ scripts/
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg mastering + faster-whisper → MP3 + manifest.json
│  ├─ fetch_images.py         Wikimedia görselleri indirme/küçültme + lisans meta verisi
│  ├─ verify-numbers.mjs      Formül/sayı/veri/metin doğrulamaları (npm run verify)
│  └─ qa-screenshots.mjs      Playwright görsel QA (--all --ui --labs --devices, --ch/--sc)
├─ tests/smoke.mjs            Uçtan uca 120 Playwright smoke testi (npm test)
├─ docs/
│  ├─ PLAN.md                 Hedef kitle, bölüm haritası, lablar, riskler, kalite kapıları, durum
│  ├─ QA-RAPORU.md            Test sonuçları, rötüş turları, bulgu → düzeltme → doğrulama tablosu
│  ├─ SUNUM_METNI.md          Tam anlatı metni (55 sahne) + 26 mini test sorusu
│  ├─ KAYNAKCA.md             Teknik kaynaklar/standartlar + 16 fotoğrafın lisans/atıf tablosu
│  ├─ arastirma/*.md          Doğrulanmış araştırma notları (2 dosya)
│  └─ qa/                     Kapak, UI, 6 lab görüntüsü (izlenen) + sahne kareleri/kontak sayfaları (yerel)
└─ script/narration.json      Ses üretimi girdisi (55 sahne, 5 746 kelime)
```

## Ses Üretimi Hattı (gerekirse)

Anlatı metinleri `src/data/chapters/chXX.js` içindedir. Ses ve altyazı zamanlamalarını yeniden üretmek için:

```bash
npm run audio:extract                                  # script/narration.json
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --only ch01-s1   # belirli sahneler
node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force         # tümü
```

`generate_audio.py`, global GPU kilidi (`tts-lock.mjs`) altında yerel nöral Türkçe model `yazgi-tts-1` (`male-01`; alternatif `male-02`…) ve uzaya/RF'ye özel telaffuz sözlüğüyle (`UYDU_PRONUNCIATIONS`: LEO, MEO, GEO, TT&C, AOCS, CCSDS, DVB-S2X, ITU-R P.838, SpaceWire vb.) 24 kHz ses üretir; `ffmpeg` ile yayın mastering'i (-16 LUFS, 44.1 kHz, 96 kbps MP3) uygular ve `faster-whisper` ile kelime zamanlamalarını çıkarıp `public/audio/manifest.json` dosyasına yazar (`--engine edge` yedek motor olarak korunur). Ses dosyası eksik/bozuksa uygulama sahne süresini koruyarak sessiz zamanlayıcı moduna düşer.

## Kalite ve Test

- `npm run verify` — **118/118 sayısal kontrol + 12/12 metin koruması**: WGS-84 sabitleri, Kepler/vis-viva/Hohmann/Molniya, roket denklemi (Tsiolkovski), ışıma dengesi (Stefan–Boltzmann), tutulma oranı, 3U CubeSat güç bütçesi, Cal Poly CDS 1U/3U/6U kütle–boyut ve 5 yıl deorbit kuralı, FSPL/C/N₀/C/N/marj, ITU-R P.838-3 katsayıları (12 ve 20 GHz), Doppler, geçiş geometrisi (TCA menzili, ufuk açısı, radyal hız), GPS L1/C/A çip, GNSS DOP (iyi GDOP 2,62 / kötü 29,35), veri bütünlüğü, `course.json`, `hub/cover.webp`, ses manifesti.
- `npm test` — **120/120 Playwright smoke testi**: veri bütünlüğü ve kapak, başlatma/oynatma/duraklatma, sahne gezinme, zaman çizelgesi, hız/CC/ses/kısayollar (`B`, `D`, `L`, `Esc`, `Shift+→`, `N`, `S`, `M`, `C`), karaoke altyazı vurgusu (`.cur`/`.done`), KaTeX derinleşme, quiz skorlama + `localStorage`, sözlük arama + kategori, Föy, tarihçe görselleri + sütun taşması, 13 bölüm çekmecesi, 6 lab (açılış, etkileşim, kapatma, gezinme çubuğu, “İlgili bölümü aç”), bölüm sonu ve final kartları, yenileme sonrası devam, mobil (390×844) ve tablet (768×1024) taşma + altyazı çakışması, sıfır konsol hatası.
- `npm run build` — üretim paketi `dist/` (~862,7 KB JS / 83,8 KB CSS; Vite'ın 500 KB chunk uyarısı bilinçli kabul edildi: tek sayfa, tüm bölüm çizicileri ve KaTeX birlikte yüklenir).
- `npm run qa:shots -- --all --ui --labs --devices` — 55 sahnenin %62 karesi, kapak, 7 UI görüntüsü, 6 lab, 12 mobil/tablet görüntüsü; konsol hatası yok. Kontak sayfaları ve 2 görsel rötüş turu [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) içinde.

## Dokümanlar

- [`docs/PLAN.md`](docs/PLAN.md) — hedef kitle, bölüm haritası, laboratuvarlar, riskler, kalite kapıları, durum
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — QA metodolojisi, test/build sonuçları, bulgular ve rötüş günlüğü
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — 55 sahnenin tam anlatı metni ve 26 mini test sorusu
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — teknik kaynaklar, standartlar, 16 fotoğrafın lisans/atıf tablosu
- [`docs/arastirma/`](docs/arastirma/) — doğrulanmış araştırma notları (yörünge/fırlatma/uzay ortamı/CubeSat ve link bütçesi/GNSS/derin uzay/fotoğraflar)

## Notlar ve Sınırlar

- Masaüstünde 1600×900 sinematik tuval; mobil/tablet genişliklerinde arayüz tek sütuna uyarlanır ve yatay taşma olmaz; en iyi deneyim geniş ekranda ve tam ekrandadır.
- Seslendirme dosyaları projeyle birlikte gelir; internet bağlantısı gerekmez. `yazgi-tts` ve `faster-whisper` yalnızca yeniden üretim için gerekir.
- Yağmur zayıflaması laboratuvarı ve 05. bölümdeki hesap, ITU-R P.838-3 katsayılarıyla **3 km yağmur katmanı** varsayan basitleştirilmiş bir modeldir; gerçek sistem tasarımında ITU-R P.618-14 etkin yol indirgemesi ve yıllık aşılma istatistikleri uygulanır. Bu sınır sahnede ve labda açıkça etiketlenmiştir.
- CubeSat boyut/kütle değerleri Cal Poly *CubeSat Design Specification* Rev. 14 (2022); deorbit kuralları IADC/ISO 24113 ve FCC 2022 LEO 5 yıl kuralı ile kaynaklandırılmıştır.
- Tarihsel fotoğraflar Wikimedia Commons'tan alınmıştır; lisans ve atıf zinciri [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve tarihçe kartlarında belirtilmiştir. CC BY-SA lisanslı görsellerin türev kullanımlarında aynı lisans ve atıf korunmalıdır.
