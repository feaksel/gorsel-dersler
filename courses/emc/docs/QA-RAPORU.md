# QA RAPORU — Sıfırdan EMC'ye: Gürültüden Uyuma

**Tarih:** 18 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4
**Kapsam:** 13 bölüm / 55 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe / Kurallar), 6 laboratuvar, bölüm sonu ve final kartları, üretim derlemesi, hub kaydı.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|---|---|---|
| Görsel QA — 55 sahne (`%62` anı) | ✅ 55/55 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s4.png`; kontak sayfaları `docs/qa/_sheet-1…7.jpg` |
| Kapak + UI ekran görüntüleri | ✅ 9/9 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-rules.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-modes.png`, `lab-filter.png`, `lab-shielding.png`, `lab-looparea.png`, `lab-standards.png`, `lab-esd.png` |
| Cihaz görüntüleri (mobil/tablet) | ✅ 8/8 | `dev-m390-{cover,cinema,rules,lab}.png`, `dev-t768-{cover,cinema,rules,lab}.png` |
| Smoke testleri (`npm test`) | ✅ **120/120** — `dist/` önizlemesi, boş portta | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **138/138** (93 sayısal + 45 veri/metin koruması) | `scripts/verify-numbers.mjs` |
| Dinamizm (iki zaman karesi) | ✅ 55/55 sahnede hareket; örnek piksel farkı 52/55 sahnede ≥ %1, en düşük 3 sahnede %0,3–1,0 (görsel doğrulandı) | `docs/qa/dynamism.json` |
| Üretim derlemesi (`npm run build`) | ✅ başarılı; JS 857,6 kB (gzip 279 kB), CSS 83,0 kB (gzip 23 kB) | `dist/` |
| Hub derlemesi | ✅ `node scripts/build-site.mjs --only=emc --skip-install` | `_site/courses/emc/`, `_site/courses.generated.js` |
| Hub kapak görseli | ✅ `hub/cover.webp` 1200×675, **45,9 KB** (≤ 120 KB) | 1600×900 `docs/qa/cover.png`'den PIL/Lanczos, WebP q86 |
| Konsol hataları | ✅ sıfır (QA ve smoke testleri boyunca) | `console-errors.log` oluşmadı |

> Vite'ın “>500 kB chunk” uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor.

### Ortam / komutlar

```bash
npm run dev                                # 127.0.0.1 (varsayılan Vite portu)
npm run qa:shots -- --all --ui --labs      # 55 sahne + kapak + UI + 6 lab + cihazlar → docs/qa/ ; boş port
npm test                                   # 120 Playwright smoke testi (dist önizlemesi, boş port)
npm run verify                             # 138 kontrol (93 sayısal + 45 veri/metin koruması)
npm run build                              # üretim paketi
node scripts/build-site.mjs --only=emc --skip-install   # worktree kökünden hub + ders
```

Test ve QA betikleri **sabit port kullanmaz**: `net.createServer().listen(0)` ile boş port bulunur, `vite preview --strictPort` başlatılır, iş bitince süreç kapatılır. QA betiği headless Chrome'un CSS geçişlerini dondurması nedeniyle ekran görüntüsü öncesi `transition/animation: none` enjekte eder; gerçek tarayıcıda geçişler normal çalışır.

## 2. Smoke Testi Kapsamı (120 kontrol)

