# KAYNAKÇA — Sıfırdan Kontrole

> Bu dersin anlatıları, derinleşme notları, laboratuvarları ve tarihçesi; klasik kontrol teorisi ders kitaplarına, birincil makalelere ve Wikimedia Commons arşiv fotoğraflarına dayanır. Sayısal iddialar `scripts/verify-numbers.mjs` (184 kontrol) ve laboratuvarların tarayıcı içi hesaplamalarıyla doğrulanmıştır.

## 1. Araştırma Paketleri

| Dosya | Kapsam | Bölümler |
|-------|--------|----------|
| [`docs/arastirma/01-modelleme-zaman-cevabi-kararlilik.md`](arastirma/01-modelleme-zaman-cevabi-kararlilik.md) | Fiziksel modelleme, Laplace/transfer fonksiyonu, zaman cevabı, Routh-Hurwitz, kök yer eğrisi | 00–04 |
| [`docs/arastirma/02-frekans-pid-ileri-pid.md`](arastirma/02-frekans-pid-ileri-pid.md) | Bode/Nyquist, kazanç-faz marjı, PID, pratik PID, Ziegler-Nichols/AMIGO, ileri PID yapıları | 05–07 |
| [`docs/arastirma/03-durum-uzayi-gozlemci-ayrik-sistemler-uygulamalar.md`](arastirma/03-durum-uzayi-gozlemci-ayrik-sistemler-uygulamalar.md) | Durum uzayı, kutup atama, LQR, gözlemci/Kalman, z-dönüşümü, dijital PID, doğrusal olmayan kontrol, gimbal/quadrotor/güdüm/otopilot | 08–12 |

## 2. Bölüm Bazlı Temel Kaynaklar

### Bölüm 00–02 — Kontrol Nedir?, Sistem Modelleme, Laplace ve Transfer Fonksiyonları
- K. J. Åström & R. M. Murray, *Feedback Systems: An Introduction for Scientists and Engineers* (2. baskı, Princeton Univ. Press, 2021; ücretsiz PDF: <https://fbswiki.org/>) — geri besleme fikri, dinamik modelleme, Laplace dönüşümü, transfer fonksiyonları.
- N. S. Nise, *Control Systems Engineering* (7. baskı, Wiley, 2015) — kütle-yay-damper, RC/RLC, DC motor modelleri, blok diyagramı indirgeme.
- G. F. Franklin, J. D. Powell & A. Emami-Naeini, *Feedback Control of Dynamic Systems* (8. baskı, Pearson, 2019) — lineerleştirme, kutuplar/sıfırlar.
- J. C. Maxwell, “On Governors”, *Proceedings of the Royal Society of London*, 16, 270–283, 1868 — karakteristik denklem kökleriyle kararlılık ölçütünün tarihsel temeli.
- MIT OpenCourseWare 6.302 *Feedback System Design* — <https://ocw.mit.edu/courses/6-302-feedback-systems-fall-2006/>

### Bölüm 03–05 — Zaman Cevabı ve Kararlılık, Kök Yer Eğrisi, Bode ve Nyquist
- E. J. Routh, *A Treatise on the Stability of a Given State of Motion* (1877); A. Hurwitz, “Über die Bedingungen, unter welchen eine Gleichung nur Wurzeln mit negativen reellen Theilen besitzt” (1895) — Routh-Hurwitz ölçütü.
- W. R. Evans, “Graphical Analysis of Control Systems”, *Transactions of the AIEE*, 67, 547–551, 1948 — kök yer eğrisi.
- H. Nyquist, “Regeneration Theory”, *Bell System Technical Journal*, 11(1), 126–147, 1932 — Nyquist kararlılık ölçütü.
- H. W. Bode, *Network Analysis and Feedback Amplifier Design* (Van Nostrand, 1945) — Bode büyüklük/faz eğrileri ve kazanç-faz marjı.
- Åström & Murray (2021), bölüm 9–11 — frekans yanıtı, Bode/Nyquist ilişkisi, kararlılık payları.
- Doğrulanan tasarım reçeteleri: ikinci mertebe basamak cevabı için \(M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}\) (yaklaşık \(M_p \approx 1/\sin(\mathrm{PM})-1\)), \(t_p = \pi/\omega_d\), \(t_s \approx 4/(\zeta\omega_n)\), \(\zeta \approx \mathrm{PM}/100\); hedef PM 45°–60°, GM ≥ 6 dB (Åström & Murray; Franklin ve ark.).

