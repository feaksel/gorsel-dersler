# Araştırma Notu 01 — Ölçüm Standartları, İzlenebilirlik ve Belirsizlik

**Ders:** Sıfırdan Ölçüme — Osiloskoptan VNA'ya (`courses/olcum`)
**Kapsam:** Bölüm 00, 10, 12 ve ilgili laboratuvar (Belirsizlik Bütçesi Kurucu)
**Durum:** Doğrulanmış araştırma özeti — 2026-12-18

## 1. Ölçümün üç bileşeni ve temel kavramlar

Bir ölçüm sonucu; sayı, birim ve ölçüm belirsizliğinden oluşur. VIM (International Vocabulary of Metrology, JCGM 200:2012) ölçümü “bir veya daha fazla büyüklük değerinin deneysel olarak elde edilmesi süreci” olarak tanımlar. Hata, ölçülen değer eksi referans değerdir; sistematik hata düzeltmeyle giderilebilirken rastgele hata tekrar sayısı ve istatistikle azaltılır. Doğruluk (trueness) ortalamanın referansa yakınlığı, kesinlik (precision) ise tekrarların birbirine yakınlığıdır.

Ders içindeki örneklerde:
- `10,120 V` okunan bir cihaz için referans `10,000 V` ise hata `+0,120 V = +120 mV`, bağıl hata `%1,20`, düzeltme `−0,120 V` alınır.
- Beş ölçümden (`9,98; 10,02; 10,00; 9,99; 10,01 V`) örneklem standart sapması `s ≈ 0,01581 V`, ortalamanın standart belirsizliği `s/√5 ≈ 0,00707 V` hesaplanır.

## 2. İzlenebilirlik ve ISO/IEC 17025:2017

İzlenebilirlik; ölçüm sonucunun, her biri belirlenmiş belirsizlikle raporlanan ve kesintisiz bir karşılaştırma zinciriyle Uluslararası Birimler Sistemi (SI) temel birimlerine bağlanan özelliğidir. Tipik zincir: SI tanımları → ulusal metroloji enstitüsü (NMI) referansları → akredite kalibrasyon laboratuvarı → çalışma standardı → ölçü aleti (DUT).

ISO/IEC 17025:2017, test ve kalibrasyon laboratuvarlarının yeterliliğini, tarafsızlığını ve tutarlı çalışmasını düzenler. Kalibrasyon bir **karşılaştırma** ve belgeleme işlemidir; cihazın ayarlanması (adjustment) ayrı bir işlemdir. Sertifikada ölçüm sonucu, düzeltme, genişletilmiş belirsizlik ve kapsama katsayısı birlikte raporlanır.

## 3. GUM belirsizlik bütçesi

JCGM 100:2008 (GUM) çerçevesinde:
- **A tipi değerlendirme:** tekrarlı ölçümlerden istatistiksel olarak kestirilir (`u = s/√n`).
- **B tipi değerlendirme:** sertifika, üretici belirtimi, çözünürlük, sıcaklık katsayısı gibi bilgilerden kestirilir.
- **Dikdörtgen dağılım:** yarım genişliği `a` olan belirtim için `u = a/√3`.
- **Üçgen dağılım:** `u = a/√6`.
- **Duyarlılık katsayısı:** `c_i = ∂f/∂x_i`; bağımsız katkılar `u_c = √(Σ (c_i u_i)²)` ile birleştirilir.
- **Genişletilmiş belirsizlik:** `U = k·u_c`; normal dağılımda `k = 2` yaklaşık `%95` kapsama sağlar.

### Doğrulanan varsayılan bütçe (10 V ölçümü)

| Katkı | Yarım genişlik a | Dağılım | Standart belirsizlik u |
|---|---:|---|---:|
| Kazanç hatası | 50 mV | dikdörtgen | 28,8675 mV |
| Doğrusallık | 20 mV | dikdörtgen | 11,5470 mV |
| Sıcaklık | 10 mV | dikdörtgen | 5,7735 mV |
| Çözünürlük | 0,5 mV | dikdörtgen | 0,2887 mV |
| Kalibrasyon referansı (`U=0,20 mV, k=2`) | — | normal | 0,1000 mV |

Kareler toplamı: `833,33 + 133,33 + 33,33 + 0,0833 + 0,01 = 1000,09 mV²`; `u_c = 31,623 mV`; `U = 2u_c = 63,246 mV ≈ 63,25 mV`. Baskın katkı kazanç hatasıdır (`%83,3`).

### DMM doğruluk belirtiminden hata bütçesi örneği

6,5 haneli DMM, 10 V aralığında 1 yıllık doğruluk `±(%0,0035 okuma + %0,0005 aralık)`:
- Okuma terimi: `0,0035% × 10 V = 0,35 mV`
- Aralık terimi: `0,0005% × 10 V = 0,05 mV`
- Toplam yarım genişlik `a = 0,40 mV`; dikdörtgen dağılımda `u_DMM = 0,40/√3 = 0,2309 mV`.
- Kalibrasyon sertifikası `U_cal = 0,05 mV (k=2)` → `u_cal = 0,025 mV`.
- `u_c = √(0,2309² + 0,025²) = 0,2323 mV`; `U = 2u_c = 0,4646 mV ≈ 0,46 mV`.
- Sonuç: `10,00000 V ± 0,00046 V (k=2)`.

## 4. Karar kuralı: ILAC-G8

ILAC-G8:09/2019, ölçüm belirsizliği varken uygunluk beyanı için iki temel yaklaşımı ayırır:
- **Basit kabul (simple acceptance):** `|hata| ≤ T` koşuluna bakılır; belirsizlik ihmal edilir (veya ayrıca raporlanır).
- **Koruma bantlı kabul (guard band):** kabul bölgesi `T − w` (genellikle `w = U`) kadar daraltılır. `T = ±1,0 mV`, `e = +0,60 mV`, `U = 0,46 mV` için kabul sınırı `0,54 mV` olur; `0,60 > 0,54` olduğundan sonuç belirsiz bölgededir ve uygunluk iddia edilemez.

Karar kuralı, ölçüm öncesinde belirlenmeli ve raporda açıkça yazılmalıdır.

## 5. Kalibrasyon aralığı

Aralık seçimi; drift, kullanım yoğunluğu, sıcaklık/nem koşulları ve geçmiş kalibrasyon verilerine dayanır. Aylık `0,1 mV` kayma gösteren bir cihaz için `±1,0 mV` tolerans salt drift ile 10 ayda dolar; `U = 0,46 mV` belirsizlik için güvenli sınır `0,54 mV` olup `5,4` aya karşılık gelir. Bu nedenle 5–8 ay aralığı daha güvenli, 12 ay ise risklidir.

## Kaynaklar
- JCGM 100:2008, *Evaluation of measurement data — Guide to the expression of uncertainty in measurement (GUM)*.
- JCGM 200:2012, *International Vocabulary of Metrology (VIM)*.
- ISO/IEC 17025:2017, *General requirements for the competence of testing and calibration laboratories*.
- ILAC-G8:09/2019, *Guidelines on Decision Rules and Statements of Conformity*.
- NIST Technical Note 1297, *Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results*.
- BIPM, *The International System of Units (SI Brochure)*, 9th edition, 2019.
