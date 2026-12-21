# Araştırma Notu 02 — Yükselteçler, Geri Besleme, Op-Amp ve Filtreler (Bölüm 06–09)

> **Kapsam:** Küçük sinyal yükselteçleri, güç sınıfları, negatif geri besleme ve kararlılık, op-amp devreleri, aktif filtreler.
> **Yöntem:** Ders kitapları ve üretici uygulama notlarındaki bağıntılar `scripts/verify-numbers.mjs` ve 6 laboratuvarın formülleriyle çapraz doğrulandı.

## 1. Doğrulanmış Bilgi Paketi

### 1.1 Küçük sinyal ve kazanç
- Doğrusal çalışma noktası çevresinde Taylor açılımının ilk terimi: $i_c\approx g_m v_{be}$. BJT'de $g_m=I_C/V_T$ (25 °C'de $V_T\approx25{,}85\ \text{mV}$); $r_\pi=\beta/g_m$, $r_e'=V_T/I_E$.
- Örnek: $I_C=1{,}324\ \text{mA}$ → $g_m=51{,}2\ \text{mS}$, $r_e'=19{,}4\ \Omega$; $A_v=-g_m(R_C\parallel R_L)$. Emetör baypas kondansatörü AC'de $R_E$'yi kısa devre eder; baypas yoksa $A_v\approx-R_C/(r_e'+R_E)$.
- Desibel: $A_{dB}=20\log_{10}|A_v|$ (gerilim/kazanç), $10\log_{10}(P_2/P_1)$ (güç). −3 dB yarı güç noktasıdır; 20 dB = 10 kat gerilim, 40 dB = 100 kat.
- Bant genişliği: $GBW=|A_0|\cdot f_{-3dB}$; sabit GBW'de kazanç ile bant genişliği ters orantılıdır. Örnek: 100 kazanç ve 10 kHz bant → GBW = 1 MHz; kazanç 10'a düşerse bant ≈100 kHz. Yükseltici 1 MHz'de 100 kazanç veremez (GBW sınırı).
- Kaskat: toplam kazanç $A_1A_2$, toplam bant genişliği tek kata göre daralır (kutup çarpımı); kazancı bant genişliğiyle takas eder. Tampon (ortak kolektör / kaynak izleyici) kazanç ≈1, giriş direnci yüksek, çıkış direnci düşük.
- Miller etkisi: ortak emetörde $C_{bc}$ girişe $(1+|A_v|)C_{bc}$ olarak yansır ve baskın kutbu aşağı çeker. Kaskod, ortak bazlı kat ile Miller etkisini kırar, bant genişliğini artırır.

### 1.2 Güç sınıfları
- Sınıf A: transistör sürekli iletimde; dirençli yükte teorik maksimum verim %25, bobinli/transformatörlü yükte %50. Doğrusallık en iyi, güç tüketimi en yüksek.
- Sınıf B: iki transistör yarım dalgaları sırayla iletir; teorik verim $\pi/4\approx\%78{,}5$, sıfır geçişinde çaprazlama bozulması (crossover) oluşur.
- Sınıf AB: küçük öngerilim akımı ile çaprazlama bozulmasını azaltır; ses yükselteçlerinde yaygındır, verim B'ye yakındır.
- Sınıf D: transistörler anahtar olarak çalışır, çıkıştaki LC/alçak geçiren filtre sinüsü geri kazanır; verim %90'ların üzerine çıkar. PWM anahtarlama kaybı ve EMI tasarımın ana kısıtlarıdır.

