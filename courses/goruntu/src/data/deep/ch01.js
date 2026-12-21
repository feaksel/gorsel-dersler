export default String.raw`
<h3>Pikselin anatomisi: konum, kanal, bit</h3>
<p>Sayısal bir görüntüde her pikselin bir konumu <span class="inline-math">$(m,n)$</span> ve bir ya da daha çok kanal değeri vardır. Gri görüntüde tek değer, RGB’de üç değer bulunur. Bit derinliği <span class="inline-math">$B$</span> her kanalın kaç basamakla temsil edildiğini söyler. Görüntüyü bit düzlemlerine ayırmak, hangi bitin görsel olarak ne taşıdığını anlamanın öğretici bir yoludur:</p>
<div class="fcard">
  <span class="flabel">BİT DÜZLEMİ AYRIŞTIRMA</span>
  <div class="fmath">$$b_k[m,n] = \left\lfloor \frac{I[m,n]}{2^k} \right\rfloor \bmod 2,\qquad k=0,\dots,B-1$$</div>
  <p>En anlamlı bit (MSB, <span class="inline-math">$k=B-1$</span>) görüntünün kaba yapısını, en az anlamlı bit (LSB, <span class="inline-math">$k=0$</span>) ise algılanabilir eşiğin altındaki değişimleri ve gürültüyü taşır. 8 bit bir görüntünün yalnızca üst 4 bitini tutmak, 16 seviyeli bir görüntüye eşdeğerdir; bu da bantlaşmaya yol açar.</p>
</div>

<h3>Renk uzayları: RGB, HSV, YCbCr, Lab</h3>
<p>RGB, ışık toplamsal karışımına dayanan cihaz uzayıdır. Bir renk <span class="inline-math">$R,G,B \in [0,1]$</span> üçlüsüyle temsil edilir. HSV dönüşümü bu üçlüyü ton <span class="inline-math">$H\in[0^\circ,360^\circ)$</span>, doygunluk <span class="inline-math">$S\in[0,1]$</span> ve değer <span class="inline-math">$V\in[0,1]$</span> olarak yeniden ifade eder:</p>
<div class="fcard">
  <span class="flabel">RGB → HSV</span>
  <div class="fmath">$$V=\max(R,G,B),\quad \Delta=V-\min(R,G,B),\quad S=\begin{cases}0,&\Delta=0\\ \Delta/V,&\Delta&gt;0\end{cases}$$</div>
  <div class="fmath">$$H=60^\circ\!\times\!\begin{cases} \left(\frac{G-B}{\Delta}\bmod 6\right),&V=R\\ \frac{B-R}{\Delta}+2,&V=G\\ \frac{R-G}{\Delta}+4,&V=B\end{cases}$$</div>
  <p><span class="inline-math">$\Delta=0$</span> ise renk grdir ve ton tanımsızdır (<span class="inline-math">$H=0$</span> kabul edilir). HSV, renk seçimi ve segmentasyon için pratiktir; ancak algısal düzgünlük sağlamaz.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — RGB (230, 80, 120) renginin HSV karşılığı</h4>
  <ol>
    <li>Normalleştir: <span class="inline-math">$R=230/255=0{,}902$</span>, <span class="inline-math">$G=80/255=0{,}314$</span>, <span class="inline-math">$B=120/255=0{,}471$</span>.</li>
    <li><span class="inline-math">$V=\max=0{,}902$</span>, <span class="inline-math">$\min=0{,}314$</span>, <span class="inline-math">$\Delta=0{,}588$</span>.</li>
    <li><span class="inline-math">$S=\Delta/V=0{,}588/0{,}902=0{,}652$</span>.</li>
    <li>Maksimum R kanalında: <span class="inline-math">$H=60^\circ\times(((G-B)/\Delta)\bmod 6)$</span>. Burada <span class="inline-math">$(G-B)/\Delta=(0{,}314-0{,}471)/0{,}588=-0{,}267$</span>, mod 6 sonucu <span class="inline-math">$5{,}733$</span>; dolayısıyla <span class="inline-math">$H\approx 344^\circ$</span> (pembemsi kırmızı).</li>
  </ol>
</div>

<p><strong>YCbCr</strong>, parlaklığı renk farkı kanallarından ayırır ve JPEG/video kodlamasının temelidir (BT.601 sürümü):</p>
<div class="fcard">
  <span class="flabel">RGB → YCbCr (8 bit, BT.601)</span>
  <div class="fmath">$$Y=0{,}299R+0{,}587G+0{,}114B$$</div>
  <div class="fmath">$$C_b=128-0{,}168736R-0{,}331264G+0{,}5B,\qquad C_r=128+0{,}5R-0{,}418688G-0{,}081312B$$</div>
  <p>Burada <span class="inline-math">$R,G,B\in[0,255]$</span>’tir. İnsan görme sistemi parlaklık ayrıntısına renk ayrıntısından daha duyarlı olduğundan <span class="inline-math">$C_b,C_r$</span> kanalları yarı çözünürlükte saklanabilir (4:2:0 kroma alt örnekleme).</p>
</div>

<p><strong>CIE Lab</strong> algısal olarak düzgün olmaya yakın bir uzaydır; <span class="inline-math">$L^*$</span> açıklığı, <span class="inline-math">$a^*$</span> kırmızı–yeşil, <span class="inline-math">$b^*$</span> sarı–mavi eksenini temsil eder. sRGB’den dönüşüm önce doğrusal ışığa çözmeyi, ardından XYZ matrisini ve küp kökü tabanlı doğrusal olmayan eşlemeyi gerektirir:</p>
<div class="fcard">
  <span class="flabel">sRGB DOĞRUSALLAŞTIRMA VE Lab</span>
  <div class="fmath">$$C_{\text{lin}}=\begin{cases} C/12{,}92,&C\le 0{,}04045\\ \left(\frac{C+0{,}055}{1{,}055}\right)^{2{,}4},&C&gt;0{,}04045\end{cases}$$</div>
  <div class="fmath">$$L^*=116\,f(Y/Y_n)-16,\quad a^*=500\,[f(X/X_n)-f(Y/Y_n)],\quad b^*=200\,[f(Y/Y_n)-f(Z/Z_n)]$$</div>
  <p><span class="inline-math">$f(t)=t^{1/3}$</span> (<span class="inline-math">$t&gt;0{,}008856$</span>), aksi halde <span class="inline-math">$f(t)=7{,}787t+16/116$</span>. Beyaz referans <span class="inline-math">$X_n=0{,}95047,\;Y_n=1,\;Z_n=1{,}08883$</span> (D65).</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — sRGB (255, 0, 0) kırmızının YCbCr karşılığı</h4>
  <ol>
    <li><span class="inline-math">$Y=0{,}299\times255+0+0=76{,}245\approx 76$</span>.</li>
    <li><span class="inline-math">$C_b=128-0{,}168736\times255=128-43{,}03=84{,}97\approx 85$</span>.</li>
    <li><span class="inline-math">$C_r=128+0{,}5\times255=255{,}5$</span>, 8 bitte 255’e kırpılır.</li>
    <li>Geri dönüşümde kırpma payı hesaba katılmazsa küçük renk hatası oluşur; tam tersinirlik için kayan noktalı (float) çalışmak veya orta değerleri kullanmak gerekir.</li>
  </ol>
</div>

<h3>Gama: kodlanmış değer ile doğrusal ışık</h3>
<p>Kamera ve ekranlar sRGB aktarım fonksiyonuyla çalışır. Kodlanmış değer <span class="inline-math">$C$</span> ile doğrusal ışık <span class="inline-math">$L$</span> arasındaki ilişki yaklaşık <span class="inline-math">$L=C^{2{,}2}$</span>’dir; standart sRGB tam formülü düşük seviyelerde doğrusal parça içerir. Görüntü işleme açısından kritik sonuç şudur: <strong>filtreleme, ortalama, harmanlama ve ışık toplama işlemleri doğrusal ışıkta yapılmalıdır.</strong> Kodlanmış uzayda yapılan ortalama, koyu tonlara göreli olarak fazla ağırlık verir ve kenarlarda yanlış parlaklıklar üretir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — Gama kodlama ve sRGB yaklaşımı</h4>
  <ol>
    <li>Doğrusal ışık değeri <span class="inline-math">$L=0{,}2$</span> olsun. Yaklaşık 2,2 gama ile kodlanmış değer <span class="inline-math">$C=0{,}2^{1/2{,}2}=0{,}481$</span> (0–255’te 123).</li>
    <li>Tam sRGB formülü: <span class="inline-math">$C=1{,}055(0{,}2)^{1/2{,}4}-0{,}055=1{,}055\times0{,}5115-0{,}055=0{,}4846$</span> (124). Fark yalnızca bir seviyedir.</li>
    <li>Geri çözme: <span class="inline-math">$0{,}4846$</span> kod değeri <span class="inline-math">$((0{,}4846+0{,}055)/1{,}055)^{2{,}4}=0{,}200$</span> verir.</li>
    <li>Kodlanmış uzayda 0,2 ve 0,6 değerlerinin ortalaması 0,4’tür; doğrusal karşılığı <span class="inline-math">$0{,}4^{2{,}2}=0{,}133$</span>’tür. Oysa doğrusal ortalaması <span class="inline-math">$(0{,}2^{2{,}2}+0{,}6^{2{,}2})/2=(0{,}029+0{,}325)/2=0{,}177$</span>’dir; yani kodlanmış ortalamada koyu bölgeler fazla, parlaklar eksik temsil edilir.</li>
  </ol>
</div>

<h3>Uzamsal frekans ve örnekleme sınırı</h3>
<p>Uzamsal alanda yavaş değişen bir parlaklık gradyanı alçak frekanslıdır; ince çizgili bir doku ise yüksek frekanslıdır. Bir görüntüde iki boyutlu sinüzoidal bir bileşen şöyle yazılır:</p>
<div class="fcard">
  <span class="flabel">İKİ BOYUTLU UZAMSAL SİNÜZOİD</span>
  <div class="fmath">$$s(x,y)=A\cos\!\left(2\pi(f_x x+f_y y)+\phi\right)$$</div>
  <p><span class="inline-math">$f_x,f_y$</span> yatay ve düşey uzamsal frekanslar (ör. çevrim/mm), <span class="inline-math">$A$</span> genlik, <span class="inline-math">$\phi$</span> fazdır. Eşfrekans noktaları <span class="inline-math">$f_xx+f_yy=\text{sabit}$</span> doğruları üzerindedir; doğruların yönü bileşenin uzaysal yönelimini verir.</p>
</div>
<p>Örnekleme aralığı <span class="inline-math">$p$</span> olan bir sensör, en fazla <span class="inline-math">$f_N=1/(2p)$</span> uzamsal frekansı temsil edebilir (Nyquist sınırı). Bunun üzerindeki frekanslar düşük frekanslı hayaletlere katlanır; bu yüzden kameralarda sensörün önüne optik alçak geçiren filtre (anti-aliasing) konur.</p>

<div class="worked">
  <h4>Çözümlü örnek 4 — Sensör piksel aralığı ve Nyquist frekansı</h4>
  <ol>
    <li>36 mm × 24 mm tam kare sensör, <span class="inline-math">$6000\times4000$</span> piksel olsun. Piksel aralığı <span class="inline-math">$p=36/6000=0{,}006$</span> mm <span class="inline-math">$=6\ \mu$</span>m.</li>
    <li>Nyquist frekansı: <span class="inline-math">$f_N=1/(2\times0{,}006)=83{,}3$</span> çizgi çifti/mm (lp/mm).</li>
    <li>Mercek bu sınırın altında kontrast veriyorsa sensörün çözünürlüğü boşa gider; MTF eğrisi bu uyumu ölçer.</li>
    <li>256×256 piksel bir görüntüde periyodu 16 piksel olan bir desen, görüntü başına <span class="inline-math">$256/16=16$</span> çevrim içerir; normalize frekans <span class="inline-math">$16/256=1/16$</span>’dır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: gama kodlu görüntüyü doğrusal sanmak.</strong> Bulanıklaştırma, ortalama alma, ışık ekleme veya iki görüntüyü karıştırma işlemlerini sRGB kodlu değerler üzerinde doğrudan yapmak fiziksel olarak yanlıştır. Önce doğrusal ışığa çözün, işlemi yapın, sonra yeniden kodlayın. Hızlı bir sezgisel yaklaşım gerekse bile <span class="inline-math">$C^{\gamma}$</span> ile çözüp işlem sonunda <span class="inline-math">$1/\gamma$</span> ile kodlamak, doğrudan ortalamadan çok daha doğrudur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Renkli bir görüntüde histogram eşitleme veya eşikleme yapacaksanız kanalları ayrı ayrı işlemek renk dengesini bozar. Bunun yerine parlaklık kanalını (YCbCr’de <span class="inline-math">$Y$</span>, HSV’de <span class="inline-math">$V$</span>, Lab’de <span class="inline-math">$L^*$</span>) işleyip renk kanallarını korumak ya da ölçeği orantılı uygulamak gerekir. Endüstriyel renk denetiminde ise CIEDE2000 renk farkı formülü, basit Öklid mesafesinden daha güvenilir sonuç verir.
</div>
`;
