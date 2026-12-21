export default String.raw`
<h3>Bipolar transistörün yapısı ve akım kazancı</h3>
<p>Bipolar transistör, iki PN eklemi arasında çok ince bir baz bölgesi barındıran üç bölgeli bir cihazdır: NPN veya PNP. Emetörden enjekte edilen çoğunluk taşıyıcılarının büyük kısmı bazdan geçerek kollektöre ulaşır; bazda yalnızca küçük bir kısmı rekombine olur. Bu nedenle kollektör akımı baz akımının β katıdır. Emetör akımı ise iki toplamıdır. β transistörden transistöre geniş bir dağılım gösterir ve sıcaklıkla artar; bu yüzden devre tasarımında β’ya doğrudan güvenilmez, negatif geri besleme ile dengelenir.</p>

<div class="fcard">
  <span class="flabel">BJT TEMEL BAĞINTILARI</span>
  <div class="fmath">$$I_E=I_C+I_B,\qquad \beta=\frac{I_C}{I_B},\qquad \alpha=\frac{I_C}{I_E}=\frac{\beta}{\beta+1},\qquad I_C=I_S e^{V_{BE}/V_T}$$</div>
  <p>Oda sıcaklığında <span class="inline-math">$V_{BE}\approx0{,}6\text{–}0{,}7\ \text{V}$</span> ve <span class="inline-math">$V_T\approx25{,}85\ \text{mV}$</span>’tur. Baz-emetör gerilimi her 1 °C artışta yaklaşık 2 mV azalır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Akım kazancı ve emetör akımı</h4>
  <ol>
    <li><span class="inline-math">$\beta=150$</span> ve <span class="inline-math">$I_B=20\ \mu\text{A}$</span> ise <span class="inline-math">$I_C=150\cdot20=3000\ \mu\text{A}=3{,}00\ \text{mA}$</span>.</li>
    <li><span class="inline-math">$I_E=3{,}00+0{,}02=3{,}02\ \text{mA}$</span>.</li>
    <li><span class="inline-math">$\alpha=150/151=0{,}9934$</span>; emetör akımının yüzde 99,34’ü kollektöre ulaşır.</li>
    <li>Baz akımı sıfırlanırsa transistör kesime girer; baz akımı aşırı artırılıp kollektör-emetör gerilimi 0,2 V altına düşürülürse doyum bölgesine geçilir.</li>
  </ol>
</div>

<h3>Çalışma bölgeleri ve yük doğrusu</h3>
<p>BJT’nin çıkış karakteristikleri <span class="inline-math">$I_C$</span>–<span class="inline-math">$V_{CE}$</span> düzleminde baz akımı basamakları için çizilir. Kesimde iki eklem de kapalıdır, <span class="inline-math">$I_C\approx0$</span> ve <span class="inline-math">$V_{CE}\approx V_{CC}$</span>’dir. Aktif bölgede <span class="inline-math">$V_{CE}>0{,}2\ \text{V}$</span> ve eğriler neredeyse yataydır; akım baz akımıyla belirlenir. Doyumda ise <span class="inline-math">$V_{CE}\approx0{,}1\text{–}0{,}2\ \text{V}$</span>’a düşer, akım dış devre dirençleriyle sınırlanır. Dış devrenin çizdiği yük doğrusu ile seçilen baz akımı eğrisinin kesişimi çalışma noktasını (Q noktası) verir.</p>

<div class="fcard">
  <span class="flabel">YÜK DOĞRUSU VE KAZANÇ</span>
  <div class="fmath">$$I_C=\frac{V_{CC}-V_{CE}}{R_C+R_E},\qquad g_m=\frac{I_C}{V_T},\qquad r_\pi=\frac{\beta}{g_m},\qquad A_v\approx-\frac{R_C}{r_e'},\quad r_e'=\frac{V_T}{I_E}$$</div>
  <p>Emetör direnci kondansatörle baypas edilmişse küçük sinyal kazancı <span class="inline-math">$-R_C/r_e'$</span> ile yaklaşık hesaplanır. Baypas edilmezse negatif geri besleme devreye girer ve kazanç <span class="inline-math">$-R_C/(R_E+r_e')$</span> olur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Gerilim bölücülü önyargı</h4>
  <ol>
    <li><span class="inline-math">$V_{CC}=12\ \text{V}$</span>, <span class="inline-math">$R_1=47\ \text{k}\Omega$</span>, <span class="inline-math">$R_2=10\ \text{k}\Omega$</span>: <span class="inline-math">$V_{BB}=12\cdot10/57=2{,}105\ \text{V}$</span>, <span class="inline-math">$R_B=47\parallel10=8{,}246\ \text{k}\Omega$</span>.</li>
    <li><span class="inline-math">$V_{BE}=0{,}7\ \text{V}$</span>, <span class="inline-math">$R_C=2{,}2\ \text{k}\Omega$</span>, <span class="inline-math">$R_E=1\ \text{k}\Omega$</span>, <span class="inline-math">$\beta=150$</span> için <span class="inline-math">$I_B=(2{,}105-0{,}7)/(8246+151\cdot1000)=8{,}82\ \mu\text{A}$</span>.</li>
    <li><span class="inline-math">$I_C=150\cdot8{,}82\ \mu\text{A}=1{,}324\ \text{mA}$</span>, <span class="inline-math">$I_E=1{,}332\ \text{mA}$</span>.</li>
    <li><span class="inline-math">$V_E=I_ER_E=1{,}332\ \text{V}$</span>, <span class="inline-math">$V_C=12-1{,}324\cdot2{,}2=9{,}088\ \text{V}$</span>, <span class="inline-math">$V_{CE}=7{,}755\ \text{V}$</span>; transistör aktif bölgededir.</li>
    <li>Doyum akımı <span class="inline-math">$V_{CC}/(R_C+R_E)=3{,}75\ \text{mA}$</span>, kesim gerilimi 12 V’tur; Q noktası yük doğrusunun sağlıklı ortasındadır.</li>
  </ol>
</div>

<h3>Sıcaklık etkisi ve kararlılık</h3>
<p>BJT’de sıcaklık iki ters etki yapar: baz-emetör düşüşü azalır (daha çok akım) ve β artar (daha çok akım). İkisi de kollektör akımını sıcaklıkla yükseltir. Emetör direnci bu artışı negatif geri beslemeyle dizginler: akım arttıkça emetör gerilimi yükselir, baz-emetör gerilimi düşer ve akım geri çekilir. Emetör direnci yoksa sıcaklık artışı termal kaçışa ve parçanın bozulmasına yol açabilir. Bu yüzden güç transistörlerinde emetör balast dirençleri ve iyi ısı yayıcılar kullanılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — Ortak emetör kazancı ve sıcaklık kayması</h4>
  <ol>
    <li>Örnek 2’deki Q noktasında <span class="inline-math">$g_m=1{,}324\ \text{mA}/25{,}85\ \text{mV}=51{,}2\ \text{mS}$</span>.</li>
    <li><span class="inline-math">$r_e'=V_T/I_E=25{,}85\ \text{mV}/1{,}332\ \text{mA}=19{,}4\ \Omega$</span>.</li>
    <li>Emetör baypaslıysa <span class="inline-math">$A_v\approx-R_C/r_e'=-2200/19{,}4\approx-113$</span>; baypassız <span class="inline-math">$-2200/(1000+19{,}4)\approx-2{,}16$</span>.</li>
    <li>Sıcaklık 25 °C’den 100 °C’ye çıktığında <span class="inline-math">$V_{BE}$</span> yaklaşık 0,15 V azalır, β yaklaşık yüzde 45 artar; emetör direnci olmadan kollektör akımı birkaç katına çıkar ve Q noktası doyuma kayar.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Baz akımını yalnızca <span class="inline-math">$V_{BB}/R_B$</span> ile hesaplayıp emetörün (β+1) kat yansıyan direncini unutmak, Ib’yi onlarca kat büyük bulur. Saturation’da <span class="inline-math">$I_C=\beta I_B$</span> bağıntısını kullanmaya devam etmek de yanlıştır; doyumda akımı dış devre belirler. Küçük sinyal kazancını hesaplarken <span class="inline-math">$r_e'$</span> yerine 25 Ω sabitini kullanmak yaklaşık sonuç verir ama hassas tasarımda akıma bağlı gerçek değer hesaplanmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir NPN transistörü multimetrenin diyot kademesiyle test ederken baz-kolektör ve baz-emetör eklemleri ileri yönde 0,6–0,7 V gösterir; ters yönde açık devre okunmalıdır. Lehim sırasında aşırı ısı β’yı ve kaçak akımı bozar; bacakları mümkün olduğunca kısa tutup hızlı lehimlemek gerekir. Yükselteçte Q noktası ölçülürken kolektör-emetör geriliminin beslemenin yarısı civarında olduğundan emin olunur; bu, çıkış salınımına en geniş alanı bırakır.
</div>

<p><strong>Kaynaklar ve standartlar:</strong> Sedra &amp; Smith, <em>Microelectronic Circuits</em> (8. baskı) Bölüm 5–6; Millman &amp; Halkias, <em>Integrated Electronics</em>; TI ve ON Semiconductor 2N3904 / BC547 / TIP31 veri sayfaları; JEDEC JESD22 sıcaklık test yöntemleri; IEEE Std 315 semboller.</p>
`;
