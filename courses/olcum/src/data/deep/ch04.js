export default String.raw`
<h3>Frekans alanı: sinyalin diğer yüzü</h3>
<p>Osiloskop bir sinyali zamana karşı çizerken spektrum analizörü genliği frekansa karşı çizer. Bir sinüzoidin spektrumu tek bir çizgidir; bir kare dalga ise temel frekansın tek katlarında sonsuz harmonik içerir. Gürültü, modülasyon yan bantları ve harmonik bozulma zaman alanında iç içe geçmişken frekans alanında birbirinden ayrılır. Spektrum analizörünün bütün ayarları bu ayrımı ne kadar iyi yapabildiğinizi belirler.</p>

<div class="fcard">
  <span class="flabel">SPEKTRUM ANALİZÖRÜ TEMELLERİ</span>
  <div class="fmath">$$\text{DANL} = -174 + \text{NF} + 10\log_{10}(\text{RBW}) \quad [\text{dBm}]$$</div>
  <p>Buradaki RBW hertz cinsindendir. Örneğin NF = 10 dB ve RBW = 10 kHz için $10\log_{10}(10^4) = 40\ \text{dB}$ ve DANL = $-174+10+40 = -124\ \text{dBm}$. RBW 1 kHz’e inerse $-134\ \text{dBm}$. Giriş zayıflatıcısındaki her dB, görüntülenen gürültü tabanını da yukarı taşır.</p>
</div>

<div class="fcard">
  <span class="flabel">TARAMA SÜRESİ VE ORTALAMA</span>
  <div class="fmath">$$\text{ST} \approx k\,\frac{\text{span}}{\text{RBW}^2}, \qquad \sigma_{\text{gürültü}} \propto \frac{1}{\sqrt{N}}$$</div>
  <p>İyi bir süpürücü analizörde $k \approx 2$–$3$ alınır. Span 10 MHz ve RBW 10 kHz için $\text{span}/\text{RBW}^2 = 10^7/(10^4)^2 = 0{,}1\ \text{s}$; $k=2{,}5$ ile tarama süresi 0,25 s olur. RBW 1 kHz olduğunda süre 100 kat artarak 25 s’ye çıkar. N taramalık ortalamada dalgalanma $1/\sqrt{N}$ ile azalır; 100 tarama 10 kat daha pürüzsüz iz verir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: RBW, çözünürlük ve tarama süresi</h4>
  <ol>
    <li>Birbirinden 25 kHz uzaklıkta iki eşit genlikli ton var. 10 kHz RBW ile iki ayrı tepe görülür; 50 kHz RBW ile tek tepenin içinde birleşirler.</li>
    <li>Span 10 MHz, RBW 10 kHz: $\text{ST} = 2{,}5 \times 10^7 / (10^4)^2 = 0{,}25\ \text{s}$.</li>
    <li>RBW 1 kHz: $\text{ST} = 2{,}5 \times 10^7 / (10^3)^2 = 25\ \text{s}$.</li>
    <li>Span 2 MHz’e daraltılırsa 1 kHz RBW ile süre $2{,}5\times 2\times10^6/10^6 = 5\ \text{s}$ olur; ölçüm süresi span ile doğru orantılıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: DANL ve ön yükselteç</h4>
  <ol>
    <li>Analizörün gürültü figürü ön yükselteçsiz 14 dB, ön yükselteçli 6 dB; RBW 10 kHz.</li>
    <li>Ön yükselteçsiz DANL: $-174 + 14 + 40 = -120\ \text{dBm}$.</li>
    <li>Ön yükselteçli DANL: $-174 + 6 + 40 = -128\ \text{dBm}$; 8 dB daha düşük taban.</li>
    <li>10 dB giriş zayıflatması açılırsa görüntülenen taban 10 dB yükselir; ancak büyük sinyalin yaratacağı harmonik bozulma azalır. Zayıf sinyal ararken zayıflatmayı düşük, güçlü sinyal ölçerken yüksek tutmak gerekir.</li>
  </ol>
</div>

<h3>Harmonikler, THD ve SFDR</h3>
<p>Doğrusal olmayan bir yükselteç veya üreteç, temel frekansın tam katlarında harmonik üretir. Bu harmoniklerin taşıyıcıya göre desibel cinsinden seviyesi dBc olarak yazılır. Toplam harmonik bozulma (THD), harmoniklerin taşıyıcıya göre gerilim oranlarının karesel toplamıdır. En büyük istenmeyen tepe ile taşıyıcı arasındaki fark ise spur-free dinamik aralığı (SFDR) verir.</p>

<div class="fcard">
  <span class="flabel">HARMONİK BOZULMA VE FAZ GÜRÜLTÜSÜ</span>
  <div class="fmath">$$\text{THD} \approx \sqrt{\left(\frac{V_2}{V_1}\right)^2 + \left(\frac{V_3}{V_1}\right)^2 + \cdots}, \qquad \text{SFDR} = P_{\text{taşıyıcı}} - P_{\text{en büyük spur}}$$</div>
  <p>Güç oranı dBc ise gerilim oranı $10^{\text{dBc}/20}$’dir. Taşıyıcı 0 dBm, ikinci harmonik $-40\ \text{dBm}$ ve üçüncü $-50\ \text{dBm}$ ise THD $=\sqrt{(10^{-40/20})^2+(10^{-50/20})^2} = \sqrt{10^{-4}+10^{-5}} \approx 1{,}05\%$ ve SFDR = 40 dB olur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Faz gürültüsü ve komşu kanal</h4>
  <ol>
    <li>1 GHz taşıyıcının 10 kHz ofsetinde faz gürültüsü $-100\ \text{dBc/Hz}$ ölçülüyor.</li>
    <li>1 kHz bant genişliğine düşen gürültü toplamı: $-100 + 10\log_{10}(1000) = -70\ \text{dBc}$.</li>
    <li>Taşıyıcı 0 dBm ise bu banttaki gürültü gücü $-70\ \text{dBm}$’dir.</li>
    <li>10 kHz ötede bir kanal varsa ve kanal filtresi 1 kHz genişlikteyse taşıyıcı sızması bu kanalda $-70\ \text{dBm}$ düzeyinde bir girişim oluşturur. Faz gürültüsü eğrisinin ofsetle değişimi, osilatörün kısa vadeli kararlılığını ve sistemin seçiciliğini belirler.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Ortalama alarak gürültü tabanının “aşağı indiğini” sanmak. İz ortalaması yalnızca gürültünün zaman içindeki dalgalanmasını azaltır; ortalama gürültü seviyesi aynı kalır. Gürültü tabanını gerçekten düşürmek için RBW’yi küçültmek, ön yükselteç kullanmak veya giriş zayıflatmasını azaltmak gerekir. Bir diğer yaygın hata, RBW’yi küçültüp tarama süresini artırmayı unutmaktır; yetersiz tarama süresi tepe genliklerini olduğundan düşük gösterir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir verici kartının 2. harmoniği ölçülürken spektrum analizörünün kendi 2. harmoniği ile karıştırıldığı fark edildi. Girişe 10 dB zayıflatıcı eklendiğinde ölçülen harmonik 10 dB değişmedi; bu, harmoniğin cihazın kendisinden değil DUT’tan geldiğini kanıtladı. Zayıflatıcı değişimine tepki vermeyen bir tepe genellikle analizörün iç bozulmasıdır.
</div>

<div class="key-grid">
  <div><strong>RBW</strong><span>Çözünürlük ve gürültü tabanı; 10× küçülme süreyi 100× artırır.</span></div>
  <div><strong>DANL</strong><span>−174 + NF + 10log(RBW); ön yükselteç tabanı düşürür.</span></div>
  <div><strong>Ortalama</strong><span>√N kadar pürüzsüzleştirir; ortalama seviyeyi değiştirmez.</span></div>
  <div><strong>THD / SFDR</strong><span>Harmoniklerin güç oranından gerilim oranına; SFDR en büyük spur farkı.</span></div>
</div>
`;
