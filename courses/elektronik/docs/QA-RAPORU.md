# QA RAPORU — Sıfırdan Elektroniğe

**Tarih:** 21 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, Playwright-core 1.66), Vite 8.4.4
**Kapsam:** 13 bölüm / 54 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe / Formül Föyü), 6 laboratuvar, bölüm sonu ve final kartları, mobil/tablet yerleşimi, üretim derlemesi ve hub build doğrulaması.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|------|-------|-------|
| Görsel QA — 54 sahne (`%62` anı) | ✅ 54/54 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s5.png`, kontak sayfaları |
| Kapak + UI ekran görüntüleri | ✅ 12/12 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-formulas.png`, `ui-mobile.png`, `ui-mobile-cover.png`, `device-*.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-circuit.png`, `lab-rc.png`, `lab-diode.png`, `lab-transistor.png`, `lab-opamp.png`, `lab-filter.png` |
| Sayısal doğrulama (`npm run verify`) | ✅ **173/173** sayısal kontrol + **14/14** metin koruması | `scripts/verify-numbers.mjs` |
| Smoke testleri (`npm test`) | ✅ **138/138** — sıfır konsol hatası, sıfır sayfa hatası | `tests/smoke.mjs` |
| Cihaz QA (390×844 + 768×1024) | ✅ **34/34** — kapak, 4 sahne, Bölümler, 5 Ansiklopedi sekmesi, 6 lab; 0 taşma, 0 konsol hatası | `docs/qa/device-*.png`, `docs/qa/ui-mobile-cover.png` |
| Dinamizm QA (54 sahne × 2 zaman karesi) | ✅ 54/54 hareketli; en düşük fark **%0,43**, medyan **%2,96** | piksel farkı analizi (bkz. §6) |
| Üretim derlemesi (`npm run build`) | ✅ başarılı; JS 849,70 kB (gzip 259,39 kB), CSS 83,31 kB (gzip 23,10 kB) | `dist/` |
| Hub build doğrulaması | ✅ `node scripts/build-site.mjs --only=elektronik --skip-install` | `_site/courses/elektronik/` |
| Konsol hataları | ✅ sıfır (QA, smoke ve cihaz testleri boyunca) | `docs/qa/console-errors.log` oluşmadı |

> Vite'ın “>500 kB chunk” uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor; ilk yükleme yerel olduğundan gecikme yaratmıyor.

### Ortam / komutlar

```bash
npm run verify                                  # 173 sayısal kontrol + 14 metin koruması
npm test                                        # 138 Playwright smoke testi (boş port bulur, dist/ preview başlatır, kapatır)
npm run build                                   # dist/
npm run qa:shots -- --all --ui --labs           # 54 sahne + kapak + UI + 6 lab → docs/qa/
node ../../scripts/build-site.mjs --only=elektronik --skip-install   # worktree kökünden hub build doğrulaması
```

- `scripts/qa-screenshots.mjs` ve `tests/smoke.mjs` **sabit port kullanmaz**: `net.createServer().listen(0)` ile boş port bulunur, `vite preview --host 127.0.0.1 --port <port> --strictPort` başlatılır, iş bitince süreç öldürülür.
- QA betiği temiz çalıştığında eski `console-errors.log` dosyasını siler; hata varsa benzersiz hataları yazar.

---

## 2. Doğruluk Rötüşü (sayısal ve mantıksal bulgular)

Tüm formüller, sabitler, birimler ve standart numaraları ders kitapları, üretici veri sayfaları ve açık standartlarla çapraz kontrol edildi; her sayısal iddia `scripts/verify-numbers.mjs` içine kontrol olarak eklendi.

