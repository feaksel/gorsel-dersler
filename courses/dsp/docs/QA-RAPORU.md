# QA Raporu — Sıfırdan Sinyale (DSP)

> Bu rapor iki zorunlu görsel rötüş turunu, doğruluk rötüşünü, cihaz kontrollerini ve otomatik test sonuçlarını belgeler.
> Görseller `docs/qa/` altındadır. Tüm sahnelerin %62 karesi `docs/qa/chXX-sY.png` dosyalarındadır.

## 1. Özet (son çalıştırmalar)

| Kapı | Sonuç | Ayrıntı |
|---|---|---|
| `npm run verify` | **151/151 ✓** | 151 sayısal/metin/veri kontrolü (`scripts/verify-numbers.mjs`) |
| `npm test` | **126/126 ✓** | 126 Playwright kontrolü, sıfır konsol hatası, boş port |
| `npm run build` | **✓** | Vite üretim derlemesi (uyarı: chunk >500 kB, hata yok) |
| `node scripts/build-site.mjs --only=dsp --skip-install` | **✓** | `_site/courses/dsp/` alt yol derlemesi (exit 0) |
| `node scripts/check-motion.mjs` | **✓** | 53/53 sahnede iki zaman karesi (p=0.25 ve p=0.72) farklı |
| `npm run qa:shots -- --all --ui --labs --mobile` | **✓** | 53 sahne + kapak + 7 UI + 6 lab + 8 mobil/tablet karesi (75 görsel) |
| Ses | **✓** | 53 sahne, 2522,0 sn = **42:02**, `yazgi-tts-1` / `yazgi:male-01`, 53/53 mp3 + kelime zamanlamalı manifest |
| Fotoğraflar | **✓** | 19 Wikimedia Commons WebP (PD/CC0/CC BY/CC BY-SA), tümü ≤180 KB |

## 2. Doğruluk Rötüşü (içerik & sayı)

- `scripts/verify-numbers.mjs` 147 kontrolle şu başlıkları bağımsız olarak doğrular: Nyquist/aliasing örnekleri (1,2 kHz @ 1 kHz → 200 Hz; 4,2 kHz @ 8 kHz → 3,8 kHz), SQNR/ENOB, DFT/FFT maliyeti (N=1024: 1.048.576 vs 5.120 kelebek, 204,8×), FFT≡DFT (N=16, 1e-9), Parseval, pencere kazançları ve yan loblar (Hann −31,5 / Hamming −42,8 / Blackman −58,1 dB), FIR N=33 Hamming katsayı/simetri/gecikme (2 ms @ 8 kHz) ve frekans yanıtı, Butterworth biquad katsayıları (1 kHz @ 8 kHz: b=[0,097631; 0,195262; 0,097631], a=[1; −0,942809; 0,333333]), ön-bükülmesiz kesim kayması (≈2,21 kHz), çoklu hız oranları (160/147, 7,056 MHz, polifaz M²=9× kazanç), Wiener çözümü (w*=[1,2; −0,4], J_min=1,88), LMS/NLMS örnek adımları, periodogram varyansının N’den bağımsızlığı, Welch K/Δf, AR(2) katsayıları ve 764 Hz tepe, dB ortalaması sapması (−2,507 dB), karma karıştırma özdeşliği, eşleşen filtre enerjisi (E_s=2,73), Q1.15 örnekleri (LSB 3,05×10⁻⁵; 0,5×0,2→3277), blok gecikmesi (1,333 ms; toplam 1,983 ms).
- İçerik verisi: 13 bölüm, 53 sahne, 26 quiz (her biri 4 seçenek + açıklama), 13 derinleşme dosyası (~71 bin karakter; her bölümde ≥3 çözümlü örnek, sık hata + saha notu), 164 sözlük terimi, 16 duraklı tarihçe, 19 fotoğraf ve lisans kontrolü, 7 bölümde sahne içi gerçek fotoğraf.
- Anlatım: 53 sahne, toplam 5.356 kelime (ortalama ~101 kelime/sahne); hedef 40–55 dk aralığı manifest ile doğrulandı.

