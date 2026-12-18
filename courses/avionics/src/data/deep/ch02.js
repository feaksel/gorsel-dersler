export default String.raw`
<h3>1. İletken: bakır, alaşım ve kaplama</h3>
<p>Havacılık kablosunda iletken genellikle <strong>çok telli (stranded)</strong> bakırdır; çünkü ince teller bükülmeye ve titreşime tek bir kalın telden çok daha dayanıklıdır. İki ana iletken malzemesi vardır:</p>
<ul>
  <li><strong>Kaplamasız/yumuşak bakır (soft annealed copper):</strong> en yüksek iletkenlik, düşük maliyet; ancak çekme dayanımı ve yorulma direnci sınırlıdır.</li>
  <li><strong>Yüksek mukavemetli bakır alaşımı (HSCA):</strong> genellikle kadmiyum-bakır veya benzeri alaşımlar; daha yüksek çekme dayanımı ve yorulma direnci sağlar. 24 AWG ve daha ince krimpli bağlantılarda özellikle tercih edilir.</li>
</ul>
<p>Yüzey kaplaması, hem oksidasyonu önler hem de sıcaklık ve temas direnci hedefini belirler:</p>
<table>
  <thead><tr><th>Kaplama</th><th>Tipik sıcaklık sınıfı</th><th>Güçlü yönü</th><th>Dikkat</th></tr></thead>
  <tbody>
    <tr><td>Kalay (Sn)</td><td>150 °C</td><td>Ekonomik, iyi lehimlenebilirlik</td><td>Yüksek sıcaklıkta oksidasyon; çok ince tellerde yorulma sınırı</td></tr>
    <tr><td>Gümüş (Ag)</td><td>200 °C</td><td>Çok düşük temas direnci, iyi iletkenlik</td><td>Kükürtlü ortamda kararma; tarnishing kontrolü</td></tr>
    <tr><td>Nikel (Ni)</td><td>200–260 °C</td><td>Yüksek sıcaklık, aşınma ve oksidasyon direnci</td><td>Daha yüksek özdirenç; lehimlenebilirlik daha zor</td></tr>
  </tbody>
</table>
<p><strong>AS22759 / MIL-W-22759</strong> ailesi, floropolimer yalıtımlı tek iletkenli havacılık kablolarının ana standardıdır. Örnekler:</p>
<table>
  <thead><tr><th>Parça</th><th>Yalıtım</th><th>İletken</th><th>Gerilim</th><th>Sıcaklık</th></tr></thead>
  <tbody>
    <tr><td>M22759/11</td><td>Ekstrüde PTFE, orta cidar</td><td>Gümüş kaplı bakır</td><td>600 V</td><td>200 °C</td></tr>
    <tr><td>M22759/12</td><td>Ekstrüde PTFE, orta cidar</td><td>Nikel kaplı bakır</td><td>600 V</td><td>260 °C</td></tr>
    <tr><td>M22759/16</td><td>Ekstrüde ETFE, orta cidar</td><td>Kalay kaplı bakır</td><td>600 V</td><td>150 °C</td></tr>
    <tr><td>M22759/32</td><td>Çapraz bağlı modifiye ETFE, hafif</td><td>Kalay kaplı bakır</td><td>600 V</td><td>150 °C</td></tr>
    <tr><td>M22759/33</td><td>Çapraz bağlı modifiye ETFE, hafif</td><td>Gümüş kaplı HSCA</td><td>600 V</td><td>200 °C</td></tr>
    <tr><td>M22759/86</td><td>PTFE/poliimid/PTFE bant</td><td>Gümüş kaplı bakır</td><td>600 V</td><td>200 °C</td></tr>
  </tbody>
</table>
<p>Bu tablo yalnızca tipik örneklerdir; her slant sheet (detay spesifikasyonu) kendi kesit, cidar, gerilim ve sıcaklık değerlerine sahiptir.</p>

<h3>2. AWG, kesit ve ağırlık</h3>
<div class="fcard"><span class="flabel">AWG ÇAPI</span><div class="fmath">$$d_{\text{mm}}=0{,}127\times 92^{\frac{36-\text{AWG}}{39}}$$</div><p>Örnek: 24 AWG için $d\approx0{,}511\ \text{mm}$, 12 AWG için $d\approx2{,}05\ \text{mm}$. Kesit $\pi d^2/4$ ile hesaplanır. AWG 3 azaldıkça direnç yarıya, ağırlık iki katına yaklaşır; AWG 10 azaldıkça direnç yaklaşık onda bire düşer.</p></div>
<p>Havacılıkta yaygın kesitler 26–8 AWG arasıdır. 22–26 AWG sinyal ve düşük güçlü hatlar; 20–16 AWG orta güç; 12–8 AWG ve üzeri güç dağıtımı içindir. 24 AWG ve daha ince krimpli bağlantılarda yüksek mukavemetli iletken kullanımı birçok yüksek güvenilirlik standardında beklenir.</p>

<h3>3. Yalıtım aileleri ve seçim ölçütleri</h3>
<table>
  <thead><tr><th>Malzeme</th><th>Tipik sıcaklık</th><th>Artı</th><th>Eksi / dikkat</th></tr></thead>
  <tbody>
    <tr><td>PVC</td><td>~70–105 °C</td><td>Ucuz, esnek, kolay işlenir</td><td>Alev/duman ve sıcaklık sınırları; havacılık uçuş kablajında yaygın değil</td></tr>
    <tr><td>PTFE (Teflon)</td><td>200–260 °C</td><td>Kimyasal direnç, düşük dielektrik kayıp, geniş sıcaklık aralığı</td><td>Soğuk akma (cold flow), ağırlık, işleme özeni</td></tr>
    <tr><td>ETFE / XL-ETFE</td><td>150–200 °C</td><td>Hafif, esnek, aşınmaya dirençli, ince cidar</td><td>Yüksek sıcaklıkta PTFE kadar geniş aralık sunmaz</td></tr>
    <tr><td>Poliimid (Kapton) film</td><td>~240 °C sınıfı</td><td>Çok ince, hafif, yüksek sıcaklık</td><td>Nem + hasar ile <strong>arc tracking</strong> riski; kırılganlık; mekanik koruma ihtiyacı</td></tr>
    <tr><td>PTFE/poliimid kompozit (TKT)</td><td>200–260 °C</td><td>Hafiflik + dış PTFE koruması</td><td>Maliyet; üretici onayı ve doğru sıyırma</td></tr>
  </tbody>
</table>

<h3>4. Akım derating: dört etkeni birlikte düşün</h3>
<p>Serbest havada tek bir telin izin verdiği akım, gerçek kurulumda olduğu gibi kullanılamaz. Genel yaklaşım:</p>
<div class="fcard"><span class="flabel">TASARIM AKIMI</span><div class="fmath">$$I_{\text{tasarım}}\le I_{\text{base}}\cdot k_{\text{sıcaklık}}\cdot k_{\text{demet}}\cdot k_{\text{irtifa}}\cdot k_{\text{güvenlik}}$$</div><p>Faktörlerin tam değerleri SAE AS50881 ve ilgili kablo verisinden alınır. Bir gösterge olarak: 32 telli tam yüklü demette toplam derating <span class="inline-math">$0{,}28$</span> mertebesine kadar düşebilir; 60.000 ft’de ısı atma belirgin biçimde azalır.</p></div>

<h3>5. Alev, duman, toksisite ve vakum</h3>
<ul>
  <li><strong>FAR 25.853</strong> (ve büyük ölçüde karşılığı olan ABD/AB testleri): kablo yalıtımı ve kabin içi malzemeler için alev yayılımı, duman yoğunluğu ve toksik gaz gereksinimleri.</li>
  <li><strong>ASTM E595:</strong> 125 °C ve &lt;7×10⁻³ Pa vakumda 24 saat. TML (toplam kütle kaybı) ve CVCM (yoğuşabilen uçucu madde) ölçülür. Yaygın uzay tarama eşiği <strong>TML ≤ %1,0 ve CVCM ≤ %0,10</strong>’dur; NASA-STD-6016C’de TML değerlendirmesinde su geri kazanımı (WVR) düşülür ve kritik yüzeyler için daha sıkı sınırlar uygulanır.</li>
  <li><strong>ECSS-Q-ST-70-02:</strong> Avrupa uzay uygulamalarında eşdeğer mikro-VCM outgassing testi; sıklıkla RML &lt; %1,0 ve CVCM &lt; %0,10 istenir.</li>
  <li><strong>Kalay fısı (tin whisker):</strong> saf kalay kaplamalar uzay ve yüksek güvenilirlikli elektronikte istenmeyen metal fısıları oluşturabilir; kaplama sistemleri ilgili standartlara (ör. JESD201 / GEIA-STD-0005-2) göre değerlendirilir.</li>
</ul>

<div class="worked">
  <h4>Neden Kapton dersi hâlâ önemli?</h4>
  <p>Poliimid film, ince et kalınlığıyla mükemmel bir dielektrik ve sıcaklık dayanımı sunar. Ancak nem, mekanik hasar ve kirlilikle birleştiğinde yüzeyde iletken karbon yolları oluşabilir; düşük enerjili, kesintili arklar bu yolu izleyerek yayılabilir (wet arc tracking). Bu, devre kesicinin hemen açmadığı “sessiz” bir yangın kaynağıdır. Bu yüzden modern tasarımda yalıtım seçimi; kaplama, güzergâh, ayrım, aşırı akım koruması, ark algılama ve muayene ile birlikte değerlendirilir.</p>
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir kabloyu değiştirirken yalnızca AWG’ye bakmak yetmez: aynı kesitte farklı yalıtım (150 °C ETFE yerine 200 °C XL-ETFE), farklı iletken (bakır yerine HSCA) ve farklı kaplama (kalay yerine gümüş/nikel) olabilir. Parça numarasının tamamı ve onaylı eşdeğer listesi kontrol edilmelidir.
</div>
`;
