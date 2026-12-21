# QA Raporu — Sıfırdan Navigasyona: Pusuladan Kalman'a

**Tarih:** 2026-12-21 · **Kapsam:** `courses/navigasyon/` (13 bölüm, 54 sahne, 6 lab, ses, fotoğraflar, UI, mobil/tablet)
**Ortam:** Windows, Node v24.14.1, npm 11.13.0, Vite, Playwright (playwright-core + Chrome), PIL (`py -3.12`) ile kontak sayfaları. Test ve QA betikleri **boş port** bulur (`net.createServer().listen(0)`), `vite preview --strictPort` ile başlar ve iş bitince süreci öldürür; sabit port kullanılmaz.

---

## 1. Kalite kapıları — özet

| Kapı | Komut / yöntem | Sonuç |
|---|---|---|
| Sayısal/veri doğrulaması | `npm run verify` (`scripts/verify-numbers.mjs`) | **116/116** sayısal/veri + **12/12** metin koruması = **128 kontrol**, çıkış 0 |
| Uçtan uca test | `npm test` (`tests/smoke.mjs`) | **119 geçti, 0 başarısız**, 0 konsol/page hatası |
| Üretim derlemesi | `npm run build` (`vite build`) | Temiz, çıkış 0 |
| Hub + alt yol derlemesi | `node scripts/build-site.mjs --only=navigasyon --skip-install` | `1 ders + hub → _site/` (35,9 MB, 152 dosya); `_site/courses/navigasyon/` altında `index.html`, `audio/manifest.json`, 54 MP3, 20 WebP, `assets/`; `_site/assets/covers/navigasyon.webp` 48.478 bayt; `courses.generated.js` içinde `"id": "navigasyon"`, `audioSec: 2739` |
| Görsel QA | `node scripts/qa-screenshots.mjs --all --ui --labs --devices --motion` | **0 konsol hatası**; 54 sahne %62 karesi, kapak, 8 UI, 6 lab, 10 cihaz karesi, 54 hareket çifti |
| Ses manifesti | `public/audio/manifest.json` | **54/54 sahne**, toplam **2738,7 s = 45:39 dk**, her sahnede `words` (kelime zamanlaması); ses `yazgi-tts-1` / `male-01`; 96 kbps mono 44,1 kHz MP3, 31,4 MB |
| İçerik hacimleri | veri taraması | Derinleşme **104.462** karakter (≥ 62.000), 189 sözlük terimi (≥ 150), 26 soru, 16 tarihçe durağı (16 fotoğraf), diskte 20 WebP (en büyüğü 158 KB ≤ 180 KB) |
| Dinamizm | `--motion` 54 çift + PIL fark analizi | 54/54 sahnede iki zaman karesi arasında ölçülebilir hareket; en düşük gri ortalama farkı 0,52 (ch10-s2) ama değişen piksel oranı ~%1 ve maksimum fark 240 (tam kontrast) |
| Hub kaydı | `course.json` + `hub/cover.webp` | Build şema doğrulamasından geçti; kapak 1200×675 WebP, 48.478 bayt (≤ 120 KB) |

### 1.1 `npm test` kapsamı (119 kontrol)

Veri bütünlüğü (13 bölüm, 54 sahne, manifest = 54 kayıt, 6 lab, 26 soru, 189 terim, 16 tarihçe durağı, ≥ 14 fotoğraf) · kapak → "Yolculuğu Başlat" (ses/animasyon/altyazı) · oynat/duraklat, sahne ileri/geri, zaman çizelgesi tıklama, hız, CC, ses, klavye kısayolları (`B`, `D`, `L`, `Esc`, `Shift+→`, `N`) · karaoke altyazı doluluğu (sahne boyunca kelime vurgusu) · KaTeX derinleşme render · quiz skorlama + yanlış/doğru işaretleme + "Tekrar dene" sıfırlama + `localStorage` (`gorsel-dersler-navigasyon-v1`) · sözlük arama (Türkçe karaktersiz) + bölüm filtresi · tarihçe görsellerinin yüklenmesi (16/16) · "Kalman Ayar Kartı" sekmesi · 13 bölüm çekmecesi · 6 labın açılması, etkileşimleri (koordinat ECEF değişimi, gyro bias tahmini, tamamlayıcı filtre `α`, 1B Kalman `R` değişimi, EKF kesinti elipsi, GNSS HDOP iyi→kötü) ve kapanması + "İlgili bölümü aç" akışı (ör. EKF labı → Bölüm 10) · bölüm sonu ve final kartı / yeniden başlatma · yenilemede "Kaldığınız yerden devam et" · mobil (390×844, 844×390) ve tablet (768×1024, 1024×768) yatay taşma + altyazı çakışması · mobil çekmece ve tek sütun lab · sıfır konsol/page hatası.

