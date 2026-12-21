# QA Raporu — Sıfırdan Görüntüye: Pikselden SAR'a

Tarih: 21 Aralık 2026 · Klasör: `courses/goruntu` · Sürüm: 1.0.0

Bu rapor; doğruluk (içerik) rötürüsü, iki görsel rötüş turu, cihaz kontrolleri ve otomatik testlerin bulgu → düzeltme → doğrulama kayıtlarını içerir.

## 1. Kalite kapıları — özet

| Kapı | Komut | Sonuç |
|---|---|---|
| Sayısal + içerik doğrulaması | `npm run verify` | **115 / 115 kontrol geçti** (deep 116.623 karakter, sözlük 179 terim, tarihçe 16 durak, 20 arşiv fotoğrafı) |
| Uçtan uca Playwright smoke | `npm test` | **121 / 121 kontrol geçti, 0 başarısız**, konsol/sayfa hatası yok |
| Üretim derlemesi | `npm run build` | `✓ built` (uygulama + 54 MP3 + manifest + görseller `dist/`) |
| Site derlemesi (hub entegrasyonu) | `node scripts/build-site.mjs --only=goruntu --skip-install` | `courses/goruntu: hazır (1.9 sn)` → `_site/` (34,6 MB); `courses.generated.js` içinde `goruntu` kartı + `assets/covers/goruntu.webp` |
| Görsel QA | `npm run qa:shots -- --all --ui --labs --cover --mobile` | 75 PNG (`docs/qa/`): kapak, 54 sahne %62 karesi, UI çekmeceleri, 6 lab (tam boy), mobil + tablet; **konsol hatası yok** |
| Seslendirme | `generate_audio.py --force` (global `tts-lock`) | 54 / 54 sahne, **2.544,0 sn = 42:24**, `yazgi-tts-1` / `male-01`, 5342 kelime zamanlaması, 29,2 MB MP3 |
| Hub kapağı | PIL 1600×900 → 1200×675 WebP q86 | `hub/cover.webp` **56.766 bayt (~55,4 KB ≤ 120 KB)**, 1200×675 |

Test ortamı: Windows, Node 24, npm 11, Chrome (headless, `playwright-core`), Python 3.12 + Pillow, `yazgi-tts-1` + `faster-whisper` + `ffmpeg`. QA ve smoke betikleri sabit port kullanmaz: `net.createServer().listen(0)` ile boş port bulur, `vite preview --host 127.0.0.1 --port <port> --strictPort` başlatır ve iş bitince kapatır (test sonrası artık süreç bırakılmadı).

## 2. İçerik envanteri (doğrulandı)

| Kalem | Hedef | Gerçekleşen |
|---|---|---|
| Bölüm | 13 | 13 |
| Sahne | 54 (3,4,4,5,5,4,4,4,4,4,5,4,4) | 54 (aynı dağılım) |
| Anlatım | ~44–47 dk | 42:24 (2.544 sn; 5.359 kelime; sahne başına 36,0–53,2 sn) |
| Quiz | 26 açıklamalı | 26 (bölüm başına 2 × 4 seçenek + açıklama) |
| Derinleşme | ≥ 60 bin karakter, KaTeX | 116.623 karakter, 13 dosya, KaTeX formülleri + çözümlü örnekler |
| Sözlük | ~150 terim | 179 terim, 12 kategori, Türkçe duyarsız arama |
| Tarihçe | 15–16 duraklı, görselli | 16 durak, tümü fotoğraflı |
| Arşiv fotoğrafı | ≥ 15 gerçek Commons | 20 tarih fotoğrafı (PD / CC0 / CC BY / CC BY-SA; `_downloads.json` + `docs/KAYNAKCA.md`) + 3 lab örneği (512×512, Commons türevi) |
| Fotoğraflı bölüm | ≥ 6 | 00, 01, 02, 04, 09, 10, 11, 12 (8 bölüm) |
| Laboratuvar | 6 etkileşimli, gerçek hesap | 6 (`piksel`, `konvolusyon`, `fft`, `kenar`, `morfo`, `sar`) — ortak saf çekirdek `src/labs/imgproc.js` |
| Ek | Filtre & Kernel Föyü sekmesi | Var (`cheatsheet.js`, KaTeX matrisleri + güvenli kullanım kuralı) |

