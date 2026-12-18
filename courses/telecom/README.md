<img src="assets/icon.svg" width="64" height="64" alt="">

# Sıfırdan Gigabit'e — Elektrikten Işığa, Bir Bitin İki Asırlık Yolculuğu

Elektrik-elektronik mühendisliği öğrencileri ve teknik meraklılar için **sesli, animasyonlu, etkileşimli Türkçe telekomünikasyon ansiklopedisi**. 1837 telgrafından 2026'nın 800G/1,6T optik omurgalarına, 6G ve kuantum sonrası kriptografiye uzanan zinciri 60 özel canvas sahnesinde anlatır.

- **13 bölüm · 60 sahne · 48:14 Türkçe nöral erkek anlatım** (`erkamk/yazgi-tts-1`, `male-01` — yerel nöral Türkçe ses, `ffmpeg` -16 LUFS yayın mastering'i, 96 kbps MP3)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` kelime zamanlamalarından), CC aç/kapat, hız (0.75×–1.75×), sessize alma
- **6 interaktif laboratuvar**: Harmonik Sentez, Modülasyon Osiloskobu, Örnekleme & PCM, Entropi & Kapasite, QAM Takımyıldızı, Kablosuz Link Bütçesi
- **Ansiklopedi çekmecesi**: 13 bölüm derinleşme notu (KaTeX formüllü, toplam ~107 bin karakter), 26 açıklamalı mini test sorusu, 154 terimlik sözlük, 18 duraklı görselli tarihçe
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

Test ve görsel QA:

```bash
npm test                          # 89 Playwright smoke testi (dev sunucusu açıkken; kapalıysa dist üzerinden preview başlatır)
npm run qa:shots -- --all --ui    # 60 sahne + kapak + UI + 6 lab ekran görüntüsü → docs/qa/
```

> `npm test` çalışan bir sunucu arar (`APP_URL` ile değiştirilebilir); yoksa `dist/` varsa 4174 portunda `vite preview` başlatır.

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Laboratuvar |
|---|-------|------:|-----|-------------|
| 00 | Bir Tıkın Anatomisi | 3 | 01:50 | — |
| 01 | Sinyalin Grameri | 4 | 02:46 | Harmonik Sentez |
| 02 | Görünmeyen Kuvvet | 5 | 03:42 | Kablosuz Link Bütçesi |
| 03 | Analog Çağ | 5 | 03:43 | Modülasyon Osiloskobu |
| 04 | Dijitalleşme | 4 | 02:58 | Örnekleme & PCM |
| 05 | Enformasyonun Fiziği | 4 | 03:00 | Entropi & Kapasite |
| 06 | Modülasyonun Sanatı | 6 | 04:52 | QAM Takımyıldızı |
| 07 | Bakırın Sınırları | 4 | 03:23 | — |
| 08 | Işığın Otoyolu | 5 | 04:07 | — |
| 09 | Paketlerin Yükselişi | 6 | 05:05 | — |
| 10 | Kablosuzun Büyüsü | 6 | 05:36 | Kablosuz Link Bütçesi |
| 11 | Uçtan Uca | 4 | 03:31 | Kablosuz Link Bütçesi |
| 12 | Yarının Ağı | 4 | 03:40 | — |
| **Toplam** | **13 bölüm** | **60** | **48:14** | **6 lab** |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, mini testi (2 soru) ve KaTeX'li derinleşme notları vardır. Tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`), açılışta aktif bölümün laboratuvarı; laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir. Bölüme bağlı olmayan durumlarda son açılan laboratuvar hatırlanır.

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

İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler tarayıcıda `sifirdan-gigabite-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Proje Yapısı

```
telecom-visualization/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css              Sinematik “gece laboratuvarı” arayüzü, bölüm paletleri, responsive
│  ├─ engine/                 draw.js (canvas primitifleri), stage.js (başlık/abstrakt arka plan),
│  │                          cover.js (kapak küresi + sinyal nehri), captions.js, audio destekleri
│  ├─ chapters/ch00.js–ch12.js  60 sahnenin özel canvas animasyonları
│  ├─ labs/                   6 interaktif laboratuvar + ortak denetim (index.js, common.js)
│  ├─ data/
│  │  ├─ chapters/ch00–ch12   Bölüm anlatıları, sahneler, quiz soruları
│  │  ├─ deep/ch00–ch12       KaTeX'li derinleşme HTML'leri
│  │  ├─ chapters.js, labs.js, glossary.js (154 terim), timeline.js (18 durak)
│  ├─ ui/icons.js             SVG ikon kütüphanesi
├─ public/
│  ├─ audio/                  chXX-sY.mp3 + manifest.json (süre ve kelime zamanlamaları)
│  ├─ img/history/            Wikimedia Commons'tan WebP tarihsel görseller
│  └─ favicon.svg
├─ scripts/
│  ├─ qa-screenshots.mjs      Playwright görsel QA (--all, --ui, --labs, --chapters, --ch/--sc)
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg mastering + faster-whisper → mp3 + manifest.json
│  └─ fetch_images.py         Wikimedia görselleri indirme/küçültme
├─ tests/smoke.mjs            79 uçtan uca smoke testi (Playwright)
├─ docs/
│  ├─ PLAN.md                 Ürün ve prodüksiyon planı, kalite kapıları
│  ├─ QA-RAPORU.md            Görsel/işlevsel QA, test sonuçları, bulgu-giderme günlüğü
│  ├─ SUNUM_METNI.md          Tam anlatı metni (60 sahne + 26 test sorusu)
│  ├─ KAYNAKCA.md             Araştırma paketleri, standartlar, görsel lisans/atıflar
│  ├─ arastirma/*.md          4 doğrulanmış araştırma paketi
│  └─ qa/                     Ekran görüntüleri ve kontak sayfaları
└─ script/                    narration.json (üretim çıktısı), tts-log.txt
```

## Ses Üretim Hattı (gerekirse)

Anlatı metinleri `src/data/chapters/chXX.js` içindedir. Ses ve altyazı zamanlamalarını yeniden üretmek için:

```bash
npm run audio:extract                                  # script/narration.json
py -3.12 scripts/generate_audio.py --only ch01-s1      # belirli sahneler
py -3.12 scripts/generate_audio.py --force             # tümünü yeniden üret
```

`generate_audio.py`, varsayılan olarak yerel nöral Türkçe model `erkamk/yazgi-tts-1` (`male-01`, alternatif `male-02` / `male-03` / `male-04`) ve özel telekom telaffuz sözlüğüyle 24 kHz ses üretir; `ffmpeg` ile yayın mastering'i (-16 LUFS, 44.1 kHz, 96 kbps MP3) uygular ve `faster-whisper` ile kelime zamanlamalarını çıkarıp `public/audio/manifest.json` dosyasına yazar (`--engine edge` yedek motor olarak korunur). Ses dosyası eksik/bozuksa uygulama sahne süresini koruyarak sessiz zamanlayıcı moduna düşer.

## Kalite ve Test

- `npm test` — 89 kontrol: veri bütünlüğü (13 bölüm, 60 sahne, 60 manifest kaydı), kapaktan başlatma, oynat/duraklat, sahne geçişleri, zaman çizelgesine tıklama, hız/CC/ses/kısayollar (`B`, `D`, `L`, `Esc` dahil), altyazı doluluğu, KaTeX derinleşme, quiz skorlama + `localStorage`, sözlük arama, tarihçe görselleri ve sütun yerleşimi, 13 bölüm çekmecesi, 6 laboratuvarın açılışı/etkileşimi/kapanışı ve “İlgili bölümü aç” akışı, bölüm sonu ve final kartları, yenileme sonrası “kaldığınız yerden devam”, sıfır konsol hatası.
- `npm run qa:shots -- --all --ui` — 60 sahnenin %62 anından kare, kapak, 5 UI ekranı, 6 lab görüntüsü; konsol hatalarını `docs/qa/console-errors.log` dosyasına yazar (temiz çalıştırmada dosya oluşmaz).
- Ayrıntılar ve bulgu-giderme kaydı: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md).
- `npm run build` — üretim paketi `dist/` (~944 KB JS / ~81 KB CSS; Vite'ın 500 KB chunk uyarısı bilinçli kabul edildi: uygulama tek sayfa, tüm bölüm çizicileri ve KaTeX birlikte yüklenir).

## Dokümanlar

- [`docs/PLAN.md`](docs/PLAN.md) — vizyon, içerik haritası, mimari, riskler, kalite kapıları, durum
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — QA metodolojisi, bulgular, test/build sonuçları
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — tam anlatı metni ve mini testler
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — kaynaklar, standartlar, görsel lisansları
- [`docs/arastirma/`](docs/arastirma/) — ham araştırma paketleri

## Notlar ve Sınırlar

- Masaüstünde 1600×900 sinematik tuval; mobil/dar ekranlarda arayüz uyarlanır, ancak en iyi deneyim geniş ekranda ve tam ekrandadır.
- Seslendirme dosyaları projeyle birlikte gelir; internet bağlantısı gerekmez. Edge TTS yalnızca yeniden üretim için gerekir.
- Tarihsel fotoğraflar Wikimedia Commons'tan alınmıştır; lisans ve atıf zinciri [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ve tarihçe kartlarında belirtilmiştir. CC BY-SA lisanslı görsellerin türev kullanımlarında aynı lisans ve atıf korunmalıdır.
- 2024–2026 standart tarihleri (IEEE 802.3df/dj, 3GPP Rel-18+, NIST FIPS 203/204/205, BTK 5G ihalesi) araştırma tarihi olan 16 Aralık 2026 itibarıyla geçerlidir.
