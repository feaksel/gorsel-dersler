# Araştırma Notu 01 — Temel Devreler ve Yarı İletkenler (Bölüm 00–05)

> **Kapsam:** Elektriğin ABC'si, devre yasaları, kapasitör/indüktör, diyot, BJT ve MOSFET.
> **Yöntem:** Ders kitapları ve üretici veri sayfalarındaki bağıntılar, `scripts/verify-numbers.mjs` içindeki 173 sayısal kontrolle çapraz doğrulandı. Bu nottaki tüm sayısal örnekler aynı betikte otomatik olarak sınanır.

## 1. Doğrulanmış Bilgi Paketi

### 1.1 Yük, gerilim, akım, direnç, güç
- Elemanter yük $q = 1{,}602176634\times10^{-19}\ \text{C}$ (2019 SI tanımıyla sabit). 1 C ≈ $6{,}2415\times10^{18}$ elektron yükü.
- Akım $I=dQ/dt$, gerilim $V=dW/dQ$, direnç $R=V/I$ (Ohm yasası metalik iletkenlerde geçerli doğrusal bir modeldir; diyot ve ampul gibi elemanlarda geçerli değildir).
- Güç $P=VI=I^2R=V^2/R$; enerji $W=\int P\,dt$. 1 Wh = 3600 J; 100 W'lık yük 230 V'ta 0,435 A çeker ve 529 Ω direnç gösterir.
- 12 V / 4 Ω örneği: $I=3\ \text{A}$, $P=36\ \text{W}$. 100 µF / 16 V kondansatör $Q=1{,}6\ \text{mC}$, $E=\tfrac12CV^2=12{,}8\ \text{mJ}$.
- Birim önekleri: p (10⁻¹²), n (10⁻⁹), µ (10⁻⁶), m (10⁻³), k (10³), M (10⁶). 1 kWh = 3,6 MJ; 100 W × 10 h = 1 kWh.

### 1.2 Kirchhoff ve ağ teoremleri
- KCL: bir düğüme giren akımların toplamı çıkanlara eşittir (yük korunumu). KVL: kapalı çevrimde gerilim düşüşlerinin cebirsel toplamı sıfırdır (enerji korunumu).
- Seri: $R_s=\sum R_i$, akım ortak; paralel: $1/R_p=\sum 1/R_i$, gerilim ortak. İki paralel direnç için $R_p=R_1R_2/(R_1+R_2)$; 6 Ω ∥ 3 Ω = 2 Ω.
- Gerilim bölücü: $V_o=V_{in}R_2/(R_1+R_2)$. Yüklü durumda $R_2$, $R_L$ ile paralellenir: 12 V, 10 kΩ/5 kΩ bölücüye 15 kΩ yük bağlanınca çıkış 4 V'tan **3,273 V**'a düşer.
- Thevenin: 12 V kaynak, 6 Ω seri ve 3 Ω paralel dirençle $V_{th}=4\ \text{V}$, $R_{th}=2\ \Omega$; 6 Ω yükte $I_L=0{,}5\ \text{A}$, $P_L=1{,}5\ \text{W}$. Maksimum güç aktarımı $R_L=R_{th}$ koşulunda $P_{max}=V_{th}^2/(4R_{th})=2\ \text{W}$.
- Norton eşdeğeri $I_N=V_{th}/R_{th}$; Thevenin direnci hesaplanırken bağımsız gerilim kaynağı kısa devre, akım kaynağı açık devre yapılır, bağımlı kaynaklar yerinde bırakılır.
- Süperpozisyon yalnızca doğrusal devrelerde gerilim/akım için geçerlidir; güç için geçerli değildir. Örnek düğümde iki kaynağın katkısı 2,667 V + 2,667 V = 5,333 V.
- Lab 01 varsayılanı (12 V; 6 kΩ, 6 kΩ, 2 kΩ, 4 kΩ yük): $V_{th}=6\ \text{V}$, $R_{th}=5\ \text{k}\Omega$, $I_L=0{,}667\ \text{mA}$, $P_L=1{,}778\ \text{mW}$, $P_{max}=1{,}8\ \text{mW}$.

