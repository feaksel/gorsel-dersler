# QA RAPORU — Sıfırdan Ölçüme: Osiloskoptan VNA'ya

**Tarih:** 18 Aralık 2026 · **Ortam:** Windows, Node v24.14.1, npm 11.13.0, Google Chrome (headless, playwright-core 1.66), Vite 8.4.4, Python 3.12 (`yazgi-tts` CUDA + faster-whisper small)
**Kapsam:** 13 bölüm / 54 sahne canvas animasyonu, kapak, oynatıcı & konsol, çekmeceler (Bölümler + Ansiklopedi: Derinleşme / Mini Test / Sözlük / Tarihçe / Kontrol Listesi), 6 laboratuvar, bölüm sonu ve final kartları, cihaz yerleşimi, üretim ve alt yol derlemesi.

## 1. Özet Sonuçlar

| Kapı | Sonuç | Kanıt |
|---|---|---|
| Görsel QA — 54 sahne (%62 anı) | ✅ 54/54 render, **0 konsol hatası** | `docs/qa/ch00-s1.png` … `ch12-s4.png` |
| Kapak + UI ekran görüntüleri | ✅ 8/8 | `cover.png`, `ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-checklist.png` |
| Laboratuvar görüntüleri | ✅ 6/6 | `lab-scope.png`, `lab-spectrum.png`, `lab-vna.png`, `lab-uncertainty.png`, `lab-eye.png`, `lab-scpi.png` |
| Cihaz görüntüleri | ✅ 7/7 (390×844 + 768×1024) | `device-390-cover.png`, `device-390-cinema.png`, `device-390-ency.png`, `device-390-lab.png`, `device-768-cover.png`, `device-768-cinema.png`, `device-768-lab.png` |
| Smoke testleri (`npm test`) | ✅ **125/125** — sıfır konsol hatası, dinamik port | `tests/smoke.mjs` |
| Sayısal doğrulama (`npm run verify`) | ✅ **144/144** sayısal/veri + **6/6** metin koruması | `scripts/verify-numbers.mjs` |
| Üretim derlemesi (`npm run build`) | ✅ başarılı; JS 741,53 kB (gzip 240,28 kB), CSS 83,32 kB (gzip 23,14 kB) | `dist/` |
| Alt yol derlemesi (`node scripts/build-site.mjs --only=olcum --skip-install`) | ✅ çıkış kodu 0; hub + `_site/courses/olcum/` (54 MP3 + 16 WebP dahil) | `_site/` |
| Ses üretimi | ✅ 54/54 MP3 · **2718,8 sn = 45:19** · `yazgi:male-01` · 96 kbps | `public/audio/manifest.json` |
| Ansiklopedi | ✅ Derinleşme 74.107 karakter · 26 soru · 150 terim · 16 tarihçe durağı · 16 fotoğraf | `src/data/` |
| Dinamizm denetimi | ✅ 54/54 sahnede `t`/`clock` kaynaklı hareket; 32%→72% kare farkı ortalama **%2,00** (0,09–7,07) | otomatik piksel farkı + görsel inceleme |

> Vite’ın “>500 kB chunk” uyarısı bilinçli kabul edildi: tek sayfalık uygulamada tüm bölüm çizicileri, veri ve KaTeX birlikte yükleniyor; yerel kullanımda gecikme yaratmıyor.

### Komutlar

```bash
npm run verify                         # 144 sayısal/veri + 6 metin koruması
npm test                               # 125 Playwright kontrolü (dinamik boş port, süreç kapanır)
npm run build                          # üretim derlemesi
npm run qa:shots -- --all --ui --labs  # 54 sahne + kapak + UI + 6 lab → docs/qa/
node ../../scripts/build-site.mjs --only=olcum --skip-install
```

QA betikleri sabit port kullanmaz: `net.createServer().listen(0)` ile boş port bulur, `vite preview --host 127.0.0.1 --port <port> --strictPort` başlatır, iş bitince süreci kapatır. QA ekran görüntüsü betiği headless Chrome kompozitör geçişlerini dondurmasın diye `transition/animation: none` enjekte eder; gerçek tarayıcıda geçişler normal çalışır.

