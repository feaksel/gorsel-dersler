export default String.raw`
<h3>Frekans ve zaman alanında ECCM</h3>
<p>Elektronik koruma, karıştırıcının işini zorlaştırmak için ona bilinmeyen, hızlı değişen ve gürültüden ayırt edilebilir bir hedef sunar. Bu bölümde frekans ajilitesi, frekans atlama, darbe sıkıştırma, PRF çeşitleme, LPI radarlar ve taktik disiplin (EMCON) üzerinde duruyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Bu not dalga biçimi ve sinyal işleme temellerini açık literatür çerçevesinde anlatır; operasyonel atlama deseni, kod seti veya sistem parametresi içermez.
</div>

<h3>Frekans atlama ve takipçi yarışı</h3>
<p>Atlama hızı $R_h$ (hop/s) ise kanalda kalma süresi $T_d = 1/R_h$’dir. Takip edici bir karıştırıcının algılama + yerleşme süresi $t_{acq}$ ise bir hop süresinde karıştırılan zaman oranı:</p>
<p>$$f_{jam} = \max\left(0,\ 1 - \frac{t_{acq}}{T_d}\right) = \max\left(0,\ 1 - t_{acq} R_h\right)$$</p>
<p>Radar (veya haberleşme) çok hızlı atlıyorsa $t_{acq} R_h \ge 1$ olur ve takipçi hiç etkili olamaz. Baraj karıştırıcı ise tüm atlama bandı $B_H$’yi kaplamak zorundadır; sinyalin anlık bandı $B_s$ olduğunda bant içi güç cezası:</p>
<p>$$\Delta_{baraj} = 10\log_{10}\frac{B_s}{B_H}$$</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Takipçi eşiği</h4>
  <ol>
    <li>Atlama hızı $500\ \text{hop/s}$ → $T_d = 2\ \text{ms}$.</li>
    <li>Takipçi yakalama süresi $t_{acq} = 0{,}4\ \text{ms}$ → $f_{jam} = 1 - 0{,}4/2 = 0{,}80$ (%80).</li>
    <li>Atlama hızı $2500\ \text{hop/s}$ olursa $T_d = 0{,}4\ \text{ms}$; $t_{acq} = T_d$ → $f_{jam} = 0$. Takipçi yetişemez.</li>
    <li>Kritik atlama hızı $R_{h,krit} = 1/t_{acq} = 2500\ \text{hop/s}$’dir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Baraj karıştırmanın güç cezası</h4>
  <ol>
    <li>Atlama bandı $B_H = 100\ \text{MHz}$, sembol hızı $R_s = 20\ \text{ksym/s}$ (BPSK anlık bant ≈ 20 kHz).</li>
    <li>Tam baraj ($B_j = B_H$) cezası: $10\log_{10}(0{,}02/100) = 10\log_{10}(2\times10^{-4}) \approx -37{,}0\ \text{dB}$.</li>
    <li>Eşleşmiş bantta J/S $+20\ \text{dB}$ olsa bile kanal içi J/S yaklaşık $-17\ \text{dB}$’ye düşer; bağlantı güçlü kalır.</li>
    <li>Kısmi bant ($B_j = 15\ \text{MHz}$): kanal içi ceza $-28{,}8\ \text{dB}$, ancak hop’ların yalnızca %15’i isabet alır; isabet alan hop’larda hata oranı yükselir.</li>
  </ol>
</div>

<h3>Frekans modülasyonlu radar ve darbe sıkıştırma</h3>
<p>Doğrusal frekans kiplemeli (LFM) bir darbede frekans $\tau$ süresi boyunca $B$ kadar değişir. Eşleşmiş süzgeç çıkışında darbe süresi yaklaşık $1/B$’ye sıkışır. Menzil çözünürlüğü:</p>
<p>$$\Delta R = \frac{c}{2B}, \qquad \text{sıkıştırma oranı } G = B\tau, \qquad G_{dB} = 10\log_{10}(B\tau)$$</p>
<p>Örnek: $B = 5\ \text{MHz}$, $\tau = 40\ \mu\text{s}$ → $B\tau = 200$ → $G_{dB} = 23{,}0\ \text{dB}$, $\Delta R = 3\times10^8/(2\times5\times10^6) = 30\ \text{m}$. Uzun darbe enerjiyi toplar, sıkıştırma çözünürlüğü sağlar.</p>

<h3>BPSK + gürültü karıştırma modeli</h3>
<p>Eğitim laboratuvarlarında kullanılan basit modelde temiz $E_b/N_0$ ve bant içi $J/S$ oranı için etkin $E_b/(N_0+J_0)$:</p>
<p>$$\frac{E_b}{N_0+J_0} = \frac{1}{1/(E_b/N_0) + J/S}, \qquad P_b = \frac{1}{2}\operatorname{erfc}\sqrt{\frac{E_b}{N_0+J_0}}$$</p>
<p>Kısmen karıştırılan bir hop periyodunda ortalama hata olasılığı $P_b^{ort} = (1-f)P_b^{temiz} + f P_b^{karışmış}$ olur.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: BER hesabı</h4>
  <ol>
    <li>Temiz $E_b/N_0 = 10\ \text{dB} = 10$ doğrusal → $P_b^{temiz} = \frac{1}{2}\operatorname{erfc}(\sqrt{10}) \approx 3{,}9\times10^{-6}$.</li>
    <li>Bant içi $J/S = 0\ \text{dB}$ ($J/S=1$): etkin $E_b/(N_0+J_0)=1/(0{,}1+1)=0{,}909$ → $P_b \approx \frac{1}{2}\operatorname{erfc}(0{,}953) \approx 1{,}8\times10^{-1}$.</li>
    <li>Karıştırma zaman oranı %50 ise ortalama $P_b \approx 0{,}5\times3{,}9\times10^{-6} + 0{,}5\times0{,}18 \approx 0{,}09$.</li>
  </ol>
</div>

<h3>PRF çeşitleme, LPI ve EMCON</h3>
<ul>
  <li><strong>PRF kademeleme / jitter:</strong> Sabit PRI öğrenilebilir; kademe ve rastgele sapma aldatıcı tekrarlayıcının tahminini bozar.</li>
  <li><strong>LPI radar:</strong> Düşük tepe gücü + geniş bant + yüksek görev çevrimi. Enerji geniş zamana ve spektruma dağılır; pasif alıcı için algılanması zorlaşır. Karşılığında uzun dinleme ve uyumlu işleme gerekir.</li>
  <li><strong>FMCW:</strong> Sürekli dalganın frekansı modüle edilir; gönderilen ve alınan sinyal karıştırılarak vuru frekansından menzil çıkarılır.</li>
  <li><strong>EMCON:</strong> Yayın yapılmadığında kendini ele vermeme; radar ne kadar güçlü olursa olsun yanlış zamanda yayın yaparsa avantaj kaybeder.</li>
</ul>

<h3>Sık yapılan hata</h3>
<p><strong>Atlamalı sistemde yalnızca “hop hızı”na bakmak.</strong> Hop hızı kadar atlama bandı $B_H$, sembol hızı, takipçinin bant genişliği ve yakalama süresi birlikte değerlendirilmelidir. Çok hızlı atlama sembol başına birden az sembol düşmesine neden olabilir; çok geniş bant ise dar bantlı sinyalin güç yoğunluğunu düşürür. Tasarım bir denge problemidir.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> ECCM yöntemleri tek başına değil, birlikte çalıştığında anlamlıdır. Frekans atlama + darbe sıkıştırma + PRF çeşitleme + düşük yan hüzme kombinasyonu, tek bir “gümüş mermi”den çok daha dayanıklıdır. Ayrıca tüm bu yöntemler spektrum paylaşımı ve dost sistemlerle koordinasyon gerektirir.
</div>
`;
