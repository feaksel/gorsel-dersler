export default String.raw`
<h3>Dört büyüklük, tek dil</h3>
<p>Elektronik, doğanın dört temel büyüklüğünü devre diline çevirerek başlar: <strong>yük</strong> (Q, coulomb), <strong>gerilim</strong> (V, volt), <strong>akım</strong> (I, amper) ve <strong>direnç</strong> (R, ohm). Yük, elektron fazlalığı veya eksikliğidir; bir coulomb yaklaşık <span class="inline-math">$6{,}242\times10^{18}$</span> elemanter yüktür. Gerilim, birim yükü iki nokta arasında taşımak için gereken enerjidir; akım ise bir kesitten saniyede geçen yük miktarıdır. Direnç, bu akışa gösterilen karşı koymadır. Bu tanımlar ezber değil, birimlerin birbirini nasıl ürettiğini gösteren zincirlerdir.</p>

<div class="fcard">
  <span class="flabel">TANIMLAR</span>
  <div class="fmath">$$I=\frac{dQ}{dt},\qquad V=\frac{dW}{dQ},\qquad R=\frac{V}{I},\qquad P=V\cdot I$$</div>
  <p>Bir amper saniyede bir coulomb, bir volt coulomb başına bir joule, bir ohm volt bölü amperdir. Bir watt ise saniyede bir joule enerji aktarımıdır.</p>
</div>

<p>Dikkat edilmesi gereken incelik şudur: elektronların sürüklenme hızı bir telde milimetre bölü saniye mertebesindedir; buna karşılık elektromanyetik alanın kurduğu düzen iletkende ışık hızına yakın bir hızla yayılır. Lambayı açtığınızda elektronlar sizi bekletmez; çünkü tüm tel boyunca zaten var olan serbest elektronlar aynı anda itilmeye başlar. Bu yüzden devre analizinde tek tek elektronların yolculuğunu değil, akım ve gerilim gibi toplu büyüklükleri izleriz.</p>

<h3>Ohm yasası ve doğrusallığın sınırı</h3>
<p>Georg Simon Ohm, 1827’de yayımladığı çalışmasında metalik iletkenlerde gerilim ile akım arasında sabit bir oran buldu. Bu oran dirençtir ve birimin adı da onun onuruna verilmiştir. Ancak Ohm yasası evrensel bir doğa yasası değil, <em>belirli bir malzeme sınıfı için geçerli bir modeldir</em>. Diyot, LED, akkor ampul ve termistör gibi elemanlarda direnç gerilim veya sıcaklıkla değişir; bunlara doğrusal olmayan elemanlar denir. Akkor bir ampulün soğuk direnci, çalışma direncinin yaklaşık onda biri kadardır; bu yüzden ilk anda yüksek bir yolma akımı çeker.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Dört ohm luk direnç</h4>
  <ol>
    <li>On iki voltluk kaynak dört ohm luk dirence bağlanıyor: <span class="inline-math">$I=12/4=3\ \text{A}$</span>.</li>
    <li>Dirençte harcanan güç: <span class="inline-math">$P=V\cdot I=12\cdot3=36\ \text{W}$</span>.</li>
    <li>Kontrol: <span class="inline-math">$I^2R=9\cdot4=36\ \text{W}$</span> ve <span class="inline-math">$V^2/R=144/4=36\ \text{W}$</span> aynı sonucu verir.</li>
    <li>Bir saatlik enerji: <span class="inline-math">$W=P\cdot t=36\ \text{W}\times3600\ \text{s}=129{,}6\ \text{kJ}$</span>. Bu, tipik bir çeyrek vatlık direnç için yüzlerce kat fazlasıdır; parça anında yanar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Pil enerjisi ve çalışma süresi</h4>
  <ol>
    <li>Dokuz voltluk, beş yüz miliamper-saatlik pil: <span class="inline-math">$Q=0{,}5\ \text{Ah}$</span>, <span class="inline-math">$W=9\cdot0{,}5=4{,}5\ \text{Wh}$</span>.</li>
    <li>Joule cinsinden: <span class="inline-math">$4{,}5\times3600=16{,}2\ \text{kJ}$</span>.</li>
    <li>Bu pil üç ohm luk bir yüke bağlanırsa akım <span class="inline-math">$I=9/3=3\ \text{A}$</span> olur; pratikte bu akım pili zorlar ve iç direnç düşüşü hesaba katılmalıdır.</li>
    <li>Daha gerçekçi yüz ohm luk yükte akım <span class="inline-math">$90\ \text{mA}$</span>, süre ideal olarak <span class="inline-math">$0{,}5/0{,}09\approx5{,}6\ \text{saat}$</span> olur; verim kayıplarıyla bu süre kısalır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Şebeke ampulü</h4>
  <ol>
    <li>Yüz vatlık bir ampul iki yüz otuz volt şebekede çalışıyor: <span class="inline-math">$I=P/V=100/230\approx0{,}435\ \text{A}$</span>.</li>
    <li>Çalışma direnci: <span class="inline-math">$R=V^2/P=52900/100=529\ \Omega$</span>.</li>
    <li>On saatlik kullanım: <span class="inline-math">$W=0{,}1\ \text{kW}\times10\ \text{h}=1\ \text{kWh}=3{,}6\ \text{MJ}$</span>.</li>
    <li>Ampul soğukken direnci çok daha düşük olduğundan ilk anda şebekeden birkaç kat akım çeker; bu yüzden akkor ampullerin ömrü anahtarlama anında kısalır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Birim öneklerini karıştırmak: <span class="inline-math">$1\ \text{k}\Omega=10^3\ \Omega$</span>, <span class="inline-math">$1\ \mu\text{F}=10^{-6}\ \text{F}$</span>. Güç formülüne direnci kiloohm, gerilimi volt koyarsanız sonuç miliwatt değil, milivatın binde biri çıkar. Ayrıca miliamper-saat ile miliamperi aynı sanmak yaygındır: biri yük, diğeri akımdır. Şebeke gerilimiyle çalışan devrelerde 230 V ölümcüldür; enerji verilmiş devreye asla dokunulmaz, izolasyon trafosu ve uygun CAT kademeli ölçü aleti kullanılır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Masaüstü bir multimetrenin voltaj girişi tipik olarak 10 MΩ’dur. Yüksek empedanslı bir devrede (örneğin 1 MΩ’luk bir bölücü) bu giriş direnci paralel düşerek ölçümü bozar; 10:1 prob veya tampon yükselteç kullanılır. Akım ölçerken ölçü aletinin düşük dirençli akım girişi seri bağlanır; yanlışlıkla voltaj kademesindeyken akım girişine bağlamak sigortayı attırır veya devreyi kısa devre eder. Ölçüm öncesi kademe, prob yeri ve referans toprağı daima kontrol edilir.
</div>

<div class="key-grid">
  <div><strong>1 C</strong><span>6,242×10¹⁸ elektronun yükü</span></div>
  <div><strong>1 A</strong><span>saniyede 1 C yük akışı</span></div>
  <div><strong>1 V</strong><span>coulomb başına 1 joule enerji</span></div>
  <div><strong>1 Ω</strong><span>1 V gerilimde 1 A akım</span></div>
</div>

<p><strong>Kaynaklar ve standartlar:</strong> BIPM SI Brochure (9. baskı, 2019) temel birim tanımları; NIST CODATA 2022 elemanter yük ve Boltzmann sabiti; Georg Simon Ohm, <em>Die galvanische Kette, mathematisch bearbeitet</em> (1827); IEC 60063 direnç/kondansatör E-serisi; IEC 61010-1 ölçü aletleri güvenlik sınıfları; OpenStax <em>University Physics Vol. 2</em> elektrik bölümleri.</p>
`;
