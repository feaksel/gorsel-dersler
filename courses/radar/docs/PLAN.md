# SIFIRDAN RADARA — Ürün ve Prodüksiyon Planı

> **Yankıdan AESA’ya, Denizlerin Dijital Gözlerine**
> Elektrik-elektronik mühendisliği öğrencileri, teknik meraklılar ve savunma teknolojileri okurları için sesli, animasyonlu, etkileşimli Türkçe radar ansiklopedisi.

## 1. Vizyon

Bir radar darbesi havada ışık hızıyla ilerler, bir hedefe çarpar, küçücük bir yankı olarak geri döner ve bu gecikme ile frekans kaymasından hedefin nerede ve ne kadar hızlı olduğu çıkar. **Sıfırdan Radara**, bu zinciri en temel elektromanyetik fizikten başlayıp darbe sıkıştırma, Doppler/CFAR, faz dizileri ve AESA’ya; oradan gemi radarlarına ve Türkiye’nin millî radar ekosistemine (**CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP, KALKAN**) kadar tek bir sinematik deneyimde anlatır.

**Tek cümlelik hedef:** İzleyici, sesli animasyon sunumunun sonunda radar denklemini kurabilecek, dalga biçimi–çözünürlük–belirsizlik ödünleşimlerini açıklayabilecek, AESA’nın neden devrim olduğunu ve bir savaş gemisinin neden tek radarla değil bir sensör süitiyle çalıştığını anlayacak; CENK, ÇAFRAD, AKREP ve diğer millî sistemleri kaynak okuma disipliniyle değerlendirebilecektir.

### Hedef kitle
- Elektrik-elektronik, haberleşme, bilgisayar mühendisliği lisans öğrencileri.
- Savunma sanayii, denizcilik ve havacılık alanında çalışan mühendisler/teknik profesyoneller.
- Radara ve Türkiye’nin radar sistemlerine meraklı teknik okurlar.

### Pedagojik ilkeler
1. **Önce sezgi, sonra denklem, hemen ardından sayı.** Her kavram görsel bir motifikle (yankı, PPI, hüzme, dalga cephesi) tanıtılır; denklem ve çözümlü sayısal örnekle çivilenir.
2. **Tekrarlayan kahramanlar.** Yankı, PPI ekranı, radar denklemi, hüzme, T/R modülü, gemi silüeti ve ufuk eğrisi bölümler boyunca geri döner.
3. **“Neden böyle?” sorusu.** Her tasarım kararı bir ödünleşmeyle sunulur: neden 2× menzil 16× güç ister? Neden yüksek PRF belirsizlik doğurur? Neden denizde 400 km menzilli radar 36 km’de kalır? Neden dört sabit yüzey pahalıdır?
4. **Yanlış anlamaları açıkça düzelt.** “RKA geometrik alandır”, “AESA karıştırılamaz”, “iz kapasitesi = angajman sayısı”, “menzil tek başına yeterlidir” gibi yanılgılar kırmızı/uyarı kutularıyla işaretlenir.
5. **Aktif öğrenme.** 6 interaktif laboratuvar, 24 açıklamalı mini test, 126 terimlik sözlük, 14 duraklı tarihçe.
6. **Kaynak okuryazarlığı.** Türkiye’ye özel bölümlerde resmî üretici broşürü / basın ayrımı, ±%10 tolerans ve “yayımlanmamış” disiplini açıkça öğretilir.
7. **Erişilebilirlik.** Kelime bazlı altyazı, klavye kısayolları, odak tuzağı/geri dönüşü, `aria-selected`, mobil/tablet altyazı güvenli yerleşimi.

## 2. İçerik Haritası (12 Bölüm, 52 Sahne)

