export default String.raw`
<h3>Smith chart’ın matematiği: iki düzlem arasındaki eşleme</h3>
<p>Smith chart, 1939’da Bell Laboratuvarları’nda Phillip H. Smith tarafından geliştirilmiş grafik bir hesap aracıdır. Temelinde karmaşık bir fonksiyon vardır: normalize empedans düzleminin (<span class="inline-math">$z$</span>) sağ yarı düzlemi, yansıma katsayısı düzlemine (<span class="inline-math">$\Gamma$</span>) bir <strong>Möbius dönüşümüyle</strong> eşlenir.</p>
<div class="fcard"><span class="flabel">BİLİNEER DÖNÜŞÜM</span>
<div class="fmath">$$z=\frac{Z}{Z_0}=r+jx, \qquad \Gamma=\frac{z-1}{z+1}=\frac{(r^2+x^2-1)+j2x}{(r+1)^2+x^2}, \qquad z=\frac{1+\Gamma}{1-\Gamma}$$</div>
<p>Pasif yükler için <span class="inline-math">$r\ge0$</span> olduğundan <span class="inline-math">$|\Gamma|\le1$</span>; bütün pasif empedans evreni birim çemberin içine sığar. Düzlemin sağ yarısındaki doğrular ve çemberler, dönüşüm altında yine çemberlere/doğrulara gider ve birim çemberin dışına taşmaz.</p></div>
<p><strong>Sabit direnç çemberleri:</strong> <span class="inline-math">$r=\text{sabit}$</span> doğrusu <span class="inline-math">$\Gamma$</span> düzleminde merkezi</p>
<div class="fmath">$$\left(\frac{r}{1+r},\,0\right), \qquad \text{yarıçap}=\frac{1}{1+r}$$</div>
<p>olan bir çembere dönüşür. Bütün bu çemberler <span class="inline-math">$\Gamma=+1$</span> (açık devre) noktasından geçer. <span class="inline-math">$r=0$</span> çemberi birim çemberin kendisidir; <span class="inline-math">$r=1$</span> çemberi merkezden geçer; <span class="inline-math">$r\to\infty$</span> çemberi <span class="inline-math">$+1$</span> noktasına büzülür.</p>
<p><strong>Sabit reaktans yayları:</strong> <span class="inline-math">$x=\text{sabit}$</span> doğrusu ise merkezi</p>
<div class="fmath">$$\left(1,\,\frac{1}{x}\right), \qquad \text{yarıçap}=\frac{1}{|x|}$$</div>
<p>olan ve <span class="inline-math">$+1$</span> noktasından geçen çemberin birim çember içinde kalan yayıdır. <span class="inline-math">$x&gt;0$</span> üst yarıda (indüktif), <span class="inline-math">$x&lt;0$</span> alt yarıda (kapasitif) bulunur; <span class="inline-math">$x=0$</span> gerçek eksendir. Bu nedenle Smith chart’ın bir santimlik ızgarası bile gerçek bir koordinat dönüşümünün çizimidir; süsleme değildir.</p>

<h3>Admitans ve birleşik chart</h3>
<p>Paralel elemanlarla çalışırken empedans yerine admitans kullanmak denklemleri doğrusallaştırır:</p>
<div class="fcard"><span class="flabel">ADMİTANS DÖNÜŞÜMÜ</span>
<div class="fmath">$$Y=\frac{1}{Z}=G+jB, \qquad y=YZ_0=\frac{1}{z}=g+jb, \qquad \Gamma_Y=\frac{1-y}{1+y}=-\Gamma_Z$$</div>
<p>Admitans düzlemindeki <span class="inline-math">$g=\text{sabit}$</span> çemberleri, empedans chart’ının 180° döndürülmüş hâlidir: merkez <span class="inline-math">$\left(-\frac{g}{1+g},0\right)$</span>, yarıçap <span class="inline-math">$\frac{1}{1+g}$</span>. Paralel bir kondansatör <span class="inline-math">$+j\omega C$</span> süseptansı ekler; normalize düzlemde <span class="inline-math">$b=+\omega C Z_0$</span> kadar artırır ve noktayı sabit <span class="inline-math">$g$</span> çemberi üzerinde (standart empedans chart’ında) saat yönünde aşağı doğru kaydırır. Paralel bobin <span class="inline-math">$b=-1/(\omega L)\cdot Z_0$</span> ekler ve yukarı doğru kaydırır. Seri bir eleman ise sabit <span class="inline-math">$r$</span> çemberi üzerinde hareket ettirir: +jX yukarı, −jX aşağı.</p></div>

<h3>Chart üzerinde hareket ve uyumlama</h3>
<p>Bir iletim hattı boyunca yükten jeneratöre doğru ilerlemek <span class="inline-math">$\Gamma$</span>’yı <span class="inline-math">$e^{+2j\beta l}$</span> ile, yani saat yönünde döndürür. Dönme açısı <span class="inline-math">$2\beta l=4\pi l/\lambda$</span>’dır; <span class="inline-math">$l=\lambda/2$</span> tam bir tur (2π) demektir. Chart’ın dış çemberindeki “jeneratöre doğru dalga boyu” ölçeği bu nedenle <span class="inline-math">$0$</span>’dan <span class="inline-math">$0{,}5\lambda$</span>’ya kadar işaretlenir. Yüke doğru hareket ise saat yönünün tersinedir. Kayıpsız bir hatta <span class="inline-math">$|\Gamma|$</span> sabit kaldığı için nokta merkez etrafındaki bir çember üzerinde döner; bu çembere <strong>sabit VSWR (sabit |Γ|) çemberi</strong> denir.</p>
<p>Uyumlama, yük noktasını seri/paralel reaktif elemanlarla ve hat dönmeleriyle merkeze taşıma sanatıdır. Her seri eleman sabit <span class="inline-math">$r$</span> çemberi boyunca yukarı/aşağı, her paralel eleman (admitans chart’ta) sabit <span class="inline-math">$g$</span> çemberi boyunca aşağı/yukarı hareket ettirir. Chart, eklenen reaktansın veya süseptansın değerini yay uzunluğundan doğrudan okumayı sağlar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — 100 + j50 Ω yükün chart’ta okunması</h4>
  <ol>
    <li>Normalize: <span class="inline-math">$z=(100+j50)/50=2+j1$</span>.</li>
    <li><span class="inline-math">$\Gamma=(z-1)/(z+1)=(1+j)/(3+j)$</span>. Pay ve paydayı eşlenikle çarpınca <span class="inline-math">$\Gamma=(1+j)(3-j)/10=(4+j2)/10=0{,}4+j0{,}2$</span>.</li>
    <li><span class="inline-math">$|\Gamma|=\sqrt{0{,}16+0{,}04}=0{,}447$</span>, <span class="inline-math">$\angle\Gamma=\arctan(0{,}5)=26{,}6^\circ$</span>.</li>
    <li><span class="inline-math">$\mathrm{VSWR}=(1+0{,}447)/(1-0{,}447)=2{,}62$</span>; dönüş kaybı <span class="inline-math">$-20\log_{10}(0{,}447)=7{,}0\ \text{dB}$</span>.</li>
    <li>Chart’ta <span class="inline-math">$r=2$</span> çemberi ile <span class="inline-math">$x=+1$</span> yayının kesişimi bu noktayı verir; kutupsal okuma <span class="inline-math">$(0{,}447,\ 26{,}6^\circ)$</span>’dir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Paralel kondansatörün etkisi (1 GHz)</h4>
  <ol>
    <li>50 Ω yüke (z=1, chart merkezi) paralel <span class="inline-math">$C=2\ \text{pF}$</span> bağlanıyor. <span class="inline-math">$b=\omega C Z_0=2\pi\cdot10^9\cdot2\times10^{-12}\cdot50=0{,}628$</span>.</li>
    <li>Normalize admitans <span class="inline-math">$y=1+j0{,}628$</span>; empedans <span class="inline-math">$z=1/y=(1-j0{,}628)/(1+0{,}628^2)=0{,}717-j0{,}450$</span>.</li>
    <li>Gerçek empedans <span class="inline-math">$Z=50z=35{,}9-j22{,}5\ \Omega$</span>. Yansıma katsayısı <span class="inline-math">$\Gamma=(1-y)/(1+y)=(-j0{,}628)/(2+j0{,}628)$</span>, büyüklüğü <span class="inline-math">$\approx0{,}299$</span>, VSWR <span class="inline-math">$\approx1{,}85$</span>.</li>
    <li>Chart’ta nokta merkezden sabit <span class="inline-math">$g=1$</span> çemberi boyunca saat yönünde aşağı kayar; <span class="inline-math">$b=0{,}628$</span> değeri admitans chart’ında doğrudan okunur.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Chart üzerinde 25 + j25 Ω yükün uyumlanması</h4>
  <ol>
    <li><span class="inline-math">$z_L=0{,}5+j0{,}5$</span>, <span class="inline-math">$\Gamma_L=(z_L-1)/(z_L+1)=(-0{,}5+j0{,}5)/(1{,}5+j0{,}5)=(-0{,}2+j0{,}4)$</span>; <span class="inline-math">$|\Gamma|=0{,}447$</span>, açı <span class="inline-math">$116{,}6^\circ$</span>.</li>
    <li>Jeneratöre doğru saat yönünde <span class="inline-math">$53{,}1^\circ$</span> dönünce açı <span class="inline-math">$63{,}4^\circ$</span> olur ve nokta <span class="inline-math">$z=1+j1$</span>’e gelir (aynı <span class="inline-math">$|\Gamma|$</span> çemberi ile <span class="inline-math">$r=1$</span> çemberinin kesişimi).</li>
    <li>Dönme açısı <span class="inline-math">$2\beta l=53{,}1^\circ$</span> olduğundan <span class="inline-math">$\beta l=26{,}55^\circ$</span> ve <span class="inline-math">$l=0{,}0738\lambda$</span>’dir.</li>
    <li><span class="inline-math">$z=1+j1$</span> noktasından seri bir kondansatörle <span class="inline-math">$-j1$</span> normalize reaktans eklenir: <span class="inline-math">$X_C=-50\ \Omega$</span>. 1 GHz’de <span class="inline-math">$C=1/(2\pi\cdot10^9\cdot50)=3{,}18\ \text{pF}$</span>.</li>
    <li>Nokta <span class="inline-math">$r=1$</span> çemberi boyunca merkeze iner. VSWR 2,62’den 1’e, dönüş kaybı 7,0 dB’den sonsuza gitmiştir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: yönü ve normalizasyonu karıştırmak.</strong> Smith chart’ta “jeneratöre doğru” saat yönüdür; ters yönde döndürmek yükü yanlış noktaya taşır. Chart’a gerçek ohm değerlerini yazmak (100 + j50 yerine 2 + j1 yazmamak) da en sık hatadır. Paralel elemanlarda işaret karışıklığı yaşamamak için ya ayrı admitans chart kullanın ya da her adımda <span class="inline-math">$y=1/z$</span> dönüşümünü açıkça yapın. Ayrıca <span class="inline-math">$|x|=1$</span> yayının merkezinin <span class="inline-math">$(1,1/x)$</span> olduğunu, çemberin merkezinin değil <span class="inline-math">$+1$</span> noktasının ortak olduğunu unutmayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> VNA Smith ekranında ölçülen izi yorumlarken önce referans empedansın 50 Ω olduğundan ve kalibrasyon düzleminin doğru yerde bulunduğundan emin olun. Açık devre standardını ölçtüğünüzde nokta <span class="inline-math">$+1$</span>, kısa devrede <span class="inline-math">$-1$</span>, 50 Ω yükte merkezde olmalıdır. Kablo uzunluğu fazla ise iz saat yönünde döner; bu bir hata değil, gecikmedir. Uyumlama devresini breadboard üzerinde değil, parazitik endüktansı düşük kısa bacaklı yüzey montaj elemanlarla kurun.
</div>
`;