## 2. Smoke Testi Kapsamı (125 kontrol)

1. **Veri bütünlüğü & kapak (10):** 13 bölüm, 54 sahne, 54 manifest kaydı, toplam anlatım 2718,8 sn (45:19), her bölümde ≥ 2 quiz ve derinleşme (≥ 62k), kapak açık, motor `yazgi-tts-1` + `male-01`, bölüm sahne dağılımı `3,4,5,4,5,5,4,5,3,4,4,4,4`.
2. **Başlat / oynat / duraklat (5):** kapaktan başlatma, otomatik oynatma, `#btn-play`, `Space` ile yeniden başlatma, sinema erişilebilirliği.
3. **Sahne gezinme (5):** ileri/geri düğmeleri, `Shift+→`, `Shift+←`, `N`.
4. **Zaman çizelgesi (2):** 3. segmente tıklama ve tıklanan orana yakın zaman.
5. **Konsol & kısayollar (14):** hız döngüsü, odaklı düğmede Space davranışı, CC, `C`, `M`, `S`, hızın 1×’e dönmesi, karaoke kelime vurgusu, altyazı `aria-live=off`, `B`, `D`, `L`, `Esc`.
6. **Ansiklopedi (18):** KaTeX formülleri, 13 bölümde ≥ 3 çözümlü örnek, 2 soruluk quiz, doğru cevaplarla 2/2, açıklamalar, doğru seçenek işaretleri, `localStorage` (`gorsel-dersler-olcum-v1`), sözlük 150 terim + “Smith” ve “osiloskop” araması, tarihçe 16 durak + görseller + görselin metne taşmadığı yerleşim, kontrol listesi ≥ 20 madde + işaret kaydı, `Esc` ile kapatma.
7. **Bölümler çekmecesi (3):** 13 kart, karta tıklayınca bölüm açma + çekmece kapatma, aktif bölüm 04.
8. **6 laboratuvar (açılış/etkileşim/kapanış 18 + hesaplama 17 + gezinme 4):** her lab için açılış, canvas, kontrol sayısı, aktif sekme, slider/segment etkileşimi, kapanış; ayrıca:
   - Osiloskop: 10 MHz @ 12 MS/s → 2,00 MHz alias; 25 MS/s’de alias kayboluyor.
   - Spektrum: RBW 10 kHz → −124,x dBm; RBW 1 kHz → −134,x dBm; tarama 25 s.
   - VNA: başlangıç 0/4; 4 SOLT adımı → `TAMAM`, `|S11|=0,200`, RL 13,98 dB.
   - Belirsizlik: varsayılan `u_c=31,62 mV`, `U=63,25 mV`, baskın katkı kazanç; kazanç kapatılınca U değişiyor.
   - Göz: varsayılan 600 mV / 790 ps / TJ 230 ps / maske temiz; aşırı gürültüde maske ihlali.
   - SCPI: `*IDN?` → `ACME,DMM-6500…`, `:MEAS:VOLT:DC?` → 9,99…, test dizisi 10 DUT, sorgu sayacı artıyor.
   - Lab gezinme çubuğuyla VNA’ya geçiş, “İlgili bölümü aç” → Bölüm 05 Sahne 1, `#lab-close`.
9. **Bölüm sonu kartı (4):** kart açılır, “Sıradaki durak”, “Sonraki Bölüm” 01’i açar, kart gizlenir.
10. **Final kartı & devam (5):** Bölüm 12 sonunda “YOLCULUK TAMAMLANDI”, yeniden başlat, kapağa dön, yenileme sonrası “Kaldığınız yerden devam et”, 03/2’ye dönüş.
11. **Mobil/tablet (10):** 390×844 ve 768×1024’te altyazı videoya binmiyor, yatay taşma yok, topbar/konsol/sahne ekranda, ansiklopedi çekmecesi sığıyor ve içerik taşmıyor, lab yatay taşmıyor; 390×844 kapak başlığı sığıyor.
12. **Konsol/sayfa hataları (1):** test boyunca 0 hata.

## 3. Rötüş Turları — Bulgu → Düzeltme → Doğrulama

