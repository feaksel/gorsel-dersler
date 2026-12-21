# Araştırma Notu 01 — Yörünge Mekaniği, Fırlatma, Uzay Ortamı ve CubeSat

Bu not, **Sıfırdan Uyduya** dersinin 00–04 ve 11. bölümlerindeki sayısal değerlerin ve standart ifadelerin arkasındaki kaynakları özetler. Tüm sabitler SI/km birim sistemiyle doğrulanmış, dersin `scripts/verify-numbers.mjs` betiğine sayısal kontroller olarak eklenmiştir.

## 1. Temel sabitler ve yörünge geometrisi

| Büyüklük | Değer | Kaynak / not |
|---|---|---|
| Dünya kütleçekim parametresi μ | 398 600,4418 km³/s² | WGS-84 / EGM |
| Dünya ortalama yarıçapı R⊕ | 6 371,0 km | WGS-84 ortalama |
| Dünya ekvator yarıçapı | 6 378,137 km | WGS-84 (GEO 35 786 km bu yarıçapa göredir) |
| Yıldız günü | 86 164,0905 s (23 sa 56 dk 4 s) | IERS |
| Standart yerçekimi g0 | 9,80665 m/s² | CGPM |
| Işık hızı c | 299 792,458 km/s | Tanım |
| Güneş sabiti S₀ | 1 361 W/m² | NASA/TSI ortalaması |

Dairesel yörüngede merkezcil ivme kütleçekimden gelir:

$$v_c=\sqrt{\frac{\mu}{r}},\qquad T=2\pi\sqrt{\frac{r^3}{\mu}}$$

- 400 km irtifa: r = 6 771 km → v = 7,673 km/s, T = 92,41 dk.
- GPS MEO (20 200 km): r = 26 571 km → v = 3,873 km/s, T = 11,97 sa (~yarı yıldız günü).
- GEO: r ≈ 42 157 km (6 371 + 35 786) → v = 3,075 km/s, T ≈ 23,93 sa. Standart 35 786 km irtifa ekvator yarıçapı 6 378 km ile r = 42 164 km’ye karşılık gelir; ortalama yarıçapla fark ~7 km’dir ve yuvarlanmış değerleri etkilemez.
- Vis-viva: v² = μ(2/r − 1/a); özgül enerji ε = −μ/(2a).
- LEO 200 km’den GEO’ya Hohmann transferi: a_t = 24 364 km, v_p = 10,245 km/s, v_a = 1,597 km/s; Δv₁ = 2,457 km/s, Δv₂ = 1,478 km/s, toplam 3,935 km/s; süre 5,26 sa.
- Molniya benzeri örnek (a = 26 554 km, e = 0,74): r_p = 6 904 km, r_a = 46 204 km, T = 11,96 sa, v_p = 10,02 km/s, v_a = 1,50 km/s.

Kepler denklemi M = E − e sin E, dersin laboratuvarında Newton yinelemesiyle çözülür; testte artık < 10⁻⁸ rad’dır. Gerçek görevlerde J2, Güneş/Ay ve sürükleme bozucuları TLE/SGP4 veya sayısal yörünge yayılımıyla işlenir.

## 2. Fırlatma ve roket denklemi

Tsiolkovski denklemi (ideal, kayıpsız):

$$\Delta v = I_{sp}g_0\ln\frac{m_0}{m_f}$$

- Isp = 350 s → v_e = 3 432,3 m/s; m₀/m_f = 10 → Δv = 7,90 km/s.
- Gerçek LEO fırlatmalarında yerçekimi kaybı ~1,4–2,0 km/s, sürükleme ~0,1–0,2 km/s, yönlendirme ~0,1–0,3 km/s eklenir; toplam ideal ihtiyaç tipik 9,2–9,8 km/s’dir. İki kademeli örnek (Isp 300 s oran 4, Isp 450 s oran 3,5) 9,61 km/s verir.
- Dünya’nın doğuya dönüş hızı: Ω⊕R⊕ = 7,2921159×10⁻⁵ × 6 371 000 ≈ 464,6 m/s (ekvatorda 465,1 m/s); 28,5° enlemde ≈ 408,8 m/s.
- Düzlem değiştirme: Δv ≈ 2v sin(Δi/2); 7,7 km/s hızda 5° için ≈ 0,67 km/s.
- Max-Q: q = ½ρv²; tipik olarak ~10–15 km irtifada tepe yapar. Fairing ~100–110 km’de ayrılır.