### Doğruluk rötüşünde düzeltilen bulgular
| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| D1 | `verify` ilk çalıştırmada 6 yanlış beklenen değer (konvolüsyon y[3], Butterworth 2×Ωc zayıflaması, eşleşen filtre E_s, karma çarpma özdeşliği, 60 Hz kayıt süresi) | Beklenen değerler ve özdeşlik testi düzeltildi (E_s=2,73; 0,5+0,5e^{−j2ω₀n}) | `verify` yeşil |
| D2 | ch04-s2 anlatımında 1024 örnek için “yarım milyon çarpım” deniyordu (gerçek N²=1.048.576) | “yaklaşık bir milyon karmaşık çarpım” olarak düzeltildi, narasyon yeniden çıkarıldı | Metin + verify |
| D3 | ch01-s4 anlatımında küçük yazım hatası (“geri beselme”) | “geri besleme” | gözle + build |
| D4 | Derinleşme ch06 ön-bükülme örneğinde belirsiz ifade | 3 kHz hedefin ön-bükülmesiz 2,21 kHz’e kaydığı net hesapla yeniden yazıldı | Sayısal doğrulama |
| D5 | Formül föyü “Butlerworth” yazımı ve taşan `H(e^{jω})` satırı | Düzeltildi, formül iki satıra bölündü | QA ekran görüntüsü |
| D6 | lsb/sözlük yazım düzeltmeleri (uyum kalitesi, nedensel sistem) | Düzeltildi | build + verify |

## 3. Görsel Rötüş Turu 1 (tüm sahneler %62 + kapak + UI + 6 lab)

Yöntem: `npm run qa:shots -- --all --ui --labs --mobile` ile tüm kareler alındı; 53 sahne 6’lı kontak sayfalara (3×2, 520×293) dizilip tek tek, riskli sahneler tam boyutta incelendi. 6 lab, kapak, UI sekmeleri, mobil (390×844) ve tablet (768×1024) görüntüleri kontrol edildi.

| # | Konum | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|---|
| R1-1 | ch00-s1 spektrum mini paneli | Sağ alt açıklama satırı frekans ekseni etiketleriyle (100–250 Hz) çakışıyordu | Çakışan açıklama satırı kaldırıldı; panel başlığı ve eksen yeterli | `ch00-s1.png` yeniden çekildi |
| R1-2 | ch08-s2 interpolasyon | Sıfır ekleme hem örnek hem filtre kazancına L çarptığı için çıkış L² kazanıyor, zaman dalgası panelden taşıp kırpılıyordu; alt spektrum ekseni panelin dışına taşıyor, açıklama çizgiyle çakışıyordu | Sıfır ekleme ölçeksiz (x[n] yerine), filtre kazancı L; spektrum paneli iki kompakt alt panoya yeniden yerleştirildi, eksenler içeri alındı | `ch08-s2.png` temiz; dalga ±0,9 içinde |
| R1-3 | ch03-s3 kararsız impuls yanıtı | 1,12ⁿ 40 örnekte ±1,15’e kırpılıp katı bloğa dönüşüyordu | Her panel kendi tepe değerine normalize edildi; etiketlendi | `ch03-s3.png` sönüm/sınır/büyüme net |
| R1-4 | ch06-s2 Butterworth kutupları | Kutup etiketleri alt formül satırıyla üst üste biniyordu | Çember yukarı alındı (R=92, cy=178), etiketler dairenin dışına sola/sağa taşındı | `ch06-s2.png` okunur |
| R1-5 | Lab 02 spektrum | (a) Kutu dışı ton analizi yerel minimum aradığı için Hann/Hamming’de ana lob 360–511 kutu, yan lob −180 dB çıkıyordu; (b) eğri baş aşağı çiziliyordu; (c) zaman kaydı basamaklı ve kenar penceresinde düz görünüyordu; (d) tablette açıklama satırları çakışıyordu | (a) Pencere DTFT’si 16× aşırı örneklenmiş ham FFT ile ölçüldü (rect 2/−13,3; Hann 4/−31,5; Hamming 4/−42,8; Blackman 6/−58,1); sızıntı ±ana lob/2 dışı enerji; (b) çizim taban-tepe düzeltildi; (c) kayıt ortasından 48 örnek doğrusal enterpolasyon; (d) kısa efsane | `lab-spectrum.png`: 4 kutu, −31,5 dB, %0,00; `verify` ve smoke |
| R1-6 | Lab 06 IQ | Desimasyon sonrası dizi 256’dan kısa olduğu için spektrum NaN/boş kalıyordu; eksen etiketleri çıkış örnekleme hızını (fs/M) yansıtmıyordu | `twoSidedSpec` sıfır dolgu yapar; her panel kendi fs’iyle etiketlenir (8k/8k/4k) | `lab-iq.png`: 3. panelde +250 Hz tepesi, eksen ±2k |
| R1-7 | ch04-s5 ton etiketleri | `1` ve `2.5` Hz olarak geçilmiş; iki etiket sol üstte üst üste binmişti | 1000/2500 Hz ve sağ/sol hizalama | `ch04-s5.png` |
| R1-8 | ch04-s5 spektrum | (yukarıdaki düzeltmeyle) tepe işaretleri net | — | yeniden çekildi |
| R1-9 | Formül Föyü z-dönüşümü kartı | Uzun formül satırı sağdan kırpılıyordu | `H(e^{jω})` ayrı satıra alındı | `ui-ency-formulas.png` |
| R1-10 | Mobil ansiklopedi testi | Ölçüm çekmece geçiş animasyonu (0,42 sn) sırasında yapıldığı için 2–3 px geçici taşma okunuyordu | Test beklemesi 0,65 sn’ye çıkarıldı; nihai konumda taşma yok | smoke mobil/tablet yeşil |
| R1-11 | lab-spectrum `rect` sızıntı testi | Test, rect tıklamasından sonra blackman seçiliyken `ro-leak` okuyordu | Okuma sırası düzeltildi | smoke yeşil (rect %10,35 > Hann %0,03) |

