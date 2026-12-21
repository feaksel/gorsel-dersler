# Araştırma Notu 02 — Enstrüman Teknikleri, Formüller ve Standart Dayanaklar

**Ders:** Sıfırdan Ölçüme — Osiloskoptan VNA'ya (`courses/olcum`)
**Kapsam:** Bölüm 01–12, altı laboratuvar ve `scripts/verify-numbers.mjs`
**Durum:** Doğrulanmış formül ve standart özeti — 2026-12-18

## 1. Sinyal kaynakları, yükleme ve 50 Ω

- Gerilim bölücü: `V_L = V_açık · R_L / (R_s + R_L)`. Eşleşmiş kaynak-yük (`50 Ω / 50 Ω`) açık devre gerilimini yarıya indirir.
- Yansıma katsayısı: `Γ = (Z_L − Z0)/(Z_L + Z0)`; `VSWR = (1+|Γ|)/(1−|Γ|)`; `RL = −20·log10|Γ|`.
- 50 Ω referansında `0 dBm = 1 mW` → `V_rms = √(0,001·50) = 0,2236 V`; `1 V_rms` → `20 mW = +13,01 dBm`.
- 75 Ω yük: `Γ = 0,20`, `VSWR = 1,50`, `RL = 13,98 dB`. `100 + j50 Ω`: `Γ = 0,4 + j0,2`, `|Γ| = 0,4472`, `VSWR = 2,62`, `RL = 6,99 dB`.

## 2. Osiloskop: bant genişliği, örnekleme, çözünürlük

- Gauss yanıtlı sistemde `tr ≈ 0,35 / BW`; `100 MHz → 3,5 ns`. `1 ns` kenar için sinyal bandı `350 MHz`; osiloskop yükselme süresi sinyalin 1/3'ü seçilirse (`≈333 ps`) `BW ≈ 1,05 GHz`, toplam ölçülen kenar `√(1² + 0,333²) ≈ 1,054 ns`.
- Nyquist: `fs > 2·fmax`. `10 MHz` sinüs `12 MS/s` ile örneklenirse `f_alias = |12 − 10| = 2 MHz` görünür. Pratikte `5–10×` örnekleme önerilir.
- Kayıt uzunluğu: `N = fs · T`. `1 GSa/s × 1 ms = 1 Mpts`; `10 Mpts` için `10 ms`.
- `8 bit = 256` seviye; `8 div × 2 V/div = 16 V` tam ölçekte `LSB = 62,5 mV`.
- `SQNR_ideal = 6,02·N + 1,76 dB` (`N=8 → 49,92 dB`); `ENOB = (SINAD − 1,76)/6,02` (`SINAD 44 dB → 7,02 bit`).

## 3. Probelar ve bağlantı

- Pasif 10x prob: `9 MΩ + 1 MΩ` bölücü; tipik `10 MΩ ∥ 12 pF`. 1x prob: `1 MΩ ∥ 100 pF`.
- `X_C = 1/(2πfC)`: `12 pF @ 100 MHz = 132,6 Ω`; `100 pF @ 100 MHz = 15,9 Ω`; `1 pF @ 100 MHz = 1,59 kΩ`.
- Toprak yayı endüktansı: düz tel için yaklaşık `1 nH/mm` (`10 cm ≈ 100 nH`). `f0 = 1/(2π√(LC))`: `100 nH` ve `12 pF` için `145,3 MHz`; yaylı toprak `10 nH` için `459,3 MHz`.
- Endüktif sıçrama: `V = L·di/dt`; `100 nH × 1 A/ns = 100 V`.
- Diferansiyel prob `CMRR = 20·log10(A_cm/A_dm)`: `60 dB = 1000:1`; `10 V` ortak mod `10 mV` hataya karşılık gelir.
- Yüksek hızlı dijitalde `10 pF × 50 Ω = 500 ps` zaman sabiti → `tr ≈ 2,2τ = 1,1 ns`; `1 pF` aktif prob bunu `110 ps`'ye indirir.

## 4. Spektrum analizörü

