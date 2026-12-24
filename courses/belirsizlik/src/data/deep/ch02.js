export default String.raw`
<h3>Radyal menzil fiziği ve zamanlama belirsizliği</h3>
<p>Darbeli veya frekans modülasyonlu bir radar, hedefe olan radyal mesafeyi elektromanyetik dalganın gidiş-dönüş süresi <span class="inline-math">$t_r$</span> üzerinden hesaplar: <span class="inline-math">$R = \frac{c\,t_r}{2}$</span>. Burada <span class="inline-math">$c = 2{,}99792458\times 10^8\ \text{m/s}$</span> ışık hızıdır. Zaman ölçümündeki herhangi bir <span class="inline-math">$\sigma_t$</span> hatası doğrudan 1 boyutlu görüş hattı (LOS) menzil hatasına çevrilir:</p>

<div class="fcard">
  <span class="flabel">ZAMANLAMA → MENZİL BELİRSİZLİĞİ</span>
  <div class="fmath">$$\sigma_R = \frac{c}{2}\,\sigma_t \approx 0{,}15\ \text{m/ns} \cdot \sigma_{t,\text{ns}}$$</div>
  <p>Örneğin <span class="inline-math">$\sigma_t = 10\ \text{ns}$</span> zamanlama gürültüsü <span class="inline-math">$\sigma_R = 1{,}5\ \text{m}$</span> menzil hatası üretir. Bu hata yalnızca radyal eksen boyuncadır (1B).</p>
</div>

<h3>Bant genişliği, çözünürlük ve SNR ile Cramér–Rao sınırı</h3>
<p>Bir radarın iki yakın hedefi ayırabileceği temel menzil çözünürlüğü <span class="inline-math">$\Delta R = \frac{c}{2B}$</span>’dir (<span class="inline-math">$B$</span> darbe bant genişliği; darbe sıkıştırmalı LFM/chirp sinyallerinde de aynı bant genişliği geçerlidir). Ancak tek ve izole bir hedefin menzil kestirim doğruluğu (<span class="inline-math">$\sigma_R$</span>), çözünürlükten çok daha iyi olabilir:</p>

<div class="fcard">
  <span class="flabel">MENZİL DOĞRULUĞU (SKOLNIK / CRAMÉR–RAO YAKLAŞIMI)</span>
  <div class="fmath">$$\Delta R = \frac{c}{2B}, \qquad \sigma_R \approx \frac{\Delta R}{\sqrt{2\,\mathrm{SNR}}} = \frac{c}{2B\sqrt{2\,\mathrm{SNR}}}$$</div>
  <p>Burada <span class="inline-math">$\mathrm{SNR} = 10^{\mathrm{SNR}_{\text{dB}}/10}$</span> doğrusal sinyal-gürültü oranıdır. Gerçek sistemlerde buna ek olarak sabit bir enstrümantasyon/kalibrasyon tabanı <span class="inline-math">$\sigma_{R0}$</span> RSS ile eklenir: <span class="inline-math">$\sigma_{R,\text{top}} = \sqrt{\sigma_R^2 + \sigma_{R0}^2}$</span>.</p>
</div>

<h3>Menzil kapısı (Range Gate) tasarımı ve kaçırma–yanlış alarm ödünleşimi</h3>
<p>İz takip radarı veya arayıcı başlık, tahmin edilen menzil <span class="inline-math">$\hat{R}$</span> çevresinde <span class="inline-math">$[\hat{R}-G,\, \hat{R}+G]$</span> aralığında bir menzil kapısı açar. Yarı genişlik <span class="inline-math">$G = k\,\sigma_R$</span> seçildiğinde:</p>
<ul>
  <li><strong>Hedefi kapı içinde yakalama olasılığı:</strong> <span class="inline-math">$P_{\text{in}}(k) = \mathrm{erf}(k/\sqrt{2})$</span>.</li>
  <li><strong>Hedefi kaçırma olasılığı (miss):</strong> <span class="inline-math">$P_{\text{miss}}(k) = 1 - P_{\text{in}}(k)$</span>.</li>
  <li><strong>Kapı içi çözünürlük hücresi sayısı:</strong> <span class="inline-math">$M = \lceil 2G / \Delta R \rceil$</span>. Her bağımsız hücrede yanlış alarm olasılığı <span class="inline-math">$p_{\text{fa}}$</span> ise kapı genelinde en az bir yanlış alarm olasılığı:</li>
</ul>
<div class="fcard">
  <span class="flabel">KAPI GENELİ YANLIŞ ALARM OLASILIĞI</span>
  <div class="fmath">$$P_{\text{FA,kapı}} = 1 - (1 - p_{\text{fa}})^M \approx M\cdot p_{\text{fa}} \qquad (M p_{\text{fa}} \ll 1)$$</div>
  <p>Kapı genişliği <span class="inline-math">$G$</span> arttıkça <span class="inline-math">$P_{\text{miss}}$</span> üstel biçimde azalır; ancak hücre sayısı <span class="inline-math">$M$</span> (dolayısıyla yanlış alarm riski ve kargaşa/başka hedef kapma ihtimali) doğrusal olarak büyür.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 10 MHz radarın çözünürlüğü ve 20 dB SNR’da menzil 1σ’sı</h4>
  <ol>
    <li>Bant genişliği <span class="inline-math">$B = 10\ \text{MHz}$</span> → menzil çözünürlüğü: <span class="inline-math">$\Delta R = 3\times 10^8 / (2 \times 10^7) = 15{,}0\ \text{m}$</span>.</li>
    <li><span class="inline-math">$\mathrm{SNR} = 20\ \text{dB} \Rightarrow \mathrm{SNR}_{\text{lin}} = 100$</span>.</li>
    <li>Termal menzil doğruluğu: <span class="inline-math">$\sigma_R = 15{,}0 / \sqrt{2 \times 100} = 15{,}0 / 14{,}142 \approx 1{,}06\ \text{m}$</span>.</li>
    <li>Sabit donanım tabanı <span class="inline-math">$\sigma_{R0} = 0{,}8\ \text{m}$</span> eklenirse: <span class="inline-math">$\sigma_{R,\text{top}} = \sqrt{1{,}06^2 + 0{,}8^2} \approx 1{,}33\ \text{m}$</span> (<span class="inline-math">$3\sigma \approx 4{,}0\ \text{m}$</span>).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: ±1σ, ±2σ ve ±3σ menzil kapılarının kıyaslanması</h4>
  <ol>
    <li>Tahmin edilen hedef menzili <span class="inline-math">$\hat{R} = 25\,000\ \text{m}$</span>, toplam menzil belirsizliği <span class="inline-math">$\sigma_R = 40\ \text{m}$</span>, hücre boyutu <span class="inline-math">$\Delta R = 10\ \text{m}$</span>.</li>
    <li><strong>±1σ kapısı:</strong> <span class="inline-math">$G = 40\ \text{m}$</span> (toplam 80 m, <span class="inline-math">$M=8$</span> hücre) → <span class="inline-math">$P_{\text{miss}} = 31{,}73\%$</span> (kabul edilemez!).</li>
    <li><strong>±2σ kapısı:</strong> <span class="inline-math">$G = 80\ \text{m}$</span> (<span class="inline-math">$M=16$</span> hücre) → <span class="inline-math">$P_{\text{miss}} = 4{,}55\%$</span>.</li>
    <li><strong>±3σ kapısı:</strong> <span class="inline-math">$G = 120\ \text{m}$</span> (<span class="inline-math">$M=24$</span> hücre) → <span class="inline-math">$P_{\text{miss}} = 0{,}27\%$</span>; hücre başı <span class="inline-math">$p_{\text{fa}} = 10^{-5}$</span> ise kapı yanlış alarmı yalnızca <span class="inline-math">$2{,}4\times 10^{-4}$</span>’tür.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: SNR 12 dB düşerse menzil hatası nasıl değişir?</h4>
  <ol>
    <li>Hedef uzaklaşıp SNR 22 dB’den 10 dB’ye düşerse doğrusal SNR 158,5’ten 10’a iner (<span class="inline-math">$15{,}85$</span> kat azalma).</li>
    <li><span class="inline-math">$\sigma_R \propto 1/\sqrt{\mathrm{SNR}}$</span> olduğundan menzil standart sapması <span class="inline-math">$\sqrt{15{,}85} \approx 3{,}98$</span> kat büyür!</li>
    <li>Bu yüzden uyarlamalı takip sistemleri düşük SNR’da menzil kapısını dinamik olarak genişletir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Menzil çözünürlüğü (<span class="inline-math">$\Delta R = c/2B$</span>) ile menzil doğruluğunu (<span class="inline-math">$\sigma_R$</span>) aynı şey sanmak çok yaygındır. Çözünürlük iki hedefi ayırma sınırıdır; yüksek SNR’da tek bir hedefin merkez konumu çözünürlük hücresinin onda birinden daha hassas kestirilebilir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yoğun kargaşa veya yakın çoklu hedeflerin olduğu ortamlarda menzil kapısını körü körüne <span class="inline-math">$\pm 5\sigma$</span> açmak, “komşu hedefi çalma” (<em>track swap</em>) riskini artırır. İdeal uygulama, yenilik (<em>innovation</em>) kovaryansına göre uyarlamalı <span class="inline-math">$\pm 3\sigma$</span> kapısı kullanmaktır (<em>Skolnik, Radar Handbook; Richards, Fundamentals of Radar Signal Processing</em>).
</div>
`;
