# Araştırma Notu 01 — Elektronik Harbin Temelleri, Radar Denklemi ve Karıştırma

**Kapsam:** Bölüm 00–05 · **Son güncelleme:** Aralık 2026 · **Kapsam sınırı:** Yalnızca açık literatür; operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi içermez. Tüm sayısal örnekler kurgusal öğretici varsayımlardır.

## 1. Elektronik Harbin Taksonomisi

Açık literatürde elektronik harp (EW) üç ana görev altında sınıflandırılır (Schleher 1999; Adamy EW 101):

1. **Elektronik Destek (ES / ESM):** Pasif alıcılarla yayılan sinyalleri arama, algılama, yön bulma, sınıflandırma ve konumlandırma. Yayın yapmadığı için kendini ele vermez. İstihbarat tarafında **ELINT** (radar/elektronik yayıcıların teknik parametreleri), **COMINT** (haberleşme yayınları) ve bunların çatısı **SIGINT** bulunur.
2. **Elektronik Taarruz (EA / ECM):** Gürültü karıştırma, aldatma karıştırma veya yönlendirilmiş enerjiyle karşı sensörleri, bağlantıları ve spektrum kullanımını bozma/yanıltma.
3. **Elektronik Koruma (EP / ECCM):** Karıştırma ve aldatmaya karşı kendi sensör ve haberleşme sistemlerini güçlendirme (frekans ajilitesi, darbe sıkıştırma, yan hüzme bastırma, adaptif hüzmeleme, EMCON vb.).

**EMSO (Electromagnetic Spectrum Operations)** bu üç dalı spektrum yönetimi, istihbarat ve operasyonel planlamayla birlikte ele alan çatı kavramdır.

## 2. Spektrum ve Yayılma

- IEEE radar bantları (yaygın kullanım): HF 3–30 MHz, VHF 30–300 MHz, UHF 0,3–1 GHz, L 1–2 GHz, S 2–4 GHz, C 4–8 GHz, X 8–12 GHz, Ku 12–18 GHz, K 18–27 GHz, Ka 27–40 GHz, V/W 40–110 GHz.
- HF iyonosferden yansıyarak uzak mesafelere ulaşabilir; VHF/UHF büyük ölçüde görüş hattı/ufuk çizgisiyle sınırlıdır.
- Mikrodalga bantlarda anten boyutu küçülür, hüzme daralır, çözünürlük artar; buna karşılık yağmur, yaprak ve atmosferik gaz soğurması (özellikle K/Ka ve üstü) artar.
- Serbest uzay yol kaybı: $\text{FSPL}_{dB} = 32{,}44 + 20\log_{10} d_{km} + 20\log_{10} f_{MHz}$ (ITU-R P.525; 10 GHz ve 10 km için 132,44 dB).

## 3. Radar Denklemi ve Gürültü

Monostatik radar denklemi (Skolnik):

$$P_r = \frac{P_t G^2 \lambda^2 \sigma}{(4\pi)^3 R^4 L}$$

- Gürültü tabanı: $N = k T_0 B F$; 290 K’de $kT_0 \approx -174\ \text{dBm/Hz}$.
- **Doğrulanan örnek:** $P_t = 100\ \text{kW}$ (80 dBm), $G = 30\ \text{dBi}$, $f = 10\ \text{GHz}$ ($\lambda \approx 0{,}02998\ \text{m}$), $\sigma = 2\ \text{m}^2$, $R = 50\ \text{km}$, $L = 3\ \text{dB}$ → $P_r \approx -111{,}39\ \text{dBm}$; $B = 1\ \text{MHz}, F = 3\ \text{dB}$ → $N = -111{,}0\ \text{dBm}$; SNR $\approx -0{,}39\ \text{dB}$.
- Menzil iki katına çıkınca iki yönlü yankı $-12{,}04\ \text{dB}$ (R⁻⁴) azalır; işleme kazancı (darbe sıkıştırma, uzun gözlem, Doppler süzgeci) bu açığı kapatabilir.

**RCS (radar kesit alanı):** Hedefin radara ne kadar güçlü yansıdığını gösteren etkin alan; $\text{dBsm} = 10\log_{10}(\sigma/1\ \text{m}^2)$. Küre için $\sigma = \pi r^2$ ($r = 0{,}5\ \text{m}$ → $0{,}785\ \text{m}^2$ ≈ −1,05 dBsm). Düz levha, köşe reflektörü ve uçak gibi cisimlerde RCS bakış açısına bağlı lob/sıfır deseni gösterir. Radar menzili $R_{max} \propto \sigma^{1/4}$; RCS’i 16 kat küçültmek menzili yarıya indirir.

## 4. Karıştırma Denklemi ve Yakma Menzili

