export default String.raw`
<h3>1. Titreşim, şok ve yorulma</h3>
<p>Uçakta titreşim dört ana kaynaktan gelir: motor/rotor dönüşü (periyodik), aerodinamik türbülans ve akış (rastgele), iniş/kalkış ve patlama gibi geçici şoklar, silah veya fırlatma kaynaklı yüksek şoklar. Kablaj bu hareketlere iki şekilde zarar görür:</p>
<ul>
  <li><strong>Yorulma:</strong> Sabitleme noktaları arasında kalan serbest kablo segmentleri rezonansa girerse eğilme gerilmesi artar. Özellikle kenet çıkışlarındaki keskin geçişler ve konnektör arkasındaki desteksiz teller yorulur.</li>
  <li><strong>Aşınma (chafing):</strong> İki kablo veya kablo ile yapı/kenet arasında bağıl hareket, yalıtımı ince ince aşındırır. İlk arıza belirtisi genellikle kesintili kısa devre veya yalıtım direnci düşüşüdür.</li>
</ul>
<p>Kontaklarda ise küçük genlikli titreşim, temas yüzeylerinde <strong>fretting korozyonu</strong> oluşturur: metal yüzeyler sürekli sürtünüp oksitlenir, temas direnci artar, sonunda açık devre görülür. Bu yüzden 38999 Seri III gibi kendinden kilitlemeli konektörler ve altın kaplı kontaklar tercih edilir.</p>
<p><strong>RTCA DO-160G Bölüm 8</strong> (titreşim) uçak tipi ve kurulum bölgesine göre sinüs ve rastgele titreşim profilleri tanımlar. İlgili kategori (S, R, U, U2, H, Z gibi) kurulum yerine göre seçilir; test süresi ve seviyeleri kategoriye bağlıdır.</p>

<h3>2. Yükseklik, basınç ve korona</h3>
<p>Basınç yükseldikçe (irtifa arttıkça) havanın yoğunluğu ve dielektrik dayanımı düşer. Aşağıdaki basınç değerleri yaklaşık standart atmosfer değerleridir:</p>
<table>
  <thead><tr><th>İrtifa</th><th>Yaklaşık basınç</th><th>Etki</th></tr></thead>
  <tbody>
    <tr><td>Deniz seviyesi</td><td>101,3 kPa</td><td>Referans</td></tr>
    <tr><td>20.000 ft</td><td>~46,6 kPa</td><td>Isı atma azalır; ilk yükseklik derating’i belirginleşir</td></tr>
    <tr><td>50.000 ft</td><td>~11,6 kPa</td><td>Korona/PD riski artar; konveksiyon zayıflar</td></tr>
    <tr><td>60.000 ft</td><td>~7,2 kPa</td><td>Havacılık yüksek irtifa kablajında kritik bölge</td></tr>
    <tr><td>70.000 ft</td><td>~4,4 kPa</td><td>Yüksek gerilimli konnektörlerde özel tasarım gerekir</td></tr>
  </tbody>
</table>
<p><strong>Korona (partial discharge):</strong> Yüksek gerilim altında hava boşluklarında oluşan yerel, sessiz kıvılcımlardır. Zamanla yalıtımı ve metal yüzeyleri aşındırır. Önlem: daha büyük hava aralığı ve yüzey kaçak yolu, yuvarlatılmış iletken uçları, boşluksuz potting/sızdırmazlık, uygun konnektör seçimi ve kısmi boşalma testi.</p>
<p>Basınç düşüşü <strong>termal derating</strong>’i de etkiler: hava yoğunluğu azaldığı için iletken çevresindeki doğal konveksiyon zayıflar; aynı akım daha yüksek sıcaklık artışına yol açar. 60.000 ft’de bir telin izin verdiği akım, deniz seviyesine göre belirgin biçimde düşer.</p>

<h3>3. Isıl döngü, nem, tuz ve akışkanlar</h3>
<ul>
  <li><strong>Isıl döngü:</strong> Farklı malzemelerin genleşme katsayıları (CTE) uyuşmadığında krimp bölgeleri, lehimler, potlama ve sızdırmazlık yüzeyleri yorulur. Kablolar gergin bağlanırsa sıcaklıkla boy değişimi kontaklara kuvvet uygular.</li>
  <li><strong>Nem ve yoğuşma:</strong> Soğuk uçuş sonrası sıcak-nemli ortama inişte yoğuşma olur. Su, tozla birleşerek kaçak yol oluşturur, korozyonu hızlandırır. Drip loop, sızdırmaz geçişler, kuru hava veya inert gaz basıncı koruma sağlar.</li>
  <li><strong>Tuzlu hava:</strong> Kıyı ve deniz üstü operasyonlarda metal kabuklar, kontaklar ve bağlantı elemanları korozyona açıktır. Uygun kaplama (kadmiyum, nikel, çinko-nikel, pasifleştirme) ve sızdırmazlık şarttır.</li>
  <li><strong>Akışkanlar:</strong> Yakıt, hidrolik sıvı (ör. Skydrol), yağ, çözücü ve buz çözücü sıvılar kılıf ve contaları şişirebilir/çatlatabilir. Malzeme uyumluluğu DO-160 Bölüm 11 kapsamında test edilir.</li>
</ul>

<h3>4. Yıldırım, HIRF ve EMP</h3>
<p>Yıldırım uçağa çarptığında gövde üzerinden yüzlerce kiloamper mertebesine varan akım akar. Doğrudan çarpmayan yakın yıldırımlar bile kablajda yüksek gerilim darbeleri endükler. <strong>HIRF</strong> (yüksek yoğunluklu radyo frekans alanları) özellikle uçuş kritik sistemlerin kablolarına enerji kupleyebilir. <strong>EMP</strong> ise çok geniş bantlı, çok yüksek genlikli bir tehdittir ve genellikle sistem düzeyinde özel gereksinimlerle ele alınır.</p>
<div class="fcard"><span class="flabel">BAĞLANTI DİRENCİ HEDEFLERİ (MIL-STD-464C)</span><div class="fmath">$$R_{\text{faying}}\le 2{,}5\ \text{m}\Omega,\qquad R_{\text{kablo ekranı}\to\text{gövde}}\le 15\ \text{m}\Omega$$</div><p>Bu düşük empedanslar, yıldırım ve yüksek frekans akımlarının yapı üzerinde kalmasını, iç kablolara ve aviyoniğe istenmeyen gerilimler binmemesini sağlar. Bağlantı dirençleri dört telli Kelvin yöntemiyle ölçülür.</p></div>
<p>DO-160G Bölüm 22, yıldırım kaynaklı geçici gerilimleri pin ve kablo demeti enjeksiyonuyla test eder; Bölüm 20 radyo frekansı duyarlılığını, Bölüm 25 elektrostatik boşalmayı kapsar. MIL-STD-461G ekipman seviyesinde CE/CS/RE/RS testlerini, MIL-STD-464C ise sistem seviyesinde E3 gereksinimlerini tanımlar.</p>

<h3>5. Test edilebilirlik ve muayene</h3>
<p>Çevresel dayanım yalnızca laboratuvarda kalmaz. Tasarım, sahada muayene edilebilir olmalıdır: kelepçeler görülebilir, ekran bağlantıları erişilebilir, etiketler okunabilir, sıvı birikme noktaları öngörülebilir olmalıdır. Zonal muayene programları bu noktaları periyodik olarak kontrol eder.</p>

<div class="callout warn">
  <strong>Yanlış güvenlik hissi.</strong> Bir kablo demeti laboratuvarda tek bir ortam testini geçti diye tüm görev boyunca güvenli değildir. Titreşim + ısı + nem + tuz + elektriksel yük birlikte etkir. Bu yüzden nitelik testleri, gerçek kurulum geometrisini ve en kötü durum koşullarını temsil etmelidir.
</div>
`;