| # | Bölüm | Sahne | Laboratuvar | Ana fikir |
|---|-------|------:|-------------|-----------|
| 00 | Yankıyla Başlayan Hikâye | 3 | — | Radarın iki sorusu (mesafe, hız), sekiz halkalı zincir, bir asırlık tarih |
| 01 | Görünmeyen Dalganın Grameri | 4 | Radar Denklemi | EM dalga, bantlar, desibel, anten kazancı/hüzme, yakın-uzak alan, polarizasyon |
| 02 | Bir Yankının Güç Bütçesi | 4 | Radar Denklemi | Radar denkleminin türetimi, R⁴ laneti, RKA, gürültü/kayıp/SNR |
| 03 | Zamanın İçinden Gelen Yankı | 4 | Darbe & Sıkıştırma | Darbe-menzil, çözünürlük, PRF/eclipsing, LFM darbe sıkıştırma |
| 04 | Hareketin Frekans İmzası | 4 | Doppler & MTI | Doppler, clutter, MTI/kör hızlar, MTD, CFAR ve tespit |
| 05 | Hüzmenin Elektronik Dansı | 4 | Faz Dizisi & Hüzme | Dizi faktörü, grating lob, ağırlıklandırma, monopulse, mekanik/PESA/AESA |
| 06 | Radarın Dijital Devrimi | 5 | Faz Dizisi & Hüzme | T/R modülü, zarif bozulma, GaN/ısı, dijital hüzmeleme/MIMO, ECCM |
| 07 | Denizlerin Dijital Gözleri | 5 | Deniz Ufku & Radar Süiti | Ufuk, gemi radar süiti, multipath/deniz clutter’ı, dönen vs sabit yüzey, dünya örnekleri |
| 08 | Millî Gözün Doğuşu: CENK ve ÇAFRAD | 5 | Deniz Ufku & Radar Süiti | Millî radar yolculuğu, CENK ailesi, ÇAFRAD/ÇAFRAD METE, görev zamanlaması, platform karşılaştırması |
| 09 | AKREP ve Millî Radar Ailesi | 5 | Deniz Ufku & Radar Süiti | AKREP ailesi, ALPER/LPI, MURAD/ALP/KALKAN, katmanlı ağ, broşür okuma |
| 10 | Radar Tasarımı: Sıfırdan Sahaya | 5 | — | Tasarım akışı, sayısal bütçe, dalga biçimi seçimi, AESA boyutlandırma, test/kalibrasyon |
| 11 | Yarının Radarı ve Büyük Sentez | 4 | — | Gelecek teknolojiler, elektronik harp, SAR/ISAR, on ilke |

## 3. Deneyim Tasarımı

- **Kapak:** Canlı PPI taraması (menzil halkaları, dönen tarama konisi, dört hedef blip’i), alt bantta sinüzoid → chirp → sıkıştırılmış yankı morph’u; solda başlık ve CTA’lar.
- **Sahne:** 1600×900 mantıksal canvas; üstte ince marka çubuğu; güvenli içerik alanı x∈[80,1520], y∈[~190,740]; her sahnede özel animasyon.
- **Altyazı:** Kelime bazlı karaoke; mobil dikey/yatay ve tablet dikeyde videonun üstüne binmeyen ayrı tepsi.
- **Renk paletleri:** Bölüm başına iki vurgu rengi (amber/cyan, teal/blue, red/gold, orange/sky, purple/gold vb.).
- **Laboratuvarlar:** 1280×520 canvas + erişilebilir slider/segment/toggle kontrolleri + canlı readout’lar + “Nasıl deneyeyim?” yönlendirmesi.

## 4. Teknik Mimari

- **Vite + vanilla ES modülleri**, Canvas 2D, KaTeX (derinleşme), Playwright-core (QA/smoke).
- **Oynatma:** `audio.currentTime` görsel zamanın tek kaynağı; manifest yoksa kelime sayısından süre tahmini ve sessiz zamanlayıcı.
- **Ses hattı:** `extract-narration.mjs` → `generate_audio.py` (`yazgi-tts-1`, `male-01`) + `radar_pronunciations.py` + `ffmpeg` mastering + `faster-whisper` kelime hizalama → `public/audio/*.mp3` + `manifest.json`.
- **Dağıtım:** GitHub Actions → GitHub Pages (`base: './'`, `.nojekyll`).

## 5. Prodüksiyon Akışı ve Durum