### Bölüm 06–07 — PID Denetleyici, İleri PID ve Kazanç Zamanlama
- J. G. Ziegler & N. B. Nichols, “Optimum Settings for Automatic Controllers”, *Transactions of the ASME*, 64, 759–768, 1942 — basamak yanıtı tabanlı Z-N kuralları.
- K. J. Åström & T. Hägglund, *Advanced PID Control* (ISA, 2006) — PID ayrıştırması, filtreli türev \(T_f=T_d/N\), anti-windup (geri hesaplama, koşullu entegrasyon), bumpless transfer, kazanç zamanlama.
- K. J. Åström & T. Hägglund, “Revisiting the Ziegler–Nichols step response method for PID control”, *Journal of Process Control*, 14(6), 635–650, 2004 — AMIGO kuralları.
- M. Morari & E. Zafiriou, *Robust Process Control* (Prentice Hall, 1989) — gecikmeli süreçlerde model tabanlı ayar.
- Doğrulanan FOPDT örneği (K=2,4 · T=0,42 sn · L=0,11 sn): Z-N PID → Kp 1,91 · Ti 0,22 sn (Ki 8,68) · Td 0,055 sn (Kd 0,105); AMIGO PID → Kp 0,799 · Ti 0,275 sn (Ki 2,91) · Td 0,051 sn (Kd 0,041).

### Bölüm 08–09 — Durum Uzayı, Geri Besleme, Gözlemciler ve Kestiriciler
- R. E. Kalman, “A New Approach to Linear Filtering and Prediction Problems”, *Journal of Basic Engineering*, 82(1), 35–45, 1960 — Kalman filtresi.
- R. E. Kalman, “Contributions to the Theory of Optimal Control” (1960); R. Bellman — dinamik programlama; LQR ve Riccati denklemi.
- D. G. Luenberger, “Observing the State of a Linear System”, *IEEE Transactions on Military Electronics*, 8(2), 74–80, 1964 — Luenberger gözlemcisi.
- J. Ackermann, “Der Entwurf linearer Regelungssysteme im Zustandsraum”, *Regelungstechnik*, 20, 297–300, 1972 — Ackermann kutup atama formülü.
- T. Kailath, *Linear Systems* (Prentice Hall, 1980) — kontrol edilebilirlik/gözlenebilirlik, ayrılma ilkesi.
- Åström & Murray (2021), bölüm 6–8, 12–13 — durum geri beslemesi, LQR, gözlemci, Kalman filtresi.

### Bölüm 10–12 — Ayrık Zaman, Doğrusal Olmayan Kontrol ve Gerçek Sistemler
- K. J. Åström & B. Wittenmark, *Computer-Controlled Systems: Theory and Design* (3. baskı, Prentice Hall, 1997) — z-dönüşümü, ZOH, tam ayrıklaştırma, Tustin (bilineer) dönüşümü, sayısal PID, örnekleme seçimi.
- J.-J. E. Slotine & W. Li, *Applied Nonlinear Control* (Prentice Hall, 1991) — doyum, tanımlayıcı fonksiyon, kayan kipli kontrol, sınır katmanı.
- A. Gelb & W. E. Vander Velde, *Multiple-Input Describing Functions and Nonlinear System Design* (McGraw-Hill, 1968) — histerezisli röle için \(N(A)\).
- R. Mahony, V. Kumar & P. Corke, “Multirotor Aerial Vehicles: Modeling, Estimation, and Control of Quadrotor”, *IEEE Robotics & Automation Magazine*, 19(3), 20–32, 2012 — quadrotor modeli ve kaskad kontrol.
- B. L. Stevens, F. L. Lewis & E. N. Johnson, *Aircraft Control and Simulation* (3. baskı, Wiley, 2015) — uçuş dinamiği, tutuş açısı kontrolü, kazanç zamanlama.
- P. Zarchan, *Fundamentals of Tactical and Strategic Missile Guidance* (AIAA, 2012) — oransal seyrüsefer (PN) güdümü, \(a_n = N V_c \dot{\lambda}\).
- N. Minorsky, “Directional Stability of Automatically Steered Bodies”, *Journal of the American Society of Naval Engineers*, 34(2), 280–309, 1922 — üç terimli (PID) dümen denetimi.

## 3. Fotoğraf Lisans ve Atıf Tablosu (Wikimedia Commons)

Tüm görseller Wikimedia Commons API’sinden indirilmiş, WebP’ye (≤ 1400 px, kalite 82–86) dönüştürülmüş ve `public/img/history/_downloads.json` içinde kaynak meta verileriyle saklanmıştır. Yalnızca Public Domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar kullanılmıştır.

