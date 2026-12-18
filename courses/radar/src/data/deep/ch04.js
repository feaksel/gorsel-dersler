export default String.raw`
<h3>Doppler: hareketin frekansa yazdığı imza</h3>
<p>Radar hedefe <span class="inline-math">$f_0$</span> frekansında sinyal gönderir, hedeften <span class="inline-math">$v_r$</span> radyal hızıyla yansıyan sinyalin frekansı değişir. Gidiş ve dönüş aynı Doppler kaymasını iki kez yaşattığı için:</p>
<div class="fcard">
  <span class="flabel">DOPPLER KAYMASI</span>
  <div class="fmath">$$f_D=\frac{2v_r}{\lambda},\qquad v_r=\frac{\lambda f_D}{2},\qquad v_{\text{unamb}}=\pm\frac{\lambda\,\mathrm{PRF}}{4}$$</div>
  <p>Yaklaşan hedef pozitif, uzaklaşan negatif kayma verir. X-bandı (9,5 GHz, λ=3,16 cm) için 30 m/s → 1,9 kHz; 300 m/s → 19 kHz. PRF 10 kHz ise belirsizsiz hız aralığı yalnızca ±79 m/s’dir; daha hızlı hedefler Doppler katlanmasına uğrar.</p>
</div>
<p>Bir nokta hedefin fazı zamanla <span class="inline-math">$\phi(t)=2\pi f_Dt$</span> döner. Radar aynı hedefe <span class="inline-math">$N$</span> darbe gönderip her darbedeki fazı ölçerse, dizi üzerinde <span class="inline-math">$f_D$</span> frekanslı bir sinüzoid elde eder. Bu dizinin Fourier dönüşümü Doppler spektrumunu verir; frekans çözünürlüğü gözlem süresinin (CPI) tersidir: <span class="inline-math">$\Delta f_D=1/T_{\text{CPI}}$</span>. Aynı menzil hücresindeki <span class="inline-math">$M$</span> darbeyi birlikte işlemek hem Doppler çözünürlüğü hem de SNR kazancı sağlar.</p>

<h3>Clutter: radarın kendi manzarası</h3>
<p>Hedef dışındaki her saçıcı clutter’dır. Clutter gücü, çözünürlük hücresinin radar kesitiyle ölçülür: <span class="inline-math">$\sigma_c=\sigma^0 A_c$</span>; burada <span class="inline-math">$\sigma^0$</span> birim alan saçılma katsayısıdır. Yüzey clutter’ı için hücre alanı yaklaşık <span class="inline-math">$A_c\approx R\,\theta_B\,\frac{c\tau}{2}\sec\psi$</span>’dir (<span class="inline-math">$\psi$</span> yerel geliş açısı, <span class="inline-math">$\theta_B$</span> hüzme genişliği). Buradan iki pratik sonuç çıkar:</p>
<ul>
  <li><strong>Dar hüzme</strong> ve <strong>yüksek menzil çözünürlüğü</strong> clutter hücresini küçültür; aynı RKA’ya sahip hedef clutter içinde daha kolay parlar.</li>
  <li><strong>Deniz clutter’ı</strong> rüzgâr ve dalga yüksekliğiyle artar; dalga tepelerinden gelen “sea spike”lar kısa süreli çok parlak yankılar üretir. Yatay polarizasyon ve yüksek frekans (X-bandı) genellikle daha yüksek deniz clutter’ı verir; düşük geliş açılarında davranış daha karmaşıktır.</li>
  <li><strong>Yağmur clutter’ı</strong> hacimseldir: hüzme hacmi ve darbe uzunluğuyla büyür; dairesel polarizasyon ve daha düşük frekans (S-bandı) yağmuru azaltır.</li>
</ul>
<p>Clutter’ın en önemli özelliği Doppler spektrumunun genellikle sıfır hız çevresinde yoğunlaşmasıdır. Rüzgârla savrulan ağaçlar, dalgalar ve deniz yüzeyi birkaç m/s’lik hızlara kadar genişleyebilir; ama bir uçak, füze ya da hızlı tekne çok daha yüksek radyal hızlara sahiptir.</p>

<h3>MTI: gecikmeli çıkarma</h3>
<p>İki ardışık darbe arasındaki farkı alan tek gecikmeli MTI süzgeci, transfer fonksiyonu <span class="inline-math">$H(f)=1-e^{-j2\pi fT_r}$</span> olan bir yüksek-geçiren süzgeçtir. Güç yanıtı:</p>
<div class="fcard">
  <span class="flabel">TEK GECİKMELİ MTI & KÖR HIZLAR</span>
  <div class="fmath">$$|H(f_D)|^2=4\sin^2(\pi f_D T_r),\qquad v_{\text{blind},n}=\frac{n\lambda\,\mathrm{PRF}}{2}=\frac{n\lambda}{2T_r}$$</div>
  <p><span class="inline-math">$f_D=n/T_r$</span> olduğunda çıkış sıfırdır: hedefin faz kayması her darbede tam bir tur atmıştır ve sabit clutter’dan ayırt edilemez. X-bandı, PRF 1 kHz için ilk kör hız <span class="inline-math">$\lambda\,\mathrm{PRF}/2=15\ \text{m/s}$</span>, ikincisi 30 m/s’dir. İki veya üç gecikmeli (çift/triple canceller) süzgeçler aynı <span class="inline-math">$f_D=n/T_r$</span> noktalarındaki sıfırları derinleştirir ve çentikleri genişletir; kör hızları kaydıran ya da görünür hız aralığını genişleten yöntem <strong>PRF staggering</strong> (farklı PRF’lerle ölçüm) veya çoklu PRF çözümlemesidir.</p>
</div>

<h3>MTD ve CFAR: menzil–Doppler haritasından karar çıkarmak</h3>
<p>MTD, her menzil hücresindeki <span class="inline-math">$M$</span> darbelik yavaş-zaman dizisine hızlı Fourier dönüşümü uygulayıp bir Doppler filtresi bankası oluşturur. Sonuç, bir ekseni menzil, diğeri Doppler (hız) olan iki boyutlu bir güç haritasıdır. Hedef, kendi hız kanalında parlak bir hücre üretir; sabit clutter sıfırıncı kanalda toplanır. Güçlü bir clutter kanalı, yan loblar yoluyla komşu Doppler kanallarına sızabilir; düşük yan loblu pencereleme ve hüzme ağırlıklandırması burada önemlidir.</p>
<p>Son adım <strong>tespit</strong>tir. Bir hücrenin gürültü mü hedef mi olduğuna sabit bir eşikle karar vermek kırılgandır; gürültü ve clutter seviyesi değiştikçe yanlış alarmlar patlar. CA-CFAR, test hücresinin iki yanındaki koruma hücrelerinin ötesinde <span class="inline-math">$N$</span> referans hücrenin ortalamasını gürültü kestirimi olarak kullanır. Üstel gürültü varsayımıyla eşik çarpanı:</p>
<div class="fcard">
  <span class="flabel">CA-CFAR EŞİK ÇARPANI</span>
  <div class="fmath">$$\alpha=N\left(P_{fa}^{-1/N}-1\right),\qquad T=\alpha\,\hat{\mu},\qquad \hat{\mu}=\frac{1}{N}\sum_{i=1}^{N}x_i$$</div>
  <p>Örnek: <span class="inline-math">$N=16$</span>, <span class="inline-math">$P_{fa}=10^{-6}$</span> → <span class="inline-math">$\alpha=16(10^{6/16}-1)\approx21{,}9$</span> (13,4 dB). <span class="inline-math">$N$</span> büyüdükçe kestirim varyansı azalır ama clutter kenarı gibi homojen olmayan ortamlarda geçiş bölgesi genişler. Bu yüzden OS-CFAR (sıralı istatistik), GO-CFAR (clutter kenarında yanlış alarmı kontrol eder) ve SO-CFAR gibi türevler kullanılır.</p>
</div>
<p><strong>Tespit olasılığı <span class="inline-math">$P_d$</span> ve yanlış alarm <span class="inline-math">$P_{fa}$</span></strong> birbirine bağlıdır: eşiği düşürmek <span class="inline-math">$P_d$</span>’yi artırırken <span class="inline-math">$P_{fa}$</span>’yı da artırır. Hedefin RKA dalgalanması (Swerling 1–4) tespit için gereken ortalama SNR’yi değiştirir; hızlı dalgalanan (pulse-to-pulse) hedeflerde tek darbe yakalama şansı düşer, darbeler arası entegrasyon gerekir. Koherent entegrasyon <span class="inline-math">$N$</span> darbe için SNR’yi <span class="inline-math">$N$</span> kat (10log N dB) artırır; koherent olmayan (zarf) entegrasyon ise daha az kazanç verir ama faz tutarlılığı gerektirmez.</p>

<div class="worked">
  <h4>Çözümlü örnek: Doppler ve hız çözünürlüğü</h4>
  <ol>
    <li>X-bandı <span class="inline-math">$f_0=9{,}5\ \text{GHz}$</span>, <span class="inline-math">$\lambda=0{,}0316\ \text{m}$</span>. 120 m/s radyal hız: <span class="inline-math">$f_D=2(120)/0{,}0316\approx7600\ \text{Hz}$</span>.</li>
    <li>PRF 20 kHz ise belirsizsiz hız sınırı <span class="inline-math">$\pm\lambda\,\mathrm{PRF}/4=\pm158\ \text{m/s}$</span>; 120 m/s güvenle okunur.</li>
    <li>CPI 10 ms (200 darbe) → <span class="inline-math">$\Delta f_D=100\ \text{Hz}$</span> → <span class="inline-math">$\Delta v=\lambda\Delta f_D/2\approx1{,}6\ \text{m/s}$</span>.</li>
    <li>10 ms’lik CPI boyunca 120 m/s hedef 1,2 m ilerler; radarın menzil hücresi 15 m ise hedef hücreyi terk etmez (range walk yönetilebilir).</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> Doppler <em>radyal</em> hızı verir; hedefin teğetsel hızı görünmez, bu yüzden hedef tam karşınızdan geçerken Doppler sıfırdır. "MTI bütün sabit eşyaları yok eder" yanlış: rüzgârla salınan ağaç, dalga ve yağmur gibi <em>yavaş hareketli</em> clutter kalıntıları geçer. "CFAR her ortamda mükemmeldir" de yanlış: clutter kenarı, çoklu hedef ve düşük SNR’de CFAR kaybı ve maskeleme (CFAR masking) görülür.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Deniz radarında alçak hedefi görmek için yüksek PRF, dar hüzme, darbe sıkıştırma ve MTD birlikte kullanılır; fakat yüksek PRF menzil belirsizliği doğurur. Modern sistemler birden çok PRF ve dalga biçimini zaman paylaşımlı çalıştırıp iz çözümünü çözer. CFAR pencere uzunluğunu seçerken hedefin kaç hücre kapladığına (fiziksel uzunluk / menzil çözünürlüğü) bakın; hedef kendi CFAR penceresine sızarsa kendini bastırır.
</div>
`;