1. **Veri bütünlüğü & kapak (9):** 13 bölüm, 55 sahne, 55 manifest kaydı, toplam anlatım 2711,55 sn (45:11; `yazgi-tts-1` `male-01`), 26 quiz (her bölümde 2), her bölümde >3.000 karakter derinleşme (toplam 93.082), kapak açık, kapak başlığı EMC kimliğinde.
2. **Başlat / oynat / duraklat (4):** kapaktan başlatma, otomatik oynatma, `#btn-play`, `Space` ile yeniden başlatma.
3. **Sahne gezinme (5):** ileri/geri düğmeleri, `Shift+→` / `Shift+←`, `N` kısayolu.
4. **Zaman çizelgesi (2):** segmente tıklayınca sahneye atlama ve tıklanan orana yakın zamana konumlanma.
5. **Konsol & kısayollar (15):** hız döngüsü, odaklı düğmede `Space` davranışı, CC, `C`, `M`, `S`; altyazı kelime/parça doluluğu, `done`/`cur` karaoke sınıfları; `B`, `D`, `L`, `Esc` kısayolları.
6. **Ansiklopedi (26):** KaTeX'li derinleşme + ≥3 çözümlü örnek + hata/saha notu; mini test 2 soru → doğru cevaplarla **2/2**, açıklamalar, doğru seçenek işaretleri, `localStorage` (`gorsel-dersler-emc-v1`) kaydı; sözlük 164 terim + kategori etiketleri + “Faraday” araması; tarihçe 16 durak, ≥14 gerçek fotoğraf yüklendi, görselin metin sütununa taşmadığı yerleşim kontrolü; **Kurallar sekmesi 20 kural + 2 kontrol listesi + ≥16 madde**; `Esc` ile kapatma.
7. **Bölümler çekmecesi (3):** 13 kart, karta tıklayınca bölümü açma + çekmeceyi kapatma, aktif bölüm 04.
8. **6 laboratuvar (26) + lab'a özgü sayısal testler (18):**
   - Her lab: açılış + canvas + kontrol + ≥5 okuma + gezinmede aktiflik + slider/segment etkileşimi + kapanış; lab gezinme çubuğuyla geçiş, başlık güncelleme, “İlgili bölümü aç” (Filtre → Bölüm 05), kapat düğmesi.
   - Mod: diferansiyele geçince CM akımı sıfıra düşer, DM mA cinsinden hesaplanır.
   - Filtre: tür değişince ekleme kaybı güncellenir; DM gürültüde CM şok “Uyarı” verir.
   - Ekranlama: 15 cm yarık + 1 GHz’de rezonans → toplam SE < 5 dB; rezonans frekansı raporlanır.
   - Döngü alanı: ayrım 50→10 mm gürültüyü değiştirir; dB kazancı raporlanır.
   - Standartlar: ticari uçakta MIL “Uygulanmaz” + DO-160G kategorisi; askeri uçakta **8 / 19** zorunlu test.
   - ESD: kalan gerilim + risk durumu; surge seçilince enerji J cinsinden gösterilir.
9. **Bölüm sonu kartı (4):** kart açılır, sıradaki bölümü duyurur, “Sonraki Bölüm” 01’i açar, kart gizlenir.
10. **Final kartı & devam (6):** “YOLCULUK TAMAMLANDI”, EMC başlığı, yeniden başlat düğmesi, kapağa dönüş, yenileme sonrası “Kaldığınız yerden devam et” ve 03/2 sahnesine dönüş.
11. **Mobil / tablet (10):** 390×844, 844×390, 768×1024 — altyazı sahnenin üstüne binmez, yatay taşma yok, kontrol çubuğu görünüm içinde; 390×844’te Kurallar sekmesi 20 kartla taşmadan açılır.
12. **Konsol / sayfa hataları (1):** test boyunca 0 hata.

## 3. Görsel Rötüş Turları (bulgu → düzeltme → doğrulama)

### Tur 1 — Tüm sahneler + kapak + UI + 6 lab + cihazlar

`npm run qa:shots -- --all --ui --labs` ve kontak sayfaları (`_sheet-1…7.jpg`) gözle incelendi; ayrıca `dev-m390-*` / `dev-t768-*` görüntüleri açıldı.

