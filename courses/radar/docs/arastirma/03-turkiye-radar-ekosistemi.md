# Araştırma Paketi 3 — Türkiye Radar Ekosistemi (CENK, ÇAFRAD, AKREP ve Diğerleri)

> Tüm değerler ASELSAN resmî ürün sayfaları/broşürleri ve ASELSAN 2025 Faaliyet Raporu’ndan; platform/entegrasyon ve tarihçe bilgileri açıkça basın kaynaklarından derlenmiştir. Üretici değerleri beyandır, ±%10 tolerans içerir; kamuya açıklanmayan parametreler için tahmin yapılmamıştır.

## 1. Kurumsal çerçeve
- ASELSAN (1975), TSK Güçlendirme Vakfı’na bağlı; radar faaliyetleri 1991’de Savunma Sanayi İcra Komitesi kararıyla kurumsallaştı (Radar Teknoloji Merkezi).
- REHİS: Radar ve Elektronik Harp Sistemleri iş kolu.
- Ekosistem: HAVELSAN (ADVENT CMS ve komuta kontrol), STM (gemi tasarım/entegrasyon), ROKETSAN (füzeler), SSB, TÜBİTAK ve üniversiteler.

## 2. CENK ailesi (dönen 4D deniz gözetleme radarları)
| Model | Bant | Menzil | İrtifa / dönüş | İz / ağırlık / soğutma |
|---|---|---|---|---|
| CENK 200-N | X | 100 km etkin | 70° · 15/30/60 rpm | 200 iz · <450 kg · hava |
| CENK 300-N | S | (web sayfasında yayımlanmadı) | 70° · 30 rpm | 1000 iz · <900 kg · sıvı |
| CENK 400-N | S · GaN | 400 km enstr.* · >160 km avcı* | 70° (izlemede 80°*) · 30 rpm · 360° mek. + ~100° elektronik | 1000 iz (sayfa) / >500 (2022 broşürü) · <1,8 t · sıvı |
| CENK 500-N | X | 150 km enstr. | 2D AESA, hacim + ufuk araması | >1000 iz · GaN |
| CENK 600-N | S | 450 km enstr. | 2D AESA, uzun menzil hacim | >2000 iz · GaN |
| CENK 700-N-SSR | IFF | 450 km | dönmeyen aktif faz dizili IFF | STANAG 4193 Mod 1/2/3/C/S/5 |

\* 2022 tarihli `CENK_ENG.pdf` broşürü. “CENK-S” adı basında CENK 400-N için kullanılmıştır; “CENK” bazen aile adı, bazen 400-N için kullanılır. Basında MAR-D adıyla anılan X-bandı radarın CENK 200-N ailesine evrildiği belirtilir (basın).

## 3. ÇAFRAD süiti
| Alt sistem | Bant | Görev | Menzil / kapasite |
|---|---|---|---|
| UMR | S | Uzun menzilli hacim araması, hava/suüstü tespit-takip-sınıflandırma | 450 km · >2000 iz |
| ÇFR | X | Hacim + ufuk hattı araması, sea-skimmer, hassas çoklu takip | 150 km · >1000 iz |
| AYR | X | Yarı aktif füze güdümü için aydınlatma | 150 km |
| IFF | — | Dönmeyen aktif faz dizili IFF, STANAG 4193 Mod 1/2/3/C/S/5 | 450 km |

- GaN tabanlı AESA; tek direkte toplanabilir veya gövdeye dağıtık yerleştirilebilir.
- **Faz-1:** 2012 SSİK kararı (basın); tek yüzeyli ÇFR-1 ve AYR-1 (GaAs T/R modülleri ile) 2018’de TCG Göksu (F-497) helikopter pistine yerleştirildi; Aralık 2018’de TUSAŞ ŞİMŞEK yüksek hızlı hedef uçağına karşı ESSM canlı atışı başarılı oldu (SavunmaSanayiST, KURE, Defence Turkey).
- **Faz-2 / TF-2000:** çok yüzlü sürümler ve UMR; seri üretimde GaN T/R modüllerine geçiş. TF-2000’in 2024–2025 tanıtılan tasarımlarında radar yerleşimi değişti (UMR gövde çevresine, ÇFR ana direğe); nihai konfigürasyon resmî kaynaklara bağlı.
- **ÇAFRAD METE (03.2026 broşürü):** 4 sabit panelli X-bandı 4D çok fonksiyonlu AESA; 360°, 70° irtifa, ±25° yalpa / ±10° baş-kıç vurma stabilizasyonu, monopulse, >1000 iz, 3 eşzamanlı ateş kontrol penceresi, gemi topu ateş desteği, füze güdümü, karıştırıcı tespiti, “en az karıştırılan frekans”, zarif bozulma. (Basında IDEF 2025’te tanıtılan “CENK 4D 2-Axis AESA Multifunctional Radar” ile ilişkilendirilebilir; broşür dosya adı `cenk-350-n`.)

