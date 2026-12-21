# Araştırma Notu 01 — Güç Elektroniği Formülleri, Sayısal Örnekler ve Kaynak Denetimi

> Bu not, dersteki (13 bölüm, 54 sahne, 6 lab, derinleşme notları) teknik iddiaların bağımsız kaynaklarla doğrulanmasını özetler. Sayısal kontrollerin tamamı `scripts/verify-numbers.mjs` içinde otomatikleştirilmiştir (196 kontrol).

## 1. Temel Dönüştürücü Bağıntıları (Bölüm 03, 10)

Sürekli iletim modunda (CCM) endüktör volt-saniye dengesinden:

| Topoloji | Gerilim oranı $M(D)$ | Endüktör akım dalgası $\Delta I_L$ | CCM sınırı ($K \ge K_{\text{crit}}$) |
|---|---|---|---|
| Buck | $D$ | $\dfrac{(V_{in}-V_o)D}{L f}$ | $K \ge 1-D$ |
| Boost | $\dfrac{1}{1-D}$ | $\dfrac{V_{in}D}{L f}$ | $K \ge D(1-D)^2$ |
| Buck-Boost | $\dfrac{D}{1-D}$ | $\dfrac{V_{in}D}{L f}$ | $K \ge (1-D)^2$ |

Burada $K = \dfrac{2Lf}{R}$. Kesintili iletimde (DCM) buck için $M = \dfrac{2}{1+\sqrt{1+4K/D^2}}$, boost için $M = \dfrac{1+\sqrt{1+4D^2/K}}{2}$ ve buck-boost için $M = D/\sqrt{K}$ kullanılır. `src/labs/buckboost.js` içindeki `compute()` bu bağıntıları doğrudan uygular; `verify-numbers.mjs` varsayılan buck noktasında ($V_{in}=24\ \text{V}$, $D=0{,}5$, $L\approx47\ \mu\text{H}$, $f=200\ \text{kHz}$, $R=6\ \Omega$) $M=0{,}5$, $V_o=12\ \text{V}$, $K=2Lf/R\approx3{,}15 \ge 1-D=0{,}5$ → CCM sonucunu doğrular. DCM kontrol noktası ($L=5\ \mu\text{H}$, $f=500\ \text{kHz}$, $R=30\ \Omega$, buck-boost, $D=0{,}5$) için $K=2\cdot5\cdot10^{-6}\cdot5\cdot10^{5}/30=0{,}1667 < 0{,}25$ → DCM.

**Tasarım örneği (Bölüm 10):** 48 V (36–60 V) → 12 V / 10 A, $f_{sw}=300\ \text{kHz}$, hedef $\Delta I_L \le \%30\cdot I_o = 3\ \text{A}$. En kötü giriş 60 V'ta $D=12/60=0{,}20$: $L = \dfrac{(60-12)\cdot0{,}20}{3\cdot300\,000}=10{,}67\ \mu\text{H}$ → standart $12\ \mu\text{H}$ seçilir. 60 V'ta $\Delta I_L = 2{,}67\ \text{A}$; $C_{out}=200\ \mu\text{F}$ (2×100 µF polimer, ESR 5 mΩ) ile $\Delta V_o \approx \tfrac{\Delta I}{8 f C} + \Delta I\cdot ESR \approx 5{,}6 + 13{,}3 = 18{,}9\ \text{mV}$ (%0,16) < 120 mV hedefi. Bu değerler derinleşme notu 10, sahne 10-2/10-3 ve `verify-numbers.mjs` ile tutarlıdır.

## 2. Kayıp Bütçesi ve Termal (Bölüm 06, 10)

