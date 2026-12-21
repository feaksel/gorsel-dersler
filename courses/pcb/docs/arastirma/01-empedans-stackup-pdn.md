# Araştırma Notu 1 — Empedans, Stackup, Dönüş Yolu ve PDN Formülleri

> Bu not, dersteki sayısal modellerin bağımsız kaynaklarla doğrulamasını ve varsayımlarını belgeler. İlgili otomatik kontroller `scripts/verify-numbers.mjs` içindedir; bu nottaki tüm sayılar `npm run verify` çıktısıyla birebir uyumludur.

## 1. Ölçü birimleri ve bakır

| Büyüklük | Bağıntı / değer | Doğrulama |
|---|---|---|
| 1 oz bakır (1 ft² alana yayılmış) | 1,37 mil × 25,4 = **34,8 µm ≈ 35 µm** | `1 oz bakır kalınlığı` |
| 2 oz bakır | ≈ **70 µm** | `2 oz kalınlık 70 µm` |
| 1 mil | **25,4 µm** | `1 mil (µm)` |
| Standart kart kalınlığı | **1,6 mm = 62,99 mil** | `1,6 mm kaç mil` |
| Bakır özdirenci (20 °C) | ρ ≈ 1,72×10⁻⁸ Ω·m | kaynak: temel malzeme tabloları |
| 1 oz bakır levha direnci | R□ = ρ/t = 1,72×10⁻⁸ / 35×10⁻⁶ = **0,491 mΩ/kare** | `1 oz levha direnci` |
| 0,20 mm × 100 mm iz (1 oz) | R = ρL/(w·t) = **0,2457 Ω**; 0,5 A'da **122,9 mV** | `0,20 mm iz 100 mm direnç`, `… gerilim düşümü` |
| 1,6 mm, 0,3 mm via, 25 µm kaplama | R = ρL/(π d t) = **1,168 mΩ** | `Tek via direnci` |

Kaynaklar: IPC-2221B (bakır ağırlığı/iletken kesiti), temel elektromanyetik ders kitapları (Bogatin 2018; Johnson & Graham 1993), standart bakır özdirenci tabloları.

## 2. Dielektrik: FR-4 ve kayıp