### 1.2 Ses üretimi

- Global kilit kuyruğunda bekledikten sonra tek seferde 54/54 sahne üretildi (1098,3 s).
- Hizalama (faster-whisper kelime zamanlaması) %72–99 aralığında; düşük çıkan 6 sahnede (`ch01-s1`, `ch03-s5`, `ch05-s2`, `ch09-s4`, `ch11-s3`, `ch12-s4`) otomatik tekrar denendi, tüm sahneler için `words` dizisi dolu.
- Toplam süre hedefi 44–47 dk → gerçekleşen **45,64 dk** (5.689 kelime). `audio:extract` çıktısındaki metinlerle birebir aynıdır (`docs/SUNUM_METNI.md`).

---

## 2. Doğruluk rötüşü (Round 1) — bulgu → düzeltme → doğrulama

`verify-numbers.mjs` 116 sayısal/veri kontrolü: WGS-84 sabitleri, Ankara ECEF/ters dönüşüm, Ankara→İstanbul NED ve jeodezik uzaklık, ECEF↔NED ortogonalliği, rota açısı, manyetik sapma/eğim ve tilt-dengeli baş açısı, sert/yumuşak demir elipsoit kalibrasyonu, °/h ↔ rad/s, ARW birimleri, Allan varyansı eğim bölgeleri, 1 mg ivme biası (`½bt²`: 60 s → 17,7 m; 1 saat → 63,6 km), tamamlayıcı filtre `α ↔ τ ↔ f_c` ve genlik cevabı, GPS L1 dalga boyu (0,1903 m), C/A çip uzunluğu (293,05 m), 1 ms/µs/ns → 299,8 km / 299,8 m / 29,98 cm, trilaterasyon ve DOP tanımları, GNSS hata bütçesi, RTK `1 cm + 1 ppm·d`, 1B Kalman adımı (K₁ = 0,9615; P₁ = 3,846 m²; x̂₁ = 9,615 m), kararlı hâl (P∞ = 0,1951 m²; K∞ = 0,0488), Gauss çarpımı, EKF 2B Jacobian ve kovaryans taşıma, UKF ağırlıkları, ESKF 15 durum, ZUPT/faktör grafiği ve füzyon anlatımları. **Sonuç: 116/116 + 12/12.**

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| R1-1 | `qa-screenshots --devices` sırasında `pageerror: Cannot read properties of undefined (reading 'x')` | `src/chapters/kit.js` içinde eksik `ease` dışa aktarımı, `src/chapters/ch07.js` içinde eksik `D2R` sabiti eklendi | `--all --ui --labs --devices --motion` yeniden çalıştırıldı: **Konsol hatası yok** |
| R1-2 | Smoke testi "lab bağlı bölüm sayısı 9" bekliyordu; gerçekte 8 bölüm 6 benzersiz laba bağlı (01, 03, 04, 05, 06, 08, 09, 10; `gyro` ve `kalman1d` ikişer bölümde) | Test beklentisi `8 bölüm / 6 benzersiz lab` olarak düzeltildi; uygulama verisi brief ile uyumlu | `npm test` yeşil |
| R1-3 | Quiz sıfırlama testi yanlış cevaptan sonra devre dışı kalan seçeneğe tıklamaya çalışıp 30 s zaman aşımına uğruyordu | Test akışı: Q1'de yanlış cevap → kırmızı/yeşil işaret → "Tekrar dene" ile sıfırlama → tüm soruları doğru cevaplayıp 2/2 skor ve `localStorage` kontrolü | `npm test` yeşil (119/119) |
| R1-4 | Sözlük bölüm filtresi testi, önceki arama metni temizlenmediği için boş liste döndürüyordu | Testte bölüm filtresinden önce arama kutusu temizleniyor | `npm test` yeşil |
| R1-5 | Zaman tüneli başlığı şablon artığı olarak "1837 → 2026 · TELEKOMÜNİKASYONUN KISA TARİHİ" gösteriyordu | `src/main.js` içinde "MÖ 2. yy → 2026 · NAVİGASYONUN KISA TARİHİ" olarak değiştirildi; `draw.js` başlık yorumu güncellendi | `ui-ency-timeline.png` yeniden çekildi ve tam çözünürlükte okundu |
| R1-6 | Canvas ve lab etiketlerinde ham TeX alt simgeleri (`ρ_i`, `x_i`, `σ_A`, `v_N`, `z_k`, `x̂_k`, `y_k`, `f_c` gibi) okunurluğu düşürüyordu | Parantez/Unicode gösterime geçildi (`ρ(i)`, `x(i)`, `z(k)`, `x̂(k)`, `y(k)`, `θ̂(k)`, `Allan sapması σ(τ)`, `vN/vE`); HTML sürgü etiketleri dahil | Tüm etkilenen sahnelerin yeniden çekilen kareleri + grep taraması |
| R1-7 | 1024×768 tablet yatayda altyazı kontrol çubuğunun üstüne 37,3 px biniyordu (medya sorgusu yalnızca dikey için geçerliydi) | `src/styles.css` medya sorgusu `(min-width: 761px) and (max-width: 1024px)` olarak genişletildi | Smoke 1024×768 kontrolü geçti; tüm cihaz testleri yeşil |