## 4. AKREP ailesi
| Model | Ortam | Bant / menzil | Özellikler |
|---|---|---|---|
| AKREP 100-G | Kara | bant yayımlanmadı | 3B arama/takip, monopulse + darbe sıkıştırma, hareket hâlinde; KORKUT 35 mm; −32…+44 °C; MIL-STD-810G; KALKAN 050/100-G entegrasyonu |
| AKREP 100-N | Deniz | Ku · 30 km | katı hal PA, zarif bozulma, EO paketi (IR + gündüz + lazer), RF/EO füzyon, pasif takip, CMS slave tracking; GÖKDENİZ / ADKG |
| AKREP 300-N | Deniz | X+Ka · 120 km | çift monopulse reflektör (Cassegrain) anten, X-bandı CW aydınlatma (ESSM), EO paketi, yüksek manevralı hedef takibi; TCG İstanbul / İstif sınıfı |
| AKREP-NI (100-NI) | Deniz | X CW · 150 km | FCR’ye entegre aydınlatma radarı; ESSM tüm modları; ilk olarak TCG İstanbul’da (MİLGEM-5) |
| AKREP 1000-G | Kara | AESA | Çok fonksiyonlu atış kontrol radarı (ÇFAKR); döner/durağan; arama + hassas takip |

## 5. ALPER ailesi (LPI)
| Model | Platform | Dalga biçimi | Menzil / özellik |
|---|---|---|---|
| ALPER 100-N | Su üstü | X-bandı FMCW, frekans atlama | 36 NM etkin; 1 mW–1 W; 12/24/36 NM modları |
| ALPER 200-N | Su üstü | Darbeli LPI, frekans atlama | TCG İstanbul’da entegre (katalog) |
| ALPER 210-N | Denizaltı direği | Özel darbeli LPI, frekans atlama | 48 NM; 15 m çözünürlük; 1–200 W; 100 iz ARPA; (W)AIS; 60 bar anten seçeneği |
| DALYAN | Denizaltı (miras) | LPI | ALPER 210-N’nin öncüsü (Microwave Journal 2012) |

## 6. Hava ve kara radarları
- **MURAD 100-A:** GaN AESA burun radarı; çevik elektronik hüzme, alt dizi seviyesinde dijital hüzmeleme, zaman paylaşımlı hava-hava/hava-yer; BVR füze güdümü, all-aspect/high-aspect arama, çoklu hedef takibi, hava durumu; strip-map/spot SAR, GMTI/GMTT, yer haritalama, hava-yer mesafe ölçümü. 2025 raporu: F-16 Özgür’de GÖKDOĞAN ile test; Bayraktar Kızılelma’da radar güdümlü BVR atışı.
- **ALP 100-G:** S-bandı AESA, orta/uzun menzil (>100 NM), 8×8 mobil, Mode 5/S IFF, C-RAM tespit/uyarı, iki operatörle ~15 dk kurulum.
- **ALP 300-G:** S-bandı AESA + sayısal hüzmeleme; hava soluyan, balistik, anti-radyasyon füzesi ve düşük RKA hedefler; 10 t sınıfı araçlar, C-130/A400M ile nakil, 30 dk konuşlanma, 3000 sa MTBCF, %99,9 kullanılabilirlik, 30 dk MTTR, entegre Mode 5 IFF, frekans/zaman atlama, jammer strobe/nulling, SLB.
- **ALP 500-G:** Sabit konuşlanmalı en uzun menzilli S-bandı erken ihbar radarı (SEİRS).
- **KALKAN 100-G:** X-bandı, 70+ km etkin, çok hüzmeli aktif faz dizili mobil arama radarı; 3B iz, entegre IFF, CRAM ve AKREP 100-G entegrasyonu; MIL-STD-810G; anten 1700×700×1000 mm.
- **KALKAN 050-G:** Kompakt, hareketli parçası olmayan AESA hava savunma radarı; AKREP 100-G uyumlu. **KALKAN 200-G / 400-G / KALKAN-II** aile üyeleri.
- **Diğer:** FULMAR 200-A/500-A (SAR/gözetleme), SERDAR 100-Co (kıyı), ACAR 100/300/400-G (kara gözetleme), STR 400-G/700-G (silah yer tespiti), HTRS 100 (hava trafik), YENER 100-G (mayın tespiti).

## 7. Platformlar ve ihracat
- **TCG İstanbul (F-515), İstif sınıfı:** 19 Ocak 2024 teslim; CENK 400-N, AKREP 300-N (2×), ALPER 200-N, AKREP-NI (AYDIN), ADVENT CMS, MİDLAS/HİSAR-D, GÖKDENİZ, ATMACA. (STM, basın)
- **Barbaros sınıfı MLU:** TCG Oruçreis’te CENK 200-N + AKREP 300 (basın, Janes/Naval News).
- **TF-2000:** ÇAFRAD ana sensörü; AESA süiti + EW + lazer silahı vb. planlanıyor.
- **İhracat (2025 Faaliyet Raporu):** CENK 200-N ilk ihracat teslimatı; ALP 100-G ve ALP 300-G ilk uluslararası satışları; AKREP 100-G ilk ihracatı; MURAD/FULMAR için ihracat görüşmeleri. Basın: Endonezya, Malezya, Romanya örnekleri (sözleşme ayrıntıları resmî kaynakla doğrulanmalı).

## 8. Okuma kılavuzu
- Menzil türleri: enstrümantasyon (sistem ölçüm sınırı), etkin (üretici tanımlı hedef/koşul), tespit (RKA, ortam, P_d/P_fa’ya bağlı).
- İz kapasitesi ≠ eşzamanlı angajman sayısı; angajman silah/ateş kontrol kanalıyla sınırlıdır.
- Broşür tarihi, sürüm ve ±%10 tolerans; yayımlanmayan güç/kazanç/modül sayısı için “yayımlanmamış” demek gerekir.