Bölüm süreleri: 00 01:58 · 01 02:59 · 02 02:55 · 03 04:08 · 04 03:57 · 05 03:17 · 06 03:14 · 07 03:08 · 08 03:12 · 09 03:25 · 10 03:53 · 11 03:15 · 12 03:04 = **42:24**.

Ses manifesti: `engine: yazgi-tts-1`, `voice: yazgi:male-01`, `rate: 1.0x`. 54 sahnenin tamamı kelime zamanlı (5342 kelime); 11. bölüm 2. sahne 3 tekrar sonrasında %70 hizalama kapsamıyla kaydedildi (kelime vurgusu çalışır; diğer sahneler %89–100).

## 3. Doğruluk rötürüsü (içerik ve algoritma)

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| D1 | `sarGenerateRaw` hedef koordinatları yalnızca n=64/128'de doğruydu; farklı N'de negatif modulo ve ölçek kayması | Mod düzeltmesi + ölçekli hedef üretimi (`src/labs/imgproc.js`) | `verify`: SAR nokta hedefleri tam konumda, ideal çözünürlükler δr=1,499 m / δrg=2,998 m / δa=2,0 m |
| D2 | Homomorfik filtre çıktısı γ_L<1 nedeniyle log-domeninde kararıyor, sahnede/labda yanlış izlenim veriyordu | Çıktı ortalama parlaklığı girişe ölçeklendi (`filterFrequencyChannel` çağıranları: ch04-s5 ve `labs/fft.js`) | `verify` homomorfik H(0)=γ_L, H(D0), H(∞)=γ_H kontrolleri; ch04-s5 ve lab-fft görsel QA |
| D3 | CLAHE sahnesinde 8×8 karo anlatılırken 4×4 karo/24 px hücre çizimi ve kırpma sınırı tutarsızdı | 4×4 karo (24×24 px), `clipLimit = max(4, round(S/H·8·α))`, aktif karo (2,1), histogram ve lejant aynılaştırıldı (`chapters/ch02.js`) | ch02-s4 görsel QA + `docs/arastirma/01` formülü |
| D4 | SAR sahneleri 64×64 ham veri kullanırken lab 128×128 gösteriyordu; görsel çözünürlük düşüktü | ch10-s3 ve sonrası 128×128'e geçirildi, dB ölçeği (−40 dB) güncellendi (`chapters/ch10.js`) | ch10-s3, ch10-s4, lab-sar görsel QA; `verify` PSLR −16…−9 dB aralığı |
| D5 | ch08-s4 SLIC görselleştirmesi aşırı gürültülü/lekeli süperpiksel sınırları üretiyordu | Renk/spatial ağırlıkları `dc=0.025, ds=5.0`; 12×12 ızgara, 4 iterasyon; "tez amaçlı basitleştirilmiş SLIC" notu | ch08-s4 görsel QA; `docs/arastirma/02` |
| D6 | ImageNet eğri etiketleri (2013 Clarifai, 2014 GoogLeNet/VGG, 2015 ResNet-152 %3,57) çakışıyor ve 2013/2014 değerleri okunmuyordu | Yalnızca aktif nokta etiketi + sabit alt açıklama satırı; değerler ILSVRC raporlarıyla doğrulandı (`chapters/ch11.js`) | ch11-s2 görsel QA; `verify` ILSVRC değerleri (28,2 / 25,8 / 15,3 / 11,7 / 6,7 / 3,57) |
| D7 | `bindSeg` callback'e seçilen değeri iletmiyordu: FFT'te homomorfik mod gölgeyi otomatik açmıyor, konvolüsyonda 5×5'e geçiş NaN üretiyor, piksel labında örnek görsel değişimi çalışmıyordu | `bindSeg` parse edilen değeri callback'e geçirir (`src/labs/common.js`); konvolüsyon boyut değişiminde ön ayar tutarlılığı | Smoke: "homomorfik mod gölgeyi otomatik açar", "5×5 Gauss 25 hücre / toplam 256", "örnek görsel değiştirilebilir (Hubble)" |
| D8 | Lab sayı biçimleri Türkçe ondalık virgülle uyumsuzdu ("γ 0.45"), slider etiketleri kesiliyordu ("MH…", "γ_H (yüks…") | `fmtNum` ile "0,45"; etiketler "γ_L (alçak)", "γ_H (yüksek)", "Bant genişliği B (MHz)" | lab-piksel, lab-fft, lab-sar, tablet-lab görsel QA; smoke "γ=0,45…" |
| D9 | `labs.js` dosyasında UTF-8 mojibake (Ä/Å/Ã) vardı | Dosya temiz UTF-8 ile yeniden yazıldı; tüm proje taraması | `çalışma alanı mojibake taraması: 0 dosya`; lab-kenar.png |
| D10 | Birim/standart iddiaları (sRGB, BT.601, Otsu, Gauss, Canny/Hough, Hounsfield, Wien, CNN parametreleri, Hough ρ/θ) bağımsız olarak doğrulanmalıydı | `scripts/verify-numbers.mjs` 115 kontrol; kaynaklar `docs/arastirma/01-02` ve `docs/KAYNAKCA.md` | `npm run verify` 115/115 |