---

## 3. Görsel rötüş (Round 2) — bulgu → düzeltme → doğrulama

Yöntem: `npm run qa:shots -- --all --ui --labs --devices --motion` → `docs/qa/` altında 54 sahnenin %62 karesi, kapak, 8 UI sekmesi/çekmecesi, 6 lab, 10 cihaz karesi ve 54 hareket çifti; PIL ile 4 sahne kontak sayfası + 1 UI/lab kontak sayfası; kritik kareler tam çözünürlükte tek tek okundu.

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| R2-1 | `ch01-s1`: başlık/denklem taşması, elips ve `φ` etiketi üst üste | Panel yerleşimi ve elips ölçeği düzeltildi; `φ = 39,9334°` etiketi `(cx−154, cy−28)` konumuna alındı | `ch01-s1.png` tam çözünürlük inceleme |
| R2-2 | `ch03-s4`: Allan varyansı eğim etiketleri üst üste, alttaki 1 mg bias formülü panelden taşıyordu | Etiketler üç bölgeye dağıtıldı (−½ sol üst, 0 orta, +½ sağ alt hizalı); formül "1 mg ivme biası: 60 s'de ½·b·t² = 17,7 m · 1 saatte 63,6 km → dış referans şart." olarak 9,8 px'e sığdırıldı; eksen etiketi "Allan sapması σ(τ)" yapıldı | `ch03-s4.png` yeniden çekildi |
| R2-3 | `ch04-s3`: sıcaklık-bias eğrisi grafik ölçeğini aşıyordu | `biasFn = 0,028·ΔT + 0,00035·ΔT² − 0,9` (°/s) ve grafik yüksekliği 270 px ile ölçeklendi | `ch04-s3.png` yeniden çekildi |
| R2-4 | `ch06-s2` (üç alt bulgu): (a) küreler paneli taşıyordu; (b) kutupsal menzil çemberleri alıcıdan geçip kırpılıyordu; (c) saat sapması çubukları paneli aşıyor ve birimler yanlıştı | Küre geometrisi ve ölçekleri yeniden hesaplandı; log ölçekli çubuklar (10 ms → 2.999 km, 1 ms → 299,8 km, 1 µs → 299,8 m, 1 ns → 0,3 m) 172 px içine sığdırıldı | `ch06-s2.png` (ara çekim) |
| R2-5 | `ch06-s2` (devam): sağ paneldeki 2B çemberler panelin sol kenarını aşıyor ve "x, y, z" kartlarının altına giriyordu | Ortak kesişim noktası `S = (R.x+200, R.y+148)` olacak şekilde üç çember yeniden hesaplandı (`c1 = S+(−76,−32) r=82`, `c2 = S+(84,−18) r=86`, `c3 = S+(4,54) r=54`; `S` üç çemberin de üzerinde < 0,5 px sapmayla); çemberler `x∈[882, 1210]`, `y∈[230, 452]` bölgesine sığıyor | `ch06-s2.png` `--ch 6 --sc 1` ile yeniden çekildi; konsol hatası yok |
| R2-6 | `ch07-s2`: RTK sahnesinin eski kompozisyonu sıkışık ve taşmalıydı | Sahne yeniden yazıldı: baz–rover taşıyıcı faz dalga diyagramı, LAMBDA tamsayı ızgarası (FLOAT ↔ FIXED geçişi), çift fark denklemi, 1–50 km doğruluk çubukları, float/fixed kartları ve Trimble R980 fotoğraf kartı | `ch07-s2.png` tam çözünürlük inceleme |
| R2-7 | `ch09-s4`: `P∞` etiketi eğri/eksen etiketiyle çakışıyordu | Etiket konumu kaydırıldı, panel okunurluğu düzeltildi | `ch09-s4.png` kontak sayfası + tam kare |
| R2-8 | `ch10-s4`: kovaryans bulutu panel kenarından kırpılıyor, etiketler taşıyordu | Bulut ölçeği/kırpması ve etiket konumları düzeltildi; 5 adımlı ESKF döngü paneli dengelendi | `ch10-s4.png` tam çözünürlük inceleme |
| R2-9 | `ch12-s2`: denizaltı, etiketler ve alt panel üst üste biniyordu; yinelenen derinlik etiketi vardı | Yerleşim yeniden aralındı, gereksiz etiket kaldırıldı, kutup/seyir notu tek panelde toplandı | `ch12-s2.png` tam çözünürlük inceleme |
| R2-10 | `lab-kalman1d`: "adım k = …" etiketi "eğri yüksekliği…" notuyla çakışıyor; ekran görüntüsü erken adımı yakalıyordu | Adım etiketi başlık altına sola alındı, not kısaltıldı; imleç `(t·0,085 + 0,42)` ile `k = 40/80` ve olgun sonsal dağılım yakalanıyor | `lab-kalman1d.png` tam çözünürlük inceleme |
| R2-11 | `lab-gyro`: kadran altındaki değerler durum satırıyla çakışıyordu; ekran görüntüsü erken anı gösteriyordu | Kadran `cy = L.y+232`, `R = 128` ile yukarı alındı; değer/etiketler yukarı taşındı, durum satırı `L.y+486`; imleç `(t·0,055 + 0,38)` | `lab-gyro.png` tam çözünürlük inceleme (25,9/60 dk, +2,34° sürüklenme) |
| R2-12 | `lab-ekf2d`: ekran görüntüsü yalnızca ilk adımları gösteriyor, kovaryans elipsi ve GNSS güncellemeleri görünmüyordu | İmleç `(t·0,055 + 0,36)` ile 24 GNSS güncellemesi, yakınsamış elips, `P (4×4)` matrisi ve yenilik çubukları görünür | `lab-ekf2d.png` tam çözünürlük inceleme |
| R2-13 | `lab-compfilter`: lejant ve formül kutusu taşıyor, kesim frekansı ekseni altta sıkışıyordu | Lejant `y+222`'ye alındı, "alçak geçiren: ivme/mag" ve "yüksek geçiren: jiroskop" kısaltıldı, frekans ekseni etiketi `+30`'a taşındı, formül `θ̂(k)=…` sığdırıldı; imleç `(t·0,075 + 0,42)` | `lab-compfilter.png` tam çözünürlük inceleme |
| R2-14 | `lab-gnss` ve `lab-coord`: alt formüller panel kenarına dayanıyor, sürgü etiketlerinde `v_N` ham gösterimi vardı | Formül punto boyutları 10,2/9,5 px'e çekildi; `vN/vE` etiketleri ve `χ = atan2(vE, vN)` metni düzenlendi | `lab-gnss.png`, `lab-coord.png` tam çözünürlük inceleme |
| R2-15 | Dinamizm: üç koyu sahnede (ch10-s2, ch11-s3, ch05-s4) ortalama kare farkı 0,6'nın altındaydı | Hareketin gerçekten var olduğu doğrulandı: değişen piksel oranı %0,99–1,24, maksimum fark 240 (tam kontrast), hareketli parçacık/okuma alanları kare geneline yayılıyor; düzeltme gerekmedi | `docs/qa/motion/*-a/b.png` PIL fark analizi |

