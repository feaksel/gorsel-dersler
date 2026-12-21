# QA Raporu — Sıfırdan Uyduya: Yörüngeden Yer İstasyonuna

**Tarih:** 21 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4, Python 3.12 (PIL — kapak/kontak sayfaları)
**Kapsam:** 13 bölüm / 55 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Föy / Tarihçe), 6 laboratuvar, bölüm sonu ve final kartları, üretim derlemesi ve `_site` alt yol yayını.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Sayısal doğrulama (`npm run verify`) | ✅ **118/118** sayısal kontrol + **12/12** metin koruması | `scripts/verify-numbers.mjs` (çıktı: 83 143 karakter derinleşme, 180 terim, 55 sahne, 26 soru, 45,8 dk ses) |
| Smoke testleri (`npm test`) | ✅ **120/120** — 0 başarısız, **0 konsol hatası** | `tests/smoke.mjs`; boş portta `vite preview` başlatır ve kapatır |
| Üretim derlemesi (`npm run build`) | ✅ başarılı; JS 862,7 kB (gzip 280,2 kB), CSS 83,79 kB (gzip 23,18 kB) | `dist/` |
| Alt yol derlemesi (`node scripts/build-site.mjs --only=uydu --skip-install`) | ✅ çıkış kodu 0; 1 ders + hub → `_site/` (36,0 MB) | `_site/courses/uydu/index.html`, `_site/assets/covers/uydu.webp`, `courses.generated.js` içinde `uydu` kaydı |
| Alt yol çalışma testi (`/courses/uydu/`) | ✅ geçici boş portta statik sunum: 31 varlık 200, 0 hata; `audio.currentSrc = .../courses/uydu/audio/ch00-s1.mp3`, `readyState=4`, `duration=42,69 sn`, 6 yazı tipi yüklendi | geçici doğrulama betiği (repoya eklenmedi); sunucu kapatıldı |
| Görsel QA (`qa:shots -- --all --ui --labs --devices`) | ✅ 55/55 sahne (%62 karesi), kapak, 7 UI görüntüsü, 6 lab, 12 mobil/tablet görüntüsü, 7 kontak sayfası; **0 konsol hatası** | `docs/qa/` |
| Seslendirme | ✅ 55/55 sahne MP3, toplam **2746,6 sn = 45:47 (45,8 dk)**, `yazgi-tts-1` / `male-01`, kelime zamanlamaları manifestte | `public/audio/manifest.json`, `public/audio/chXX-sY.mp3` |
| `course.json` + kapak | ✅ build doğrulaması geçti; `hub/cover.webp` 1200×675 WebP, 55 732 bayt (≤120 KB) | `course.json`, `hub/cover.webp` |
| Gerçek fotoğraf | ✅ 16 Wikimedia Commons WebP (≤1400 px, ≤180 KB), hepsi PD/CC0/CC BY/CC BY-SA; 13'ü tarihçe duraklarında, 7 bölümde sahne içinde | `public/img/history/*.webp`, `_downloads.json`, `docs/KAYNAKCA.md` |

> Vite'ın ">500 kB chunk" uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor; tüm varlıklar yerel, ağ isteği yok.

### Ortam / komutlar

```bash
cd courses/uydu
npm run verify                                         # 118 sayısal + 12 metin koruması
npm test                                               # 120 Playwright smoke testi (boş port, kendi preview'ı, kapanışta süreç temizliği)
npm run build                                          # dist/
npm run qa:shots -- --all --ui --labs --devices        # docs/qa/ (boş portta preview, kapanışta süreç temizliği)
cd ../.. && node scripts/build-site.mjs --only=uydu --skip-install   # _site/ (1 ders + hub)
```

QA betikleri sabit port kullanmaz (`net.createServer().listen(0)` ile boş port bulunur), `strictPort` ile `vite preview` başlatılır ve `taskkill /T /F` ile kapatılır. QA ekran görüntüsü betiği, headless Chrome'un CSS geçişlerini dondurmaması için çekim öncesi animasyon/geçişleri kapatır; gerçek tarayıcıda geçişler normal çalışır. Görsel inceleme için PIL ile kontak sayfaları üretildi (`docs/qa/_sheet-scenes-1…4.jpg`, `_sheet-labs.jpg`, `_sheet-ui.jpg`, `_sheet-devices.jpg`).