| # | Bulgu (kanıt) | Düzeltme | Doğrulama |
|---|---|---|---|
| 1 | **Altyazı sahnenin alt bantlarını örtüyordu**: `ui-cinema.png`’de altyazı kutusu `ch00-s1` alt şeridini kapatıyordu (`.captions` sahne üzerine absolute konumluydu) | `styles.css`: altyazı tüm genişliklerde sahnenin altında ayrı bant (`position: static; min-height: 50px`), `.stage-stack` yüksekliği altyazı payıyla yeniden hesaplandı; kapalıyken sahne genişler | Yeni `ui-cinema.png`, `cover.png`; smoke “altyazı videonun üstüne binmez” (mobil/tablet + masaüstü) |
| 2 | `ch00-s1`: düğüm kartlarında ikonlar alt açıklama metnine biniyordu (“anahtarlama · motor · ESD” üzerinde dalga) | İkonlar kartın sağ üst köşesine taşındı ve küçültüldü; alt metinle çakışma kalktı | `ch00-s1.png`, `ui-cinema.png` |
| 3 | `ch00-s3`: spektrum limit eğrisi 0,15–0,5 MHz arasında 20 dB yerine 10 dB düşüyordu (limit 66→46 yerine 66→56 olmalı) | `limitFn` eğimi 10/log₁₀(10/3) olarak düzeltildi | `ch00-s3.png`: limit 66→56→60 dBµV; ölçülen tepeler limitin altında |
| 4 | `ch01-s1`: alt bant kartındaki “30 MHz sınırı…” notu son bant etiketinin üzerine biniyordu | Çakışan not kaldırıldı (bilgi anlatım ve sahnelerde mevcut) | `ch01-s1.png` |
| 5 | `ch03-s2`: “geçiş bölgesi…” açıklaması kart altından 4 px taşıyordu | Kart yüksekliği 126 px’e, yazı tabanı `axisY+44`’e çekildi | `ch03-s2.png` |
| 6 | `ch04-s2`: kılavuzdaki `stateT(lNh, u)` tanımsız değişken hatası riski (build öncesi statik inceleme) | “t = 50 µm” sabit etiketle değiştirildi, yardımcı kaldırıldı | Build + 55/55 QA render, 0 konsol hatası |
| 7 | `ch04-s4`: ferrit modeli ile metin/rozet değeri tutarsızdı (22,6 dB / X eksik) | Model `R=2·600u/(1+u²)`, `X=0,45·600(1−u)/(1+u²)` olarak laboratuvar ve sahnelerde eşitlendi; rozet 22,3 dB | `verify`: `|Z|=600 Ω`, IL 22,28 dB; `lab-filter.png`, `ch04-s4.png` |
| 8 | `ch06-s3`: 90° kesişim dairesi dikey hattın başlangıcından kopuk görünüyordu | Dikey hat ve akış `y+108`’den başlatıldı | `ch06-s3.png` |
| 9 | `ch09-s3`: yıldırım fotoğrafı altındaki atıf satırı ile kod kartı arasında 2 px boşluk vardı | Fotoğraf yüksekliği 170→162 px | `ch09-s3.png` |
| 10 | `ch12-s1`: ortak mod dönüş akışı çapraz/yanlış konumda çiziliyordu | Akış parazitik kapasite dalı boyunca dikey hatta alındı | `ch12-s1.png` |
| 11 | `ch12-s4`: alt kapanış kartı açıklamaları tek satırda sıkışıyordu | Metinler kısaltıldı, sığdığı doğrulandı | `ch12-s4.png` |
| 12 | `lab-shielding`: “yarık 26 mm” etiketi yarık/düvar üzerine biniyor; “λ/2 rezonansı 5,77 GHz” etiketi eğrinin üzerindeydi | Etiket yarığın üstüne, rezonans etiketi sağ kenarda grafik üstüne taşındı | `lab-shielding.png` |
| 13 | `lab-esd`: “C 1,0 nF” etiketi TVS etiketleriyle üst üste biniyordu; “zaman (log)” ekseni “1 ms” tikine biniyordu | C etiketi kapasitörün üst-sağına, zaman etiketi alt eksenin +34 px altına alındı | `lab-esd.png` |
| 14 | `lab-looparea`: “bütçe 5 mV” etiketi eğrinin geçtiği sağ kenardaydı | Etiket sol üste alındı | `lab-looparea.png` |
| 15 | `dev-m390-lab.png`: laboratuvar üst çubuğunda “İlgili bölümü aç” düğmesi başlığın üzerine biniyordu | ≤760 px: düğme ikon-only (metin görsel olarak gizli, `aria-label` korunur), başlık `max-width: 52vw` | `dev-m390-lab.png`, smoke mobil lab testi |
| 16 | `cover.png`: spektrum nehri alt sol bilgi satırının arkasından geçip okunurluğu düşürüyordu | Kalkan + spektrum çiziminden sonra sol okunabilirlik perdesi ve alt-sol ek koyu bant eklendi | `cover.png`, `hub/cover.webp` |
| 17 | `ch10-s4`: fotoğraf altı atıf ile “aynı sinyal, iki prob” kartı arasında yeterli boşluk yoktu (hesapla 16 px) | Fotoğraf yüksekliği 180→156 px | `ch10-s4.png` |
| 18 | `ch08-s3`, `ch06-s4`, `ch03-s4` gibi yoğun sahnelerde alt bilgi şeritleri altyazı katmanıyla çakışabiliyordu (CSS düzeltmesi öncesi) | #1’deki altyazı düzeni tüm sahneleri çözdü; 55/55 kare yeniden çekildi | `_sheet-1…7.jpg` tam tur |

### Tur 2 — Düzeltme sonrası tam yeniden çekim

