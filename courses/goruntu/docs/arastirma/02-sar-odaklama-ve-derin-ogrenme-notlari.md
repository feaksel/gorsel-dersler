# Araştırma Notu 2 — Morfoloji, Segmentasyon, SAR ve Derin Öğrenme Doğrulamaları

Bu not, 06–12. bölümlerin teknik iddialarını, laboratuvar uygulamalarını ve sayısal doğrulama dayanaklarını özetler.

## 1. Morfoloji ve uzaklık dönüşümü

- İkili erozyon `A⊖B={z | B_z⊆A}`, genişleme `A⊕B={z | B̂_z∩A≠∅}`.
- Dualite: `(A⊕B)^c = A^c ⊖ B̂`. Uygulamada `erodeMask` sınır dışını nesne dışı saydığı için bu eşitlik görüntü iç bölgesinde (1…N−2) birebir doğrulanır; ders sahnesi ve `verify-numbers.mjs` bu iç bölge üzerinden test eder.
- Açma `(A⊖B)⊕B`, kapama `(A⊕B)⊖B` idempotenttir. Sentetik hücre maskesinde (16 leke, 5 delik) açma leke sayısını, kapama delikleri temizler; bağlı bileşen sayıları `labelComponents` ile ölçülür.
- Uzaklık dönüşümü: 3-4 şamfer iki geçiş; yarıçapı 14 px diskte merkez değeri ≈14 (tolerans 1,2). Zhang–Suen iskeleti kare maske alanının <¼’ü kadar piksel bırakır.
- Sentetik hücre görseli: 96×96 veya 128×128; Otsu eşiği 40–180 aralığında otomatik bulunur.

## 2. Kenar, köşe, Hough

- Sobel: `Gx=[−1 0 1;−2 0 2;−1 0 1]`, `Gy` devriği; büyüklük `√(Gx²+Gy²)`, yön `atan2(Gy,Gx)` (kenara dik).
- Canny ardışık düzeni: Gauss(σ) → Sobel → maksimum olmayan bastırma (gradyan yönünde 4 kuantize yön) → histerezis (Tlow/Thigh tipik 1:2–1:3; derste 12/36). 64×64 beyaz karede kenar pikselleri 120–400 arasındadır; Hough tepe listesinde ρ=12 ve 51, θ=0° ve 90° bulunur.
- Harris: yapı tensörü `M=Σw[Ix² IxIy; IxIy Iy²]`; `R=det M−k(tr M)²`, k=0,05. 9×9 pencere, gerçek 96×96 Landsat görselinde yerel maksimumlar köşe olarak işaretlenir; R>0 iki özdeğer de büyük demektir.
- Hough: `x cosθ + y sinθ = ρ`, θ 0–180° (1° adım), ρ 1 px. 128×128 sentetik kenar haritasında `houghFromEdges` + `houghPeaks(threshold=28)` 6 adaya kadar tepe döndürür.

## 3. Segmentasyon

- Otsu: `σB²(t)=ω0ω1(μ0−μ1)²`. Örnek `[1,1,1,2,2,6,6,6,6,6]` için T=2, σB²=5,29, ω0=0,5, μ0=1,4, μ1=6.
- Bölge büyütme / bağlı bileşen: 8-komşuluk flood-fill; 96×96 sentetik hücre maskesinde 5 bileşen ve tohum merkezleri gerçek etiketlerden hesaplanır.
- Watershed: işaretçi tabanlı taşırma uzaklık dönüşümünün yerel maksimumlarından başlatılır (`minDist=9`); işaretçisiz varyant (`minDist=2`) aynı maskede çok daha fazla bölge üretir (aşırı bölütleme). 128×128 değen disklerde 5 gerçek nesne ayrılır.
- K-means: `J=Σ_k Σ_{x∈C_k}‖x−μ_k‖²`; 96×96 görselde k=5, 7 güncelleme; iterasyonlar arası merkez hareketi görselleştirilir.
- SLIC benzeri süperpikseller: 12×12 ızgara tohumu; sabit mekânsal çapa + güncellenen renk merkezi ile 4 iterasyon. Bu, tez amaçlı basitleştirilmiş bir SLIC uyarlamasıdır; gerçek SLIC 5B `[L,a,b,x,y]` uzayında sınırlı yarıçap araması kullanır (Achanta vd., 2012).

