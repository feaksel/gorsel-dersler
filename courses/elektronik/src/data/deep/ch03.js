export default String.raw`
<h3>Yarı iletken fiziğine giriş</h3>
<p>İletkenlerde valans ve iletim bantları üst üste binmiştir; yalıtkanlarda bant aralığı birkaç elektronvoltun üzerindedir. Silisyumun oda sıcaklığındaki bant aralığı <span class="inline-math">$E_g\approx1{,}12\ \text{eV}$</span>’tur; bu değer ne tam iletken ne de yalıtkan olduğu için onu sıcaklık, ışık ve katkı maddeleriyle kontrol edilebilir kılar. Saf silisyuma beş değerlikli fosfor veya arsenik katmak fazla elektron verir (N tipi, donör), üç değerlikli bor katmak ise boşluk verir (P tipi, akseptör). Katkı derişimi genellikle milyonda bir mertebesindedir; buna rağmen iletkenliği kat kat artırır.</p>

<div class="fcard">
  <span class="flabel">TERMAL GERİLİM VE SHOCKLEY DENKLEMİ</span>
  <div class="fmath">$$V_T=\frac{kT}{q}\approx25{,}85\ \text{mV}\ (T=300\ \text{K}),\qquad I_D=I_S\left(e^{V_D/(nV_T)}-1\right)$$</div>
  <p>İdealite faktörü <span class="inline-math">$n$</span> 1 ile 2 arasındadır; tuzaklı rekombinasyon akımı arttıkça 2’ye yaklaşır. <span class="inline-math">$I_S$</span> doyum (kaçak) akımıdır ve her 10 °C sıcaklık artışında yaklaşık iki katına çıkar.</p>
</div>

<h3>PN eklemi ve tükenim bölgesi</h3>
<p>N ve P bölgeleri birleştiğinde çoğunluk taşıyıcıları karşı tarafa difüzyonla geçer ve eklem civarında geride iyonlaşmış katkı atomlarından oluşan hareketli yük içermeyen bir <strong>tükenim bölgesi</strong> kalır. Bu bölgedeki sabit yükler bir iç elektrik alan ve yaklaşık 0,7 V’luk bir potansiyel bariyer oluşturur. İleri beslemede bariyer alçalır, tükenim bölgesi daralır ve difüzyon akımı üstel olarak artar. Ters beslemede bariyer yükselir, tükenim bölgesi genişler ve yalnızca azınlık taşıyıcılarının oluşturduğu küçük kaçak akım akar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Diyot üzerindeki gerilim düşüşü</h4>
  <ol>
    <li>Doyum akımı <span class="inline-math">$I_S=10^{-12}\ \text{A}$</span>, <span class="inline-math">$n=1$</span> olan diyottan <span class="inline-math">$1\ \text{mA}$</span> akıtmak için gereken gerilim: <span class="inline-math">$V=nV_T\ln(I_D/I_S+1)$</span>.</li>
    <li><span class="inline-math">$V=25{,}85\ \text{mV}\cdot\ln(10^{-3}/10^{-12}+1)\approx25{,}85\cdot20{,}72=0{,}536\ \text{V}$</span>.</li>
    <li>Akım on kat artırılırsa gerilim yalnızca <span class="inline-math">$V_T\ln10\approx59{,}5\ \text{mV}$</span> artar.</li>
    <li>Gerçek bir silisyum diyotta seri direnç ve rekombinasyon nedeniyle tipik düşüş 0,6–0,7 V’tur; yukarıdaki hesap ideal eklem davranışını gösterir.</li>
  </ol>
</div>

<h3>Diyot uygulamaları: doğrultma, kırpma, zener</h3>
<p>Tek diyotlu yarım dalga doğrultucuda yalnızca pozitif yarım dalgalar geçer; köprü doğrultucuda dört diyot her iki yarım dalgayı aynı yönde yüke aktarır. Doğrultucu çıkışına büyük bir kondansatör bağlanınca tepe aralarında yük kondansatörden beslenir ve gerilim dalgalanması küçülür. Zener diyodu ters kırılma bölgesinde çalıştırılarak gerilim referansı veya basit regülatör olarak kullanılır. LED’ler ileri yönlü akımla ışık üretir; renkleri yarı iletkenin bant aralığına göre kırmızıdan mor ötesine değişir.</p>

<div class="fcard">
  <span class="flabel">DOĞRULTUCU VE DALGALANMA</span>
  <div class="fmath">$$V_p=\sqrt2\,V_{rms},\qquad V_{dc}\approx\frac{V_{p}-n_dV_D}{1+\frac{1}{2R_Lf_rC}},\qquad V_r\approx\frac{V_{dc}}{R_Lf_rC}$$</div>
  <p>Yarım dalgada <span class="inline-math">$n_d=1$</span> ve <span class="inline-math">$f_r=f$</span>; köprüde <span class="inline-math">$n_d=2$</span> ve <span class="inline-math">$f_r=2f$</span>’tir. Yaklaşık formüller, tepe geriliminin dalgalanmanın çok üzerinde olduğu ve kondansatörün şarj süresinin periyoda göre kısa olduğu varsayımına dayanır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Köprü doğrultucu + filtre</h4>
  <ol>
    <li>On iki volt efektif değerinde elli hertzlik kaynak: <span class="inline-math">$V_p=12\sqrt2=16{,}97\ \text{V}$</span>.</li>
    <li>Köprüde iki diyot düşüşü: <span class="inline-math">$V_{p,out}=16{,}97-2\cdot0{,}7=15{,}57\ \text{V}$</span>.</li>
    <li>Bin mikrofarad kondansatör ve bin ohm yükte dalgalanma frekansı <span class="inline-math">$f_r=100\ \text{Hz}$</span>; <span class="inline-math">$R_Lf_rC=1000\cdot100\cdot10^{-3}=100$</span>.</li>
    <li>Ortalama çıkış: <span class="inline-math">$V_{dc}\approx15{,}57/(1+1/200)=15{,}49\ \text{V}$</span>.</li>
    <li>Tepe arası dalgalanma: <span class="inline-math">$V_r\approx15{,}49/100=0{,}155\ \text{V}$</span>. Aynı kapasite yarım dalgada <span class="inline-math">$f_r=50\ \text{Hz}$</span> olduğundan iki kat dalgalanma verir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Zener regülatörü</h4>
  <ol>
    <li>On iki volt giriş, seri <span class="inline-math">$R_s=220\ \Omega$</span>, <span class="inline-math">$V_Z=5{,}1\ \text{V}$</span> ve <span class="inline-math">$R_L=1\ \text{k}\Omega$</span>.</li>
    <li>Seri direnç akımı: <span class="inline-math">$I_{Rs}=(12-5{,}1)/220=31{,}36\ \text{mA}$</span>.</li>
    <li>Yük akımı: <span class="inline-math">$I_L=5{,}1/1000=5{,}10\ \text{mA}$</span>.</li>
    <li>Zener akımı: <span class="inline-math">$I_Z=31{,}36-5{,}10=26{,}26\ \text{mA}$</span>; zener gücü <span class="inline-math">$5{,}1\cdot26{,}26\ \text{mA}=134\ \text{mW}$</span>.</li>
    <li>Giriş on beş volta çıkarsa <span class="inline-math">$I_{Rs}=(15-5{,}1)/220=45\ \text{mA}$</span>, <span class="inline-math">$I_Z=39{,}9\ \text{mA}$</span> ve güç <span class="inline-math">$203\ \text{mW}$</span> olur; zener 250 mW’lık seçilmelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Doğrultucu diyotunun tepe ters gerilimini yalnızca kaynak tepesine eşit sanmak: kapasitörlü yarım dalgada diyot ters yönde yaklaşık <span class="inline-math">$2V_p$</span>’ye, köprüde <span class="inline-math">$V_p$</span>’ye maruz kalır; parça buna göre seçilmelidir. LED’i seri direnç olmadan gerilim kaynağına bağlamak akımı kontrolsüz bırakır ve LED’i anında yakar. Zenerin yük akımı seri direnç akımını aşarsa regülasyon çöker; bu durum kontrol edilmeden kullanılmamalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir diyodu multimetreyle test ederken ölçü aleti genellikle birkaç miliamperlik bir test akımı verir ve sağlam bir silisyum diyotta 0,5–0,7 V, ters yönde “OL” gösterir. Güç diyotlarında gövde sıcaklığı artınca ileri düşüş azalır; paralel bağlanan diyotlar akımı eşit paylaşmaz, bu yüzden akım paylaşım direnci kullanılır. Yüksek hızlı anahtarlamada ise diyotun ters kurtarma süresi ve kapasitesi, seçimi seri doğrultucudan tamamen farklı kurallara bağlar.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 3–4; Neamen, <em>Semiconductor Physics and Devices</em>; Sze &amp; Ng, <em>Physics of Semiconductor Devices</em> (3. baskı); 1N400x / 1N4148 / BZX84 veri sayfaları; IEC 60747 yarı iletken cihaz standartları; Vishay ve ON Semiconductor doğrultucu uygulama notları.</p>
`;