Ek doğrulama notları:
- PSLR: ideal sinc için −13,26 dB; sonlu N=128 ve zarf modeli nedeniyle ölçülen menzil PSLR −10,3 dB. Sahne ve lab bu farkı açıkça yazar; `verify` ölçümün −16…−9 dB aralığında olmasını şart koşar.
- SAR çözünürlükleri: c=299.792.458 m/s, B=60 MHz → eğik menzil 2,50 m; θ=30° → yer menzili 5,00 m; D=8 m → azimut 4,00 m (lab varsayılanı). B=100 MHz örneği sahnede 1,50 m / 2,99 m olarak ayrıca gösterilir.
- Renk: RGB→YCbCr (BT.601) kırmızı için Y=76, Cb=84,97, Cr=255,5; gri 128 → Lab L*≈53,6; sRGB 0,2 → 0,4846; bu değerler `verify` içinde kontrol edilir.

## 4. Görsel rötüş turu 1 — bulgular ve düzeltmeler

Tam QA (`--all --ui --labs --cover --mobile`) ve kontak sayfaları (`docs/qa/_sheets/sheet-01…06.jpg`, 3×3) üzerinden yapılan ilk tur bulguları:

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| G1 | `footerNote` alt bilgi şeridi, ekranın altındaki altyazı katmanının altında kalıyor / merkezde kesiliyordu | `footerNote` görsel olarak çizilmez; tüm açıklamalar panel içine taşındı (`chapters/helpers.js`) | Tüm 54 karede alt bölge temiz; smoke altyazı yerleşimi |
| G2 | `box()` başlık + alt başlıklar uzun olduğunda üst üste biniyordu | Otomatik sığdırma/kısaltma (font küçültme + ellipsis) | Tüm sahne kareleri |
| G3 | ch02-s4 CLAHE görseli aşırı grenli, lejant "8×8" derken çizim farklıydı | 4×4 karo, kırpma sınırı ayarı, lejant/ızgara/aktif karo uyumu | `docs/qa/ch02-s4.png` |
| G4 | ch03-s2 Gauss lejantı profille çakışıyordu; profil paneli sıkışıktı | Lejant alt satıra alındı, profil paneli yeniden yerleştirildi | `docs/qa/ch03-s2.png` |
| G5 | ch04-s5 homomorfik transfer eğrisi ve çıktı parlaklığı yanıltıcıydı | Eğri `D0` referansıyla yeniden çizildi; çıktı ortalaması girişe normalize edildi | `docs/qa/ch04-s5.png` |
| G6 | ch10-s3'te 64×64 ham veri kaba görünüyordu; "HEDEF 1" etiketi yoktu | 128×128 ham veri + dB ölçeği + hedef halkaları ve etiketi | `docs/qa/ch10-s3.png` (tur 2'de ok etiketi de düzeltildi) |
| G7 | ch11-s2'de zaman çizgisi yıl/değer etiketleri üst üste biniyordu; portre kartlarında atıf/rol taşması | Etiket düzeni aktif noktaya indirgendi (tur 2'de tamamlandı); portre kartları 3 sütun + 2 satır atıf | `docs/qa/ch11-s2.png` |
| G8 | ch12-s4 kapanış şeridi sıkışık, okunmuyordu | Şerit kompozisyonu yeniden düzenlendi | `docs/qa/ch12-s4.png` |
| G9 | Lab başlıkları ve kontrol satırları üst çubukla çakışıyor; mobil lab başlığı kesiliyordu | Lab düzeni, başlık hizası, `span` sarması | `docs/qa/lab-*.png`, `mobile-lab.png` |
| G10 | Mobil kapakta dekoratif canvas metnin arkasına girip kontrastı düşürüyordu | ≤760 px güçlü gradyan + iç radyal örtü | `docs/qa/mobile-cover.png` |
| G11 | `labs.js` mojibake'i (kenar çubuğu ve "İlgili bölümü aç") | Alt başlık temiz UTF-8 (D9) | `docs/qa/lab-kenar.png` |
| G12 | ch09-s1 YCbCr/Kanal görselleri ve renk örnekleri yanlış tondaydı | Gerçek kanal ayrıştırma ve doğru renk kartları | `docs/qa/ch09-s1.png` |