- Görüntülenen ortalama gürültü tabanı: `DANL ≈ −174 dBm/Hz + NF + 10·log10(RBW)`. `NF=10 dB`, `RBW=10 kHz` → `−124 dBm`; `1 kHz` → `−134 dBm`. Giriş zayıflatmasındaki her dB görüntülenen tabanı yukarı taşır.
- Tarama süresi yaklaşık `ST ≈ k·span/RBW²` (`k ≈ 2–3`). `span=10 MHz`, `RBW=10 kHz`, `k=2,5` → `0,25 s`; `RBW=1 kHz` → `25 s`.
- İz ortalaması gürültü dalgalanmasının standart sapmasını `√N` kadar azaltır (`N=100 → 10×`); ortalama taban seviyesini değiştirmez.
- Harmonik bozulma: `THD ≈ √(Σ(V_n/V_1)²)`; `−40 dBc` ve `−50 dBc` güç oranları gerilim oranlarına çevrildiğinde `THD ≈ 1,05 %`. `SFDR = P_taşıyıcı − P_en büyük spur` (`40 dB`).
- Faz gürültüsü `dBc/Hz` cinsinden verilir; `10 kHz` ofsette `−100 dBc/Hz`, `1 kHz` bantta `−70 dBc` toplam gürültü demektir.

## 5. Vektör ağ analizörü

- İki kapılı S parametreleri: `S11 = b1/a1|a2=0`, `S21 = b2/a1|a2=0`, `S22`, `S12`. Pasif karşılıklı ağda `S21 = S12`.
- `|S21| = 0,95 → 20·log10(0,95) = −0,45 dB`.
- SOLT kalibrasyonu: açık (`Γ=+1`), kısa (`Γ=−1`), yük (`Γ=0`), iletim (`S21=1`). 1 kapılı modelde 3 hata terimi (yönlülük, kaynak uyumu, yansıma izlemesi), 2 kapılı modelde 12 terim çözülür.
- Port uzatma: `v = vf·c`; `vf=0,66` için `v = 1,98·10⁸ m/s`. `1,00 m` kablo: tek yön `τ = 5,05 ns`, yansımada `2τ = 10,10 ns`. `1 GHz`'te faz `−360°·f·2τ = −3636,4° ≡ −36,4° (mod 360°)`.
- TDR: `d = v·t/2`; `10,10 ns` → `1,00 m`. Mesafe çözünürlüğü `≈ v/(2·Δf_span)`; `2,5 GHz` span için `39,6 mm`.
- De-embed: fixture/soket S parametrelerini matematiksel olarak ölçümden ayıklama. Zaman kapısı: seçilen zaman aralığı dışındaki yansımaları bastırma.

## 6. Güç, enerji ve sinyal bütünlüğü

- AC güç: `S = V·I`, `P = S·cos φ`, `Q = S·sin φ`, `PF = P/S`. `230 V`, `5 A`, `PF 0,8` → `S=1150 VA`, `P=920 W`, `Q=690 var`, `φ=36,87°`.
- dBm↔W: `P_W = 10^((P_dBm−30)/10)`; `0 dBm=1 mW`, `+30 dBm=1 W`, `+23 dBm≈199,5 mW`, `−10 dBm=100 µW`.
- Şönt: `V=I·R`, `P=I²R`; `0,01 Ω × 10 A → 100 mV`, `1 W`. Kelvin (4 tel) bağlantı bağlantı direnci hatasını ayırır.
- Verim `η = Pout/Pin = 108/120 = %90`; kayıp `12 W`. Enerji `E=∫P dt`; `1 kWh = 3,6 MJ`; `0,5 W × 8760 h = 4,38 kWh/yıl`.
- Dijital: `UI = 1/R` (`1 Gbit/s → 1 ns`). Göz yüksekliği `V_swing − 8σ`; göz genişliği `UI − tr − 6·RJ − DJ`; `TJ@1e−12 = 14·RJ + DJ` (dual-Dirac yaklaşımı, `2×7σ`). `Q = (μ1−μ0)/(σ1+σ0)`.
- Crosstalk `3,3 V × %7,6 = 250,8 mV`; seri sonlandırma `R_s = Z0 − R_out = 50 − 10 = 40 Ω`.

## 7. Frekans, zaman ve EMC