| Dosya | Konu | Commons sayfası | Yazar | Lisans |
|-------|------|-----------------|--------|--------|
| `watt-governor.webp` | Watt santrifüj governoru (1788) — Boulton & Watt buhar makinesi, Science Museum, Londra | [Boulton and Watt centrifugal governor-MJ.jpg](https://commons.wikimedia.org/wiki/File:Boulton_and_Watt_centrifugal_governor-MJ.jpg) | Dr. Mirko Junge | CC BY 3.0 |
| `maxwell.webp` | James Clerk Maxwell (1831–1879) gravür portresi | [James Clerk Maxwell big.jpg](https://commons.wikimedia.org/wiki/File:James_Clerk_Maxwell_big.jpg) | digitized from an engraving by G. J. Stodart from a photograph by Fergus of Greenock | Public domain |
| `lyapunov.webp` | Aleksandr Lyapunov (1857–1918) portresi | [Aleksandr Lyapunov.jpg](https://commons.wikimedia.org/wiki/File:Aleksandr_Lyapunov.jpg) | Unknown author Unknown author | Public domain |
| `sperry-gyrocompass.webp` | Sperry uçuş jiroskop pusulası | [Flight-gyro-compass hg.jpg](https://commons.wikimedia.org/wiki/File:Flight-gyro-compass_hg.jpg) | Hannes Grobe | CC BY 3.0 |
| `sperry-gyroscope.webp` | Sperry yön jiroskobu (Phoenix Co.) | [Gyroscope hg.jpg](https://commons.wikimedia.org/wiki/File:Gyroscope_hg.jpg) | Hannes Grobe | CC BY-SA 2.5 |
| `harold-black.webp` | Harold Stephen Black (1898–1983), 1921 yıllığı | [Harold Stephen Black - Worcester Polytechnic Institute yearbook 1921.jpg](https://commons.wikimedia.org/wiki/File:Harold_Stephen_Black_-_Worcester_Polytechnic_Institute_yearbook_1921.jpg) | Unknown (yearbook staff or photographer) | Public domain |
| `bode.webp` | Hendrik Wade Bode (1905–1982) portresi | [Hendrik Wade Bode.png](https://commons.wikimedia.org/wiki/File:Hendrik_Wade_Bode.png) | Unknown author Unknown author | Public domain |
| `norbert-wiener.webp` | Norbert Wiener (1894–1964), 1963 | [Norbert Wiener.png](https://commons.wikimedia.org/wiki/File:Norbert_Wiener.png) | Garry Olsh | CC0 |
| `kalman.webp` | Rudolf E. Kalman (1930–2016) portresi | [Rudolf Kalman.jpg](https://commons.wikimedia.org/wiki/File:Rudolf_Kalman.jpg) | Greuel, Gert-Martin | CC BY-SA 2.0 de |
| `agc.webp` | Apollo Guidance Computer (AGC) ve LM-2 navigasyon sistemi | [Apollo Guidance Computer (AGC).jpg](https://commons.wikimedia.org/wiki/File:Apollo_Guidance_Computer_(AGC).jpg) | Steve Jurvetson | CC BY 2.0 |
| `apollo-dsky.webp` | Apollo DSKY (Display and Keyboard), Computer History Museum | [Apollo DSKY CHM.agr.jpg](https://commons.wikimedia.org/wiki/File:Apollo_DSKY_CHM.agr.jpg) | ArnoldReinhold | CC BY-SA 4.0 |
| `dc-motor.webp` | DC motor rotoru ve statoru (Tokyo Metro 100 serisi, Demiryolu Müzesi) | [DC motor.JPG](https://commons.wikimedia.org/wiki/File:DC_motor.JPG) | toshinori baba | Public domain |
| `inverted-pendulum.webp` | Denge arabası + ters sarkaç düzeneği (şarap kadehi ile) | [Balancer with wine 3.JPG](https://commons.wikimedia.org/wiki/File:Balancer_with_wine_3.JPG) | ClarkH | CC BY-SA 3.0 |
| `dji-phantom.webp` | DJI Phantom 3 Advanced quadrotor | [2015 Dron DJI Phantom 3 Advanced.JPG](https://commons.wikimedia.org/wiki/File:2015_Dron_DJI_Phantom_3_Advanced.JPG) | Jacek Halicki | CC BY-SA 4.0 |
| `dji-gimbal.webp` | DJI OSMO kamera ve 3 eksenli gimbal | [DJI OSMO camera and gimbal.jpg](https://commons.wikimedia.org/wiki/File:DJI_OSMO_camera_and_gimbal.jpg) | WEi WEi from 桃園縣, 台灣 | CC BY 2.0 |
| `bayraktar-tb2.webp` | Bayraktar TB2 İHA pist üzerinde | [Bayraktar TB2 Runway.jpg](https://commons.wikimedia.org/wiki/File:Bayraktar_TB2_Runway.jpg) | Bayhaluk | CC BY-SA 4.0 |
| `sperry-factory.webp` | Sperry Gyroscope fabrikası, 40 Flatbush Avenue Extension, Brooklyn | [Sperry Gyro FBE day jeh.JPG](https://commons.wikimedia.org/wiki/File:Sperry_Gyro_FBE_day_jeh.JPG) | Jim.henderson | CC0 |

**Arşiv kullanımı:** 17 fotoğraf arşivdedir. Tarihçe zaman tünelinde 12 fotoğraf, sahne içi fotoğraf kartlarında 9 fotoğraf (bölüm 00: 1, 01: 2, 06: 1, 08: 1, 09: 1, 12: 3) kullanılır. `apollo-dsky`, `norbert-wiener`, `sperry-factory`, `sperry-gyrocompass`, `sperry-gyroscope`, `bode`, `bayraktar-tb2` gibi görseller tarihçe veya sahne kartlarında değerlendirilmiştir.

## 4. Sayısal Doğrulama ve Metin Korumaları

`scripts/verify-numbers.mjs` (184 kontrol) şu aileleri doğrular:
- fiziksel modeller: kütle-yay-damper doğal frekansı ve sönüm oranı, RC/RL zaman sabitleri, DC motor elektriksel/mekanik zaman sabitleri, ters sarkaç doğrusallaştırması;
- Laplace/transfer fonksiyonu: kısmi kesirler, başlangıç/son değer teoremleri, kutuplar/sıfırlar, blok diyagramı indirgeme;
- zaman cevabı: birinci/ikinci mertebe metrikleri (\(t_r, t_p, M_p, t_s, e_{ss}\)), Routh-Hurwitz ölçütü (s³+6s²+8s+K için K_kritik=48, ω=2,83 rad/s);
- kök yer eğrisi: ayrılma noktası s=−0,845 (K=3,08), asimptot merkezi −2, kırk sekiz eşiği, PD sıfırının etkisi;
- frekans yanıtı: Bode asimptotları, kazanç/faz marjı, Nyquist kesişimi G(jω)=−K/8, K_kritik=8;
- PID: Z-N/AMIGO katsayıları, filtreli türev, anti-windup, kaskad bant genişliği kuralı;
- durum uzayı: kontrol edilebilirlik/gözlenebilirlik determinantları, Ackermann kazançları, LQR Riccati çözümü, gözlemci hata dinamiği;
- ayrık zaman: z = e^{sT}, |z|<1 kararlılık sınırı, Tustin eşlemesi, örnekleme gecikmesi faz kaybı, dijital PID katsayıları;
- doğrusal olmayan: doyum, tanımlayıcı fonksiyon N(A), histerezisli röle limit çevrimi, kayan kipli ulaşma koşulu, gimbal/quadrotor/PN güdüm denklemleri;
- veri bütünlüğü: 13 bölüm, 55 sahne, 55 MP3 + manifest, 6 lab, 26 soru, 167 terim, 15 tarihçe durağı, 17 fotoğraf, hub/cover.webp (1200×675, ≤120 KB), `course.json` alanları;
- metin korumaları: yazım hataları (`K_enstal`, `Geri Besemenin`, `TSİSTEM`, `akışlerini`), bozuk inline-math kapanışları, yer tutucu metinler ve 80 karakteri aşan inline matematik ifadeleri.

## 5. Ses Üretim Hattı

- Metin kaynağı: `src/data/chapters/ch00.js`–`ch12.js` → `npm run audio:extract` → `script/narration.json`.
- Sentez: `yazgi-tts-1` (`yazgi:male-01`), `scripts/generate_audio.py` (Telaffuz sözlüğü `CONTROL_PRONUNCIATIONS`: PID, Routh, Nyquist, Bode, Kalman, Luenberger, Ackermann, Riccati, Lyapunov, Tustin, Ziegler-Nichols, AMIGO, gimbal, quadrotor vb.), 96 kbps mono MP3, kelime zamanlamaları `faster-whisper` hizalamasıyla `public/audio/manifest.json`.
- Yeniden zamanlama: `scripts/retime_audio.py 0.95` ile tüm sesler `ffmpeg atempo=0.95` kullanılarak %5 yavaşlatıldı; manifest süreleri ×1/0,95 ölçeklendi. Toplam 55 sahne, 2747,0 sn (45:47).
- Altyazı: `src/engine/captions.js` kelime zamanlamalarını cümle parçalarına böler; aktif kelime/parça vurgulanır.