`npm run build` sonrası `npm run qa:shots -- --all --ui --labs` baştan çalıştırıldı (55 sahne + kapak + 8 UI + 6 lab + 8 cihaz görüntüsü; “Konsol hatası yok”). Kontak sayfaları ve değişen kareler tek tek açıldı:

- `cover.png`: başlık, “≈ 45 dk”, alt bilgi ve spektrum net; spektrum yalnızca kalkan altında görünür.
- `ui-cinema.png`: altyazı sahnenin altında; alt şerit ve tüm kartlar görünür; header lead 3 satır tam.
- `ch00-s1`, `ch00-s3`, `ch03-s2`, `ch04-s2`, `ch04-s3`, `ch04-s4`, `ch06-s1…s4`, `ch07-s1…s4`, `ch08-s1…s4`, `ch09-s1…s5`, `ch10-s1…s4`, `ch11-s1…s4`, `ch12-s1…s4`: taşma, kesik etiket, üst üste metin, düşük kontrast yok.
- `lab-*.png` (6/6): okumalar, grafikler, etiketler ve kontrol satırları net; `lab-shielding` 15 cm yarık/1 GHz’de SE 15,5 dB gösterir; `lab-esd` varsayılan 157,9 V “RİSKLİ”, 33 Ω / 10 nH / 10 nF / 12 V ile ~26 V korumalı.
- `dev-m390-*`, `dev-t768-*`: kapak, sinema + altyazı, Kurallar çekmecesi, lab; taşma/çakışma yok.
- **Tur 2’de yeni bulgu kalmadı** (kalan gözlemler kozmetik aralık/renk düzeyinde olmayıp düzeltme gerektirmedi).

### Cihaz / responsive matrisi

| Görünüm | Yatay taşma | Altyazı | Çekmeceler / Lab | Kanıt |
|---|---|---|---|---|
| 390×844 (mobil dikey) | Yok (`scrollWidth ≤ innerWidth`) | Sahne altında ayrı bant, ≤1 px boşluk | Kurallar 20 kart taşmadan; lab tek sütun, üst bar ikon düğme | `dev-m390-*.png`, smoke |
| 844×390 (mobil yatay) | Yok | Sahne altında, kontrol çubuğu görünüm içinde | — | smoke |
| 768×1024 (tablet dikey) | Yok | Sahne altında | Kural/lab görünümü | `dev-t768-*.png`, smoke |
| 1440×900 / 1600×900 (masaüstü) | Yok | Sahne altında | Tüm çekmeceler + 6 lab | `ui-*.png`, `lab-*.png` |

## 4. İçerik ve Doğruluk Rötüşü

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| 1 | MIL-STD-461G test sayısı ilk taslakta “21” yazılmıştı; Tablo IV’te 19 test vardır (CE 3 + CS 10 + RE 3 + RS 3; CS106 kaldırılmış, CS117/CS118 eklenmiş) | `ch09` anlatımı, canvas başlığı, deep not ve `course.json`/arşiv notu **19 test** olarak düzeltildi | `verify`: metin koruması “On Dokuz Test”, `ch09-s4` sesi “19 test” diyor, `lab-standards` askeri uçakta 8/19 |
| 2 | `ch04-s2` anlatımında 1 MHz→100 MHz deri derinliği “yüzde birine düşer” deniyordu (doğrusu onda birine: 66 µm → 6,6 µm) | “onda birine düşer” olarak düzeltildi; ses yeniden üretildi (`ch04-s2`) | `verify` metin koruması + manifest kelimeleri “10'da birine” |
| 3 | `ch01-s3` kapasitif örnek ilk taslakta 10× küçüktü (3,5 pF / 16 mA); doğrusu 35,4 pF ve 160 mA | Metin 35 pF / 160 mA olarak düzeltildi; `ch01-s3` sesi yeniden üretildi | `verify`: C=35,42 pF, i=160,2 mA; metin koruması |
| 4 | `lab-filter` LC bileşenleri 100 µH + 10 µF yazıyordu (f₀=5 kHz); 50,3 kHz için C=100 nF gerekir | Etiket 100 nF yapıldı; deep ch05 hesabı 100 µH+100 nF ile uyumlu | `verify`: f₀=50,33 kHz, IL 51,92 dB |
| 5 | `deep/ch07` yalnızca 2 çözümlü örnek içeriyordu (standart ≥3) | Decoupling bağlantı endüktansı örneği eklendi (1 nH vs 6 nH → 15,6 dB) | `verify`: her derinleşmede ≥3 `worked` |
| 6 | `deep/ch09` KaTeX formülü içermiyordu | Izgara içi EIRP→alan şiddeti formülü + “Çözümleme 4” eklendi | `verify`: her derinleşmede `$…$` formülü |
| 7 | `ch12-s4` anlatımı 126 kelimeyle 70–125 hedefini aşıyordu | Açılış cümlesi kısaltıldı (124 kelime); `ch12-s4` yeniden üretildi | `verify`: anlatım uzunlukları 70–125 |
| 8 | `deep/ch05` ferrit örneği lab modeliyle (373 Ω) farklı bir ara değer (330 Ω) kullanıyordu | 373 Ω (R≈330, X≈173) → 18,5 dB olarak eşitlendi | `verify` model değerleriyle uyumlu |
| 9 | Fotoğraf atıflarında yazım hatası (Skorporn → Skontorp), `ch04-s2` tablo etiketleri | Düzeltildi | `verify` metin korumaları |
| 10 | Metin/sözlük: “tüm testler”, “3,5 pF”, “yüzde birine”, “das H”, “minimum yük”, Kiril karakter (HALKА) gibi ilk taslak kalıntıları | Temizlendi; her biri için `verify` metin koruması eklendi | `verify` 45/45 veri-metin koruması |