## 3. Uzay ortamı

- Işıma dengesi: αS₀ = εσT⁴ (tek yüz ışıyan plaka için) → α/ε = 1 için T = 393,6 K (120,5 °C); α/ε = 0,3 → 291,7 K; α/ε = 3 → 517,9 K. σ = 5,670374419×10⁻⁸ W/(m²K⁴).
- 8 W iç tüketimli, 0,12 m², ε = 0,85 kutu gölgede ≈ 192,9 K (−80 °C) dengelenir; bu, tipik elektronik alt sınırının (−40 °C) altındadır ve ısıtıcı gerektirir.
- Tutulma oranı (silindirik gölge): $f_e=\frac{1}{\pi}\arccos\left(\frac{\sqrt{r^2-R_\oplus^2}}{r\cos\beta}\right)$; 550 km’de β = 0 için %37,2 (T = 95,52 dk → gölge ≈ 35,6 dk, güneşli ≈ 59,9 dk). β ≈ 67° üzerinde tutulma yoktur.
- Van Allen kuşakları: iç kuşak ~1 000–6 000 km, dış kuşak ~13 000–25 000 km; Güney Atlantik Anomalisi’nde iç kuşak LEO irtifasına sarkar. Toplam iyonlaştırıcı doz (TID), tek olay bozulması (SEU) ve latch-up kavramları ECSS-E-ST-10-04C ve NASA el kitaplarıyla uyumludur.
- Atomik oksijen LEO’da 200–800 km’de morötesi ayrışmayla oluşur; ~7,5–8 km/s çarpma hızıyla Kapton ve polimerleri aşındırır. Enkaz yoğunluğu LEO’da en yüksektir; IADC 25 yıl kılavuzu ve FCC’nin 2022 tarihli LEO 5 yıl kuralı görev sonu yörüngeden çıkışı düzenler.

## 4. CubeSat standartları ve güç bütçesi

Cal Poly *CubeSat Design Specification* Rev. 14 (2022) değerleri:

| Boyut | Dış ölçüler | Azami kütle |
|---|---|---|
| 1U | 10 × 10 × 10 cm | 1,33 kg |
| 2U | 10 × 10 × 20 cm | 2,67 kg |
| 3U | 10 × 10 × 34 cm (340,5 mm) | 4,00 kg |
| 6U | 10 × 20 × 30 cm | 12 kg |
| 12U | 20 × 20 × 30 cm sınıfı | ≈ 24 kg (sınıf) |

CDS ayrıca ray geometrisi, kütle merkezi toleransı, çıkış (remove-before-flight) anahtarı, antenlerin fırlatmada katlı kalması ve yüzey kurallarını tanımlar. P-POD (Cal Poly) ve CSD benzeri tüp fırlatıcılar birden çok CubeSat’i taşır ve kapak açılınca yayla saniyede birkaç metre hızla serbest bırakır. 30 Haziran 2003’te fırlatılan DTUsat-1, CUTE-I ve XI-IV ilk CubeSat’lerdir; ITUpSAT1 (2009) Türkiye’nin ilk üniversite uydusudur.

3U güç bütçesi örneği (laboratuvar varsayılanı): A = 0,08 m², η = 0,30, k_ill = 0,55 → P_sa = 1 361 × 0,08 × 0,30 × 0,55 = 17,965 W; 550 km’de T = 95,52 dk, güneşli 59,9 dk → E_üret ≈ 17,95 Wh/yörünge; ortalama yük 3 + 8×0,38 = 6,04 W → E_tüket ≈ 9,62 Wh; marj ≈ +8,33 Wh; tutulma batarya ihtiyacı (DoD %40) ≈ 8,95 Wh → kullanılabilir 12×0,40 = 4,8 Wh yeterlidir.

## 5. Doğrulama

Yukarıdaki tüm değerler `courses/uydu/scripts/verify-numbers.mjs` içinde bağımsız formüllerle denetlenir; lab modülleriyle (`src/labs/orbit.js`, `cubesat.js`) karşılaştırılır. Metin korumaları CubeSat ölçü/kütle ifadelerinin ve 5 yıl deorbit kuralının içerikten düşmesini engeller.
