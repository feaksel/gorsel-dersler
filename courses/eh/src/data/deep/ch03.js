export default String.raw`
<h3>Karıştırma tekniklerinin mantığı</h3>
<p>Karıştırma, elinizdeki sınırlı gücü zaman, frekans ve mekân ekseninde en verimli biçimde kullanma problemidir. Bu bölümde gürültü karıştırmanın türlerini, darbe/süpürmeli biçimleri, aldatmaya girişi ve üç temel geometriyi (kendini koruma, refakat, uzak destek) inceliyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Bu not kavramsal ve matematiksel bir eğitim özetidir. Gerçek karıştırıcı sistemlerinin frekans planları, güç seviyeleri veya dalga biçimi tarifleri kapsam dışıdır.
</div>

<h3>Gürültü: nokta, baraj, süpürmeli</h3>
<p>Bir karıştırıcının toplam gücü $P_j$ sabitken güç spektral yoğunluğu $N_j = P_j / B_j$’dir. Radarın alıcı bandı $B_r$ içine düşen karıştırma gücü $J = N_j B_r = P_j (B_r/B_j)$ olur (nokta karıştırmada $B_j \approx B_r$). Bu yüzden bant genişliği cezası:</p>
<p>$$\Delta_{BW} = 10\log_{10}\left(\frac{B_r}{B_j}\right)$$</p>
<ul>
  <li><strong>Nokta:</strong> güç yoğunluğu en yüksek; ama radar frekans değiştirirse karıştırıcı da onu izlemek zorundadır.</li>
  <li><strong>Baraj:</strong> geniş bandı kaplar, frekans bilinmese de etkilidir; güç geniş alana dağılır.</li>
  <li><strong>Süpürmeli:</strong> dar bantlı gürültü spektrumda dolaşır; radarın frekansına ancak tarama anında denk gelir.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 1: Bant genişliği cezası ve toplam güç</h4>
  <ol>
    <li>Toplam güç $P_j = 200\ \text{W}$, radar alıcı bandı $B_r = 2\ \text{MHz}$.</li>
    <li>Nokta karıştırma ($B_j = 2\ \text{MHz}$): yoğunluk $100\ \text{W/MHz} = 100\ \mu\text{W/Hz}$; ceza $0\ \text{dB}$.</li>
    <li>Baraj ($B_j = 200\ \text{MHz}$): yoğunluk $1\ \text{W/MHz} = 1\ \mu\text{W/Hz}$; ceza $10\log_{10}(2/200) = -20\ \text{dB}$.</li>
    <li>Aynı güçle kanal içi J/S 20 dB düşer. Karıştırıcı ya 100 kat daha güçlü olmalı ya da daha dar bant seçmelidir.</li>
  </ol>
</div>

<h3>Darbe ve süpürmeli karıştırma</h3>
<p>Darbe karıştırmada görev çevrimi $D = \tau/PRI$’dir ve ortalama güç $P_{ort} = P_{tepe} \cdot D$ olur. Tepe gücü yüksek tutmak kısa darbelerle mümkündür, ancak radar tarafında genlik eşiği ve PRI tutarlılığı bu darbeleri ayıklayabilir. Süpürmeli karıştırmada dar gürültü bandı $B_j$ tüm çalışma aralığı $B_H$ içinde $T_s$ periyodunda taranır; radarın kanalını örtme oranı yaklaşık $B_j/B_H$ kadardır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Darbe karıştırma enerji bütçesi</h4>
  <ol>
    <li>Tepe gücü $P_{tepe} = 10\ \text{kW}$, darbe genişliği $\tau = 2\ \mu\text{s}$, PRI $= 100\ \mu\text{s}$.</li>
    <li>Görev çevrimi $D = 2/100 = 0{,}02 = \%2$.</li>
    <li>Ortalama güç $= 10\,000 \times 0{,}02 = 200\ \text{W}$.</li>
    <li>Sürekli 200 W yayan bir kaynakla aynı ortalama güç; ancak darbe karıştırma tepe anlarda 10 kW’a çıkar. Radar buna karşı darbe sıkıştırma ve eşik ile ayıklama yapar.</li>
  </ol>
</div>

<h3>Aldatma karıştırmaya giriş</h3>
<p>Gürültü radarı <em>kör ederken</em>, aldatma <em>yanlış görmesini</em> sağlar. Radarın üç ölçüm ekseni vardır: geliş zamanı (menzil), Doppler kayması (hız) ve anten açısı (yön). Aldatıcı, radarın darbesini kopyalayıp gecikme, frekans kaydırması veya faz değişimi uygulayarak bu eksenlerde sahte bilgi üretir. Bunun için radar darbesiyle koherent (fazı tutarlı) bir kopya üretebilen DRFM (bölüm 04) kullanılır.</p>

<h3>Karıştırıcı geometrileri</h3>
<ul>
  <li><strong>Kendini koruma:</strong> Karıştırıcı hedefle aynı yerdedir; $R_j = R_t$ ve $J/S = 4\pi P_j G_j R^2/(P_t G_t \sigma)\cdot(B_r/B_j)$.</li>
  <li><strong>Refakat:</strong> Karıştırıcı korunan pakete yakın ama ayrı bir platformdadır; $R_j \approx R_t + \Delta R$ ve anten hüzme kazancı hedefe göre değişir.</li>
  <li><strong>Uzak destek:</strong> Karıştırıcı sabit ve uzaktadır; $J/S \propto R_t^4/R_j^2$ ve karıştırma çoğunlukla yan hüzme kazancı $G(\theta)$ ile girer.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 3: Uzak destekte menzil etkisi</h4>
  <ol>
    <li>Varsayım: $P_t = 100\ \text{kW}$, $G_t = 30\ \text{dBi}$, $\sigma = 2\ \text{m}^2$, $P_j = 10\ \text{W}$, $G_j = 10\ \text{dBi}$, $R_j = 150\ \text{km}$, $B_r = B_j$.</li>
    <li>$J/S = (P_j G_j / P_t G_t)\cdot 4\pi R_t^4/(R_j^2\sigma)$.</li>
    <li>$R_t = 100\ \text{km}$: oran $= 10^{-6}\times 12{,}57\times10^{20}/(2{,}25\times10^{10}\times 2) = 2{,}79\times10^4 \approx 44{,}5\ \text{dB}$.</li>
    <li>$R_t = 50\ \text{km}$: $R_t^4$ 16 kat küçülür → $-12{,}04\ \text{dB}$ → $\approx 32{,}5\ \text{dB}$. Menzil yarıya inince J/S 12 dB düşer; kendini korumada ise 6 dB düşerdi.</li>
  </ol>
</div>

<h3>Sık yapılan hata</h3>
<p><strong>“Daha fazla güç her sorunu çözer” varsayımı.</strong> Gücü 2 katına çıkarmak yalnızca $+3\ \text{dB}$ kazandırır; yakma menzilini ancak $\sqrt{2} \approx 1{,}41$ kat büyütür. Bant genişliği 2 katına çıkınca kazandığınız 3 dB geri gider. Ayrıca ısı, güç kaynağı ve anten boyutu bir uçağa sığmak zorundadır. Sistem tasarımı bir çoklu ödünleşim problemidir.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Karıştırma yalnızca bir katmandır. Gerçek görev planlamasında pasif önlemler, manevra, düşük gözlenebilirlik, görev rotası ve spektrum disiplini birlikte düşünülür. Ayrıca izinsiz yayın hukuki sorumluluk doğurur; eğitim ve tatbikatlarda bile spektrum koordinasyonu zorunludur.
</div>
`;
