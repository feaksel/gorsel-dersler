# KAYNAKÇA — Sıfırdan RF'e: Antenden Smith Chart'a

Bu dosya iki bölümden oluşur: (1) ders içeriğinin doğrulandığı teknik kaynaklar, standartlar ve hesaplama kontrolleri; (2) `public/img/history/` altındaki gerçek Wikimedia Commons fotoğraflarının lisans/atıf tablosu.

Tüm sayısal değerler `npm run verify` (`scripts/verify-numbers.mjs`, 95 sayısal kontrol) ve sahnelerdeki hesap motoru (`src/data/rf-math.js`) ile çapraz doğrulanmıştır. Sayısal laboratuvarlar sahnelerle aynı formül modülünü kullanır.

---

## 1. Teknik kaynaklar ve standartlar

### Temel ders kitapları
- **D. M. Pozar**, *Microwave Engineering*, 4. baskı (Wiley, 2012) — iletim hatları, Smith chart, empedans uyumlama (L-network, tek/çift stub, çeyrek dalga trafo), S-parametreleri, rezonatörler, filtreler (Butterworth/Chebyshev prototipleri, Cohn kayıp bağıntısı), mikroşerit hatlar, dikdörtgen dalga kılavuzları, gürültü (Friis kaskadı), doğrusalsızlık (P1dB, IP3, SFDR).
- **C. A. Balanis**, *Antenna Theory: Analysis and Design*, 4. baskı (Wiley, 2016) — yarım dalga dipol, monopole görüntü yöntemi, dizi faktörü ve HPBW, yönlülük/kazanç, Friis iletim denklemi, uzak alan sınırı `2D²/λ`, mikroşerit yama anten tasarım bağıntıları, horn ve parabolik reflektörler, polarizasyon.
- **R. E. Collin**, *Foundations for Microwave Engineering*, 2. baskı (Wiley/IEEE Press, 2001) — dalga kılavuzu modları, TE₁₀ kesim frekansı ve dalga boyu, kılavuz empedansı.
- **S. W. Smith** (ed.), *The Scientist and Engineer's Guide to Digital Signal Processing* ve **J. G. Proakis & M. Salehi**, *Digital Communications*, 5. baskı — Shannon kapasitesi `C = B log₂(1 + SNR)`, AWGN ve gürültü tabanı.
- **T. H. Lee**, *Planar Microwave Engineering* (Cambridge, 2004) — RF sistem blokları, LNA, karıştırıcı, PA sınıfları, ölçüm pratiği.
- **A. V. Räisänen & A. Lehto**, *Radio Engineering for Wireless Communication and Sensor Applications* (Artech, 2003) — link bütçesi, Fresnel bölgeleri, atmosferik soğurma.

