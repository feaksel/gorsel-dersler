# Araştırma Notu 3 — GNSS Ölçüm Hassasiyeti, DOP ve RTK: Sayıların Denetimi

**Ders bağlantısı:** Bölüm 06–07 · `gnss` laboratuvarı · `src/data/deep/ch06.js`, `ch07.js`
**Doğrulama:** `scripts/verify-numbers.mjs` (ışık hızı ↔ mesafe, L1 dalga boyu, C/A çip uzunluğu, DOP tanımları, RTK hatası)

## 1. Sinyalden mesafeye: üç ayrı ölçek

GNSS alıcısı uydudan gelen elektromanyetik dalganın **varış zamanını** ölçer. Işık hızı `c = 299 792 458 m/s` (tam) olduğundan zaman hatası doğrudan mesafe hatasına dönüşür:

| Zaman hatası | Mesafe hatası |
|---|---|
| 1 ms | 299,792 km ≈ 299,8 km |
| 1 µs | 299,792 m ≈ 299,8 m |
| 1 ns | 0,2998 m ≈ 29,98 cm |
| 0,1 ns | ~3 cm |

GPS L1 taşıyıcısı `f = 1575,42 MHz` → `λ = c/f = 0,190294 m ≈ 19,03 cm`. C/A kod hızı `1,023 Mcps` → çip uzunluğu `c / 1,023×10⁶ = 293,052 m`; 1023 çipli kod `1023 / 1,023×10⁶ = 1,000 ms` sürer. Bu yüzden:

- **Kod ölçümü (pseudorange):** çip içi çözünürlük ~%1 → metre mertebesi; gürültü ≈ 0,3–3 m (UERE).
- **Taşıyıcı faz (carrier phase):** dalga boyunun ~%1'i → milimetre mertebesi; ancak tamsayı dalga sayısı `N` belirsizliği (belirsizlik çözümü) ve döngü kayması (cycle slip) vardır.
- **Doppler:** taşıyıcı frekans kayması üzerinden hız (m/s) ölçümü; `Δf = (v_r/λ)`.

Ders animasyonlarında kod korelasyonu 1,023 Mchip/s zaman ekseninde çizilir; korelasyon tepesi hizalama gecikmesini, taşıyıcı faz ise 19 cm'lik dalga boyunu vurgular.

## 2. Sözde mesafe denklemi ve konum çözümü

```
ρ(i) = ‖s(i) − p‖ + c·δt + ε(i)
```

Burada `s(i)` uydunun ECEF konumu, `p` alıcı konumu, `δt` alıcı saat sapmasıdır. Dört uydu → dört bilinmeyen (`x, y, z, c·δt`). Doğrusallaştırılmış sistem:

```
Δρ = H Δx,   H satırı: [ −u_x, −u_y, −u_z, 1 ],   u = (s − p)/‖s − p‖
Δx = (HᵀH)⁻¹ Hᵀ Δρ          (yinelemeli en küçük kareler)
Q = (HᵀH)⁻¹                 (konum kovaryansı, σ_URA = 1 m için)
```

`gnss` laboratuvarı bu çözümü gerçekten iterasyonla hesaplar; `H` matrisinden `Q`'yu çıkarır ve `HDOP = √(Q_EE + Q_NN)`, `VDOP = √Q_UU`, `PDOP = √(Q_EE + Q_NN + Q_UU)`, `GDOP = √iz(Q)` değerlerini gösterir.

## 3. DOP: uydu geometrisi ne kadar iyi?

DOP (Dilution of Precision) yalnızca uydu geometrisine bağlıdır; ölçüm gürültüsünü büyütür:

```
σ_h ≈ UERE × HDOP,   σ_v ≈ UERE × VDOP,   σ_3B ≈ UERE × PDOP
```

- İyi dağılmış uydular (gökyüzüne eşit yayılmış): HDOP ≈ 1–1,5
- Kümelenmiş uydular (aynı yöne sıkışmış): HDOP birkaç kat artar, yatay kovaryans elipsi uzar
- Yüksek yükseklik maskesi veya kentsel engelleme: görünür uydu sayısı düşer, DOP büyür

Laboratuvarda "İyi geometri" senaryosunda (10/10 uydu) HDOP ≈ 1,14; "Kümelenmiş" senaryoya geçildiğinde aynı ölçüm gürültüsünde HDOP belirgin biçimde yükselir ve elips uzar. Bu, "daha çok uydu her zaman daha iyi değildir; geometri belirleyicidir" dersinin sayısal kanıtıdır.

## 4. Hata kaynakları ve düzeltmeler

