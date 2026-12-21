export default String.raw`
<h3>Rezonans: enerjinin kilitlendiği frekans</h3>
<p>Bir kondansatör ve bir bobin birbirine bağlandığında enerji sürekli olarak elektrik alan (kapasitör gerilimi) ile manyetik alan (bobin akımı) arasında salınır. İdeal kayıpsız devrede salınım sonsuza dek sürer; gerçek devrede iletken ve dielektrik kayıpları (seri eşdeğer direnç <span class="inline-math">$R$</span>) enerjiyi ısıya çevirir. Seri RLC devresinin impedansı ve rezonans frekansı:</p>
<div class="fcard"><span class="flabel">SERİ REZONANS VE KALİTE FAKTÖRÜ</span>
<div class="fmath">$$Z(\omega)=R+j\left(\omega L-\frac{1}{\omega C}\right), \qquad \omega_0=\frac{1}{\sqrt{LC}}, \qquad f_0=\frac{1}{2\pi\sqrt{LC}}$$</div>
<div class="fmath">$$Q=\frac{\omega_0 L}{R}=\frac{1}{\omega_0 C R}=\frac{1}{R}\sqrt{\frac{L}{C}}, \qquad BW=\frac{f_0}{Q_L}, \qquad V(t)\propto e^{-\omega_0 t/(2Q)}$$</div>
<p>Rezonansta endüktif ve kapasitif reaktanslar eşit büyüklükte ve zıt işaretlidir; impedans yalnızca <span class="inline-math">$R$</span> olur. <span class="inline-math">$Q$</span> (kalite faktörü), depolanan enerjinin bir çevrimde harcanan enerjiye oranını ölçer. Dış devrenin eklediği yük de kayıp getirir; bu yüzden <em>yüklü Q</em> (<span class="inline-math">$Q_L$</span>) boşta Q’dan (<span class="inline-math">$Q_u$</span>) küçüktür ve bant genişliğini belirler.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — LC tankı (L = 100 nH, C = 10 pF, R = 2 Ω)</h4>
  <ol>
    <li><span class="inline-math">$LC=100\times10^{-9}\cdot10\times10^{-12}=10^{-18}$</span>, <span class="inline-math">$\sqrt{LC}=10^{-9}\ \text{s}$</span>; <span class="inline-math">$f_0=1/(2\pi\cdot10^{-9})=159{,}15\ \text{MHz}$</span>.</li>
    <li><span class="inline-math">$\omega_0=2\pi f_0=1{,}000\times10^9\ \text{rad/s}$</span>; <span class="inline-math">$Q=\omega_0 L/R=(10^9\cdot10^{-7})/2=50$</span>.</li>
    <li>Bant genişliği <span class="inline-math">$BW=f_0/Q=159{,}15/50=3{,}18\ \text{MHz}$</span>.</li>
    <li>Enerji zarfı zaman sabiti <span class="inline-math">$\tau=2Q/\omega_0=100/10^9=100\ \text{ns}$</span>; 1 µs sonra genlik <span class="inline-math">$e^{-10}\approx4{,}5\times10^{-5}$</span>’e düşer.</li>
  </ol>
</div>

<h3>Dağıtılmış rezonatörler ve yüksek Q</h3>
<p>Frekans yükseldikçe toplu LC elemanlarının parazitikleri ve düşük Q’su yetersiz kalır; rezonatörler dağıtılmış yapılara dönüşür. Kısa devreli bir iletim hattı parçası <span class="inline-math">$l=\lambda/4$</span> uzunluktaysa girişte paralel rezonans (açık devre gibi yüksek empedans) gösterir; <span class="inline-math">$l=\lambda/2$</span> ise seri rezonans (kısa devre gibi) verir. Metal bir kavite içinde hapsolan elektromanyetik mod <span class="inline-math">$Q\sim10^3\text{–}10^5$</span> değerlerine ulaşır. Dielektrik rezonatörler (DRO) küçük boyut ve <span class="inline-math">$10^4$</span> mertebesinde Q sağlar. Kuvars kristal piezoelektrik rezonansla <span class="inline-math">$Q\sim10^4\text{–}10^6$</span> sunar ve saat/osilatör frekans referansı olarak vazgeçilmezdir.</p>
<div class="callout">
  <strong>Kuplaj ve yüklü Q.</strong> Rezonatör dış devreye bir kuplaj elemanı (iris, prob, bobin) ile bağlanır. <span class="inline-math">$Q_L^{-1}=Q_u^{-1}+Q_e^{-1}$</span>; burada <span class="inline-math">$Q_e$</span> dış yükün eklediği Q’dur. Aşırı kuplaj (<span class="inline-math">$Q_e&lt;Q_u$</span>) bant genişletir ve giriş empedansını düşürür; eksik kuplaj (<span class="inline-math">$Q_e&gt;Q_u$</span>) seçiciliği artırır ama sinyal kaybını büyütür. Filtre tasarımı bu kuplaj katsayılarının (k₁₂, k₂₃) kontrollü ayarıdır.
</div>

<h3>Filtre aileleri ve mertebe</h3>
<p>Filtreler, alçak geçiren bir prototipten (normalize <span class="inline-math">$g$</span> katsayılarıyla) türetilir; frekans dönüşümüyle yüksek geçiren, bant geçiren veya bant söndüren yanıtlara çevrilir. Temel yaklaşımlar:</p>
<table>
  <thead><tr><th>Aile</th><th>Geçirme bandı</th><th>Kenar dikliği</th><th>Faz / grup gecikmesi</th><th>Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td>Butterworth</td><td>Maksimum düz (dalgalılık yok)</td><td>Ilımlı</td><td>Orta düzeyde doğrusal</td><td>Genel amaçlı, veri toplama</td></tr>
    <tr><td>Chebyshev</td><td>Eşit dalgalılık</td><td>Dik</td><td>Dalgalı</td><td>Keskin kanal seçimi</td></tr>
    <tr><td>Eliptik (Cauer)</td><td>Dalgalı</td><td>En dik (durdurmada sıfırlar)</td><td>Kötü</td><td>Dar durdurma bandı gereksinimleri</td></tr>
    <tr><td>Bessel</td><td>Maksimum düz grup gecikmesi</td><td>Yavaş</td><td>Doğrusal faza yakın</td><td>Darbe ve sayısal sinyaller</td></tr>
  </tbody>
</table>
<p>Basamak sayısı (mertebe) <span class="inline-math">$n$</span>, alçak geçiren prototipte her dekadda yaklaşık <span class="inline-math">$20n\ \text{dB}$</span> sönümleme kazandırır: 5. mertebe bir filtre durdurma bandında 100 dB/dekad eğim verir. Daha dik kenar, daha fazla rezonatör, daha yüksek ekleme kaybı ve daha kötü faz doğrusallığı demektir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — 5. mertebe Butterworth alçak geçiren</h4>
  <ol>
    <li>Kesim frekansı <span class="inline-math">$f_c=100\ \text{MHz}$</span> olan 5. mertebe Butterworth’ün güç transfer fonksiyonu <span class="inline-math">$|H|^2=1/(1+(f/f_c)^{2n})$</span>.</li>
    <li><span class="inline-math">$f=2f_c=200\ \text{MHz}$</span>’de: <span class="inline-math">$|H|^2=1/(1+2^{10})=1/1025$</span> → <span class="inline-math">$10\log_{10}(1/1025)\approx-30{,}1\ \text{dB}$</span>.</li>
    <li><span class="inline-math">$f=10f_c=1\ \text{GHz}$</span>’de: <span class="inline-math">$|H|^2=1/(1+10^{10})\approx10^{-10}$</span> → −100 dB. 20n dB/dekad kuralı burada tam olarak doğrulanır.</li>
  </ol>
</div>

<h3>Mikrodalga filtreler, ekleme kaybı ve Cohn yaklaşımı</h3>
<p>Mikrodalga bant geçiren filtreler çoğunlukla kuplajlı rezonatör dizileridir: kavite, interdigital/combline, mikroşerit hairpin veya yüzey akustik dalga (SAW/BAW). Rezonatörlerin boşta Q’su <span class="inline-math">$Q_u$</span> sınırlı olduğundan bant içinde bir ekleme kaybı oluşur. Eşit sonlandırmalı Chebyshev prototipi için Cohn yaklaşımı:</p>
<div class="fcard"><span class="flabel">COHN EKLEME KAYBI YAKLAŞIMI</span>
<div class="fmath">$$\mathrm{IL}\approx\frac{4{,}343\,\sum_{i=1}^{n} g_i}{Q_u\cdot \mathrm{FBW}}\ \text{dB}, \qquad \mathrm{FBW}=\frac{\Delta f}{f_0}$$</div>
<p>Burada <span class="inline-math">$\sum g_i$</span> prototip eleman değerlerinin toplamıdır. Örneğin 3. mertebe 0,1 dB dalgalılıklı Chebyshev için <span class="inline-math">$\sum g_i=1{,}0316+1{,}1474+1{,}0316=3{,}211$</span>.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 3 — 3 kutuplu kavite filtrenin ekleme kaybı</h4>
  <ol>
    <li>Parametreler: <span class="inline-math">$Q_u=1000$</span>, fraksiyonel bant genişliği <span class="inline-math">$\mathrm{FBW}=\%2=0{,}02$</span>, <span class="inline-math">$\sum g=3{,}211$</span>.</li>
    <li><span class="inline-math">$\mathrm{IL}=4{,}343\cdot3{,}211/(1000\cdot0{,}02)=13{,}946/20=0{,}697\ \text{dB}$</span>.</li>
    <li>Bant genişliği yarıya indirilirse (<span class="inline-math">$\mathrm{FBW}=0{,}01$</span>) kayıp iki katına, <span class="inline-math">$\approx1{,}39\ \text{dB}$</span>’ye çıkar. Aynı bantta <span class="inline-math">$Q_u=2000$</span> kullanılırsa kayıp yarıya iner.</li>
    <li>Seçicilik için durdurma bandı sönümlemesi ve şekil faktörü (durdurma genişliği / geçirme genişliği) ayrıca değerlendirilir; baz istasyonu duplexer’ları verici ve alıcı bantlarını aynı antende bu tür yüksek Q kavite filtrelerle ayırır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: Q, bant genişliği ve kayıp ilişkisini ters kurmak.</strong> Yüksek Q <em>dar</em> bant ve <em>düşük</em> kayıp demektir; düşük Q geniş bant ve yüksek kayıp demektir. “Ekleme kaybı” filtre geçirme bandındaki güç kaybıdır, “dönüş kaybı” ise giriş yansımasıdır; ikisi birbirinin tersi değildir. Chebyshev dalgalılığı yalnızca geçirme bandında değil, aynı zamanda grup gecikmesi tepelerinde de kendini gösterir. Kristal osilatörlerde kristalin nominal frekansı ile devreye takıldığında gördüğü yük kapasitesi (CL) farklı bir çalışma frekansı verir; veri sayfasındaki CL değerine uyulmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir baz istasyonu kavite filtresini ayarlarken her rezonatörün ayar vidasının belirli bir sırayla (kuplajtan içe doğru) ayarlanması gerekir; rastgele çevirmek geri dönüşü zor bir bant bozulması yaratır. Filtre eğrisini VNA ile ölçerken IFBW’yi daraltıp ortalama alın, geçirme bandında kayıp ve dönüş kaybını, durdurma bandında ise en az 10 dB altındaki seviyeye inmek için ortalama sayısını artırın. Sıcaklık değişimi kavite boyutlarını ve malzeme kaybını etkiler; dar bantlı filtrelerde merkez frekans sıcaklıkla kayabilir.
</div>
`;