| # | Bulgu | Düzeltme | Doğrulama |
|---|-------|----------|-----------|
| D1 | **PSU dalgalanması yanlış yarı değerle yazılmıştı:** 12 Vrms köprü, 2200 µF, 100 Ω, 100 Hz için 0,346 V kullanılıyordu; bu yarım dalgalanmadır, tepe-tepe değer iki katıdır. | Tüm içerikte tepe-tepe dalgalanma **0,692 V** (Vdc ≈ 15,22 V) olarak düzeltildi: `src/data/chapters/ch11.js` (anlatı), `src/chapters/ch11.js` (sahne), `src/data/deep/ch11.js`, `scripts/verify-numbers.mjs`. `ch11-s1` sesi ve manifest kaydı `tts-lock` ile yeniden üretildi (83 kelime, 41,4 s). | `verify-numbers.mjs`: “PSU ripple (2200 µF, 100 Ω, 100 Hz)” = 0,692 V; metin koruması: ch11 veri ve derinleşmede `0,346` kalmadı. |
| D2 | **Butterworth kesim kazancı kontrolü:** eşit bileşenli Sallen-Key'de $f_0$'daki kazanç $K\cdot Q=(3-\sqrt2)/\sqrt2$ iken beklenen değer 1,1213 yerine farklı bir yuvarlama ile yazılmıştı. | `verify-numbers.mjs` içindeki beklenen değer bağımsız türetmeyle **1,1213**'e sabitlendi; derinleşme ve lab formülleri gözden geçirildi. | “Butterworth fc kazancı K·Q” = 1,1213 ✓; “Butterworth −3 dB noktası u=1” = 0,7071 ✓. |
| D3 | **Transistör labında MOSFET gradyanı `NaN`:** `qx = b.vds` yerine tanımsız bir değişken kullanılıyordu; `createRadialGradient` hata fırlatıp lab çizim döngüsünü donduruyordu. | `src/labs/transistor.js`: `qx = b.vds` olarak düzeltildi; MOSFET modu ve kaynak dejenerasyonu için smoke assert'leri eklendi. | `npm test` lab bölümü: 6/6 lab açılır, kontroller sonrası yeniden çizer; MOSFET ve BJT okumaları doğru. |
| D4 | **Devre çözücü labında kaynak ölçeği:** V kaynağı `v1 = s.v1 * 1000` ile mV'a çevrilerek hesaplanıyordu; Thevenin gerilimi 1000 kat sapıyordu. | `src/labs/circuit.js`: `v1 = s.v1` (V cinsinden) kullanıldı; lab 01 varsayılanı için $V_{th}=6\ \text{V}$, $R_{th}=5\ \text{k}\Omega$, $I_L=0{,}667\ \text{mA}$ kontrol edildi. | `verify-numbers.mjs` Lab01 kontrolleri (4/4) + smoke “Lab circuit” assert'leri. |
| D5 | **MOSFET kaynak dejenerasyonu kökü:** ikiye bölme (bisection) aralığı yanlış işaretlenmişti; $R_S$ etkisi yanlış Q noktası veriyordu. | `src/labs/transistor.js`: bisection aralığı ve işaret değişimi düzeltildi; MOSFET $I_D(V_{GS},R_S)$ kökü fiziksel beklentiyle karşılaştırıldı. | Smoke “Transistör Lab: MOSFET kaynak dejenerasyonu” assert'i; varsayılan okumalar (1,00 mA / 9,80 V) doğrulandı. |
| D6 | **`elec.js` direnç çizicisinde save/restore dengesizliği:** erken dönüşlerde `ctx.save()` sayısı `ctx.restore()` ile eşleşmiyor, sonraki çizimlerin transform/alpha durumunu bozuyordu. | `src/engine/elec.js`: `resistor()` içindeki tüm `save/restore` yolları dengelendi. 54 sahne + 6 lab modu save-stack sızıntısı ve konsol hatası için tarandı. | 54/54 sahne + 6/6 lab: 0 sızıntı, 0 konsol hatası; `npm run qa:shots -- --all --ui --labs` “Konsol hatası yok.” |
| D7 | **Türkçe büyük harf dönüşümü:** `toUpperCase()` “i → I” yaptığı için etiketlerde “İ” yerine “I” oluşuyordu. | İlgili yerlerde `toLocaleUpperCase('tr-TR')` kullanıldı. | Görsel QA'da etiketlerde Türkçe büyük harfler doğru; smoke metin kontrolleri geçti. |
| D8 | **Formül Föyü ve mobil lab taşmaları (cihaz turu):** 390×844'te Formül Föyü `scrollWidth` 601 px (kap 389 px), tablette 601 px (kap 591 px); “İlgili bölümü aç” düğmesi 390 px'te 9 px taşıyordu; transistör lab okuma kutusu 396 px (20 px taşma), filtre lab okuma kutusu 378 px (2 px taşma). | `src/styles.css`: `.formula-grid { grid-template-columns: minmax(0, 1fr) }`, `.formula-card { min-width: 0; overflow: hidden }`, `.fmath { max-width: 100% }`, mobilde formül fontu 12 px; ≤760 px'te `.readout` satır kırma. `index.html`: lab düğme metni `.btn-label` span'ine alındı, mevcut mobil kural onu gizleyip ikon-only bırakıyor (title + aria-label eklendi). | Cihaz QA 34/34 (aşağıda §5): tüm sekmelerde `bodyScrollW == bodyW`, tüm lablarda `mainScrollW == mainW`; ekran görüntüleri `device-ency-formulas-390.png`, `device-lab-transistor-390.png`. |

