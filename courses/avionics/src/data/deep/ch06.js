export default String.raw`
<h3>1. Harness bir veri yapısıdır: şema, kablo listesi, formboard</h3>
<p>Harness üretimi üç belge katmanıyla başlar:</p>
<ul>
  <li><strong>Sistem şeması:</strong> hangi ekipman hangi ekipmana, hangi sinyalle bağlanır.</li>
  <li><strong>Kablo listesi (wire list / from-to list):</strong> her iletken için kaynak konnektör/pim, hedef konnektör/pim, sinyal adı, kablo parça numarası, AWG, renk/çizgi kodu, boy, ekran ve sonlandırma bilgisi.</li>
  <li><strong>Formboard / nailboard:</strong> harnessın gerçek boyutlu, düz zeminde kurulduğu üretim şablonu. Konnektör konumları, dal noktaları, tellerin güzergâhı, etiket yerleri ve kontrol noktaları burada belirlenir.</li>
</ul>
<p>Formboard üzerinde teller doğal güzergâhlarında, gerginlik yapmadan serilir. Dallanma noktalarında teller uygun yarıçapla ayrılır; keskin dönüş veya çaprazlama yapılmaz. Konnektörler doğru yönde sabitlenir; etiketler daha bu aşamada yerleştirilir.</p>

<h3>2. Demet çapı, doluluk ve ağırlık</h3>
<p>Bir demetin dış çapı, tellerin dış çapları ve doluluk oranıyla yaklaşık olarak hesaplanır:</p>
<div class="fcard"><span class="flabel">DEMET ÇAPI (YAKLAŞIK)</span><div class="fmath">$$D_{\text{çekirdek}}\approx\sqrt{\frac{\sum_i d_i^2}{f}},\qquad D_{\text{demet}}\approx D_{\text{çekirdek}}+2t_{\text{kılıf/bağ}}$$</div><p>$d_i$ her bir telin dış çapı, $f$ doluluk oranıdır (kılıfsız/gevşek demette ~0,65–0,75; kılıflı veya boru içinde daha düşük). Kaba hesap için $D\approx1{,}1\sqrt{\sum d_i^2}$ kullanılabilir; kesin değer formboard ve numune ile doğrulanır.</p></div>
<p><strong>Doluluk oranı</strong> çok yükselirse demet sertleşir, bükülmesi zorlaşır ve montaj sırasında yalıtım zorlanır. Çok düşük tutulursa demet gereksiz kalın ve ağır olur, teller birbirine sürtünür.</p>

<h3>3. Bükülme yarıçapı: NASA-STD-8739.4A Tablo 7-1</h3>
<table>
  <thead><tr><th>Tel / harness türü</th><th>Optimum</th><th>Minimum</th></tr></thead>
  <tbody>
    <tr><td>Tek koaksiyel kablo</td><td>10 × OD</td><td>6 × OD</td></tr>
    <tr><td>Poliimid (Kapton) yalıtımlı tel</td><td>15 × OD</td><td>10 × OD</td></tr>
    <tr><td>Koaksiyel veya 8 AWG ve daha kalın tel içeren harness</td><td>10 × OD</td><td>6 × OD</td></tr>
    <tr><td>10 AWG ve daha ince, koaksiyelsiz tel içeren harness</td><td>10 × OD</td><td>3 × OD</td></tr>
    <tr><td>Poliimid yalıtımlı tel içeren harness</td><td>15 × OD</td><td>10 × OD</td></tr>
  </tbody>
</table>
<p>Bu değerler <em>kurulu</em> harnessın kalıcı bükülmeleri içindir. Tasarımda minimum değil, optimum değere yaklaşmak hedeflenir; kablo üreticisinin verdiği daha sıkı sınır varsa o esas alınır.</p>

<h3>4. Güzergâh, ayırma, kenetleme ve aşınma</h3>
<ul>
  <li><strong>Ayırma:</strong> güç, düşük seviyeli analog, yüksek hızlı dijital, RF ve piroteknik hatlar birbirinden ayrılır. Zorunlu yakınlıkta mesafe, yönlendirme, ekranlama ve filtreleme değerlendirilir.</li>
  <li><strong>Kenetleme:</strong> demet, yapıya yeterince sık aralıkla ve yumuşak tamponla bağlanır. Kenet çapı yanlışsa kablo ezilir; çok bolsa titreşimde hareket eder. Aralık; titreşim bölgesi, demet kütlesi ve onaylı kılavuza göre belirlenir (pratikte 150–300 mm mertebesi yaygın olmakla birlikte nihai değer çizimdedir).</li>
  <li><strong>Koruma:</strong> keskin kenarlar, vida dişleri, kapı menteşeleri ve sıcak yüzeyler; örgü, spiral, conduit veya yönlendirme ile korunur.</li>
  <li><strong>Damlama halkası (drip loop):</strong> sıvı birikme bölgelerinde suyun konnektöre doğru yürümesini engeller.</li>
  <li><strong>Servis payı:</strong> konnektörün takılıp çıkarılabilmesi ve titreşimde zorlanmaması için yeterli uzunluk bırakılır; ancak aşırı uzunluk sarkma ve sürtünme yaratır.</li>
</ul>

<h3>5. Etiketleme ve izlenebilirlik</h3>
<p>Havacılıkta tel kimliği genellikle <strong>MIL-STD-681</strong> renk/çizgi sistemine göre yapılır; ek olarak kalıcı baskı, sleeve veya etiket kullanılabilir. Etiketler:</p>
<ul>
  <li>ısıya, sıvılara, yakıta ve aşınmaya dayanıklı olmalı,</li>
  <li>kablo boyunu ve esnekliğini değiştirmemeli,</li>
  <li>her iki uçtan kolay okunabilmeli,</li>
  <li>parça/konnektör kimliğini ve gerekiyorsa seri numarasını taşımalıdır.</li>
</ul>
<p>Üretim kayıtlarında malzeme lotu, kullanılan alet/kalibrasyon, krimp ayarı, test sonuçları ve operatör bilgisi izlenir. Değişiklik yalnızca onaylı değişiklik emriyle yapılır; as-built (üretildiği gibi) kayıt güncellenir.</p>

<h3>6. Lay (büküm) uzunluğu</h3>
<p>NASA-STD-8739.4A, saydam olmayan demetlerde tellerin düzgün sarılmasını ve katmanların büküm adımının (lay length) harness dış çapının <strong>8–16 katı</strong> arasında olmasını ister. Bu, tellerin açılmasını ve gerginlik birikmesini önler. Büküm yönü (tek yönlü veya karşı sarımlı) tasarıma bağlıdır; ancak hiçbir telde kalıcı burulma kalmamalıdır.</p>

<div class="callout field">
  <strong>Sahada not.</strong> Harness üretiminde en sık görülen hatalar genellikle elektriksel değil geometriktir: yanlış uzunluk, ters konnektör yönü, yanlış dal açısı, dar bükülme, etiketlerin ters yerleşimi. Formboard ve kablo listesi üzerinde yapılan dikkatli bir ön kontrol, test aşamasında saatler kaybettiren sökme-takma işlemlerini önler.
</div>
`;