## 4. SAR odaklama ve benek

- Menzil çözünürlüğü: `δr = c/(2B)`. c=299.792.458 m/s, B=100 MHz → 1,49896 m; yer menzili `δrg = δr/sinθi`, θi=30° → 2,9979 m. Azimut ideal `δa ≈ D/2` (D=4 m → 2 m).
- Ham veri modeli (`sarGenerateRaw`): her nokta hedef için menzilde kuadratik fazlı chirp `exp(jπκr n²)`, azimutta Doppler faz tarihçesi `exp(jπκa n²)` çarpımı toplanır. Genlik zarfı hedef çevresinde Gaussian biçimli, tam dairesel olmayan bir ağırlıkla sınırlanır. `wr=clamp(420/B, 2.5, 12)`, `wa=clamp(0.7D, 2.5, 10)`; κ = 0,55/(N·w). Bu ölçekleme, B arttıkça menzil yanıtının daralmasını, D arttıkça azimut yanıtının genişlemesini sağlar.
- Odaklama (`sarFocus`): 2B FFT × eşlenik referans chirp spektrumu → 2B IFFT. 128×128 ham veride üç hedef tam konumlarında (ör. 42,44) odaklanır; tepe normalize genliği >0,85.
- PSLR: İdeal sinc için `20·log10(0,2172336) = −13,26 dB`. Modelde sonlu N ve zarf nedeniyle ölçülen menzil PSLR ≈ −10…−11 dB; bu fark derste açıkça belirtilir (“ideal −13,26; ölçülen …”). `verify` ölçümün −16…−9 dB aralığında olmasını kontrol eder.
- C-bandı: Sentinel-1 5,405 GHz → λ = c/f = 5,546 cm; InSAR'da 2π faz = λ/2 = 2,773 cm menzil değişimi.
- Benek: L bağımsız bakışın ortalaması için `σ/μ=1/√L`, `ENL=L`. Sentetik üstel benek (160×160, L=4) homojen bölgede ölçülen ENL 3–5,2 aralığındadır; 5×5 kutu filtre homojen bölgede ENL'yi belirgin artırır; Lee filtresi kenarı korur.

## 5. Renk, çok bantlı, tıp ve derin öğrenme

- NDVI örneği: NIR 0,48, R 0,08 → 0,714. Wien: λmax=2898/T µm; 300 K → 9,66 µm, 310 K → 9,348 µm. Stefan–Boltzmann: (340/300)^4 = 1,6498.
- Hounsfield: `HU=1000(µ−µsu)/µsu`, µsu=0,200 cm⁻¹. µ=0,24 → +200 HU; hava µ=0 → −1000 HU; kemik µ=0,40 → +1000 HU.
- MRI k-uzayı: FOV 24 cm, N=256 → piksel 0,9375 mm; Δk=1/24=0,041667 cm⁻¹.
- CNN: `Hout=⌊(H+2P−K)/S⌋+1`; 224, K=7, S=2, P=3 → 112. Parametre `(K²Cin+1)Cout`: 7×7×3→64 = 9472; 3×3×3→16 = 448. Tam bağlantılı 64×64×3→16 = 196.624; oran 438,89×.
- Dice/IoU: TP=80, FP=20, FN=20 → Dice 0,8421, IoU 0,7273; Dice=2IoU/(1+IoU).
- Satır tarayıcı: 4096 px / 80 mm → 19,531 µm; 60.000 satır/s × 4096 bayt = 245,76 MB/s.
- ImageNet ILSVRC top-5 hata: 2010 %28,2; 2011 %25,8; 2012 AlexNet %15,3; 2013 %11,7; 2014 %6,7; 2015 ResNet %3,57 (insan ~%5). Kaynak: ILSVRC sonuç raporları, Krizhevsky vd. 2012, He vd. 2016.
- Kullanılan gerçek fotoğraflar ve lisansları `docs/KAYNAKCA.md` tablosundadır; tümü Wikimedia Commons'tan PD/CC0/CC BY/CC BY-SA lisanslarıyla indirilmiştir.
