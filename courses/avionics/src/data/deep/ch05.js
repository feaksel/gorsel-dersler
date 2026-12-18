export default String.raw`
<h3>1. Korumalı kablonun katmanları</h3>
<p>Bir koaksiyel, twinax, triax veya quadrax kablo iç içe geçmiş katmanlardan oluşur. Tipik bir koaksiyelde:</p>
<ol>
  <li><strong>İç iletken:</strong> tek telli veya çok telli; yüksek frekansta deri etkisi nedeniyle yüzey iletkenliği ve kaplama önemlidir.</li>
  <li><strong>Dielektrik:</strong> PTFE, FEP, PFA veya ePTFE; empedansı ve kaybı belirler.</li>
  <li><strong>İç ekran:</strong> örgü, folyo veya hem folyo hem örgü; dönüş akımı ve EMI kalkanı.</li>
  <li><strong>Dış kılıf:</strong> aşınma, sıvı, alev ve çevre koruması.</li>
</ol>
<p>Twinax iki simetrik iç iletken, quadrax ise dört iletkenli çift yapı taşır. Havacılıkta 1553 twinax’ı yaklaşık 78 Ω, Ethernet/AFDX quadrax’ı 100 Ω empedanslıdır.</p>

<h3>2. Sıyırma ve uç hazırlama</h3>
<ul>
  <li>Kılıf, ekran ve dielektrik <strong>kontak ve arka kapak çizimine göre</strong> kademeli soyulur; boylar üretici talimatından alınır.</li>
  <li>İç iletkene çentik atmak, çekme altında çatlağa yol açar. İnce koaksiyellerde lazer veya kontrollü termal sıyırma tercih edilir.</li>
  <li>PTFE soğuk akma yapar; sıkı kelepçe veya yanlış bıçak derinliği dielektriği ezebilir.</li>
  <li>Örgü tellerinin dağılması, bir kısmının kesilmesi veya iç iletkene temas etmesi kabul edilemez.</li>
  <li>Folyo ekran varsa drain wire (drenaj teli) genellikle bir <em>sinyal pimi</em> değil, arka kapak/ekran yolu bağlantısıdır; tasarımda nereye bağlanacağı açıkça bellidir.</li>
</ul>

<h3>3. Ekran sonlandırma: 360° kuralı</h3>
<p>Ekranın performansı, <strong>transfer empedansı</strong> <span class="inline-math">$Z_t$</span> ile ifade edilir: ekran üzerindeki birim uzunluk akımının iç iletkende oluşturduğu gerilim.</p>
<div class="fcard"><span class="flabel">TRANSFER EMPEDANSI</span><div class="fmath">$$Z_t=\frac{V_{\text{iç}}/\ell}{I_{\text{ekran}}}\quad[\Omega/\text{m}]\qquad\Longrightarrow\qquad \text{küçük } Z_t=\text{iyi ekran}$$</div><p>Ekranın kablo boyunca iyi olması yetmez; sonlandırma noktasındaki ek empedans toplam performansı belirler.</p></div>
<table>
  <thead><tr><th>Sonlandırma</th><th>DC süreklilik</th><th>Yüksek frekans</th><th>Değerlendirme</th></tr></thead>
  <tbody>
    <tr><td>Pigtail (tek tel)</td><td>İyi görünür</td><td>Yaklaşık 1 nH/mm endüktans; 25 mm’de 100 MHz’de ~16 Ω</td><td>Yüksek frekansta zayıf; 30–40 dB kayıp bildirilir</td></tr>
    <tr><td>360° arka kapak / kelepçe</td><td>Miliohm mertebesi</td><td>Düşük empedans, kesintisiz çevresel temas</td><td>Havacılık standardı; yıldırım/HIRF için de en iyi</td></tr>
    <tr><td>Konik yüzey + banding</td><td>Miliohm mertebesi</td><td>İyi; montaj kalitesine duyarlı</td><td>Doğru boy banding ve temiz yüzey şartıyla yaygın</td></tr>
  </tbody>
</table>
<p>Ekran topraklaması devre tasarımına bağlıdır: düşük frekanslı analog sinyallerde tek uçlu topraklama toprak döngülerini önleyebilir; dijital, geniş bantlı, yüksek frekanslı ve yıldırım/HIRF tehdidi altındaki hatlarda genellikle iki uç da 360° bağlanır. Çift ekran (iç ve dış) varsa iç ekran sinyal referansına, dış ekran gövdeye bağlanabilir; bu karar mutlaka EMC planında belgelenir.</p>

<h3>4. Arka kapak, conta ve zorlanma giderme</h3>
<p>Arka kapak (backshell) dört iş yapar:</p>
<ol>
  <li>Ekranı 360° gövdeye bağlar.</li>
  <li>Kabloyu mekanik olarak kavrar; çekme/eğilme yükünü kontaklardan uzak tutar.</li>
  <li>Conta, grommet ve botlarla çevresel sızdırmazlık sağlar.</li>
  <li>Doğru çıkış açısıyla (düz, 45°, 90°) güzergâhı yönlendirir.</li>
</ol>
<p>Kullanılmayan kontak yuvaları <strong>kör tıkaç</strong>, boş kablo geçişleri sızdırmazlık tapası ile kapatılır. Tork değerleri çizimde/üretici verisinde belirtilir; tork anahtarı kalibre edilmiş olmalıdır. Gerekli yerlerde emniyet teli (lockwire) veya kilit mekanizması kullanılır. Kablo çıkışında yumuşak bir kavis bırakılır; bu, montaj ve titreşim sırasında gerilme yaratacak sert bir dirseği önler.</p>

<h3>5. Isı ile büzüşen borular ve koruma</h3>
<ul>
  <li><strong>Isı ile büzüşen boru:</strong> 2:1 veya 3:1 büzülme; ek yeri, lehim kovanı, ekran geçişi ve kablo gövdesi koruması. Yapışkanlı tipler sızdırmazlık sağlar.</li>
  <li><strong>Lehim kovanı (solder sleeve):</strong> ekran sonlandırmada yaygın; kontrollü ısı ile hem lehim hem yalıtım sağlar. Isıya duyarlı yalıtımlarda dikkat ve test gerekir.</li>
  <li><strong>Bot ve geçiş kılıfları:</strong> konnektör arkasında esneme ve sızdırmazlık.</li>
  <li><strong>Örgü / spiral / conduit:</strong> aşınma, keskin kenar ve sıcak yüzey koruması.</li>
</ul>
<p>Isı tabancası sıcaklığı ve süresi, malzemenin kürlenme/sıcaklık sınırına göre ayarlanır. Aşırı ısı, sadece görünen yüzeyi değil komşu kabloların yalıtımını da sessizce bozabilir.</p>

<div class="callout field">
  <strong>Sahada not.</strong> Ekran bağlantısını “süreklilik ölçüyorum, 0 Ω” diye onaylamak yeterli değildir. Yüksek frekansta belirleyici olan endüktanstır. Doğru bağlantı, ekranın gövdeye çevresel (360°) ve kısa yoldan temas ettiği bağlantıdır.
</div>
`;
