export default String.raw`
<h3>Enerji tespiti: eşik ve hata türleri</h3>
<p>Bir spektrum kutusunda sinyal olup olmadığına karar vermenin en basit yolu enerji dedektörüdür. $N$ karma örnek üzerinden test istatistiği</p>
<div class="callout">
  $T = \dfrac{1}{N}\sum_{n=1}^{N} |x[n]|^2 \;\gtrless\; \lambda$
</div>
<p>ile hesaplanır. Saf karma AWGN’de $T$ üstel dağılır; ortalaması $\mu=\sigma^2$’dir. Eşik $\lambda$ için yanlış alarm olasılığı $P_{fa}=e^{-\lambda/\mu}$’dür. Sinyal varken $T$ merkez olmayan ki-kare dağılımı gösterir; ortalama $\mu(1+\text{SNR})$ olur. Eşik yükseldikçe $P_{fa}$ azalır, kaçırma olasılığı $P_{md}$ artar. Bu ROC ödünleşimi tespitin temelidir.</p>
<p>Gürültü seviyesi bilinmiyorsa eşik sabit seçilemez. <strong>CFAR</strong> (Constant False Alarm Rate) yöntemleri test hücresinin çevresindeki referans hücrelerden gürültüyü kestirir ve eşiği $\lambda = \alpha \hat\mu$ olarak uyarlar. Ortam gürültüsü değişse bile yanlış alarm oranı yaklaşık sabit kalır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: eşik, Pfa ve sahte alarm sayısı</h4>
  <ol>
    <li>Gürültü tabanı $\mu$ ortalama güce karşılık −80 dB olsun. Eşik $\lambda = -70$ dB seçilirse $\lambda/\mu = 10$ dB = 10 lineer.</li>
    <li>$P_{fa}=e^{-10}=4{,}54\times10^{-5}$ (kutu başına).</li>
    <li>Saniyede 10 kez 256 kutuluk FFT alınıyorsa saniyede $2560$ kutu test edilir; beklenen sahte alarm hızı $2560 \times 4{,}54\times10^{-5} \approx 0{,}116$/sn, yani ~7 sahte alarm/dakika.</li>
    <li>Eşik −65 dB’ye (15 dB üstü) çıkarılırsa $P_{fa}=e^{-31{,}6}=1{,}9\times10^{-14}$; sahte alarm pratikte sıfırlanır. Ancak zayıf sinyaller de kaçar.</li>
  </ol>
</div>

<h3>Spektrum izleme ve tarama</h3>
<p>Bir SDR aynı anda yalnızca örnekleme hızı kadar bir pencereyi görebilir. Geniş bandı izlemek pencereyi adım adım kaydırmaktır. Her adımda <strong>dwell</strong> süresi kadar beklenir; toplam tarama süresi $T_{\text{tara}} = N_{\text{adım}} \times \tau_{\text{dwell}}$. Daha uzun dwell daha fazla ortalama ve daha düşük tespit eşiği demektir, ama kısa süreli olayları kaçırma riski artar. Waterfall ve kanal doluluk istatistikleri, hangi kanalların ne sıklıkla kullanıldığını gösterir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: tarama süresi bütçesi</h4>
  <ol>
    <li>88–108 MHz bandı 2,4 MS/s’lik pencerelerle taranacak: 20 MHz / 2,4 MHz = 8,33 → en az 9 adım (kenar payıyla 10 adım).</li>
    <li>Her adımda 50 ms kalan (dwell) seçilirse bir tur $10 \times 50 = 500$ ms sürer (saniyede 2 tur).</li>
    <li>Dwell 20 ms’ye düşürülürse tur 200 ms olur; kısa paketleri yakalama şansı artar ama her adımda daha az FFT ortalaması alınır.</li>
    <li>Kanal doluluğu %10’un altındaysa kısa dwell, %50’nin üzerindeyse uzun dwell daha uygun olabilir.</li>
  </ol>
</div>

<h3>Yön bulma: RSSI ve anten deseni</h3>
<p>Yönlü bir antenin güç deseni $G(\theta)$ olsun. Anten $\theta_a$ açısına döndürüldüğünde kaynaktan ($\theta_s$) alınan güç $P_r(\theta_a) \propto G(\theta_s-\theta_a)$ olur. Ana hüzmenin tepe noktası en güçlü sinyali verir; arka sıfır noktası ise kaynağı susturur. Basit bir yöntem en yüksek RSSI’yi bulana kadar anteni döndürmektir. İki farklı konumdan alınan yön çizgilerinin kesişimi kaynağın yerini verir. Yansımalar sinyalin birden çok yoldan gelmesine ve yön hatasına neden olabilir; bu yüzden ölçümler birkaç konumda tekrarlanır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: iki istasyonlu yön kestirimi</h4>
  <ol>
    <li>A istasyonu (0,0), B istasyonu (8 km, 0) noktasında olsun. A’dan ölçülen yön 30°, B’den ölçülen yön 315° (yani kuzeybatı) olsun.</li>
    <li>A’nın yön çizgisi: $y = x\tan30^\circ = 0{,}577x$. B’nin yön çizgisi: $y = -(x-8)\tan45^\circ = 8-x$.</li>
    <li>Kesişim: $0{,}577x = 8 - x \Rightarrow 1{,}577x = 8 \Rightarrow x = 5{,}07$ km, $y = 2{,}93$ km.</li>
    <li>Gerçek verici bu kesişim çevresinde bir hata elipsi içindedir; yön ölçüm hatası ±2° ise 8 km tabanda konum hatası birkaç yüz metreye çıkar. Üçüncü istasyon bu belirsizliği azaltır.</li>
  </ol>
</div>

<h3>TDOA ve interferometri</h3>
<p><strong>TDOA</strong> (Time Difference of Arrival) bir sinyalin iki alıcıya varış zamanı farkını ölçer: $\Delta t_{AB}=t_A-t_B$. Yol farkı $\Delta d = c\,\Delta t$’dir. Vericinin olası konumları, odakları A ve B olan ve uzaklık farkı $\Delta d$ olan bir hiperbol üzerindedir. Üç alıcıdan elde edilen üç hiperbolün kesişimi konumu belirler. Işık hızında 1 ns ≈ 30 cm yol demektir; bu yüzden alıcı saatleri ortak bir referansla (GPS disiplinli osilatör) senkronlanmalı ve zaman damgaları nanosaniye mertebesinde doğru olmalıdır. Geniş aralıklı alıcılar (şehir ölçeği) düşük frekanslı sinyallerde bile iyi konum doğruluğu sağlar.</p>
<p><strong>İnterferometri</strong> ise birbirine yakın $d$ aralıklı iki anten arasındaki faz farkını ölçer: $\Delta\varphi = 2\pi (d/\lambda)\sin\theta$ (mod 2π). $d \le \lambda/2$ ise $\sin\theta$ tek anlamlıdır; $d &gt; \lambda/2$ olduğunda farklı açılar aynı sarılmış fazı verebilir (2π belirsizliği). Çok elemanlı diziler ve eşsizlik için farklı aralıklar (sparse array) kullanılır. İnterferometri yüksek açısal çözünürlük verir, ancak geniş aralıklı TDOA kadar kolay ölçeklenemez.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> TDOA’da zaman farkını örnekleme saatiyle ölçmeyi unutmak ya da alıcılar arasındaki örnekleme hızı farklarını (saat kayması) hesaba katmamak. 1 ppm’lik saat farkı 1 saniyede 1 µs = 300 m’lik yanlışlık demektir. Ayrıca “yön bulma” için RSSI’yi tek ölçümle mutlak yön sanmak: yansımalar ve anten deseni nedeniyle tek ölçüm güvenilmezdir; birden çok konum ve ortalama gerekir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Loopback testini alışkanlık hâline getirin: TX ile RX arasına en az 30 dB zayıflatıcı koyun, anteni sökün ve hem zaman alanında hem spektrumda beklediğiniz sinyali görün. Görüntü bastırma oranı (IRR), EVM, frekans hassasiyeti ve spektral maske ölçümlerini kaydedin. Aynı ölçümü yazılım güncellemesinden sonra tekrarlamak regresyonları erken yakalar.
</div>
`;