## 5. Görsel rötüş turu 2 — bulgular ve düzeltmeler

Tüm kod ve ses tamamlandıktan sonra yapılan nihai tam QA turu (75 PNG + 6 kontak sayfası + 6 lab + mobil/tablet):

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| R1 | ch10-s3'te "2B eşleşen filtre" ok başlığı 76 px'lik boşluğa sığmayıp iki panelin kenarlığını kesiyordu | Etiket, okun üstüne iki satır olarak (9 px mono) ortalandı | `docs/qa/ch10-s3.png` — etiket panel aralarında temiz |
| R2 | ch11-s2 eğrisinde 2012/2013/2014/2015 etiketleri üst üste geliyordu | Her nokta yalnızca aktifken etiketlenir (2012/2015 büyük, 2013/2014 değer üstte); 2013 Clarifai ve 2014 GoogLeNet/VGG satırı grafiğin altına sabit yazıldı | `docs/qa/ch11-s2.png` — tüm etiketler okunur |
| R3 | ch08-s4 SLIC çıktısı hâlâ gürültülü, başlıkta "5 iterasyon" yazıyordu | `dc=0.025, ds=5.0`, 12×12 ızgara, 4 iterasyon; başlık altı güncellendi | `docs/qa/ch08-s4.png` — düzenli süperpiksel mozaiği |
| R4 | ch11-s1'de sol alttaki "Katman boyutları…" notu altyazı kapsülünün altında kalıyordu | `footerNote` kaldırıldıktan sonra doğrulandı; not panel içeriğinde yaşıyor | `docs/qa/ch11-s1.png` — alt bölge temiz |
| R5 | ch02-s4'te "8×8 karo" metni ile 4×4 ızgara çelişiyordu | Başlık, alt başlık, panel etiketi, ızgara ve aktif karo histogramı 4×4 / 24×24 px'e göre yenilendi | `docs/qa/ch02-s4.png` |
| R6 | Lab-piksel histogram panelinde "gri seviye 0–255" alt başlığı "giriş/çıkış" lejantıyla üst üste biniyordu | Alt başlık "HİSTOGRAM" başlığının yanına alındı; lejant sağda kaldı | `docs/qa/lab-piksel.png` |
| R7 | Lab-konvolüsyon "FARK HARİTASI & İSTATİSTİK" panel başlığının üstüne fark haritası çiziliyordu ("TATİSTİK" okunuyordu) | Fark haritası 130×130 px olarak y=114'e indirildi; başlık tamamen görünür | `docs/qa/lab-konvolusyon.png` |
| R8 | Lab-fft'te "Homomorfik γ_H (yüks…" ve lab-sar'da "Darbe bant genişliği B (MH…" etiketleri kesiliyordu | "γ_L (alçak)", "γ_H (yüksek)", "Bant genişliği B (MHz)" | `docs/qa/lab-fft.png`, `docs/qa/lab-sar.png`, `docs/qa/tablet-lab.png` |
| R9 | 768×1024 tablet kapağında dekoratif FFT/piksel panelleri metnin ve üst çizginin arkasına giriyordu | Örtü kırılma noktası ≤1024 px'e genişletildi (koyu gradyan + iç radyal örtü) | `docs/qa/tablet-cover.png` — metin net, arka plan soluk |
| R10 | 1600×900 lab ekran görüntülerinde alt okuma satırı/ipucu kesiliyordu | QA betiği lab çekimlerinde görünümü geçici 1600×1340 yapar, sonra 1600×900'e döner | `docs/qa/lab-*.png` (1600×1340, tüm okumalar + "Nasıl deneyeyim?" görünür) |
| R11 | Yeni görsel QA'da tablet ve tam lab görünümü kanıtı yoktu | `qa-screenshots.mjs --mobile` artık `tablet-cover/cinema/lab.png` de üretir | `docs/qa/tablet-*.png` |

