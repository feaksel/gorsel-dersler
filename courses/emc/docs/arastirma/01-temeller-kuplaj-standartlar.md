# Araştırma Notu 01 — Temeller, Kuplaj Yolları, Emisyon Ölçümü ve Standartlar

> Kapsam: Bölüm 00, 01, 02 · Erişim/derleme: Aralık 2026 · Amaç: Ders anlatımı, sahneler ve lablar için doğrulanmış sayısal ve kavramsal temel.

## 1. EMC / EMI / EMS tanımları

- **EMC (Electromagnetic Compatibility):** Bir cihazın kendi elektromanyetik ortamında düzgün çalışması ve çevresindeki hiçbir şeye dayanılmaz elektromanyetik girişim yapmaması (IEC 60050-161).
- **EMI (Electromagnetic Interference):** İstenmeyen elektromanyetik enerjinin bir cihazın performansını bozması. Kaynak – kuplaj yolu – kurban üçlüsüyle modellenir.
- **Emisyon:** Cihazın iletim (conducted) veya ışıma (radiated) yoluyla çevreye verdiği istenmeyen RF enerjisi.
- **Bağışıklık (immunity) / EMS (susceptibility):** Cihazın dış elektromanyetik bozuculara maruz kalırken işlevini sürdürebilmesi.

## 2. Frekans, dalga boyu, yakın/uzak alan

- $\lambda = c/f$; $c \approx 2{,}998\times 10^8$ m/s. Pratik: $\lambda[\text{m}] = 300 / f[\text{MHz}]$.
- 50 Hz → 6.000 km; 1 MHz → 300 m; 100 MHz → 3 m; 2,4 GHz → 12,5 cm; 5 GHz → 6 cm.
- Yakın alan sınırı ≈ $\lambda/(2\pi)$: 30 MHz’de 1,59 m. Yakın alanda E ve H alanları ayrı ayrı baskın olabilir; uzak alanda düzlem dalga ($E/H \approx 377\ \Omega$).

## 3. Kuplaj yolları

- **İletim (conducted):** 150 kHz–30 MHz ölçüm bandı; kablolar ve iletkenler boyunca.
- **Işıma (radiated):** 30 MHz ve üzeri ölçüm bandı (üst sınır cihazın iç frekansına göre 1–6 GHz). 30 MHz sınırı fizik yasası değil standart/ölçüm geleneğidir.
- **Kapasitif kuplaj:** $C = \varepsilon_0\varepsilon_r A/d$, $i = 2\pi f C V$. Örnek: $A = 10\ \text{cm}^2$, $d = 1\ \text{mm}$, $\varepsilon_r = 4$ → $C \approx 35{,}4\ \text{pF}$; 30 MHz, 24 V → $i \approx 160\ \text{mA}$ (teorik üst sınır).
- **Endüktif kuplaj:** $v = -M\,di/dt$. Örnek: 10 A tepe, 50 ns kenar → $di/dt \approx 2\times10^8$ A/s; $M = 10\ \text{nH}$ → 2 V.
- **Anahtarlama spektrumu:** Dikdörtgen dalga harmonikleri; köşe frekansları $1/(\pi\tau)$ ve $1/(\pi t_r)$. $t_r=1$ ns → 318 MHz; $t_r=2$ ns → 159 MHz. Yüksek frekans zarfı ≈ −40 dB/dekad.
- **Modlar:** $i_{CM} = (i_A+i_B)/2$, $i_{DM} = (i_A-i_B)/2$. Aynı faz (0°) → saf CM; zıt faz (180°) → saf DM; 90° → eşit paylaşım. Aynı akımda CM ışıması DM’den tipik olarak ~8× güçlüdür; sahada birkaç µA CM akımı sınıf B limitlerini aşabilir (Ott).

## 4. Emisyon standartları (özet; resmî kaynak esastır)

### CISPR 32 / EN 55032 (Sınıf B, AC şebeke iletim)
| Frekans | QP | AV |
|---|---|---|
| 0,15–0,5 MHz | 66 → 56 dBµV (log f ile doğrusal azalma) | 56 → 46 dBµV |
| 0,5–5 MHz | 56 dBµV | 46 dBµV |
| 5–30 MHz | 60 dBµV | 50 dBµV |

- RBW 9 kHz; QP ve AV dedektörler ayrı taranır. Sınıf A tipik olarak 10 dB (iletimde 13 dB’ye kadar) daha gevşektir (0,15–0,5 MHz: 79/66; 0,5–30 MHz: 73/60 dBµV).
- Işıma (Sınıf B): 30–230 MHz: 40 dBµV/m @3 m (30 @10 m); 230 MHz–1 GHz: 47 dBµV/m @3 m (37 @10 m). 1 GHz üstü: 1–3 GHz ve 3–6 GHz için AV 50/54, tepe 70/74 dBµV/m @3 m (RBW 1 MHz). 3 m ve 10 m arasındaki fark 20·log₁₀(10/3) ≈ 10,46 dB → standart 10 dB yuvarlar.

### FCC Part 15 Subpart B (ABD)
- Sınıf B iletim limitleri CISPR 32 sınıf B ile aynıdır (0,15–0,5: 66–56/56–46; 0,5–5: 56/46; 5–30: 60/50 dBµV).
- Sınıf B ışıma @3 m: 30–88 MHz: 40; 88–216: 43,5; 216–960: 46; >960 MHz: 54 dBµV/m (QP).

### AB mevzuatı
- EMC Direktifi 2014/30/EU (emisyon + bağışıklık); radyo ekipmanı için Kırmızı Direktif 2014/53/EU.
- Sertifikasyon için geçerli standart sürümü (ör. EN 55032:2015+A11:2020) ve akredite laboratuvar esastır; dersteki tablolar eğitim amaçlı özettir.

## 5. Ölçüm düzenekleri

- **LISN (CISPR 16-1-2 V-ağı):** 50 µH / 50 Ω; EUT portuna tanımlı empedans, şebekeye RF blokaj, alıcıya 50 Ω aktarım. Örn. Schwarzbeck NSLK 8127 (9 kHz–30 MHz).
- **Yarı yansımasız oda (SAC):** Ferrit karolar + piramit soğurucular; zeminde iletken yansıtıcı düzlem; NSA (normalize saha zayıflaması) ile geçerlilik doğrulaması (CISPR 16-1-4, ANSI C63.4).
- **Işıma ölçümü:** Dönen masa 360°, anten 1–4 m yükseklik taraması, yatay+dikey kutuplanma; RBW 120 kHz (<1 GHz), 1 MHz (>1 GHz).
- **Saha şiddeti dönüşümü:** $E[\text{dB}\mu\text{V/m}] = V_{\text{alıcı}}[\text{dB}\mu\text{V}] + AF[\text{dB/m}] + L_{\text{kablo}} - G_{\text{ön yükselteç}}$; EIRP’den: $E[\text{dB}\mu\text{V/m}] = P_{\text{EIRP}}[\text{dBm}] - 20\log_{10}(d[\text{m}]) + 104{,}8$ (0 dBm @ 3 m → 95,2 dBµV/m).

## 6. Kaynaklar
- CISPR 32:2015+AMD1:2019 / EN 55032:2015+A11:2020 (IEC Webstore; CENELEC).
- CISPR 16-1-1 / 16-1-2 / 16-1-4 / 16-2-1 / 16-2-3.
- FCC 47 CFR Part 15 Subpart B; ANSI C63.4.
- EMC Direktifi 2014/30/EU; RED 2014/53/EU.
- Ott, *Electromagnetic Compatibility Engineering* (2009); Paul, *Introduction to Electromagnetic Compatibility* (2006).
