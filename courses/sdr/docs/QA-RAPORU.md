# QA Raporu — Sıfırdan SDR'a — Antenden Demodülasyona

> Bu rapor iki rötüş turunu (doğruluk + görsel), cihaz kontrollerini ve nihai test sonuçlarını belgeler. Ekran görüntüleri `docs/qa/` altındadır; kapak `cover.png`, arayüz `ui-*.png`, lablar `lab-*.png`, cihazlar `mobile-*.png` / `tablet-*.png`, kontak sayfaları `sheet-01…07-*.jpg` ve fotoğraf sayfası `contact-photos.jpg`.

## 1. Nihai test özeti

| Kapı | Komut | Sonuç |
|---|---|---|
| Sayısal + veri + lisans + manifest doğrulaması | `npm run verify` | **185/185 kontrol geçti** — min. altyazı eşleşmesi %65, ort. %89,7, en büyük interpole boşluk 2,74 sn |
| Playwright uçtan uca smoke | `npm test` | **151/151 geçti, 0 başarısız** — sıfır konsol/sayfa hatası; mobil (390×844), mobil yatay (844×390), tablet (768×1024) taşma ve altyazı testleri dahil |
| Üretim derlemesi | `npm run build` | **Temiz** (`✓ built`, `dist/` içinde 57 mp3 + `audio/manifest.json` + tüm görseller) |
| Alt yol hub derlemesi | `node scripts/build-site.mjs --only=sdr --skip-install` (worktree kökü) | **Temiz (EXIT=0)** — 1 ders + hub → `_site/` (35,7 MB, 3 sn); kapak `_site/assets/covers/sdr.webp` (60.486 B), hub kaydı `courses.generated.js` içinde |
| Ses | `public/audio/` (`yazgi-tts-1` / `male-01`) | **57/57 mp3**, manifest 57 sahne, **2679,3 sn = 44:39**, kelime bazlı zamanlama dizileri dolu |
| `hub/cover.webp` | `scripts/make-cover.py` | **1200×675, 59,1 KB** (≤ 120 KB), kapak özeti "≈ 45 dk" |

### Doğrulama kapsamı (`verify-numbers.mjs`, 185 kontrol)

- **DSP formülleri**: IQ karıştırma/ayna, Nyquist ve bant geçiren örnekleme (70 MHz IF, n=6 → 23,37–27,96 MHz), aliasing, DDC ÷2·÷5 (2,4 MS/s → 48 kS/s), CIC kazancı (−1,13 dB), FIR pencere, FFT kelebek sayısı (N=1024 → 5120), sürekli spektrum bütçesi (≈0,48 GFLOP/s), RBW (N=128/256/1024), pencere ENBW (dikdörtgen 1,00; Hann 1,50; Hamming 1,3628; Blackman-Harris 2,0044), çit etkisi kaybı (dikdörtgen −3,92 dB; Hann −1,42 dB), ısıl gürültü tabanı (−174 + 10log₁₀B + NF), enerji tespiti Pfa = exp(−T/μ).
- **Analog demodülasyon**: AM verimliliği (m=1 → %33,3), zarf kırpılması, Carson kuralı (180 kHz ve 84 kHz), β = 5, FM diskriminatör örnek açısı (0,7854 rad), SSB, de-emphasis 50/75 µs.
- **Sayısal haberleşme**: k = log₂M ve sembol hızı (64-QAM 5 MBaud → 30 Mbit/s), d_min (16/64/256-QAM), BPSK BER = Q(√(2Eb/N₀)) ve Q değerleri, kare QAM SER, OFDM Δf/CP (LTE 15 kHz), Costas döngüsü, RC darbe göz açıklığı, 10/25 ppm CFO, TDOA (1 ns ≈ 0,30 m), interferometri (λ/2, 30° → 90°).
- **Kodlama/çerçeve**: Hamming(7,4) üretici/sendrom ve düzeltme, kod oranı; Mode S CRC-24 (0x1FFF409) ile örnek DF17 çerçevelerinin kalanı (0x576098, 112 bit → 0); PPM çözümü; ADS-B hız/irtifa alanları; APT satır yapısı (2080 px = 39+47+909+45+39+47+909+45), Sync A 1040 Hz × 7 çevrim, Sync B 832 pps × 7 darbe, 4160 px/sn; sentetik `sdr-capture.iq` dosyasından 4 geçerli + 1 bozuk çerçeve ve 2 APT satırının gerçek demodülasyonla çözülmesi.
- **Altyazı zamanlaması**: runtime `captions.js` `alignTokensDetailed` ile 57 sahnenin tamamı — eşleşme oranı min %64,9 / ort %89,7; zaman çizelgesi monoton ve sahne içinde (ilk kelime ≤ 0,05 sn, kuyruk ≤ 0,63 sn); en büyük interpole boşluk 2,74 sn (≤ 3,0 sn).
- **Veri ve lisans**: 13 bölüm/57 sahne, anlatım kelime sayıları (5.739), KaTeX derinleşme 74.952 karakter (bölüm min. 4.451), 26 quiz + cevap indeksleri, 152 sözlük terimi, 15 tarihçe durağı (12 fotoğraflı), 17 fotoğraf + lisans türü (PD/CC0/CC BY/CC BY-SA) + `_downloads.json` alanları, `course.json` alanları/sayıları, kapak 1200×675 ≤ 120 KB, ses manifesti 57 sahne ve toplam süre 44–47 dk, `course.json audioSec` manifest ile ±3 sn (2.679 sn).

