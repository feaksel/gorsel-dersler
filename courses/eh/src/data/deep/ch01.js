export default String.raw`
<h3>Spektrumun okunması ve pasif dinleme</h3>
<p>Elektronik harbin ilk adımı <em>görmek</em>, yani pasif dinlemektir. Pasif bir alıcı hiçbir enerji yaymaz; bu yüzden kendini ele vermez ve genellikle radarın tespit menzilinin çok ötesinden sinyal alabilir. Bu bölümde bantların yayılma davranışını, SIGINT ailesini ve pasif alıcının menzil avantajını hesaplamayı öğreniyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Bu not açık literatür ve eğitim amaçlıdır. Gerçek yayıcı parametreleri, tehdit kütüphaneleri veya operasyonel tarifler içermez; kütüphane örnekleri kurgusaldır.
</div>

<h3>Bantlar ve yayılma</h3>
<p>IEEE radar bantları kabaca şöyledir: HF (3–30 MHz), VHF (30–300 MHz), UHF (0,3–1 GHz), L (1–2 GHz), S (2–4 GHz), C (4–8 GHz), X (8–12 GHz), Ku (12–18 GHz), K (18–27 GHz), Ka (27–40 GHz) ve V/W (40–110 GHz). Frekans yükseldikçe aynı anten boyutuyla daha dar hüzme ve daha yüksek çözünürlük elde edilir; bunun bedeli yağmur, yaprak ve atmosferik soğurmanın artmasıdır.</p>

<h3>Pasif alıcının menzil avantajı</h3>
<p>Monostatik radarın hedefi görebildiği en büyük menzil, radar denkleminden $R_{rad} = [P_t G_t G_r \lambda^2 \sigma / ((4\pi)^3 S_{min} L)]^{1/4}$ olur. Pasif bir ESM alıcısı ise radarın yaydığı sinyali tek yönlü dinler:</p>
<p>$$P_{esm} = \frac{P_t G_t G_e \lambda^2}{(4\pi)^2 R^2 L}, \qquad R_{esm} = \sqrt{\frac{P_t G_t G_e \lambda^2}{(4\pi)^2 S_{esm} L}}$$</p>
<p>Burada $S_{esm}$ alıcının eşdeğer hassasiyetidir. Menzil iki formülde farklı köklerle girdiği için pasif alıcı ideal koşullarda çok daha uzaktan duyar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Tipik menzil karşılaştırması</h4>
  <ol>
    <li>Varsayım: $P_t = 100\ \text{kW}$, $G_t = G_r = 30\ \text{dBi}$, $f = 10\ \text{GHz}$ ($\lambda = 0{,}03\ \text{m}$), $\sigma = 2\ \text{m}^2$, $L = 3\ \text{dB}$.</li>
    <li>Radar hassasiyeti $S_{min} = -110\ \text{dBm} = 10^{-14}\ \text{W}$ alınırsa:
    $R_{rad} = [10^5 \cdot 10^6 \cdot 9\times10^{-4} \cdot 2 / (1984{,}4 \cdot 10^{-14} \cdot 2)]^{1/4} \approx 46{,}2\ \text{km}$.</li>
    <li>ESM için $G_e = 0\ \text{dBi}$ ve $S_{esm} = -50\ \text{dBm} = 10^{-8}\ \text{W}$ alalım:
    $R_{esm} = \sqrt{10^5 \cdot 10^3 \cdot 1 \cdot 9\times10^{-4} / (157{,}9 \cdot 10^{-8} \cdot 2)} \approx 169\ \text{km}$.</li>
    <li>Oran $169/46{,}2 \approx 3{,}7$. Gerçekte ufuk çizgisi, tarama kaybı, bant genişliği ve anten yönelimi bu avantajı sınırlar.</li>
  </ol>
</div>

<h3>Çözümlü örnek 2: Yol kaybı ve dB hesabı</h3>
<p>Serbest uzay yol kaybı $\text{FSPL} = 32{,}44 + 20\log_{10} d_{km} + 20\log_{10} f_{MHz}$ dB’dir. $10\ \text{GHz}$ ve $10\ \text{km}$ için $\text{FSPL} = 32{,}44 + 20 + 20\log_{10}(10000) = 32{,}44 + 20 + 80 = 132{,}44\ \text{dB}$.</p>
<div class="worked">
  <h4>Çözüm</h4>
  <ol>
    <li>$f = 10\ \text{GHz} = 10\,000\ \text{MHz}$, $d = 10\ \text{km}$.</li>
    <li>$20\log_{10}(10\,000) = 80\ \text{dB}$ (hem menzil hem frekans terimi).</li>
    <li>Toplam $32{,}44 + 20 + 80 = 132{,}44\ \text{dB}$; çift yönlü radar yolunda bu iki kez uygulanır.</li>
  </ol>
</div>

<h3>Çözümlü örnek 3: PDW ve PRI’den PRF</h3>
<p>Kurgusal bir eğitim yayıcısının PRI’si $420\ \mu\text{s}$ ise $\text{PRF} = 1/PRI = 1/(420\times10^{-6}) \approx 2381\ \text{Hz}$. Bir saniyede yaklaşık 2381 darbe üretilir. Aynı akışta iki yayıcının darbeleri iç içe geçtiğinde, PRI tutarlılığı ve taşıyıcı frekansı kümeleri ayırmak için kullanılır.</p>
<div class="worked">
  <h4>Çözüm</h4>
  <ol>
    <li>$PRF = 1 / (420\times10^{-6}\ \text{s}) \approx 2381\ \text{Hz}$.</li>
    <li>Darbe genişliği $0{,}8\ \mu\text{s}$ ise görev çevrimi $D = 0{,}8/420 \approx 0{,}0019$ (%0,19).</li>
    <li>Tepe gücü 100 kW ise ortalama güç yalnızca $100\ \text{kW}\times0{,}0019 \approx 190\ \text{W}$ olur.</li>
  </ol>
</div>

<h3>İnterferometri ve AOA</h3>
<p>İki anten arasındaki $d$ tabanına gelen düzlem dalganın faz farkı $\Delta\varphi = 2\pi (d/\lambda)\sin\theta$ olur. $d$ büyüdükçe açı çözünürlüğü artar; ancak $|\Delta\varphi|$ ölçümü $2\pi$’ye sarıldığı için $d > \lambda/2$ olduğunda birden fazla açı çözümü (gratür lobları) ortaya çıkar. Çözüm: kısa ve uzun tabanları birlikte kullanmak veya daha küçük $d$ seçip çözünürlüğü çoklu sensörle telafi etmektir.</p>

<h3>Sık yapılan hata</h3>
<p><strong>Pasif alıcının “her zaman daha uzun menzilli” olduğunu sanmak.</strong> ESM avantajı tek yönlü yoldan gelir; ama alıcı gürültüsü, bant genişliği, tarama kaybı, polarizasyon uyumsuzluğu ve özellikle ufuk çizgisi bu avantajı kesebilir. Ayrıca radar yayın yapmayı keserse ESM hiçbir şey duyamaz.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> RWR ve ESM sistemlerinde en değerli kaynak yalnızca anlık darbe değil,<em> zamanca tutarlı kayıttır</em>. Aynı yayıcının dakikalar boyunca PRI, tarama ve frekans davranışını izlemek, tek bir darbeden çok daha güvenilir sınıflandırma sağlar. Kütüphane eşleştirmesinde tolerans ve belirsizlik açıkça raporlanmalıdır.
</div>
`;
