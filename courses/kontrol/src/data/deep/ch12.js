export default String.raw`
<h3>Gimbal: hareket eden bir dünyada sabit bakış</h3>
<p>İki eksenli bir gimbalde her eksen (azimut ve elevasyon) atalet momenti <span class="inline-math">$J$</span>, sürtünmesi <span class="inline-math">$b$</span> ve motor tork sabiti <span class="inline-math">$K_t$</span> olan bir döner eksendir. Gövde (taşıyıcı) <span class="inline-math">$\theta_b(t)$</span> açısal hareketi yaptığında, gimbal açısı <span class="inline-math">$\theta$</span> gövdeye göre ölçülürse atalet çerçevesindeki bakış açısı <span class="inline-math">$\theta_{\mathrm{LOS}}=\theta+\theta_b$</span> olur:</p>
<div class="fcard">
  <span class="flabel">Gimbal eksen dinamiği (gövdeye göre θ)</span>
  <div class="fmath">$$J\ddot\theta+b\dot\theta=K_tu,\qquad \theta_{\mathrm{LOS}}=\theta+\theta_b$$</div>
  <p>Bakış açısını sabit tutmak için <span class="inline-math">$\theta=-\theta_b$</span> gerekir; yani eksen, gövdenin tersi yönde hareket etmelidir. Bunun için gereken motor torku ileri besleme (feedforward) ile doğrudan üretilir:</p>
  <div class="fmath">$$u_{\mathrm{ff}}=-\frac{J\ddot\theta_b+b\dot\theta_b}{K_t},\qquad u=u_{\mathrm{PID}}+u_{\mathrm{ff}}$$</div>
  <p>İdeal modelde <span class="inline-math">$u_{\mathrm{ff}}$</span> bakış hatasını tamamen sıfırlar; PID yalnızca model hatası, kablo torku, sürtünme ve ölçüm gürültüsünden kalan artığı temizler. Gövde üzerindeki jiroskop <span class="inline-math">$\dot\theta_b$</span>’yi ölçer; iç eksen jiroskobu <span class="inline-math">$\dot\theta_{\mathrm{LOS}}=\dot\theta+\dot\theta_b$</span>’yi ölçer. PID geri beslemesi bu hızı sıfıra sürer.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Gimbal bozucu torku ve statik hata</h4>
  <ol>
    <li>Değerler: <span class="inline-math">$J=0{,}012\ \mathrm{kg\,m^2}$</span>, <span class="inline-math">$b=0{,}018\ \mathrm{N\,m\,s/rad}$</span>, <span class="inline-math">$K_t=0{,}5\ \mathrm{N\,m/V}$</span>.</li>
    <li>Gövde hareketinin yüksek harmonik bileşeni: genlik <span class="inline-math">$0{,}4\cdot0{,}030=0{,}012\ \mathrm{rad}$</span>, frekans <span class="inline-math">$1{,}9\ \mathrm{Hz}$</span> → açısal ivme genliği <span class="inline-math">$\ddot\theta_b=0{,}012(2\pi\cdot1{,}9)^2$</span> <span class="inline-math">$=0{,}012\cdot142{,}6=1{,}71\ \mathrm{rad/s^2}$</span>.</li>
    <li>Eylemsizlik torku genliği <span class="inline-math">$J\ddot\theta_b=0{,}012\cdot1{,}71=0{,}0205\ \mathrm{N\,m}$</span>. İleri besleme olmadan P kazancı <span class="inline-math">$K_p=25$</span> iken statik hata yaklaşık <span class="inline-math">$\theta_{\mathrm{err}}\approx\tau/(K_pK_t)$</span> <span class="inline-math">$=0{,}0205/(25\cdot0{,}5)=1{,}64\ \mathrm{mrad}$</span>; dinamik terimlerle birlikte laboratuvarda bileşik RMS <span class="inline-math">$1{,}7\ \mathrm{mrad}$</span> mertebesinde ölçülür.</li>
    <li>İleri besleme kazancı <span class="inline-math">$k_{\mathrm{ff}}=0{,}6$</span> ise bozucunun %40’ı kalır: RMS <span class="inline-math">$\approx0{,}7\ \mathrm{mrad}$</span>; <span class="inline-math">$k_{\mathrm{ff}}=1$</span> ise gövde kaynaklı hata neredeyse tamamen silinir, kalan hata sabit kablo/denge torkundan gelir ve integral (Ki = 150) onu da sıfırlar (<span class="inline-math">$\approx0{,}1\ \mathrm{mrad}$</span>).</li>
  </ol>
</div>
<div class="worked">
  <h4>Çözümlü örnek 2 — Quadrotor hover dengesi ve roll torku</h4>
  <ol>
    <li>Kütle <span class="inline-math">$m=1{,}2\ \mathrm{kg}$</span>, <span class="inline-math">$g=9{,}81\ \mathrm{m/s^2}$</span>. Hover için toplam itki <span class="inline-math">$T=mg=11{,}77\ \mathrm{N}$</span>; dört motor eşit paylaşırsa motor başına <span class="inline-math">$T_i=2{,}94\ \mathrm{N}$</span>.</li>
    <li>İtki katsayısı <span class="inline-math">$b_T=1{,}2\times10^{-5}\ \mathrm{N/(rad/s)^2}$</span> (pervane devrinin karesiyle orantılı) varsayımıyla <span class="inline-math">$\omega=\sqrt{T_i/b_T}=\sqrt{2{,}94/1{,}2\times10^{-5}}=495\ \mathrm{rad/s}$</span> (<span class="inline-math">$\approx4727\ \mathrm{rpm}$</span>).</li>
    <li>Kollar <span class="inline-math">$d=0{,}22\ \mathrm{m}$</span>; <span class="inline-math">$\tau_{\mathrm{roll}}=d(T_{\mathrm{sag}}-T_{\mathrm{sol}})$</span>. <span class="inline-math">$0{,}3\ \mathrm{N\,m}$</span>’lik roll torku için itki farkı <span class="inline-math">$\Delta T=0{,}3/0{,}22=1{,}364\ \mathrm{N}$</span>, yani bir motor <span class="inline-math">$+0{,}682$</span>, diğeri <span class="inline-math">$-0{,}682\ \mathrm{N}$</span>.</li>
    <li>Hover noktasında <span class="inline-math">$dT/d\omega=2b_T\omega=2\cdot1{,}2\times10^{-5}\cdot495$</span> <span class="inline-math">$=0{,}0119\ \mathrm{N/(rad/s)}$</span>; <span class="inline-math">$\Delta\omega=0{,}682/0{,}0119\approx57\ \mathrm{rad/s}$</span> (<span class="inline-math">$\approx\pm550\ \mathrm{rpm}$</span>). Aynı tork için daha düşük devirde daha büyük devir farkı gerekir: bu doğrusal olmayan ilişki motor mikserinde ve kazanç zamanlamada hesaba katılır.</li>
  </ol>
</div>
<div class="worked">
  <h4>Çözümlü örnek 3 — Oransal seyrüsefer ivme komutu</h4>
  <ol>
    <li>Kural <span class="inline-math">$a_n=NV_c\dot\lambda$</span>. Yaklaşma hızı <span class="inline-math">$V_c=300\ \mathrm{m/s}$</span>, görüş hattı dönme hızı <span class="inline-math">$\dot\lambda=0{,}02\ \mathrm{rad/s}$</span>.</li>
    <li><span class="inline-math">$N=3$</span> → <span class="inline-math">$a_n=3\cdot300\cdot0{,}02=18\ \mathrm{m/s^2}$</span> (<span class="inline-math">$\approx1{,}83\,g$</span>); <span class="inline-math">$N=4$</span> → <span class="inline-math">$24\ \mathrm{m/s^2}$</span> (<span class="inline-math">$\approx2{,}45\,g$</span>); <span class="inline-math">$N=5$</span> → <span class="inline-math">$30\ \mathrm{m/s^2}$</span> (<span class="inline-math">$\approx3{,}06\,g$</span>).</li>
    <li>Son yaklaşmada <span class="inline-math">$\dot\lambda$</span> büyür: <span class="inline-math">$\dot\lambda=0{,}06\ \mathrm{rad/s}$</span> olsa <span class="inline-math">$N=4$</span> için <span class="inline-math">$a_n=72\ \mathrm{m/s^2}$</span> (<span class="inline-math">$\approx7{,}3\,g$</span>). Füze <span class="inline-math">$40\ \mathrm{m/s^2}$</span> ile sınırlıysa komut doyar, yörünge çarpışma rotasından sapar. Bu yüzden <span class="inline-math">$N$</span> seçimi ivme sınırı, gecikme ve gürültüyle birlikte yapılır.</li>
    <li>Küçük açı yaklaşımıyla <span class="inline-math">$\dot\lambda$</span>, hedefin bakış hattına dik hız bileşeninin menzile oranıdır. Görüş hattı dönme hızı sıfıra yaklaşırsa hedef, füzenin sabit rotasında kalıyordur (çarpışma rotası).</li>
  </ol>
</div>
<div class="worked">
  <h4>Çözümlü örnek 4 — Otopilot tutuş açısı tutma</h4>
  <ol>
    <li>Kısa periyot yalınlaştırılmış pitch modeli: <span class="inline-math">$\ddot\theta+0{,}9\dot\theta=u+d(t)$</span>. PD otopilot <span class="inline-math">$u=-K_p\theta-K_d\dot\theta$</span>.</li>
    <li>Kapalı çevrim: <span class="inline-math">$\ddot\theta+(0{,}9+K_d)\dot\theta+K_p\theta=d$</span>. <span class="inline-math">$K_p=9$</span>, <span class="inline-math">$K_d=4{,}2$</span> → <span class="inline-math">$s^2+5{,}1s+9$</span>: <span class="inline-math">$\omega_n=3\ \mathrm{rad/s}$</span>, <span class="inline-math">$\zeta=5{,}1/(2\cdot3)=0{,}85$</span> (aşma ≈ %0,6).</li>
    <li>Bozucu rüzgâr darbesi <span class="inline-math">$d=7{,}5$</span> birim, 0,9 s sürerse otopilot kapalıyken açı <span class="inline-math">$\theta(t)=\int\!\!\int d$</span> ile birkaç derece büyür ve geri dönmez (integral yok, hız 0,9 s sonra kalıcı <span class="inline-math">$7{,}5\cdot0{,}9=6{,}75$</span> birim hız kalır). Otopilot açıkken PD bu enerjiyi <span class="inline-math">$\zeta=0{,}85$</span> ile hızla söndürür; kalıcı hız sıfırlanır.</li>
    <li>Sabit bir trim hatası (sürekli rüzgâr) kalıcı açı hatası bırakır; gerçek otopilot buna integral (ya da trim entegratörü) ekler. Hıza göre dinamik değiştiği için <span class="inline-math">$K_p,K_d$</span> hava hızına göre zamanlanır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Gimbalde yalnızca PID ayarıyla gövde sarsıntısını bastırmaya çalışmak; oysa ölçülebilir gövde hızı ileri beslemeyle neredeyse bedavaya iptal edilir. Quadrotorda eksen karıştırmalarını (roll/pitch/yaw mikserini) atlamak veya motor dinamiğini ihmal etmek: pervane itkisi devrin karesiyle değiştiği için yüksek kazançta doğrusal olmayan davranış ve salınım görülür. Güdümde <span class="inline-math">$N$</span>’yi çok büyük seçmek ilk anda düz yörünge verir gibi görünse de son yaklaşmada ivme doyumuna takılır. Otopilotta ise kazançları tek bir hız için ayarlayıp kazanç zamanlamayı unutmak, düşük hızda salınım ya da yüksek hızda uyuşukluğa yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Uçuş kontrol yazılımı sertifikasyonu (hava aracı için DO-178C yazılım, DO-160 çevresel testler, askerî sistemlerde MIL-STD-810) bu döngülerin deterministik, test edilebilir ve hata toleranslı olmasını ister. Sahada karşılaşılan sorunların çoğu kontrol teorisi değil, sensör kalibrasyonu, titreşim kaynaklı ölçüm hatası, kablo gecikmesi ve mod geçişleridir. Bu yüzden her gerçek sistemde (i) matematiksel model, (ii) donanım döngüsü testi (HIL), (iii) kontrollü uçuş testleri ve (iv) uçuş verisiyle yeniden ayar aşamaları vardır. Sıfırdan kontrole öğrendiğiniz araçlar (kök yer eğrisi, Bode, PID, durum uzayı, gözlemci, Kalman) tam da bu zincirin her halkasında karşınıza çıkar.
</div>
`;