## 2. Rötüş turu 1 — doğruluk ve ilk görsel tarama

### 2.1 Doğruluk bulguları

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| D1 | Bazı spektrum sahnelerinde/lablarda FFT boyutu 2'nin kuvveti değildi (radix-2 FFT varsayımı) | Tüm çağrılar 64/128/256/1024/2048'e sabitlendi; `dsp.js` FFT yalnızca 2'nin kuvveti kabul eder | `verify`: FFT/çit etkisi/RBW kontrolleri; sahnelerde konsol hatası yok |
| D2 | Bölüm 04 sahne 3'te gürültü tabanı −95,6 dBm gösteriyordu (RBW üst sınırı 2000 kHz'e taşıp formülle uyumsuzdu) | BW aralığı 1–200 kHz'e çekildi (`10^0…10^2,3`), ölçek ve etiket formülü düzeltildi | 102 kHz için −174 + 50,09 + 7 = **−116,9 dBm** ekranda; `verify`: −174 + 10log₁₀(18,75 kHz) + 7 = −124,27 dBm vb. |
| D3 | 2025 sonrası APT anlatımı güncel değildi (NOAA-15 hizmet dışı) | NOAA-15'in 19 Ağustos 2025'te emekliye ayrıldığı; 2026'da aktif APT yayını olmadığı, Lab 05'in arşiv/sentetik kayıt kullandığı metin ve görsellere işlendi | `verify` metin korumaları; `KAYNAKCA.md` NOAA OSPO atfı |
| D4 | Bazı yardımcı çizim fonksiyonları (`roundRect`, `panel`, `tag`, `line`) sahnelerde/lablarda destructure edilmemişti → çalışma zamanı hatası | İlgili modüllerin destructure listeleri tamamlandı (ch06, ch10, ch11, labs/adsb, labs/ddc, labs/spectrum) | `qa:shots` tüm sahnelerde "Konsol hatası yok"; `npm test` sıfır konsol hatası |
| D5 | Lab 5 sentetik kaydında APT Sync A/B ve CRC örnekleri doğrulanmamıştı | `make-capture.mjs` 4 geçerli + 1 bozuk DF17 ve 2 APT satırı üretecek şekilde sabitlendi; çözücü lab içinde gerçek korelasyon + CRC-24 çalıştırır | `verify`: dosyadan çözülen çerçeveler, CRC sonuçları, APT satır senkronu |
| D6 | Fotoğraf lisansları ve tarihsel eşleştirmeler kontrol edilmemişti | 17 fotoğraf Commons API'den lisans meta verisiyle indirildi (PD/CC0/CC BY/CC BY-SA); tarihçe ve sahne atıfları eklendi | `verify`: 17 kayıt + lisans beyaz listesi; `KAYNAKCA.md` tablosu |

