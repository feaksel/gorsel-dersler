export default String.raw`
<h3>Darbe, gecikme ve menzil</h3>
<p>Darbeli bir radar, <span class="inline-math">$\tau$</span> süreli bir RF darbesi gönderir, sonra alıcıyı açıp beklediği yankıların dönüş zamanını ölçer. Yankının gidiş-dönüşü <span class="inline-math">$2R/c$</span> sürdüğü için mesafe <span class="inline-math">$R=c\,t/2$</span>’dir. Zaman eksenini menzile çevirmek için <span class="inline-math">$c/2\approx150\ \text{m/µs}$</span> çarpanı kullanılır: her mikrosaniye 150 m demektir.</p>

<div class="fcard">
  <span class="flabel">MENZİL ÇÖZÜNÜRLÜĞÜ</span>
  <div class="fmath">$$\Delta R=\frac{c\,\tau}{2}\quad\text{(sıkıştırmasız)},\qquad \Delta R=\frac{c}{2B}\quad\text{(bant genişliği B olan herhangi bir darbe)}$$</div>
  <p>İki hedefin ayrı görülebilmesi için menzil farklarının bu değerden büyük olması gerekir. 1 µs darbe → 150 m; 10 MHz bant → 15 m; 100 MHz bant → 1,5 m. Çözünürlük, dalga biçiminin <em>bant genişliğiyle</em> ters, darbe süresiyle doğru orantılıdır.</p>
</div>

<h3>PRF, PRI, belirsiz menzil ve tutulma</h3>
<p>Darbeler <span class="inline-math">$T_r=1/\mathrm{PRF}$</span> periyoduyla yinelenir. İki darbe arasında yankının dönebileceği en uzak mesafe <em>belirsiz olmayan menzil</em>dir:</p>
<div class="fcard">
  <span class="flabel">PRF–MENZİL İLİŞKİSİ</span>
  <div class="fmath">$$R_{\text{unamb}}=\frac{c}{2\,\mathrm{PRF}}=\frac{c\,T_r}{2},\qquad \mathrm{PRF}=\frac{1}{T_r},\qquad \Delta f_D=\frac{1}{T_{\text{CPI}}}$$</div>
  <p>PRF 10 kHz → <span class="inline-math">$R_{\text{unamb}}=15\ \text{km}$</span>. CPI (coherent processing interval) 10 ms ise Doppler çözünürlüğü 100 Hz’dir; X-bandında (λ=3 cm) bu <span class="inline-math">$\Delta v=\lambda\Delta f_D/2=1{,}5\ \text{m/s}$</span>’ye karşılık gelir.</p>
</div>

<p><strong>Menzil belirsizliği (range ambiguity):</strong> 15 km’den uzak bir hedefin yankısı bir sonraki darbeden sonra dönerse, radar onu yanlış PRI’ye atar ve menzili yanlış hesaplar. Çözüm: birden çok PRF ile ölçüm (PRF staggering), düşük PRF seçimi veya faz kodlu dalga biçimleriyle ayrıştırma.</p>
<p><strong>Tutulma (eclipsing):</strong> Radar gönderim yaparken alıcısı kör olduğu için o pencerede dönen yankılar duyulmaz. Tutulma süresi darbe süresi kadardır; yüksek PRF ve uzun darbelerde etkisi artar. Modern radarlar darbe içinde alıcıyı kapatıp gönderim sonrası hızla açarak ve farklı PRF’ler kullanarak tutulma kayıplarını azaltır.</p>

<h3>PRF seçimi: menzil mi, hız mı?</h3>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">PRF rejimi</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Menzil</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Hız (Doppler)</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Düşük PRF</td><td style="padding:6px 8px">Belirsizsiz, geniş</td><td style="padding:6px 8px">Katlanmalı (ambiguous), dar</td><td style="padding:6px 8px">Uzun menzil arama, yüzey radarı</td></tr>
    <tr><td style="padding:6px 8px">Orta PRF</td><td style="padding:6px 8px">Kısmen belirsiz</td><td style="padding:6px 8px">Kısmen belirsiz</td><td style="padding:6px 8px">Çok fonksiyonlu arama-takip</td></tr>
    <tr><td style="padding:6px 8px">Yüksek PRF</td><td style="padding:6px 8px">Çok belirsiz, kısa</td><td style="padding:6px 8px">Belirsizsiz, geniş</td><td style="padding:6px 8px">Alçak hızlı hedef, pulse Doppler, füze arayıcı</td></tr>
  </tbody>
</table>
<p style="margin-top:10px">Hız belirsizliği <span class="inline-math">$v_{\text{unamb}}=\pm\lambda\,\mathrm{PRF}/4$</span>’tür. X-bandında (λ=3 cm) PRF 10 kHz ise <span class="inline-math">$\pm75\ \text{m/s}$</span>; 300 m/s hızla giden bir uçak katlanır (aliasing). Düşük PRF’de (1 kHz) sınır <span class="inline-math">$\pm7{,}5\ \text{m/s}$</span>’ye düşer. Orta PRF, birden çok PRF ve çözümlü Doppler işleme bu ikilemi yönetmek içindir.</p>

<h3>Darbe sıkıştırma: enerji ile çözünürlüğü barıştırmak</h3>
<p>Bir darbenin enerjisi <span class="inline-math">$E=P_t\tau$</span>’dır. Uzun darbe yüksek enerji taşır (menzil artar) ama çözünürlük <span class="inline-math">$c\tau/2$</span> kötüleşir. Çare, darbenin <em>içine</em> geniş bir bant genişliği yerleştirip alıcıda sıkıştırmaktır. En yaygın yöntem doğrusal frekans modülasyonudur (LFM, chirp):</p>
<div class="fcard">
  <span class="flabel">LFM CHIRP & SIKIŞTIRMA ORANI</span>
  <div class="fmath">$$s(t)=\operatorname{rect}\!\left(\frac{t}{T}\right)\cos\!\left(2\pi\left(f_0t+\frac{B}{2T}t^2\right)\right),\qquad \mathrm{TBP}=B\,T,\qquad \Delta R=\frac{c}{2B}$$</div>
  <p>Eşleşmiş filtre çıkışı, <span class="inline-math">$\mathrm{TBP}=BT$</span> oranında sıkışmış bir <span class="inline-math">$\mathrm{sinc}$</span> darbesidir. 10 µs darbe ve 10 MHz bant için <span class="inline-math">$BT=100$</span>; çözünürlük 1,5 km’den 15 m’ye iner. Sıkıştırma, gürültüye karşı <span class="inline-math">$BT$</span> kadar işleme kazancı sağlar.</p>
</div>
<p>Düzgün (ağırlıksız) LFM sıkıştırmasının yan lobları ilk yan lobda −13,2 dB’dir. Hamming (≈−43 dB), Hann, Taylor veya Blackman pencereleri yan lobları bastırır; bedeli ana lobun ~1,3–1,5 kat genişlemesi ve bir miktar SNR kaybıdır. Faz kodlu dalga biçimleri (Barker kodları, m-sequence, Frank/P4) de darbe sıkıştırma için kullanılır; Barker-13’ün en yüksek yan lobu 1/13 yani −22,3 dB’dir.</p>

<div class="worked">
  <h4>Çözümlü örnek: 100 µs chirp, 10 MHz bant</h4>
  <ol>
    <li>Sıkıştırma oranı <span class="inline-math">$BT=10^7\times10^{-4}=1000$</span> (30 dB).</li>
    <li>Menzil çözünürlüğü <span class="inline-math">$\Delta R=3\times10^8/(2\times10^7)=15\ \text{m}$</span>.</li>
    <li>Enerji, 100 µs’lik darbenin tamamından gelir: 1 kW tepe güçle <span class="inline-math">$E=0{,}1\ \text{J}$</span>. Aynı enerjiyi 0,1 µs kısa darbeyle taşımak 1 MW tepe güç gerektirirdi.</li>
    <li>Sıkıştırılmış darbe genişliği <span class="inline-math">$\approx1/B=0{,}1\ \mu\text{s}$</span>; pratikte pencereleme ile 0,13–0,15 µs.</li>
  </ol>
</div>

<h3>FMCW ve darbe dışı alternatifler</h3>
<p><strong>FMCW</strong> (frequency-modulated continuous wave) radarlar sürekli yayın yapar ve verici frekansı ile alınan yankının anlık frekansı arasındaki farktan (beat frequency) menzil, faz farkından hız çıkarır. Tepe gücü çok düşüktür (ALPER 100-N’de 1 mW–1 W seçilebilir); bu yüzden LPI dalga biçimidir ve yakın-orta menzilde yüksek çözünürlük ve düşük maliyet sağlar. Zayıf yönü, verici-alıcı izolasyonu ve uzun menzilde düşük güç nedeniyle sınırlı enerjidir.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> "Kısa darbe daha iyi çözünürlük verir, o yüzden menzili de artırır" yarı doğrudur: kısa darbe çözünürlüğü artırır ama aynı tepe güçte enerjiyi azalttığı için menzili kısaltır; çözüm sıkıştırmadır. "PRF yükseltmek her zaman iyidir" yanlıştır: menzil belirsizliği ve tutulma artar. "Yan loblar sadece görsel gürültüdür" yanlış: güçlü bir yan lobdan giren karıştırıcı veya clutter zayıf hedefi maskeler.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Menzil çözünürlüğünü ölçerken verici bant genişliğinin gerçekten kullanıldığından emin olun: faz gürültüsü, PA doğrusalsızlığı ve filtre kenarları etkin bandı daraltabilir. Testte iki eşlenik hedef (ya da gecikme hattı) ile nokta yayılım fonksiyonunun genişliğini ve yan lob seviyesini ölçün; sadece sözleşme değerine bakmayın.
</div>
`;