### 1.3 Negatif geri besleme ve kararlılık
- Döngü kazancı $A\beta$, kapalı çevrim kazancı $A_{CL}=A/(1+A\beta)$. $A\beta\gg1$ iken kazanç β ağıyla (direnç oranıyla) belirlenir; β kararlı ve doğrusal bir ağ ise kazanç duyarlılığı azalır, bant genişliği $(1+A\beta)$ kat artar, bozulma ve gürültü azalır, giriş/çıkış empedansları yönüne göre değişir.
- Dört temel topoloji: seri-gerilim (gerilim yükselteci), paralel-gerilim (transempedans), seri-akım (transiletkenlik), paralel-akım (akım yükselteci). Örnek: $A=100\,000$, $\beta=0{,}01$ → $A\beta=1000$, $A_{CL}\approx99{,}9$; bant genişliği yaklaşık 1001 kat açılır (GBW sabit kalır).
- Kararlılık: kazanç kesişim frekansında ($|A\beta|=1$) fazın −180°'den uzaklığı **faz marjı**dır; iyi tasarımda ≥45°, tipik hedef 60°. Kazanç marjı, faz −180° iken kazancın 0 dB'in altında kalma miktarıdır (hedef ≥10 dB).
- Baskın kutup kompanzasyonu: ikinci kutbu yukarı taşımak veya birinci kutbu aşağı çekmek faz marjını açar; örnek açık çevrim $A_0=80\ \text{dB}$, $p_1=20\ \text{Hz}$, $p_2=400\ \text{kHz}$, $p_3=2\ \text{MHz}$ → $GBW\approx200\ \text{kHz}$ ve faz marjı ≈62° (sahne ch07-s4'teki değerler).
- Barkhausen: $|A\beta|=1$ ve $\angle A\beta=0^\circ$ (360°). Wien köprüsünde $f_0=1/(2\pi RC)$; R=10 kΩ, C=10 nF → 1,59 kHz; ağ 1/3 böler, bu yüzden osilatör kazancı 3 (ör. $R_f=20\ \text{k}\Omega$, $R_g=10\ \text{k}\Omega$). Osilatörde genlik sınırlaması (lamba, AGC, doğrusal olmayan direnç) zorunludur.

### 1.4 Op-amp
- İdeal op-amp: sonsuz açık çevrim kazancı, sonsuz giriş empedansı, sıfır çıkış empedansı, sonsuz bant genişliği. Negatif geri besleme altında iki kural: $V_+=V_-$ (sanal kısa devre) ve $I_+=I_-=0$.
- Eviren: $A_v=-R_f/R_{in}$, giriş empedansı $R_{in}$, sanal toprak. Evirmeyen: $A_v=1+R_f/R_g$, giriş empedansı çok yüksek. Toplayıcı: $V_o=-R_f\sum V_i/R_i$. Fark alıcı: $V_o=(R_2/R_1)(V_2-V_1)$ (direnç oranları eşleştiğinde); CMRR direnç toleransına duyarlıdır.
- İntegral: $V_o(t)=-\frac{1}{RC}\int V_{in}dt+V_0$; 10 kΩ ve 10 nF → $RC=100\ \mu\text{s}$; 1 V sabit girişte 100 µs'de 1 V değişim. Pratikte DC kaymasını önlemek için büyük geri besleme direnci veya periyodik sıfırlama kullanılır. Türev: $V_o=-RC\,dV_{in}/dt$; yüksek frekansta gürültüyü yükselttiği için küçük seri dirençle sınırlanır.
- Karşılaştırıcı: geri besleme yok, çıkış pozitif/negatif raya doyum yapar. Schmitt trigger: pozitif geri besleme ile $V_{TH}=+V_{sat}R_1/(R_1+R_2)$, $V_{TL}=-V_{sat}R_1/(R_1+R_2)$; gürültüye karşı histerezis sağlar.
- Gerçek sınırlar: GBW (741 ≈1 MHz), slew rate (741 ≈0,5 V/µs → 10 V tepe için maksimum $f\approx SR/(2\pi V_p)\approx8\ \text{kHz}$), giriş ofset gerilimi/akımı, ortak mod aralığı, çıkış akımı, raylara yakın doyma. Ray-to-rail ve düşük ofsetli CMOS op-amp'lar (TL072, OPA serisi vb.) modern tasarımda tercih edilir.

### 1.5 Filtreler
- Transfer fonksiyonu $H(j\omega)=V_o/V_{in}$; genlik $|H|$ dB cinsinden $20\log_{10}|H|$, faz $\arg H$.
- Birinci derece RC: $f_c=1/(2\pi RC)$, −20 dB/dekad, kesimde −45° faz. İkinci derece: $|H|=\frac{K}{\sqrt{(1-x^2)^2+(x/Q)^2}}$, $x=f/f_0$.
- Sallen-Key eşit bileşenli Butterworth: $R_1=R_2=R$, $C_1=C_2=C$ (eşit tasarımda $f_0=1/(2\pi RC)$), $Q=1/(3-K)$; Butterworth için $Q=1/\sqrt2\approx0{,}707$ → $K=3-1/Q=3-\sqrt2\approx1{,}586$. Chebyshev 0,5 dB dalgalanmada 2. derece $Q\approx0{,}864$, $K\approx1{,}842$; Bessel $Q\approx0{,}577$, $K\approx1{,}268$. Kazanç 3'e yaklaşırsa $Q\to\infty$ ve devre osilasyona girer.
- Filtre aileleri: Butterworth (geçirme bandında en düz), Chebyshev (daha dik kesim, geçirme bandı dalgalanması, daha kötü geçici yanıt), Bessel (doğrusal faza yakın, darbe şekli korunur), Elliptik/Cauer (durma bandında sıfırlar, en dik geçiş). Derece arttıkça geçiş dikleşir, faz doğrusallığı ve bileşen duyarlılığı kötüleşir.
- LC rezonansı: $f_0=1/(2\pi\sqrt{LC})$, $Q=(1/R)\sqrt{L/C}$, bant genişliği $B=f_0/Q$; yüksek Q dar bant, yüksek seçiciliktir (radyo alıcıları, osilatör tankları).
- Bode eğrisi: her kutup −20 dB/dekad eğim ve −90° faz ekler; sıfır +20 dB/dekad ve +90°. 10 kat frekans = 1 dekad; oktav = 2 kat frekans.

## 2. Kaynaklar
- A. S. Sedra, K. C. Smith, *Microelectronic Circuits* — geri besleme, kararlılık, op-amp, aktif filtreler.
- S. Franco, *Design with Operational Amplifiers and Analog Integrated Circuits* — op-amp uygulamaları ve filtre sentezi.
- P. Horowitz, W. Hill, *The Art of Electronics* — bölüm 4–5 (op-amp, filtreler) ve bölüm 2 (BJT/MOSFET yükselteçler).
- TI SLAA068, SLOA011, SLOA088, SBOA092 uygulama notları; Analog Devices MT-031, MT-033, MT-077 (op-amp ve filtre temelleri).
- TI μA741 veri sayfası (SLOS094) — GBW, slew rate, ofset ve doyma değerleri.
- IEEE Std 315 (devre sembolleri), IEC 60368/60115 (filtre ve pasif bileşen standartları).