## 2. Smoke Testi Kapsamı (120 kontrol)

1. **Veri bütünlüğü ve kapak:** 13 bölüm, 55 sahne, 55 manifest kaydı, 45:47 toplam süre (40–55 dk), 26 açıklamalı quiz, her bölümde derinleşme, kapak açık, başlık “SIFIRDAN UYDUYA”, meta sayaçlar 13/55, Ansiklopedide 5 sekme (Föy dahil).
2. **Başlat / oynat / duraklat:** kapağın kapanması, otomatik oynatma, erişilebilirlik (`aria-hidden`), `#btn-play`, `Space`, sinema görünürlüğü.
3. **Sahne gezinme:** ileri/geri düğmeleri, `Shift+→` / `Shift+←`, `N`.
4. **Zaman çizelgesi:** segmente tıklayınca ilgili sahneye atlama ve tıklanan orana yakın konumlanma.
5. **Konsol ve kısayollar:** hız döngüsü, CC, ses, `C`/`M`/`S`, karaoke altyazı doluluğu + `.cur` vurgusu + `.done` ilerlemesi, `B`/`D`/`L`/`Esc`, odaklı düğmede `Space` davranışı.
6. **Ansiklopedi:** KaTeX render (`.katex`), derinleşme içeriği, 2 soruluk mini test ve 2/2 skor + açıklamalar + doğru seçenek işaretleri + `localStorage` (`gorsel-dersler-uydu-v1`), sözlük 180 terim + kategori etiketleri + arama, Föy sekmesi tabloları, tarihçe 16 durak + görsellerin yüklenmesi + taşma kontrolü, `Esc` ile kapanma.
7. **Bölümler çekmecesi:** 13 kart, karta tıklayınca bölümü açma, çekmece kapanması, aktif bölüm güncellemesi.
8. **6 laboratuvar:** her biri için açılış + canvas + kontrol sayısı + gezinmede aktiflik + slider/segment etkileşimi + kapanış; ayrıca yörünge (LEO 92,4 dk / 7,67 km/s ve GEO 23 sa 56 dk), link bütçesi (FSPL 170,9 dB, C/N₀ 75,7 dB-Hz, R_b 15,00 Mbit/s; 25 mm/sa yağmurda ~5 dB kayıp ve negatif marj), Doppler (UHF tepe kayma + CFO ön-düzeltme aç/kapat), CubeSat (3U varsayılanı yeşil denge, 17,97 W; küçük batarya/DoD uyarısı), GNSS (iyi geometri GDOP ≈ 2,62; kötü geometri >20), lab gezinme çubuğuyla geçiş, başlık güncellemesi, “İlgili bölümü aç” ve kapatma.
9. **Bölüm sonu kartı:** bitişte kart, sıradaki bölüm duyurusu, “Sonraki Bölüm”, geçişte kartın gizlenmesi.
10. **Final kartı ve devam:** son bölüm sonunda “Yolculuk Tamamlandı”, yeniden başlatma, kapağa dönüş, yenileme sonrası “Kaldığın yerden devam et” ve doğru bölüm/sahneye dönüş.
11. **Mobil ve tablet:** 390×844 dikey, 844×390 yatay ve 768×1024 dikeyde altyazı videonun üstüne binmiyor, yatay taşma yok, aktif altyazı parçası görünür; mobil lab düzeni tek sütuna iner, yatay taşma yok.
12. **Konsol / sayfa hataları:** test boyunca 0 hata.

## 3. Doğruluk Rötüşü (Standartlar, Sabitler, Formüller)