FR-4 bir reçete değil, alev geciktirici cam elyafı–epoksi laminat sınıfıdır. Tipik değerler `Dk (εr) ≈ 4,2–4,5` ve `Df (tanδ) ≈ 0,015–0,02` aralığındadır; üretici ve frekansa göre değişir ([JLCPCB FR-4](https://jlcpcb.com/pcb-fabrication/fr4-pcb), [Isola FR408 veri sayfası](http://www.isola-group.com/wp-content/uploads/New-Low-Dielectric-Constant-High-Tg-Printed-Circuitry-Substrates.pdf)). Standart Tg 130–140 °C, yüksek Tg 170–180 °C üzeridir.

Homojen dielektrikte zayıflama:

```
α_d [dB/m] = 8,686 · π f √εr · tanδ / c
α_d [dB/in] = α_d [dB/m] · 0,0254
```

- `f = 5 GHz, εr = 4,3, tanδ = 0,02` → **18,88 dB/m = 0,479 dB/inç**
- 10 GHz → **0,959 dB/inç**, 20 GHz → **1,92 dB/inç** (kayıp ∝ frekans)
- Aynı koşulda düşük kayıplı laminat `tanδ = 0,005` → **0,12 dB/inç**

Doğrulama: `Dielektrik zayıflama 5 GHz FR-4`, `… (dB/inç)`, `10 GHz`, `Düşük kayıplı (Df 0,005)`. Sahnelerdeki "≈0,48 / 0,96 / 1,92 dB/inç" değerleri bu hesaptan gelir.

## 3. 50 Ω mikroşerit — IPC-2141 / Wadell ve Hammerstad

Dış katman mikroşeridi için kapanış bağıntısı (IPC-2141A; sıkça Wadell'e atfen):

```
Z0 = 87 / √(εr + 1,41) · ln( 5,98·h / (0,8·w + t) )
εeff = (εr + 1)/2 + (εr − 1)/2 · (1 + 12h/w)^(−1/2)
t_pd = √εeff / c    (ps/mm)
```

Tipik 4 katman: `h = 0,20 mm`, `t = 0,035 mm`, `εr = 4,3`, hedef `Z0 = 50 Ω`:

- İkiye bölme ile çözüm: **w = 0,335 mm**
- Geri koyma: `Z0 = 50,00 Ω`; `εeff = 3,227`; `t_pd = 5,99 ps/mm`
- `h = 1,50 mm` (2 katman core) → **w = 2,796 mm**; `h = 0,18 mm` (6 katman prepreg) → **w = 0,297 mm**

Doğrulama: `4 katman 50 Ω mikroşerit genişliği`, `2 katman …`, `6 katman …`, `Mikroşerit Z₀`, `εeff`, `t_pd`.

**Hammerstad–Jensen 1980 çapraz kontrolü:** sıfır kalınlık kapalı formu, `w/h = 1,675` için `εeff = 3,227` (birebir aynı) ve `Z0 = 54,84 Ω` verir. 35 µm bakır kalınlığı hesaba katılmadığı için sonuç %9,7 yüksektir; sonlu kalınlıkta etkin genişlik artar, kapasite artar ve empedans düşer. Bu fark, ders notundaki "kalın bakırda etkin genişlik biraz artar" uyarısının sayısal kanıtıdır (`Hammerstad çapraz kontrolü`, `Hammerstad εeff çapraz kontrolü`).

**Sınırlar:** IPC-2141 kapanış bağıntısı tipik olarak `0,1 < w/h < 3` ve `1 < εr < 15` aralığında iyi sonuç verir. Dışında 2B alan çözücü veya Hammerstad–Jensen gibi daha ayrıntılı modeller kullanılmalıdır. Üreticinin empedans çözücüsü ve kuplon ölçümü nihai doğrulamadır.

## 4. Stripline ve diferansiyel çift

İki referans düzlemi arasındaki stripline (IPC-2141):

```
Z0 = 60/√εr · ln( 4b / (0,67π(0,8w + t)) )
```

- `b = 0,36 mm`, `t = 0,035 mm`, `εr = 4,3` → 50 Ω için **w = 0,1082 mm** (0,108 mm)
- Geri koyma: **50,00 Ω**; `t_pd = √4,3/c = 6,917 ps/mm`

Kenardan kuplajlı diferansiyel mikroşerit (IPC-2141 yaklaşımı):

```
Zdiff = 2·Z0·( 1 − 0,48·e^(−0,96·s/h) )
```

- `w = 0,25 mm, h = 0,20 mm, εr = 4,3` → tek iz `Z0 = 59,24 Ω`
- `s = 0,15 mm` → **Zdiff = 90,8 Ω** (USB 2.0 HS hedefi 90 Ω)
- `s = 0,24 mm` → **Zdiff = 100,5 Ω** (Ethernet hedefi 100 Ω)
- Lab varsayılanı `w = 0,335 mm, s = 0,15 mm` → **Zdiff = 76,6 Ω**

Doğrulama: `Stripline b 0,36 …`, `Stripline 50 Ω …`, `Diferansiyel Zdiff (w 0,25 · s 0,15)`, `… s 0,24`, `Impedans labı diferansiyel`.

Yansıma katsayısı `Γ = (ZL − Z0)/(ZL + Z0)`: 55 Ω yükte `Γ = 0,0476`; 75 Ω yükte `Γ = 0,20`. Kaynak: Bogatin (2018), Johnson & Graham (1993). `Γ = 0` uyumlu yük; `+1` açık uç; `−1` kısa devre.

## 5. Zamanlama ve uzunluk eşleme

- FR-4 mikroşerit `εeff = 3,227` → `t_pd = 5,99 ps/mm` (≈6 ps/mm)
- FR-4 stripline `εr = 4,3` → `t_pd = 6,92 ps/mm` (≈7 ps/mm)
- 5 mm fark → `Δt = 5 × 5,99 = 29,96 ps` (sahne 30 ps)
- USB 2.0 HS: 480 Mbit/s → `UI = 1/480e6 = 2,083 ns = 2083 ps`
- Stub çentik frekansı: `f = c/(4·L·√εr)`; 2 mm stripline stub (`εr = 4,3`) ≈ 18,1 GHz; 4 mm stub ≈ 9 GHz; 1,2 mm stub ≈ 30,1 GHz.

Doğrulama: `50 mm mikroşerit …` (14,96 nH / 5,99 pF), `5 mm uzunluk farkı skew`, `USB 2.0 HS birim aralığı`.

## 6. Dönüş yolu, çevrim alanı ve gürültü

Model (`src/labs/returnpath.js`): 1,6 mm kartta L1→L4 sinyal viası, via yarıçapı `r = 0,15 mm`, etkin ayrılma `d_eff` (dönüş viası yoksa 30 mm uzaklık; yarık varsa +18 mm dolanma eki). Çevrim alanı `A = d_eff × t_kart` ve çevrim endüktansı:

```
A = d_eff · t          (mm²)
L ≈ (μ0/π) · t · ln(d_eff / r)     (μ0/π = 4×10⁻⁷ H/m)
V_gürültü = L · di/dt
```

| Senaryo | d_eff (mm) | A (mm²) | L (nH) | V (0,22 A/ns) |
|---|---:|---:|---:|---:|
| Dönüş viası `d = 1 mm` | 1 | 1,6 | 1,214 | ≈0,27 V |
| Varsayılan `d = 2 mm` | 2 | 3,2 | 1,658 | 0,365 V |
| Dönüş viası yok | 30 | 48 | 3,391 | ≈0,75 V |
| En kötü: viasız + yarık | 48 | 76,8 | 3,69 | 0,81 V |

Doğrulama: `Dönüş viası d=2 mm …`, `Dönüş viası yok …`, `En kötü durum …`, `İdeal d=1 mm …`, `d=2 mm gürültü …`.

Bu, sahne ve labdaki "çevrim alanı küçülürse endüktans ve gürültü düşer" fiziğinin sayısal modelidir. `μ0/(2π)·ln(d/r)` tipi dönüş yolu endüktansı yaklaşımlarının tam bir alan çözümü olmadığı, oranları ve tasarım eğilimini göstermek için kullanıldığı unutulmamalıdır.

## 7. Güç bütünlüğü (PDN)

```
Z_hedef = ΔV / ΔI = (V_rail · ripple%) / ΔI_step
Z_C(f) = ESR + j( 2πf·ESL − 1/(2πf·C) )
SRF = 1 / (2π√(ESL·C))
```

- 1,0 V çekirdek, %5 dalgalanma (50 mV), 10 A basamak → **Z_hedef = 5,0 mΩ**
- 3,3 V ray, %3 tolerans (99 mV), 2 A basamak → **Z_hedef = 49,5 mΩ**
- 100 nF + 0,5 nH → SRF **22,51 MHz**; 1 µF + 0,7 nH → **6,016 MHz**; 10 µF + 1,0 nH → **1,592 MHz**
- 100 nF tek başına 100 MHz'de |Z| ≈ **0,298 Ω**; 10 µF paralelinde bank 100 MHz'de ≈ **138,5 mΩ**; 10 MHz'de **26,5 mΩ**; 1 MHz'de **16,4 mΩ** (varsayılan bank = 100 nF + 1 µF + 10 µF, ESR/ESL slider değerleriyle).

Bank empedansı paralel bağlantının büyüklüğüdür: `|Z_bank| = 1 / |Σ 1/Z_i|`. Farklı SRF'li kapasiteler paralel antirezonans tepeleri oluşturur; bu yüzden grafikte 10–30 MHz arasında tepe/çukur görülür. Doğrulama: `Hedef empedans …`, `SRF …`, `100 nF |Z| @ 100 MHz`, `… bank …`.

Kaynak: Bogatin (2018), gerçek kapasitör RLC modeli; sahne 05 grafikleri bu modelle çizilir.

## 8. İz akımı ve termal via

IPC-2221 ampirik iz akımı (`I = k·ΔT^0,44·A^0,725`, dış `k = 0,048`, iç `k = 0,024`, A mil²):

- 1,0 mm en, 1 oz, ΔT = 10 °C → dış **2,39 A**, iç **1,196 A**

IPC-2152 daha ayrıntılı bir termal yöntem sunar; dersteki IPC-2221 bağıntısı hızlı ön tasarım içindir ve kalın bakır/çok katman/termal via etkilerini tek başına kapsamaz. Kaynak özeti: [AdvancedPCB](https://www.advancedpcb.com/en-us/tools/trace-width-calculator/).

Termal via:

```
θ_via = L / (k · π · d · t_kaplama)
```

`L = 1,6 mm`, `d = 0,3 mm`, `t = 25 µm`, `k = 385 W/(m·K)` → tek via **176,4 K/W**; 9 paralel via **19,6 K/W**. Varsayılan sahnede yayılım + konveksiyon payı eklenince `θ_ja ≈ 32 K/W`, `Tj = 50 + 2×32 = 114 °C` (sınır 125 °C altında). Sıcak nokta örneği: `Tj = 50 + 2×25 = 100 °C`.

## 9. Sonuç ve sınırlar

- Tüm sayısal bağıntılar `npm run verify` (143 kontrol) ile korunur; laboratuvarlar, sahneler ve doğrulama betiği aynı `src/engine/em.js` ve `src/labs/*.js` fonksiyonlarını kullanır.
- Modeller ön tasarım içindir. Geometri, reçine içeriği, frekans bağımlı Dk/Df, kalınlık toleransları ve üretici süreçleri nedeniyle nihai değerler üreticinin alan çözücüsü ve kuplon/TDR ölçümüyle doğrulanmalıdır.
