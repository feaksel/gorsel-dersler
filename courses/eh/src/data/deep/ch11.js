export default String.raw`
<h3>Platformlar ve sistem mimarileri</h3>
<p>Elektronik harp havada, denizde, karada ve uzayda farklı fiziksel kısıtlarla karşılaşır. Bir uçağın güç ve soğutma bütçesi, bir geminin metal yapısı ve yüzey yankıları, bir kara ağının zaman senkronizasyonu, bir uydunun görüş alanı ve zayıf sinyal seviyeleri tasarımı şekillendirir. Bu bölümde açık kaynaklarda anlatılan platform kategorilerini ve ortak mimari ilkelerini inceliyoruz.</p>

<div class="callout">
  <strong>Kapsam uyarısı.</strong> Platform örnekleri kamuya açık genel kategorilerdir (ör. AEW&C, elektronik taarruz uçağı, gemilerde faz dizili radar). Gerçek sistemlerin frekans, güç, yazılım veya operasyonel kullanım parametreleri bu derste yer almaz.
</div>

<h3>Havadan platformlar</h3>
<ul>
  <li><strong>Savaş uçağı kendini koruma:</strong> RWR, karıştırıcı, chaff/flare ve manevra birlikte çalışır. Ağırlık, güç ve ısı bütçesi en sert kısıtlardır.</li>
  <li><strong>Elektronik taarruz uçağı:</strong> Geniş bantlı alıcılar ve güçlü karıştırıcılarla paketin spektrum korumasını üstlenir; birden çok uçak ve frekans planı koordinasyonu gerektirir.</li>
  <li><strong>AEW&C:</strong> Yüksekten geniş alanı tarayan radar, pasif sensörler ve veri bağlarıyla hava resmini kurar, komuta kontrol sağlar.</li>
</ul>
<p>Havada ortak ölçüt genellikle güç–ağırlık–ısı–bant dengesidir. Bir karıştırıcının çıkış gücünü 2 katına çıkarmak yalnızca +3 dB kazandırırken güç kaynağı ve soğutma yükünü ciddi artırır.</p>

<h3>Deniz platformları</h3>
<p>Bir savaş gemisi, direklerde ESM antenleri, üst yapıda faz dizili radarlar, chaff/decoy lançerleri ve entegre komuta sistemleriyle yüzen bir sensör ağıdır. Metal gövde RCS’i büyütür; yüzey yankıları ve çok yollu yansıma yanlış alarm riskini artırır. Geminin hareketi ve dalga yansımaları, kara ortamına göre daha değişken bir elektromanyetik manzara yaratır. Denizde ECCM; düşük yan hüzme, darbe sıkıştırma, iz ilişkilendirme ve yayın yönetiminin bileşimidir.</p>

<h3>Kara platformları ve ağlar</h3>
<p>Karada sabit radarlar, seyyar ESM araçları, karıştırıcı araçlar ve komuta düğümleri ağ halinde çalışır. Tepe radarları ufuk çizgisini genişletir; seyyar ESM sessizce dinler; ağ bağlantısı ve ortak zaman senkronizasyonu ortak resmi ayakta tutar. Dağıtık yapı, tek bir düğümün kaybına karşı dayanıklıdır; ancak ağ gecikmesi ve veri bağı güvenilirliği karar kalitesini doğrudan etkiler.</p>

<h3>Uzay ve GNSS</h3>
<p>Uydular geniş görüş alanından haberleşme, seyrüsefer ve pasif dinleme hizmetleri sağlar. Sivil hayatta en çok hissedilen konu GNSS’tir. Uzaktan gelen ve yeryüzüne çok zayıf ulaşan sinyal, görece düşük güçlü yerel girişime karşı hassastır. Havacılık, denizcilik, elektrik şebekeleri ve finans zaman damgaları GNSS’e bağımlıdır; bu yüzden dayanıklı PNT (çoklu uydu, yerel zaman kaynakları, bütünlük denetimi, yedek sensörler) giderek önem kazanır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Uçakta güç–ısı bütçesi</h4>
  <ol>
    <li>Bir karıştırıcı yükseltecinin RF çıkış gücü 400 W ve verimi %30 olsun.</li>
    <li>Çekilen DC güç $400/0{,}30 \approx 1333\ \text{W}$; atık ısı $1333-400 = 933\ \text{W}$.</li>
    <li>400 W çıkış, 100 W’a göre $+6\ \text{dB}$ kazandırır; buna karşılık ısı yükü 4 katına çıkar. Soğutma bu ısıyı atamazsa yükselteç kısılır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Veri bağı gecikmesi ve ortak resim</h4>
  <ol>
    <li>Bir ESM aracı ölçümü 50 ms içinde işleyip ağa gönderiyor; ağ gecikmesi 120 ms, komuta düğümünde birleştirme 30 ms.</li>
    <li>Toplam gecikme $50+120+30 = 200\ \text{ms}$.</li>
    <li>200 m/s hızla hareket eden bir platform bu sürede 40 m yol alır; konum bilgisinin tazeliği uygulamaya göre yeterli olmalıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Ufuk çizgisi ve menzil</h4>
  <ol>
    <li>Yükseklik $h$ (m) için görüş ufku yaklaşık $d_{km} \approx 4{,}12\sqrt{h}$ (4/3 Dünya kırılma modeliyle, yaygın mühendislik yaklaşımı).</li>
    <li>10 km yükseklikteki bir uçak için $d \approx 4{,}12\sqrt{10\,000} \approx 412\ \text{km}$.</li>
    <li>10 m yükseklikteki bir gemi anteni için $d \approx 4{,}12\sqrt{10} \approx 13\ \text{km}$; uçakla gemi arasındaki doğrudan görüş hattı sınırı yaklaşık $412+13 \approx 425\ \text{km}$ olur.</li>
  </ol>
</div>

<h3>Sık yapılan hata</h3>
<p><strong>Platformları birbirinden bağımsız “kutular” sanmak.</strong> Bir AEW&C uçağının radarı, bir savaş uçağının RWR’si ve bir geminin ESM’i aynı spektrumda aynı anda çalışır. Dost yayınlar birbirini girişim olarak etkileyebilir; frekans planı, zaman paylaşımı ve yayın disiplini olmadan sistemler birbirini köreltebilir. Platform seçimi kadar spektrum koordinasyonu da mimarinin parçasıdır.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir platformun elektronik harp yeteneği, tek bir cihazın parametresinden çok sensör–karar–aksiyon zincirinin bütünlüğüne bağlıdır. Sensör iyi olsa bile veri bağı gecikirse, yanlış önceliklendirme yapılırsa veya operatör ortak resmi güncel göremezse zincir kopar. Bu yüzden gerçek sistem değerlendirmeleri uçtan uca gecikme ve güvenilirlik ölçümleri içerir.
</div>
`;