| Kaynak | Tipik büyüklük | Özellik |
|---|---|---|
| Uydu saati + efemeris | ~1–2 m (SPS UERE'nin parçası) | Yavaş değişir; yayın efemerisi ile düzeltilir |
| İyonosfer | Gündüz/ufukta 5–15 m, gece daha az | Frekans bağımlı (`∝ 1/f²`); L1+L2/L5 iyonosfersiz kombinasyon `ρ_IF = (f₁²ρ₁ − f₂²ρ₂)/(f₁² − f₂²)` |
| Troposfer | Zenitte ~2,3 m, düşük elevasyonda 10+ m | Saatlik/kuru + ıslak modellerle azaltılır |
| Çoklu yol (multipath) | Kentsel ortamda 1–10+ m | Yansıyan sinyal; alıcı anteni ve ağırlıklandırma ile azaltılır |
| Alıcı gürültüsü | ~0,1–1 m | Kod ölçümünde baskın |

### Diferansiyel düzeltmeler

- **DGPS:** kod düzeltmesi `Δρ = ρ_ölçülen − ρ_bilinen` (bazda); rover'a yayınlanır → metre altı doğruluk.
- **RTK:** baz ve rover aynı uydular için **taşıyıcı faz** ölçer. Çift fark:
  `Φ_AB^i = (φ_A^i − φ_B^i) − (φ_A^j − φ_B^j)`
  alıcı saati, uydu saati ve çoğu atmosferik hata ortak modda silinir; geriye tamsayı belirsizlikler `N` ve küçük artık kalır. LAMBDA (Teunissen, 1995) tamsayı ızgara aramasıyla `N` çözülür:
  - **Float çözüm:** belirsizlik tamsayıya bağlanmamış → desimetre (0,2–1 m)
  - **Fixed çözüm:** `N` doğru sabitlenmiş → `σ ≈ 1 cm + 1 ppm·d`
    - 10 km baz → 1 cm + 1 cm = 2 cm
    - 30 km baz → 1 cm + 3 cm = 4 cm
  - 20 km üzerinde atmosferik ayrışma ve uydu geometrisi sabitleme süresini uzatır (saniyeler → dakikalar); ağ RTK (CORS/VRS) tek bazın menzilini ülke ölçeğine yayar.
- **PPP:** tek alıcı, hassas yörünge/saat (IGS) + taşıyıcı faz ve atmosfer modelleriyle cm–dm; yakınsama dakikalar–onlarca dakika.
- **SBAS:** jeostasyoner uydular üzerinden bütünlük ve düzeltme (WAAS/EGNOS/MSAS/GAGAN); havacılıkta LPV yaklaşmaları için tasarlanmıştır.

## 5. Çoklu takımyıldız ve bütünlük

GPS (31+ uydu), GLONASS (~24), Galileo (30'a yakın), BeiDou ve bölgesel QZSS/NavIC birlikte kullanıldığında görünür uydu sayısı artar, DOP iyileşir ve kentsel kanyonlarda kesintisizlik sağlanır. Bunun bedeli: takımyıldızlar arası saat/koordinat farkları (ISB/ISC), farklı sinyal yapıları ve bütünlük (integrity) yönetimidir. Havacılıkta SBAS/GBAS ve RAIM/ARAIM ile yanıltma (spoofing), karıştırma (jamming) ve yanlış uydu yayınlarına karşı koruma hedeflenir.

## 6. Doğrulanmış sayılar (özet)

| İddia | Hesap | Sonuç |
|---|---|---|
| 1 ms zaman hatası | `c × 10⁻³` | 299,792 km |
| 1 µs zaman hatası | `c × 10⁻⁶` | 299,792 m |
| 1 ns zaman hatası | `c × 10⁻⁹` | 29,98 cm |
| L1 dalga boyu | `c / 1575,42 MHz` | 0,1903 m |
| C/A çip uzunluğu | `c / 1,023 Mcps` | 293,05 m |
| C/A kod süresi | `1023 / 1,023 Mcps` | 1,000 ms |
| RTK 10 km | `1 cm + 1 ppm × 10 km` | 2 cm |
| RTK 30 km | `1 cm + 1 ppm × 30 km` | 4 cm |

## 7. Kaynaklar

- IS-GPS-200, *NAVSTAR GPS Space Segment / Navigation User Segment Interfaces*.
- European Union, *Galileo Open Service Signal-In-Space Interface Control Document (OS-SIS-ICD)*.
- P. Misra & P. Enge, *Global Positioning System: Signals, Measurements, and Performance*, 2. baskı, Ganga-Jamuna Press, 2011.
- E. D. Kaplan & C. J. Hegarty, *Understanding GPS/GNSS: Principles and Applications*, 3. baskı, Artech House, 2017.
- RTCM SC-104, *RTCM Standard 10403.x*.
- P. J. G. Teunissen, “The least-squares ambiguity decorrelation adjustment…”, *Journal of Geodesy*, 70:65–82, 1995.
- ICAO Doc 9613, *Performance-Based Navigation (PBN) Manual*; RTCA DO-229 / DO-384.
