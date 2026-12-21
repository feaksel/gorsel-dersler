# Sıfırdan Sertifikasyona — DO-178C'den DO-254'e

> **Kapsam uyarısı:** Bu ders eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi, onaylı prosedür veya hukuki danışmanlık yerine geçmez. Standartların telifli tam metinleri kullanılmamıştır. Bağlayıcı sürüm, bölüm/seviye numarası ve kabul yöntemi her projede güncel otorite yayınlarından (FAA, EASA, RTCA, SAE, EUROCAE) doğrulanmalıdır.

Havacılık ve aviyonik mühendisliği öğrencileri, yazılım/donanım geliştiricileri ve sertifikasyon mühendisliğine geçiş yapanlar için **sesli, animasyonlu, etkileşimli Türkçe sertifikasyon dersi**. Bir uçağın uçuşa elverişli olması için yazılımın, donanımın ve kablajın geçtiği yolları — ARP4754A/B, ARP4761/4761A, DO-178C ve ekleri, DO-254, DO-160G, EWIS, TSO/ETSO/STC ve izlenebilirlik — 13 bölüm ve 54 özel canvas sahnesiyle anlatır.

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

- **13 bölüm · 54 sahne · 47:17 Türkçe nöral anlatım** (`yazgi-tts-1`, `yazgi:male-01`; 96 kbps mono MP3, 54/54 kelime zamanlamalı manifest)
- **Kelime bazlı karaoke altyazı** (`public/audio/manifest.json`), CC aç/kapat, hız (0,75×–1,75×), sessize alma
- **6 interaktif laboratuvar**: DAL Seviyesi Belirleyici, Gereksinim–İzlenebilirlik Matrisi, DO-178C Yaşam Döngüsü Kapıları, DO-160G Test Profil Seçici, DO-254 Akışı & Araç Nitelendirme, EWIS Kontrol Listesi
- **Ansiklopedi çekmecesi**: 13 bölüm derinleşme notu (KaTeX'li, toplam 92.174 karakter), 26 açıklamalı mini test sorusu, 189 terimlik sözlük, 15 duraklı görselli tarihçe (10 gerçek fotoğraf), 14 belgelik **Standartlar Haritası** sekmesi
- **17 gerçek Wikimedia Commons fotoğrafı** (Public Domain / CC0 / CC BY-SA; WebP, ≤ 180 KB, lisans ve atıf zinciriyle)
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`gorsel-dersler-sertifikasyon-v1`), klavye kısayolları
- **Kimlik / palet**: `order: 21`, `track: donanim`, `icon: badge-check`, accent `#d6c7a1`, accent2 `#f6b64e`, gradyan `#f0e4c3 → #c9b27a`

## Ekran Görüntüleri

| Laboratuvar | Açıklama |
|---|---|
| ![DAL Labı](docs/qa/lab-dal.png) | **DAL Seviyesi Belirleyici** — arıza etkisi, olasılık sınıfı ve mimariyi birleştirip DAL A–E, DO-178C hedef/bağımsızlık sayıları, kapsama ve DO-254 seviyesi çıkarır |
| ![İzlenebilirlik Labı](docs/qa/lab-traceability.png) | **Gereksinim–İzlenebilirlik Matrisi** — HLR → LLR → kod → test çizgesinde kopuk bağlantıları onarır, kapsama ve bulgu sayılarını gerçek çizge hesabıyla günceller |
| ![DO-178C Labı](docs/qa/lab-lifecycle.png) | **DO-178C Yaşam Döngüsü Kapıları** — seviyeye göre zorunlu kanıt listesi, SOI#1–4 kapı durumu ve eksik kanıt denetimi |
| ![DO-160G Labı](docs/qa/lab-do160.png) | **DO-160G Test Profil Seçici** — uçak tipi, kurulum bölgesi ve kompozit gövdeye göre Bölüm 4 kategorisi ve ilgili test bölümleri özeti |
| ![DO-254 Labı](docs/qa/lab-do254.png) | **DO-254 Akışı & Araç Nitelendirme** — FPGA/ASIC/CBA/basit mantık, seviye, araç türü ve çıktı bağımsız doğrulama anahtarıyla nitelendirme kararı |
| ![EWIS Labı](docs/qa/lab-ewis.png) | **EWIS Kontrol Listesi** — 4 kategori × 10 madde, ağırlıklı uyum yüzdesi, kritik açık madde ve risk seviyesi |

