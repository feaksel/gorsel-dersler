# Telden Göreve — Aviyonik, Savunma ve Uzay İçin Kablaj, Konnektör ve Harness Mühendisliği

[![GitHub Pages](https://img.shields.io/badge/canlı_site-feaksel.github.io%2Faviyonik--kablaj-f6b64e)](https://feaksel.github.io/aviyonik-kablaj/)
[![Kaynak](https://img.shields.io/badge/GitHub-feaksel%2Faviyonik--kablaj-111827?logo=github)](https://github.com/feaksel/aviyonik-kablaj)

Bir uçağın ve fırlatma aracının sinir sistemi tek bir telin ucundan başlar. **Telden Göreve**, aviyonik / savunma / uzay kablajına sıfırdan başlayıp sahada uygulanabilir mühendislik alışkanlıklarına götüren **sesli, animasyonlu, etkileşimli Türkçe öğrenme ansiklopedisidir**: 13 bölüm, 51 özel canvas sahnesi, 43 dakikalık Türkçe anlatım, 6 interaktif laboratuvar, 26 açıklamalı test sorusu, 150 terimlik sözlük ve 5 kapılı saha kontrol listeleri.

- **13 bölüm · 51 sahne · 43:20 Türkçe nöral erkek anlatım** (`yazgi-tts-1`, `male-01` — yerel nöral Türkçe ses, `ffmpeg` yayın mastering'i, 96 kbps MP3)
- **Kelime bazlı karaoke altyazı** (`faster-whisper` hizalama; ortalama %99,1 kapsama), CC aç/kapat, hız, sessize alma
- **6 interaktif laboratuvar**: Kablo Seçici & Gerilim Düşümü, Konnektör Seçici, Krimp Laboratuvarı, Demet & Güzergâh, Veri Yolu & Sonlandırma, Kabul Testi & Arıza Teşhisi
- **Ansiklopedi çekmecesi**: 13 bölüm KaTeX'li derinleşme notu (~79 bin karakter), 26 soruluk mini test, 150 terimlik sözlük, **Saha Rehberi** (5 kapı / 40 kontrol maddesi / 18 standart) ve 16 duraklı tarihçe
- **Sesli sunum konsolu**: sahne dilimli zaman çizelgesi, bölüm/sahne geçişi, bölüm sonu kartı, final kartı, ilerleme kaydı (`localStorage`), klavye kısayolları, mobil/tablet uyumlu

> [!IMPORTANT]
> **Eğitim ve farkındalık kapsamı.** Bu site kamuya açık standartların ve mühendislik literatürünün Türkçe bir özetidir. Hiçbir içerik yetkili bakım verisinin, onaylı prosedürlerin, TSO/STC süreçlerinin veya resmi sertifikasyon eğitiminin yerini almaz. Özellikle **füze ve uzay bölümü (Bölüm 10)** yalnızca kavramsal farkındalık düzeyindedir: operasyonel silah sistemleri, piroteknik cihaz tasarımı, ateşleme devreleri veya yasaklı teknik veri içermez. Gerçek uçuş donanımı üzerinde yalnızca yetkili personel, onaylı prosedür ve yetki kapsamında çalışma yapabilir. Sitedeki lab modelleri öğretici yaklaşımlardır; sertifikasyon hesabı değildir.

![Kapak](docs/qa/cover.png)
![Sinema ekranı](docs/qa/ui-cinema.png)

## Hızlı Başlangıç

Gereksinimler: Node.js 20+ (geliştirme Node 24 ile yapıldı), Chrome veya Edge (QA/test için), ses üretimi için Python 3.12 + `yazgi-tts` + `faster-whisper` + `ffmpeg` (isteğe bağlı).

```bash
npm ci
npm run dev        # http://127.0.0.1:4173
```

Üretim derlemesi:

```bash
npm run build      # dist/ (uygulama + ses + görseller)
npm run preview    # dist/ önizleme, http://127.0.0.1:4173
```

Test ve doğrulama:

```bash
npm test           # üretim derlemesi + 120 Playwright smoke testi (dist/ önizlemesi, port 4185)
npm run verify     # 62 sayısal + içerik bütünlüğü kontrolü (scripts/verify-numbers.mjs)
npm run qa:shots -- --all --ui --labs   # 51 sahne + kapak + UI + 6 lab ekran görüntüsü → docs/qa/
```

> `npm test` önce `vite build` alır, ardından `dist/` önizlemesini 4185 portunda başlatıp testleri çalıştırır. Canlı siteyi test etmek için: `set APP_URL=https://feaksel.github.io/aviyonik-kablaj/ && node tests/smoke.mjs` (PowerShell).

## İçerik Haritası

| # | Bölüm | Sahne | Ses | Derinleşme | Laboratuvar |
|---|-------|------:|-----|------------|-------------|
| 00 | Telden Göreve | 3 | 02:00 | 4,7 bin kr | — |
| 01 | Elektriğin Fiziği ve Sinyal Bütünlüğü | 4 | 02:48 | 7,2 bin kr | Kablo Seçici & Gerilim Düşümü |
| 02 | İletkenler ve Yalıtım | 4 | 03:01 | 6,9 bin kr | — |
| 03 | Konnektörün Anatomisi | 4 | 03:08 | 5,9 bin kr | Konnektör Seçici |
| 04 | Krimp: Görünmeyen Kusursuz Bağ | 4 | 03:05 | 6,1 bin kr | Krimp Laboratuvarı |
| 05 | Kablo Hazırlığı ve Ekran Sonlandırma | 4 | 03:13 | 5,0 bin kr | — |
| 06 | Harness: Demetten Sisteme | 4 | 03:08 | 5,2 bin kr | Demet & Güzergâh |
| 07 | Kötü Ortam: Titreşim, Isı, Basınç, Sızma | 4 | 03:21 | 5,7 bin kr | — |
| 08 | Haberleşme Omurgası: Veri Yolları ve Kablolar | 4 | 03:42 | 6,4 bin kr | Veri Yolu & Sonlandırma |
| 09 | Havacılıkta EWIS ve Emniyet | 4 | 04:03 | 5,7 bin kr | — |
| 10 | Füze ve Uzay: Yüksek Riskli Kablaj | 4 | 04:10 | 7,3 bin kr | — |
| 11 | Üretim, Test ve Uçuşa Hazırlık | 4 | 03:34 | 6,3 bin kr | Kabul Testi & Arıza Teşhisi |
| 12 | Sahadan Dersler, Kontrol Listeleri, Ustalık | 4 | 04:08 | 6,3 bin kr | — |
| **Toplam** | **13 bölüm** | **51** | **43:20** | **~78,8 bin kr** | **6 lab** |

Her bölümün kendi renk paleti, özel çizilmiş canvas sahneleri, anlatı metni, 2 soruluk mini testi ve KaTeX formüllü derinleşme notları vardır. Tam anlatı metni ve testler: [`docs/SUNUM_METNI.md`](docs/SUNUM_METNI.md).

### Neler öğrenilir?

- **Temeller:** gerilim düşümü, gidiş-dönüş direnç, AWG, diferansiyel ikili, toprak/ekran/dönüş yolu, empedans, yansıma (Γ, VSWR).
- **Malzeme:** bakır ve kaplamalar (kalay/gümüş/nikel), yalıtım aileleri (PVC, ETFE/XL-ETFE, PTFE, poliimid/Kapton), alev-duman-toksisite, ASTM E595 vakum outgassing.
- **Konnektörler:** MIL-DTL-38999 Seri I–IV, 26482, 5015, D-sub 24308, Micro-D 83513, ARINC 801 fiber; insert/kodlama, kilit, aksesuarlar, 360° ekran.
- **İşçilik:** krimp mi lehim mi?; 4/8 oyuklu krimp, bellmouth, yalıtım boşluğu, kusur analizi, çekme testi (NASA-STD-8739.4A Tablo 12-1), arka kapak/keçe/zorlanma giderme, ısıyla büzüşme.
- **Harness:** şema → formboard, demet çapı/doluluk, bükülme yarıçapı (NASA Tablo 7-1), ayırma/kenetleme/aşınma, etiketleme ve izlenebilirlik.
- **Ortam:** titreşim ve yorulma, fretting korozyonu, yükseklik/basınç/Paschen, termal döngü, nem-tuz-akışkan, yıldırım/HIRF/EMP (DO-160G, MIL-STD-461G/464C).
- **Veri yolları:** ARINC 429, MIL-STD-1553B, AFDX/ARINC 664, Ethernet 1000BASE-T, quadrax, koaksiyel, güç ve diskret hatlar.
- **Emniyet ve kalite:** EWIS (14 CFR 25.1701 vd.), TWA 800, Swissair 111, Apollo 1 üzerinden çıkarılan dersler, ESD/FOD/takım kontrolü, test piramidi, TDR, kabul testleri, uçuşa hazırlık.
- **Alan rehberi:** 5 kapılı kontrol listeleri (Tasarım, Gelen Malzeme, Montaj, Test, Uçuşa Hazırlık) ve 18 standartlık kaynak haritası.

## Kullanım

- **Başlat:** Kapakta “Yolculuğu Başlat”. İlk tıklama tarayıcı otomatik oynatma kısıtını aşar; ses, animasyon ve altyazı birlikte ilerler.
- **Konsol:** Oynat/duraklat, önceki/sonraki sahne, zaman çizelgesine tıklama, hız, CC, ses, Derinleşme, tam ekran.
- **Çekmeceler:** `Bölümler` (içindekiler, ilerleme), `Ansiklopedi` (Derinleşme · Mini Test · Sözlük · Saha · Tarihçe). Çekmece açılırken ses duraklar.
- **Laboratuvarlar:** Üst çubuktaki “Laboratuvar” (`L`), açılışta aktif bölümün laboratuvarı; laboratuvar içi sol gezinme çubuğuyla 6 lab arasında geçilir. Bölüme bağlı olmayan durumlarda son açılan laboratuvar hatırlanır.
- **Saha Rehberi:** Ansiklopedi → Saha. Listeler tarayıcıda saklanır; “Sıfırla” ile proje bazında temizlenebilir.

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

İlerleme, tamamlanan sahneler, quiz cevapları, saha işaretleri ve tercihler tarayıcıda `telden-goreve-v1` anahtarıyla saklanır; Bölümler çekmecesinden sıfırlanabilir.

## Laboratuvarlar

| # | Laboratuvar | Ne yapar? | Dayanak |
|---|-------------|-----------|---------|
| 01 | Kablo Seçici & Gerilim Düşümü | AWG, akım, uzunluk, gerilim, sıcaklık sınıfı, ortam sıcaklığı, irtifa, demet tel sayısı ve eşzamanlı yük oranı; ΔV, izin verilen akım, iletken sıcaklığı ve öneri | Yaklaşık termal model; ilkeler SAE AS50881 / AIR6540 ile uyumlu |
| 02 | Konnektör Seçici | Ortam, titreşim, sinyal türü, kontak sayısı, bakım sıklığı, sızdırmazlık, ağırlık tercihi → 7 aile arasında kural tabanlı puanlama + gerekçe/uyarı | MIL-DTL-38999/26482/5015/24308/83513, ARINC 801 karakteristikleri |
| 03 | Krimp Laboratuvarı | 6 numunede kusur dedektifi (kabul/ret + gerekçe); AWG seçip çekme kuvveti sınırını uygulanan kuvvetle karşılaştırma | NASA-STD-8739.4A Tablo 12-1: 22/57, 20/92, 18/142, 16/183, 14/290, 12/459 N; çekme hızı 25,4 ± 6,3 mm/dk |
| 04 | Demet & Güzergâh | Tel sayıları, doluluk oranı, koaksiyel/poliimid seçenekleri → yaklaşık OD, R_min / R_opt, kenet aralığı önerisi | NASA-STD-8739.4A Tablo 7-1: 3×/10×, 6×/10×, 10×/15× OD |
| 05 | Veri Yolu & Sonlandırma | 1553B / ARINC 429 / AFDX; sonlandırma doğru/yanlış/yok, stub ve hat uzunluğu → Γ, VSWR, sağlık, osiloskop dalga formu | 78 Ω twinax/koaksiyel (1553/429), 100 Ω (AFDX); 1553 stub ~20 ft |
| 06 | Kabul Testi & Arıza Teşhisi | 4 arıza vakası; süreklilik, IR, ekran bond, TDR testlerini çalıştırıp teşhis koyma ve gerekçe okuma | Test piramidi yaklaşımı; kabul kriteri örnekleri öğreticidir |

## Proje Yapısı

```
aviyonik-kablaj/
├─ index.html                 Uygulama iskeleti (kapak, sinema, konsol, çekmeceler, lab katmanı)
├─ src/
│  ├─ main.js                 Durum makinesi, oynatıcı, altyazı senkronu, çekmeceler, quiz, saha rehberi, lab denetleyicisi
│  ├─ styles.css              Sinematik “gece laboratuvarı” arayüzü, bölüm paletleri, responsive
│  ├─ engine/                 draw.js (canvas primitifleri), kit.js (domain vektörleri: konnektör, uçak, roket,
│  │                          kablo, kontak, ölçü, callout…), stage.js (başlık/abstrakt arka plan), cover.js, captions.js
│  ├─ chapters/ch00.js–ch12.js  51 sahnenin özel canvas animasyonları
│  ├─ labs/                   6 interaktif laboratuvar + ortak denetim (index.js, common.js)
│  ├─ data/
│  │  ├─ chapters/ch00–ch12   Bölüm anlatıları, sahneler, quiz soruları
│  │  ├─ deep/ch00–ch12       KaTeX'li derinleşme HTML'leri
│  │  ├─ chapters.js, labs.js, glossary.js (150 terim), timeline.js (16 durak), fieldguide.js (5 kapı/40 madde/18 standart)
│  ├─ ui/icons.js             SVG ikon kütüphanesi
├─ public/
│  ├─ audio/                  chXX-sY.mp3 + manifest.json (51 sahne; süre ve kelime zamanlamaları)
│  └─ favicon.svg
├─ scripts/
│  ├─ qa-screenshots.mjs      Playwright görsel QA (--all, --ui, --cover, --labs, --chapters, --ch/--sc)
│  ├─ contact-sheet.py        QA ekran görüntülerinden kontak sayfaları (Pillow)
│  ├─ extract-narration.mjs   src/data → script/narration.json
│  ├─ generate_audio.py       yazgi-tts-1 + ffmpeg mastering + faster-whisper → mp3 + manifest.json
│  ├─ verify-numbers.mjs      62 sayısal + içerik bütünlüğü kontrolü
│  └─ export-sunum.mjs        docs/SUNUM_METNI.md üretimi
├─ tests/smoke.mjs            120 uçtan uca smoke testi (Playwright)
├─ docs/
│  ├─ PLAN.md                 Ürün ve prodüksiyon planı, kalite kapıları
│  ├─ QA-RAPORU.md            Görsel/işlevsel QA, test sonuçları, bulgu-giderme günlüğü
│  ├─ SUNUM_METNI.md          Tam anlatı metni (51 sahne + 26 test sorusu)
│  ├─ KAYNAKCA.md             Standartlar, literatür, kaza raporları, kapsam sınırları
│  └─ qa/                     QA ekran görüntüleri (çalışma çıktıları .gitignore dışı; cover + ui-cinema depoda)
├─ .github/workflows/deploy.yml   GitHub Pages (Actions) dağıtımı
```

## Yayın ve Teknik Notlar

- **Statik site:** Vite 8 (`base: './'`), GitHub Pages üzerinde alt yol (`/aviyonik-kablaj/`) altında da çalışır; tüm ses ve görseller göreli yolludur.
- **Ses üretimi:** `extract-narration.mjs` → `generate_audio.py` (yerel CUDA Python: `C:\Users\furka\.cache\yazgi-cuda\Scripts\python.exe`). Model `yazgi-tts-1`, ses `male-01`; `ffmpeg` ile ölçekleme/limiter, `faster-whisper` ile kelime hizalama. Telaffuz düzeltmeleri (ör. “AWG”, “MIL-DTL”, “harness”, “hava elverişliliği”) `generate_audio.py` içindeki sözlükte.
- **Erişilebilirlik:** çekmecelerde `aria-label` + `aria-hidden` durum yönetimi, `aria-live` altyazı bölgesi, klavye ile tam gezinme, `prefers-reduced-motion` desteği.
- **Gizlilik:** sunucu yoktur; ilerleme ve saha işaretleri yalnızca tarayıcı `localStorage`'ında tutulur.

## Lisans ve Kullanım

İçerik ve kod eğitim amaçlıdır. Standartların telif hakları ilgili kuruluşlara (SAE, IPC, NASA, RTCA, ASTM, ARINC, ECSS, ABD Savunma Bakanlığı vb.) aittir; bu sitede standartların tam metni değil, kamuya açık özet ve mühendislik pratiği aktarılır. Kaynakça için [`docs/KAYNAKCA.md`](docs/KAYNAKCA.md).
