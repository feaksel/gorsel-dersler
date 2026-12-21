export default String.raw`
<h3>Sinyal kaynağı ve yük: ölçümün başlangıç noktası</h3>
<p>Neredeyse her elektronik ölçüm bir sinyal kaynağı ve bir yükle başlar. Kaynağın çıkış empedansı, yükün giriş empedansı ve aradaki bağlantı hattı; ölçülen gerilimin, akımın ve gücün ne olacağını belirler. Bu üçlüyü anlamadan osiloskop ekranındaki genliğe veya güç ölçerin okumasına güvenmek mümkün değildir.</p>

<div class="fcard">
  <span class="flabel">GERİLİM BÖLÜCÜ VE YÜKLEME</span>
  <div class="fmath">$$V_L = V_{\text{açık}} \cdot \frac{R_L}{R_s + R_L}, \qquad \text{hata} = \frac{V_L - V_{\text{açık}}}{V_{\text{açık}}} = -\frac{R_s}{R_s + R_L}$$</div>
  <p>$V_{\text{açık}}$, kaynağın yüksüz çıkış gerilimidir. $R_L \gg R_s$ olduğunda yükleme hatası küçülür. Örneğin $R_s = 10\ \text{k}\Omega$ ve $R_L = 10\ \text{k}\Omega$ için $V_L = V_{\text{açık}}/2$ ve hata $\%{-50}$ olur.</p>
</div>

<h3>50 ohm dünyası ve dBm</h3>
<p>RF ve yüksek hızlı ölçüm sistemlerinde ortak referans empedans $Z_0 = 50\ \Omega$’dur. Bu seçim; koaksiyel kabloların güç taşıma kapasitesi, kayıp ve mekanik boyutlar arasındaki tarihsel dengenin sonucudur. Sistemin her yerinde 50 Ω kullanıldığında yansıma en aza iner ve güç hesapları tek bir referansla yapılabilir.</p>

<div class="fcard">
  <span class="flabel">50 Ω’DA GÜÇ VE dBm</span>
  <div class="fmath">$$P = \frac{V_{\text{rms}}^2}{R}, \qquad P_{\text{dBm}} = 10\log_{10}\!\left(\frac{P}{1\ \text{mW}}\right), \qquad V_{\text{rms}} = \sqrt{R \cdot 10^{(P_{\text{dBm}}-30)/10}}$$</div>
  <p>0 dBm = 1 mW. 50 Ω üzerinde $V_{\text{rms}} = \sqrt{50 \times 0{,}001} = 0{,}2236\ \text{V}$. Tersine 1 V rms, 50 Ω’da 20 mW = +13,01 dBm’dir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Eşleşmiş ve uyumsuz yük</h4>
  <ol>
    <li>Açık devre çıkışı $2{,}0\ \text{V}_{\text{pp}}$ olan bir kaynağın seri direnci $R_s = 50\ \Omega$.</li>
    <li>$R_L = 50\ \Omega$ ise $V_L = 2{,}0 \times 50/(50+50) = 1{,}0\ \text{V}_{\text{pp}}$.</li>
    <li>$R_L = 75\ \Omega$ ise $V_L = 2{,}0 \times 75/125 = 1{,}2\ \text{V}_{\text{pp}}$.</li>
    <li>Yansıma katsayısı: $\Gamma = (75-50)/(75+50) = 0{,}20$; $\text{VSWR} = (1+0{,}2)/(1-0{,}2) = 1{,}50$.</li>
    <li>Geri dönüş kaybı: $\text{RL} = -20\log_{10}(0{,}20) = 13{,}98\ \text{dB}$; yansıyan güç oranı $|\Gamma|^2 = 0{,}04 = \%4$.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: dBm ↔ gerilim dönüşümü</h4>
  <ol>
    <li>Bir sinyal üreteci 50 Ω yüke $+10\ \text{dBm}$ veriyor. Güç: $10^{(10-30)/10} = 0{,}01\ \text{W} = 10\ \text{mW}$.</li>
    <li>Etkin gerilim: $V_{\text{rms}} = \sqrt{0{,}01 \times 50} = 0{,}707\ \text{V}$; tepe-tepe sinüs için $V_{\text{pp}} = 2\sqrt{2} \times 0{,}707 = 2{,}00\ \text{V}_{\text{pp}}$.</li>
    <li>Aynı gerilim 75 Ω yüke uygulansaydı güç $0{,}707^2/75 = 6{,}67\ \text{mW}$, yani +8,24 dBm olurdu. Üreteç çıkışı 50 Ω’a göre kalibre edildiğinden 75 Ω yükte güç ve gerilim değişir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Tampon ile yükleme hatasını azaltmak</h4>
  <ol>
    <li>Kaynak: $V_{\text{açık}} = 5{,}00\ \text{V}$, $R_{\text{out}} = 10\ \text{k}\Omega$. Yük: $R_L = 10\ \text{k}\Omega$.</li>
    <li>Doğrudan bağlantıda $V_L = 5{,}00 \times 10/(10+10) = 2{,}50\ \text{V}$; hata $\%{-50}$.</li>
    <li>Girişi $1\ \text{M}\Omega$, çıkışı $10\ \Omega$ olan bir tampon eklendiğinde tampon girişindeki gerilim $5{,}00 \times 1\ \text{M}/(1\ \text{M}+10\ \text{k}) = 4{,}950\ \text{V}$.</li>
    <li>Tampon çıkışı $10\ \text{k}\Omega$ yüke bağlanınca $V_L = 4{,}950 \times 10\ \text{k}/(10\ \text{k}+10) = 4{,}945\ \text{V}$; toplam hata yaklaşık $\%{-1{,}1}$.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Sinyal üretecinin ekranındaki genliği yüke giden gerilim sanmak. Birçok üreteç genliği “50 Ω yüke göre” belirtir; yük açık devre ise gerilim iki katına çıkar. Ayrıca osiloskobun girişini 50 Ω’a almak, yüksek empedanslı bir devreye 50 Ω yük bağlamak demektir; bu birçok devreyi çalışmaz hale getirir veya bozar.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir kart tasarımında 75 Ω ölçüm hattı osiloskoba doğrudan bağlandığı için 1,5 VSWR ile yansımalar görülüyordu. Sorunun osiloskop değil, hattın sonundaki uyumsuz sonlandırma olduğu anlaşıldı. Eller serbest bir BNC tee üzerindeki 50 Ω geçişli sonlandırıcı takıldığında kenar üzerindeki basamak yankısı kayboldu. Ölçüm başlamadan önce “bu noktada yük ne?” sorusu sormak, saatler kazandırır.
</div>

<div class="key-grid">
  <div><strong>Yükleme</strong><span>$R_L \gg R_s$ olmalı; prob, tampon ve 10x zayıflatma devreyi korur.</span></div>
  <div><strong>Yansıma</strong><span>$\Gamma=(Z_L-Z_0)/(Z_L+Z_0)$; 50 Ω uyumlu yükte sıfırdır.</span></div>
  <div><strong>dBm</strong><span>50 Ω’da 0 dBm = 223,6 mV rms = 1 mW.</span></div>
  <div><strong>AWG</strong><span>Örnekleme saati ve yeniden yapılandırma süzgeci dalga şeklinin sınırlarını belirler.</span></div>
</div>
`;
