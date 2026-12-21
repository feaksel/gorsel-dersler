export default String.raw`
<h3>Probe: ölçümün temas noktası</h3>
<p>Osiloskop ekranındaki dalga, probun devreye dokunduğu noktadaki gerilimin bozulmuş bir kopyasıdır. Pasif probun giriş empedansı, toprak bağlantısının endüktansı ve probun bağlanma geometrisi; ölçülen bant genişliğini, kenar şeklini ve gürültü seviyesini doğrudan etkiler. İyi bir osiloskop kötü bir probla yanlış gösterir.</p>

<div class="fcard">
  <span class="flabel">PASİF PROB YÜKLEMESİ</span>
  <div class="fmath">$$Z_{\text{prob}} = R_{\text{prob}} \parallel \frac{1}{j\omega C_{\text{prob}}}, \qquad X_C = \frac{1}{2\pi f C}, \qquad V_{\text{osc}} = V_{\text{giriş}}\,\frac{1\ \text{M}\Omega}{9\ \text{M}\Omega + 1\ \text{M}\Omega} = \frac{V_{\text{giriş}}}{10}$$</div>
  <p>10x probda tipik değerler $10\ \text{M}\Omega \parallel 12\ \text{pF}$, 1x probda $1\ \text{M}\Omega \parallel 100\ \text{pF}$’dir. 100 MHz’te 12 pF’nin reaktansı $1/(2\pi \cdot 10^8 \cdot 12\times10^{-12}) = 132{,}6\ \Omega$; 100 pF’nin reaktansı ise $15{,}9\ \Omega$ olur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Kapasitif yükleme</h4>
  <ol>
    <li>Bir devre noktası 10 kΩ empedansla çalışıyor; 10x probun kapasitesi 12 pF, 1x probun 100 pF.</li>
    <li>50 MHz’te 10x prob reaktansı: $1/(2\pi \cdot 50\times10^6 \cdot 12\times10^{-12}) = 265\ \Omega$.</li>
    <li>Aynı frekansta 1x prob reaktansı: $1/(2\pi \cdot 50\times10^6 \cdot 100\times10^{-12}) = 31{,}8\ \Omega$. 10 kΩ’a paralel 31,8 Ω neredeyse kısa devre gibidir.</li>
    <li>Sonuç: yüksek frekansta 10x prob veya aktif prob kullanılmalı; 1x yalnızca düşük frekanslı, yüksek empedanslı devrelerde tercih edilmelidir.</li>
  </ol>
</div>

<h3>Prob telafisi</h3>
<p>10x probun içindeki 9 MΩ direnç, osiloskobun 1 MΩ girişiyle gerilim bölücü oluşturur. Ancak kapasiteler de bölücü oluşturur; prob kapasitesi ile osiloskop giriş kapasitesi ve kablo kapasitesi eşleşmezse frekans yanıtı düşer veya tepe yapar. Probdaki ayarlı kondansatör (trimmer) bu kapasitif bölmeyi ayarlar. Telafi, osiloskobun kalibrasyon çıkışındaki 1 kHz kare dalgayla kontrol edilir: köşeler yuvarlaksa eksik telafi, sivri tepe yapıyorsa aşırı telafidir.</p>

<div class="fcard">
  <span class="flabel">TOPRAK YAYI ENDÜKTANSI VE REZONANS</span>
  <div class="fmath">$$f_0 = \frac{1}{2\pi\sqrt{L C}}, \qquad V_L = L\frac{di}{dt}$$</div>
  <p>10 cm toprak yayı yaklaşık $L = 100\ \text{nH}$ endüktans taşır. 12 pF prob kapasitesiyle $f_0 = 1/(2\pi\sqrt{100\times10^{-9}\cdot 12\times10^{-12}}) \approx 145\ \text{MHz}$. 10 nH’lik yaylı toprak ucuyla rezonans 459 MHz’e çıkar. 100 nH üzerinden 1 A/ns’lik akım değişimi $V = L\,di/dt = 100\ \text{V}$ gerilim sıçraması üretir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Zil sesi rezonansı</h4>
  <ol>
    <li>100 nH toprak yayı ve 12 pF prob kapasitesi: $LC = 1{,}2\times10^{-18}\ \text{s}^2$.</li>
    <li>$\sqrt{LC} = 1{,}095\times10^{-9}\ \text{s}$; $f_0 = 1/(2\pi \cdot 1{,}095\times10^{-9}) = 145{,}3\ \text{MHz}$.</li>
    <li>Yaylı toprak ucuyla $L = 10\ \text{nH}$: $LC = 1{,}2\times10^{-19}$; $f_0 = 459{,}3\ \text{MHz}$.</li>
    <li>Ölçülen 100 MHz sinyal bandında 145 MHz rezonans zil sesi görünürken 459 MHz’lik rezonans bant dışında kalır ve dalga temizlenir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Aktif, diferansiyel ve akım probu</h4>
  <ol>
    <li>Aktif prob giriş kapasitesi 1 pF ise 100 MHz’te reaktans $1/(2\pi \cdot 10^8 \cdot 10^{-12}) = 1{,}59\ \text{k}\Omega$ olur; 10x pasif probun 133 Ω’una göre 12 kat daha az yükler.</li>
    <li>CMRR 60 dB = $10^{60/20} = 1000$. 10 V ortak mod gerilimi diferansiyel çıkışta $10\ \text{V}/1000 = 10\ \text{mV}$ hata üretir.</li>
    <li>100 mV/A transfer oranlı akım probu 10 A akımda 1,00 V çıkış verir; osiloskopta 1 V/div ayarında 1 bölme okunur.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Probun 10x/1x anahtarını değiştirip osiloskoptaki prob oranını değiştirmemek. 10x prob 1x olarak tanımlanırsa ölçülen gerilim 10 kat küçük görünür; tersi durumda ise 10 kat büyük ve osiloskop girişini doyurabilir. Ayrıca uzun toprak kablosuyla yapılan ölçümlerde görülen zil sesini “devrenin gerçek davranışı” sanmak çok yaygındır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir DC-DC dönüştürücünün anahtarlama düğümü ölçülürken 200 MHz civarında büyük bir ring görülüyordu. Devreye 10x probun standart 12 cm toprak kablosuyla bakılmıştı; yaylı toprak ucu takıldığında ring büyük ölçüde kayboldu ve gerçek yükselme süresi 8 ns yerine 3 ns ölçüldü. Prob bağlantısı değişmeden önce yapılan tüm verim ve EMI yorumları yanlış yöne götürüyordu.
</div>

<div class="key-grid">
  <div><strong>10x prob</strong><span>10 MΩ ∥ 12 pF · 100 MHz’te 133 Ω reaktans.</span></div>
  <div><strong>1x prob</strong><span>1 MΩ ∥ 100 pF · 100 MHz’te 15,9 Ω; yüksek frekansta uygun değil.</span></div>
  <div><strong>Toprak yayı</strong><span>100 nH → 145 MHz rezonans; yaylı uç 10 nH → 459 MHz.</span></div>
  <div><strong>Diferansiyel</strong><span>CMRR 60 dB = 1000:1; 10 V ortak mod 10 mV hataya iner.</span></div>
</div>
`;
