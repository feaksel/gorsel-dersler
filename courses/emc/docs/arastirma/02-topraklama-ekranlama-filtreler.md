# Araştırma Notu 02 — Topraklama, Ekranlama, Filtreler, Kablaj ve PCB

> Kapsam: Bölüm 03, 04, 05, 06, 07, 10 · Amaç: Formüller, tipik katsayılar ve lab modellerinin doğrulanmış temeli.

## 1. Topraklama ve bonding

- Toprak üç ayrı işlev: koruma toprağı (PE), sinyal referansı, şasi/gövde toprağı. İdeal sıfır volt değil; $Z(f)=R+j2\pi f L$.
- Düz tel endüktansı ≈ 1 nH/mm (25 nH/in). 100 mm tel ≈ 100 nH → 100 MHz’de 2π·10⁸·100·10⁻⁹ ≈ 62,83 Ω. 1 m tel (≈1 µH) 100 MHz’de ≈ 628 Ω; 50 Hz’de yalnızca ≈ 0,31 mΩ. Geniş örgü şerit (20 nH) 100 MHz’de ≈ 12,6 Ω.
- **Yıldız (tek nokta):** düşük frekans (≲30 kHz), ortak empedans kuplajını önler. **Çok nokta:** yüksek frekans, kısa-geniş bağlantı. **Hibrit:** LF yıldız + HF şasi/kondansatör köprüsü.
- **Bonding:** kalıcı, düşük empedanslı bağlantı; 360° ekran kelepçesi, boyasız metal teması, korozyon koruması. Pigtail (damlama teli) ≈ 100 nH/100 mm → HF’de ekranı etkisiz bırakır.
- **Döngü alanı:** $V = -d\Phi/dt$; sinüzoidal düzgün alanda $V = 2\pi f B A$.
  - 50 Hz, 1 µT, 0,2 m² → 62,83 µV.
  - 100 kHz, 10 µT, 25 cm² → 15,71 mV; 5 cm² → 3,14 mV (−14 dB).
  - Halka alanı yarıya → −6 dB; burgu (etkin alan ×0,1) → −20 dB.
- **Toprak döngüsü:** sinyal + toprak yolu halkası; çare yıldız toprak, diferansiyel taşıma, izolasyon, CM şok, halka küçültme. Güvenlik toprağı asla kesilmez.

## 2. Ekranlama

- $SE[\text{dB}] = 20\log_{10}(E_{\text{gelen}}/E_{\text{geçen}})$; $SE \approx A + R$ (+ çoklu yansıma B).
- Deri derinliği: $\delta = \sqrt{2/(\omega\mu\sigma)} = \sqrt{1/(\pi f \mu_0 \mu_r \sigma)}$. Bakır: $\delta[\text{mm}] \approx 66/\sqrt{f[\text{Hz}]}$.
  - 50 Hz: 9,35 mm; 1 kHz: 2,09 mm; 1 MHz: 66,1 µm; 100 MHz: 6,61 µm; 1 GHz: 2,09 µm.
- Soğurma: $A[\text{dB}] \approx 8{,}686\,t/\delta$. 50 µm bakır: 1 MHz’de 6,57 dB; 100 MHz’de 65,7 dB; 1 GHz’de 208 dB.
- Yansıma (uzak alan): $R \approx 20\log_{10}(377/(4|Z_s|))$; burada $R_s=\sqrt{\pi f\mu_0/\sigma}$ yüzey direnci ve $|Z_s|\approx\sqrt2\,R_s$'dir. 1 MHz bakır: $R_s \approx 2{,}61\times10^{-4}\ \Omega$, $R \approx 108$ dB.
- **Açıklık:** $SE_{\text{açıklık}} \approx 20\log_{10}(\lambda/(2d))$ ($d<\lambda/2$); $d\ge\lambda/2$ → 0 dB (yuva rezonansı). 1 GHz’de (λ=30 cm): 15 cm yarık → 0 dB; 5 cm → 9,54 dB (rezonans 3 GHz); 2 cm → 17,5 dB. $n$ delik → ek $20\log_{10}n$ kayıp.
- **Petek dalga kılavuzu:** $f_c[\text{GHz}]\approx 175{,}8/D[\text{mm}]$; kesme altı sönüm ≈ $32\,d/D$ dB. D=6 mm, d=12 mm → $f_c\approx29{,}3$ GHz, 64 dB.
- **Pratik uyarı:** Düz metal levhanın teorik SE’si yüzlerce dB çıkabilir; gerçek kutu dikiş, conta, açıklık ve kablo sonlandırmasıyla sınırlanır.

## 3. Filtreler