Üç doğrulama turu yapıldı: (1) ilk tam QA + tüm karelerin incelenmesi, (2) düzeltme sonrası ikinci tam QA + lab/cihaz incelemesi, (3) son düzeltmeler sonrası final tam QA + `npm test` + `verify` + build + build-site.

### Tur 1 — İçerik, çalışma zamanı ve fizik bulguları

| # | Dosya / sahne | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|---|
| 1 | `chapters/ch05.js` s2, s3 | `TypeError: e.startsWith is not a function` — `R` kırmızı renk sabiti, yarıçap değişkeni `R` ile gölgelenmişti | Yarıçap `SR` olarak yeniden adlandırıldı | QA ch05 5/5 render, 0 hata; `smoke` VNA SOLT |
| 2 | `chapters/ch05.js` s5 | `setLineDash` hatası — `panel(..., dash: true)` | `dash: [5, 4]` | ch05-s5 karesi |
| 3 | `chapters/ch07.js` s3 | `Math.erfc is not a function` | `erfcJs` yaklaşımı eklendi (Tur 2’de erf/erfc ters çevrimi de düzeltildi) | ch07-s3 karesi |
| 4 | `engine/cover.js` | `drawScope` dış `ctx.save()` kapanmadığı için spektrum, alt sinyal şeridi ve Smith kümesi kırpılıyordu; Δt etiketi HUD şeridine biniyordu; nehir şeridi kapak alt yazısının üstünden geçiyordu | Eksik `ctx.restore()` eklendi; enstrüman kümesi yeniden yerleştirildi (osiloskop 508×300, spektrum sol alt, Smith sağ alt); Δt etiketi y+52’ye indirildi; nehir yBase=842’ye alınıp genlik 24/38/52’ye düşürüldü | `cover.png` + `hub/cover.webp` (1200×675, 48 KB) |
| 5 | `chapters/ch04.js` s2 | İki ton eğrisi tepe amplitüdü nedeniyle üst sınıra kırpılıp düz tepe oluşturuyordu | Gauss güç toplamı (`−8 dBm` tepe) ve dB ölçekli Gauss eğrisi; işaretçiler −8 dBm | ch04-s2 karesi, RBW birleşme/ayrılma |
| 6 | `chapters/ch04.js` s3 | Ton tepesi tüm ekrana yayılan geniş bir tepe gibi çiziliyordu; RBW ölçeği panel dışına taşıyordu | Dar Gauss tonu (`−30 − 42·((u−0.62)/0.024)²`), panel yüksekliği 256 | ch04-s3 karesi |
| 7 | `chapters/ch04.js` s5 | Faz gürültüsü izi `minDb` altında kalıp görünmüyordu | `−60 − 20·log10(offset/0.1)` profil, `minDb −135 / maxDb −45` | ch04-s5 karesi (inen etek görünür) |
| 8 | `chapters/ch05.js` s2 | Smith nokta etiketleri üst üste biniyordu | Etiketler noktaların altına/üstüne ayrı konumlandırıldı | ch05-s2 karesi |
| 9 | `chapters/ch06.js` s1 | Sensör panellerinin dışına taşan halkalar | Sensör merkezinde içe sönümlenen eşmerkezli halkalar | ch06-s1 karesi |
| 10 | `chapters/ch07.js` s3 | Bathtub eğrisi ters fizikteydi (kenarlarda düşük, merkezde yüksek BER) | BER, `margin = eyeW/2 − |u|·UI` ile Gauss RJ’den hesaplandı; `BER 1e−12 açıklığı ≈ 569 ps` işaretlendi | ch07-s3 karesi (U biçimli eğri) |
| 11 | `chapters/ch07.js` s5 | Kurban hat izi crosstalk tepelerini belirsiz gösteriyordu | Yavaş kurban sinyali + saldırgan kenarlarında ±sivri tepeler | ch07-s5 karesi |
| 12 | `chapters/ch08.js` s2 | Allan sapması eğrisi panelin dışına, başlığın üstüne taşıyordu (`mapY` işareti hatalı) | `mapY = gy + ((−8 − log10 σ)/6)·gh`; eğri 1e−8…1e−14 içinde | ch08-s2 karesi |
| 13 | `chapters/ch08.js` s3 | “KİLİTLİ” göstergesi döngü süzgeci bloğunun üstüne biniyordu; faz gürültüsü profili düz görünüyordu | Gösterge bloklar altı boş şeride (y=416) alındı; profili görünür kılan VCO/referans modeli | ch08-s3 karesi |
| 14 | `chapters/ch09.js` s1 | Log frekans ekseninin ilk/son etiketleri ekran kenarında kırpılıyordu | İlk etiket sola, son etiket sağa hizalandı | ch09-s1 karesi |
| 15 | `chapters/ch10.js` s2 | “U = 63,25 mV ≈ 63,25 mV” tekrarı; alt değerler çubuk ucuyla çakışıyordu | Tekrar kaldırıldı; değer sütunu x=846’ya taşındı | ch10-s2 karesi |
| 16 | `chapters/ch10.js` s4 | “10 ay → 1,0 mV”, “önerilen aralık 8 ay” ve tolerans etiketi üst üste biniyordu; rapor önerisi metni kenara dayanıyordu | Etiketler ayrı konumlara alındı; öneri metni kısaltıldı (12,5 px) | ch10-s4 karesi |
| 17 | `chapters/ch12.js` s4 | “GEÇTİ” mührü son karar satırının metnini örtüyordu | Mühür rapor başlığının sağ üstüne (798, 272), küçültülmüş | ch12-s4 karesi |
| 18 | `chapters/ch02.js` s4 | Mod kartı açıklamaları kart kenarına dayanıyordu | Metinler kısaltıldı | ch02-s4 karesi |
| 19 | `chapters/ch11.js` s3 | Alt kartlar sıkışık/okunaksız kalıyordu | 4× kompakt şerit (676–740) olarak yeniden çizildi | ch11-s3 tam kare |
| 20 | `labs/scope.js` | Varsayılan 25 MS/s ile 10 MHz sinüs 2,5 örnek/çevrim → merdivenli dalga | Varsayılan örnekleme 100 MS/s (10 örnek/çevrim) | `lab-scope.png` |
| 21 | `labs/spectrum.js` | Tepe eğrisi kırpılıyor, gürültü tabanı `minDb` altında kalıyordu; NF 12 dB varsayılanı anlatıdaki 10 dB ile uyuşmuyordu | Gauss katsayısı 2,1715; `minDb −132`; NF 10 dB (ön yükselteç 4 dB); okumalar −124/−134 dBm | `lab-spectrum.png`, smoke |
| 22 | `labs/vna.js` | X ekseni ilk/son etiketleri kırpılıyordu; ipucu metni olmayan port uzatma kontrolünden söz ediyordu | Etiket hizaları; prompt 100+j50 Ω denemesiyle güncellendi | `lab-vna.png` |
| 23 | `labs/uncertainty.js` | Formül satırları `u_c` / `U` okuma kutularının üstüne biniyordu | Halka, okuma kutuları ve formül satırları yeniden yerleştirildi | `lab-uncertainty.png` |
| 24 | `labs/eye.js` | `step=2` olan RJ slider’ı 15’i 16’ya yuvarlıyordu; bathtub tersti; göz genişliği etiketi üst raylara biniyordu | `step=1`; bathtub düzeltildi; etiket alt rayların altına alındı | `lab-eye.png`, smoke (790 ps / 230 ps) |
| 25 | `labs/scpi.js` | “Otomatik test dizisi” etiketi `…` ile kesiliyordu | “Test dizisi” | `lab-scpi.png` |
| 26 | `deep/ch04.js`, `arastirma/02…` | Bozuk formül cümlesi ve yazım hatası | Düzeltildi; `verify-numbers` metin koruması eklendi | `npm run verify` |