---

## 3. Görsel Rötüş — 1. Tur (tüm sahneler + UI + lablar)

`npm run qa:shots -- --all --ui --labs` ile 54 sahnenin %62 anı, kapak, UI sekmeleri ve 6 lab karesi çekildi; kontak sayfaları üzerinden tüm sahneler gözle incelendi. Bulgular:

| # | Sahne / öğe | Bulgu | Düzeltme | Doğrulama |
|---|-------------|-------|----------|-----------|
| V1 | `graphFrame` (ortak) | X ekseni etiketi (`f`, `Vgs (V)` vb.) alt sağda tick etiketleriyle çakışıyordu. | `src/engine/elec.js`: xLabel sağ üste, yLabel sol üste taşındı. | ch05-s2, ch07-s4, ch09-s3, ch10-s1 karelerinde etiketler ayrık. |
| V2 | `bodePlot` (ortak) | Y ekseni 20 dB adımlarla 10 dB aralıklı grafiklerde seyrek kalıyor; “f (Hz)” alt eksenle çakışıyordu. | `src/engine/elec.js`: aralığa göre 10/20 dB ızgara adımı; “f (Hz)” sağ üste. | ch07-s2, ch07-s4, ch09-s1, ch09-s4 kareleri. |
| V3 | ch00-s4 | “Okuma: 12,00 V” ve “Okuma: 3,00 A” açıklama satırları ile pil etiketi üst üste biniyordu. | Etiket konumları ve kısa açıklamalar (“paralel · yüksek direnç”, “seri · aynı akım”) yeniden yerleştirildi; 12 V etiketi pilin üstüne alındı. | `docs/qa/ch00-s4.png` — çakışma yok. |
| V4 | ch03-s3 | Köprü diyotlarının yönleri ve kapasitör/RL etiketleri yanlış/çakışıktı. | Dört kolun diyot yönü akım yoluna göre düzeltildi; `C = 1000 µF` ve `RL = 1 kΩ` etiketleri kendi elemanlarının altına taşındı. | `docs/qa/ch03-s3.png` — köprü topolojisi ve etiketler doğru. |
| V5 | ch05-s3 | CMOS inverter çıkış etiketi kapı teliyle çakışıyor; drain teli 2 px kaymış. | Tel hizalandı, durum etiketi yukarı alındı. | `docs/qa/ch05-s3.png`. |
| V6 | ch07-s1 | “geri besleme sinyali: β · y” etiketi β kutusunun üstüne biniyordu. | Etiket kutu altına (y=532) taşındı. | `docs/qa/ch07-s1.png`. |
| V7 | ch07-s4 | Faz grafiği ve kutup konumları kararlı tasarımla uyumsuz; Wien şeması sadeleştirilmemişti; faz marjı etiketi taşıyordu. | Kararlı açık çevrim ($A_0=80$ dB, $p_1=20$ Hz, $p_2=400$ kHz, $p_3=2$ MHz) ile Bode + faz grafiği yeniden çizildi; faz marjı ≈62° olarak işlendi; Wien köprüsü (seri RC, paralel RC, $R_f/R_g$) yeniden çizildi. | `docs/qa/ch07-s4.png` — faz marjı etiketi ve Wien şeması okunaklı. |
| V8 | ch08-s1 | “V+ = V− (sanal kısa devre)” etiketi op-amp giriş etiketlerinin üstüne biniyordu. | Etiket alt merkeze (y=606) taşındı. | `docs/qa/ch08-s1.png`. |
| V9 | ch09-s1 | Canlı okuma satırı grafik ekseni ve alt açıklamayla çakışıyordu. | Okuma satırı panelin altına (y=754) alındı; açıklama metni kısaltıldı. | `docs/qa/ch09-s1.png`. |
| V10 | ch09-s2 | Enerji açıklaması paragrafı okuma kutularıyla çakışıyordu. | Paragraf kısaltıldı ve panel tabanına alındı. | `docs/qa/ch09-s2.png`. |
| V11 | ch09-s3 | Filtre ailesi eğrileri yanlış ölçekte (0…1) çiziliyor, eğriler grafik dışına taşıyordu. | `X.plotXY` için y aralığı −30…10 dB'e düzeltildi; Butterworth/Chebyshev/Bessel eğrileri doğru ölçekte. | `docs/qa/ch09-s3.png`. |
| V12 | ch10-s1 | Termal gürültü tablosunun başlığı ile satırlar arasında 8 px boşluk vardı; satırlar sıkışıktı. | Başlık y=492'ye, satır başlangıcı y=506'ya alındı. | `docs/qa/ch10-s1.png`. |
| V13 | ch10-s4 | Toprak sembolü ile “dönüş akımı” etiketi çakışıyordu. | Toprak y=528'e, etiket y=402'ye alındı. | `docs/qa/ch10-s4.png`. |
| V14 | ch12-s4 | İki adet “U1” etiketi ve Kelvin şönt şemasında üst üste binen yollar vardı. | Çift U1 kaldırıldı; Kelvin bağlantısı (kalın güç yolu, ince duyum yolu, ADC, 10 mV okuma) temiz yeniden çizildi. | `docs/qa/ch12-s4.png`. |