Kendini koruyan, ana hüzmedeki, alıcı bandıyla uyumlu gürültü karıştırıcısı için (Adamy; USAFA ECE-495):

$$\frac{J}{S} = \frac{4\pi\,P_j G_j\,R^2}{P_t G_t\,\sigma}\cdot\frac{B_r}{B_j}\cdot\frac{G_{rj}}{G_r}$$

Ana hüzmede $G_{rj}/G_r = 1$ ve kayıplar ihmal edilirse dB formu:

$$\left(\frac{J}{S}\right)_{dB} = 10\log_{10}\frac{P_j G_j}{P_t G_t} + 10\log_{10}\frac{4\pi R^2}{\sigma} + 10\log_{10}\frac{B_r}{B_j}$$

Kilometre ve metrekare için sabit $10\log_{10}(4\pi\times10^6) \approx 70{,}99\ \text{dB}$’dir.

- **Doğrulanan örnek:** $P_t = 100\ \text{kW}$, $G_t = 30\ \text{dBi}$, $P_j = 10\ \text{W}$, $G_j = 10\ \text{dBi}$, $\sigma = 2\ \text{m}^2$, $R = 30\ \text{km}$, $B_r = B_j$ → $J/S \approx 37{,}52\ \text{dB}$ (ideal); radar kaybı 3 dB dahil edilince yankı 3 dB düştüğü için $+40{,}52\ \text{dB}$ olur (bölüm 02 sahnesinde bu iki değer açıkça ayrıştırılmıştır).
- **Bant cezası:** $B_j = 100 B_r$ olursa J/S 20 dB düşer. Baraj karıştırma geniş alanı kaplar ama güç yoğunluğu düşer; nokta karıştırma yoğundur ancak frekans bilgisi/ajilite gerektirir.
- **Yakma menzili (kendini koruma):** $R_{bt} = \sqrt{K\,\sigma\,P_t G_t\,B_j / (4\pi P_j G_j B_r)}$; $K=(J/S)_{req}$ doğrusal. Örnek: $P_j = 1\ \text{W}, G_j = 6\ \text{dBi}, \sigma = 5\ \text{m}^2, K=10^{0{,}3}\approx2$ → $R_{bt} \approx 4{,}47\ \text{km}$. Karıştırıcı gücü 4 katına çıkarsa $R_{bt}$ yarıya iner; eşik $+3$ dB’den $+10$ dB’ye çıkarsa $R_{bt}$ $\sqrt{10}\approx3{,}16$ kat büyür.
- **Uzak destek:** $R_j$ sabitken $J/S \propto R_t^4/R_j^2$; $R_{bt} \propto [K\sigma P_t G_t R_j^2 B_j/(4\pi P_j G_j B_r)]^{1/4}$. Uzak karıştırıcı ana hüzme yerine yan hüzmelere girebilir; bu durumda anten deseni kazancı denkleme girer.

## 5. Gürültü, Swept ve Darbe Karıştırma

- **Nokta (spot):** $B_j \approx B_r$, yüksek güç yoğunluğu; radar frekans değiştirirse etkisiz kalır.
- **Baraj (barrage):** Geniş bant sürekli gürültü; frekans bilinmese de her kanala pay düşer; ceza $10\log_{10}(B_r/B_j)$.
- **Süpürmeli (swept):** Dar bantlı gürültü çalışma aralığını periyodik dolaşır; etki ancak tarama anında kanala denk gelince oluşur.
- **Darbe (pulsed):** Düşük görev çevrimi $D = \tau/PRI$ ile yüksek tepe gücü, düşük ortalama güç ($P_{ort} = P_{tepe} D$). Örnek: 10 kW tepe, %2 görev çevrimi → 200 W ortalama. Radarda PRI tutarlılığı ve genlik eşiği bu tür darbeleri ayıklamada kullanılır.
- **Enerji korunumu:** Sınırlı güç kaynağı için bant genişliği, görev çevrimi ve güç yoğunluğu birbirine bağlıdır; “hem çok geniş hem çok güçlü” aynı anda mümkün değildir (güç yoğunluğu 2× bantta −3 dB; 2× güçte +3 dB).

## 6. Aldatma ve DRFM

