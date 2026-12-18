export default String.raw`
<h3>Dört büyüklük, tek dalga</h3>
<p>Bir sinüzoidi tanımlayan dört parametre vardır: genlik <span class="inline-math">$A$</span>, frekans <span class="inline-math">$f$</span> (Hz), açısal frekans <span class="inline-math">$\omega = 2\pi f$</span> (rad/s) ve başlangıç fazı <span class="inline-math">$\varphi$</span> (rad). Periyot <span class="inline-math">$T = 1/f$</span>’dir.</p>

<div class="fcard">
  <span class="flabel">SİNÜZOİD & FAZÖR</span>
  <div class="fmath">$$x(t) = A\cos(\omega t + \varphi) = \mathrm{Re}\{A e^{j\varphi} e^{j\omega t}\}$$</div>
  <p>Fazör <span class="inline-math">$\tilde{X} = A e^{j\varphi}$</span>, dönen bir vektörün <span class="inline-math">$t=0$</span> anındaki halidir. Doğrusal zamanla değişmeyen (LTI) devrelerde türev almak <span class="inline-math">$j\omega$</span> ile çarpmaya dönüşür; diferansiyel denklemler cebire indirgenir.</p>
</div>

<h3>Fourier: zaman ile frekans arasındaki köprü</h3>
<p>Periyodik bir sinyal, temel frekansın katları olan harmoniklerin toplamıdır. <span class="inline-math">$\%50$</span> doluluklu kare dalganın yalnızca tek harmonikleri vardır ve genlikleri <span class="inline-math">$1/n$</span> ile azalır:</p>
<div class="fcard">
  <span class="flabel">KARE DALGA SERİSİ</span>
  <div class="fmath">$$x(t) = \frac{4}{\pi}\left(\sin\omega_0 t + \frac{1}{3}\sin 3\omega_0 t + \frac{1}{5}\sin 5\omega_0 t + \cdots\right)$$</div>
  <p>Sonlu sayıda harmonik toplamı kenarlarda yaklaşık <span class="inline-math">$\%9$</span> taşma yapar (Gibbs olayı); harmonik sayısı artıkça taşma daralır ama yok olmaz. Keskin kenar = yüksek frekans içeriği = geniş bant.</p>
</div>
<p>Periyodik olmayan sinyaller için Fourier dönüşümü devreye girer: <span class="inline-math">$X(f) = \int_{-\infty}^{\infty} x(t)e^{-j2\pi ft}\,dt$</span>. Bir sinyalin frekans içeriğini <span class="inline-math">$|X(f)|$</span> genlik spektrumu ve <span class="inline-math">$\angle X(f)$</span> faz spektrumu verir. Parseval teoremi enerjinin iki uzayda da aynı olduğunu söyler.</p>

<div class="fcard">
  <span class="flabel">BELİRSİZLİK: KISA DARBE ↔ GENİŞ SPEKTRUM</span>
  <div class="fmath">$$\mathrm{rect}\!\left(\frac{t}{\tau}\right) \;\longleftrightarrow\; \tau\,\mathrm{sinc}(f\tau), \qquad B \sim \frac{1}{\tau}$$</div>
  <p>Genişliği <span class="inline-math">$\tau$</span> olan dikdörtgen darbenin spektrumunun ilk sıfırı <span class="inline-math">$1/\tau$</span>’dadır. Sembol süresini yarıya indirirseniz bant ihtiyacı iki katına çıkar. Hızlı veri = kısa sembol = geniş bant.</p>
</div>

<h3>Desibel: çarpımları toplama çeviren hesap</h3>
<p><strong>dB</strong> bir orandır; <strong>dBm</strong> 1 mW’a göre mutlak güçtür. Güç oranları <span class="inline-math">$10\log_{10}$</span>, gerilim/genlik oranları (aynı empedanda) <span class="inline-math">$20\log_{10}$</span> ile çevrilir. Ezberlenmeye değer çevrimler: <span class="inline-math">$3\ \text{dB} \approx \times 2$</span>, <span class="inline-math">$10\ \text{dB} = \times 10$</span>, <span class="inline-math">$20\ \text{dB} = \times 100$</span>. <span class="inline-math">$0\ \text{dBm}=1\ \text{mW}$</span>, <span class="inline-math">$30\ \text{dBm}=1\ \text{W}$</span>.</p>

<div class="fcard">
  <span class="flabel">GÜRÜLTÜ TABANI & SNR</span>
  <div class="fmath">$$N_{\text{dBm}} = -174 + 10\log_{10} B + \mathrm{NF}, \qquad \mathrm{SNR}_{\text{dB}} = P_{s,\text{dBm}} - N_{\text{dBm}}$$</div>
  <p><span class="inline-math">$-174\ \text{dBm/Hz}$</span>, 290 K’de <span class="inline-math">$kT$</span>’nin dBm karşılığıdır. NF (gürültü sayısı) alıcı elektroniğinin eklediği gürültüdür. SNR doğrusal orana çevrilirken <span class="inline-math">$\mathrm{SNR}=10^{\mathrm{SNR_{dB}}/10}$</span> kullanılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek: 1 MHz’lik kanalda SNR</h4>
  <ol>
    <li>Bant genişliği <span class="inline-math">$B=1\ \text{MHz}$</span>, NF <span class="inline-math">$=6\ \text{dB}$</span>, giriş sinyali <span class="inline-math">$-90\ \text{dBm}$</span>.</li>
    <li>Gürültü: <span class="inline-math">$-174 + 10\log_{10}(10^6) + 6 = -174 + 60 + 6 = -108\ \text{dBm}$</span>.</li>
    <li>SNR: <span class="inline-math">$-90 - (-108) = 18\ \text{dB}$</span> → doğrusal <span class="inline-math">$10^{1.8}\approx 63$</span>.</li>
    <li>Bu kanalın Shannon kapasitesi (Bölüm 5): <span class="inline-math">$C = 10^6\log_2(1+63)\approx 6\ \text{Mbit/s}$</span>.</li>
  </ol>
</div>

<h3>LTI sistemler, konvolüsyon ve filtreler</h3>
<p>Doğrusal ve zamanla değişmeyen bir sistemin parmak izi <strong>dürtü yanıtı</strong> <span class="inline-math">$h(t)$</span>’dir. Herhangi bir giriş, kaydırılmış ve ölçeklenmiş dürtülerin toplamı olarak düşünülebilir; çıkış bu yüzden <span class="inline-math">$y(t)=x(t)*h(t)$</span> konvolüsyonudur. Frekans uzayında ise <span class="inline-math">$Y(f)=X(f)H(f)$</span> olur: filtre, spektrumu frekansa göre çarpar. Birinci dereceden RC alçak geçiren filtrenin kesim frekansı <span class="inline-math">$f_c=1/(2\pi RC)$</span>, burada genlik <span class="inline-math">$-3\ \text{dB}$</span> düşer ve faz <span class="inline-math">$-45^\circ$</span> döner. İdeal “tuğla duvar” filtre nedensel olamaz; gerçek filtreler geçiş bandı bırakmak zorundadır — Bölüm 4’teki 8 kHz örneklemede 3,4 kHz ses bandı üstünde bırakılan koruma bandı tam olarak budur.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “dB bir birimdir” yanlıştır, orandır; mutlak güç için dBm gerekir. “Bant genişliği = taşıyıcı frekansı” da yanlıştır: 5 GHz’deki 160 MHz’lik Wi-Fi kanalının bant genişliği 160 MHz’dir. Gürültünün tamamı filtrelenemez; bant içi beyaz gürültü sinyalden ayrılamaz, ancak bant daraltılarak toplam gürültü gücü azaltılabilir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Spektrum analizöründe gürültü tabanını okurken çözünürlük bant genişliğine (RBW) dikkat edin: RBW’yi 10 kat artırmak gürültü tabanını 10 dB yükseltir, ama sinüs tonunun seviyesi değişmez. Bu yüzden ölçümleri aynı RBW ile karşılaştırın.
</div>
`;
