# Araştırma Paketi 2 — Gemi Radarları, Ufuk Fiziği ve Dünya Örnekleri

## 1. Radar ufku ve yayılma
- Standart atmosfer kırılması (k ≈ 4/3, R_E' ≈ 8493 km): `d_km ≈ 4,12 (√h_r + √h_t)`, yükseklikler metre.
- Kırılmasız geometrik ufuk: `3,57 (√h_r + √h_t)`.
- 30 m direk + 10 m hedef → **35,6 km**; gemi kendi ufku **22,6 km**; 30 m + 100 m → 63,8 km; 30 m + 10 km → 434,6 km.
- Sonuç: 400 km enstrümantasyon menzilli bir radar bile 10 m’de uçan seyir füzesini ~36 km’de görür. Denizde ufuk ötesi görüş için uçan platform, uydu veya ağ üzerinden iz paylaşımı gerekir.
- Atmosferik kanal (ducting): sıcaklık/nem terselmesi ışını deniz yüzeyine hapsederek menzili olağanüstü uzatabilir; tersi koşullarda kısalır.

## 2. Gemi radar süiti (görev paylaşımı)
- **Uzun menzil / hacim araması:** L veya S-bandı, dönen veya 4 yüzeyli büyük AESA (SMART-L, S1850M, SPY-1/6, CENK 300/400-N, ÇAFRAD UMR, NS200, MF-STAR, Sea Fire).
- **Çok fonksiyonlu arama-takip:** S/X-bandı sabit yüzeyli AESA (SPY-6, APAR, Sea Fire, MF-STAR, ÇAFRAD ÇFR, ÇAFRAD METE).
- **Yüzey / ufuk araması:** X-bandı dönen AESA / LPI (ALPER, Scanter, SMART-S Mk2 yüzey modu).
- **Atış kontrol (FCR):** X/Ku/Ka bant, monopulse, yüksek güncelleme; EO paketi ile füzyon (AKREP, SPG-9? vb.).
- **Aydınlatma:** X-bandı CW, yarı aktif füze güdümü (AKREP-NI, AYR).
- **IFF:** STANAG 4193 Mod 1/2/3/C/S/5, dönmeyen AESA anten (ÇAFRAD IFF, CENK 700-N-SSR).
- **CMS:** ADVENT (HAVELSAN), Aegis, vb. — iz füzyonu, tehdit değerlendirme, silah atama.

## 3. Çok yollu girişim ve deniz clutter’ı
- Direkt + denizden yansıyan ışın girişimi: `ΔR ≈ 2 h_r sinθ`; lob/çukur deseni `cos²(2π h_r sinθ / λ)` (yaklaşık). X-bandında loblar çok sık (λ=3,16 cm, h=30 m → aralık ~0,03°); S-bandında (~0,1°). Frekans çeşitleme ve çoklu frekans lob sönümüne karşı kullanılır.
- Deniz clutter’ı: rüzgâr, dalga yüksekliği, geliş açısı, polarizasyon ve frekansa bağlı; sea spike’lar kısa süreli parlak yankılar; dar hüzme + yüksek menzil çözünürlüğü hücre alanını küçültür; MTD/CFAR ve EO/IRST füzyonu alçak hedef tespitinde kritik.
- Yüksek PRF + uzun CPI: alçak hızlı hedefin Doppler’ini görünür kılar; menzil belirsizliği çoklu PRF ile çözülür.

## 4. Dönen yüzey mi, dört sabit yüzey mi?
| Kriter | Dönen AESA (1 yüz) | Sabit AESA (3–4 yüz) |
|---|---|---|
| Kapsama | 360° mekanik + elektronik sektör | 360° kesintisiz, her yüz ~90° |
| Güncelleme | Tur süresiyle sınırlı (örn. 30 rpm → 2 s) | Çok sık; öncelikli hedefe hüzme ayırma |
| Modül / maliyet | 1× (verimli) | 3–4× (pahalı, ağır, güç yoğun) |
| Çoklu görev | Sınırlı zaman paylaşımı | Arama + takip + güdüm eşzamanlı |
| Örnek | CENK 300/400-N, NS200, SMART-S Mk2, Sampson | SPY-1/6, APAR, Sea Fire, MF-STAR, ÇAFRAD, ÇAFRAD METE |

## 5. Dünya örnekleri (açık kaynak / üretici verileri, seçilmiş)
- **AN/SPY-1D(V):** S-bandı, 4 sabit yüzey, PESA; Aegis’in klâsik radarı.
- **AN/SPY-6(V)1:** S-bandı, 4 sabit yüzey, AESA; yüz başına 37 RMA (Radar Modular Assembly); DDG 51 Flight III. ABD Deniz Kuvvetleri “SPY+16 dB” hassasiyet beyan ediyor; V2: 9 RMA dönen, V3: 3 yüz × 9 RMA, V4: 4 yüz × 24 RMA (Flight IIA modernizasyonu).
- **Sampson:** S-bandı, 2 yüzeyli dönen AESA; Type 45 / Sea Viper; üretici/açık kaynak ~400 km tespit ve yüzlerce iz iddiası.
- **EMPAR:** C-bandı, tek yüzey dönen PESA; Horizon sınıfı / PAAMS, ASTER güdümü.
- **Sea Fire:** S-bandı, 4 sabit yüzeyli tam dijital AESA (Thales); 300+ km hava kapsaması, 800+ iz, 90°’ye kadar irtifa (üretici).
- **APAR:** X-bandı, 4 sabit yüzeyli AESA; Hollanda/Almanya fırkateynleri.
- **MF-STAR (ELM-2248):** S-bandı, 4 yüzeyli dijital AESA (IAI/ELTA); korvet sürümü 250+ km, fırkateyn sürümü 450+ km (üretici veri sayfası).
- **NS200:** S-bandı AESA, dönen çift eksen çoklu hüzme; 400 km’ye kadar (Thales).
- **Kronos:** C/X-bandı AESA, dönen veya 4 sabit yüzey (Leonardo).
- **SMART-S Mk2:** S-bandı dönen çok hüzmeli 3D; Thales tasarımı, ASELSAN tarafından da üretilir.

## 6. Türkiye’ye özel sistem notları (ayrıntı için Araştırma Paketi 3)
- CENK 400-N: S-bandı GaN 2 eksen AESA, 30 rpm, TCG İstanbul’un ana arama radarı.
- ÇAFRAD: UMR (S, 450 km, >2000 iz) + ÇFR (X, 150 km, >1000 iz) + AYR (X, 150 km) + IFF (450 km); TCG Göksu 2018 ESSM canlı atışı; TF-2000; ÇAFRAD METE 4 panelli X-bandı türev.
- AKREP 300-N + AKREP-NI: X+Ka atış kontrol (120 km, CW aydınlatma) + X CW aydınlatma (150 km, ESSM).
- ALPER 200-N: TCG İstanbul’da darbeli LPI yüzey radarı.