- İletim kaybı: $P_{cond} = I_{rms}^2 R_{DS(on)}(T_j)$; MOSFET için $I_{rms}=I_o\sqrt{D}$ (yaklaşık). Sıcaklık katsayısı $\alpha\approx0{,}4\%/^\circ\text{C}$ (SiC) ile $R(T_j)=R_{25}[1+\alpha(T_j-25)]$.
- Anahtarlama kaybı: $P_{sw} = \tfrac12 V_{in} I_o (t_r+t_f) f_{sw} + \tfrac12 C_{oss} V_{in}^2 f_{sw}$.
- Kapı kaybı: $P_{gate}=Q_g V_{gs} f_{sw}$; manyetik + diğer kayıplar `computeLoss()` içinde $0{,}004 I_o^2 + 0{,}0015 P_o$ ve $0{,}003 P_o$ ile modellenir.
- Termal: $T_j = T_a + P_{toplam} R_{\theta JA}$; izin verilen en büyük soğutucu direnci $R_{\theta,\max} = (T_{j,\max}-T_a)/P_{toplam}$.
- Doğrulama noktası: 48 V → 12 V / 10 A senkron buck (SiC, 12 mΩ, 300 kHz, $D=0{,}25$), `computeLoss('sic', ...)` toplam kayıp ≈ 2,29 W, $\eta \approx \%98{,}13$, $T_j \approx 48{,}4\ ^\circ\text{C}$ ($T_a=45\ ^\circ\text{C}$, $R_{\theta}=1{,}5\ ^\circ\text{C/W}$). 400 V / 2 A SiC noktasında da makul sıcaklık artışı verir. Aşırı zorlama testi (IGBT, 60 A, 6 °C/W) modelde termal kaçışı ve $T_j \gg 150^\circ\text{C}$ uyarısını doğru üretir — bu, doğrusal sıcaklık katsayılı modelin bilinen sınırıdır ve sahnelerde "soğutucu yetmez" uyarısıyla anlatılır.

## 3. Harmonikler, CHB ve Çok Seviyeli İnverterler (Bölüm 07)

- Kare dalga (2 seviye bipolar) çıkışta yalnızca tek harmonikler: $b_n = \dfrac{4V_{dc}}{n\pi}$ (tek $n$); normalize genlik $1/n$. THD: $\sqrt{\sum_{n=3,5,\dots} (1/n)^2} \approx 0{,}4834$ → **%48,34**. `synthChb(2, Vdc)` bu değeri verir.
- Kaskad H-köprü (CHB) $N$ hücre → $2N+1$ seviye. En yakın seviye modülasyonu (NLC) ile temel genlik $V_1 = \dfrac{4V_{dc}}{\pi}\sum_{k=1}^{N}\cos(\alpha_k)$ ve anahtarlama açıları $\alpha_k$ harmonikleri (özellikle 5., 7. ve 11.) söndürecek biçimde çözülür. `synthChb()` ile hesaplanan THD değerleri: 2 seviye **%48,34**, 3 seviye **%30,82**, 5 seviye **%17,33**, 7 seviye **%11,96**, 9 seviye **%9,10**, 31 seviye (MMC benzeri) **%2,37**. Ders metinlerindeki "%48,3 → ≈%17 → ≈%9" değerleri lab fonksiyonuyla birebir doğrulanır.
- 9 seviyeli CHB'de hücre başına 4 anahtar, faz başına 16, üç fazda 48 anahtar; çıkış tepe gerilimi $\pm 4V_{dc}=\pm1600\ \text{V}$ (hücre $V_{dc}=400\ \text{V}$).
- NPC (3 seviye): 4 anahtar + 2 kenetleme diyodu / faz; anahtarlar yarım bara gerilimi görür. MMC: $N$ alt modül / kol, $2N$ kol (2 kol/faz) → $2N+1$ faz-toprak seviyesi; kol endüktörü dolaşan akımı (circulating current) sınırlar.
- Kaynak: Nabae-Takahashi-Akagi 1981 (NPC), Rodriguez ve ark. 2002 (CHB/çok seviyeli sınıflandırma), Lesnicar-Marquardt 2003 (MMC).

## 4. Kontrol, Kompanzasyon ve Dijital Gecikme (Bölüm 05, 10)