---

## 4. Görsel Rötüş — 2. Tur + cihaz ve dinamizm rötüşü

### 4.1 İkinci görsel tur

| # | Sahne | Bulgu | Düzeltme | Doğrulama |
|---|-------|-------|----------|-----------|
| R2-1 | ch07-s4 | Wien şemasındaki kutu ve etiketler sıkışık; Rf etiketi üst telin altında kalıyordu. | Şema 20 px aşağı alındı; op-amp girişleri ve etiket konumları yeni koordinatlara göre yeniden hesaplandı; akış animasyonu yeni yollara bağlandı. | `docs/qa/ch07-s4.png` — etiketler arasında yeterli boşluk, akış noktaları tellerin üzerinde. |
| R2-2 | ch09-s2 | Uzun enerji paragrafı hâlâ kutulara yaklaşıyordu. | Paragraf “Enerji C ↔ L arasında salınır; R her turda bir kısmını ısıtır.” şeklinde kısaltıldı. | `docs/qa/ch09-s2.png`. |
| R2-3 | ch05-s2, ch07-s2 (dinamizm) | Piksel farkı analizinde ch05-s2 %0,15, ch07-s2 %0,24 ile diğer sahnelerin gerisinde kaldı (hareket yalnız küçük bir noktaydı). | ch05-s2: transfer eğrisi üzerinde gezinen çalışma noktası + yük doğrusu ve üzerinde hareketli nokta eklendi. ch07-s2: Bode grafiğinde iki eğri üzerinde canlı tarama noktaları, düşey tarama çizgisi ve üstte canlı okuma kutusu; sağ panelde ok yönü animasyonu ve kenarlık nabzı eklendi. | Yeni piksel farkı: ch05-s2 **%0,43**, ch07-s2 **%1,09**; 54 sahnenin tamamı ≥%0,43 (bkz. §6). Görsel: `ch05-s2.png`, `ch07-s2.png` — yeni öğeler etiketlerle çakışmıyor. |

### 4.2 Cihaz rötüşü (390×844 ve 768×1024)

Cihaz turu, kapak, dört temsili sahne (ch00-s1, ch02-s2, ch08-s1, ch12-s5), Bölümler çekmecesi, Ansiklopedi'nin 5 sekmesi ve 6 labın tamamını iki görünümde ölçtü (34 kontrol). İlk turda bulunan D8'deki taşmalar düzeltildikten sonra sonuç **34/34, 0 konsol hatası** oldu.

| Cihaz | Kontrol | Sonuç |
|-------|---------|-------|
| 390×844 | Kapak başlık + “Yolculuğu Başlat” görünüm içinde, yatay taşma 0 | ✅ |
| 390×844 | ch00-s1, ch02-s2, ch08-s1, ch12-s5: sahne + altyazı çakışması 0, taşma 0 | ✅ 4/4 |
| 390×844 | Bölümler çekmecesi 0…390 px; Ansiklopedi 5 sekme tümü 0…390 px, içerik `scrollWidth == clientWidth` | ✅ 6/6 |
| 390×844 | 6 lab: katman tam ekran, canvas 360×145 görünür, `mainScrollW == mainW`, taşma 0 | ✅ 6/6 |
| 768×1024 | Kapak, 4 sahne, Bölümler, 5 sekme, 6 lab: tümü taşmasız; altyazı sahne altında ayrı bantta | ✅ 17/17 |
| Mobil kapak | `ui-mobile-cover.png` — başlık ve başlat düğmesi görünümde | ✅ |