**Doğrulanan standart özetleri (eğitim amaçlı, kaynaklarla sınırlı):**
- CISPR 32 / EN 55032 sınıf B: iletim 0,15–0,5 MHz 66→56 (QP) / 56→46 (AV); 0,5–5 MHz 56/46; 5–30 MHz 60/50 dBµV. Işıma 3 m: 30–230 MHz 40; 230–1000 MHz 47 dBµV/m; 10 m’de 10 dB düşük.
- FCC Part 15 Subpart B sınıf B iletim limitleri CISPR 32 sınıf B ile aynı; sınıf B ışıma 3 m: 40 / 43,5 / 46 / 54 dBµV/m (30–88 / 88–216 / 216–960 / >960 MHz).
- DO-160G (Aralık 2010; Change 1 2014; ilk sürüm 28 Şubat 1975): 26 bölüm; Böl. 21 kategorileri B/L/M/H/P/Q; Böl. 20 kategorileri harflerle (B, D, F, G, L, R, S, T, W, Y), Kategori B ışıma 20–25 V/m (100 MHz–1 GHz), 25 V/m (1–8 GHz), 38 V/m (8–12 GHz); Böl. 22 pin 3/3 Seviye 3 = 600 V / 24 A, kablo tek darbe 3/3 Seviye 3 = 600 V / 120 A, çoklu patlama L (dalga 3) Seviye 3 = 360 V / 6 A; Böl. 25 = 15 kV hava deşarjı.
- MIL-STD-461G (11 Aralık 2015): 19 test; Tablo V platform matrisi (A/L/S/—); Hava Kuvvetleri uçak satırı 8 A + 3 L + 3 S; CS106 kaldırıldı, CS117/CS118 eklendi. 17 Nisan 2026’da H sürümü yayımlandığı not edildi; sözleşmede yazılı sürümün esas olduğu vurgulandı.
- Bu dersin dili **eğitim ve farkındalık**tır; “geçer” iddiası içermez. İlgili sahnelerde, lablarda ve deep notlarda bu uyarı açıkça bulunur.

## 5. Sayısal Doğrulama (`npm run verify` — 138/138)