| Bulgu | Düzeltme | Doğrulama |
|---|---|---|
| GNSS laboratuvarı çözücüsü yanlış menzil alanı kullanıyordu (`rho` yerine km cinsinden `rhoKm` karışıyordu) | `src/labs/gnss.js` çözücüsü km tutarlı `rho` ile düzeltildi; iyi geometri `(40°,15°),(130°,45°),(220°,15°),(310°,55°)`, kötü geometri kümelenmiş güney `(170°,16°),…` olarak tanımlandı | `verify`: gürültüsüz çözüm hatası 0 m, gürültülü yatay hata 8,86 m; iyi GDOP 2,6242 / PDOP 2,3707 / HDOP 1,3255 / VDOP 1,9655; kötü GDOP 29,3504 / HDOP 18,3352; 5 ve 6 uyduyla iyileşme doğrulandı |
| `deep/ch00` GEO türetiminde ortalama yarıçap (6371 km) ile ekvator yarıçapı (6378 km) karışıyor; `r ≈ 42 157 km` ile `h = 35 786 km` tutarsız görünüyordu | Türetim ekvator yarıçapına göre yenilendi: `T = 86 164 s → r ≈ 42 164 km`, `h = 42 164 − 6378 = 35 786 km`; ortalama yarıçap konvansiyonunun 42 157 km verdiği açıkça not edildi. `ch01` sahnelerindeki 42 157 km / 35 786 km etiketleri kendi konvansiyonlarında tutarlı bırakıldı | `verify`: GEO hızı 3,0749 km/s, GEO periyodu 23,9284 sa, 35 786 km & 239 ms metin koruması |
| `deep/ch03`, `deep/ch04`, `ch04` sahne 2/4 ve lab etiketlerinde 550 km yörünge yuvarlamaları farklıydı (5737 s / 95,6 dk / %37,3 / 60,0 dk; enerji 17,96–9,56–8,40 Wh) | Tek yuvarlama setine getirildi: `T = 5730 s = 95,5 dk`, `f_e = 0,3722 (%37,2)`, `t_gölge = 35,6 dk`, `t_güneş = 59,95 ≈ 60,0 dk`; 3U örneği `P_yük = 3 + 8×0,38 = 6,04 W`, `P_sa = 17,97 W`, `E_üret = 17,95 Wh`, `E_tüket = 9,61 Wh`, marj `+8,34 Wh`, batarya ihtiyacı `3,58/0,40 ≈ 8,9 Wh` (12 Wh batarya, kullanılabilir 4,8 Wh) | `verify`: periyot 95,5021 dk, tutulma oranı 0,3722, tutulma süresi 35,55 dk, P_sa 17,9652 W, ortalama yük 6,04 W, üretim 17,9508 Wh, tüketim 9,6139 Wh, marj 8,337 Wh, batarya ihtiyacı 8,9468 Wh; lab readout'ları 17,97 W / 17,95 Wh / 9,61 Wh / +8,34 Wh / 8,95 Wh |
| `verify-numbers.mjs` anten kazancı ve hüzme genişliği kontrolleri `C_LIGHT` (km/s) birimini metreye çevirmeden kullanıyor, 167,7 dBi ve 0° gibi yanlış değerler üretiyordu | Dalga boyu `λ = c·1000 / f = 299 792 458 / 12e9 = 2,498 cm` olarak düzeltildi; `ch05` sahne 2'deki kullanılmayan hatalı `lam` satırı temizlendi (`lambdaM` zaten doğruydu) | `verify`: 2,4 m çanak kazancı 47,7 dBi, hüzme genişliği 0,73°, G/T 26,4 dB/K, gürültü tabanı 1 MHz −114,0 dBm / 36 MHz −98,437 dBm |
| ITU-R P.838-3 katsayıları, CubeSat CDS Rev. 14 (1U 10×10×10 cm ≤1,33 kg; 3U 10×10×34 cm ≤4 kg; 6U 10×20×30 cm ≤12 kg) ve 5 yıl deorbit kuralı kaynak doğrulaması | Katsayılar `src/data/p838.js` içine resmî Tablo 5 (yatay kutuplaşma) değerleriyle gömüldü; kaynaklar `docs/KAYNAKCA.md` ve `docs/arastirma/` notlarında; 5 yıl kuralı (FCC 2022 / IADC / ISO 24113) derinleşme ve 11. bölümde | `verify`: 12 GHz k=0,02386 / α=1,1825; 20 GHz k=0,09164 / α=1,0568; 25 mm/sa → 12 GHz 1,0733 dB/km (40°'de 5,0094 dB), 20 GHz 2,7506 dB/km (12,8375 dB); metin korumaları: CubeSat standartları, 5 yıl kuralı, Shannon ln 2, DVB-S2/S2X, GPS L1 1575,42 MHz & 1,023 Mchip/s, DSOC 31 milyon km, GEO 35 786 km & 239 ms |
| `course.json` ilk üretimde ses süresi 00:00 ve `audioSec: 0` idi | Ses manifesti tamamlandıktan sonra `course.json` gerçek değerlerle yeniden üretildi: `audioSec: 2747`, `cardStats` 46 dk, `modalStats` 45:47, bölüm `meta` süreleri manifestten | `verify`: `course.json metrics gerçek değerlerle uyumlu`, `chapters 13 satır ve meta biçimi`, `hub/cover.webp ≤120 KB` |

## 4. Görsel Rötüş Turları

İki tam görsel tur yapıldı. 1. tur: 55 sahne + kapak + UI + 6 lab + cihaz kareleri üretildi, kontak sayfaları ve sorunlu kareler yakın kırpılarak incelendi, bulgular düzeltildi. 2. tur: tüm kareler yeniden üretildi; düzeltmeler tek tek doğrulandı ve ek bulgular (grafik kiriş çizgileri, cihaz çekimleri) kapatıldı. Ses manifesti tamamlandıktan sonra son bir tam çekim daha alındı (kapakta `≈ 46 dk`, gerçek `45:47`).

### 4.1 1. Tur — bulgu → düzeltme → doğrulama

| # | Kare | Bulgu | Düzeltme | Doğrulama (2. tur) |
|---|---|---|---|---|
| V1 | `ch05-s3` | Gürültü tabanı çubuklarında 36 MHz çubuğu değer sütununun ve panelin üstüne taşıyordu | Çubuk genişliği `(n+130)/40 × 0,86` ölçeğine alındı | 36 MHz çubuğu −98,4 dBm etiketinin solunda bitiyor, panel içinde |
| V2 | `ch06-s4` | MODCOD kartı ve veri hızı grafiği formülle uyumsuz değerler (95,3 / 52,9 / 39,6 / 26,4 Mbit/s) gösteriyordu | Gerçek değerler: 16APSK 3/4 82,5 · 8PSK 2/3 55,0 · QPSK 3/4 41,25 · QPSK 1/2 27,5 Mbit/s (`R_b = R_s·log₂M·R_c`, `R_s = 27,5 Msym/s`); grafik ölçeği /90 | Kartta `R_b = 82,5 Mbit/s`, eşik 10,2 dB, marj +9,6 dB; basamaklar ve yatay çizgiler tutarlı |
| V3 | `ch03-s1` | Gölge yüz sıcaklığı −83 °C gösteriyordu; anlatım “eksi yüz elli” diyor | Animasyon aralığı `tHot = 121 ± 5 °C`, `tCold = −148 ± 4 °C`; gölge kartı −151 °C / T ≈ 125 K | Sıcak yüz +117 °C (394 K), gölge −151 °C (125 K); ışıma dengesi hesabı ve anlatımla uyumlu |
| V4 | `ch01-s1` | “Anlık uzaklık r” keyfî ölçekle gösteriliyordu | `p.st.r / A × 26 554 km` ile örnek yarı büyük eksen `a = 26 554 km` üzerinden gerçek km değeri | Panelde `a = 26 554 km` ve `r` aynı ölçekte; perijee/apojee aralığı elipsle tutarlı |
| V5 | `ch04-s4` | Başlıkta Kiril benzeri harf içeren “PETЕK” yazım hatası | “PETEK PANEL VE KART YIĞINI” olarak düzeltildi | Başlık doğru; kart yığını kesintisiz |
| V6 | `ch06-s2` | LDPC BER şelalesi grafiğinde keskin düşüşten sonra yükselen ikinci bir doğru vardı; eğri monoton değildi | Kök neden: `D.polygon` varsayılan `closed: true` açık eğrilerde baş–son kirişini çiziyordu. `closed: false` eklendi; LDPC eğrisi ve erfc tabanlı kodlanmamış QPSK eğrisi yenilendi | Şelale 1,0 dB civarında dik düşüp 10⁻⁷ tabanında düzleşiyor; kesikli turuncu eğri kodlanmamış QPSK; canlı nokta eğri üzerinde |
| V7 | `ch10-s1` | Menzil çemberi yayları sol paneldeki açıklama metninin üzerinden geçiyor, okunurluğu düşürüyordu | Alt açıklama şeridine koyu panel arka planı eklendi (yaylar arkasında kalıyor); etiketler ve uydu ikonları net | Alt iki satır temiz okunuyor; S1–S4 etiketleri ve `ALICI` rozeti yaylarla karışmıyor |
| V8 | `ch12-s3`, `ch08-s1`, `lab-orbit` | Yerçekimi desteği panelinde kesme/taşma; C&DH sahnesinde paket şeması dar; Yörünge labında hız profili çubukları alt panelde kesiliyordu | `ch12-s3`: yörünge çizimi panel içine kırpıldı, sağ panel yükseklikleri düzenlendi; `ch08-s1`: paket bölütleri ve uydu/çanak konumları yeniden ölçeklendi; `lab-orbit`: `barY = R.y + 252`, satır aralığı 28 px, perijee slider adımı 0,01 | Üç karede de metin/etiket taşması yok; lab-orbit çubukları ve formül kartı panel içinde |
| V9 | `Kapak (cover.png)` | Doppler/geçiş eğrisi dalga boyu fazla büyük; alt geçiş şeridi 900 px tuvalde taşıyordu | Dalga genliği 52 → 30 px, geçiş şeridi `y = 850`, `AOS/TCA/LOS` etiketleri yeni konuma alındı; kapak istatistikleri manifestten geliyor | Kapakta başlık, istatistikler (`13 · 55 · ≈ 46 dk · 6`) ve alt şerit kesilmeden okunuyor; `hub/cover.webp` 1200×675 |
| V10 | `lab-linkbudget` | Varsayılan LEO'da FSPL 171,0 dB / C/N₀ 75,6 dB-Hz çıkıyordu (slider adımı 0,2 log ölçeğinde değeri 12,09 GHz / 706 km'ye kaydırıyor); 25 mm/sa yağmur 50° elevasyonda 4,21 dB ve marj −3,4 dB veriyordu; başlıkla “C/N (dB)” eksen etiketi çakışıyordu; bütçe çubukları değer sütununa taşıyordu | Log eşlemeli slider adımları 0,01'e indirildi; LEO ön ayarı ve varsayılan elevasyon 40°; çakışan eksen etiketi kaldırıldı; bütçe çubuk ölçeği 128 px'e sınırlandı; C/N–yağış eğrisinin dolgu kama kirişi kaldırıldı (`fill: null, closed: false`) | Varsayılan: FSPL −170,9 dB, C/N₀ 75,7 dB-Hz, R_b 15,00 Mbit/s, C/N 4,9 dB, marj +0,9 dB; 25 mm/sa → kayıp −5,01 dB, negatif marj; grafik ve bütçe paneli temiz |
| V11 | `lab-doppler`, `lab-cubesat` | Doppler eğrisinde V şeklinin üzerine kapatan düz kiriş; CubeSat şarj–deşarj grafiğinde anlamsız dolgu | `closed: false`; CubeSat eğrisinde dolgu kaldırıldı (`fill: null`), `lab-doppler` dolgusu ince kaldı | Doppler'de temiz S-eğrisi ve tepe işaretleri; CubeSat'ta temiz şarj/deşarj dişli eğrisi |
| V12 | `lab-orbit` (ek) | Yörünge labında perijee slider'ı 0,1 adımla 400 km'yi tam tutturamıyordu | `step = 0,01` + biçimlendirme | LEO 400 km: T 92,4 dk, v 7,67 km/s, perijee/apojee aynı |
| V13 | `lab-linkbudget` / `ch05-s3` / `ch05-s4` | `ch05` sahnelerindeki eğrilerde de kapanış kirişi oluşabileceği tespit edildi (D.polygon `closed` varsayılanı) | Tüm açık eğri/ark çizimlerine (`ch02, ch03, ch05, ch06, ch07, ch08, ch09, ch11, ch12`, `labs/doppler, pass`) `closed: false` eklendi | `ch05-s3` FSPL çizgileri, `ch02-s3` profil eğrileri, `ch12-s3` hiperbolü, `ch09` yayları kirişsiz |
| V14 | `ch02-s3` (2. turda) | Fırlatma profili modeli Max-Q'yu 81 s'de 1025 kPa gösteriyordu (gerçek dışı; roket 7 km'de 2 km/s); MAX-Q rozeti grafik başlığına biniyor, fairing etiketi panel dışına taşıyor, alttaki fairing açıklaması panel kenarından kesiliyordu | `ascentModel` fiziksel ölçeğe getirildi: `h = 180(τ/300)²` (sonra üstel 205 km'ye), `v = 7,7(τ/540)^1,31`; Max-Q **75 s · 54,8 kPa · ~11 km · 0,58 km/s**; fairing 110 km'de **T+235 s**; eksen 210 km / 60 kPa; etiket konumları ve alt açıklama kısaltılıp sığdırıldı | Yeni karede Max-Q rozeti başlığın altında, fairing rozeti panel içinde, alt açıklama tek satır panel içinde |

