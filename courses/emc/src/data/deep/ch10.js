export default String.raw`
<h3>Sinyal bütünlüğü neden EMC’nin ayrılmaz parçasıdır?</h3>
<p>Hızlı bir dijital kenar, aslında iletim hattı boyunca ilerleyen bir elektromanyetik dalgadır. Hat sonundaki yükün empedansı hattın karakteristik empedansı $Z_0$’a eşit değilse enerjinin bir kısmı geri yansır; yansıyan dalga hem osiloskopta çınlama ve aşma olarak görünür hem de çevreye ışınır. Yani kötü sinyal bütünlüğü çoğu zaman kötü EMC’nin habercisidir. Sinyal bütünlüğünü düzelten önlemler — seri sonlandırma, empedans kontrollü yönlendirme, kesintisiz referans düzlemi — aynı zamanda emisyonu ve karışmayı azaltır.</p>

<h3>Yansıma ve sonlandırma</h3>
<p>Yansıma katsayısı:</p>
$$ \Gamma = \frac{Z_L - Z_0}{Z_L + Z_0} $$
<p>ile verilir. $Z_L = Z_0$ ise $\Gamma = 0$ (tam eşleşme); $Z_L < Z_0$ ise negatif (kısa devreye yakın), $Z_L > Z_0$ ise pozitif (açık devreye yakın) yansıma olur. Yansıyan dalga kaynağa dönüp yeniden yansıdığında hattın uzunluğuna ve kenar süresine bağlı olarak basamaklar ve çınlama oluşur. En basit çözüm <strong>seri sonlandırmadır</strong>: kaynak ucuna $R_s \approx Z_0 - R_{\text{çıkış}}$ değerinde bir direnç konur; yansıyan dalga geri döndüğünde bu dirençte soğurulur. Paralel sonlandırma (hat sonuna $Z_0$ direnç) daha temizdir ama sürekli güç tüketir.</p>
<p>Hattın ne zaman “uzun” sayılacağı kenar süresiyle karşılaştırılarak bulunur. Kritik uzunluk yaklaşık</p>
$$ l_{\text{kritik}} \approx \frac{t_r}{2\,t_{pd}} $$
<p>ile verilir; burada $t_{pd}$ hattın birim uzunluk başına yayılma gecikmesidir (FR4 üzerinde tipik olarak $6{,}7\ \text{ns/m}$, yani yaklaşık $150\ \text{mm/ns}$).</p>

<div class="worked">
  <h4>Çözümleme 1 — Yansıma katsayısı</h4>
  <ol>
    <li>$Z_0 = 50\ \Omega$, $Z_L = 20\ \Omega$: $\Gamma = (20-50)/(20+50) = -30/70 \approx -0{,}429$. Yansıyan dalga gelen dalganın %43’ü genliğinde ve ters işaretlidir.</li>
    <li>$Z_L = 100\ \Omega$: $\Gamma = (100-50)/(100+50) = +0{,}333$. Aynı yönde %33 yansıma.</li>
    <li>$Z_L = 50\ \Omega$: $\Gamma = 0$; yansıma yok.</li>
    <li>Kaynak çıkış direnci $20\ \Omega$ ise seri sonlandırma direnci $R_s = 50 - 20 = 30\ \Omega$ seçilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümleme 2 — Kritik uzunluk</h4>
  <ol>
    <li>Kenar süresi $t_r = 1\ \text{ns}$, FR4’te $t_{pd} = 6{,}67\ \text{ns/m}$.</li>
    <li>$l_{\text{kritik}} = 1/(2\times6{,}67) \approx 0{,}075\ \text{m} = 7{,}5\ \text{cm}$.</li>
    <li>Yani 7,5 cm’den uzun bir izde 1 ns’lik kenar için yansıma davranışı belirginleşir; 75 cm’lik bir hat ise kenar süresinden çok daha uzundur ve mutlaka empedans kontrollü tasarlanmalıdır.</li>
  </ol>
</div>

<h3>Çınlama, aşma ve zemin sıçraması</h3>
<p>Bir çıkış aynı anda birden çok çıkışı anahtarladığında paket içi bağlantı tellerinin endüktansı üzerinden hızlı akım değişimi geçer ve çipin iç toprağı dış toprağa göre kısa süreli bir sıçrama yapar:</p>
$$ V_{\text{sıçrama}} \approx L_{\text{paket}}\sum \frac{di}{dt} $$
<p>Bu sıçrama lojik eşiği aşarsa yanlış tetikleme ve veri hataları doğurur; aynı akım döngüsü yüksek frekanslı gürültü olarak çevreye de yayılır. Azaltmak için çıkışları gruplayarak anahtarlamak, paket içi güç/toprak pini sayısını artırmak, düşük ESL’li decoupling kullanmak, seri sonlandırmayla kenarı yavaşlatmak gerekir. Aşırı hız her zaman daha iyi değildir; çoğu zaman sadece daha gürültülüdür.</p>

<h3>Crosstalk ve ölçüm tuzakları</h3>
<p>Yan yana koşan iki iz arasında hem kapasitif hem endüktif kuplaj vardır. Karışma, paralel koşu uzunluğu ve kenar hızıyla artar, mesafeyle azalır; 3W kuralı ideal olarak yaklaşık 9,5 dB azalma sağlar. Diferansiyel çiftlerde simetri ve eş uzunluk korunmalıdır; simetri bozulursa diferansiyel sinyalin bir kısmı ortak moda dönüşür ve ışıma olarak ortaya çıkar.</p>
<p>Ölçüm de devrenin bir parçasıdır. Sıradan bir osiloskop probunun 10 cm’lik toprak teli yaklaşık 100 nH endüktans ekler ve 10 pF’lık prob kapasitesiyle rezonans yapar:</p>
$$ f_r = \frac{1}{2\pi\sqrt{LC}} $$
<p>Bu rezonans, hızlı kenarlarda devrede olmayan sahte çınlamalar görmenize neden olabilir. Yaylı toprak ucu, koaksiyel adaptör veya aktif diferansiyel prob kullanmak bu etkiyi azaltır. Akım pensi ve yakın alan probları devreye minimum yük bindirir. Ölçmek istediğiniz şeyi ölçtüğünüzden emin olmak için önce probun kendisini tanıyın.</p>

<div class="worked">
  <h4>Çözümleme 3 — Prob toprak teli rezonansı</h4>
  <ol>
    <li>Toprak teli 100 mm → $L \approx 100\ \text{nH}$ (1 nH/mm kuralı).</li>
    <li>Prob giriş kapasitesi $C = 10\ \text{pF}$.</li>
    <li>$f_r = 1/(2\pi\sqrt{100\times10^{-9}\times10\times10^{-12}}) = 1/(2\pi\sqrt{10^{-18}}) = 1/(2\pi\times10^{-9}) \approx 159\ \text{MHz}$.</li>
    <li>Aynı prob yaylı toprak ucuyla halka endüktansını 5 nH’ye indirirse $f_r \approx 711\ \text{MHz}$’e çıkar ve ölçüm bandındaki hızlı kenarları bozmaz.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Osiloskopta görülen her çınlamayı devrenin kusuru sanmak veya tersine, uzun toprak teliyle ölçülen çınlamayı yok sayıp gerçek sorunu gözden kaçırmak. Ölçüm düzeneğini değiştirip (yaylı toprak, kısa koaksiyel adaptör, farklı prob) aynı sonucu alıp almadığınızı kontrol edin. Ayrıca “kenar ne kadar hızlıysa o kadar iyi” düşüncesi EMC’de pahalıya patlar: zamanlama payı elveriyorsa kenarı yavaşlatın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir kartta hem sinyal bütünlüğü hem EMC sorunu görüyorsanız önce ortak kök nedeni arayın: kesintisiz referans düzlemi, doğru sonlandırma ve kısa dönüş yolu çoğu zaman iki sorunu birden çözer. Sinyal kalitesini iyileştirmek için eklenen seri direnç, aynı zamanda yüksek frekanslı emisyonu da düşürür.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Howard Johnson &amp; Martin Graham, <em>High-Speed Digital Design: A Handbook of Black Magic</em>, Prentice Hall.</li>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — sinyal bütünlüğü ve PCB bölümleri.</li>
  <li>IEEE 1188 / IPC-2141 — yüksek hızlı kart tasarımı ve iletim hattı temelleri.</li>
</ul>
`;