- Sayaç ±1 sayım: `Δf/f = 1/(f·T)`; `10 MHz`, `1 s` → `0,1 ppm`; `10 ms` → `10 ppm`. Karşılıklı sayıcı referans saat kenarlarını sayar.
- Allan sapması: ardışık `τ` ortalamalarının farkından hesaplanır; beyaz FM'de `τ^(−1/2)` eğimi. `1 s`'de `1e−11` → `100 s`'de `≈1e−12`.
- PLL: `f_out = N·f_ref` (`2400 × 10 MHz = 24 GHz`); bant içi faz gürültüsü çarpanı `20·log10(N) = 67,6 dB`.
- CISPR 32 Sınıf B iletken emisyon (QP) sınırları: `0,15–0,5 MHz`: `66→56 dBµV` logaritmik doğrusal; `0,5–5 MHz`: `56 dBµV`; `5–30 MHz`: `60 dBµV`. AVG limitleri `10 dB` düşüktür. `56 dBµV = 631 µV`; `50 Ω`'da `P = (631e−6)²/50 = 7,96e−9 W = −51,0 dBm`.
- Yayılan alan (uzak alan, izotropik): `E = √(30·P·G)/d`; `10 mW`, `3 m` → `0,1826 V/m = 105,2 dBµV/m`; `10 m` → `0,0548 V/m = 94,8 dBµV/m`. CISPR 32 Sınıf B yayılan sınırlar `10 m`'de `30 dBµV/m` (`30–230 MHz`) ve `37 dBµV/m` (`230 MHz–1 GHz`); `3 m` ölçümüne `+10,5 dB` eklenir (`40,5 / 47,5 dBµV/m`).
- Anten faktörü: `E(dBµV/m) = V(dBµV) + AF(dB/m) + CL(dB)`; `20 + 15 + 2 = 37 dBµV/m`; `40,5` sınırına marj `3,5 dB`; `6 dB` hedef için `2,5 dB` iyileştirme gerekir.
- Beş noktalı saha ölçümü: `2,1; 2,4; 2,0; 2,6; 2,4 V/m` → ortalama `2,30 V/m`, RMS `2,310 V/m`.

## 8. Otomasyon ve test sistemi

- SCPI (1999 standardı) ağaç yapılı komut sözdizimi; IEEE 488.2 ortak komutları: `*IDN?`, `*RST`, `*OPC?`, `*CLS`. `:MEAS:VOLT:DC?`, `SYST:ERR?`.
- VISA kaynak adları: `GPIB0::22::INSTR`, `USB0::0x2A8D::0x1301::MY12345678::INSTR`, `TCPIP0::192.168.1.50::5025::SOCKET`, `TCPIP0::...::inst0::INSTR` (VXI-11). PyVISA `query()` yanıt okur; `timeout` ayarlanır.
- Pozisyon toleransı örneği: `3,3 V ±%2 → 3,234–3,366 V`; `25 MHz ±50 ppm → ±1,25 kHz`. FR4'te yaklaşık `v ≈ 1,4·10⁸ m/s`: `1 ns ≈ 140 mm`, `10 cm ≈ 0,71 ns`, `10 mm fark ≈ 71,4 ps`.
- Süreç yeterliliği: `Cpk = min(USL−μ, μ−LSL)/(3σ)`; `5,00 V ±50 mV`, `σ=10 mV` → `1,67`. `1000 DUT × 350 ms = 350 s ≈ 5,8 dk`.

## Kaynaklar
- Tektronix / Keysight osiloskop uygulama notları: bant genişliği–yükselme süresi ilişkisi (`tr ≈ 0,35/BW` Gauss yanıt).
- Keysight Technologies, *Spectrum Analysis Basics* (Application Note 150) — RBW, DANL, tarama süresi, ortalama.
- Keysight / Rohde & Schwarz VNA uygulama notları — S parametreleri, SOLT, 12-terimli hata modeli, port uzatma, TDR.
- IEEE Std 488.2-1992 ve SCPI Consortium, *SCPI-99 Specification*.
- CISPR 16-1-2 (LISN), CISPR 32:2015+A1:2019 (multimedya cihazları emisyonu).
- IEC 61010-2-033 (ölçü aletleri güvenlik kategorileri CAT II/III/IV).
- Tektronix *XYZs of Oscilloscope*; IPC-2141A (kontrollü empedans hatları).
- NIST ve PTB metroloji yayınları: Allan varyansı, zaman–frekans ölçümleri, VNA kalibrasyonu.
