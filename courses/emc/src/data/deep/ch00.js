export default String.raw`
<h3>Gürültü neden bir “mühendislik disiplini”dir?</h3>
<p>Elektromanyetik uyumluluk (EMC), bir cihazın içinde bulunduğu elektromanyetik ortamda <em>kendi görevini doğru yapması</em> ve aynı ortamdaki başka cihazlara <em>dayanılmaz girişim vermemesi</em> olarak tanımlanır. Bu tanım iki ayrı mühendislik yönünü aynı sözleşmede birleştirir: cihazın dışarıya verdiği istenmeyen enerjiyi sınırlayan <strong>emisyon</strong> ve dışarıdan gelen enerjiye karşı çalışmasını koruyan <strong>bağışıklık (immunity)</strong>. İkisinin arasında kalan <strong>EMI</strong> ise bir bozulmanın adıdır; kaynak, kuplaj yolu ve kurban cihazdan oluşan üçlünün sonucudur.</p>
<p>Bu dersin en önemli alışkanlığı şudur: gürültüyü soyut bir “kötü şey” olarak değil, <strong>izlenebilir bir enerji akışı</strong> olarak düşünmek. Her gürültünün bir kaynağı, bir frekans içeriği, bir yayılma yolu ve bir kurbanı vardır. Bu zincirin herhangi bir halkasını zayıflatmak girişimi azaltır; en ucuz ve kalıcı müdahale çoğu zaman kaynağı susturmaktır.</p>

<div class="key-grid">
  <div><strong>Emisyon</strong><span>Cihazın iletim veya ışıma yoluyla dışarı verdiği istenmeyen RF enerjisi.</span></div>
  <div><strong>Bağışıklık (EMS)</strong><span>Cihazın dış alan, darbe ve iletim gürültüsüne karşı çalışmasını sürdürmesi.</span></div>
  <div><strong>EMI</strong><span>Kaynak–yol–kurban üçlüsünde ortaya çıkan bozulma ve girişim.</span></div>
  <div><strong>EMC</strong><span>Emisyon ve bağışıklığın birlikte sağlandığı tasarım hedefi.</span></div>
</div>

<h3>Frekans ve ölçek: gürültünün karakteri</h3>
<p>Bir elektromanyetik dalganın boşluktaki dalga boyu $\lambda = c / f$ bağıntısıyla verilir; burada $c \approx 2{,}998\times10^{8}\ \text{m/s}$ ve pratikte $c \approx 3\times10^{8}\ \text{m/s}$ alınır. Frekans megahertz cinsinden yazıldığında kısa yol:</p>
$$ \lambda[\text{m}] = \frac{300}{f[\text{MHz}]} $$
<p>Bu ölçek, gürültünün nasıl davranacağını belirler. 50 Hz’lik şebeke akımının dalga boyu 6.000 km’dir; bu frekansta bir devre elemanı dalga boyunun trilyonda biri kadardır ve sistem toplu (lumped) devre gibi davranır. 100 MHz’de dalga boyu 3 m’ye, 2,4 GHz’de 12,5 cm’ye iner. Artık bir kablo, bir PCB izi, bir havalandırma yarığı veya bir konektör pimi dalga boyuyla kıyaslanabilir bir <strong>anten</strong> haline gelir.</p>
<p>Yakın alan ile uzak alan arasındaki sınır yaklaşık $\lambda/(2\pi)$’dir. 30 MHz’de bu sınır yaklaşık 1,59 m’dir: kaynaktan bu mesafeden yakın olan bölgede elektrik ve manyetik alanlar ayrı ayrı baskın olabilir; uzak alanda ise düzlem dalga yaklaşımı geçerlidir ve $E/H \approx 377\ \Omega$ olur.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — Üç frekansın ölçeği</h4>
  <ol>
    <li>50 Hz için: $\lambda = 3\times10^{8}/50 = 6\times10^{6}\ \text{m} = 6.000\ \text{km}$.</li>
    <li>100 MHz için: $\lambda = 300/100 = 3\ \text{m}$. Yakın alan sınırı $\lambda/(2\pi) \approx 3/6{,}283 \approx 0{,}48\ \text{m}$.</li>
    <li>2,4 GHz için: $\lambda = 300/2400 = 0{,}125\ \text{m} = 12{,}5\ \text{cm}$. Yakın alan sınırı $\approx 2\ \text{cm}$.</li>
  </ol>
</div>

<h3>Desibel: oranların toplanabilir dili</h3>
<p>EMC’de kazanç, kayıp, limit ve marj hep desibel cinsinden konuşulur. Desibel bir birim değil, <strong>iki büyüklüğün oranının logaritmasıdır</strong>:</p>
$$ L_{\text{güç}} = 10\log_{10}\frac{P_2}{P_1}\ \text{dB}, \qquad L_{\text{gerilim}} = 20\log_{10}\frac{V_2}{V_1}\ \text{dB} $$
<p>Güçte 10 dB on kat, gerilimde 20 dB on kat demektir. Gerilimde +6 dB yaklaşık iki kat, +20 dB on kat, +40 dB yüz kat olur. Emisyon ölçümlerinde mutlak seviyeler için özel referanslar kullanılır: $1\ \mu\text{V}$ referanslı $dB\mu V$ ve $1\ \mu\text{V/m}$ referanslı $dB\mu V/m$. İletim ölçümleri $dB\mu V$, ışıma ölçümleri $dB\mu V/m$ birimindedir. Sık yapılan bir hata, güçteki 10 ile gerilimdeki 20 çarpanını karıştırmaktır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — dBµV dönüşümü ve marj</h4>
  <ol>
    <li>$1\ \text{mV} = 1000\ \mu\text{V}$ gerilim: $20\log_{10}(1000/1) = 20\times3 = 60\ dB\mu V$.</li>
    <li>$48\ dB\mu V$ bir ölçüm: $V = 10^{-6}\times10^{48/20} = 10^{-6}\times251{,}2 \approx 251\ \mu\text{V}$.</li>
    <li>Limit $56\ dB\mu V$, ölçüm $48\ dB\mu V$ ise marj $56-48 = 8\ \text{dB}$’dir; 6 dB hedefinin üzerindedir.</li>
  </ol>
</div>

<h3>Gürültü bütçesi: eşik değil, muhasebe</h3>
<p>Başarılı bir EMC tasarımı “biraz daha filtre ekleyelim” demez; <strong>bütçe</strong> kurar. Kaynağın ürettiği seviyeden başlanır, kuplaj yolunun kaybı ve filtrenin/ekranın bastırması desibel cinsinden toplanır, sonuç standart limitiyle ve emniyet payıyla karşılaştırılır:</p>
$$ L_{\text{varış}} = L_{\text{kaynak}} - L_{\text{yol}} - L_{\text{bastırma}}, \qquad \text{marj} = L_{\text{limit}} - L_{\text{varış}} $$
<p>Hedef marj tipik olarak 6 dB’dir; çünkü üretim toleransları, kablo yönlendirmesi, sıcaklık, farklı numuneler ve ölçüm belirsizliği sonucu birkaç desibel kaydırabilir. Bütçeyi tablolaştırmak, hangi adımın ne kadar kazandırdığını görünür kılar ve ekip içinde ortak bir dil kurar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — Basit bir bütçe</h4>
  <ol>
    <li>Kaynak emisyonu: $64\ dB\mu V$. Kuplaj yolu kaybı: $22\ \text{dB}$. Filtre ve ekran bastırması: $18\ \text{dB}$.</li>
    <li>Varış seviyesi: $64 - 22 - 18 = 24\ dB\mu V$.</li>
    <li>Limit $46\ dB\mu V$ ise marj: $46 - 24 = 22\ \text{dB}$. Bu, 6 dB hedefinin çok üzerindedir.</li>
    <li>Filtre sökülürse seviye $42\ dB\mu V$’ye çıkar, marj yalnızca $4\ \text{dB}$ kalır ve üretim saçılmasıyla limit aşılabilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Cihaz metal kutuda, artık EMC tamam” varsayımı. Kutu açıklıkları, kapak dikişleri ve içeri giren kablolar ekranı büyük ölçüde etkisiz bırakabilir. Ayrıca düşük frekanslı manyetik alan metal gövdeyi kolayca geçer. Ekranlama yalnızca elektrik alanı ve yeterince kalın/iletken yüzeylerde yüksek frekansı zayıflatır; kablaj ve topraklama olmadan tek başına yeterli değildir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir sorunu ilk gördüğünüzde “hangi frekansta, hangi modda (ortak/diferansiyel), hangi yoldan?” sorularını sırayla sorun. Frekansı bilmeden filtre seçmek, modu bilmeden ferrit takmak neredeyse her zaman boşa emektir. Ölçüm kayıtlarında bu üç bilgiyi (frekans, mod, düzenek) birlikte tutun.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>IEC 60050-161, <em>International Electrotechnical Vocabulary — Electromagnetic compatibility</em> (EMC terimleri).</li>
  <li>CISPR 16-1-1 / CISPR 16-1-2, ölçüm alıcıları ve yardımcı düzenekler.</li>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley (temel kavramlar, dB ve bütçe).</li>
  <li>Clayton R. Paul, <em>Introduction to Electromagnetic Compatibility</em>, Wiley.</li>
</ul>
`;