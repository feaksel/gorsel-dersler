export default String.raw`
<div class="callout warn">
  <strong>Kapsam ve güvenlik notu.</strong> Bu bölüm yalnızca kamuya açık standartlar ve mühendislik literatürüne dayanan <em>kavramsal farkındalık</em> içindir. Hiçbir silah sistemi, hedefleme, harp başlığı, güdüm veya piroteknik cihaz tasarımı, üretimi ya da operasyonu anlatılmaz. Füze/uzay kablajı yüksek riskli bir alandır; gerçek tasarım, test ve operasyon yalnızca yetkili kuruluşlar, sertifikalı personel ve onaylı prosedürlerle yürütülür. Buradaki bilgileri hiçbir donanım üzerinde prosedür yerine kullanmayın.
</div>

<h3>1. Görev profili kablajı nasıl şekillendirir?</h3>
<table>
  <thead><tr><th>Aşama</th><th>Baskın çevresel yükler</th><th>Kablaj için sonuçları</th></tr></thead>
  <tbody>
    <tr><td>Yer / fırlatma öncesi</td><td>Ortam sıcaklığı, nem, tuz, yer ekipmanı bağlantıları</td><td>Umbilical konnektörler, test erişimi, sızdırmazlık, ESD kontrolü</td></tr>
    <tr><td>Kalkış / ilk yükselme</td><td>Motor titreşimi, akustik yük, şok, ani ısı akısı</td><td>Yüksek titreşimli bağlantı, kenet sıklığı, sürtünme koruması, ısıya dayanıklı yalıtım</td></tr>
    <tr><td>Atmosferik uçuş</td><td>Azalan basınç, aerodinamik ısınma, manevra ivmeleri</td><td>Termal derating, korona, basınç tahliyesi (venting), mekanik yük</td></tr>
    <tr><td>Kademe ayrılması</td><td>Patlama/yüksek şok, ayrılma kuvvetleri</td><td>Ayrılma konnektörleri, kontrollü kopma/çekme, yedekli hatlar</td></tr>
    <tr><td>Üst atmosfer / uzay</td><td>Vakum, radyasyon, aşırı sıcaklık döngüleri, atomik oksijen</td><td>Düşük gaz çıkışlı malzeme, ışınlanmış yalıtım, radyasyon dayanımı, termal vakum testi</td></tr>
  </tbody>
</table>
<p>Bir füzeyi uçaktan ayıran temel gerçek, <strong>hata toleransının çok düşük olması</strong> ve bakım/onarım fırsatının bulunmamasıdır. Bu nedenle kablajda yedeklilik, bağımsız yollar, ayrıntılı FMEA/FTA analizleri, parça lot izlenebilirliği ve çok katmanlı test rejimleri uygulanır.</p>

<h3>2. MIL-STD-1760: uçak-yük elektriksel arayüzü</h3>
<p>MIL-STD-1760, uçak istasyonu (ASI) ile görev yükü (MSI) arasında standart bir elektriksel/fiber optik arayüz tanımlar. Uçakların farklı yükleri aynı arayüzle taşıyabilmesini amaçlar. İki sinyal seti vardır: <strong>birincil arayüz</strong> ve <strong>yardımcı güç arayüzü</strong>.</p>
<table>
  <thead><tr><th>Sınıf</th><th>İçerik</th></tr></thead>
  <tbody>
    <tr><td>Class I</td><td>Tam birincil arayüz</td></tr>
    <tr><td>Class IA</td><td>Class I + yardımcı güç</td></tr>
    <tr><td>Class II</td><td>Birincil arayüzün daha düşük bant genişlikli alt kümesi (HB2/HB4 ve fiber yok)</td></tr>
    <tr><td>Class IIA</td><td>Class II + yardımcı güç</td></tr>
  </tbody>
</table>
<p>Birincil arayüzde tipik olarak iki yedekli MIL-STD-1553 veri yolu (Mux A/B), yüksek bant genişlikli koaksiyel hatlar (HB1–HB4; 50 Ω ve 75 Ω hatlar), düşük bant genişlikli twinax, diskret serbest bırakma/izin/interlok sinyalleri, 28 V DC, 115/200 V AC 400 Hz, 270 V DC güç ve yapı toprağı bulunur. Arayüz sınıfı, yükün hangi sinyalleri kullandığını değil, uçağın sağlamak zorunda olduğu yetenekleri tanımlar.</p>
<h4>Konnektör tipleri (kamuya açık özet)</h4>
<ul>
  <li><strong>Tip 1 (elle takılan / lanyard bırakmalı):</strong> MIL-DTL-38999/31 tarzı, Seri III, kabuk 25, N kutuplama, 25-20 hibrit insert düzeni. Uçak/askı ayrılırken lanyard konnektörü tek hareketle ayırır; serbest bırakma kuvveti ve kontak sırası standartta sıkı biçimde tanımlıdır.</li>
  <li><strong>Tip 2 (kör eşleşmeli, raylı fırlatıcılar):</strong> MIL-DTL-83538; launcher tarafında reseptakl, yükte reseptakl ve arada tampon (buffer) fiş. Kılavuzlama ve yüzer montaj toleransı sayesinde elle erişim olmadan eşleşir.</li>
</ul>
<p>Bu arayüzlerin askeri sistemlerde kullanımı ihracat kontrolü ve program güvenliği rejimlerine tabidir; burada yalnızca kavramsal düzeyde ele alınmıştır.</p>

<h3>3. Piroteknik hatlar: kavramsal güvenlik ilkeleri</h3>
<p>Elektrikle ateşlenen cihazlar (EED, initiator, squib), küçük enerjiyle güvenilir biçimde tetiklenmek üzere tasarlanır. Bu nedenle onlara giden tesisat bir “silah” değil, öncelikle bir <strong>emniyet problemi</strong>dir. Kamuya açık standartlarda (ör. AFSPCMAN 91-710, NASA-STD-8739.4, MIL-STD-1576, MSFC-STD-3635) öne çıkan ilkeler:</p>
<ul>
  <li><strong>No-fire / all-fire ayrımı:</strong> Cihazın belirli bir akım/power seviyesinin altında ateşlenmemesi (no-fire), belirli bir seviyenin üzerinde güvenilir biçimde ateşlenmesi (all-fire) garanti edilir. Tasarım, normal ve arıza koşullarında no-fire sınırına yaklaşmayacak kadar büyük marj bırakır.</li>
  <li><strong>Stray akım/gerilim:</strong> Test ekipmanı dâhil hiçbir kaynak, no-fire değerinin çok altında sınırlı akım verecek şekilde kontrol edilir. Yaygın range-safety kuralı, test akımının no-fire akımının <strong>1/10’u</strong> veya <strong>50 mA</strong>’den hangisi küçükse onu aşmamasıdır; bazı metinlerde daha sıkı sınırlar uygulanır.</li>
  <li><strong>RF/HERO marjı:</strong> Elektromanyetik alanların cihazda oluşturabileceği güç, no-fire değerinin tipik olarak en az <strong>16,5 dB</strong> (bazı standartlarda 20 dB) altında tutulur. Bu nedenle hat 360° ekranlanır, kalkanlı kapaklar kullanılır ve HERO analizleri yapılır.</li>
  <li><strong>Kısa devre ve kalkanlı kapak:</strong> Cihaz taşınırken, depolanırken ve monte edilirken kısa devre tapası/kalkanlı kapak kullanılır. Kısa devre tapası RF’ye karşı kalkan sağlamaz; kalkanlı kapak ise 360° temas eden metal gövdeye sahiptir. Bu ikisi farklı işlevlerdir ve biri diğerinin yerine geçmez.</li>
  <li><strong>İki bağımsız kesme ve güvenli/kurulu (safe/arm) mantığı:</strong> Yüksek riskli fonksiyonlarda güç ve dönüş yolları bağımsız kesilir; izin ve ateşleme komutları ayrı koşullara bağlanır.</li>
  <li><strong>Yetkili prosedür ve personel:</strong> Tüm bağlantı, test ve ateşleme işlemleri onaylı yazılı prosedür, sertifikalı personel ve gerekli izinlerle yürütülür.</li>
</ul>
<p>Bu ilkelerin amacı, tek bir hatanın (statik boşalma, yanlış ölçüm, RF kaynağı, kablaj arızası) istenmeyen tetiklemeye dönüşmesini engellemektir.</p>

<h3>4. Uzay ortamı: vakum, sıcaklık, radyasyon</h3>
<ul>
  <li><strong>Outgassing:</strong> Vakumda plastik, yapıştırıcı ve etiketlerden çıkan uçucu maddeler soğuk yüzeylerde yoğuşur. ASTM E595 ile TML ve CVCM ölçülür; NASA-STD-6016C genel kabul olarak CVCM ≤ %0,1 ve WVR düşülmüş TML ≤ %1 ister. ECSS-Q-ST-70-02 Avrupa uzay uygulamalarında benzer tarama sağlar.</li>
  <li><strong>Termal vakum:</strong> Isı transferi radyasyon ve iletimle sınırlıdır. Tel akım kapasitesi Dünya’daki konveksiyona göre belirgin biçimde düşer (JAXA-JERG-2-212, ECSS ve NASA veri tabanları).</li>
  <li><strong>Radyasyon:</strong> İyonlaştırıcı radyasyon yalıtım malzemelerinin mekanik ve dielektrik özelliklerini zamanla değiştirebilir; güneş UV ve atomik oksijen dış yüzeyleri aşındırır. Malzeme seçimi görev süresi ve yörünge ortamına göre yapılır.</li>
  <li><strong>Temizlik ve ESD:</strong> Uzay donanımı temiz oda disiplini, ESD kontrolü ve parça izlenebilirliği ile üretilir.</li>
</ul>

<div class="callout field">
  <strong>Sahada not.</strong> Bir füze/uzay programında “kablaj sadece kablo demeti” değildir: her konnektör, her ekran bağlantısı, her etiket ve her test kaydı, görevin güvenilirliğini doğrudan etkileyen bir güvenlik kanıtıdır.
</div>
`;