### 2.2 İlk görsel tarama bulguları (57 sahne %62 + kapak + UI + 6 lab)

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| G1 | Bölüm 08 sahne 2'de interleaver matrisi panelden taşıyordu | Hücre boyutu/aralığı panel içine sığacak şekilde küçültüldü | `ch08-s2.png` — taşma yok |
| G2 | Bölüm 02 sahne 5'te altyazı/alt etiket çakışması | Alt açıklama satırı yukarı alındı, etiketler kısaltıldı | `ch02-s5.png` |
| G3 | Fotoğraf panellerinde uzun `caption` ile `credit` üst üste biniyordu (00, 01, 09, 10, 11, 12) | `draw.js` `photoPanel` başlık genişliğini kredi genişliğine göre sınırlar; başlıklar kısaltıldı ('RTL-SDR alıcı', 'LimeSDR', 'HackRF One', 'GNU Radio Companion', 'Ettus USRP1', 'NEC 440A analizör', 'NOAA-19 uydusu', 'Yagi anten', 'Aalto-1 yer istasyonu') | `sheet-01`, `sheet-05`, `sheet-06` |
| G4 | Bölüm 11'de yalnızca 5 bölümde fotoğraf vardı; standart ≥ 6 istiyor | Bölüm 11 sahne 3'e Yagi anten fotoğrafı eklendi (6 bölüm: 00, 01, 09, 10, 11, 12) | `verify`: sahnelerde fotoğraf kullanan bölüm sayısı = 6 |
| G5 | Bölüm 10 sahne 3'te APT görüntü paneli alt notla çakışıyor, eşik çizgisi yoktu | Görüntü yüksekliği 150→118 px, panel içi boşluklar düzenlendi; normalize korelasyon eşiği (0,5) ve "eşik 0,5" çizgisi eklendi | `ch10-s3.png` |
| G6 | Bölüm 12 sahne 4'te yörünge sahnesi boştu / uydu etiketleri kırpılıyordu | Dünya ufku panel içine kırpıldı; 4 LEO uydusu, yörünge yayları, yer istasyonu bağlantı eğrileri ve etiketler eklendi; açıklama etiketi sağ üste alındı | `ch12-s4.png` — tüm LEO-1…4 etiketleri görünür |
| G7 | Bölüm 09 ve 12'de yazım hataları (Türkçe karakter/terim) | Metinler düzeltildi | `verify`: metin korumaları, `npm test` |
| G8 | Bölüm 04 sahne 3 ve 4'te etiket/formül konumları karışık, waterfall ölçeği aşırı parlak | Etiketler hizalandı; waterfall iki kez kalibre edildi (son hâli tur 2'de) | `ch04-s3.png`, `ch04-s4.png` |

## 3. Rötüş turu 2 — görsel doğrulama, cihaz ve dinamizm

Tur 2'de `npm run qa:shots -- --all --ui --labs --devices` yeniden çalıştırıldı; 57 sahnenin tamamı, kapak, 8 arayüz görüntüsü, 6 lab ve mobil/tablet görüntüleri kontak sayfaları (`sheet-01…07-*.jpg`, `contact-photos.jpg`) ve tek tek kareler üzerinden incelendi. Komut "Konsol hatası yok" ile bitti.

