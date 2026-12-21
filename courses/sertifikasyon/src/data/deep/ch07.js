export default String.raw`
<h3>DO-160G'nin amacı ve sınırı</h3>
<p><strong>RTCA DO-160G</strong>, <em>Environmental Conditions and Test Procedures for Airborne Equipment</em>, 8 Aralık 2010'da yayımlandı; Avrupa'da <strong>ED-14G</strong> olarak aynı teknik içerikle yayımlanır. Aralık 2014'te (ED-14G Change 1 Ocak 2015) kullanıcı rehberi niteliğindeki bazı bölümler DO-357 eki olarak ayrıldı; testlerin özü değişmedi. 2026 sonu itibarıyla yayımlanmış güncel sürüm DO-160G'dir; <strong>DO-160H</strong> üzerindeki çalışmalar SC-135 bünyesinde sürmektedir. FAA, DO-160'ı AC 21-16G ile tanır.</p>
<p>DO-160 ne <em>değildir</em>: Bir güvenlik değerlendirmesi, arıza oranı tahmini veya tip sertifikası değildir. Bir cihazın belirli bir kategori altında çevresel testleri geçtiğini gösterir. Kategorileri standart belirlemez; ekipman şartnamesi ve uçak üreticisi, ekipmanın kurulacağı bölgeye ve uçağın tipine göre seçer. Bir kategoride <strong>X</strong> işareti “test yapılmadı” demektir; düşük seviyede geçildiği anlamına gelmez.</p>

<h3>26 bölümün haritası</h3>
<ul>
  <li><strong>4–6:</strong> Sıcaklık ve yükseklik; sıcaklık değişimi; nem.</li>
  <li><strong>7–8:</strong> Çalışma şokları ve çarpışma güvenliği; titreşim.</li>
  <li><strong>9–14:</strong> Patlayıcı atmosfer; su sızdırmazlığı; sıvılar; kum ve toz; mantar; tuzlu sis.</li>
  <li><strong>15:</strong> Manyetik etki (pusulaya uzaklık sınıfları Z/A/B/C).</li>
  <li><strong>16–19:</strong> Güç girişi; gerilim darbeleri; ses frekansı iletken duyarlılığı; endüklenen sinyal duyarlılığı.</li>
  <li><strong>20–21:</strong> Radyo frekansı duyarlılığı (ışıyan ve iletken); radyo frekansı yayımı.</li>
  <li><strong>22–23:</strong> Yıldırımın endüktif geçici etkileri; doğrudan yıldırım etkileri.</li>
  <li><strong>24–26:</strong> Buzlanma; elektrostatik boşalma; yangın ve yanabilirlik.</li>
</ul>

<h3>Bölüm 4: sıcaklık, yükseklik ve kategori harfi</h3>
<p>Bölüm 4 kategorileri iki parçadan oluşur: harf, basınçlandırma/irtifa sınıfını; rakam ise sıcaklık kontrol rejimini anlatır. Harf grupları şöyledir: <strong>A</strong> basınçlandırılmış, kabin basıncı 15.000 ft eşdeğerinin altına inmeyen uçaklar; <strong>B</strong> 25.000 ft'e kadar basınçsız; <strong>C</strong> 35.000 ft'e kadar; <strong>D</strong> 50.000 ft'e kadar; <strong>F</strong> 55.000 ft'e kadar; <strong>E</strong> 70.000 ft'e kadar. Rakamlar: 1 kontrollü sıcaklık, 2 kontrollü değil/kısmen kontrollü, 3 motor bölmesi, 4 üretici tarafından beyan edilen özel sıcaklık. Örneğin A1 basınçlandırılmış ve sıcaklığı kontrollü bir bölmeyi, B2 basınçsız ve sıcaklığı kontrolsüz bir bölmeyi temsil eder.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Standart atmosferde basınç</h4>
  <ol>
    <li>Troposferde ($h \le 11\ \text{km}$) basınç: $p = 101{,}325 \left(1 - 2{,}25577 \times 10^{-5} h\right)^{5{,}25588}\ \text{kPa}$, $h$ metre cinsindendir.</li>
    <li>15.000 ft = 4.572 m: $p \approx 57{,}2\ \text{kPa}$. 35.000 ft = 10.668 m: $p \approx 23{,}8\ \text{kPa}$. 50.000 ft = 15.240 m (stratosta yaklaşık): $p \approx 11{,}6\ \text{kPa}$.</li>
    <li>70.000 ft = 21.336 m: $p \approx 4{,}4\ \text{kPa}$ (stratostaki $p = 22{,}632\,e^{-(h-11000)/6341{,}6}$ formülüyle). Deniz seviyesinin yaklaşık %4,4'ü.</li>
    <li>Bu nedenle Bölüm 4 yalnızca sıcaklık odası değil, basıncı düşürebilen irtifa odası gerektirir; 70.000 ft sınıfı için ciddi bir düşük basınç kabini şarttır.</li>
  </ol>
</div>

<h3>Bölüm 5, 6, 7, 8: sıcaklık değişimi, nem, şok, titreşim</h3>
<p><strong>Bölüm 5</strong> sıcaklık değişim hızını sınıflandırır: dış ortam için A (10 °C/dk), iç kısmen kontrollü için B (5 °C/dk), iç kontrollü için C (2 °C/dk) temsilî değerlerdir. <strong>Bölüm 6</strong> nemde A standart, B şiddetli, C dış ortam kategorileri vardır. <strong>Bölüm 7</strong> çalışma şoklarını (A) ve çarpışma güvenliğini (B) ayırır. <strong>Bölüm 8</strong> titreşimde üç test ailesi tanımlar: standart titreşim (S), sağlam titreşim (R, helikopterlerde U/U2), yüksek seviyeli kısa süreli titreşim (H, Z — fan kanadı kaybı gibi olaylar). Titreşim kategorisi uçak tipi + kategori + bölge birlikte seçilmeden anlam taşımaz.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Sıcaklık çevrimi süresi</h4>
  <ol>
    <li>Çalışma sıcaklığı aralığı $-55\,^\circ\text{C}$ ile $+70\,^\circ\text{C}$ arasında toplam $\Delta T = 125\,^\circ\text{C}$ değişim içerir.</li>
    <li>B kategorisi değişim hızı $5\,^\circ\text{C/dk}$ ise soğuktan sıcağa geçiş en az $125 / 5 = 25$ dakika sürer; A kategorisinde ($10\,^\circ\text{C/dk}$) $12{,}5$ dakika, C kategorisinde ($2\,^\circ\text{C/dk}$) $62{,}5$ dakika.</li>
    <li>Test planında bekleme süreleri (soak) ve fonksiyonel test süreleri de eklenir; bu yüzden bir sıcaklık testi yalnızca sıcaklık odası sıcaklığıyla değil, cihazın iç sıcaklığı ölçülerek planlanır.</li>
  </ol>
</div>

<h3>Bölüm 16–25: güç, EMC ve yıldırım</h3>
<p><strong>Bölüm 16</strong> güç girişini tanımlar: A alternatif akım ana güç (DC transformer-rectifier ile), B motor tahrikli alternatör/generatör ve yeterli batarya, Z diğer DC sistemleri. <strong>Bölüm 17</strong> gerilim darbelerini, <strong>Bölüm 18</strong> güç hatlarındaki ses frekansı iletken duyarlılığını, <strong>Bölüm 19</strong> endüklenen sinyal duyarlılığını, <strong>Bölüm 20</strong> RF duyarlılığını (ışıyan/iletken), <strong>Bölüm 21</strong> RF yayımını (konuma göre L/M/H sınıfları) düzenler.</p>
<p><strong>Bölüm 22</strong> yıldırımın endüktif geçici etkilerini iki test grubuyla inceler: pin enjeksiyonu (hasar toleransı) ve kablo demeti testleri (tek darbe, çoklu darbe, çoklu patlama — fonksiyonel bozulma). Pin enjeksiyonu seviyeleri 1–5'tir; yaygın kullanılan 3. ve 4. seviyeler için Tablo 22-2 değerleri:</p>
<div class="key-grid">
  <div><strong>Seviye 3 — Dalga 3</strong><span>600 V / 24 A; açık devre / kısa devre. Dalga 4: 300 V / 60 A. Dalga 5A: 300 V / 300 A.</span></div>
  <div><strong>Seviye 4 — Dalga 3</strong><span>1500 V / 60 A. Dalga 4: 750 V / 150 A. Dalga 5A: 750 V / 750 A. Dalga 5B: 750 V / 750 A.</span></div>
</div>
<p>Dalga biçimleri: Dalga 3 (1 ve 10 MHz sönümlü salınım), Dalga 4 (6,4/69 µs gerilim çift üstel), Dalga 5A (40/120 µs akım çift üstel), Dalga 5B (50/500 µs akım çift üstel), Dalga 6 (250 ns/4 µs). <strong>Bölüm 23</strong> doğrudan yıldırım etkilerini, <strong>Bölüm 24</strong> buzlanmayı, <strong>Bölüm 25</strong> elektrostatik boşalmayı, <strong>Bölüm 26</strong> yangın/yanabilirlik testlerini kapsar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Yıldırım pin enjeksiyonu kaynak empedansı</h4>
  <ol>
    <li>Seviye 3, Dalga 3 için açık devre gerilimi 600 V, kısa devre akımı 24 A'dir. Yaklaşık kaynak empedansı $Z = V_{oc}/I_{sc} = 600/24 = 25\ \Omega$ olur.</li>
    <li>Seviye 4, Dalga 3 için $1500/60 = 25\ \Omega$; böylece seviye arttıkça gerilim ve akım aynı oranda büyür, empedans korunur.</li>
    <li>Seviye 3, Dalga 4 için $300/60 = 5\ \Omega$; Seviye 4'te $750/150 = 5\ \Omega$. Koruma elemanları (TVS, seri direnç, filtre) seçilirken hem gerilim hem akım sınırı ve kaynak empedansı dikkate alınır.</li>
  </ol>
</div>

<h3>Kategori seçimi ve belgelendirme</h3>
<p>Doğru profil; uçak tipi, kurulum bölgesi, basınçlandırma, sıcaklık kontrolü, motor yakınlığı, dış ortama maruziyet ve güvenlik rolüne göre belirlenir. Çevresel kalifikasyon formu her test bölümü için uygulanan revizyonu, kategoriyi, testi ve notları listeler. Kalifikasyon benzerliği (qualification by similarity) kullanılıyorsa değişikliğin her çevresel etkiye tesir etmediği analizle gösterilmelidir. Test raporu; kategori gerekçesi, test tipleri, oda/kalibrasyon bilgisi, ölçülen sıcaklık/basınç verileri ve fonksiyonel performans sonuçlarını içermelidir. Bu kanıt, ortak neden analizinde iki yedek kanalın aynı çevresel sınırın ötesine geçmediğini göstermek için de kullanılır.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Kategorileri “benzer bir cihazınkine” bakarak kopyalamak. Aynı raf tipi başka bir bölgeye taşındığında sıcaklık, titreşim veya yıldırım seviyesi değişebilir; DO-160 formundaki X'ler kurulumla karşılaştırılmadan kabul edilmemelidir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Test sırasında cihazın hangi fonksiyonu “performans kriteri” olarak izlendiği baştan yazılı olmalıdır. Testi geçmek kadar, test sırasında hangi davranışın kabul edilebilir sayıldığını tanımlamak da kanıtın parçasıdır.
</div>
`;