- Ekleme kaybı: $IL = 20\log_{10}(V_1/V_2)$ dB. 20 dB = 10×, 40 dB = 100×.
- Mertebe eğimi: 1. −20, 2. −40, 3. −60 dB/dekad.
- LC: $f_0 = 1/(2\pi\sqrt{LC})$; $|H| = 1/\sqrt{(1-r^2)^2+(r/Q)^2}$, $r=f/f_0$. 100 µH + 100 nF → $f_0 = 50{,}33$ kHz. 1 MHz’de ($r=19{,}9$, Q=1,5) $IL \approx 51{,}9$ dB (asimptotik 40·log₁₀ r = 52,0 dB). Rezonansta $|H|=Q$: Q=4 → 12 dB amplifikasyon.
- Pi (3. mertebe, model $10\log_{10}(1+(f/f_c)^6)$): fc=80 kHz → 800 kHz’de 60 dB (ideal).
- **CM şok bobini:** CM akılar toplanır, DM akılar söner. L_cm=1 mH @1 MHz: CM $IL = 20\log_{10}(1+6283/50)=42{,}0$ dB; kaçak 10 µH (DM): $20\log_{10}(1+62{,}83/50)=7{,}07$ dB.
- **X kapasitesi** hat–hat (DM), **Y kapasitesi** hat–toprak (CM; kaçak akım ve yalıtım sınırlı, tipik nF mertebesi).
- **Ferrit boncuk:** $Z=R+jX$; 100 MHz’de 600 Ω boncuk 50 Ω sistemde $IL = 20\log_{10}(1+600/50)=22{,}28$ dB. Lab modeli: $u=f/100\text{MHz}$, $R=2\cdot600u/(1+u^2)$, $X=0{,}45\cdot600(1-u)/(1+u^2)$ → 100 MHz’de |Z|=600 Ω, X≈0; 30 MHz’de R≈330 Ω, X≈173 Ω, |Z|≈373 Ω (IL≈18,5 dB). Ferrit kayıplı elemandır, ekran değildir; DC doyum ve sıcaklık kontrol edilir.
- **Panel filtresi / feedthrough:** filtre kutu sınırında; metal gövde şasiye kısa-geniş bağlı; giriş/çıkış kabloları ayrı.

## 4. Kablaj ve PCB

- **Çift burgu:** etkin alan ≈ ×0,1 (−20 dB); dengeli hat ortak modu reddeder.
- **Ekranlı kablo:** 360° kelepçe (2–5 nH) vs 100 mm pigtail (100 nH → 62,8 Ω @100 MHz). LF tek uç, HF iki uç + 360°; ekran sinyal dönüşü değildir.
- **Ayrım:** manyetik kuplaj ≈ 1/r; 10 mm → 100 mm = −20 dB. Dik kesişim (90°). 1 m kablo @100 MHz ≈ λ/3 → verimli anten.
- **PCB:** Dönüş akımı DC’de en düşük dirençli, HF’de en düşük endüktanslı yoldan (izin altındaki düzlem) döner. Yığın SIG–GND–PWR–SIG; mikroşerit dış katman, şerit hat iç katman.
- **Decoupling öz-rezonansı:** $f_r = 1/(2\pi\sqrt{L_{ESL}C})$. 10 µF + 1 nH → 1,592 MHz; 100 nF + 0,5 nH → 22,51 MHz; 1 nF + 0,3 nH → 290,6 MHz; 100 nF + 5,5 nH → 6,79 MHz.
- **3W kuralı:** ideal 20·log₁₀ 3 = 9,54 dB azalma (≈%70); 10W → 20 dB. **20H kuralı:** güç düzlemi kenardan 20·h içeri; kenar dikiş viası.
- **Sinyal bütünlüğü:** $\Gamma = (Z_L-Z_0)/(Z_L+Z_0)$ (20 Ω/50 Ω → −0,429; 100 Ω/50 Ω → +0,333). Kritik uzunluk $l \approx t_r/(2 t_{pd})$; 1 ns, 6,67 ns/m → 7,5 cm.
- **Prob:** 100 nH + 10 pF → 159,15 MHz; 5 nH + 10 pF → 711,8 MHz.

## 5. Kaynaklar
- Henry W. Ott, *Electromagnetic Compatibility Engineering*, Wiley, 2009 (bölüm 3–10, 16).
- Clayton R. Paul, *Introduction to Electromagnetic Compatibility*, Wiley, 2006.
- Howard Johnson & Martin Graham, *High-Speed Digital Design*, Prentice Hall, 1993.
- CISPR 17; IEC 60938 / IEC 60384 (X/Y kapasiteleri); IEC 61000-5-2.