Ek olarak `tests/smoke.mjs` bölüm 11'de mobil dikey (390×844), mobil yatay (844×390) ve tablet dikey (768×1024) için altyazı-sahne çakışması ve yatay taşma kontrolleri yapılır; tamamı geçer.

### 4.3 `prefers-reduced-motion`

- `src/styles.css`: `@media (prefers-reduced-motion: reduce)` tüm animasyon/geçiş sürelerini 0,01 ms'e indirir, `scroll-behavior: auto` yapar.
- `src/main.js`: `matchMedia('(prefers-reduced-motion: reduce)')` sonucu kapak ve sahne ortamına (`reducedMotion`) geçirilir.
- `src/engine/cover.js`: kapak küresi dönüşü, sinyal nehri ve parçacık animasyonları `reduced` iken durdurulur.
- `src/engine/stage.js`: `E.backdrop` parçacıkları `reducedMotion` iken çizilmez. Sahne içeriği anlatı zaman çizelgesine bağlı kaldığı için sesli sunum sırasında bilgi aktarımı korunur.

---

## 5. Cihaz QA ölçüm özeti (son tur)

| Görünüm | Kontrol sayısı | Geçen | Başarısız | Konsol hatası |
|---------|---------------:|------:|----------:|--------------:|
| 390×844 (mobil dikey) | 17 | 17 | 0 | 0 |
| 768×1024 (tablet dikey) | 17 | 17 | 0 | 0 |
| **Toplam** | **34** | **34** | **0** | **0** |

Ölçülen kritik değerler:
- 390×844: sahne kutusu 374×210 px; altyazı alt kenarı 556 px, konsol üst kenarı 760 px → çakışma 0; ansiklopedi `bodyScrollW = bodyW = 389 px` (Formül Föyü dahil); lab `mainScrollW = mainW = 390 px`.
- 768×1024: sahne kutusu 737×415 px; altyazı alt kenarı 750 px, konsol üst kenarı 938 px; ansiklopedi `bodyScrollW = bodyW = 591 px`; lab `mainScrollW = mainW = 768 px`.

---

## 6. Dinamizm Rötüşü

Her sahne `p = 0.28` ve `p = 0.66` anlarında tuvalden alınan piksel örnekleri (16 baytlık adım, kanal farkı >6) karşılaştırıldı. Sonuçlar `54/54` sahnede görünür hareket olduğunu gösterir:

| Ölçüm | Değer |
|-------|-------|
| Hareketli sahne | **54 / 54** |
| En düşük piksel farkı | **%0,43** (ch05-s2 — gezinen çalışma noktası + yük doğrusu noktası) |
| İkinci en düşük | %0,49 (ch06-s1), %0,55 (ch04-s3), %0,57 (ch09-s3), %0,76 (ch02-s4) |
| Medyan fark | **%2,96** |
| Hareketsiz (<%0,30) sahne | yok |
| İlk turda düşük kalanlar | ch05-s2 %0,15 → %0,43; ch07-s2 %0,24 → %1,09 (düzeltildi) |

Hareketin kaynağı sahnelerin tamamında anlamlıdır: akım yolu noktaları, dolan/boşalan kondansatör, yükselen Q noktası, tarama noktaları, osiloskop dalgaları, Bode tarama çizgileri, sıcaklık/beta kayması, PWM anahtarlama darbeleri.

---

## 7. Test ve Derleme Sonuçları

### `npm run verify`
- **173/173** sayısal kontrol geçti (bölüm 00–12: Ohm/güç, ağ teoremleri, RC/RL/RLC, diyot/doğrultucu/zener, BJT/MOSFET, küçük sinyal, geri besleme, op-amp, filtreler, gürültü, güç kaynağı, PCB/termal).
- **14/14** metin koruması geçti (tarihsel ifade, Cyrillic/bozuk KaTeX/başlık kodu kalıntıları, PSU 0,692 V, QA rötüş kaydı vb.).