### 4.2 2. Tur — doğrulama ve ek bulgular

| Alan | Kontrol | Sonuç |
|---|---|---|
| 55 sahne (%62) | Kontak sayfaları 4'lü gruplarla (`_sheet-scenes-1…4.jpg`) ve şüpheli kareler tam çözünürlükte/kırpılmış incelendi: boş/tekrarlı kompozisyon, kesilen etiket, düşük kontrast, taşan çizim, yanlış fizik | 55/55 sahne dolu kompozisyon; V1–V14 düzeltmeleri yerinde; kalan karelerde taşma/çakışma yok; düşük kontrastlı mono yardımcı etiketler koyu zemin üzerinde okunur |
| 6 lab | `lab-orbit`, `lab-pass`, `lab-linkbudget`, `lab-doppler`, `lab-cubesat`, `lab-gnss` tam çözünürlükte | Tüm paneller ve formül kartları sınırlar içinde; sayısal readout'lar `verify` ile uyumlu; lab gezinme çubuğu ve “İlgili bölümü aç” görünür |
| Kapak + UI | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep/quiz/glossary/sheet/timeline.png` | Kapakta başlık/CTA/istatistikler net; Ansiklopedi sağ çekmecesi 5 sekme; KaTeX formülleri, quiz, kategori çipli sözlük, Föy tabloları, fotoğraflı tarihçe düzgün |
| Dinamizm | Her sahnede sürekli hareket eden en az bir öğe (akan paket/dalga, tarayan imleç, canlı sayaç, dönen Dünya/uydu, yayılan çember) kod düzeyinde ve %62 karelerinde doğrulandı; `prefers-reduced-motion` korunuyor | 55/55 dinamik |
| Cihaz rötüşü | 390×844 ve 768×1024: kapak, 2 sahne (`ch02-s2` ve fotoğraflı `ch07-s2`), Bölümler çekmecesi, `lab-gnss` ve `lab-linkbudget` → 12 görüntü (`dev-mobile-*.png`, `dev-tablet-*.png`) | Yatay taşma yok; altyazı ve kontrol çubuğu çakışmıyor; lablar tek sütuna inip kaydırılabiliyor; çekmece tam genişlikte; fotoğraflı sahne tuval içinde kalıyor |
| Konsol | Tüm QA çalışmalarında konsol/sayfa hatası toplayıcı | 0 hata; `console-errors.log` oluşmadı |

### 4.3 Cihaz görüntüleri

- Mobil (390×844): `docs/qa/dev-mobile-cover.png`, `dev-mobile-scene.png`, `dev-mobile-scene2.png`, `dev-mobile-sidebar.png`, `dev-mobile-lab-gnss.png`, `dev-mobile-lab-linkbudget.png`
- Tablet (768×1024): `docs/qa/dev-tablet-cover.png`, `dev-tablet-scene.png`, `dev-tablet-scene2.png`, `dev-tablet-sidebar.png`, `dev-tablet-lab-gnss.png`, `dev-tablet-lab-linkbudget.png`
- Kontak sayfası: `docs/qa/_sheet-devices.jpg`

## 5. Repoda Kalan QA Görselleri ve Depolama

- **İzlenen (git):** `docs/qa/cover.png`, `docs/qa/ui-cinema.png`, `docs/qa/ui-sidebar.png`, `docs/qa/ui-ency-{deep,quiz,glossary,sheet,timeline}.png` (7 UI), `docs/qa/lab-{orbit,pass,linkbudget,doppler,cubesat,gnss}.png` (6 lab) — toplam 14 PNG.
- **Yerel üretilen, `.gitignore` ile dışlanan:** 55 sahnenin %62 kareleri (`chXX-sY.png`), 12 cihaz görüntüsü (`dev-*.png`), 7 kontak sayfası (`_sheet-*.jpg`) ve `console-errors.log` (hata yoksa oluşmaz). Toplam ~31 MB olduğu için altın standarttaki (`courses/telecom`) yaklaşımına uygun olarak depo boyutu şişirilmedi; `npm run qa:shots -- --all --ui --labs --devices` aynı kareleri yeniden üretir.
- Kapak küçük resmi: `hub/cover.webp` — 1200×675 WebP (kalite 90, method 6), 55 732 bayt ≤ 120 KB.

## 6. Bilinen Sınırlar / Kabul Edilenler

- Vite üretim uyarısı: tek chunk > 500 kB (JS 862,7 kB). Bilinçli kabul; sayfa yerel çalışır, ilk yükleme gecikmesi yok denecek kadar kısadır.
- Yağmur zayıflaması: ITU-R P.838-3 katsayıları gerçek; ancak 3 km sabit yağmur katmanı ve `L = 3/sin θ` modeli basitleştirmedir. Sahnede, labda ve README'de “gerçek sistem tasarımında ITU-R P.618-14 etkin yol indirgemesi ve aşılma istatistikleri uygulanır” notu açıkça yer alır.
- Tarihçe: 16 durağın 13'ünde gerçek fotoğraf, 3'ünde (Navstar/GPS dönemi, ilk CubeSat fırlatmaları gibi) özgün teknik illüstrasyon kullanıldı; fotoğraflı durakların tamamında yazar/lisans atfı kart altında görünür.
- Sözlük 180 terimdir (brief hedefi ~150); `course.json` ve README gerçek değeri (180) raporlar.
- Ansiklopedi “Föy” sekmesi brief'teki ek sekme önerisidir: yörünge tipleri, bantlar, DVB-S2X MODCOD tablosu, sabitler ve formül föyü içerir.
- `npm test` sırasında manifest tamamlanmadan önce 1 kontrol (manifest kapsamı) başarısız oluyordu; ses üretimi bittikten sonra manifest 55/55 sahne ve 2746,6 sn ile doğrulandı ve son koşu 120/120 geçti.

## 7. PR Öncesi Kontrol Listesi

- [x] `courses/uydu/` dışında hiçbir dosya değişmedi (kök `index.html` yanlışlıkla kopyalanmıştı, `git restore` ile geri alındı; `git status` yalnızca `courses/uydu/`)
- [x] `npm run verify` yeşil (118 sayısal + 12 metin koruması ≥ 40)
- [x] `npm test` yeşil (120/120 ≥ 50, 0 konsol hatası, mobil/tablet taşma yok)
- [x] `npm run build` yeşil; `_site` alt yolundan (`/courses/uydu/`) uygulama, ses ve görseller yükleniyor
- [x] 13 bölüm, 55 sahne, manifest 55/55, ses 45:47 (40–55 dk aralığında)
- [x] 6 lab çalışıyor ve test edildi
- [x] 16 gerçek fotoğraf + lisans tablosu; 7 bölümde sahne içi fotoğraf, 13 tarihçe durağında fotoğraf
- [x] KaTeX derinleşme 83 143 karakter (≥ 60 000), 26 quiz, 180 terim, 16 duraklı tarihçe
- [x] En az iki görsel rötüş turu + cihaz turu yapıldı ve bu rapora işlendi; `docs/qa/` kareleri mevcut
- [x] `course.json` build doğrulamasından geçti; `hub/cover.webp` 1200×675 ≤ 120 KB
- [x] Açık süreç bırakılmadı (preview/browser/TTS kilitleri serbest)