Tur 2 sonunda 54 sahnenin tamamı, kapak, UI çekmeceleri, 6 lab, mobil (390×844) ve tablet (768×1024) görüntüleri yeniden üretildi; açık görsel bulgu kalmadı. Bilinçli olarak korunan tasarım kararları: koyu "gece laboratuvarı" zemini + pembe/mavi vurgu paleti; sahnelerde mono etiketlerin küçük punto kullanımı (kontrast ≥ 4,5:1 hedefli); lab tuvalleri 1280×520 dünya koordinatında sabit oranlı çizilir.

## 6. Cihaz ve yerleşim kontrolleri

Smoke testinin 11. bölümü gerçek tarayıcıda şunları doğrular (tümü geçti):

| Cihaz / görünüm | Yatay taşma | Altyazı yerleşimi | Görsel kanıt |
|---|---|---|---|
| Masaüstü 1600×900 | Yok | Sahne üstünde karaoke kapsülü; %62 karelerinde sahne metinleriyle çakışmıyor | `docs/qa/cover.png`, `ui-cinema.png`, `ch??-s?.png` |
| Mobil dikey 390×844 | Yok | Altyazı videonun altında ayrı bantta; kapsül sahneye binmiyor | `mobile-cover.png`, `mobile-cinema.png`, `mobile-ency.png`, `mobile-lab.png` |
| Mobil yatay 844×390 | Yok | Altyazı sahnenin altında ince bantta; kontroller sığıyor | Smoke 11. bölüm |
| Tablet dikey 768×1024 | Yok | Altyazı videonun altında ayrı bantta (min. 76 px); kapak örtüsü metni koruyor | `tablet-cover.png`, `tablet-cinema.png`, `tablet-lab.png` |
| Mobil lab 390×844 | Yok | — (lab katmanı) | `mobile-lab.png` |

Ek erişilebilirlik/davranış kontrolleri: `prefers-reduced-motion` CSS kuralı; klavye kısayolları (Boşluk, ←/→, Shift+←/→, N, S, C, M, B, D, L, F, Esc); odaklı düğmede Space'in global oynatmayı tetiklememesi; açık çekmecede sesin duraklaması; yenilemede "Kaldığınız yerden devam et" (localStorage `gorsel-dersler-goruntu-v1`); final kartı ve sıfırlama.

## 7. Otomatik test kapsamı

