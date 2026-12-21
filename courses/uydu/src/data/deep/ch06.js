export default String.raw`
<h3>Uydu kanalının dili: DVB-S2 ve MODCOD</h3>
<p>Uydu bağlantılarında iki hedef aynı anda istenir: yüksek veri hızı ve düşük hata oranı. Kanal ise uzak mesafe, düşük SNR ve yağmurla değişen zayıflama yüzünden zorludur. DVB-S2 (ETSI EN 302 307-1) bu dengeyi <strong>modülasyon + ileri hata düzeltme (FEC)</strong> birleşimleri olan MODCOD kademeleriyle kurar. DVB-S2X (ETSI EN 302 307-2) daha ince kod oranları, 64/128/256APSK ve dar roll-off seçenekleri ekler.</p>

<div class="fcard">
  <span class="flabel">FEC ÇERÇEVESİ</span>
  <div class="fmath">$$R_b = R_s \cdot \log_2 M \cdot R_c$$</div>
  <p><span class="inline-math">$M$</span> takımyıldız nokta sayısı (BPSK 2, QPSK 4, 8PSK 8, 16APSK 16, 32APSK 32), <span class="inline-math">$R_c = k/n$</span> kod oranıdır. Bant genişliği <span class="inline-math">$B = R_s(1+\alpha)$</span>; DVB-S2’de <span class="inline-math">$\alpha \in \{0{,}35;\ 0{,}25;\ 0{,}20\}$</span>. Spektral verim <span class="inline-math">$\eta = \log_2 M \cdot R_c/(1+\alpha)$</span> bit/s/Hz’dir.</p>
</div>

<div class="fcard">
  <span class="flabel">LDPC + BCH KOD ZİNCİRİ</span>
  <div class="fmath">$$E_b/N_0 = E_s/N_0 - 10\log_{10}(\log_2 M \cdot R_c)$$</div>
  <p>DVB-S2 fiziksel katman çerçevesi (PLFRAME) normal ve kısa bloklarda LDPC iç kodu ve BCH dış kodunu içerir. LDPC çoğu hatayı düzeltir; BCH kalan hata tabanını (error floor) bastırır. Pilot semboller ve PLHEADER senkronizasyonu sağlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — MODCOD veri hızı ve bant genişliği</h4>
  <ol>
    <li>QPSK 3/4, <span class="inline-math">$R_s = 20\ \text{Msym/s}$</span>, <span class="inline-math">$\alpha = 0{,}25$</span>.</li>
    <li>Veri hızı: <span class="inline-math">$R_b = 20\times10^6\times\log_2 4\times0{,}75 = 20\times2\times0{,}75 = 30\ \text{Mbit/s}$</span>.</li>
    <li>Bant genişliği: <span class="inline-math">$B = 20\times1{,}25 = 25\ \text{MHz}$</span>.</li>
    <li>Spektral verim: <span class="inline-math">$\eta = 30/25 = 1{,}20\ \text{bit/s/Hz}$</span>.</li>
    <li>Aynı sembol hızında 16APSK 3/4 seçilirse <span class="inline-math">$R_b = 20\times4\times0{,}75 = 60\ \text{Mbit/s}$</span>, yani iki kat hız; ancak gerekli <span class="inline-math">$E_s/N_0$</span> ≈ 10,2 dB’ye çıkar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Es/N₀ ile Eb/N₀ dönüşümü</h4>
  <ol>
    <li>QPSK 1/2 için DVB-S2 eşiği <span class="inline-math">$(E_s/N_0)_{\min} \approx 1{,}0\ \text{dB}$</span>.</li>
    <li>Sembol başına bit: <span class="inline-math">$\log_2 4\times R_c = 2\times0{,}5 = 1$</span> bit/sembol.</li>
    <li><span class="inline-math">$10\log_{10}(1) = 0\ \text{dB}$</span>, dolayısıyla <span class="inline-math">$(E_b/N_0)_{\min} = 1{,}0\ \text{dB}$</span>.</li>
    <li>16APSK 3/4 için <span class="inline-math">$(E_s/N_0)_{\min} \approx 10{,}2\ \text{dB}$</span>, sembol başına <span class="inline-math">$4\times0{,}75 = 3$</span> bilgi biti → <span class="inline-math">$10\log_{10}3 = 4{,}77\ \text{dB}$</span>; <span class="inline-math">$(E_b/N_0)_{\min} \approx 10{,}2 - 4{,}77 = 5{,}43\ \text{dB}$</span>.</li>
    <li>Yorum: 16APSK aynı Eb/N₀’da daha yüksek spektral verim sağlar; bedeli daha yüksek Es/N₀ ve daha dar gürültü marjıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Yayılı spektrumda işleme kazancı</h4>
  <ol>
    <li>GPS C/A kodu çip hızı <span class="inline-math">$R_{\text{chip}} = 1{,}023\ \text{Mchip/s}$</span>, veri hızı <span class="inline-math">$R_b = 50\ \text{bit/s}$</span>.</li>
    <li>Yayma oranı: <span class="inline-math">$1{,}023\times10^6/50 = 20\,460$</span>.</li>
    <li>İşleme kazancı: <span class="inline-math">$G_p = 10\log_{10}(20\,460) \approx 43{,}1\ \text{dB}$</span>.</li>
    <li>Bu kazanç sayesinde C/A sinyali, aynı banttaki termal gürültünün çok altında bir güç yoğunluğuyla (−160 dBm civarı) yine de korelasyonla çıkarılabilir.</li>
    <li>DSSS’te yayma sonrası bant genişliği yaklaşık çip hızı kadardır; dar bantlı girişim ise korelasyon sonrası yalnızca <span class="inline-math">$1/G_p$</span> oranında kalır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> MODCOD eşiklerini <span class="inline-math">$C/N$</span> ile <span class="inline-math">$E_s/N_0$</span>’yı karıştırarak kullanmak. Eşikler sembol enerjisinin gürültü yoğunluğuna oranıdır (Es/N₀) ve AWGN kanalı içindir; gerçek uyduda faz gürültüsü, doğrusal olmayan yükselteç (TWTA) ve girişim için ek “implementation margin” (0,5–2 dB) eklenir. Ayrıca LDPC kodunu “hata yok eden sihir” sanıp marjsız çalışmak: LDPC yalnızca eşiğin üzerindeki SNR’da çalışır, altında hata oranı dik bir uçurumla yükselir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> DVB-S2 alıcıları 1–2 dB SNR’de kilitlenebilmek için taşıyıcı ve saat geri kazanımına pilot sembollerle yardım eder. Ölçümlerde “lock threshold” ile “QEF threshold” (quasi-error-free, BER ≈ 10⁻⁷) farklıdır; bağlantı testinde lock görülmesi veri hatasız demek değildir. Ayrıca yüksek kademeli 32APSK sinyallerinin tepe/ortalama güç oranı (PAPR) yüksek olduğundan uydu yükselteci doğrusal olmayan bölgeye sürülmemeli, çalışma noktası output back-off ile ayarlanmalıdır.
</div>

<h3>Adaptif kodlama ve geri dönüş kanalı</h3>
<p>Yağmur zayıflaması onlarca dB’ye ulaşabilir. ACM, alıcıdan gelen kanal kalitesi raporuna göre MODCOD’u dinamik değiştirir; DVB-RCS2 gibi standartlar dönüş kanalını da tanımlar. 5G NTN (3GPP Release 17+) ise uydu erişimini yer ağının bir parçası haline getirir; uzun gecikme ve Doppler kayması için özel zamanlama avansı ve frekans ön-düzeltmesi mekanizmaları içerir.</p>

<p><strong>Kaynaklar:</strong> ETSI EN 302 307-1 V1.4.1 (DVB-S2), ETSI EN 302 307-2 (DVB-S2X); ETSI TS 102 744 (DVB-RCS2); 3GPP TS 38.300 / TR 38.821 (5G NTN); Gallager (1962) LDPC; IS-GPS-200 (C/A kod parametreleri).</p>
`;