**Round 2 sonu:** `qa-screenshots --all --ui --labs --devices --motion` yeniden çalıştırıldı; kontak sayfaları ve tam çözünürlük kareler yeniden incelendi; **"Konsol hatası yok."** Yalnızca `ch06-s2.png` son geometri düzeltmesinden sonra `--ch 6 --sc 1` ile ayrıca yenilendi.

---

## 4. Cihaz rötüşü (390×844 ve 768×1024 + yatay varyantlar)

| Cihaz / yön | Yatay taşma | Altyazı ↔ sahne/kontrol çubuğu | Çekmece / lab yerleşimi | Kaynak |
|---|---|---|---|---|
| Mobil dikey 390×844 | Yok | Çakışma yok, ekranda kalıyor | Çekmece ekrana sığıyor; lab tek sütun, taşma yok | Smoke + `device-mobile-*.png` |
| Mobil yatay 844×390 | Yok | Çakışma yok | — | Smoke |
| Tablet dikey 768×1024 | Yok | Çakışma yok | — | Smoke + `device-tablet-*.png` |
| Tablet yatay 1024×768 | Yok | 37,3 px çakışma **düzeltildi** → 0 | — | Smoke (R1-7) |

Cihaz ekran görüntüleri (10 adet): `device-mobile-cover.png`, `device-mobile-cinema.png`, `device-mobile-sidebar.png`, `device-mobile-lab-coord.png`, `device-mobile-lab-ekf2d.png`, `device-tablet-cover.png`, `device-tablet-cinema.png`, `device-tablet-sidebar.png`, `device-tablet-lab-coord.png`, `device-tablet-lab-ekf2d.png`. Mobil kapakta başlık, istatistikler ve "Yolculuğu Başlat" düğmesi kesilmeden görünür; mobil sinemada altyazı sahnenin altında tek satır kutusunda; mobil labda sürgüler 2 sütuna bölünüp tek sütun düzeninde okunur kalır.

