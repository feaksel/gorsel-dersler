export default String.raw`
<h3>Doğrusal modelin bittiği yer</h3>
<p>Doyum, histerezis, sürtünme, ölü bölge ve çarpma gibi etkiler doğrusal değildir; fakat çoğu zaman <em>çevresel</em> olarak analiz edilebilir. Tanımlayıcı fonksiyon (describing function) yöntemi, doğrusal olmayan elemana sinüzoidal giriş verildiğinde çıkışın temel harmoniğinin girişe oranını <span class="inline-math">$N(A)$</span> hesaplar ve limit çevrimi koşulunu doğrusal frekans yöntemine indirger:</p>
<div class="fcard">
  <span class="flabel">Limit çevrimi koşulu</span>
  <div class="fmath">$$1+N(A)\,G(j\omega)=0\quad\Longleftrightarrow\quad G(j\omega)=-\frac{1}{N(A)}$$</div>
  <p>Çözüm, <span class="inline-math">$G(j\omega)$</span> eğrisinin <span class="inline-math">$-1/N(A)$</span> eğrisini kestiği <span class="inline-math">$(\omega,A)$</span> çiftidir. Yöntem şu varsayımları yapar: doğrusal kısım yüksek harmonikleri yeterince bastıran alçak geçiren bir sistemdir ve doğrusal olmayan eleman hafızasız/simetriktir (histereziste hafıza vardır ama temel harmonik yaklaşımı yine kullanılır).</p>
</div>
<div class="fcard">
  <span class="flabel">Doyum ve histerezisli röle tanımlayıcı fonksiyonları</span>
  <div class="fmath">$$N_{\mathrm{sat}}(A)=\frac{2}{\pi}\left[\arcsin\frac{1}{A}+\frac{1}{A}\sqrt{1-\frac{1}{A^2}}\right]\;(A>1),\qquad N_{\mathrm{relay}}(A)=\frac{4}{\pi A}\sqrt{1-\left(\frac{h}{A}\right)^2}-j\frac{4h}{\pi A^2}\;(A\ge h)$$</div>
  <p>Doyumda <span class="inline-math">$A\le1$</span> için <span class="inline-math">$N=1$</span>’dir; genlik büyüdükçe eşdeğer kazanç düşer (kazanç sıkışması). Histerezisli rölede sanal kısım negatiftir: röle ek bir faz gecikmesi getirir, bu da limit çevrimini mümkün kılar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Doyumun eşdeğer kazancı</h4>
  <ol>
    <li><span class="inline-math">$A=1$</span>: <span class="inline-math">$\arcsin1=\pi/2$</span>, ikinci terim sıfır → <span class="inline-math">$N=(2/\pi)(\pi/2)=1$</span> (lineer sınır).</li>
    <li><span class="inline-math">$A=2$</span>: <span class="inline-math">$\arcsin0{,}5=0{,}5236$</span>, <span class="inline-math">$(1/A)\sqrt{1-1/A^2}=0{,}5\cdot0{,}8660=0{,}4330$</span> → <span class="inline-math">$N=(2/\pi)(0{,}9566)=0{,}609$</span>.</li>
    <li><span class="inline-math">$A=3$</span>: <span class="inline-math">$\arcsin0{,}3333=0{,}3398$</span>, <span class="inline-math">$(1/3)\sqrt{8/9}=0{,}3143$</span> → <span class="inline-math">$N=(2/\pi)(0{,}6541)=0{,}416$</span>.</li>
    <li>Sonuç: sinyal genliği doyum sınırının 2 katına çıkınca çevrim kazancı %61’e, 3 katına çıkınca %42’ye düşer. Aynı kapalı çevrim, büyük adımda düşük kazançla davranır; tasarımda büyük sinyal kararlılığı ve performansı ayrıca simüle edilmelidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Röle geri beslemesinde limit çevrim</h4>
  <ol>
    <li>Tesis <span class="inline-math">$G(s)=\dfrac{1}{s(s+1)(0{,}5s+1)}$</span>, histerezissiz (<span class="inline-math">$h=0$</span>) röle <span class="inline-math">$\pm1$</span>: <span class="inline-math">$N(A)=4/(\pi A)$</span> (pozitif gerçek).</li>
    <li>Faz koşulu <span class="inline-math">$\angle G(j\omega)=-180^\circ$</span>: <span class="inline-math">$\arctan\omega+\arctan(0{,}5\omega)=90^\circ$</span> <span class="inline-math">$\Rightarrow \omega\cdot0{,}5\omega=1$</span> <span class="inline-math">$\Rightarrow\omega=\sqrt2=1{,}414\ \mathrm{rad/s}$</span>.</li>
    <li>Bu frekansta <span class="inline-math">$|G|=\dfrac{1}{\sqrt2\cdot\sqrt{1+2}\cdot\sqrt{1+0{,}5}}$</span> <span class="inline-math">$=\dfrac{1}{1{,}414\cdot1{,}732\cdot1{,}225}=\dfrac13=0{,}333$</span>.</li>
    <li>Genlik koşulu <span class="inline-math">$N(A)|G|=1\Rightarrow \dfrac{4}{\pi A}\cdot\dfrac13=1$</span> <span class="inline-math">$\Rightarrow A=\dfrac{4}{3\pi}=0{,}424$</span>. Tahmin: <span class="inline-math">$y(t)\approx0{,}424\sin(1{,}414t)$</span>. Röle çıkışı kare dalgadır; tesisin alçak geçiren doğası yüksek harmonikleri süzer.</li>
    <li>Histerezis eklenirse <span class="inline-math">$N$</span>’nin sanal kısmı faz gecikmesi ekler; daha düşük frekansta ve daha büyük genlikte limit çevrim oluşur. Röle otomatik ayarı bu osilasyonu bilinçli olarak ölçmek için kullanır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kayan kipli ulaşma ve kayma süresi</h4>
  <ol>
    <li>Çift integratör <span class="inline-math">$\ddot x=u$</span>, yüzey <span class="inline-math">$s=\dot x+\lambda x=0$</span>, <span class="inline-math">$\lambda=2$</span>, kontrol <span class="inline-math">$u=-2\dot x-3\,\mathrm{sign}(s)$</span>.</li>
    <li>Başlangıç <span class="inline-math">$x(0)=1$</span>, <span class="inline-math">$\dot x(0)=0$</span> → <span class="inline-math">$s(0)=0+2\cdot1=2$</span>.</li>
    <li><span class="inline-math">$\dot s=2\dot x+\ddot x=2\dot x-2\dot x-3\,\mathrm{sign}(s)$</span> <span class="inline-math">$=-3\,\mathrm{sign}(s)$</span> → <span class="inline-math">$s(t)=2-3t$</span>; ulaşma süresi <span class="inline-math">$t_r=2/3\approx0{,}67\ \mathrm{s}$</span>.</li>
    <li>Sonra kayan kip: <span class="inline-math">$x(t)=x(t_r)e^{-2(t-t_r)}$</span>. <span class="inline-math">$t_r$</span> anında konum: <span class="inline-math">$\dot x=u$</span> entegrasyonuyla yaklaşık <span class="inline-math">$x\approx1+0-1{,}5t^2=1-1{,}5\cdot0{,}444=0{,}333$</span>; yani <span class="inline-math">$x(t)\approx0{,}333e^{-2(t-0{,}67)}$</span>.</li>
    <li><span class="inline-math">$k$</span> artırmak ulaşmayı hızlandırır ama çatırdamayı/sınır katmanı hatasını büyütür; <span class="inline-math">$\lambda$</span> kayma hızını belirler. Sürekli <span class="inline-math">$\mathrm{sign}$</span> yerine <span class="inline-math">$\tanh(s/\varepsilon)$</span> kullanmak uygulanabilir hâle getirir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Doyum ve kazanç bütçesi</h4>
  <ol>
    <li>Bir denetleyici <span class="inline-math">$K_p=10$</span> ile ayarlanmış ve <span class="inline-math">$\mathrm{PM}=35^\circ$</span> marjla çalışıyor. Aktüatör sinüslü bozucu altında <span class="inline-math">$A=2$</span> genlikte doyuyor (<span class="inline-math">$N=0{,}609$</span>).</li>
    <li>Doyum, P kolunun önünde etkin kazancı <span class="inline-math">$10\cdot0{,}609=6{,}09$</span>’a düşürür gibi davranır; kazanç kesim frekansı düşer, faz marjı genellikle artar ama cevap yavaşlar.</li>
    <li>Daha tehlikelisi aşırı kazanç değil, <em>integralin</em> doyumda birikmesidir: doyum çıkışı sabit kalırken hata sürdüğü için <span class="inline-math">$I$</span> büyür; doyumdan çıkıldığında aşırı eylem gelir.</li>
    <li>Çözüm: anti-windup, referans rampası, ileri besleme ile büyük bozucu talebini azaltmak ve aktüatörü doğrusal bölgede tutacak şekilde kazanç/limit bütçesi yapmak.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Doğrusal analizi tek doğru sanıp büyük sinyaldeki doyum, histerezis ve sürtünmeyi ihmal etmek. İkinci hata, tanımlayıcı fonksiyonun geçerlilik koşullarını unutmaktır (tesis yüksek harmonikleri süzmezse veya doğrusal olmayan eleman hafızalı/çok girişliyse tahmin bozulur). Kayan kipli kontrolde <span class="inline-math">$\mathrm{sign}$</span> fonksiyonunu gerçek bir motor sürücüsünde filtresiz kullanmak çatırdama, ısınma ve akustik gürültü üretir. Son olarak “limit çevrim zararlıdır” demek de yanlıştır: röle ayarında bilinçli olarak kullanılır; kötü olanı öngörülmeyen, kontrolsüz limit çevrimdir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Sahada en sık karşılaşılan doğrusal olmayan etkiler: vana sürtünmesi (stiction), dişli boşluğu (backlash), sensör ölü bölgesi, PWM doyumu ve insan operatör. Bu etkileri tanılamanın yolu trend kayıtlarında limit çevrim desenleri aramaktır (ör. vana sabit komutta takılıp sıçraması). Mekanik bakım (yağlama, sıkma) çoğu zaman en iyi “doğrusal olmayan kontrol”dür. Kayan kipli ve bulanık/uyarlamalı denetimler ise doğrusal olmayan etkilerin baskın olduğu servo, gimbal ve robot eklemlerinde tercih edilir.
</div>
`;
