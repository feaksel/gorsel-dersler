export default String.raw`
<h3>Maxwell’in dört denklemi: doğanın elektromanyetik anayasası</h3>
<p>Maxwell’in çalışmaları 1861–1865 arasında olgunlaştı; Hertz ise 1887’de kıvılcım aralıklı deneyleriyle elektromanyetik dalgaların varlığını ve ışıkla aynı hızda ilerlediğini deneysel olarak gösterdi.</p>

<div class="fcard">
  <span class="flabel">MAXWELL DENKLEMLERİ (BOŞLUK / GENEL)</span>
  <div class="fmath">$$\nabla\cdot\mathbf{E}=\frac{\rho}{\varepsilon_0},\qquad \nabla\cdot\mathbf{B}=0$$$$\nabla\times\mathbf{E}=-\frac{\partial\mathbf{B}}{\partial t},\qquad \nabla\times\mathbf{B}=\mu_0\mathbf{J}+\mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}$$</div>
  <p><strong>Gauss (E):</strong> Elektrik alan yüklerden doğar. <strong>Gauss (B):</strong> Manyetik tek kutuplu yük yoktur; B çizgileri kapalıdır. <strong>Faraday:</strong> Değişen B, etrafında elektrik alan doğurur (indüksiyon, jeneratör). <strong>Ampère–Maxwell:</strong> Akım ve değişen E manyetik alan doğurur; son terim <span class="inline-math">$\mu_0\varepsilon_0\,\partial\mathbf{E}/\partial t$</span> Maxwell’in eklediği “yer değiştirme akımı”dır ve boşlukta dalganın var olmasını sağlar.</p>
</div>

<h3>Dalga denklemi ve ışık hızı</h3>
<p>Boşlukta yük ve akım yokken denklemler birleştirilirse <span class="inline-math">$\nabla^2\mathbf{E}=\mu_0\varepsilon_0\,\partial^2\mathbf{E}/\partial t^2$</span> elde edilir. Bu, hızı <span class="inline-math">$c=1/\sqrt{\mu_0\varepsilon_0}\approx 299\,792\,458\ \text{m/s}$</span> olan bir dalga denklemidir. Boşluğun dalga empedansı <span class="inline-math">$\eta_0=\sqrt{\mu_0/\varepsilon_0}\approx 376{,}7\ \Omega\approx 377\ \Omega$</span>’dur. Bir ortamda hız <span class="inline-math">$v=c/n$</span>, dalga boyu <span class="inline-math">$\lambda=v/f$</span> olur.</p>

<div class="fcard">
  <span class="flabel">DÜZLEM DALGA & POYNTING</span>
  <div class="fmath">$$S = \frac{E\,B}{\mu_0} = \frac{E^2}{\eta_0}\ \left[\text{W/m}^2\right],\qquad \langle S\rangle = \frac{E_0^2}{2\eta_0}$$</div>
  <p>Poynting vektörü <span class="inline-math">$\mathbf{S}=(\mathbf{E}\times\mathbf{B})/\mu_0$</span> enerji akışının yönünü ve birim alandan saniyede geçen gücü verir. <strong>Polarizasyon</strong>, E vektörünün yayılma doğrultusuna dik düzlemde çizdiği eğridir: doğrusal, dairesel veya eliptik. Antenlerin hizalanması ve uydu haberleşmesindeki çift kutuplama (DP) bu kavrama dayanır.</p>
</div>

<h3>Antenler: boşluğa açılan kapı</h3>
<p>Sabit hızlı yük ışımaz; <strong>hızlanan</strong> yük ışır. Yarım dalga dipol <span class="inline-math">$L=\lambda/2$</span> olduğunda rezonansa girer; ışıma deseni eksen boyunca sıfır, dik yönde en büyüktür (halka/biçim “donut”). İdeal dipolün yönlülüğü <span class="inline-math">$1{,}64$</span>, yani <span class="inline-math">$2{,}15\ \text{dBi}$</span>’dir. Alıcı anten, gelen dalganın E alanını iletkenleri boyunca küçük bir gerilime çevirir; verici ile alıcı arasında karşılıklılık (reciprocity) geçerlidir.</p>

<div class="fcard">
  <span class="flabel">FRİİS DENKLEMİ & SERBEST UZAY YOL KAYBI</span>
  <div class="fmath">$$P_r = P_t G_t G_r \left(\frac{\lambda}{4\pi d}\right)^2,\qquad \mathrm{FSPL_{dB}} = 32{,}44 + 20\log_{10} d_{\text{km}} + 20\log_{10} f_{\text{MHz}}$$</div>
  <p>Friis denklemi, verici ve alıcı antenlerin birbirini gören (LOS) ve yansımasız bir ortamda olduğu varsayımıyla alınan gücü verir. <span class="inline-math">$d$</span> iki katına çıkarsa alınan güç <span class="inline-math">$6\ \text{dB}$</span> düşer. Aynı kazanç ve mesafede frekans iki katına çıkarsa da <span class="inline-math">$6\ \text{dB}$</span> ek kayıp olur; çünkü etkin açıklık <span class="inline-math">$A_e=G\lambda^2/(4\pi)$</span> dalga boyuyla küçülür. Pratikte buna ek olarak duvar, yağmur, atmosfer ve gövde kayıpları eklenir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek: Friis ile alınan güç</h4>
  <ol>
    <li>2,4 GHz’de <span class="inline-math">$\lambda = c/f = 3\times10^8 / 2{,}4\times10^9 = 0{,}125\ \text{m}$</span>.</li>
    <li><span class="inline-math">$d=100\ \text{m}$</span> için <span class="inline-math">$\lambda/(4\pi d) = 0{,}125/(1256{,}6) \approx 9{,}95\times10^{-5}$</span>; karesi <span class="inline-math">$\approx 9{,}9\times10^{-9}$</span> (−80,0 dB).</li>
    <li>Verici 20 dBm (100 mW), <span class="inline-math">$G_t=G_r=2\ \text{dBi}$</span> (faktör 1,58) olsun: <span class="inline-math">$P_r = 100\ \text{mW}\times1{,}58^2\times9{,}9\times10^{-9} \approx 2{,}5\ \text{nW}$</span>.</li>
    <li>dBm cinsinden: <span class="inline-math">$20+2+2-80 \approx -56\ \text{dBm}$</span>. 20 MHz’lik Wi-Fi kanalında gürültü tabanı <span class="inline-math">$\approx -174+73+6=-95\ \text{dBm}$</span> ise SNR ≈ 39 dB — rahat bir bağlantı.</li>
  </ol>
</div>

<h3>Kılavuzlu dalgalar: kablo neden bir dalga kılavuzudur?</h3>
<p>Koaksiyel kablo, iki iletken arasındaki TEM modlu dalgayı hapseder. Kısa bir kablo parçasının seri endüktansı <span class="inline-math">$L$</span> ve paralel kapasitesi <span class="inline-math">$C$</span>’dir; sonsuz uzun hattın giriş empedansı <span class="inline-math">$Z_0=\sqrt{L/C}$</span> olur. Tipik değerler: koaksiyelde <span class="inline-math">$50\ \Omega$</span> (RF test/telekom) veya <span class="inline-math">$75\ \Omega$</span> (video/kablo yayını), çift burguda <span class="inline-math">$100\ \Omega$</span> (Ethernet). Yük <span class="inline-math">$Z_L$</span> hattın empedansına eşit değilse gerilim yansıma katsayısı <span class="inline-math">$\Gamma=(Z_L-Z_0)/(Z_L+Z_0)$</span> olur; yansıyan gücün gelen güce oranı <span class="inline-math">$|\Gamma|^2$</span>’dir (uyumsuz yükte gücün <span class="inline-math">$1-|\Gamma|^2$</span>’si yüke aktarılır). Duran dalga oranı <span class="inline-math">$\mathrm{VSWR}=(1+|\Gamma|)/(1-|\Gamma|)$</span> olur. Açık devre <span class="inline-math">$\Gamma=+1$</span>, kısa devre <span class="inline-math">$\Gamma=-1$</span>, uyumlu yük <span class="inline-math">$\Gamma=0$</span>’dır. Smith diyagramı, seri/paralel reaktif elemanlarla <span class="inline-math">$\Gamma$</span>’yı merkeze taşıyan grafik hesap aracıdır.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> Anten “sinyali büyütmez”; enerjiyi yönlendirir, kazanç izotropik antene göre yönlülüktür. Daha yüksek frekans “her zaman daha hızlı” değildir: aynı kazançla yol kaybı artar, ama aynı mutlak bant genişliği daha küçük oransal bant demektir. Empedans uyumu yalnızca RF antenlerinde değil, 100 Ω Ethernet ve 50 Ω test ekipmanında da kritiktir; uyumsuzluk yansıma, duran dalga ve hatalı bitler üretir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> VNA (vektör ağ analizörü) ile <span class="inline-math">$S_{11}$</span> ölçümü, yansıma kaybını dB cinsinden verir: <span class="inline-math">$-15\ \text{dB}$</span> iyi bir uyum, <span class="inline-math">$-6\ \text{dB}$</span> ciddi uyumsuzluk demektir. Kabloyu bükmeden, konnektörleri torkla sıkarak ve kalibrasyonu ölçüm düzlemine taşıyarak ölçün; yoksa gördüğünüz yansımanın ne kadarı anten, ne kadarı test kablosu, bilemezsiniz.
</div>
`;
