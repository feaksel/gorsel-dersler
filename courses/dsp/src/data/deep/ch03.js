export default String.raw`
<h3>z-dönüşümü: gecikmeyi çarpmaya çevirmek</h3>
<p>Ayrık zamanlı bir dizinin z-dönüşümü $X(z)=\sum_{n=-\infty}^{\infty}x[n]z^{-n}$ olarak tanımlanır; burada $z$ karmaşık bir değişkendir. Bir örnek gecikme $z^{-1}$ ile çarpmaya, ileri kaydırma ise $z$ ile çarpmaya karşılık gelir. Böylece sabit katsayılı doğrusal fark denklemleri rasyonel cebirsel ifadelere dönüşür. $z=re^{j\omega}$ yazıldığında $r=1$ birim çemberi frekans eksenini tarar: $X(e^{j\omega})=\sum x[n]e^{-j\omega n}$, yani DTFT’dir.</p>

<div class="fcard">
  <span class="flabel">Z-DÖNÜŞÜMÜ ÇİFTLERİ</span>
  <div class="fmath">$$\delta[n]\leftrightarrow 1\ (|z|>0),\qquad a^nu[n]\leftrightarrow \frac{1}{1-az^{-1}}\ (|z|>|a|),\qquad -a^nu[-n-1]\leftrightarrow \frac{1}{1-az^{-1}}\ (|z|<|a|)$$</div>
  <p>Aynı cebirsel ifade iki farklı diziye karşılık gelebilir; hangisi olduğunu yakınsama bölgesi (ROC) belirler. Sağ yönlü (nedensel) dizilerde ROC en dıştaki kutbun dışı, sol yönlü dizilerde en içteki kutbun içidir. ROC halka biçiminde olabilir ve kutuplar ROC’un sınırındadır.</p>
</div>

<h3>Kutuplar, sıfırlar ve kazanç geometrisi</h3>
<p>$H(z)=B(z)/A(z)$ ifadesinin pay kökleri sıfır, payda kökleri kutuptur. Birim çember üzerindeki bir $z=e^{j\omega}$ noktasında kazanç $|H(e^{j\omega})|=\prod_i|e^{j\omega}-z_i|\,/\,\prod_k|e^{j\omega}-p_k|$ olur. Bir kutup çembere yaklaştıkça kazanç yükselir; bir sıfır çembere yaklaştıkça düşer. Kutup açısı tepe frekansını, kutbun yarıçapı tepe keskinliğini belirler. $p=re^{\pm j\theta}$ eşlenik çifti için tepe yaklaşık $\omega\approx\theta$’dadır ve yarıçap $r\to1$ oldukça yükselir.</p>

<div class="fcard">
  <span class="flabel">BİQUAD & KARARLILIK</span>
  <div class="fmath">$$H(z)=\frac{b_0+b_1z^{-1}+b_2z^{-2}}{1+a_1z^{-1}+a_2z^{-2}},\qquad a_1=-2r\cos\theta,\quad a_2=r^2$$</div>
  <p>Nedensel sistemin kararlılığı için tüm kutuplar $|z|<1$ olmalıdır. İkinci derece payda için eşdeğer koşullar: $|a_2|<1$ ve $|a_1|<1+a_2$ (ayrıca $1\pm a_1+a_2>0$). Birim çember üzerinde kutup sınırlı (marjinal) kararlılık verir; dışarıda sistem ıraksar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Birinci derece sistemin z-analizi</h4>
  <ol>
    <li>$y[n]=0{,}8y[n-1]+x[n]$ → $H(z)=1/(1-0{,}8z^{-1})$, kutup $z=0{,}8$, sıfır yoktur, ROC $|z|>0{,}8$.</li>
    <li>Ters dönüşüm $h[n]=0{,}8^nu[n]$; $\sum|h[n]|=1/(1-0{,}8)=5<\infty$ olduğundan kararlıdır.</li>
    <li>DC kazancı $H(1)=1/(0{,}2)=5$; Nyquist’te $H(-1)=1/1{,}8\approx0{,}556$. Sistem alçak geçirendir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Kutup-sıfır geometrisiyle kazanç</h4>
  <ol>
    <li>$H(z)=(1-0{,}5z^{-1})/(1-0{,}8z^{-1})$: sıfır $z=0{,}5$, kutup $z=0{,}8$.</li>
    <li>$\omega=0$: $|H(1)|=|1-0{,}5|/|1-0{,}8|=0{,}5/0{,}2=2{,}5$.</li>
    <li>$\omega=\pi$: $|H(-1)|=|1+0{,}5|/|1+0{,}8|=1{,}5/1{,}8\approx0{,}833$. Sıfır DC’ye kutuptan daha yakın olduğu için sistem yüksek frekansları baskılar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kısmi kesirlerle ters z-dönüşümü</h4>
  <ol>
    <li>$H(z)=\dfrac{1}{(1-0{,}5z^{-1})(1-0{,}8z^{-1})}$. Kısmi kesir: $\dfrac{A}{1-0{,}5z^{-1}}+\dfrac{B}{1-0{,}8z^{-1}}$.</li>
    <li>$z^{-1}=2$ (yani kutup 0,5 için) $A=\dfrac{1}{1-0{,}8\cdot2}=-1{,}\overline{6}$; $z^{-1}=1{,}25$ için $B=\dfrac{1}{1-0{,}5\cdot1{,}25}=2{,}\overline{6}$.</li>
    <li>Nedensel dizi: $h[n]=(-1{,}6667\cdot0{,}5^n+2{,}6667\cdot0{,}8^n)u[n]$; başlangıçta $h[0]=1$, $h[1]=1{,}3$, $h[\infty]\to0$.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> En sık hata, ROC’u göz ardı edip “z-dönüşümü tek anlamlıdır” saymaktır: aynı $H(z)$ nedensel ve kararlı olmayan bir diziye de karşılık gelebilir. İkinci hata, kararlılık için “tüm sıfırlar birim çemberin içinde olmalı” demektir; kararlılık kutuplarla ilgilidir, sıfırlar her yerde olabilir. Üçüncü hata, $H(e^{j\omega})$ yazarken $z$ yerine $e^{j\omega n}$ koymak gibi üslü ifadeleri karıştırmaktır; doğrusu $z=e^{j\omega}$’dur. Son olarak, $a_2$ negatifken $|a_1|<1+a_2$ koşulunun daraldığını unutmayın.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Sabit noktalı DSP kodunda biquad katsayılarını iki ondalığa yuvarlamak, özellikle 48 kHz’de birkaç yüz hertzlik rezonansı olan filtrelerde kutup açısını belirgin kaydırır. Üretimde katsayıları Q1.15 veya Q1.31’e yuvarladıktan sonra mutlaka hem frekans yanıtını hem de kutupların birim çember içinde kaldığını doğrulayın. Ayrıca $a_1$ ve $a_2$’yi hesaplarken çift duyarlıklı (double) ara işlem kullanın; tek duyarlıkta yüksek Q’lu bölümlerde kararsızlık belirtileri görülebilir.
</div>

<p><strong>Kaynaklar:</strong> Oppenheim &amp; Schafer (2010), Bölüm 3; Proakis &amp; Manolakis (2007), Bölüm 3–4; Jury, E. I. (1964), <em>Theory and Application of the z-Transform Method</em>; IEEE Std 1057; TI, <em>Digital Signal Processing Solutions</em> uygulama notları.</p>
`;
