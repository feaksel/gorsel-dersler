export default String.raw`
<h3>Toprak bir nokta değil, frekansa bağlı bir empedanstır</h3>
<p>Elektrik mühendisliğinde “toprak” kelimesi en az üç farklı işi anlatır: güvenlik için <strong>koruma toprağı (PE)</strong>, devrelerin gerilim ölçtüğü <strong>sinyal referansı</strong> ve mekanik yapıyı oluşturan <strong>şasi toprağı</strong>. Hiçbiri ideal bir sıfır volt noktası değildir; her iletkenin bir direnci ve endüktansı vardır. Bir bağlantının empedansı</p>
$$ Z(f) = R + j2\pi f L $$
<p>olarak modellenebilir. 50 Hz’de küçük bir endüktans ihmal edilebilirken megahertzlerde baskın hale gelir. Kaba bir kural olarak düz bir telin endüktansı yaklaşık $1\ \text{nH/mm}$’dir ($25\ \text{nH/in}$). Bu yüzden yüksek frekansta bağlantı geometrisi — uzunluk, genişlik, yüzey alanı — dirençten çok daha önemlidir.</p>

<div class="worked">
  <h4>Çözümleme 1 — Aynı tel, iki frekans</h4>
  <ol>
    <li>1 m uzunluğunda ince bir tel: $L \approx 1\ \mu\text{H}$.</li>
    <li>50 Hz’de: $|Z_L| = 2\pi\times50\times10^{-6} \approx 0{,}314\ \text{m}\Omega$; toplam empedans neredeyse tamamen DC direncidir.</li>
    <li>100 MHz’de: $|Z_L| = 2\pi\times10^{8}\times10^{-6} \approx 628\ \Omega$. Aynı tel artık bir “toprak” değil, yüksek bir empedanstır.</li>
    <li>100 mm’lik kısa bir tel ($100\ \text{nH}$) 100 MHz’de $2\pi\times10^{8}\times100\times10^{-9} \approx 62{,}8\ \Omega$ gösterir; geniş örgülü bir şerit ($20\ \text{nH}$) aynı frekansta $12{,}6\ \Omega$’a iner.</li>
  </ol>
</div>

<h3>Yıldız, çok nokta ve hibrit topraklama</h3>
<p><strong>Tek noktalı (yıldız) topraklama</strong>, düşük frekanslarda (kabaca 30 kHz altı) her devrenin dönüş akımını ayrı bir iletkenle tek bir referans noktasına getirir. Böylece iki devre aynı dönüş iletkenini paylaşmaz ve <em>ortak empedans kuplajı</em> oluşmaz; ses sistemlerindeki uğultunun çoğu paylaşılan dönüşten doğar. Ancak yıldız bağlantının uzun ince telleri yüksek frekansta yüksek endüktans gösterir. Bu bölgede <strong>çok noktalı topraklama</strong>, yani her devrenin en yakın noktadan geniş bir şasi düzlemine bağlanması tercih edilir. <strong>Hibrit</strong> yaklaşım ikisini birleştirir: düşük frekans referansı yıldız noktasından gelir, yüksek frekans akımları için şasiye geniş bağlantılar veya köprü kondansatörleri kullanılır.</p>

<h3>Bonding: düşük endüktanslı bağlantı sanatı</h3>
<p>Bonding, metal kütleler arasında kalıcı ve düşük empedanslı bir elektriksel bağlantıdır. Amaç tüm şasinin aynı potansiyele yakın kalmasını sağlamak ve dönüş akımına geniş, kısa bir yol sunmaktır. Uzun ince bir tel yerine kısa ve geniş örgülü şerit, boyasız metal teması, uygun rondela ve korozyona karşı koruma gerekir. Kablo ekranının şasiye bağlantısı da aynı ilkeye tabidir: 100 mm’lik bir “damlama teli” (pigtail) 100 nH ekler ve 100 MHz’de 63 Ω empedans gösterir. Bu yüzden ekran, konnektörün metal arka kabuğuna 360° saran bir kelepçeyle bağlanır.</p>

<h3>Toprak döngüsü ve döngü alanı</h3>
<p>İki cihaz farklı noktalardan toprağa bağlandığında sinyal kablosu ve toprak yolu bir halka çizer. Değişen manyetik akı bu halkada Faraday yasasına göre gerilim endükler:</p>
$$ v_{\text{gürültü}} = -\frac{d\Phi}{dt} = -A\frac{dB}{dt} $$
<p>Düzgün ve sinüzoidal bir manyetik alan için tepe değeri $V = 2\pi f B A$ olur; burada $A$ halka alanıdır. Aynı mantıkla bir devrenin gidiş ve dönüş akımı arasındaki mesafe de bir halka anteni çizer. Halkadan akan akım manyetik alan yayar; ışıma verimi frekansın karesi ve halka alanıyla doğru orantılıdır. Halka alanını yarıya indirmek ışımayı 6 dB azaltır.</p>

<div class="worked">
  <h4>Çözümleme 2 — 50 Hz toprak döngüsü uğultusu</h4>
  <ol>
    <li>Halka alanı $A = 0{,}2\ \text{m}^2$ (örneğin 1 m uzunluk, 20 cm ayrım), manyetik alan $B = 1\ \mu\text{T}$, frekans 50 Hz.</li>
    <li>$V = 2\pi\times50\times1\times10^{-6}\times0{,}2 \approx 62{,}8\ \mu\text{V}$ tepe.</li>
    <li>1 mV’luk bir sensör sinyali için bu, yaklaşık $-24\ \text{dB}$’lik bir gürültüdür; 60 dB SNR’yi 36 dB’ye düşürür ve hassas ölçümde doğrudan görülür.</li>
    <li>Halka alanını 0,05 m²’ye indirmek (iletkenleri yaklaştırmak) gürültüyü 15,7 µV’a, yani 12 dB aşağıya çeker.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümleme 3 — Anahtarlama alanından endüklenen gürültü</h4>
  <ol>
    <li>$f = 100\ \text{kHz}$, $B = 10\ \mu\text{T}$, $A = 0{,}5\ \text{m}\times5\ \text{cm} = 25\ \text{cm}^2 = 2{,}5\times10^{-3}\ \text{m}^2$.</li>
    <li>$V = 2\pi\times10^{5}\times10^{-5}\times2{,}5\times10^{-3} \approx 15{,}7\ \text{mV}$ tepe.</li>
    <li>Aynı yerleşimde iletken ayrımı 20 mm’ye indirilirse $A = 5\ \text{cm}^2$ olur ve $V \approx 3{,}1\ \text{mV}$’a düşer ($-14\ \text{dB}$).</li>
    <li>Çift burgu kullanılırsa etkin alan yaklaşık onda bire iner; endüklenen gürültü 20 dB azalır.</li>
  </ol>
</div>

<h3>Toprak döngüsünü kesme yöntemleri</h3>
<ul>
  <li><strong>Tek referans noktası:</strong> Düşük frekanslı ses ve sensör devrelerini yıldız topraklamayla tek noktada toplamak.</li>
  <li><strong>Diferansiyel taşıma:</strong> Sinyali iki iletken arasındaki fark olarak taşımak; alıcı ortak mod gürültüyü reddeder.</li>
  <li><strong>İzolasyon:</strong> Optokuplör veya sinyal transformatörüyle galvanik ayırma (güvenlik ve bant genişliği sınırlarına dikkat).</li>
  <li><strong>Ortak mod şok bobini:</strong> Kablo üzerindeki ortak mod akıma empedans eklemek.</li>
  <li><strong>Geometri:</strong> Gidiş-dönüş ayrımını küçültmek, kabloyu şasiye yakın ve yüzeydeki yarıklardan uzak yürütmek.</li>
</ul>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Toprak döngüsünü kesmek için cihazın güvenlik toprağını (PE) sökmek. Bu hem hayati güvenlik riski yaratır hem de EMC sorununu çözmez, çoğu zaman yeni bir güvenlik ve bağışıklık sorunu üretir. Kesilmesi gereken şey sinyal referansının ikinci bir noktadan topraklanmasıdır; güvenlik toprağı asla kaldırılmaz.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir ses sisteminde 50 Hz uğultuyu teşhis ederken kabloyu bir akım pensinden geçirip toprak iletkenindeki 50 Hz ve harmoniklerine bakın. Uğultu, sinyal kablosunun ekranından veya toprak iletkeninden akıyorsa döngü vardır. Sistemin bir ucunu izole edip yeniden ölçmek, hangi bağlantının döngüyü kapattığını hızla gösterir.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — topraklama, bonding ve döngü alanı bölümleri.</li>
  <li>IEC 60364 / yerel elektrik tesisatı yönetmelikleri — koruma toprağı ve eşpotansiyel bonding gerekleri.</li>
  <li>FCC/ANSI C63.4 ve CISPR 16 kılavuzları — toprak referans düzlemi bağlantıları.</li>
</ul>
`;