| # | Bulgu | Düzeltme | Doğrulama |
|---|---|---|---|
| R1 | **Bölüm 00 sahne 2**: Sağdaki "Yazılım" kutusu ile "Aktif görev" kartı üst üste biniyor; blok etiketleri (`NCO + karıştırıcı`) sağ etiketle (`NCO`) çakışıyordu | Sağ panel yeniden düzenlendi: ön uç blokları (ANTEN → BPF+LNA → ADC) üst sıraya; altında tam genişlik "Yazılım — değiştirilebilir bloklar" kutusu; 4 modül çipi sol sütun, "Aktif görev" kartı sağ sütun | `ch00-s2.png` — tüm satırlar okunur, çakışma yok |
| R2 | **Bölüm 00 sahne 3**: Zaman çizelgesinin ilk/son etiketleri kenara taşıyor, komşu etiketlerle sıkışıyordu | İlk etiket sola, son etiket sağa hizalandı; orta etiketler `stopGap−8` genişlikle sınırlandı; son durak metni 'Açık yer istasyonları' | `ch00-s3.png` — 9 durak etiketi de tam görünür |
| R3 | **Bölüm 10 sahne 1**: Sağ alt açıklama sütunu tek satırlık mono metinlerle ~4 px'e küçülüp okunamaz hâle geliyordu | Sütun `D.paragraph` ile 10,8 px satır kaydırmalı iki paragrafa çevrildi, ayırıcı çizgi eklendi; de-emphasis (50/75 µs) vurgusu korundu | `ch10-s1.png` — iki paragraf okunur |
| R4 | **Bölüm 04 sahne 4**: Waterfall başlık/alt başlığı görüntünün altında kalıyordu; renk ölçeği gürültü tabanını parlak cyan yapıyordu; "yeni/eski" etiketi çerçeve dışına taşıyordu; spektrum ile waterfall genişlikleri farklıydı | Waterfall `wy = W.y + 62`, `ww = W.w − 112`, `wh = 268`; spektrum `pw = P.w − 112` (hizalı); renk aralığı −46…−10 dB (taban koyu lacivert, taşıyıcılar beyaz/turuncu); eşik çizgisi yeni ölçekle hesaplandı; etiketler çerçeve içinde | `ch04-s4.png` — başlık, eksenler, eşik ve işaretler net |
| R5 | **Lab 06 (Spektrum)**: Waterfall aynı nedenle fazla parlaktı; sol altta anlamsız "t − 3,3 sn" etiketi ve taşan alt not vardı | Waterfall −46…−10 dB; gereksiz zaman etiketi kaldırıldı; alt not kısaltılıp `maxWidth` verildi | `lab-spectrum.png` |
| R6 | **Kapak (mobil 390×844 & tablet 768×1024)**: Kapak başlığı ve meta satırı, arka plandaki parlak FFT/waterfall görseliyle düşük kontrast oluşturuyordu; `cover-inner` dar ekranda taşma riski taşıyordu | `styles.css`'e ≤1024 px (görsel opaklığı 0,34) ve ≤760 px (0,20; tipografi/boşluk/buton ölçekleri) medya kuralları eklendi | `mobile-cover.png`, `tablet-cover.png` — başlık, istatistikler ve CTA net |
| R7 | **Bölüm 01 sahne 1** "ALTIN KURAL" paneli küçük görünüyordu; yakın kırpma incelemesinde metin ve `NF_toplam = F1 + (F2−1)/G1 + …` formülü tam ve okunur | Değişiklik gerekmedi | 3× büyütülmüş kırpma incelemesi |
| R8 | **Bölüm 05 sahne 2** üst sol formül/etiket çakışması şüphesi | 2,5× kırpma incelemesinde çakışma yok; `Δf = 26 kHz · f_m = 15 kHz` ve sabit zarf notu net | 2,5× kırpma incelemesi |
| R9 | **Bölüm 10 sahne 2** etiketleri, **Bölüm 10 sahne 4** AIS etiketi, **Bölüm 11 sahne 1** CFAR metni, **Bölüm 12 sahne 3** kapanış listesi (önceki turda düzeltilenler) | — | `sheet-05`, `sheet-06` — taşma/kırpılma yok |
| R10 | **Altyazı kelime hizalaması**: `ch06-s1` gibi teknik kısaltma/sayı yoğun sahnelerde eski açgözlü (horizon 12) eşleştirme düşük kalıyordu (min %6 basit subsequence; captions motoru %62); bazı sahnelerde Whisper sayıları `"2" ".080"` gibi parçalıyor | `captions.js` `alignTokens` ağırlıklı LCS/DP hizalamaya geçirildi; 2–4 ardışık Whisper token'ının birleşimiyle eşleşme (`"2080"↔"2"+"080"`, `"161,975"↔"161"+"975"`, `"ADS-B"↔"ads"+"b"`) eklendi; `verify` ölçütü gerçek `alignTokensDetailed` motoruyla (min %, ortalama %, monotonluk, interpole boşluk) ölçecek şekilde güncellendi | `verify`: min **%64,9**, ort **%89,7**, en büyük interpole boşluk **2,74 sn**, tüm zaman çizelgeleri geçerli; `npm test` 151/151 (karaoke altyazı testleri dahil) |
| R11 | **Ses manifesti ve kapak tutarlılığı**: manifest yokken kapakta "≈ 49 dk" tahmini görünüyordu; `course.json` `audioSec` tahmini 2925 sn idi | 57/57 mp3 üretildi (2.679,3 sn = 44:39); `make-course-json.mjs` ve `export-sunum.mjs` yeniden çalıştırıldı; kapak yeniden çekilip `hub/cover.webp` üretildi (1200×675, 59,1 KB) | `verify`: manifest 57 sahne, toplam süre 44–47 dk, `course.json audioSec=2679` ±3 sn; `cover.png` üzerinde "≈ 45 dk" |

