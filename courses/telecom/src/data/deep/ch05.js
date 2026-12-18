export default String.raw`
<h3>Entropi: bilginin ölçüsü</h3>
<p>Claude E. Shannon’ın <em>“A Mathematical Theory of Communication”</em> (Bell System Technical Journal, 1948) makalesi, haberleşmeyi bir mühendislik zanaatından kesin bir matematiğe dönüştürdü. Shannon, “bilgi”yi anlamdan bağımsız olarak, kaynağın olasılık dağılımı üzerinden tanımladı.</p>

<div class="fcard">
  <span class="flabel">SÜRPRİZ (BİLGİ İÇERİĞİ) & ENTROPİ</span>
  <div class="fmath">$$I(x_i) = -\log_2 p_i\ \text{bit},\qquad H(X) = -\sum_{i=1}^{M} p_i \log_2 p_i\ \le\ \log_2 M$$</div>
  <p>Olasılığı <span class="inline-math">$p$</span> olan bir olayın sürprizi <span class="inline-math">$-\log_2 p$</span> bit’tir. Entropi <span class="inline-math">$H(X)$</span>, kaynağın ortalama sürprizidir. Eşit olasılıklı <span class="inline-math">$M$</span> sembolde maksimum <span class="inline-math">$\log_2 M$</span>’e ulaşır; bir sembol kesinse sıfırdır. İkili entropi <span class="inline-math">$h(p)=-p\log_2 p-(1-p)\log_2(1-p)$</span>, <span class="inline-math">$p=0{,}5$</span>’te 1 bit’e ulaşır.</p>
</div>

<h3>Kaynak kodlama: entropiye yaklaşmak</h3>
<p>Kaynak kodlama teoremi, kayıpsız sıkıştırmada sembol başına ortalama bit sayısının <span class="inline-math">$H(X)$</span>’ten küçük olamayacağını, ama yeterince uzun bloklarla <span class="inline-math">$H(X)$</span>’e keyfi olarak yaklaşılabileceğini söyler. <strong>Önek (prefix-free) kodlar</strong> sayesinde kod sınırları ayrı işaretler olmadan ayırt edilir. Huffman algoritması (1952) en düşük olasılıklı iki düğümü birleştirerek optimal ikili önek kodunu üretir: sık semboller ağacın köküne yakın, seyrek olanlar derinde yer alır.</p>

<div class="worked">
  <h4>Çözümlü örnek: Huffman ile ortalama uzunluk</h4>
  <ol>
    <li>Dört sembol: A (0,5), B (0,25), C (0,125), D (0,125). Sabit kod 2 bit/sembol olurdu.</li>
    <li>Entropi: <span class="inline-math">$H = 0{,}5\cdot1 + 0{,}25\cdot2 + 2\times0{,}125\cdot3 = 1{,}75$</span> bit/sembol.</li>
    <li>Huffman: C ve D birleşir (0,25), sonra B ile birleşir (0,5), sonra A ile kök. Kodlar: A=0 (1 bit), B=10 (2 bit), C=110, D=111 (3 bit).</li>
    <li>Ortalama: <span class="inline-math">$0{,}5\cdot1 + 0{,}25\cdot2 + 0{,}125\cdot3 + 0{,}125\cdot3 = 1{,}75$</span> bit — entropiye tam eşit. Sabit koda göre %12,5 kazanç.</li>
  </ol>
</div>

<h3>Kanal kapasitesi: Shannon–Hartley</h3>
<p>Bant genişliği <span class="inline-math">$B$</span>, iki yanlı güç spektral yoğunluğu <span class="inline-math">$N_0/2$</span> olan toplamsal beyaz Gauss gürültüsü (AWGN) altında, ortalama sinyal gücü <span class="inline-math">$S$</span> ile iletilebilecek en yüksek hız:</p>

<div class="fcard">
  <span class="flabel">SHANNON–HARTLEY KANAL KAPASİTESİ</span>
  <div class="fmath">$$C = B\log_2(1+\mathrm{SNR})\ \text{bit/s},\qquad \eta_{\max}=\frac{C}{B}=\log_2(1+\mathrm{SNR})\ \text{bit/s/Hz}$$</div>
  <p><strong>Önemli:</strong> Formüldeki SNR <em>doğrusal</em> orandır: <span class="inline-math">$\mathrm{SNR}=10^{\mathrm{SNR_{dB}}/10}$</span>. Bu bir “ulaşılabilir hız” değil, gürültülü kanalın hatasız iletim için mutlak üst sınırıdır; pratik sistemler kodlama, modülasyon ve ek yüklerle bu sınırın altında çalışır.</p>
</div>

<p><strong>İki rejim.</strong> Düşük SNR’de <span class="inline-math">$\log_2(1+\mathrm{SNR})\approx \mathrm{SNR}/\ln 2$</span>; kapasite SNR ile neredeyse doğrusal artar, bant genişliği verimsiz kullanılır. Yüksek SNR’de <span class="inline-math">$\eta\approx \log_2(\mathrm{SNR})$</span>; her <span class="inline-math">$3\ \text{dB}$</span> ek SNR yaklaşık <span class="inline-math">$1\ \text{bit/s/Hz}$</span> kazandırır, yani güç kazancı giderek pahalılaşır. Sinyal gücü sabit tutulup <span class="inline-math">$B\to\infty$</span> yapılırsa gürültü de büyür; kapasite <span class="inline-math">$C\to (S/N_0)\log_2 e\approx 1{,}44\,S/N_0$</span>’a yaklaşır. Buradan bit başına enerji için ünlü alt sınır çıkar: <span class="inline-math">$E_b/N_0 &gt; \ln 2 \approx 0{,}693\quad(-1{,}59\ \text{dB})$</span>.</p>

<div class="worked">
  <h4>Çözümlü örnek: 5G ve Wi-Fi’da kapasite</h4>
  <ol>
    <li><strong>5G (100 MHz, SNR 20 dB):</strong> SNR = 100 → <span class="inline-math">$C = 100\times10^6\cdot\log_2(101)\approx 100\times10^6\times6{,}66\approx 666\ \text{Mbit/s}$</span> (tek akış, teorik üst sınır).</li>
    <li><strong>Wi-Fi 7 (160 MHz, SNR 30 dB):</strong> SNR = 1000 → <span class="inline-math">$C\approx 160\times10^6\times\log_2(1001)\approx 160\times10^6\times9{,}97\approx 1{,}6\ \text{Gbit/s}$</span>.</li>
    <li><strong>Aynı 666 Mbit/s için bant yarıya indirilirse</strong> gereken SNR: <span class="inline-math">$666/50=13{,}3=\log_2(1+\mathrm{SNR})\Rightarrow \mathrm{SNR}\approx 2^{13{,}3}-1\approx 10^4\Rightarrow 40\ \text{dB}$</span> — 20 dB daha fazla güç, yani 100 kat güç!</li>
  </ol>
</div>

<h3>Hata düzeltme kodları: sınıra yaklaşan merdiven</h3>
<p>Kodlama teorisi, <span class="inline-math">$k$</span> bilgi bitine <span class="inline-math">$n-k$</span> denetim biti ekleyerek <span class="inline-math">$R=k/n$</span> kod oranıyla çalışır. <strong>Tekrar kodu</strong> (3,1) tek hatayı çoğunluk oyuyla düzeltir ama hızı 1/3’tür. <strong>Hamming(7,4)</strong> 4 veri + 3 denetim (parite) bitiyle tek hata düzelten mükemmel bir ikili koddur. <strong>Konvolüsyon kodları + Viterbi</strong> ardışık bitler arasında bellek kullanır (2G/3G’de yaygın). <strong>Turbo kodları</strong> (Berrou ve ark., 1993) paralel birleştirilmiş kodlayıcılar arasında yinelemeli “yumuşak” çözümlemeyle Shannon sınırına o güne kadar görülmemiş bir yakınlıkta çalıştı. <strong>LDPC</strong> (Gallager 1962; 1990’larda yeniden keşfedildi) seyrek çizge tabanlıdır; yüksek hızlı veri kanallarında (Wi-Fi, 5G veri, DVB-S2, Ethernet FEC) kullanılır. <strong>Polar kodlar</strong> (Arıkan, 2009) kanal kutuplaşmasına dayanır ve 5G NR kontrol kanallarının standardıdır. Modern kodlar uzun bloklarda sınıra <span class="inline-math">$0{,}1$</span>–<span class="inline-math">$1\ \text{dB}$</span> yaklaşır; bedeli kod çözme gecikmesi, bellek ve hesaplama gücüdür.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “Shannon formülü pratikte ulaşılamaz bir akademik süstür” yanlıştır; LDPC/Polar gibi kodlar ve Turbo eşitleyicilerle modern sistemler sınıra çok yaklaşır. “SNR’yi iki katına çıkarmak hızı iki katına çıkarır” da yanlıştır; yüksek SNR’de kazanç logaritmiktir. “Kanal kapasitesi ulaşılabilecek tepe hızdır” değildir; çok kullanıcılı, yarı çift yönlü ve protokol ek yüklü pratik sistemlerde tepe hızın belirgin altında kalınır. “Entropi = sıkıştırma oranı” değil, sıkıştırmanın alt sınırıdır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir sistemi değerlendirirken yalnızca “tepe hız” değil, <strong>spektral verim</strong> (bit/s/Hz) ve <strong>bit başına enerji</strong> (J/bit) değerlerine bakın. Aynı 1 Gbit/s, 10 MHz’de 100 bit/s/Hz ile (pratikte imkânsıza yakın) veya 100 MHz’de 10 bit/s/Hz ile (makul) elde edilir; ikincisi çok daha az SNR gerektirir. Hücresel planlamada kapasite yoğunluğu bit/s/Hz/km² olarak ölçülür.
</div>
`;
