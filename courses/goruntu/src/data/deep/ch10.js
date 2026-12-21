export default String.raw`
<h3>Neden SAR? Gerçek açıklıklı radarın sınırı</h3>
<p>Bir radar, hedefe gönderdiği elektromanyetik darbenin yankısını dinler. Antenin açısal ışın genişliği yaklaşık <span class="inline-math">$\theta_{\text{beam}}\approx\lambda/D$</span>’dir (<span class="inline-math">$\lambda$</span> dalga boyu, <span class="inline-math">$D$</span> anten boyutu). Uzaktaki <span class="inline-math">$R$</span> menzilinde bu ışının yatay genişliği <span class="inline-math">$R\lambda/D$</span> olur. Gerçek açıklıklı radar (RAR) için azimut çözünürlüğü bu genişlikle sınırlıdır: örneğin <span class="inline-math">$\lambda=0{,}235$</span> m (L-bandı), <span class="inline-math">$R=800$</span> km ve <span class="inline-math">$D=12$</span> m için <span class="inline-math">$\delta_a\approx 800\,000\times0{,}235/12\approx15{,}7$</span> km gibi devasa bir değer çıkar. Sentetik açıklık, uydu hareket ederken aynı hedefi uzun süre gözleyip yankıları faz uyumlu biçimde birleştirerek bu sınırı aşar.</p>

<h3>SAR geometrisi ve çözünürlük bağıntıları</h3>
<div class="fcard">
  <span class="flabel">SAR ÇÖZÜNÜRLÜKLERİ</span>
  <div class="fmath">$$\delta_r=\frac{c\tau}{2}=\frac{c}{2B}\ \text{(eğik menzil)},\qquad \delta_{rg}=\frac{c}{2B\sin\theta_i}\ \text{(yer menzili)}$$</div>
  <div class="fmath">$$\delta_a\approx\frac{D}{2}\ \text{(odaklanmış, tek bakış)},\qquad L_{\text{syn}}\approx\frac{\lambda R}{D},\qquad \delta_a\approx\frac{\lambda R}{2L_{\text{syn}}}=\frac{D}{2}$$</div>
  <p>Burada <span class="inline-math">$B$</span> darbe bant genişliği, <span class="inline-math">$\theta_i$</span> bakış açısı (incidence), <span class="inline-math">$D$</span> azimut yönündeki anten uzunluğudur. Dikkat: daha küçük anten (<span class="inline-math">$D$</span> küçük) daha geniş ışın demektir; daha geniş ışın hedefi daha uzun süre görüş alanında tutar, sentetik açıklık büyür ve odaklanmış azimut çözünürlüğü iyileşir. Bu sonuç, gerçek açıklıklı radardaki sezgiyle çelişir.</p>
</div>
<p>Çözünürlük ve kapsama alanı (swath) arasında da bir ödünleşim vardır: çok geniş bant genişliği daha ince menzil çözünürlüğü verir ama örnekleme hızını ve veri hacmini artırır. Gerçek sistemlerde <span class="inline-math">$D/2$</span> ideali, anten yönlendirme kayıpları, TOPS/burst modu (Sentinel-1), kalibrasyon hataları ve hareket ölçüm belirsizlikleri nedeniyle tam yakalanmaz.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Menzil çözünürlüğü ve bakış açısı</h4>
  <ol>
    <li>Bant genişliği <span class="inline-math">$B=100$</span> MHz: eğik menzilde <span class="inline-math">$\delta_r=3\times10^8/(2\times10^8)=1{,}5$</span> m.</li>
    <li>Bakış açısı <span class="inline-math">$\theta_i=30^\circ$</span> ise yer menzili <span class="inline-math">$\delta_{rg}=1{,}5/\sin30^\circ=3{,}0$</span> m olur.</li>
    <li>Bakış açısı çok dikleşirse (<span class="inline-math">$\theta_i\to0$</span>) yer çözünürlüğü sonsuza gider; bu yüzden SAR yandan bakar. Çok yatık açıda ise gölgeleme (layover) artar.</li>
    <li><span class="inline-math">$B=50$</span> MHz olsaydı eğik menzil çözünürlüğü 3,0 m, <span class="inline-math">$30^\circ$</span>’de yer çözünürlüğü 6,0 m olurdu.</li>
  </ol>
</div>

<h3>Chirp, eşleşen filtre ve sıkıştırma</h3>
<p>Kısa bir darbe yüksek menzil çözünürlüğü verir ama enerjisi azdır; uzun darbe çok enerji taşır ama çözünürlüğü kötüdür. Doğrusal frekans modülasyonlu (LFM, chirp) sinyal, süresi <span class="inline-math">$T_p$</span> olan uzun bir darbenin frekansını <span class="inline-math">$K=B/T_p$</span> eğimiyle süpürür:</p>
<div class="fcard">
  <span class="flabel">CHIRP VE EŞLEŞEN FİLTRE</span>
  <div class="fmath">$$s(t)=\operatorname{rect}\!\left(\frac{t}{T_p}\right)\exp\!\left[j2\pi\left(f_0t+\frac{1}{2}Kt^2\right)\right],\qquad K=\frac{B}{T_p}$$</div>
  <div class="fmath">$$y(t)=s(t)*h(t),\qquad h(t)=s^*(-t)\qquad\Rightarrow\qquad |y(t)|\approx \operatorname{sinc}\!\left(\pi B\left(t-\frac{2R}{c}\right)\right)$$</div>
  <p>Eşleşen filtre gürültü altında sinyal-gürültü oranını en büyükleyen doğrusal filtredir. Sıkıştırılmış darbe genişliği <span class="inline-math">$\tau_c\approx1/B$</span> olur; sıkıştırma oranı <span class="inline-math">$T_pB$</span>’dir (zaman–bant genişliği çarpımı). Zamanlama hatası <span class="inline-math">$\Delta t=2\Delta R/c$</span> ile menzile çevrilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Chirp sıkıştırma parametreleri</h4>
  <ol>
    <li><span class="inline-math">$T_p=10\ \mu$</span>s, <span class="inline-math">$B=30$</span> MHz olsun. Frekans eğimi <span class="inline-math">$K=30\times10^6/10^{-5}=3\times10^{12}$</span> Hz/s.</li>
    <li>Sıkıştırma oranı <span class="inline-math">$T_pB=10^{-5}\times3\times10^7=300$</span>; sıkıştırılmış darbe genişliği <span class="inline-math">$\tau_c\approx1/B=33{,}3$</span> ns.</li>
    <li>Menzil çözünürlüğü <span class="inline-math">$\delta_r=c/(2B)=3\times10^8/(6\times10^7)=5{,}0$</span> m. <span class="inline-math">$5$</span> m’lik iki hedefin yankıları 33 ns arayla ayrılır.</li>
    <li>İdeal sinc deseninin ilk yan lobu <span class="inline-math">$-13{,}26$</span> dB’dir; güçlü bir hedefin yan lobu zayıf komşusunu gölgelemesin diye Hamming (–42,8 dB) veya Taylor pencereleri uygulanır (ana lob genişler).</li>
  </ol>
</div>

<h3>Azimut faz tarihçesi ve odaklama</h3>
<p>Uydu <span class="inline-math">$v$</span> hızıyla hareket ederken <span class="inline-math">$x=0$</span>’daki bir hedefe olan eğik menzil yaklaşık <span class="inline-math">$R(x)=\sqrt{R_0^2+x^2}\approx R_0+x^2/(2R_0)$</span> olur. Gidiş-dönüş fazı <span class="inline-math">$\phi(x)=4\pi R(x)/\lambda$</span> bir kuadratik faz modülasyonu, yani doğrusal bir FM chirp’tir. Azimut sıkıştırma da bu kez bir eşleşen filtreyle bu fazı sıfırlar:</p>
<div class="fcard">
  <span class="flabel">AZİMUT FAZ TARİHÇESİ</span>
  <div class="fmath">$$\phi(x)\approx\frac{4\pi}{\lambda}\left(R_0+\frac{x^2}{2R_0}\right)\;\Rightarrow\; f_{\text{Dop}(x)=-\frac{1}{2\pi}\frac{d\phi}{dt}=-\frac{2v^2}{\lambda R_0}t,\qquad K_a=\frac{2v^2}{\lambda R_0}$$</div>
  <p>Doppler merkez frekansı <span class="inline-math">$f_{Dc}=2v\sin\theta/\lambda$</span> sıfır değilse yönlendirme (steering) ile düzeltilir. Menzil hücresi göçü (RCM) <span class="inline-math">$R(x)-R_0\approx x^2/(2R_0)$</span> birkaç menzil hücresini aşabilir; odaklama öncesi RCMC ve ikinci derece menzil–azimut eşlemesi (range–Doppler) yapılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Sentinel-1 benzeri geometri</h4>
  <ol>
    <li>C-bandı <span class="inline-math">$f_0=5{,}405$</span> GHz <span class="inline-math">$\Rightarrow\lambda=c/f_0=0{,}0555$</span> m (5,55 cm). Yörünge hızı <span class="inline-math">$v\approx7{,}5$</span> km/s, eğik menzil <span class="inline-math">$R_0=850$</span> km varsayalım.</li>
    <li>Menzil hızı <span class="inline-math">$v_r=2v^2/(\lambda R_0)$</span> yerine Doppler eğimi: <span class="inline-math">$K_a=2v^2/(\lambda R_0)=2\times(7500)^2/(0{,}0555\times850\,000)\approx2{,}39\times10^3$</span> Hz/s.</li>
    <li>Açıklık süresi <span class="inline-math">$T_a\approx\lambda R_0/(2vD)\cdot 2 = \lambda R_0/(vD)$</span>; <span class="inline-math">$D=12{,}3$</span> m için <span class="inline-math">$T_a\approx0{,}0555\times850\,000/(7500\times12{,}3)\approx0{,}51$</span> s.</li>
    <li>İdeal azimut çözünürlüğü <span class="inline-math">$D/2\approx6{,}15$</span> m; operasyonel IW ürününde TOPS taraması ve ağırlıklandırma nedeniyle tipik olarak ~20 m mertebesindedir. Ders notlarındaki <span class="inline-math">$D/2$</span> ideal sınırıdır.</li>
  </ol>
</div>

<h3>Benek (speckle), çoklu bakış ve filtreler</h3>
<p>Bir çözünürlük hücresi içinde çok sayıda mikro saçıcı bulunur; yankıların genlik ve fazları rastgele toplandığından hücre parlaklığı rastgele değişir. Tam gelişmiş benekte genlik Rayleigh, yoğunluk (güç) üstel dağılıma uyar. <span class="inline-math">$L$</span> bağımsız bakışın ortalaması alınırsa normalize standart sapma azalır:</p>
<div class="fcard">
  <span class="flabel">ÇOKLU BAKIŞ VE ENL</span>
  <div class="fmath">$$\mathbb{E}[I]=\mu,\qquad \operatorname{Var}(I)=\mu^2\ \Rightarrow\ \frac{\sigma_I}{\mu}=1;\qquad L\text{ bakış}:\ \frac{\sigma_I}{\mu}=\frac{1}{\sqrt{L}},\quad \text{ENL}=L$$</div>
  <p>Eşdeğer bakış sayısı (ENL) benek azaltma başarımının ölçüsüdür. Lee filtresi yerel ortalamayı ve varyansı kullanarak kenar koruyan ağırlıklı birleştirme yapar; Gamma ve Frost filtreleri varyasyon katsayısına dayalı uyarlanabilir pencereler kullanır. NL-means benzeri yamalar arası ağırlıklı ortalamalar günümüzde daha iyi sonuç verir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Çoklu bakış ve gürültü azaltma</h4>
  <ol>
    <li>Tek bakışta yoğunluk varyasyon katsayısı <span class="inline-math">$\sigma/\mu=1$</span> (%100).</li>
    <li><span class="inline-math">$L=4$</span> bakış ortalamasında <span class="inline-math">$\sigma/\mu=1/\sqrt4=0{,}5$</span> (%50), ENL = 4.</li>
    <li><span class="inline-math">$L=16$</span> bakışta <span class="inline-math">$\sigma/\mu=0{,}25$</span> (%25), ENL = 16; ancak etkin çözünürlük her yönde yaklaşık <span class="inline-math">$\sqrt{L}$</span> katı kötüleşir.</li>
    <li>Bu yüzden benek filtrelemede uzamsal çözünürlük ile radyometrik doğruluk arasında bir ödünleşim vardır; uygulamaya göre (ör. gemi tespiti mi, tarım ölçümü mü) parametreler seçilir.</li>
  </ol>
</div>

<h3>Girişimsel SAR (InSAR)</h3>
<p>İki farklı konumdan ya da iki farklı zamandan alınan SAR görüntülerinin karmaşık çarpımından faz farkı çıkarılır: <span class="inline-math">$\Delta\phi=\arg(s_1s_2^*)=\frac{4\pi}{\lambda}\Delta r+\phi_{\text{atm}}+\phi_{\text{orb}}+\phi_{\text{scatter}}$</span>. Topografya veya yüzey hareketi eğik menzilde <span class="inline-math">$\Delta r$</span> kadar değişim yaratır. Bir <span class="inline-math">$2\pi$</span>’lik faz döngüsü (bir girişim saçısı) <span class="inline-math">$\lambda/2$</span>’lik menzil değişimine karşılık gelir:</p>
<div class="fcard">
  <span class="flabel">INSAR HASSASİYETİ</span>
  <div class="fmath">$$\Delta r=\frac{\lambda}{4\pi}\Delta\phi,\qquad \Delta\phi=2\pi\;\Rightarrow\;\Delta r_{\text{2π}}=\frac{\lambda}{2}$$</div>
  <p>C-bandı Sentinel-1 (<span class="inline-math">$\lambda=5{,}55$</span> cm) için tam bir saçı <span class="inline-math">$2{,}78$</span> cm görüş doğrultusu yer değiştirmesine karşılık gelir; faz ölçümü bir saçının küçük bir kesri doğruluğunda yapılabildiğinden milimetre–santimetre duyarlılığı elde edilir. Atmosferik gecikme, yörünge hatası ve bitki örtüsü dekorelasyonu başlıca hata kaynaklarıdır; kalıcı saçıcı (PS-InSAR) ve SBAS zaman serisi yöntemleri bunları ayırmaya çalışır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 5 — Ölçülen fazdan yer değiştirme</h4>
  <ol>
    <li>Sentinel-1 C-bandı (<span class="inline-math">$\lambda=5{,}55$</span> cm) girişimogramında bir pikselde sarılmış faz farkı <span class="inline-math">$\Delta\phi=\pi/2$</span> (çeyrek saçı) ölçülmüş olsun.</li>
    <li><span class="inline-math">$\Delta r=(\lambda/4\pi)\times(\pi/2)=\lambda/8=5{,}55/8=0{,}694$</span> cm <span class="inline-math">$\approx6{,}9$</span> mm.</li>
    <li>İşaret yorumu: <span class="inline-math">$\Delta\phi&gt;0$</span> hedefin uydudan uzaklaştığını (menzil arttığını) gösterir; yani yüzey çökmüş olabilir. Yükselme ters işaret verir.</li>
    <li>Pratikte faz <span class="inline-math">$[-\pi,\pi)$</span> aralığında sarılıdır; süreksizlikleri çözmek için uzamsal faz çözme (phase unwrapping) uygulanır ve atmosferik düzeltme için GNSS/ERA5 verileri kullanılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: menzil çözünürlüğünü yer çözünürlüğü sanmak, azimut ideal sınırını operasyonel çözünürlükle karıştırmak.</strong> <span class="inline-math">$c/(2B)$</span> eğik menzil çözünürlüğüdür; yerdeki karşılığı <span class="inline-math">$\sin\theta_i$</span> ile bölünür. Ayrıca <span class="inline-math">$D/2$</span> eşleşen filtreli tek bakış idealdir; çoklu bakış, pencereleme ve TOPS modu bunu büyütür. Benek ise toplamsal Gauss gürültüsü değil, çarpımsal bir istatistiksel olgudur; ona göre tasarlanmamış bir ortalama filtresi kenarları bulanıklaştırır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir SAR işleme zinciri tipik olarak şu adımları içerir: ham veri → odaklama (menzil–Doppler, chirp scaling veya ωK) → radyometrik kalibrasyon (<span class="inline-math">$\sigma^0,\gamma^0,\beta^0$</span>) → çoklu bakış ve benek filtreleme → jeokodlama (DEM ile) → analiz. Sentinel-1 ürünleri SNAP yazılımıyla ücretsiz işlenebilir. Deneylerde farklı benek filtrelerini karşılaştırırken ENL’yi artırırken kenar keskinliğini (kenar koruma indeksi) ölçmeyi ihmal etmeyin.
</div>
`;