### Standartlar ve resmî modeller
- **ITU-R P.838-3** (2005), *Specific attenuation model for rain for use in prediction methods* — `γ_R = k·R^α`; katsayılar frekans, polarizasyon ve yükseliş açısına göre Gauss toplamıyla verilir. Dersteki `rainCoeffs()` fonksiyonu bu Gauss toplamını (log₁₀ f polinomları, dairesel polarizasyon dâhil) birebir uygular. 28 GHz yatay polarizasyon için `k_H ≈ 0,2051`, `α_H ≈ 0,9679`; 25 mm/sa → **4,62 dB/km**, 100 mm/sa → **17,69 dB/km**. (Ders içeriğinin ilk taslağındaki “3 dB / 10 dB” değerleri bu standartla yeniden hesaplanıp düzeltilmiş; ses ve altyazı da yeniden üretilmiştir.)
- **ITU-R P.530** — kara noktadan noktaya hatlarda yağmur zayıflaması ve etkin yol uzunluğu. Derste lab için ≤ 20 km tam yol uzunluğu kullanılır; sahnelerde bu varsayım açıkça belirtilir.
- **ITU-R P.525 / P.526** — serbest uzay yol kaybı tanımı ve kırınım/Fresnel bölgesi yaklaşımları.
- **ITU-R P.676** — atmosferik gaz soğurması (22 GHz su buharı, 60 GHz oksijen çizgileri; deniz seviyesinde 60 GHz'de ≈ 15 dB/km).
- **CISPR 32 / EN 55032** — multimedya cihazları için ışıyan emisyon sınıfları; Class B için 10 m'de 30–230 MHz aralığında 30 dBµV/m, 230–1000 MHz aralığında 37 dBµV/m (quasi-peak) sınır değerleri.
- **IEC 61000-4-2 / -4-3 / -4-4** — ESD, ışıyan RF alan bağışıklığı (80 MHz–6 GHz) ve hızlı geçici darbe (EFT) test seviyeleri.
- **3GPP TS 38.101 / TS 38.104** — 5G NR FR1 (3,5 GHz) ve FR2 (28 GHz) çalışma bantları, kanal bant genişlikleri; Massive MIMO ve AESA bağlamı.
- **Türkiye/BTYK ve ETSI genel RF yönetmelikleri** — 2,4 GHz ISM (2400–2483,5 MHz) ve 5 GHz WLAN bant planları, 77 GHz otomotiv radar bandı.

### Tarihsel birincil kaynaklar
- **J. C. Maxwell**, *A Dynamical Theory of the Electromagnetic Field* (1865) — elektromanyetik dalga öngörüsü.
- **H. R. Hertz**, “Über sehr schnelle electrische Schwingungen” (1887) ve *Untersuchungen über die Ausbreitung der elektrischen Kraft* (1892) — kıvılcım boşalmasıyla ilk radyo dalgası deneyleri.
- **O. J. Lodge**, “The Work of Hertz” (1894) ve sinyal ayırt etme patentleri — sızdıran/dalgıç koherör ve akort.
- **G. Marconi**, 1896 İngiliz patent 7777 ve 1901 transatlantik alışı — radyo telgrafın pratiğe geçişi.
- **P. H. Smith**, “Transmission Line Calculator”, *Electronics* (1939) — Smith chart; **K. Kurokawa**, “Power Waves and the Scattering Matrix”, *IEEE Trans. MTT* (1965) — güç dalgaları ve S-parametrelerinin mühendislik tanımı.
- **H. T. Friis**, “A Note on a Simple Transmission Formula”, *Proc. IRE* (1946) — Friis iletim denklemi; “Noise Figures of Radio Receivers”, *Proc. IRE* (1944) — gürültü sayısı ve kaskad formülü.
- **C. E. Shannon**, “A Mathematical Theory of Communication”, *Bell System Technical Journal* (1948) — kapasite `C = B log₂(1 + SNR)`.
- **V. G. Veselago**, *Sov. Phys. Usp.* (1968) — negatif kırılma; **J. B. Pendry** vd., *IEEE Trans. MTT* (1999) ve *Phys. Rev. Lett.* (2000) — SRR ve ince tel tellerle negatif μ/ε; **D. R. Smith** vd., *Phys. Rev. Lett.* (2000) — ilk deneysel doğrulama.
- **E. O. Hammerstad & O. Jensen**, “Accurate Models for Microstrip Computer-Aided Design”, *IEEE MTT-S* (1980) — mikroşerit `ε_eff` ve `Z₀` yaklaşımları.
- **E. G. Cohn**, “Dissipation Loss in Multiple-Coupled-Resonator Filters”, *Proc. IRE* (1959) — `L₀ = 4,343·(Σg / (Q_u·FBW))` dB.

### Ders içi doğrulama araçları
- `src/data/rf-math.js` — tüm sahnelerin, 6 laboratuvarın ve doğrulama betiğinin ortak kullandığı saf formül modülü (VSWR, Γ, Z_in, L-network, tek/çift stub, çeyrek dalga, deri derinliği, koaksiyel zayıflama, mikroşerit, WR-90, FSPL, Fresnel, ITU-R P.838-3, gürültü tabanı, kaskad NF, SFDR, duyarlılık, dizi faktörü, HPBW, çanak kazancı, polarizasyon kaybı, yama anten, Shannon kapasitesi).
- `scripts/verify-numbers.mjs` — **95/95 sayısal kontrol**, **26/26 içerik bütünlüğü**, **8/8 metin koruması**.
- `tests/smoke.mjs` — **129/129 Playwright uçtan uca kontrol**.

### Bilinen yuvarlama ve model notları
- `c = 2,99792458×10⁸ m/s`; ışık hızı 3×10⁸ alınan yerlerde yuvarlama farkı %0,07'yi geçmez ve ilgili sahnelerde açıkça belirtilir.
- WR-90 (`a = 22,86 mm`): `f_c = c/(2a) = 6,557 GHz`; 10 GHz'de `λ_g = 39,71 mm` (dalga boyu 29,98 mm). Derinleşme notunda 39,7 mm olarak verilir.
- 28 GHz FSPL 1 km'de 121,38 dB (ITU-R P.525 tanımıyla `32,44 + 20log d_km + 20log f_MHz`).
- PTFE (`ε_r = 2,2`) için 50 Ω mikroşerit `w/h ≈ 3,11`; FR-4 (`ε_r = 4,4`) için `w/h ≈ 1,93`; RO4003C (`ε_r = 3,55`) için `w/h ≈ 2,25` (Hammerstad–Jensen, kalınlık etkisi ihmal).

---

## 2. Fotoğraf lisansları ve atıflar (Wikimedia Commons)

Tüm görseller Wikimedia Commons'tan indirilmiştir; yalnızca **Public domain, CC0, CC BY veya CC BY-SA** lisanslı dosyalar kullanılmıştır (NC/ND yok). İndirme betiği: `scripts/fetch_images.py`; dosya başına üst sınır 1400 px ve 180 KB'tır; WebP kalite 82. Lisans ve yazar bilgileri `public/img/history/_downloads.json` içinde de saklanır; her fotoğraf sahnede/tarihçede kendi atıf satırıyla (yazar + lisans) gösterilir.

| Dosya | Commons başlığı (bağlantı) | Yazar / kaynak | Lisans | Boyut | Ağırlık |
|---|---|---|---|---|---|
| `maxwell.webp` | [James Clerk Maxwell big.jpg](https://commons.wikimedia.org/wiki/File:James_Clerk_Maxwell_big.jpg) | digitized from an engraving by G. J. Stodart from a photograph by Fergus of Greenock | Public domain | 581×652 | 78 KB |
| `hertz.webp` | [Heinrich Rudolf Hertz.jpg](https://commons.wikimedia.org/wiki/File:Heinrich_Rudolf_Hertz.jpg) | Robert Krewaldt | Public domain | 558×646 | 38 KB |
| `marconi.webp` | [Guglielmo Marconi.jpg](https://commons.wikimedia.org/wiki/File:Guglielmo_Marconi.jpg) | Pach Brothers | Public domain | 987×1314 | 77 KB |
| `marconi-spark.webp` | [Marconi spark transmitter on SS Minnetonka 1902.jpg](https://commons.wikimedia.org/wiki/File:Marconi_spark_transmitter_on_SS_Minnetonka_1902.jpg) | H. C. Marillier | Public domain | 627×591 | 35 KB |
| `lodge.webp` | [Oliver Joseph Lodge.jpg](https://commons.wikimedia.org/wiki/File:Oliver_Joseph_Lodge.jpg) | Leslie Ward | Public domain | 1000×1657 | 127 KB |
| `smith-chart.webp` | [Bare Bones Smith Chart - with annotations.png](https://commons.wikimedia.org/wiki/File:Bare_Bones_Smith_Chart_-_with_annotations.png) | Hula Hula Hula | CC0 | 950×899 | 94 KB |
| `vna.webp` | [Netzwerkanalysator ZVA40 RSD.jpg](https://commons.wikimedia.org/wiki/File:Netzwerkanalysator_ZVA40_RSD.jpg) | Rohde & Schwarz GmbH & Co. KG | CC BY 3.0 | 1400×839 | 173 KB |
| `waveguide.webp` | [Waveguide collection.jpg](https://commons.wikimedia.org/wiki/File:Waveguide_collection.jpg) | Unknown author | Public domain | 857×618 | 109 KB |
| `magnetron.webp` | [Magnetron2.jpg](https://commons.wikimedia.org/wiki/File:Magnetron2.jpg) | HCRS Home Labor Page | CC BY-SA 2.0 | 480×327 | 28 KB |
| `helical.webp` | [Traqueur acquisition.JPG](https://commons.wikimedia.org/wiki/File:Traqueur_acquisition.JPG) | Kingbastard | CC BY-SA 3.0 | 1176×1568 | 179 KB |
| `horn.webp` | [Schwarzbeck BBHA 9120 D.jpg](https://commons.wikimedia.org/wiki/File:Schwarzbeck_BBHA_9120_D.jpg) | Schwarzbeck Mess-Elektronik | CC BY-SA 3.0 | 1400×1050 | 35 KB |
| `dish.webp` | [Erdfunkstelle Raisting 2.jpg](https://commons.wikimedia.org/wiki/File:Erdfunkstelle_Raisting_2.jpg) | Richard Bartz, Munich aka Makro Freak | CC BY-SA 2.5 | 1400×1262 | 112 KB |
| `patch.webp` | [Antenne patch 2.4 GHz.JPG](https://commons.wikimedia.org/wiki/File:Antenne_patch_2.4_GHz.JPG) | Serge Nueffer (French Wikipedia) | CC BY-SA 3.0 | 1344×1350 | 133 KB |
| `radar-antenna.webp` | [Radar antenna.jpg](https://commons.wikimedia.org/wiki/File:Radar_antenna.jpg) | US Army | Public domain | 546×697 | 107 KB |
| `yagi.webp` | [Yagi TV antenna 1954.png](https://commons.wikimedia.org/wiki/File:Yagi_TV_antenna_1954.png) | Unknown author | Public domain | 433×302 | 9 KB |
| `amateur-radio.webp` | [Amateurfunkstation.jpg](https://commons.wikimedia.org/wiki/File:Amateurfunkstation.jpg) | Emil Neuerer, DJ4PI | CC BY-SA 3.0 | 1024×768 | 164 KB |
| `spectrum-analyzer.webp` | [Spektrumanalysator FSL von Rohde & Schwarz.jpg](https://commons.wikimedia.org/wiki/File:Spektrumanalysator_FSL_von_Rohde_%26_Schwarz.jpg) | Rohde & Schwarz GmbH & Co. KG | CC BY 3.0 | 390×225 | 16 KB |
| `coax.webp` | [RG-59.jpg](https://commons.wikimedia.org/wiki/File:RG-59.jpg) | Wikimedia Commons | CC BY-SA 3.0 | 705×493 | 24 KB |
| `anechoic.webp` | [360 anechoic chamber salford university uk.jpg](https://commons.wikimedia.org/wiki/File:360_anechoic_chamber_salford_university_uk.jpg) | Daniel Wong-McSweeney | CC BY 4.0 | 1400×700 | 174 KB |
| `telstar.webp` | [Telstar 1 replica.jpg](https://commons.wikimedia.org/wiki/File:Telstar_1_replica.jpg) | Science Museum Group Collections | CC BY 4.0 | 1151×1287 | 168 KB |

**Lisans özeti:** 8 Public domain · 1 CC0 · 4 CC BY (3.0/4.0) · 7 CC BY-SA (2.0/2.5/3.0) = **20 fotoğraf**. Tarihçe zaman çizelgesinde 14 fotoğraf durağı kullanılır; bunlara ek olarak 4 fotoğraf (`coax`, `amateur-radio`, `anechoic`, `spectrum-analyzer`) bölüm sahnelerinde gösterilir (toplam 18 görsel etkin kullanımda). `marconi.webp` ve `horn.webp` ise `src/engine/draw.js` içindeki `HISTORY_IMAGES` ön yükleme/arşiv listesinde yedek olarak tutulur. Lisansların tümü ticari kullanıma ve türev eserlere izin verir; CC BY / CC BY-SA dosyalarında yazar ve lisans atfı zorunludur ve sahnelerde/tarihçede her görselin altında verilmiştir.