### 3.1 Cihaz kontrolleri (Playwright, `npm test` + `qa:shots --devices`)

| Cihaz | Kontrol | Sonuç |
|---|---|---|
| Mobil dikey 390×844 | Kapak yatay taşma; sinema görünümü; altyazı–kontrol çubuğu; bölümler çekmecesi; lab yatay taşma | **6/6 ✓** (`mobile-cover.png`, `mobile-cinema.png`, `mobile-lab.png`) |
| Mobil yatay 844×390 | Kapak; altyazı sahne üstüne binmiyor; sinema; kontrol çubuğu; çekmece; lab | **6/6 ✓** (smoke testleri) |
| Tablet dikey 768×1024 | Kapak; altyazı; sinema; kontrol çubuğu; çekmece; lab | **6/6 ✓** (`tablet-cover.png`, `tablet-cinema.png`, `tablet-lab.png`) |

### 3.2 Dinamizm kontrolü

Her sahne en az iki farklı zaman noktasında (lablarda etkileşimler sonrası) çalışma zamanı hatası olmadan doğrulandı: `qa:shots --all` 57 sahneyi %62 karesinde çekti ve konsol hatası raporlamadı; sahnelerde gerçek FFT spektrum/waterfall kareleri (04, 10, 11, kapak, lab 02/06), IQ fazörleri (02, lab 01), NCO/filtre çıkışları (03, lab 02/03), göz diyagramı ve Costas eğrisi (07, lab 04), ADS-B/APT bit akışları (08, 10, lab 05), yörünge uyduları (12) hareketli öğelerdir. `npm test` oynat/duraklat, sahne ileri/geri, zaman çizelgesi tıklama, hız, CC, ses ve kısayolları kapsar.

## 4. Cihaz ve erişilebilirlik notları

- `index.html` viewport meta içerir; kapak, sinema, çekmeceler ve lablar `≤ 760 px` genişlikte tek sütuna iner.
- Altyazılar `#captions` katmanında güvenli alan içinde tutulur; mobilde kontrol çubuğunun üzerinde kalır (smoke testleri).
- Klavye kısayolları: `Space` oynat/duraklat, `←/→` sahne, `Shift+→` 5 sn, `B` kenar çubuğu, `D` ansiklopedi, `L` lablar, `M` sessiz, `Esc` kapat.

## 5. Kalan riskler / bilinen sınırlar

- Ses üretimi global `tts-lock.mjs` kilidi altında bölüm bölüm yapıldı (kilit FIFO değil; bölüm bekleyicileri + mevcutları atlayan tamamlayıcı bekleyiciler; manifest birleşmeli güncellendi). 57/57 sahne tek seferde tamamlandı.
- NOAA APT için aktif uydu kalmadığından Lab 05 sentetik kayıt kullanır; APT görüntüleri gerçek yayın değildir ve bu labda açıkça belirtilir.
- `sdr-capture.iq` sentetik örnek içerir; gerçek dinleme için kullanıcı kendi yasal kaydını üretmelidir (yasal uyarı her ilgili sahnede/labda yer alır).
- Tarayıcı sekmesi arka plandayken `requestAnimationFrame` kısıtlanabilir; ses akışı buna bağlı değildir.