### Tur 1 sonrası cihaz & erişilebilirlik kontrolleri
- **390×844 (mobil dikey):** yatay taşma 0 px; kapak başlığı/CTA görünür; sahne 16:9 ölçeklenir; altyazı sahnenin altında ve konsolla çakışmıyor; ansiklopedi çekmecesi ekrana sığıyor; lab tek sütun, yatay taşma yok.
- **768×1024 (tablet dikey):** aynı kontroller geçti; lab canvas + kontroller tek/iki sütun uyumlu.
- **844×390 (mobil yatay):** altyazı sahne altında, viewport içinde; taşma yok.
- Klavye: Boşluk (odaklı düğmede düğme, odak yoksa oynat/duraklat), Shift+→/←, N, S, C, M, B, D, L, F, Esc test edildi. `prefers-reduced-motion` kapsamında parçacık/akis efektleri azaltılır; sahne çizimleri deterministik kalır.
- Odak görünürlüğü (`:focus-visible`), `aria-label`, `aria-live` altyazı/sr-status mevcut.

## 4. Görsel Rötüş Turu 2 (final kareler, ses manifesti sonrası)

Ses manifesti tamamlandıktan sonra `npm run build` + `npm test` + `npm run qa:shots -- --cover --ui --labs --all --mobile` yeniden koşuldu; 53 sahne, kapak, UI sekmeleri, 6 lab, mobil/tablet kareleri ve kontak sayfalar ikinci kez incelendi.