### Tur 2 — İkinci tam QA’da yakalananlar

| # | Alan | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|---|
| 27 | `chapters/ch07.js` s3, `labs/eye.js` | `erfc` yaklaşımı aslında `erf` döndürüyordu; bathtub merkezde 0,5 (yüksek BER) veriyordu | `erfc(x) = poly·t·exp(−x²)` (x≥0), negatif için `2−erfc(−x)` | ch07-s3 ve lab-eye kareleri: U biçimli doğru bathtub |
| 28 | `main.js` klavye | Çekmecede odak bir input/checkbox’tayken `Esc` çekmeceyi kapatmıyordu (`isTyping` kontrolü önce geliyordu) | Çekmece `Tab`/`Esc` yönetimi `isTyping` kontrolünden öne alındı | smoke “Escape çekmeceyi kapatır” |
| 29 | `tests/smoke.mjs` | Çekmece açılış animasyonu (0,42 sn) bitmeden geometri ölçülüyordu (4 px sapma) | Bekleme 650 ms’ye çıkarıldı | 390×844 ve 768×1024 çekmece kontrolleri |
| 30 | `verify-numbers.mjs` | 10 MHz 1 s kapı ppm kontrolü 0,01 ppm hesaplıyordu; LC rezonans toleransı; port uzatma fazı yuvarlanmış 1,98e8 yerine 0,66·c ile karışıktı; slogan koruması ters mantıkla yazılmıştı | Formüller 1,98e8 ve 0,1 ppm’e göre düzeltildi; slogan pozitif kontrol yapıldı | 144/144 + 6/6 |
| 31 | `labs/spectrum.js` | RBW 1 kHz’de DANL −132 dBm okunuyordu (NF 12 nedeniyle) | NF 10 dB → −124 / −134 dBm | smoke “−134” |
| 32 | `chapters/ch10.js` s2, s4 (Tur 3’te son rötuş) | Değerlerin ilk hanesi çubuk ucuyla birleşiyordu; drift grafiğinde etiket çakışmaları | Değer sütunu 846; etiketler ayrı konumlara | ch10-s2, ch10-s4 son kareler |