---

## 5. Repoda kalan QA görselleri

`.gitignore` gereği `docs/qa/*` çalışma çıktısıdır; yalnızca aşağıdaki 8 görsel repoda izlenir:

- `docs/qa/cover.png` (1600×900 kapak)
- `docs/qa/ui-cinema.png` (sinema görünümü, Bölüm 09 · Sahne 4)
- `docs/qa/lab-coord.png`, `lab-gyro.png`, `lab-compfilter.png`, `lab-kalman1d.png`, `lab-ekf2d.png`, `lab-gnss.png` (6 lab)

Diğer tüm kareler (54 sahne, UI sekmeleri, cihaz görüntüleri, hareket çiftleri, kontak sayfaları) aynı komutla (`node scripts/qa-screenshots.mjs --all --ui --labs --devices --motion`) yeniden üretilebilir.

## 6. Bilinen notlar

- İndirilen 20 arşiv fotoğrafından `south-chariot.webp` (CC0) zaman çizelgesinde veya sahnede kullanılmadı; arşiv adayı olarak `_downloads.json` içinde kayıtlıdır. Zaman çizelgesinin 16 durağının tamamında (16 fotoğraf) ve sahnelerde 16 farklı fotoğraf (7 bölümde) kullanılır; toplam 19 benzersiz dosya görünür.
- `ch06-s2` sağ panelindeki üç çember küçük ölçeklidir; üçünün de aynı çözüm noktasından geçtiği matematiksel olarak kurgulanmıştır (< 0,5 px sapma).
- Ses hizalaması iki sahnede (%72) diğerlerine göre düşüktür; kelime zamanlamaları mevcuttur ve karaoke altyazı tüm sahnelerde doludur (smoke testi doğrular).