Kontak sayfaları: [`docs/qa/_sheet-scenes-1.jpg`](docs/qa/_sheet-scenes-1.jpg) … [`_sheet-scenes-6.jpg`](docs/qa/_sheet-scenes-6.jpg) (54 sahnenin %62 anı), [`_sheet-ui.jpg`](docs/qa/_sheet-ui.jpg), [`_sheet-labs.jpg`](docs/qa/_sheet-labs.jpg), [`_sheet-device.jpg`](docs/qa/_sheet-device.jpg).

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24.14.1 ile yapıldı), test/QA için Chrome veya Edge. Ses dosyaları ve fotoğraflar depoda hazır olduğundan çalıştırmak için Python veya internet gerekmez; yalnızca sesi yeniden üretmek isterseniz Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` gerekir.

```bash
npm install
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme, http://127.0.0.1:4173
```

Doğrulama, test ve görsel QA:

```bash
npm run verify                              # 97 sayısal/veri/metin kontrolü (78 + 19 metin koruması)
npm run build && npm test                   # 112 Playwright smoke testi (dist'i boş portta önizler)
npm run qa:shots -- --all --ui --labs --device   # 54 sahne + kapak + 7 UI + 6 lab + 7 cihaz görüntüsü → docs/qa/
```

> `npm test` ve `qa:shots` sabit port kullanmaz: boş bir port bulur, `vite preview` sunucusunu kendisi başlatır ve iş bitince kapatır. `APP_URL` verilirse çalışan bir sunucuya bağlanır. QA betiği görüntüleri `dist/` üzerinden alır; önce `npm run build` çalıştırın.

Site (hub) derlemesi için depo kökünden:

```bash
node scripts/build-site.mjs --only=sertifikasyon --skip-install
```

## İçerik Haritası

| # | Etiket | Bölüm | Sahne | Ses | Lab |
|---|---|---|---:|---:|---|
| 00 | AÇILIŞ | Neden Sertifikasyon? | 3 | 02:37 | — |
| 01 | DÜZENLEYİCİ ÇERÇEVE | Havacılık Düzenleyici Çerçeve | 4 | 03:42 | — |
| 02 | SİSTEM MÜHENDİSLİĞİ | Sistem Mühendisliği ve ARP4754A | 4 | 03:44 | DAL Seviyesi Belirleyici |
| 03 | GÜVENLİK DEĞERLENDİRMESİ | Güvenlik Değerlendirmesi ve ARP4761 | 4 | 03:41 | DAL Seviyesi Belirleyici |
| 04 | YAZILIM GÜVENCESİ | DO-178C Yazılım | 5 | 04:23 | DO-178C Yaşam Döngüsü Kapıları |
| 05 | EKLER VE TEKNOLOJİLER | DO-178C Ekleri | 4 | 03:24 | — |
| 06 | DONANIM GÜVENCESİ | DO-254 Donanım | 4 | 03:43 | DO-254 Akışı & Araç Nitelendirme |
| 07 | ÇEVRE KOŞULLARI | DO-160G Çevre Koşulları | 5 | 04:06 | DO-160G Test Profil Seçici |
| 08 | KABLAJ VE EWIS | EWIS ve 14 CFR 25.1701 | 4 | 03:13 | EWIS Kontrol Listesi |
| 09 | CİHAZ ONAYI | TSO, ETSO ve Cihaz Onayı | 4 | 03:28 | — |
| 10 | KONFİGÜRASYON | Konfigürasyon ve Veri Yönetimi | 4 | 03:25 | Gereksinim–İzlenebilirlik Matrisi |
| 11 | ARAÇLAR VE GELECEK | Araçlar, Otomasyon ve Gelecek | 4 | 03:29 | — |
| 12 | VAKA ÇALIŞMASI | Vaka: Bir Kartın Sertifikasyonu | 5 | 04:22 | Gereksinim–İzlenebilirlik Matrisi |
| **Toplam** | | **13 bölüm** | **54** | **47:17** | **6 lab** |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, 2 soruluk mini testi ve KaTeX'li derinleşme notu vardır. Tam anlatı metni: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

## Kullanım

- **Başlat:** Kapakta "Yolculuğu Başlat". İlk tıklama tarayıcı otomatik oynatma kısıtını açar; ardından anlatı sesi, animasyon ve altyazı birlikte ilerler. "Bölümlere Göz At" doğrudan Bölümler çekmecesini açar.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama veya sürükleme, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme, sıfırlama), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Tarihçe · Standartlar). Çekmece açılırken ses duraklar; `Esc` ile kapanır.
- **Laboratuvarlar:** Üst çubuktaki "Laboratuvar" (`L`) aktif bölümün labını açar; lab içi sol gezinme çubuğuyla 6 lab arasında geçilir. "İlgili bölümü aç" labı kapatıp bağlı bölüme döner. Bağlı labı olmayan bölümlerde son açılan lab hatırlanır.
- **Devam:** İlerleme, tamamlanan sahneler, quiz cevapları ve tercihler `localStorage` içinde `gorsel-dersler-sertifikasyon-v1` anahtarıyla saklanır; yenilemede "Kaldığın yerden devam et" çıkar.

### Klavye kısayolları

| Tuş | İşlev |
|---|---|
| `Boşluk` | Oynat / duraklat (kapakta: başlat) |
| `←` / `→` | 5 saniye geri / ileri |
| `Shift + ←` / `→` | Önceki / sonraki sahne |
| `N` | Sonraki sahne (bölüm sonundaysa sonraki bölüm) |
| `S` | Oynatma hızını döndür (0,75×–1,75×) |
| `C` | Altyazıları aç / kapat |
| `M` | Sesi aç / kapat |
| `B` | Bölümler çekmecesi |
| `D` | Derinleşme / Ansiklopedi çekmecesi |
| `L` | Laboratuvarı aç |
| `F` | Tam ekran |
| `Esc` | Açık çekmece / laboratuvarı kapat |

## Proje Yapısı

```
sertifikasyon/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ course.json               Hub kaydı (sıra 21, track donanim, metrikler, kartlar)
├─ hub/cover.webp            1200×675 WebP kapak (≤ 120 KB)
├─ src/
│  ├─ main.js                Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, lab denetleyicisi
│  ├─ styles.css             Sinematik "gece laboratuvarı" arayüzü, bölüm paletleri, responsive kurallar
│  ├─ engine/                draw.js (canvas primitifleri), stage.js (başlık/lead/arka plan),
│  │                         cover.js (uçak + mühür + standart yörüngesi), captions.js, audio yardımcıları
│  ├─ chapters/ch00.js–ch12.js   54 sahnenin özel canvas animasyonları + kit.js ortak yardımcıları
│  ├─ labs/                  dal, traceability, lifecycle, do160, do254, ewis + common.js, index.js
│  ├─ data/
│  │  ├─ chapters/ch00–ch12  Bölüm anlatıları, sahneler, quiz soruları
│  │  ├─ deep/ch00–ch12      KaTeX'li derinleşme HTML'leri (toplam 92.174 karakter)
│  │  └─ chapters.js, labs.js, glossary.js (189 terim), timeline.js (15 durak), standards.js (14 belge)
│  └─ ui/icons.js            SVG ikon kütüphanesi
├─ public/
│  ├─ audio/                 chXX-sY.mp3 (54) + manifest.json (süre + kelime zamanlamaları)
│  ├─ img/history/           17 Wikimedia Commons WebP fotoğrafı + _downloads.json
│  └─ favicon.svg
├─ scripts/
│  ├─ qa-screenshots.mjs     Playwright görsel QA (--all, --ui, --labs, --device, --ch/--sc)
│  ├─ verify-numbers.mjs     97 sayısal/veri/metin doğrulaması
│  ├─ extract-narration.mjs  src/data → script/narration.json
│  ├─ generate_audio.py      yazgi-tts-1 + ffmpeg mastering + faster-whisper → mp3 + manifest.json
│  └─ fetch_images.py        Wikimedia görsellerini indirme/küçültme/WebP dönüştürme
├─ tests/smoke.mjs           112 uçtan uca Playwright smoke testi (boş portta vite preview)
├─ docs/
│  ├─ PLAN.md                Ürün/prodüksiyon planı, kalite kapıları, durum
│  ├─ QA-RAPORU.md           İki rötüş turu, bulgu→düzeltme→doğrulama kaydı, test sonuçları
│  ├─ SUNUM_METNI.md         Tam anlatı metni (54 sahne + 26 test sorusu)
│  ├─ KAYNAKCA.md            Doğrulanan standart sürümleri, fotoğraf lisans/atıf tablosu
│  ├─ arastirma/*.md         İki doğrulanmış araştırma notu (mevzuat/standart + sayısal/görsel)
│  └─ qa/                    Ekran görüntüleri, kontak sayfaları
└─ script/                   narration.json (üretim çıktısı), tts-log.txt
```

## Ses Üretim Hattı (gerekirse)

Anlatı metinleri `src/data/chapters/chXX.js` içindedir. Ses ve altyazı zamanlamalarını yeniden üretmek için:

```bash
npm run audio:extract                                      # script/narration.json
py -3.12 scripts/generate_audio.py --dry-run               # sahne sayısı + telaffuz denetimi
py -3.12 scripts/generate_audio.py --only ch01-s1          # belirli sahneler
py -3.12 scripts/generate_audio.py --force                 # tümünü yeniden üret
```

`generate_audio.py` yerel nöral Türkçe ses `yazgi-tts-1` (`yazgi:male-01`) ve sertifikasyon terimleri için özel telaffuz sözlüğü (DO-178C, DO-254, DO-160G, ARP4754A/B, ARP4761A, ED-12C, TSO/TSOA/LODA/ETSO, EWIS, TQL, MC/DC, TSO-C153a vb.) kullanır; `ffmpeg` ile 96 kbps mono MP3'e masterlar ve `faster-whisper` kelime zamanlamalarını `public/audio/manifest.json` dosyasına yazar. Bu depoda üretim tek seferde tamamlanmıştır: **54/54 sahne, 2.837,1 sn (47:17)**. Ses dosyası eksik/bozuksa uygulama sahne süresini koruyarak sessiz zamanlayıcı moduna düşer.

## Kalite ve Test

- `npm run verify` — **97/97** kontrol: standart atmosfer basıncı (15k–70k ft), sıcaklık çevrimi/değişim hızı, DO-178C hedef ve bağımsızlık oranları, MC/DC test sayıları, DO-254 FIT/kapsama örnekleri, DO-160G Bölüm 4 kategorileri ve pin enjeksiyonu dalga değerleri, EWIS gerilim düşümü/derating, olasılık ve CCA örnekleri, otomasyon kazanç hesabı, veri bütünlüğü (13 bölüm, 54 sahne, 54 manifest, 26 quiz, 189 terim, 92.174 karakter derinleşme, 17 fotoğraf, 6 lab) + **19 metin koruması** (kapsam uyarısı, DO-254A/DO-160H durumu, 21.601 atfı, TSOA/LODA ayrımı, sürüm kayması, telekom kopyası yasağı vb.).
- `npm test` — **112/112** Playwright smoke testi (0 başarısız, 0 konsol/sayfa hatası): veri bütünlüğü ve kapak (12), başlat/oynat/duraklat (5), sahne gezinme (5), zaman çizelgesi (2), hız/altyazı/ses/kısayollar (14), Ansiklopedi: derinleşme, quiz skorlama + `localStorage`, sözlük arama, tarihçe yerleşimi, Standartlar (17), Bölümler çekmecesi (2), 6 laboratuvar + mantık kontrolleri (39), bölüm sonu/final kartı/yenilemede devam (9), mobil (390×844) + tablet (768×1024) taşma ve altyazı çakışması (6), konsol/sayfa hatası (1).
- `npm run qa:shots -- --all --ui --labs --device` — 54 sahnenin %62 anı + kapak + 7 UI + 6 lab + 7 cihaz görüntüsü; mobil/tablet için yatay taşma ve altyazı çakışması **0 px**; **0 konsol hatası**.
- `npm run build` — JS 827,32 kB (gzip 262,47 kB), CSS 86,49 kB (gzip 23,70 kB). Vite'ın ">500 kB chunk" uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yüklenir.
- `node scripts/build-site.mjs --only=sertifikasyon --skip-install` — hub ile birlikte alt yol derlemesi (`_site/`, 37,9 MB).
- Ayrıntılı bulgu→düzeltme→doğrulama kaydı: [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md).

## Dokümanlar

- [`docs/PLAN.md`](docs/PLAN.md) — hedef kitle, bölüm/lab haritası, içerik hedefleri, riskler, kalite kapıları, durum
- [`docs/QA-RAPORU.md`](docs/QA-RAPORU.md) — QA metodolojisi, iki görsel rötüş turu, test/derleme sonuçları, bilinen sınırlar
- [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md) — 54 sahnenin tam anlatı metni ve 26 mini test sorusu
- [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) — doğrulanan standart sürümleri, 17 fotoğrafın lisans/atıf tablosu, ses üretimi
- [`docs/arastirma/`](docs/arastirma/) — mevzuat/standart doğrulama notu ve sayısal/görsel doğrulama notu

## Notlar ve Sınırlar

- **Kapsam:** Ders eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi, onaylı prosedür veya uyumluluk beyanı değildir. Uygulamadaki kapsam uyarısı kapakta, Bölüm 00/12 anlatısında, derinleşme ch00'da, Standartlar sekmesinde ve final kartında yinelenir.
- **Standart sürümleri (2026 sonu itibarıyla):** DO-178C (2011) ve ekleri DO-330/331/332/333, DO-254 (2000; AC 20-152A / AMC 20-152A tanımalı), DO-160G (2010; Change 1), ARP4754A (2010) → ARP4754B (2023), ARP4761 (1996) → ARP4761A (2023). **DO-254A/ED-80A** ve **DO-160H** geliştirilmektedir, yayımlanmamıştır. ARP4754B/ARP4761A tanıması program bazında otoriteyle teyit edilmelidir. Ayrıntı ve kaynaklar: [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md).
- **Telif:** Standartların tam metinleri kopyalanmamıştır; yalnızca kamuya açık özetler, sürüm/hedef sayıları ve mühendislik pratiği kullanılmıştır.
- **Görseller:** 17 fotoğraf Wikimedia Commons'tan alınmıştır (Public Domain, CC0 veya CC BY-SA). Lisans ve atıf zinciri [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md) ile `public/img/history/_downloads.json` içindedir; sahnelerde köşe atfı, tarihçede kaynak satırı bulunur. CC BY-SA lisanslı görsellerin türev kullanımlarında aynı lisans ve atıf korunmalıdır.
- **Deneyim:** Masaüstünde 1600×900 sinematik tuval; mobil (390×844) ve tablet (768×1024) için arayüz uyarlanır, taşma/çakışma yoktur; ancak en iyi deneyim geniş ekran ve tam ekrandadır.
- **Tarayıcı kapsamı:** QA ve smoke testleri Windows'ta Chrome/Edge (Playwright-core 1.66) ile yapılmıştır; Firefox/Safari ayrıca test edilmemiştir.