| # | Konum | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|---|
| R2-1 | Lab 03 FIR frekans yanıtı | Eğri dikeyde ters çiziliyordu (bastırma bölgesi üstte, geçiş bandı altta); “800 Hz” ve “fc” etiketleri üstte çakışıyordu; alt panelde kazanç/bastırma satırı gecikme satırıyla üst üste biniyordu | `D.plot` taban-tepe eşlemesi düzeltildi; etiketler dikeyde kademelendi; iki bilgi satırı ayrı satırlara alındı | `lab-fir.png` yeniden çekildi, smoke yeşil |
| R2-2 | Lab 04 Biquad frekans yanıtı | Rezonans tepesi aşağı doğru çiziliyordu | Aynı `D.plot` yön düzeltmesi | `lab-biquad.png`: tepe 20,1 dB yukarıda |
| R2-3 | Lab 05 LMS | Öğrenme eğrisi ve ağırlık yakınsaması ters çiziliyordu (MSE başlangıçta altta, w başlangıçta üstte görünüyordu) | Her iki eğri ve canlı imleç `py = taban − yükseklik·değer` olarak düzeltildi | `lab-lms.png`: MSE tepeden düşüyor, w 0’dan 1,5’e yükseliyor |
| R2-4 | Lab 02 Spektrum | Kaydırıcı adımı 25 Hz olduğu için varsayılan 1237 Hz → 1225 Hz’e yuvarlanıyor, kutu dışı ton ofseti 0,2 kutuya düşüp dikdörtgen sızıntısı %4,6’da kalıyordu | Adım 5 Hz, varsayılan 1215 Hz (0,52 kutu ofset) yapıldı; rect sızıntısı %14,2 | `lab-spectrum.png`, smoke `rect > 10 % > Hann` |
| R2-5 | Lab 02 Spektrum tablet | Zaman paneli açıklama satırı 390–768 px genişlikte taşıyordu | Efsane kısaltıldı, kayıt ortası zoom etiketi sağa çekildi | `mobile-tablet-lab.png` |
| R2-6 | ch04-s5 spektrum | Ton açıklamaları (1 kHz ve 2,5 kHz) üstte üst üste biniyordu | İkinci etiket ikinci satıra alındı | `ch04-s5.png`: iki ton da net |
| R2-7 | ch09-s4 gürültü giderme | 12 katsayı + yüksek μ ile çıkış SNR kazancı yalnız +12 dB ve dalga formu 720 örnekte sıkışık görünüyordu | 6 katsayı, NLMS μ=0,08, 1000 örnek; son 240 örnek zoom; SNR giriş −8,9 dB → çıkış +15,2 dB (**+24,1 dB kazanç**) | `ch09-s4.png`; smoke/verify bağımsız değil, sahne gerçek simülasyon |
| R2-8 | ch12-s1 Q1.15 bit alanı | “bit 15 (işaret)” ve “bit 14 … bit 0” etiketleri sol üstte çakışıyordu | İşaret etiketi sola, kesir etiketi sağa hizalandı | `ch12-s1.png` |
| R2-9 | ch05 derinleşme | Pencere formülü kart kenarından kırpılıyordu | İki ayrı `$$` satırına bölündü | `ui-ency-deep.png` |
| R2-10 | Lab 02 test sırası | `ro-leak` yanlışlıkla blackman seçiliyken okunuyordu | Test, rect seçimi hemen ardından okuma yapacak şekilde düzeltildi | smoke yeşil |

### Tur 2 sonrası doğrulama
- **Dinamizm:** `check-motion.mjs` 53/53 sahnede p=0.25 ve p=0.72 karelerinin farklı olduğunu doğruladı; ayrıca her sahnede canlı sayaç/tarama/dalga/parçacık hareketi görsel olarak kontrol edildi.
- **Ses & altyazı:** manifest 53/53 sahne, 2522,0 sn; `ui-cinema.png` ve mobil karelerde kelime bazlı karaoke vurgusu sahne metniyle hizalı. Düşük hizalama kapsamlı 2 sahnede (`ch01-s5`, `ch02-s3`) sembolik matematik ifadeleri nedeniyle `alignTokens` komşu kelimeler arasında doğrusal interpolasyon yapar; altyazı bütünlüğü korunur.
- **Cihaz:** 390×844, 844×390, 768×1024 viewport’larda yatay taşma yok; altyazı sahne altında ve konsolun üstünde; ansiklopedi çekmecesi ve lab içerikleri ekrana sığıyor.
- **Kapak:** final `docs/qa/cover.png` (1600×900) → `hub/cover.webp` 1200×675, 51 KB (≤120 KB); başlık, istatistikler (13 bölüm · 53 sahne · ≈42 dk · 6 lab) ve CTA net.
- **Konsol:** QA ve smoke çalıştırmalarında 0 konsol/page hatası.
- **Kapanış:** QA, test ve build sonrası açık preview/browser süreci bırakılmadı.

## 5. Kalan riskler / notlar
- Vite derlemesinde tek uyarı chunk boyutudur (>500 kB); işlevsel hata değildir, build çıkışı başarılıdır.
- Tarihçe 1965 durağında FFT’nin tarihsel belgesi yerine FFT’nin uygulama mirasını simgeleyen spektrum analizörü fotoğrafı kullanılmıştır; fotoğrafın modern bir cihaz olduğu alt yazıda ve KAYNAKCA’da açıkça belirtilmiştir.
- Nyquist portresi Commons’ta özgür lisansla bulunmadığından 1928 durağında ve ch01-s1’de Nyquist anıt taşı fotoğrafı kullanılmıştır (lisans CC BY-SA 4.0, atıf yapılmıştır).
- Bu dersin metinleri, görselleri ve labları eğitim amaçlıdır; kritik sistemlerde kullanımdan önce ilgili standart ve kaynaklarla doğrulanmalıdır.