| Aşama | İş | Çıktı | Durum |
|-------|----|-------|-------|
| P0 | Keşif, kaynak gereksinimleri, mimari devralma | PLAN | ✅ |
| P1 | Araştırma: temel radar fiziği, gemi radarları, TR resmî kaynakları (CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP, KALKAN) | `docs/KAYNAKCA.md`, `docs/arastirma/*.md` | ✅ |
| P2 | İçerik: 52 sahne anlatısı, 12 derinleşme, 24 quiz, 126 terim sözlük, 14 durak tarihçe | `src/data/*`, `docs/SUNUM_METNI` karşılığı | ✅ |
| P3 | TTS üretimi + kelime hizalama + manifest | `public/audio/*` | ✅ |
| P4 | Çekirdek uygulama: kapak, oynatıcı, konsol, altyazı, çekmeceler, lab kabuğu | `src/main.js`, `src/engine/*`, `src/ui/*` | ✅ |
| P5 | 12 bölüm canvas animasyonu (52 sahne) | `src/chapters/ch00–ch11.js` | ✅ |
| P6 | 6 interaktif laboratuvar | `src/labs/*.js` | ✅ |
| P7 | Tarihsel görsellerin indirilmesi/optimizasyonu, atıflar | `public/img/history/*`, `docs/KAYNAKCA.md` | ✅ |
| P8 | Görsel QA: 52 sahne + kapak + UI + 6 lab, rötuş turları | `docs/QA-RAPORU.md`, `docs/qa/` | ✅ |
| P9 | Bağımsız içerik/terminoloji incelemesi ve düzeltmeler | `docs/QA-RAPORU.md` | ✅ |
| P10 | Smoke testleri, sayısal doğrulama, build, GitHub Pages yayını ve canlı doğrulama | `tests/smoke.mjs`, `dist/`, canlı URL | ✅ |

### Kalite kapıları (definition of done)
- [x] 12 bölüm, 52 sahne eksiksiz; her sahnenin sesi + kelime zamanlaması var; toplam süre raporlandı.
- [x] 64/64 sayısal kontrol + 20/20 metin koruması geçiyor.
- [x] Smoke testleri geliştirme + üretim önizlemesi + canlı GitHub Pages üzerinde geçiyor; konsol hatası yok.
- [x] 6 lab, 24 quiz, 12 derinleşme, 126 terim, 14 tarihçe durağı çalışıyor.
- [x] CENK, ÇAFRAD, AKREP ve diğer TR sistemler ayrı sahneler ve ansiklopedi bölümleriyle kapsanmış.
- [x] Mobil/tablet altyazı çakışması 0 px; tarihçe görseli metne taşmıyor.
- [x] GitHub Pages’te yayında; canlı URL üzerinde doğrulandı.

## 6. Riskler ve Önlemler

| Risk | Etki | Önlem |
|------|------|-------|
| Askerî sistem değerlerinin sürüm/broşür farkları | Yüksek | Resmî ASELSAN sayfa/broşürleri + broşür tarihi dipnotu + “üretici beyanı, ±%10” etiketi; basın ayrı etiketlendi |
| Fizik/sayı hataları | Yüksek | `verify-numbers.mjs` (64 kontrol), bağımsız içerik incelemesi, sahnelerde denklemlerin lablarla aynı motordan gelmesi |
| 52 sahnenin görsel tutarlılığı | Orta | Ortak `engine/radar.js` motifleri (PPI, polar desen, blok, KPI, gemi/uçak), 1600×900 safe-area, QA kontak sayfaları |
| TTS telaffuz hataları (kısaltmalar, Türk sistem adları) | Orta | `radar_pronunciations.py` sözlüğü + `--dry-run` kalıntı denetimi + kelime hizalama kapsama kontrolü |
| Mobil altyazı taşması | Orta | Ayrı `.stage-stack` / altyazı tepsisi + 3 viewport için otomatik 0 px çakışma testi |
| Tarayıcı kapsamı | Düşük | Chromium (Chrome/Edge) ile test; Firefox/Safari ek duman testi önerilir |