### `npm test` — 138/138
1. Veri bütünlüğü ve kapak (13 bölüm, 54 sahne, manifest = 54, 6 lab, 26 soru, 174 terim, 16 tarihçe, ≥14 fotoğraf, toplam süre 40–55 dk, derinleşme ≥65k karakter).
2. Yolculuğu başlat, oynat/duraklat, ses/altyazı durumu.
3. Sahne ileri/geri, bölüm geçişi.
4. Zaman çizelgesine tıklama ve sürükleme.
5. Hız, CC, ses, klavye kısayolları (`B`, `D`, `L`, `Esc`, `Shift+→`, `N` vb.).
6. Ansiklopedi: Derinleşme KaTeX render, 26 soruluk mini test + skorlama + `localStorage`, sözlük arama, tarihçe görselleri ve sütun yerleşimi, Formül Föyü.
7. Bölümler çekmecesi ve ilerleme.
8. Altı laboratuvarın açılışı, kontrolleri, yeniden çizimi, kapanışı ve “İlgili bölümü aç” akışı.
8b. Laboratuvar hesaplama doğrulamaları (Devre Çözücü/Thevenin, RC, diyot doğrultucu, BJT/MOSFET Q noktası, op-amp eviren/evirmeyen/toplayıcı/integral, filtre Butterworth/Chebyshev).
9. Bölüm sonu kartı ve sonraki bölüm.
10. Final kartı, kapağa dönüş, yenilemede devam.
11. Mobil (390×844, 844×390) ve tablet (768×1024): altyazı çakışması yok, yatay taşma yok, mobil kapak görünümü.
12. Test boyunca konsol veya sayfa hatası yok.

### `npm run build`
- Başarılı; `dist/assets/index-*.js` 849,70 kB (gzip 259,39 kB), `index-*.css` 83,31 kB (gzip 23,10 kB), KaTeX fontları ve görseller kopyalandı. Tek uyarı Vite'ın 500 kB chunk uyarısıdır (bilinçli kabul).

### Hub build
- Worktree kökünden `node scripts/build-site.mjs --only=elektronik --skip-install` başarılı; `course.json` doğrulandı, `_site/courses/elektronik/` altında `index.html`, `assets/`, `audio/` ve `img/history/` yolları çözülür.

---

## 8. Ekran Görüntüleri ve Depo Politikası

- `docs/qa/` içinde 54 sahne karesi (`chXX-sY.png`), `cover.png`, UI sekmeleri (`ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-formulas.png`), mobil kareler (`ui-mobile.png`, `ui-mobile-cover.png`) ve 6 lab görüntüsü (`lab-*.png`) bulunur.
- Cihaz turu ekran görüntüleri `docs/qa/device-*.png` olarak saklanır (kapak, sahneler, çekmeceler, lablar; 390 ve 768 genişlik).
- `.gitignore` gereği repoda kalıcı olarak tutulanlar: `cover.png`, `ui-cinema.png`, 6 lab görüntüsü (`lab-*.png`), `ui-mobile.png`, `ui-mobile-cover.png`, `ui-ency-formulas.png`, `ui-sidebar.png`, `ui-ency-timeline.png` ve seçili `device-*` kareleri. Diğer ara kareler yerel QA çıktısıdır.
- `hub/cover.webp`: 1600×900 kapak karesinden PIL ile 1200×675'e küçültüldü; WebP kalite 86, **54.210 bayt** (≤120 KB). Başlık, alt başlık, istatistikler ve op-amp şeması kesilmeden okunur.

---

## 9. Bilinen Sınırlar

- **Vite chunk uyarısı:** tek sayfa uygulaması; tüm çiziciler, veri ve KaTeX tek pakette. İstenirse ileride bölüm bazlı dinamik import ile ayrılabilir.
- **Ses hizalama:** `ch11-s1` için `faster-whisper` kelime hizalaması %55 kapsama ile kabul edildi (metin 83 kelime, 41,4 s); altyazı yine kelime bazlıdır ve diğer 53 sahne %69–85 aralığındadır.
- **Cihaz görünümü:** en iyi deneyim 1600×900 geniş ekranda ve tam ekrandadır; mobil/tablette arayüz uyarlanır, sahneler küçülür.
- **Güvenlik:** güç kaynağı ve şebeke bölümleri teorik eğitimdir; yüksek gerilim uyarıları derinleşme notlarında ve sahnelerde yer alır.
- **Fotoğraf lisansları:** CC BY-SA görsellerinde türev kullanımda aynı lisans ve atıf korunmalıdır; tam tablo `docs/KAYNAKCA.md` içindedir.