- **93 sayısal kontrol:** dalga boyu (50 Hz–5 GHz, λ/2π), dB/dBµV dönüşümleri, bütçe ve marj, kapasitif kuplaj (35,42 pF / 160,2 mA), endüktif kuplaj (2 V), köşe frekansları (318/159 MHz), 3 m/10 m dönüşümü (10,46 dB ≈ 10), EIRP→alan şiddeti (95,26 / 84,77 dBµV/m), tel/şerit empedansları (62,83 Ω / 628 Ω / 12,57 Ω), döngü gerilimleri (62,83 µV / 15,71 mV / 3,14 mV), deri derinliği (66,1 / 6,61 / 2,09 µm, 9,35 mm), soğurma (6,57 / 65,7 dB), yansıma (108,1 dB), açıklık SE (0 / 9,54 / 17,5 dB), yarık rezonansları (0,999 / 2,998 GHz), petek (29,3 GHz, 64 dB), çoklu delik (20 dB), LC (50,33 kHz, 51,92 dB), Pi (60 dB), ferrit (600 Ω, 22,28 dB), CM şok (42,0 dB CM / 7,07 dB kaçak DM), Q tepe (12,04 dB), damlama teli (62,83 Ω → 2 nH kelepçe 1,257 Ω), burgu (−20 dB), ayrım (−20 dB), kapasitör öz-rezonansları (1,592 / 22,51 / 290,6 / 6,79 MHz), 3W (9,54 dB), yansıma katsayıları (−0,429 / +0,333), kritik uzunluk (7,5 cm), prob rezonansı (159,15 / 711,8 MHz), ESD enerjileri (4,8 / 16,875 mJ), HBM zaman sabiti (49,5 ns), EFT (2 mJ), surge (20 J), ESD lab modeli (30 A / 26,70 A / 26,16 V / 157,9 V), DO-160G/MIL özet sayıları.
- **45 veri/metin koruması:** bölüm/sahne/quiz/sözlük/tarihçe/lab/fotoğraf sayıları, benzersiz sahne kimlikleri, anlatım 70–125 kelime, derinleşme ≥62.000 karakter ve örnek/kutu içerikleri, KaTeX varlığı, sözlük kategori alanı, tarihçe lisans atıfları, lab ↔ bölüm bağlantıları, 20 kural + 2 kontrol listesi, ≥6 bölümde fotoğraf, ses manifesti (55 sahne, kelime zamanlamaları, MP3 varlığı, toplam 40–55 dk, kelime sayısıyla ±%12 tutarlılık), `course.json` metrics tutarlılığı, hub kapağı, geçmiş hataların geri dönmediğini denetleyen 13 metin koruması.

## 6. Ses Üretimi

- Komut: `node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force` (global kilit altında, kuyrukta; üretim 1121,9 sn sürdü).
- Çıktı: 55 MP3 (96 kbps mono, −16 LUFS mastering), `public/audio/manifest.json` (55 sahne, kelime zamanlamaları; hizalama kapsamı %78–98).
- Toplam süre: **2711,55 sn = 45:11** (hedef 44–47 dk). Senaryo kelime sayısı 5.704; kelime/sn ≈ 2,10 (tutarlılık ±%1 içinde).
- Eksik/boş sahne yok; `verify` ve smoke manifest sayısı/kelime zamanlaması/dosya varlığını denetler.

## 7. Erişilebilirlik ve UX Notları

- Tüm temel işlevler klavyeyle erişilebilir (`Space`, oklar, `N/S/C/M/B/D/L/F/Esc`), düğmelerde `aria-label`/`title`, canlı bölge `#sr-status`, altyazıda karaoke vurgusu.
- Zaman çizelgesi `role="slider"` + `aria-valuenow`; ok tuşlarıyla ±2 sn sarma, sürükleme.
- Çekmeceler ve laboratuvar katmanı `aria-hidden`, `role=tablist/tabpanel`, `aria-selected`, Tab odak tuzağı ve kapanınca tetikleyiciye odak dönüşü.
- `prefers-reduced-motion`: kapak animasyonu yavaşlatılır, CSS animasyonları kapatılır.
- Sözlük araması Türkçe büyük/küçük harf duyarsız; kategori + bölüm bağlantısı.
- Altyazılar tüm ekranlarda sahne içeriğini örtmeyen ayrı banttadır; `CC` kapatıldığında sahne büyür.

## 8. Bilinen Sınırlar / Kalan Notlar

- Standart özetleri (CISPR 32, FCC Part 15, DO-160G, MIL-STD-461G) eğitim amaçlıdır; resmî sertifikasyon için geçerli sürüm ve akredite laboratuvar gerekir. Bu uyarı uygulamada, lablarda ve docs’ta belirtilmiştir; “geçer” iddiası yoktur.
- Lablar eğitim modelleri kullanır (ör. ESD kalan gerilim modeli, ekranlama `min(gövde, açıklık)` yaklaşımı); model varsayımları lab tip metinlerinde ve arşiv notlarında açıklanmıştır.
- Chrome/Edge dışındaki tarayıcılar (Firefox/Safari) için ek duman testi yapılmadı; tüm testler headless Chrome üzerinde koşuldu.
- `dist/` ve sahne QA PNG’leri (kapak/UI/lab/cihaz hariç) `.gitignore` ile hariç tutulur; `_site/` commit edilmez.