- Buck LC çift kutbu: $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$; 10 µH / 470 µF için $f_0 = 2{,}32\ \text{kHz}$, çift kutup $-40\ \text{dB/dekad}$, $-180^\circ$ faz.
- ESR sıfırı: $f_{esr} = \dfrac{1}{2\pi R_C C}$; $R_C=20\ \text{m}\Omega$, $C=470\ \mu\text{F}$ → $16{,}9\ \text{kHz}$ (+20 dB/dekad, +90°). Çıkış kondansatörü ESR'si düşükse (MLCC/polimer) sıfır yükselir, Tip III sıfırlarına ihtiyaç artar.
- Tip III kompanzatör iki sıfır + iki kutup + entegratör sağlar; kesişim $f_c \approx f_{sw}/10$ seçilir (300 kHz → 30 kHz). Hedef faz payı 45–60°, kazanç payı ≥ 6–10 dB. Ders görsellerindeki Bode eğrileri gerçek kutup/sıfır yerleşimiyle (f0 = 3,25 kHz, sıfırlar 1,6/3,2 kHz, kutuplar 45/150 kHz, ESR 159 kHz) hesaplanır.
- Dijital kontrol gecikmesi: örnekleme + hesaplama + PWM güncelleme ≈ 1,5 $T_s$. 200 kHz'de 7,5 µs gecikme; 20 kHz kesişimde faz kaybı $360^\circ \cdot f_c \cdot t_d = 360\cdot20\cdot10^3\cdot7{,}5\cdot10^{-6}=54^\circ$. Bu yüzden yüksek $f_{sw}$'de faz payı için daha düşük kesişim veya öngörülü örnekleme gerekir.
- Akım modu eğim telafisi: $D>0{,}5$ iken $m_a > \dfrac{m_2-m_1}{2}$; $m_1=(V_{in}-V_o)/L$, $m_2=V_o/L$. Örnek: 48→36 V, $D=0{,}75$, $L=10\ \mu\text{H}$, $f=300\ \text{kHz}$ → $m_1=1{,}2\ \text{A}/\mu\text{s}$, $m_2=3{,}6\ \text{A}/\mu\text{s}$, $m_a > 1{,}8\ \text{A}/\mu\text{s}$.

## 5. Motor Kontrolü ve FOC (Bölüm 08)

- PMSM torku: $T_e = \tfrac32 p\,[\lambda i_q + (L_d-L_q)i_d i_q]$. Ders motoru: $p=4$, $\lambda=0{,}08\ \text{Wb}$, $L_d=0{,}25\ \text{mH}$, $L_q=0{,}55\ \text{mH}$. $i_d=0$ iken $T_e = 1{,}5\cdot4\cdot0{,}08\,i_q = 0{,}48\,i_q$; 8 N·m yük için $i_q \approx 16{,}7\ \text{A}$.
- Gerilim sınırı: $v_d = R_s i_d - \omega_e L_q i_q$, $v_q = R_s i_q + \omega_e(L_d i_d + \lambda) \le V_{max}=V_{dc}/\sqrt3$. 400 V DC'de $V_{max}=230{,}9\ \text{V}$ tepe (SVPWM doğrusal bölge). Negatif $i_d$ akıyı zayıflatır ($L_d i_d + \lambda$ küçülür), daha yüksek hızda tork üretimini mümkün kılar; karakteristik akım $i_{d,ch}=-\lambda/L_d=-320\ \text{A}$ bu motor için çok büyüktür, bu yüzden $-70\ \text{A}$'da hız ≈ 8.774 d/d'ye çıkar ve sürücü hâlâ gerilim sınırında alan zayıflatma ister. `FOC` labı bu davranışı `maxIqForVoltage()` ile birebir simüle eder.
- Clarke/Park: $i_\alpha,i_\beta$ ve $\theta_e$ ile $i_d = i_\alpha\cos\theta + i_\beta\sin\theta$, $i_q = -i_\alpha\sin\theta + i_\beta\cos\theta$ (genlik korumalı form).

## 6. Şebeke Bağlantılı İnverter, PLL, LCL (Bölüm 09)

- SRF-PLL: $v_q = V_m\sin(\theta_{grid}-\hat\theta) \approx V_m\Delta\theta$; PI çıkışı $\omega$, entegratörü $\hat\theta$. Küçük işaret modeli $G(s)=V_m(K_p+K_i/s)/s$. $V_m=325\ \text{V}$, $f_n=20\ \text{Hz}$, $\zeta=0{,}707$ için $K_p = 2\zeta\omega_n/V_m = 0{,}547$, $K_i=\omega_n^2/V_m=48{,}6$.
- Güç bağıntıları: d ekseni gerilime hizalı ($v_q=0$, $v_d=V_m$ tepe) iken $P=\tfrac32 v_d i_d$, $Q=-\tfrac32 v_d i_q$ (genlik değişmezliği; alternatif $1{,}5$ katsayısı tepe değerlerle). 5° faz hatası $v_q=V_m\sin5^\circ\approx28{,}3\ \text{V}$.
- LCL: $f_{res} = \dfrac{1}{2\pi}\sqrt{\dfrac{L_1+L_2}{L_1 L_2 C_f}}$. $L_1=L_2=2\ \text{mH}$, $C_f=10\ \mu\text{F}$ → $f_{res}=1{,}59\ \text{kHz}$; 10 kHz PWM için $10f_{grid}<f_{res}<f_{sw}/2$ (şebeke 50 Hz → 1,59 kHz uygun). Sönümleme direnci $R_d=1/(3\omega_{res}C_f)$ civarı seçilir. THD: 5. harmonik %1,2, 7. harmonik %0,8 kestirimi; IEEE 519 / IEC 61727 hedefleri.
- Şebeke kodları: IEEE 1547 (LVRT, volt-var), IEC 61727 (PV arayüz), VDE-AR-N 4105 (Almanya alçak gerilim), ada modu tespiti (RoCoF, vektör kaydırma) ve yeniden bağlanma gecikmeleri.