- **Radar ölçüm eksenleri:** geliş zamanı → menzil ($\Delta R = c\tau/2$); Doppler kayması → hız (radar çift yönlü $f_d=-2v_r/\lambda$, pasif ESM tek yönlü $f_d=-v_r/\lambda$); anten açısı → yön.
- **RGPO:** Kopya önce kapı içinde kalacak kadar küçük gecikmeyle üretilir, sonra gecikme kademeli artırılır; radar en güçlü yankıyı izleyerek sahte hedefe kayar. Örnek: 120 m/s çekme hızıyla 2,5 s’de 300 m kayma → 2,0 µs ek gecikme; 1 µs darbe için menzil çözünürlüğü ≈ 150 m.
- **VGPO / AGPO:** Doppler kayması (hız kapısı) ve faz/genlik (açı hatası sıfırı) aldatılır. Monopulse tek darbede açı ölçtüğü için basit genlik aldatmasına daha dirençlidir; koherent ve faz kontrolü yapılabilen kopyalar hâlâ risk oluşturur.
- **DRFM zinciri:** RF alıcı → aşağı çevirme → ADC → bellek → DSP (gecikme, frekans kaydırma, genlik) → DAC → RF yükseltme/yayın. Kritik özellikler: anlık bant genişliği ($f_s \ge 2B$), bit derinliği (ideal $\text{SQNR}\approx6{,}02N+1{,}76\ \text{dB}$; 8 bit ≈ 49,9 dB, 12 bit ≈ 74,0 dB), gecikme, faz tutarlılığı.
- **ECCM yanıtı:** Kodlu dalga biçimleri / darbe sıkıştırma (örn. 40 µs × 5 MHz = 200 → 23,0 dB kazanç, 5 MHz bantta menzil çözünürlüğü 29,98 m), öncü kenar takibi, frekans atlama, PRF çeşitleme, çoklu darbe tutarlılık kontrolleri.

## 7. Pasif Önlemler: Chaff, Flare, Decoy, RAM

- **Chaff dipolü:** Şerit uzunluğu $\lambda/2$ (10 GHz’de ≈ 1,50 cm) rezonansa girer. Rastgele yönelimli yarım dalga dipolün uzay ortalaması monostatik RCS’i literatürde ≈ 0,15–0,17 λ² (doğrusal polarizasyon) ve ≈ 0,11 λ² (dairesel) olarak verilir; maksimum rezonans ≈ 0,86 λ² (Peebles 1984; Kruger 2009; Balleri vd. 2024). Ders ve laboratuvar 0,17 λ²’lik yaygın mühendislik yaklaşımını kullanır: 10 GHz’de tek dipol 1,53 cm², 2 milyon şerit ≈ 305,6 m² (24,85 dBsm); 3 GHz’de aynı şerit sayısı rezonans varsayımıyla ≈ 35,3 dBsm (+10,46 dB).
- **Bulut yaşam döngüsü:** Bloom (paketin açılıp yayılması) → rüzgârla sürüklenme ve yerçekimiyle alçalma → türbülansla genişleme. Radarın çözünürlük hücresi hacmi $V_{res}\approx(\pi\theta^2/4)R^2\Delta R$; bulut hacmi $V_{cloud}=\frac{4}{3}\pi r^3$. Hücreye giren etkin RCS $\sigma_{cell}\approx N\min(1,V_{res}/V_{cloud})\cdot0{,}17\lambda^2$ yaklaşımıyla modellenir (öğretici). Örnek: $R=20$ km, $\theta=1{,}5°$, $\Delta R=10$ m → $V_{res}\approx2{,}15\times10^6\ \text{m}^3$; 60 s’de $r\approx149$ m → doluluk ≈ 0,156 (−8,1 dB).
- **MTI/Doppler ayrımı:** Chaff rüzgârla yavaş sürüklenir (birkaç m/s); uçak çok daha hızlıdır. Doppler süzgeci chaff’ı bastırabilir; laboratuvarda ideal −24 dB bastırma modellenir.
- **Flare (IRCM):** Kızılötesi arayıcıyı yanıltan sıcak yem; radar spektrumuyla ilgisi yoktur.
- **Decoy:** Gelen darbeyi yansıtan/yayan sahte hedef; çekilen veya serbest bırakılan türleri vardır.
- **RAM / gizlilik:** Soğurucu kaplama enerjiyi söndürür; şekillendirme dik yansımaları saptırır; pasif iptal girişimle bastırır. RCS’i 16 kat küçültmek radar menzilini yarıya indirir; düşük gözlenebilirlik pahası ve bakım yükü vardır.

## 8. Bu Dersin Laboratuvar ve Doğrulama Bağlantıları

- `src/labs/jamming.js` — radar denklemi, J/S, kendini koruma/uzak destek, yakma menzili, bant cezası.
- `src/labs/drfm.js` — gecikme→menzil, kapı takip simülasyonu, SQNR, range-time izi.
- `src/labs/chaff.js` — 0,17λ²·N, bulut hacmi/çözünürlük hücresi, RCS–zaman, MTI.
- `scripts/verify-numbers.mjs` — bu nottaki tüm örnek sayıların otomatik kontrolü.
