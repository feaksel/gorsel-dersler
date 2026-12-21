export default String.raw`
<h3>Link bütçesi: desibellerle güç muhasebesi</h3>
<p>Bir uydu bağlantısının çalışıp çalışmayacağı, vericinin ürettiği güçten alıcıdaki gürültüye kadar tüm kazanç ve kayıpların tek bir hesapta toplanmasıyla anlaşılır. Desibel kullanmak, çarpma ve bölmeleri toplama–çıkarmaya çevirir; böylece uzun zincirler hata yapmadan izlenebilir.</p>

<div class="fcard">
  <span class="flabel">TEMEL LİNK DENKLEMLERİ</span>
  <div class="fmath">$$\text{EIRP} = P_t + G_t - L_t \quad [\text{dBW}]$$</div>
  <div class="fmath">$$\text{FSPL} = 20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right) = 32{,}44 + 20\log_{10} d_{\text{km}} + 20\log_{10} f_{\text{MHz}}$$</div>
  <div class="fmath">$$C/N_0 = \text{EIRP} - \text{FSPL} + G/T + 228{,}6 \quad [\text{dB-Hz}]$$</div>
  <p>Son satırdaki 228,6 = <span class="inline-math">$-10\log_{10}(k)$</span>, <span class="inline-math">$k = 1{,}380649\times10^{-23}\ \text{J/K} = -228{,}6\ \text{dBW/K/Hz}$</span>’dir. <span class="inline-math">$G/T$</span> dB/K cinsindendir. Gürültü tabanı <span class="inline-math">$N_0 = kT$</span>’dir ve 290 K’de −174 dBm/Hz’e karşılık gelir.</p>
</div>

<div class="fcard">
  <span class="flabel">MODÜLASYON EŞİĞİ VE MARJ</span>
  <div class="fmath">$$C/N = C/N_0 - 10\log_{10}\!\left(R_s(1+\alpha)\right) \quad [\text{dB}]$$</div>
  <div class="fmath">$$\text{Marj} = C/N - \left(\frac{E_s}{N_0}\right)_{\text{gerekli}}, \qquad R_b = R_s \log_2 M\,R_c$$</div>
  <p><span class="inline-math">$R_s$</span> sembol hızı (Msym/s), <span class="inline-math">$\alpha$</span> yuvarlanma faktörü (DVB-S2’de 0,20–0,35), <span class="inline-math">$M$</span> takımyıldız nokta sayısı, <span class="inline-math">$R_c$</span> kod oranıdır. <span class="inline-math">$(E_s/N_0)_{\text{gerekli}}$</span> AWGN’de QEF için DVB-S2 tablolarından alınır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — LEO 12 GHz aşağı yön linki</h4>
  <ol>
    <li>Veriler: <span class="inline-math">$f = 12\ \text{GHz}$</span>, eğik mesafe <span class="inline-math">$d = 700\ \text{km}$</span>, <span class="inline-math">$\text{EIRP} = 10\ \text{dBW}$</span>, <span class="inline-math">$G/T = 8\ \text{dB/K}$</span>.</li>
    <li>FSPL: <span class="inline-math">$92{,}45 + 20\log_{10}700 + 20\log_{10}12 = 92{,}45 + 56{,}90 + 21{,}58 = 170{,}93\ \text{dB}$</span>.</li>
    <li><span class="inline-math">$C/N_0 = 10 - 170{,}93 + 8 + 228{,}6 = 75{,}67\ \text{dB-Hz}$</span>.</li>
    <li>Sembol hızı <span class="inline-math">$R_s = 10\ \text{Msym/s}$</span>, <span class="inline-math">$\alpha = 0{,}2$</span> → gürültü bandı 12 MHz → <span class="inline-math">$10\log_{10}(12\times10^6) = 70{,}79\ \text{dB-Hz}$</span>.</li>
    <li><span class="inline-math">$C/N = 75{,}67 - 70{,}79 = 4{,}88\ \text{dB}$</span>. QPSK 3/4 kademesi için <span class="inline-math">$(E_s/N_0)_{\text{gerekli}} \approx 4{,}0\ \text{dB}$</span>; marj ≈ <span class="inline-math">$+0{,}9\ \text{dB}$</span>.</li>
    <li>Veri hızı: <span class="inline-math">$R_b = 10\times2\times0{,}75 = 15\ \text{Mbit/s}$</span>. Marj düşükse ya daha düşük kademe (QPSK 1/2) ya daha büyük anten ya da daha yüksek EIRP gerekir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — GEO DVB-S2 yayını</h4>
  <ol>
    <li>Veriler: <span class="inline-math">$f = 12\ \text{GHz}$</span>, <span class="inline-math">$d = 38\,000\ \text{km}$</span>, <span class="inline-math">$\text{EIRP} = 50\ \text{dBW}$</span>, <span class="inline-math">$G/T = 22\ \text{dB/K}$</span>, <span class="inline-math">$R_s = 27{,}5\ \text{Msym/s}$</span>.</li>
    <li>FSPL: <span class="inline-math">$92{,}45 + 20\log_{10}38000 + 21{,}58 = 92{,}45 + 91{,}60 + 21{,}58 = 205{,}63\ \text{dB}$</span>.</li>
    <li><span class="inline-math">$C/N_0 = 50 - 205{,}63 + 22 + 228{,}6 = 94{,}97\ \text{dB-Hz}$</span>.</li>
    <li><span class="inline-math">$\alpha = 0{,}2$</span> için bant 33 MHz → <span class="inline-math">$10\log_{10}(33\times10^6) = 75{,}19\ \text{dB-Hz}$</span>; <span class="inline-math">$C/N = 19{,}78\ \text{dB}$</span>.</li>
    <li>16APSK 3/4 eşiği ≈ 10,2 dB olduğundan marj ≈ 9,6 dB kalır; bu marj yağmur zayıflaması ve yaşlanma için tampon görevi görür.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — ITU-R P.838 ile yağmur zayıflaması</h4>
  <ol>
    <li>ITU-R P.838-3 Tablo 5’ten 12 GHz yatay polarizasyon için <span class="inline-math">$k_H = 0{,}02386$</span>, <span class="inline-math">$\alpha_H = 1{,}1825$</span>.</li>
    <li>Yağış şiddeti <span class="inline-math">$R = 25\ \text{mm/sa}$</span> için özgül zayıflama: <span class="inline-math">$\gamma_R = k R^\alpha = 0{,}02386\times25^{1{,}1825}$</span>.</li>
    <li><span class="inline-math">$25^{1{,}1825} = e^{1{,}1825\ln25} = e^{3{,}805} \approx 44{,}9$</span>; <span class="inline-math">$\gamma_R \approx 0{,}02386\times44{,}9 \approx 1{,}07\ \text{dB/km}$</span>.</li>
    <li>Basitleştirilmiş 3 km kalınlığında yağmur katmanı ve elevasyon <span class="inline-math">$\theta = 40^\circ$</span> için eğik yol: <span class="inline-math">$L = 3/\sin40^\circ = 4{,}67\ \text{km}$</span>.</li>
    <li>Zayıflama: <span class="inline-math">$A_{\text{yağmur}} = \gamma_R L \approx 1{,}07\times4{,}67 \approx 5{,}0\ \text{dB}$</span>. Gerçek ITU-R P.618 hesabı ayrıca etkin yol indirgeme faktörü uygular; bu dersin laboratuvarı basitleştirilmiş modeli açıkça belirtir.</li>
    <li>Aynı yağışta 20 GHz için <span class="inline-math">$k_H = 0{,}09164$</span>, <span class="inline-math">$\alpha_H = 1{,}0568$</span> → <span class="inline-math">$\gamma_R = 0{,}09164\times25^{1{,}0568} \approx 2{,}74\ \text{dB/km}$</span>; kayıp ≈ <span class="inline-math">12{,}8\ \text{dB}$</span>, yani 12 GHz’in 2,5 katından fazla.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> <span class="inline-math">$C/N_0$</span> ile <span class="inline-math">$C/N$</span>’i karıştırmak. <span class="inline-math">$C/N_0$</span> bant genişliğinden bağımsızdır (dB-Hz); <span class="inline-math">$C/N$</span> ise kullanılan gürültü bandına bölünmüş halidir (dB). 70 dB-Hz değeri 1 MHz’de 10 dB, 36 MHz’de ise yalnızca 14,4 dB’lik bir C/N’e karşılık gelir. İkinci yaygın hata, EIRP’yi dBW ile dBm arasında karıştırmaktır: 1 dBW = 30 dBm, <span class="inline-math">$0\ \text{dBW} = 1\ \text{W}$</span>.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek yer istasyonlarında yağmur marjı yalnızca yıllık istatistikle değil, anlık ölçümle de yönetilir: modem <span class="inline-math">$C/N_0$</span>’ı sürekli izler ve ACM kademesini düşürür. Tropik bölgelerde yağmur katmanı daha yüksek ve damlalar daha büyük olduğundan aynı R değerinde kayıp artar; bu yüzden yer istasyonu tasarımı bölgesel yağış iklimine göre yapılır.
</div>

<h3>G/T, anten kazancı ve gürültü sıcaklığı</h3>
<p>Parabol antenin kazancı <span class="inline-math">$G = \eta(\pi D/\lambda)^2$</span> ile büyür; <span class="inline-math">$\eta$</span> tipik olarak 0,55–0,70’tir. Hüzme genişliği <span class="inline-math">$\theta_{3dB} \approx 70^\circ\lambda/D$</span>’dir. Alıcı sistemin gürültü sıcaklığı <span class="inline-math">$T_{\text{sys}} = T_{\text{anten}} + T_{\text{LNB}} + L_{\text{kablo}}T_0 + \dots$</span> bileşenlerinden oluşur; kablo kaybı LNB’den önce geldiği için sistem gürültüsünü doğrudan yükseltir. Bu yüzden LNB mümkün olduğunca çanağın odağına, kısa kablo ve düşük kayıplı bağlantılarla yerleştirilir. 12 GHz’de 2,4 m çanak ve 0,65 verimle <span class="inline-math">$G \approx 47{,}7\ \text{dBi}$</span>; 100 K sistem sıcaklığıyla <span class="inline-math">$G/T \approx 47{,}7 - 20 = 27{,}7\ \text{dB/K}$</span> elde edilir.</p>

<p><strong>Kaynaklar:</strong> Recommendation ITU-R P.838-3 (03/2005) Tablo 5; ITU-R P.618-14; ETSI EN 302 307-1 (DVB-S2); Wertz &amp; Larson, <em>SMAD</em>; Maral &amp; Bousquet, <em>Satellite Communications Systems</em> (6. baskı).</p>
`;