## 7. Manyetikler, EMC ve Güvenilirlik (Bölüm 06, 11, 12)

- Endüktör: $L = \dfrac{\mu_0\mu_r N^2 A_e}{l_e}$; doygunluk için $B_{pk} = \dfrac{L I_{pk}}{N A_e} \lesssim 0{,}3\text{–}0{,}4\ \text{T}$ (ferrit). Hava aralığı $l_g \approx \dfrac{\mu_0 N^2 A_e}{L}$; 10 µH, $N=10$ sarım, $A_e=100\ \text{mm}^2$ için $l_g\approx1{,}26\ \text{mm}$ ve 20 A tepe akımda $B_{pk}=0{,}2\ \text{T}$ (kenar etkisi/çekirdek direnci nedeniyle ölçümle düzeltilir). Not: aynı sarım ve kesitte 100 µH için aralık 0,126 mm olur; 1,26 mm değeri 10 µH örneğine aittir.
- Transformatör: $B_{pk}=\dfrac{V_{pk}}{4N A_e f_{sw}}$ kare dalga için; Faraday yasası. Çekirdek kaybı Steinmetz: $P_v = k f^\alpha B^\beta$ (ferrit için tipik $\alpha\approx1{,}3$, $\beta\approx2{,}5$). $B$ %20 azalınca kayıp $0{,}8^{2{,}5}\approx0{,}57$ katına düşer.
- Deri kalınlığı: $\delta = \sqrt{\rho/(\pi f \mu)}$. Bakır için 100 kHz'de $\delta\approx0{,}21\ \text{mm}$; 60 °C'de ≈0,225 mm. Litz teli, folyo sargı ve paralel ince iletkenler kullanılır. Dowell analizi yakınlık etkisini porozite ve katman sayısıyla modeller.
- EMC: $dv/dt$ ve $di/dt$ yüksek anahtarlama kenarları geniş bantlı gürültü üretir. Ortak mod (CM) gürültü toprak/yalıtım kapasiteleri üzerinden akar; Y-kondansatörleri ve ortak mod çok modlu endüktörler bastırır. CISPR 11/32 sınıfları, IEC 61000-4 serisi bağışıklık testleri geçerlidir.
- Güvenilirlik: Arrhenius $L(T)\propto e^{E_a/(kT)}$; birçok mekanizma için sıcaklık 10 °C düşünce ömür ≈2 kat, 20 °C düşünce ≈4 kat uzar. Elektrolitik kondansatörde 105 °C'de 2000 saat ömür, 85 °C'de ≈8000 saat (4×). Coffin-Manson: termal çevrim ömrü $N_f \propto (\Delta T)^{-m}$; bağlantı teli/kablo yorulması; $\Delta T=105\ \text{K}$ ve $m\approx4$ için 24.700 çevrim mertebesi (derinleşme notu 11'deki örnek).
- Güvenlik: IEC 62368-1 (enerji kaynakları sınıfları, SELV), IEC 60664-1 (kirlilik derecesi, mesafe), yüksek gerilim ≥60 V DC / 30 V AC temas güvenliği; eğitim içeriğinde tüm yüksek gerilim çalışmaları için "yetkili personel, deşarj, izole ölçüm" uyarıları verilir.

## 8. Sonuç

Dersin tüm sayısal içerikleri (sahneler, lablar, quizler, derinleşme notları, `course.json` metrikleri) yukarıdaki bağıntılarla tutarlıdır; `npm run verify` 196/196, `npm test` 137/137 kontrolden geçer.