### 1.3 Kapasitör, indüktör, RC/RL ve empedans
- $Q=CV$, $E_C=\tfrac12CV^2$; $v_C(t)=V_s(1-e^{-t/\tau})$, $\tau=RC$. 1τ'de %63,2, 5τ'de %99,3; deşarjda 1τ'de %36,8. Yarılanma süresi $\ln2\cdot\tau\approx0{,}693\tau$.
- 10 kΩ / 100 µF: $\tau=1\ \text{s}$; 12 V kaynakta 1τ'de 7,584 V, 5τ'de 11,916 V, tepe akımı 1,2 mA, depolanan enerji 7,2 mJ.
- $E_L=\tfrac12LI^2$; $\tau=L/R$. 100 mH / 10 Ω: $\tau=10\ \text{ms}$, 1,2 A hedefte 1τ'de 0,758 A. 10 mH / 2 A → 20 mJ; 100 mH / 1,2 A → 72 mJ.
- Sinüzoidal kararlı durumda $X_C=1/(2\pi fC)$, $X_L=2\pi fL$, $Z_C=1/(j\omega C)$, $Z_L=j\omega L$. 100 µF @ 50 Hz → 31,83 Ω; 10 mH @ 1 kHz → 62,83 Ω.
- RC alçak geçiren: $f_c=1/(2\pi RC)$. 1 kΩ / 100 nF ve 10 kΩ / 10 nF → 1,592 kHz; 20 kHz'te zayıflama −22,0 dB. Kesimden sonra −20 dB/dekad (birinci derece).
- Seri RLC: $f_0=1/(2\pi\sqrt{LC})$, $Q=(1/R)\sqrt{L/C}$, $B=f_0/Q$. 10 µH / 100 nF → $f_0=159{,}15\ \text{kHz}$; R=10 Ω için Q=1, B=159,2 kHz; R=1 Ω için Q=10, B=15,9 kHz. Rezonansta $X_L=X_C$ ve empedans saftır (R).

### 1.4 PN eklem ve diyot
- Termal gerilim $V_T=kT/q$; 300 K'de **25,85 mV** ($k=1{,}380649\times10^{-23}$ J/K, $q=1{,}602176634\times10^{-19}$ C).
- Shockley: $I=I_s(e^{V/(nV_T)}-1)$. $I_s=1\ \text{pA}$, $I=1\ \text{mA}$, $n=1$ → $V=0{,}536\ \text{V}$. Oda sıcaklığında silisyum diyot iletimde ≈0,6–0,7 V, Schottky ≈0,2–0,4 V, LED renge göre 1,8–3,3 V.
- Yarım dalga (12 Vrms, 50 Hz): $V_p=16{,}97\ \text{V}$; ideal ortalama 5,402 V; 0,7 V düşüşle 5,179 V. Köprü tepe çıkışı $16{,}97-2\cdot0{,}7=15{,}57\ \text{V}$ (tam dalga, ripple frekansı 100 Hz).
- Filtre kondansatörlü doğrultucu: $V_{dc}\approx V_{p,out}/(1+1/(2R_Lf_rC))$, $V_r\approx V_{dc}/(R_Lf_rC)$. 1000 µF, 1 kΩ, 100 Hz köprüde $V_{dc}=15{,}49\ \text{V}$, $V_r=0{,}155\ \text{V}$; aynı koşullarda yarım dalgada (50 Hz) $V_{dc}=16{,}11\ \text{V}$, $V_r=0{,}322\ \text{V}$ (dalgalanma iki katına çıkar).
- Zener: ters kırılmada referans; 12 V, 220 Ω, 5,1 V zener ve 1 kΩ yükte $I_{Rs}=31{,}36\ \text{mA}$, $I_Z=26{,}26\ \text{mA}$, $P_Z\approx134\ \text{mW}$.
- LED: 5 V, 2 V düşüş, 15 mA → 200 Ω; dirençte 45 mW harcanır. Renk bant aralığına bağlıdır ($E_g\approx hc/\lambda$).

