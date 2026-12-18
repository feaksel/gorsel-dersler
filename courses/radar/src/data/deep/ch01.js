export default String.raw`
<h3>Elektromanyetik dalga: radarın taşıyıcısı</h3>
<p>Radar anteninden çıkan sinyal, elektrik ve manyetik alanların birbirini doğurarak boşlukta ilerlediği bir elektromanyetik dalgadır. Boşlukta hızı tam olarak <span class="inline-math">$c=299\,792\,458\ \text{m/s}$</span>’dir; mühendislik hesaplarında <span class="inline-math">$3\times10^8\ \text{m/s}$</span> alınır. Dalga boyu, frekans ve hız arasında basit ama her şeyi belirleyen bağıntı vardır:</p>

<div class="fcard">
  <span class="flabel">DALGA BAĞINTISI</span>
  <div class="fmath">$$\lambda=\frac{c}{f},\qquad f=\frac{c}{\lambda}$$</div>
  <p>Frekans GHz cinsinden, dalga boyu cm cinsinden pratik bir ezber: <span class="inline-math">$\lambda_{\text{cm}}\approx 30/f_{\text{GHz}}$</span>. 3 GHz → 10 cm; 10 GHz → 3 cm; 24 GHz → 1,25 cm; 77 GHz → 0,39 cm.</p>
</div>

<h3>Radar bantları ve neden önemlidir?</h3>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">IEEE Bandı</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Frekans</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Dalga boyu</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Tipik radar rolü</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">L</td><td style="padding:6px 8px">1–2 GHz</td><td style="padding:6px 8px">15–30 cm</td><td style="padding:6px 8px">Uzun menzilli hacim araması, erken ihbar (SMART-L, S1850M)</td></tr>
    <tr><td style="padding:6px 8px">S</td><td style="padding:6px 8px">2–4 GHz</td><td style="padding:6px 8px">7,5–15 cm</td><td style="padding:6px 8px">Gemi ana arama / çok fonksiyonlu radar (SPY-1/6, Sampson, Sea Fire, CENK 300/400-N, ÇAFRAD UMR)</td></tr>
    <tr><td style="padding:6px 8px">C</td><td style="padding:6px 8px">4–8 GHz</td><td style="padding:6px 8px">3,75–7,5 cm</td><td style="padding:6px 8px">Orta menzil arama / çok fonksiyonlu (EMPAR, Kronos, TRS-4D)</td></tr>
    <tr><td style="padding:6px 8px">X</td><td style="padding:6px 8px">8–12 GHz</td><td style="padding:6px 8px">2,5–3,75 cm</td><td style="padding:6px 8px">Yüzey/ufuk araması, atış kontrolü, denizaltı LPI (CENK 200-N, ÇAFRAD ÇFR, ALPER, APAR, SPY-3)</td></tr>
    <tr><td style="padding:6px 8px">Ku</td><td style="padding:6px 8px">12–18 GHz</td><td style="padding:6px 8px">1,7–2,5 cm</td><td style="padding:6px 8px">Yakın mesafe atış kontrolü (AKREP 100-N)</td></tr>
    <tr><td style="padding:6px 8px">K / Ka</td><td style="padding:6px 8px">18–27 / 27–40 GHz</td><td style="padding:6px 8px">0,75–1,7 / 0,75 cm</td><td style="padding:6px 8px">Hassas takip, füze arayıcıları, çok yüksek çözünürlük (AKREP 300-N’nin Ka bileşeni)</td></tr>
  </tbody>
</table>
<p style="margin-top:10px">NATO’nun harf bandı adlandırması (A–M) IEEE bantlarından farklıdır; bir kaynak "D-bandı" diyorsa bu yaklaşık L-bandına, "I/J-bandı" ise X-bandına karşılık gelebilir. Tabloyu okurken hangi standardın kullanıldığına dikkat edin.</p>

<div class="callout">
  <strong>Bant seçimi bir ödünleşmedir.</strong> Aynı fiziksel anten açıklığında düşük frekans daha <em>düşük</em> kazanç ve daha geniş hüzme verir; yüksek frekans aynı boyutla daha dar hüzme, daha yüksek çözünürlük ve daha hassas açı ölçümü sağlar. Düşük bantların (L/S) uzun menzil avantajı; yağmur ve atmosferik sönümün azalması, verimli yüksek güçlü yükselteçler ve aynı kazanç için çok daha büyük açıklık kullanılabilmesinden gelir. Bu yüzden savaş gemileri S-bandı uzun menzil radarı ile X-bandı hassas/yüzey radarını birlikte taşır.
</div>

<h3>Desibel: çarpma yerine toplama</h3>
<p>Radar bütçesinde 10<sup>−14</sup> W’luk yankı ile 10<sup>5</sup> W’luk verici gücü aynı hesapta geçer. Bu sayıları doğrusal çarpmak yerine logaritmaya çevirip toplamak hem hatasız hem de sezgiseldir.</p>

<div class="fcard">
  <span class="flabel">DESİBEL TANIMLARI</span>
  <div class="fmath">$$X_{\text{dB}}=10\log_{10}\frac{P_2}{P_1},\qquad P_{\text{dBm}}=10\log_{10}\frac{P}{1\ \text{mW}},\qquad P_{\text{dBW}}=10\log_{10}\frac{P}{1\ \text{W}}$$</div>
  <p>Ezberlenmesi gereken birkaç eşik: <span class="inline-math">$+3\ \text{dB}\approx\times2$</span>, <span class="inline-math">$+10\ \text{dB}=\times10$</span>, <span class="inline-math">$+20\ \text{dB}=\times100$</span>, <span class="inline-math">$-3\ \text{dB}\approx\times0{,}5$</span>, <span class="inline-math">$-10\ \text{dB}=\times0{,}1$</span>. <span class="inline-math">$0\ \text{dBm}=1\ \text{mW}$</span>, <span class="inline-math">$30\ \text{dBm}=1\ \text{W}=0\ \text{dBW}$</span>, <span class="inline-math">$60\ \text{dBm}=1\ \text{kW}=30\ \text{dBW}$</span>, <span class="inline-math">$80\ \text{dBm}=100\ \text{kW}=50\ \text{dBW}$</span>.</p>
</div>

<p>Alıcı gürültüsünün temel sınırı termal gürültüdür: <span class="inline-math">$N=kTB$</span>. Boltzmann sabiti <span class="inline-math">$k=1{,}38\times10^{-23}\ \text{J/K}$</span> ve referans sıcaklık <span class="inline-math">$T_0=290\ \text{K}$</span> için <span class="inline-math">$kT_0=-174\ \text{dBm/Hz}$</span>’tir. 1 MHz bantta gürültü <span class="inline-math">$-114\ \text{dBm}$</span>, 10 MHz’te <span class="inline-math">$-104\ \text{dBm}$</span>’dir. Alıcının kendi gürültüsü gürültü figürü <span class="inline-math">$F$</span> ile eklenir: <span class="inline-math">$N_{\text{eff}}=kT_0BF$</span>.</p>

<div class="worked">
  <h4>Çözümlü örnek: desibel merdiveni</h4>
  <ol>
    <li>10 MHz bant genişliğinde termal gürültü: <span class="inline-math">$-174+10\log_{10}(10^7)=-174+70=-104\ \text{dBm}$</span>.</li>
    <li>Gürültü figürü 3 dB ise etkin gürültü tabanı: <span class="inline-math">$-104+3=-101\ \text{dBm}$</span>.</li>
    <li>Alınan yankı <span class="inline-math">$-92\ \text{dBm}$</span> ise SNR: <span class="inline-math">$-92-(-101)=+9\ \text{dB}$</span>.</li>
    <li>Doğrusal oran: <span class="inline-math">$10^{9/10}\approx7{,}94$</span>. Yani sinyal gücü gürültüden yaklaşık 8 kat büyüktür.</li>
  </ol>
</div>

<h3>Anten: açıklık, kazanç ve hüzme</h3>
<p>Anten, iletim hattındaki sinyali boşluğa (ya da tersini) eşleyen bir dönüştürücüdür. Yönlülük <span class="inline-math">$D(\theta,\phi)$</span> ışıma yoğunluğunun izotropik ortalamaya oranıdır; kazanç <span class="inline-math">$G=\eta_{\text{rad}}D$</span> ısı kayıplarını da içerir. Alıcı antenin etkin açıklığı <span class="inline-math">$A_e$</span>, verici kazancıyla şu ilişkiyle bağlıdır:</p>

<div class="fcard">
  <span class="flabel">ANTEN KAZANCI & HÜZME</span>
  <div class="fmath">$$G=\frac{4\pi A_e}{\lambda^2},\qquad A_e=\eta_a A_{\text{fiziksel}},\qquad \theta_{3\text{dB}}\approx k\,\frac{\lambda}{D}$$</div>
  <p>Dikdörtgen düzgün aydınlatılmış bir açıklık için <span class="inline-math">$k\approx0{,}886$</span> (radyan); dairesel bir çanak için yaklaşık <span class="inline-math">$k\approx1{,}22$</span> rad, yani <span class="inline-math">$\theta^\circ\approx70\,\lambda/D$</span> alınır. Kenarları yumuşatan ağırlıklandırma hüzmeyi genişletir (k 1,2–1,4’e çıkar) ama yan lobları düşürür.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek: 2 m çanak, 3 GHz</h4>
  <ol>
    <li><span class="inline-math">$\lambda=c/f=0{,}1\ \text{m}$</span>. Çanak alanı <span class="inline-math">$A=\pi D^2/4=\pi\ \text{m}^2$</span>.</li>
    <li>Verim <span class="inline-math">$\eta=0{,}6$</span> ile etkin alan <span class="inline-math">$A_e=0{,}6\pi\approx1{,}885\ \text{m}^2$</span>.</li>
    <li>Kazanç: <span class="inline-math">$G=4\pi(1{,}885)/0{,}1^2\approx2369$</span> → <span class="inline-math">$10\log_{10}(2369)\approx33{,}7\ \text{dBi}$</span>.</li>
    <li>Hüzme genişliği: <span class="inline-math">$\theta\approx70\times0{,}1/2=3{,}5^\circ$</span>. Aynı çanağı 9,5 GHz’e taşırsak kazanç <span class="inline-math">~43{,}7\ \text{dBi}$</span>, hüzme <span class="inline-math">~1{,}1^\circ$</span> olur.</li>
  </ol>
</div>

<h3>Yakın alan, uzak alan ve polarizasyon</h3>
<p>Antenden uzaklaştıkça alan önce yakın alan (reaktif ve Fresnel bölgeleri), sonra aydınlatma açısının sabitlendiği uzak alan (Fraunhofer bölgesi) olur. Uzak alan sınırı:</p>
<div class="fcard">
  <span class="flabel">FRAUNHOFER UZAK ALAN MESAFESİ</span>
  <div class="fmath">$$R_{\text{ff}}\ge\frac{2D^2}{\lambda}$$</div>
  <p>2 m’lik bir X-bandı (9,5 GHz, <span class="inline-math">$\lambda=3{,}16\ \text{cm}$</span>) anten için <span class="inline-math">$R_{\text{ff}}\approx2\times4/0{,}0316\approx253\ \text{m}$</span> olur. Bu yüzden büyük antenlerin desen ölçümü yakın alan odasında yapılıp matematiksel olarak uzak alana dönüştürülür (NF-FF dönüşümü).</p>
</div>
<p><strong>Polarizasyon</strong>, elektrik alan vektörünün yayılma eksenine dik düzlemde çizdiği yörüngedir: yatay (H), düşey (V), dairesel (RHCP/LHCP) veya eliptik. Deniz yüzeyi radarları çoğunlukla yatay polarizasyon kullanır; deniz clutter’ında yatay-düşey oran ve yağmurdaki depolarizasyon saçılma katsayısını etkiler. Dairesel polarizasyon yağmur damlaları gibi küçük, küresel saçıcılardan dönen sinyalin yönünü ters çevirdiği için yağmur clutter’ını bastırırken, tek yansımalı hedef yankısında yaklaşık 3 dB kayba neden olur.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> "Yüksek frekans daha iyi çözünürlük verir" doğrudur ama çözünürlüğü asıl belirleyen <em>bant genişliği</em>dir; aynı frekans merkezinde 100 MHz bant, 10 MHz banttan 10 kat daha iyi menzil çözünürlüğü verir. "Anten kazançlıysa gücü artırır" yanıltıcıdır: kazanç enerji yaratmaz, yönlülüktür. "Desibel bir birimdir" de yanlıştır: dB bir orandır, dBm/dBW ise mutlak güç birimidir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Anten yönlendirme kontrolünde <span class="inline-math">$4\pi$</span> faktörünü unutmak en sık yapılan hatadır. Kazancı ışıma yoğunluğundan hesaplarken <span class="inline-math">$D(\theta)=\frac{\text{yoğunluk}(\theta)}{\text{ortalama yoğunluk}}$</span>; ortalama yoğunluk ise toplam ışıma gücünün <span class="inline-math">$4\pi$</span>’ye bölümüdür. Ölçümde kazanç ve yan lobları dB cinsinden mutlaka referans anten ve uzak alan koşuluyla doğrulayın.
</div>
`;