### Tur 3 — Dinamizm, cihaz ve final doğrulaması

- **Dinamizm:** 54 sahnenin tamamında `t` veya `clock` bağımlı hareket vardır (akan sinyal/paket, tarama çizgisi, canlı sayaç, dalga fazı, nabız atan vurgu, iğne/ibre, histogram güncellemesi, ızgara taraması, parçacık). Otomatik kare farkı (0,32→0,72 arası, örneklenmiş piksel oranı): 54/54 pozitif, ortalama **%2,00**, en düşük `ch01-s3` %0,09 (devrelerdeki akım noktaları + okuma parıltısı), `ch05-s4` %0,09 (kablo üzerinde giden/dönen darbe), `ch05-s5` %0,12 (TDR tarayıcı noktası), `ch05-s2` %0,14 (Smith eşleme yayı noktası), `ch07-s4` %0,14 (ekran taraması), `ch09-s3` %0,14 (PCB üzerinde gezinen alan probu), `ch10-s2` %0,10 (bütçe çubuk parıltısı). En yüksek farklar `ch10-s3` %7,07, `ch02-s1` %6,55, `ch04-s2` %6,22, `ch08-s1` %5,91. Hareketin görsel olarak belirgin olduğu sahnelerde iki farklı zaman karesi karşılaştırıldı.
- **Cihaz rötüşü:** 390×844 ve 768×1024 için kapak, sinema (altyazılı), ansiklopedi çekmecesi ve lab (scope/vna) görüntülendi: yatay taşma yok, altyazı video üstüne binmiyor (mobil/tablette ayrı bant), 5 ansiklopedi sekmesi 390 px genişlikte sığıyor, laboratuvar tek sütuna iniyor ve taşmıyor. `npm test` bunları otomatik doğruluyor.
- **Kapak küçük resmi:** `docs/qa/cover.png` (1600×900) → PIL ile 1200×675 WebP kalite 86 → `hub/cover.webp` **48 KB** (≤ 120 KB), başlık net ve kesik öğe yok.
- **Hub entegrasyonu:** `node scripts/build-site.mjs --only=olcum --skip-install` çıkış kodu **0**; `_site/courses.generated.js` içinde `"id": "olcum"`, `_site/courses/olcum/` altında uygulama + 54 MP3 + 16 WebP + `favicon.svg`.
- **Ses kalitesi:** `manifest.json` `engine: yazgi-tts-1`, `voice: yazgi:male-01`, 54 sahne, toplam 2718,8 sn; her sahnede `words` zaman damgaları mevcut (hizalama kapsaması %59–100; düşük kapsamlı sahnelerde `captions.js` eşleşmeyen token’ları komşu eşleşmeler arasında paylaştırır ve karaoke vurgusu kesintisiz çalışır).
- **Konsol hataları:** QA ve smoke testleri boyunca 0; `docs/qa/console-errors.log` oluşmadı.