### 1.5 BJT
- Yapı NPN/PNP; aktif bölgede $I_C=\beta I_B$, $I_E=(\beta+1)I_B$, $V_{BE}\approx0{,}6$–0,7 V. β sıcaklıkla artar, $V_{BE}$ sıcaklıkla azalır (≈−2 mV/°C).
- Bölgeler: kesim ($V_{BE}<0{,}5$ V), aktif (yükselteç), doyum ($V_{CE}\lesssim0{,}2$–0,3 V, anahtar).
- Q noktası: $I_B=(V_{CC}-V_{BE})/R_B$, $I_C=\beta I_B$, $V_{CE}=V_{CC}-I_CR_C$. Emetör direnci $R_E$ negatif geri besleme ile sıcaklık kaymasını ve β değişimini dizginler.
- Küçük sinyal: $g_m=I_C/V_T$, $r_\pi=\beta/g_m$, $r_e'=V_T/I_E$; $A_v\approx-g_m(R_C\parallel R_L)$ (baypaslı emetör). Emetör dejenerasyonu kazancı düşürür, doğrusallığı ve giriş direncini artırır.

### 1.6 MOSFET
- NMOS: $V_{GS}>V_{th}$ olunca kanal oluşur; doyumda $I_D=\tfrac12k_n(V_{GS}-V_{th})^2$ (kanal uzunluğu modülasyonu $\lambda$ ile düzeltilir). Triyot bölgesi $V_{DS}<V_{GS}-V_{th}$.
- PMOS: negatif $V_{GS}$ ile iletilir; kaynağı genellikle pozitif raya bağlanır. Tüm CMOS mantığı NMOS pull-down + PMOS pull-up çiftine dayanır; statik durumda akım akmadığı için güç tüketimi yalnızca anahtarlama ve sızıntıdır.
- Anahtar olarak: kesimde açık devre, triyotta düşük $R_{DS(on)}$; kapı yükü $Q_g=I_g t_{sw}$ sürücü akımını belirler. MOSFET giriş direnci DC'de GΩ mertebesinde, BJT'nin kΩ mertebesine karşı; MOSFET paralel bağlanabilir, BJT'de akım paylaşımı için emetör balast direnci gerekir.

## 2. Doğrulanmış Tarihsel Kilometre Taşları
- 1800 — Volta pili: bakır/çinko levhalar tuzlu suya batırılmış kartonlarla dizilir; ilk sürekli akım kaynağı.
- 1827 — Georg Simon Ohm, metalik iletkenlerde gerilim–akım oranını yayımlar.
- 1831 — Faraday indüksiyonu; 1845 — Kirchhoff yasaları.
- 1883 — Edison etkisi (termiyonik emisyon); 1904 — Fleming valfi (vakum diyodu); 1906–07 — De Forest'un Audion triyodu.
- 1947 — Bardeen ve Brattain, Bell Labs'ta nokta temaslı transistörü gösterir; 1948 — Shockley'in eklem transistörü.
- 1958–59 — Kilby (Texas Instruments) ve Noyce (Fairchild) entegre devre patentleri.
- 1968 — Fairchild μA741; 1972 civarı — Tektronix 465 analog osiloskop (endüstri standardı 100 MHz sınıfı taşınabilir kapsam).

## 3. Kaynaklar
- A. S. Sedra, K. C. Smith, *Microelectronic Circuits* — diyot, BJT, MOSFET, DC önyargı ve küçük sinyal bölümleri.
- R. L. Boylestad, L. Nashelsky, *Electronic Devices and Circuit Theory* — cihaz fiziği ve DC analiz.
- P. Horowitz, W. Hill, *The Art of Electronics* — pratik devre tasarımı, bölüm 1–3.
- B. Razavi, *Fundamentals of Microelectronics* — yarı iletken fiziği ve yükselteçler.
- TI, ON Semiconductor 2N3904 / 1N4007 / TIP31 veri sayfaları; IEC 60063 (E-serisi), IEC 60747 (yarı iletken cihazlar), JEDEC JESD22-A114 (HBM ESD).
- Wikimedia Commons lisans/atıf zinciri: `docs/KAYNAKCA.md` ve `public/img/history/_downloads.json`.
