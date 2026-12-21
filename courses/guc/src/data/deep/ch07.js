export default String.raw`
<h3>Harmonikler: dalga şeklinin saklı spektrumu</h3>
<p>Periyodik bir gerilim <span class="inline-math">$v(t)$</span> Fourier serisiyle temel ve harmoniklerine ayrılır. Yarım dalga simetrisi (<span class="inline-math">$v(t+\pi)=-v(t)$</span>) çift harmonikleri yok eder; çeyrek dalga simetrisi ise yalnızca sinüs terimlerini ve tek harmonikleri bırakır:</p>
<div class="fcard">
  <span class="flabel">TEK HARMONİKLİ FOURIER SERİSİ</span>
  <div class="fmath">$$v(t)=\sum_{n=1,3,5,\dots} \frac{4}{n\pi}V_{\text{dc}}\left(\sum_{k=1}^{N}\cos(n\theta_k)\right)\sin(n\omega t)$$</div>
  <div class="fmath">$$THD=\frac{\sqrt{\sum_{n=3,5,7,\dots} V_n^2}}{V_1},\qquad THD_{\text{kare}}=\sqrt{\frac{\pi^2}{8}-1}\approx0{,}4834\ (\%48{,}34)$$</div>
  <p>Kare dalgada <span class="inline-math">$V_n=V_1/n$</span>’dir. Harmoniklerin enerjisi toplamı <span class="inline-math">$\sum_{n\ \text{tek}} 1/n^2=\pi^2/8$</span> olduğundan THD sabit ve yaklaşık %48,3’tür. Bu bozulma, motor kayıpları, gürültü ve şebeke kirliliği demektir.</p>
</div>

<h3>Kaskad H-köprü (CHB) ve seviye sayısı</h3>
<p>Her H-köprü hücresi dört anahtar (iki bacak) ve izole bir DC kaynaktan oluşur; çıkışı <span class="inline-math">$+V_{\text{dc}}$</span>, <span class="inline-math">$0$</span> veya <span class="inline-math">$-V_{\text{dc}}$</span>’dir. <span class="inline-math">$N$</span> hücre faz başına seri bağlandığında toplam faz gerilimi:</p>
<div class="fcard">
  <span class="flabel">CHB SEVİYE VE ELEMAN SAYISI</span>
  <div class="fmath">$$\text{seviye sayısı}=2N+1,\qquad V_{\text{faz,pk}}=N\,V_{\text{dc}},\qquad \text{anahtar/faz}=4N,\qquad \text{3 faz toplam}=12N$$</div>
  <p>Eşit <span class="inline-math">$V_{\text{dc}}$</span> kaynaklarıyla çıkış dalgası <span class="inline-math">$V_{\text{dc}}$</span> adımlarla <span class="inline-math">$-N V_{\text{dc}}$</span>’den <span class="inline-math">$+N V_{\text{dc}}$</span>’ye çıkan bir merdivendir. Hücrelerin DC kaynakları izole olmalıdır (ayrı sekonder doğrultucular, PV stringleri veya batarya modülleri); aksi halde hücre çıkışları birbirini kısa devre eder.</p>
</div>

<h3>En yakın seviye sentezi (NLC)</h3>
<p>CHB’de yaygın bir sentez yöntemi, sinüzoidal referansı en yakın basamağa yuvarlayarak her hücrenin anahtarlama açısını <span class="inline-math">$\theta_k$</span> belirlemektir. Eşit aralıklı <span class="inline-math">$2N+1$</span> seviye için yaklaşık açılar:</p>
<div class="fcard">
  <span class="flabel">NLC AÇILARI</span>
  <div class="fmath">$$\theta_k=\arcsin\!\left(\frac{2k-1}{2N}\right),\qquad k=1,\dots,N$$</div>
  <p>Her hücre pozitif yarıda <span class="inline-math">$\theta_k$</span> ile <span class="inline-math">$\pi-\theta_k$</span> arasında <span class="inline-math">$+V_{\text{dc}}$</span> üretir; negatif yarıda zamansal simetriyle <span class="inline-math">$-V_{\text{dc}}$</span>. Hücreler seri olduğundan toplam gerilim basamak basamak yükselir ve sinüsoide yaklaşır. Fourier katsayıları yukarıdaki toplam formülüyle hesaplanır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 2 hücreli (5 seviyeli) CHB’nin temel bileşeni ve harmonikleri</h4>
  <ol>
    <li><span class="inline-math">$N=2$</span>: <span class="inline-math">$\theta_1=\arcsin(1/4)=14{,}48^\circ$</span>, <span class="inline-math">$\theta_2=\arcsin(3/4)=48{,}59^\circ$</span>.</li>
    <li>Temel tepe değer: <span class="inline-math">$b_1=\dfrac{4V_{\text{dc}}}{\pi}(\cos14{,}48^\circ+\cos48{,}59^\circ)=\dfrac{4V_{\text{dc}}}{\pi}(0{,}9682+0{,}6614)=2{,}0750\,V_{\text{dc}}$</span>. Yani <span class="inline-math">$V_{\text{dc}}$</span> başına 2,075 birim; ideal sinüzoidal sınır <span class="inline-math">$4N V_{\text{dc}}/\pi=2{,}546\,V_{\text{dc}}$</span>’tir (bu basit açı seçimi onun %81,5’ini kullanır).</li>
    <li>3. harmonik: <span class="inline-math">$b_3=\dfrac{4V_{\text{dc}}}{3\pi}(\cos43{,}45^\circ+\cos145{,}77^\circ)=\dfrac{4}{3\pi}(0{,}7261-0{,}8269)=-0{,}0427\,V_{\text{dc}}$</span>; 5. harmonik benzer biçimde <span class="inline-math">$-0{,}0387\,V_{\text{dc}}$</span>’dir.</li>
    <li>İlk 99 tek harmonikle toplam harmonik bozulma <span class="inline-math">$THD\approx\%17{,}1$</span>’dir; kare dalgadaki <span class="inline-math">$\%48{,}3$</span>’e göre yaklaşık üçte bire inmiştir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Hücre sayısına göre seviye, eleman ve THD</h4>
  <ol>
    <li><span class="inline-math">$N=1$</span>: 3 seviye, 4 anahtar/faz; NLC açısı 30°, <span class="inline-math">$THD\approx\%30{,}9$</span>. (Aynı köprünün bipolar 2 seviyeli kare dalgası <span class="inline-math">$\%48{,}3$</span>’tür.)</li>
    <li><span class="inline-math">$N=2$</span>: 5 seviye, 8 anahtar/faz; <span class="inline-math">$THD\approx\%17{,}1$</span>.</li>
    <li><span class="inline-math">$N=3$</span>: 7 seviye, 12 anahtar/faz; <span class="inline-math">$THD\approx\%12$</span>.</li>
    <li><span class="inline-math">$N=4$</span>: 9 seviye, 16 anahtar/faz; <span class="inline-math">$THD\approx\%9$</span>.</li>
    <li>Üç fazlı bir 9 seviyeli CHB: <span class="inline-math">$3\times16=48$</span> anahtar. Faz başına <span class="inline-math">$V_{\text{dc}}=750\ \mathrm{V}$</span> ise tepe faz gerilimi <span class="inline-math">$4\times750=3000\ \mathrm{V}$</span>, temel bileşen tepe değeri <span class="inline-math">$4{,}054\times750=3040\ \mathrm{V}$</span>, hat gerilimi etkin değeri <span class="inline-math">$\sqrt3/\sqrt2\times3040\approx3723\ \mathrm{V}$</span> olur. <span class="inline-math">$V_{\text{dc}}$</span>’yi düşürüp hücre eklemek ya da tersine hücreyi azaltıp kaynağı yükseltmek seviye çözünürlüğünü ve harmonikleri belirler.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Bir hücrenin gerilim ve akım stresi</h4>
  <ol>
    <li>Her hücrenin DC kaynağı <span class="inline-math">$V_{\text{dc}}=750\ \mathrm{V}$</span> ve çıkış akımı tepe <span class="inline-math">$I=200\ \mathrm{A}$</span> olsun. Hücre anahtarları yalnızca <span class="inline-math">$V_{\text{dc}}=750\ \mathrm{V}$</span>’a dayanır; 1200 V SiC MOSFET veya 1700 V IGBT uygundur.</li>
    <li>Hücre çıkış gerilimi 3 seviyeli olduğundan anahtarlama gerilimi adımı <span class="inline-math">$\Delta v=V_{\text{dc}}=750\ \mathrm{V}$</span>; toplam çıkışta basamak yüksekliği de aynıdır, ama seviye sayısı arttıkça <span class="inline-math">$dv/dt$</span> ve harmonik içerik azalır.</li>
    <li>Anahtar başına iletim kaybı kaba <span class="inline-math">$I_{\text{rms}}^2 R_{\text{DS(on)}}$</span> ile hesaplanır; hücre başına anlık güç <span class="inline-math">$v_{\text{hücre}}\cdot i$</span>’dir. Hücrelerin DC kaynakları yalnızca ortalama (aktif) gücü sağlar; yüksek frekanslı darbe gücü hücre kondansatöründen gelir. Bu yüzden her hücrede enerji depolama (DC link kapasitörü veya batarya) bulunmalıdır.</li>
  </ol>
</div>

<h3>NPC, CHB ve MMC’yi karşılaştırmak</h3>
<div class="key-grid">
  <div><strong>NPC (3 seviye)</strong><span>Faz başına 4 anahtar + 2 kenetleme diyodu; anahtarlar yarım bara gerilimi görür. Nötr noktası dengesi kontrol edilmelidir. Orta gerilim sürücüleri ve PV’de yaygın.</span></div>
  <div><strong>CHB (2N+1 seviye)</strong><span>Hücre başına izole DC kaynak; modüler, yedeklenebilir (arızalı hücre baypas edilir), düşük THD. PV, batarya ve STATCOM uygulamaları için ideal.</span></div>
  <div><strong>MMC (N+1 seviye)</strong><span>Kol başına onlarca alt modül ve kol endüktörü; HVDC ve yüksek gerilim tahrik için ölçeklenir. Alt modül kondansatör gerilimleri dengelenmelidir.</span></div>
  <div><strong>2 seviyeli köprü</strong><span>En basit ve ucuz; yüksek <span class="inline-math">$dv/dt$</span> ve harmonik. Yüksek anahtarlama frekansı + filtre ya da çok seviyeli yapı gerekir.</span></div>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> CHB seviye sayısını <span class="inline-math">$2N$</span> sanmak (<span class="inline-math">$2N+1$</span>’dir; sıfır seviyesi unutulur) ya da <span class="inline-math">$N$</span> hücrenin tepe çıkışını <span class="inline-math">$2N\cdot V_{\text{dc}}$</span> sanmak. Doğrusu: her hücre <span class="inline-math">$\pm V_{\text{dc}}$</span> veya 0 üretir, seri toplam en fazla <span class="inline-math">$\pm N V_{\text{dc}}$</span>’dir. Bir diğer ölümcül hata, hücrelerin DC kaynaklarını ortak toprağa bağlamaktır: seri bağlı hücrelerde kaynaklar yüzer (izole) olmalıdır. Ayrıca THD karşılaştırmasında farklı temel genliklerle yapılan oranları eşdeğer sanmak yanıltıcıdır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Çok seviyeli inverterler orta/yüksek gerilimde çalışır; hücre DC linkleri yüzlerce volt taşır ve dokunma tehlikesi ciddidir. Hücreleri devreye almadan önce izole DC kaynakların yalıtım gerilimine ve polaritesine dikkat edin; ölçüm için diferansiyel prob kullanın. Laboratuvarda NLC açılarını ve seviye sayısını önce düşük gerilimli bir FPGA/benzetim ortamında doğrulamak, gerçek güç katında hatalı anahtarlama (örneğin bir hücrenin sürekli açık kalması) sonucu oluşabilecek kısa devre ve aşırı gerilim riskini ortadan kaldırır.
</div>
`;