**`npm run verify` (115 kontrol):** dosya/envanter bütünlüğü, `course.json` alanları, sahnelerin anlatı metni, quizler, KaTeX derinleşme notları, sözlük, tarihçe, fotoğraf lisansları, yasaklı sabit portlar ve regresyon guard'ları; matematik: FFT/IFFT yuvarlama hatası, 2×2 DFT, Otsu (T=2, σB²=5,29), histogram eşitleme LUT'u, Gauss toplamı, Sobel rampası, medyan, Canny karesi, Hough tepeleri, morfolojik dualite, uzaklık dönüşümü, SAR üretimi/odaklama/PSLR, speckle ENL, Wiener, renk dönüşümleri, Hounsfield, Wien, CNN parametreleri, Dice/IoU.

**`npm test` (121 kontrol, Playwright):**
1. Veri bütünlüğü, kapak, meta sayıları, manifest 54 sahne, 26 quiz, ≥60 bin karakter derinleşme, 8 bölümün lab bağlantısı.
2. Başlat → oynat/duraklat, ses, zamanın ilerlemesi, Space.
3. Önceki/sonraki sahne düğmeleri, Shift+←/→, N, zaman çizelgesi segment tıklaması ve sürüklemesi.
4. Hız, CC, ses kısma, S/C/M/B/D/L/Esc kısayolları; karaoke kelime vurgusu (54 kelime, aktif parça).
5. Bölümler çekmecesi (13 bölüm, ilerleme), Ansiklopedi sekmeleri: Derinleşme (KaTeX), Mini Test (2 doğru cevap → 2/2), Sözlük (arama + kategori), Tarihçe (16 durak), Föy.
6. Bölüm sonu kartı → sonraki bölüm; final kartı → yeniden başlat / kapağa dön; yenilemede devam.
7. Laboratuvarlar: 6 lab açma, canlı okumalar, kontrollerin çıktıyı değiştirmesi, piksel (γ=0,45, örnek değiştirme, eşitleme, dosya yükleme), konvolüsyon (Gauss toplamı 16, normalize 1, hücre düzenleme 17, 5×5 Gauss 256), FFT (çentik, homomorfik + otomatik gölge, std), kenar (Canny %, Hough çizgileri, eşik), morfoloji (Otsu, işaretçili/işaretçisiz watershed), SAR (δr=2,50 m, δa=4,0 m, PSLR, ham görünüm, çoklu bakış ENL); lab gezinme çubuğu; "İlgili bölümü aç"; kapat.
8. Mobil/tablet taşma ve altyazı yerleşimi.
9. Konsol/sayfa hatası yok.

Ses üretimi sırasında `tts-lock` global kilidi kullanıldı; üretim günlüğü `scripts/tts-log.txt` (git dışı). QA/test örnekleri `docs/qa/` altında; commit'te kapak + UI + 6 lab + mobil/tablet görüntüleri kalıcıdır, sahne kareleri ve kontak sayfaları `.gitignore` ile hariç tutulur.

## 8. Kalıcı QA görüntüleri

- Kapak: `docs/qa/cover.png` (1600×900), hub kapağı: `hub/cover.webp` (1200×675, 56.766 bayt)
- Sinema / UI: `docs/qa/ui-cinema.png`, `ui-sidebar.png`, `ui-ency-deep.png`, `ui-ency-quiz.png`, `ui-ency-glossary.png`, `ui-ency-timeline.png`, `ui-ency-cheatsheet.png`
- Laboratuvarlar (1600×1340): `docs/qa/lab-piksel.png`, `lab-konvolusyon.png`, `lab-fft.png`, `lab-kenar.png`, `lab-morfo.png`, `lab-sar.png`
- Mobil (390×844): `docs/qa/mobile-cover.png`, `mobile-cinema.png`, `mobile-ency.png`, `mobile-lab.png`
- Tablet (768×1024): `docs/qa/tablet-cover.png`, `tablet-cinema.png`, `tablet-lab.png`
- Yerel (git dışı): 54 sahne karesi `docs/qa/ch00-s1.png … ch12-s4.png` ve 6 kontak sayfası `docs/qa/_sheets/sheet-01…06.jpg`
