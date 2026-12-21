export default String.raw`
<h3>Senkronizasyon neden dört ayrı problemdir?</h3>
<p>Bir sayısal alıcının vericiyle aynı ritimde buluşması için dört büyüklüğü ayrı ayrı hizalaması gerekir: <strong>genlik</strong> (AGC), <strong>taşıyıcı frekansı</strong> (CFO), <strong>örnekleme zamanı</strong> (sembol senkronu) ve <strong>taşıyıcı fazı</strong> (Costas/PLL). Bu dördü birbirine karışır: örneğin CFO düzeltilmeden zamanlama dedektörü sağlıklı çalışmaz, AGC doğru seviyeye oturmadan karar sınırları kayar.</p>

<h3>AGC: seviyeyi sabitlemek</h3>
<p>Gelen sinyal gücü onlarca dB değişebilir. Çıkış hedef seviyesi $R$ ve ölçülen ortalama güç $P$ için hata $e = R - P$ (dB) alınır; kazanç $g[n+1] = g[n] + \mu e[n]$ gibi bir döngüyle ayarlanır. Hızlı atak (ani güçlü sinyalde kazancı hemen düşür) ve yavaş bırakma (sinyal kaybolunca kazancı yavaşça yükselt) tercih edilir. Önemli bir ayrım: AGC çıkışı hedefte tutar ama girişteki SNR’ı iyileştirmez; zayıf sinyalin gürültüsünü de birlikte yükseltir. Bu yüzden SDR kartlarında kazanç adımlarını elle seçmek çoğu zaman daha iyidir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: ppm hatası ve CFO</h4>
  <ol>
    <li>Bir osilatörün toleransı 10 ppm ise 1 GHz’de mutlak hata $10^{-5} \times 10^9 = 10$ kHz olur.</li>
    <li>100 MHz’de aynı 10 ppm yalnızca 1 kHz hatadır; 25 ppm ise 2,5 kHz demektir.</li>
    <li>CFO, sembol hızına göre normalize edilir: 1 MBaud’da 2,5 kHz ofset $2{,}5\times10^{-3}$ çevrim/sembol = 0,0157 rad/sembol’dür.</li>
    <li>1000 sembol sonra biriken faz $15{,}7$ rad ≈ 2,5 tur olur; takımyıldız birden çok kez döner ve sabit karar sınırları işe yaramaz.</li>
  </ol>
</div>

<h3>CFO düzeltme: kaba ve ince</h3>
<p><strong>Kaba CFO</strong> genellikle spektrumda taşıyıcı/pilot tepe aramakla ya da bilinen eşsiz sözcüğün periyodik tekrarından (ör. iki yarının korelasyonuyla) kestirilir. Bulunan ofset bir NCO ile çarpılarak çıkarılır; geriye küçük (< birkaç yüz Hz) bir kalıntı kalır. <strong>İnce CFO ve faz</strong> işini Costas döngüsü ya da pilot destekli PLL görür.</p>

<h3>Zamanlama: eşleşen filtre ve göz diyagramı</h3>
<p>Vericide semboller yükseltilmiş kosinüs (RC) ya da kök-yükseltilmiş kosinüs (RRC) darbeleriyle şekillendirilir. Alıcıda RRC kullanan eşleşen filtre toplamda RC darbe şekli verir; sembol anlarında komşu sembollerin katkısı sıfırdır (sıfır ISI). Örnekleme anı τ kadar kayarsa göz diyagramı kapanır ve ISI ortaya çıkar. Zamanlama hata dedektörü (Gardner gibi) erken ve geç örneklerin farkından hata işareti üretir; kesirli gecikmeli interpolatör (Farrow yapısı) örnekleme anını kaydırır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: zamanlama hatasının göz açıklığına etkisi</h4>
  <ol>
    <li>Roll-off $\alpha=0{,}35$ olan yükseltilmiş kosinüs darbesi $p(t)=\operatorname{sinc}(t)\,\dfrac{\cos(\pi\alpha t)}{1-(2\alpha t)^2}$ ile verilir; tam sayı $t$ değerlerinde sıfırlanır ve $p(0)=1$’dir.</li>
    <li>Örnekleme anı $\tau=0{,}25$ sembol kaydığında ana sembolün katkısı $p(0{,}25)=0{,}9003\times\dfrac{0{,}9624}{0{,}9694}=0{,}894$ olur.</li>
    <li>Komşu sembollerin katkıları: $|p(0{,}75)|=0{,}281$ ve $|p(1{,}25)|=0{,}150$. En kötü işaret birleşiminde göz açıklığı $0{,}894-0{,}281-0{,}150=0{,}463$, yani yaklaşık %46’ya düşer.</li>
    <li>Kayma 0,25 sembolden daha da arttığında açıklık hızla kapanır; TED ve kesirli interpolatör hatayı sıfıra çeker. Pratik ölçüt olarak göz açıklığı %50’nin altına indiğinde hata oranı belirgin biçimde yükselmeye başlar.</li>
  </ol>
</div>

<h3>Costas döngüsü</h3>
<p>Costas döngüsü, karar yönlü bir faz dedektörü kullanan faz kilitli döngüdür. Giriş $z[n]$, NCO çıkışı $e^{-j\hat\varphi[n]}$ ile çarpılır: $w[n]=z[n]e^{-j\hat\varphi[n]}$. Hata işareti BPSK için $e[n]=\operatorname{sgn}(I)Q$; QPSK için $e[n]=\operatorname{sgn}(I)Q-\operatorname{sgn}(Q)I$ (normalize edilerek) alınır. Döngü filtresi oransal-integral (PI) yapıdadır: frekans tahmini $f[n+1]=f[n]+K_i e[n]$, faz $\hat\varphi[n+1]=\hat\varphi[n]+f[n+1]+K_p e[n]$. Sönüm oranı $\zeta\approx 1/\sqrt2$, normalize döngü bant genişliği $B_nT\approx 0{,}02$ tipik seçimlerdir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Costas döngüsü kilitlenme süresi</h4>
  <ol>
    <li>Sembol hızı 1 MBaud, döngü bant genişliği $B_n = 20$ kHz seçilsin. Normalize $B_nT = 0{,}02$.</li>
    <li>Yaklaşık yakalama süresi $\tau \approx 1/B_n = 50\ \mu\text{s} = 50$ sembol mertebesindedir; pratikte başlangıç frekans hatası ve gürültüyle bu süre birkaç katına çıkar (ör. 150–300 sembol).</li>
    <li>Döngü kilitlendikten sonra kalan faz hatası gürültü ve döngü bant genişliğiyle belirlenir; bant genişliği daraltılırsa gürültü azalır ama yakalama süresi uzar.</li>
    <li>Costas döngüsü 90° veya 180° faz belirsizliğini kendiliğinden çözmez; bunun için çerçeve başında bilinen eşsiz sözcük kullanılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> CFO düzeltmesini yalnızca “kaba” aşamayla bırakmak ve kalan birkaç yüz hertzlik ofseti yok saymak; ya da Costas döngüsünün bant genişliğini çok geniş tutup gürültüyü takımyıldıza doldurmak. Ayrıca QPSK’da karar yönlü dedektörü 8-PSK veya 16-QAM’de aynı işaret formülüyle kullanmak: yüksek kademelerde karar yönlü (decision-directed) hata, karar seviyelerine göre hesaplanmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> GNU Radio’da bir QPSK akışını ilk kez çözerken takımyıldız sekmesinde bulutun yavaşça dönüp dönmediğine bakın: dönüyorsa CFO, sabit ama kaymışsa faz ofseti, eksen boyunca uzuyorsa IQ dengesizliği vardır. Costas döngüsü bloğunun “omega” ve “mu” çıktılarını izlemek kilit durumunu anlamanın en hızlı yoludur.
</div>
`;
