export default String.raw`
<h3>AM: zarfın bilgisi</h3>
<p>Genlik modülasyonunda (DSB-LC) taşıyıcı genliği mesajla değişir:</p>
<div class="callout">
  $s(t) = A_c\,[1 + m\,x(t)]\cos(2\pi f_c t), \qquad |x(t)| \le 1$
</div>
<p>Burada $m$ modülasyon indeksidir. Spektrumda taşıyıcı ve $\pm f_m$’de iki yan bant oluşur; bant genişliği $B = 2f_m$’dir. Taşıyıcı gücü bilgi taşımadığından verim düşüktür: tek tonlu mesajda yan bantlardaki güç oranı $\eta = \frac{m^2}{2+m^2}$’dir; $m=1$ için en yüksek değer %33,3’tür. $m &gt; 1$ olduğunda $1+m x(t)$ negatif olur ve zarf kendini keser (aşırı modülasyon); bu bozulma ek yan bantlar üretir.</p>
<p>Karma örneklerden zarf dedektörü çok basittir: $A(t)=\sqrt{I^2+Q^2}=A_c[1+m x(t)]$. Ortalama (taşıyıcı DC) çıkarıldığında mesaj elde edilir. Ancak gürültü hem genliğe hem faza biner; düşük SNR’da zarf eşiği (threshold effect) görülür.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: AM bant genişliği ve verim</h4>
  <ol>
    <li>5 kHz’e kadar ses içeren bir AM yayınında $f_m = 5$ kHz → $B = 2f_m = 10$ kHz.</li>
    <li>$m = 0{,}8$ için verim: $\eta = 0{,}64/(2+0{,}64) = 0{,}2424$ → %24,2.</li>
    <li>Verici çıkış gücü 100 W ise yan bantlarda yalnızca ~24,2 W bilgi taşır, kalanı taşıyıcıdır.</li>
    <li>$m=1{,}2$ seçilseydi zarf kırpılır, sinyal bozulur ve spektrumda 10 kHz dışına taşan bileşenler oluşurdu.</li>
  </ol>
</div>

<h3>FM ve PM: fazın türevi</h3>
<p>Frekans modülasyonunda zarf sabit kalır, anlık frekans mesajla değişir:</p>
<div class="callout">
  $\phi(t) = 2\pi f_c t + 2\pi \Delta f \int_0^t m(\tau)\,d\tau, \qquad s(t) = A_c\cos\phi(t)$
</div>
<p>Anlık frekans $f_i(t)=\frac{1}{2\pi}\dot\phi(t)=f_c+\Delta f\,m(t)$’dir. Faz modülasyonunda ise $\phi(t)=2\pi f_c t + \beta m(t)$ olur; yani PM, FM’in türevi gibi davranır. Carson kuralına göre bant genişliği $B \approx 2(\Delta f + f_m)$’dir; daha kesin ifade Bessel fonksiyonlarıyla verilir, ancak Carson %98 güç için iyi bir yaklaşımdır.</p>
<p>Karma diskriminatör ardışık örneklerin faz farkını çıkarır: $\Delta\varphi[n] = \arg(z[n]z^*[n-1])$. Küçük farklar için $\Delta\varphi \approx \operatorname{Im}\{z[n]z^*[n-1]\}/|z|^2$ kullanılır. Faz farkı örnekleme periyoduna bölününce anlık frekans, dolayısıyla mesaj elde edilir. Genlik değişimleri $|z|^2$ bölümüyle ya da önce limitleyiciyle bastırıldığı için FM gürültüye AM’den daha dayanıklıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: FM yayını bütçesi</h4>
  <ol>
    <li>Yayın FM’inde maksimum sapma $\Delta f = 75$ kHz, en yüksek ses frekansı $f_m = 15$ kHz’dir.</li>
    <li>Carson: $B \approx 2(75+15) = 180$ kHz. Kanal aralığı 200 kHz olduğundan komşu kanala taşma payı 20 kHz’dir.</li>
    <li>Modülasyon indeksi $\beta = \Delta f/f_m = 5$; büyük $\beta$ daha geniş bant ama daha iyi SNR (FM gelişimi) demektir.</li>
    <li>Stereo sinyalde L+R 0–15 kHz, pilot 19 kHz (%8–10 sapma), L−R DSB-SC 38 kHz (23–53 kHz) ve RDS 57 kHz eklenir; toplam MPX bant genişliği ~60 kHz, sapma bütçesi yine 75 kHz içinde paylaştırılır.</li>
    <li>De-emphasis: vericide yüksek frekanslar pre-emphasis ile güçlendirilir; alıcıda 50 µs (Avrupa) veya 75 µs (ABD) zaman sabitli alçak geçiren filtre gürültüyü bastırır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: diskriminatör kazancı</h4>
  <ol>
    <li>Örnek hızı $f_s = 96$ kHz olan bir FM alıcısında sapma $\Delta f = 40$ kHz olsun. En büyük faz adımı $\Delta\varphi_{\max} = 2\pi \Delta f/f_s = 2\pi \times 40/96 = 2{,}618$ rad’dır.</li>
    <li>Bu değer $\pi$’den küçük olduğu için arctan ile çapraz çarpım aynı işareti verir; ancak doğrusal yaklaşım ($\sin\Delta\varphi \approx \Delta\varphi$) büyük adımlarda gerilmelidir. $2{,}618$ rad’da $\sin(2{,}618)=0{,}50$ olduğundan ham çapraz çarpım kullanılırsa tepe bozulur.</li>
    <li>Bu yüzden pratikte ya $f_s \ge 4\Delta f$ seçilir ya da doğrudan $\operatorname{atan2}$ kullanılır. Pratikte 200 kHz kanal FM için 240 kS/s’de $\Delta\varphi_{\max}=\pi/2$ civarındadır.</li>
  </ol>
</div>

<h3>SSB: yarı bant, tam verim</h3>
<p>AM spektrumu taşıyıcı ve aynı bilgiyi taşıyan iki yan banttan oluşur. Taşıyıcıyı ve bir yan bandı bastırırsak <strong>tek yan bant (SSB)</strong> elde ederiz. Bant genişliği $f_m$’e iner (tipik ses için 3 kHz), verici gücünün tamamı bilgiye gider. Üretimde fazlama yöntemi kullanılabilir: mesaj $m(t)$ bir yolda doğrudan $\cos(2\pi f_c t)$ ile, diğer yolda 90° faz kaydırılmış (Hilbert) hâli $\sin(2\pi f_c t)$ ile çarpılıp toplanır/çıkarılır. Alıcıda taşıyıcı olmadığından zarf dedektörü işe yaramaz; BFO ile çarpım dedektörü ve doğru faz gerekir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> FM demodülasyonunda çapraz çarpımı örnekleme frekansına bölmeden “frekans” sanmak veya arctan kullanmadan büyük sapmalarda doğrusal yaklaşımı zorlamak. AM’de ise zarfın DC ortalamasını çıkarmayı unutmak (ses çıkışında taşıyıcı uğultusu kalır) ya da $m &gt; 1$ durumunu “daha güçlü sinyal” sanmak: aşırı modülasyon bozulma ve bant taşmasıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir FM istasyonunu dinlerken ses bozuk ve cızırtılıysa önce kazancı kontrol edin (ADC doyumu), sonra kanal filtresinin bant genişliğini artırın. Stereo ses monoton geliyorsa pilot tonu zayıf ya da 19 kHz civarı filtreden kesilmiş olabilir. De-emphasis zaman sabitini yanlış seçmek (50 µs yerine 75 µs) sesi fazla parlak veya boğuk yapar.
</div>
`;