## 4. Sayısal Doğrulama (144/144 + 6/6)

`scripts/verify-numbers.mjs` bölüm bölüm 144 kontrol içerir: hata/bağıl hata/standart sapma; gerilim bölücü, Γ/VSWR/RL, dBm↔Vrms; `tr=0,35/BW`, 3× osiloskop, alias, hafıza, LSB, ENOB, SQNR; Xc, LC rezonans (145,29 / 459,44 MHz), `L·di/dt`, CMRR; DANL −124/−134 dBm, tarama 0,25/25 s, THD %1,0488, SFDR 40 dB; `|Γ(100+j50)|=0,4472`, VSWR 2,618, RL 6,9897 dB, port uzatma 5,054/10,108 ns, faz −3636,36° ≡ −36,36°, TDR 1,00 m, 39,6 mm; S/P/Q/PF 1150/920/690, dBm dönüşümleri, şönt 100 mV/1 W, verim %90, 4,38 kWh/yıl, 3,6 MJ; UI 1 ns, göz 600 mV / 790 ps, TJ 230 ps, 3,5 GHz, 1,1 ns, 250,8 mV, 40 Ω, Q 10; örnekleme sayaç 0,1/10 ppm, PLL 24 GHz, 67,604 dB, Allan 1e−12; 56 dBµV = 0,631 mV = −51,0 dBm, alan 0,1826 V/m = 105,23 dBµV/m, 94,77 dBµV/m, 3 m sınırı 40,46 dBµV/m, marj 3,5 dB, 2,5 dB, 5 nokta ortalama 2,30 / RMS 2,310 V/m; GUM bütçesi 28,8675 / 31,623 / 63,246 mV, DMM 0,40 / 0,2309 / 0,025 / 0,2323 / 0,4646 mV, karar kuralı 0,54 / 1,06 mV, drift 1,0 mV; Cpk 1,6667, 0,5 s, 5,833 dk; 3,234–3,366 V, ±1250 Hz, 140 mm, 0,7143 ns, 71,43 ps, rapor −1,6 mV ve 2,06 mV; veri bütünlüğü (13/54/26, 150 terim, 16 durak, 16 WebP, 74.107 karakter, 55xx kelime, 6 lab, zorunlu dosyalar). 6 metin koruması bilinen hatalı ifadelerin (bozuk formül, “Ber eğrisi”, yanlış tarama sabiti, yer tutucu metin) geri dönmemesini garanti eder.

## 5. Bilinen Sınırlar / Notlar

- Ses hizalama kapsaması bazı sahnelerde %60–70 bandındadır (TTS’in sayıları/kısaltmaları farklı okuması nedeniyle); görünen altyazı orijinal anlatım metnini birebir korur ve kelime vurgusu komşu eşleşmeler arasında doğrusal paylaştırılarak sürdürülür.
- Vite chunk boyutu uyarısı ve KaTeX’in tüm stillerinin pakete girmesi tek sayfalık çevrimdışı kullanım için bilinçli tercihtir.
- `docs/qa/` altındaki 54 sahne karesi ve `device-390-ency.png` gibi yardımcı cihaz kareleri `.gitignore` nedeniyle repoya girmez; zorunlu kapak + `ui-cinema` + 6 lab + seçili UI/cihaz kareleri repodadır. Kareler yerel çalışma alanında `npm run qa:shots -- --all --ui --labs` ile her an yeniden üretilebilir.
- Tarihçe duraklarında fotoğrafın üretim yılı ile anlatılan dönem farklı olduğunda (ör. Tektronix 475A 1977, modern ZVA40) bu durum kart metninde açıkça belirtilmiştir; kaynak ve lisans tablosu `docs/KAYNAKCA.md`’dedir.
