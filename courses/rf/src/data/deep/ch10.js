export default String.raw`
<h3>Mikroşerit ve planar iletim hatları</h3>
<p>Mikroşerit, bir dielektrik tabakanın üst yüzeyindeki iletken şerit ile alt yüzeydeki toprak düzleminden oluşan planar bir iletim hattıdır. Alanın bir kısmı dielektrikte, bir kısmı havada ilerlediği için hat homojen değildir; bu yüzden etkin dielektrik sabiti <span class="inline-math">$\varepsilon_{\text{eff}}$</span> iki ortam arasında bir değer alır. Hammerstad–Jensen yaklaşımıyla (sonlu kalınlık etkisi ihmal edilerek):</p>
<div class="fcard"><span class="flabel">MİKROŞERİT YAKLAŞIMLARI</span>
<div class="fmath">$$\varepsilon_{\text{eff}}\approx\frac{\varepsilon_r+1}{2}+\frac{\varepsilon_r-1}{2}\frac{1}{\sqrt{1+12h/w}}$$</div>
<div class="fmath">$$Z_0\approx\begin{cases}\dfrac{60}{\sqrt{\varepsilon_{\text{eff}}}}\ln\!\left(\dfrac{8h}{w}+\dfrac{w}{4h}\right), & w/h\le1\\[6pt] \dfrac{120\pi}{\sqrt{\varepsilon_{\text{eff}}}\left[w/h+1{,}393+0{,}667\ln(w/h+1{,}444)\right]}, & w/h\ge1\end{cases}$$</div>
<p>Şerit genişliği <span class="inline-math">$w$</span> arttıkça birim uzunluk kapasitesi artar, karakteristik empedans düşer. FR-4 (<span class="inline-math">$\varepsilon_r\approx4{,}4$</span>) üzerinde 50 Ω için <span class="inline-math">$w/h\approx1{,}93$</span>; Rogers RO4003C (<span class="inline-math">$\varepsilon_r=3{,}55$</span>) için <span class="inline-math">$w/h\approx2{,}25$</span>; PTFE (<span class="inline-math">$\varepsilon_r=2{,}2$</span>) için <span class="inline-math">$w/h\approx3{,}11$</span>.</p></div>
<p>Mikroşerit kayıpları üçe ayrılır: iletken kaybı (deri etkisi, yüzey pürüzlülüğü), dielektrik kaybı (<span class="inline-math">$\tan\delta$</span> ile artar) ve ışıma/yüzey dalgası kaybı. FR-4’ün dielektrik kaybı yüksek olduğu için 3 GHz üzerinde düşük kayıplı laminatlara (Rogers, PTFE) geçilir. Köşe dönüşleri, geçiş delikleri (via), toprak yarıkları ve konnektör geçişleri empedans süreksizliği yaratır; yansımayı azaltmak için pahlı köşeler, uygun via dizilimi ve dönüş yolu sürekliliği sağlanır. Koplanar dalga kılavuzu (CPW) aynı yüzeyde toprak-şerit-toprak düzeniyle seri/paralel eleman bağlamayı kolaylaştırır; şerit hat (stripline) iki toprak düzlemi arasında gömülü olduğundan ışıması düşüktür.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — FR-4 üzerinde 50 Ω mikroşerit</h4>
  <ol>
    <li><span class="inline-math">$\varepsilon_r=4{,}4$</span>, <span class="inline-math">$h=1{,}6\ \text{mm}$</span>, hedef <span class="inline-math">$Z_0=50\ \Omega$</span>. Deneyerek <span class="inline-math">$w/h=1{,}93$</span> bulunur.</li>
    <li><span class="inline-math">$\varepsilon_{\text{eff}}\approx(4{,}4+1)/2+(4{,}4-1)/2\,(1+12/1{,}93)^{-1/2}=2{,}7+1{,}7\cdot0{,}372=3{,}33$</span>.</li>
    <li><span class="inline-math">$w=1{,}93\cdot1{,}6=3{,}09\ \text{mm}$</span>. Aynı hatta elektriksel dalga boyu <span class="inline-math">$\lambda_g=\lambda_0/\sqrt{3{,}33}=0{,}548\lambda_0$</span>’dir.</li>
    <li>1 GHz’de <span class="inline-math">$\lambda_g=0{,}548\cdot30\ \text{cm}=16{,}4\ \text{cm}$</span>; çeyrek dalga trafo boyu 4,1 cm olur. FR-4’ün kalınlık toleransı ve <span class="inline-math">$\varepsilon_r$</span> değişimi empedansı birkaç ohm kaydırabilir.</li>
  </ol>
</div>

<h3>Dalga kılavuzları ve modlar</h3>
<p>Dalga kılavuzu, metal bir boru içinde elektromanyetik dalganın duvarlardan yansıyarak ilerlediği dağıtılmış bir yapıdır. İçi boş dikdörtgen kılavuzda TEM modu yayılamaz; en düşük kesim frekanslı mod <span class="inline-math">$\mathrm{TE}_{10}$</span>’dur. Geniş kenar <span class="inline-math">$a$</span>, dar kenar <span class="inline-math">$b$</span> olmak üzere:</p>
<div class="fcard"><span class="flabel">DİKDÖRTGEN KILAVUZ (TE₁₀)</span>
<div class="fmath">$$f_c=\frac{c}{2a}, \qquad \lambda_g=\frac{\lambda_0}{\sqrt{1-(f_c/f)^2}}, \qquad v_p=\frac{c}{\sqrt{1-(f_c/f)^2}}, \qquad v_g=c\sqrt{1-(f_c/f)^2}$$</div>
<p><span class="inline-math">$f&lt;f_c$</span> frekanslarda dalga evanesan (sönümlü) olur, iletilmez. Tek modlu çalışma aralığı <span class="inline-math">$f_c&lt;f&lt;2f_c$</span>’dir (bir sonraki mod yaklaşık <span class="inline-math">$2f_c$</span>’de başlar). <span class="inline-math">$v_pv_g=c^2$</span> ilişkisi grup ve faz hızının çarpımını verir; kesim frekansına yaklaşırken grup hızı sıfıra, faz hızı sonsuza gider. <span class="inline-math">$\mathrm{TE}_{10}$</span> alanında elektrik alan geniş kenar boyunca dikeydir ve <span class="inline-math">$\sin(\pi x/a)$</span> dağılımı gösterir; manyetik alan yatay döngüler çizer.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2 — WR-90 kılavuzu</h4>
  <ol>
    <li>WR-90: <span class="inline-math">$a=22{,}86\ \text{mm}$</span>, <span class="inline-math">$b=10{,}16\ \text{mm}$</span>. <span class="inline-math">$f_c=3\times10^8/(2\cdot0{,}02286)=6{,}557\ \text{GHz}$</span>.</li>
    <li>Tek modlu aralık 6,56–13,11 GHz; önerilen çalışma bandı 8,2–12,4 GHz’dir (X bandı).</li>
    <li>10 GHz’de: <span class="inline-math">$f/f_c=1{,}525$</span>, <span class="inline-math">$\sqrt{1-(f_c/f)^2}=\sqrt{1-0{,}430}=0{,}755$</span>; <span class="inline-math">$\lambda_0=30\ \text{mm}$</span> → <span class="inline-math">$\lambda_g=39{,}7\ \text{mm}$</span>.</li>
    <li><span class="inline-math">$v_p=1{,}325c$</span>, <span class="inline-math">$v_g=0{,}755c$</span>. Kılavuzun içi hava olduğundan iletken kaybı düşüktür ve yüksek güç taşınabilir; radar vericileri, uydu besleme zincirleri ve yüksek güçlü ölçüm düzenekleri kılavuz kullanır.</li>
  </ol>
</div>

<h3>Metamalzemeler, yapısal yüzeyler ve RIS</h3>
<p><strong>Metamalzeme</strong>, doğada bulunmayan etkin elektromanyetik özellikleri yapay birim hücrelerle elde eden periyodik veya yarı periyodik yapıdır. Veselago (1968), dielektrik sabiti <span class="inline-math">$\varepsilon$</span> ve manyetik geçirgenliği <span class="inline-math">$\mu$</span> aynı anda negatif olan bir ortamda kırılma indisinin <span class="inline-math">$n=-\sqrt{\varepsilon_r\mu_r}$</span> negatif olacağını ve faz hızının enerji akışına ters yöne bakacağını öngördü. Pendry’nin halka rezonatörleri (SRR) manyetik rezonansla negatif <span class="inline-math">$\mu$</span>, ince tel dizileri ise plazma frekansının altında negatif <span class="inline-math">$\varepsilon$</span> sağlar; ikisinin birleşimi 2000’li yılların başında mikrodalgada negatif kırılma deneyleriyle doğrulandı.</p>
<p>Mühendislik uygulamaları: <strong>frekans seçici yüzeyler (FSS)</strong> belirli bantları yansıtır/geçirir; <strong>elektromanyetik bant aralığı (EBG)</strong> yapıları yüzey dalgalarını bastırır; <strong>defected ground structures (DGS)</strong> toprak düzlemindeki desenlerle filtre/anten davranışı ayarlanır. <strong>Yeniden yapılandırılabilir akıllı yüzey (RIS)</strong>, üzerindeki çok sayıda ayarlanabilir hücrenin fazını elektronik olarak değiştirerek gelen dalgayı istenen yöne yansıtır; görüş hattı olmayan kullanıcılara ulaşmak ve kapsama boşluklarını doldurmak için 5G-Advanced/6G araştırmalarının merkezindedir. Kısıtlar: dar bant, iletken/dielektrik kayıplar, üretim toleransları, güç tüketimi (aktif RIS) ve maliyettir.</p>

<h3>Milimetre dalga, terahertz ve fotonik</h3>
<p>30–300 GHz arası <strong>milimetre dalga</strong> (dalga boyu 10–1 mm), yüz gigahertz üzeri <strong>sub-THz</strong>, 0,1–10 THz arası ise <strong>terahertz</strong> (dalga boyu 3 mm–30 µm) bölgesidir. 0,1–10 THz aralığı “terahertz boşluğu” olarak anılır: klasik katı hâl elektroniği bu frekanslarda yeterli çıkış gücü üretmekte, optik kaynaklar ve dedektörler ise verimli/ucuz çalışmakta zorlanır. Fotonik destekli yaklaşımlarda sürekli dalga lazeri bir modülatörle darbelenir, UTC fotodiyot (uni-traveling-carrier photodiode) yüksek hızlı fotokaynaklı akımı bir THz antene verir; böylece optik sinyal terahertz ışımaya dönüştürülür.</p>
<p>Yüksek frekansın bedeli serbest uzay yol kaybıdır: 1 km’de FSPL 140 GHz’de <span class="inline-math">$32{,}44+20\log_{10}(140000)=135{,}36\ \text{dB}$</span>, 300 GHz’de 141,98 dB, 1 THz’de 152,44 dB’dir. Atmosferde 140 GHz, 220 GHz ve 300 GHz civarında göreli geçirgen pencereler bulunur; 60 GHz oksijen ve 183 GHz su buharı çizgileri ise kısa menzilli/algılama uygulamaları için kullanılır. Terahertz; yüksek çözünürlüklü görüntüleme, kimyasal spektroskopi, algılama-iletişim birleşimi (ISAC) ve 6G sub-THz araştırmalarında öne çıkar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — WR-28 kılavuzu ve 28 GHz tek mod kontrolü</h4>
  <ol>
    <li>WR-28: <span class="inline-math">$a=7{,}112\ \text{mm}$</span>. Kesim frekansı <span class="inline-math">$f_c=3\times10^8/(2\cdot0{,}007112)=21{,}08\ \text{GHz}$</span>.</li>
    <li>Tek modlu aralık 21,08–42,16 GHz olduğundan 28 GHz güvenle <span class="inline-math">$\mathrm{TE}_{10}$</span> modundadır (<span class="inline-math">$f/f_c=1{,}328$</span>).</li>
    <li><span class="inline-math">$\sqrt{1-(f_c/f)^2}=\sqrt{1-0{,}5669}=0{,}658$</span>; <span class="inline-math">$\lambda_0=10{,}71\ \text{mm}$</span> → <span class="inline-math">$\lambda_g=10{,}71/0{,}658=16{,}27\ \text{mm}$</span>.</li>
    <li>Kılavuz içi dalga boyu serbest uzaydan uzundur; çeyrek dalga dönüştürücü boyu <span class="inline-math">$\lambda_g/4=4{,}07\ \text{mm}$</span> alınır. 5G mmWave test düzeneklerinde WR-28 flanş ve kalibre edilmiş kılavuz uzantıları standarttır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: mikroşeridi homojen dielektrikli hat sanmak.</strong> Hava-dielektrik karışımı nedeniyle dalga boyu <span class="inline-math">$\lambda_0/\sqrt{\varepsilon_r}$</span> değil <span class="inline-math">$\lambda_0/\sqrt{\varepsilon_{\text{eff}}}$</span>’dir; buna göre hesap yapılmazsa rezonatör ve trafo boyları yanlış çıkar. Kalın iletken şeritte kenar alanları daha da karmaşıklaşır. Dalga kılavuzunda kesim frekansının altında “kayıpsız” iletim beklenemeyeceği gibi, tek modlu bant dışına çıkıldığında yüksek modlar deseni bozar. Metamalzeme ve RIS’leri “kayıpsız sihirli yüzey” sanmak da gerçekçi değildir; faz kaydırma beraberinde kayıp ve gürültü getirir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Mikroşerit devre üretirken toprak düzlemindeki yarıkları ve via dönüşlerini tasarım kuralına uygun yapın; yüksek frekansta via endüktansı birkaç yüz pikohenriye ulaşabilir. Dalga kılavuzu flanşlarını temiz ve düzgün sıkın, iç yüzeydeki çizik ve oksit kaybı artırır. Milimetre dalga ve THz ölçümlerinde prob istasyonları, kalibre edilmiş dalga kılavuzu uzantıları ve termal kararlılık kritik önemdedir; cihazları ölçüm öncesi yeterince ısınmaya bırakın.
</div>
`;
