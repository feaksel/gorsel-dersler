export default String.raw`
<h3>1. Konnektör neyi çözer?</h3>
<p>Bir konnektörün tek görevi “temas ettirmek” değildir. İyi bir konnektör aynı anda şu işlevleri yerine getirir:</p>
<ul>
  <li><strong>Elektriksel süreklilik:</strong> düşük ve kararlı temas direnci (tipik olarak birkaç miliohm–onlarca miliohm).</li>
  <li><strong>Mekanik kilit ve kutuplama:</strong> doğru yönde birleşme, yanlış eşleşmeye karşı anahtar/anahtar yuvası.</li>
  <li><strong>Çevresel sızdırmazlık:</strong> kauçuk grommet, arayüz contası, kör tıkaçlar; nem, toz ve sıvıya karşı.</li>
  <li><strong>Elektromanyetik süreklilik:</strong> metal kabuk, 360° ekran bağlantısı, gerektiğinde filtreli kontaklar.</li>
  <li><strong>Hata güvenliği ve bakım kolaylığı:</strong> kısa/ısı yolları, kolay sökülebilme, doğru tork ve kilitleme.</li>
</ul>

<h3>2. Aile haritası</h3>
<table>
  <thead><tr><th>Aile</th><th>Kilit / yapı</th><th>Tipik kullanım</th><th>Dikkat</th></tr></thead>
  <tbody>
    <tr><td><strong>MIL-DTL-5015</strong> (eski MIL-C-5015)</td><td>Dişli kavrama, büyük kabuk, güç ağırlıklı</td><td>Güç dağıtımı, yer destek ekipmanı, eski platformlar</td><td>Büyük ve ağır; yeni hafif tasarımlarda sınırlı</td></tr>
    <tr><td><strong>MIL-DTL-26482</strong></td><td>Süngü (bayonet)</td><td>Hızlı bağlanıp ayrılan orta yoğunluklu paneller</td><td>Seri I/II farkları; sürekli yüksek titreşimde 38999 Seri III daha güçlü</td></tr>
    <tr><td><strong>MIL-DTL-83723</strong></td><td>Dişli; Seri III yaygın</td><td>Orta yoğunluk, çevresel dayanım</td><td>Eski platformlarda yaygın; yeni tasarımda 38999 ile karşılaştırılır</td></tr>
    <tr><td><strong>MIL-DTL-38999</strong></td><td>Seri I/II süngü; Seri III üç başlangıçlı dişli; Seri IV sürmeli</td><td>Aviyonik, motor, savunma, uzay; sinyal + güç + koaksiyel + twinax + fiber</td><td>Kabuk/insert/anahtar/kontak uyumu kritik; ayrıntı aşağıda</td></tr>
    <tr><td><strong>MIL-DTL-24308</strong> (D-sub)</td><td>Dikdörtgen polarize kabuk</td><td>Kabin içi, test, görece benign ortamlar</td><td>Tanım gereği “non-environmental”; sızdırmaz değil (−55…+125 °C)</td></tr>
    <tr><td><strong>MIL-DTL-83513</strong> (Micro-D)</td><td>1,27 mm (0,050 in) adımlı mikro dikdörtgen</td><td>Hafif, yüksek yoğunluk, sınırlı hacim</td><td>Kontak başına tipik 3 A; ince tel ve özel krimp aleti</td></tr>
    <tr><td><strong>ARINC 801</strong> / 38999 tipi fiber</td><td>1,25 mm seramik ferrule, cinsiyetsiz #16 termini</td><td>Yüksek hızlı aviyonik fiber ağlar</td><td>Temizlik, sonlandırma ve optik ölçüm (IL/RL) gerekir</td></tr>
  </tbody>
</table>

<h3>3. MIL-DTL-38999’u okumak</h3>
<p>38999 bir “konnektör” değil, bir <em>aile</em>dir. Dört seri ve onlarca kabuk/insert/anahtar/kontak seçeneği vardır:</p>
<ul>
  <li><strong>Seri I ve II:</strong> süngü kilit. Seri I daha eski, Seri II daha düşük profillidir; tipik 500 çevrim.</li>
  <li><strong>Seri III:</strong> üç başlangıçlı dişli kavrama, kendinden kilitlemeli; <em>scoop-proof</em> gövde. Titreşimli ortamların standardı; tipik 500 çevrim, yüksek dayanımlı kontaklarla 1500 çevrim seçenekleri vardır.</li>
  <li><strong>Seri IV:</strong> çeyrek tur sürmeli kilit; hızlı ve olumlu birleşme geri bildirimi.</li>
</ul>
<p>Konnektör kimliği şu dörtlüyle belirlenir: <strong>kabuk boyu</strong> (9, 11, 13, 15, 17, 19, 21, 23, 25), <strong>insert düzeni</strong> (ör. 17-26; on yedi kabukta 26 adet size 20 kontak), <strong>kontak cinsi</strong> (pin/soket; arka taraftan çıkarılabilir krimp), <strong>anahtar konumu</strong> (N, A, B, C, …). Bu dörtlüden biri değişirse konnektör farklı bir parçadır.</p>

<h3>4. Kontaklar: boy, akım ve direnç</h3>
<table>
  <thead><tr><th>Kontak boyu</th><th>Tipik akım (A)</th><th>Tipik katalog temas direnci</th><th>Yaygın kablo</th></tr></thead>
  <tbody>
    <tr><td>22D</td><td>~5</td><td>~8 mΩ</td><td>28–22 AWG</td></tr>
    <tr><td>20</td><td>~7,5</td><td>~4,7 mΩ</td><td>24–20 AWG</td></tr>
    <tr><td>16</td><td>~13</td><td>~2 mΩ</td><td>20–16 AWG</td></tr>
    <tr><td>12</td><td>~23</td><td>~1,1 mΩ</td><td>14–12 AWG</td></tr>
    <tr><td>10</td><td>~33</td><td>~0,6 mΩ</td><td>12–10 AWG</td></tr>
    <tr><td>8</td><td>~46</td><td>~0,26 mΩ</td><td>10–8 AWG veya koaksiyel/twinax</td></tr>
  </tbody>
</table>
<p>Bu değerler üreticiye ve sıcaklığa göre değişir; nihai akım, eşzamanlı yüklenen kontak sayısına ve ortam sıcaklığına göre ayrıca derate edilir. Kontak yüzeyi genellikle nikel üzerine altın kaplamadır: düşük temas direnci, oksidasyona direnç ve tekrarlı takıp çıkarmada kararlılık sağlar. Soket kontaklar genellikle “probe-proof” yapıdadır; yanlışlıkla içeri sokulan bir test ucu yayı deforme etmez.</p>

<h3>5. Kutuplama, anahtar ve hata önleme</h3>
<p>Anahtar/anahtar yuvası düzeni, yalnızca doğru açıda birleşmeye izin verir. Alternatif anahtar konumları, aynı kabuk boyutundaki iki konnektörün panelde karışmasını fiziksel olarak engeller. Örneğin aynı boyda iki ayrı sisteme giden konnektörlerden birine N, diğerine B konumu seçilir. Renkli etiket ve kablo kodu insan hatasını azaltır; ancak mekanik kutuplama son savunma hattıdır. Kör eşleşmeli (blind-mate) konnektörlerde ise kılavuz pimler ve toleranslı yüzer montaj, yanlış açıda temas etmeden yönlendirmeyi sağlar.</p>

<h3>6. Arka kapaklar ve aksesuarlar</h3>
<p>SAE AS85049 ailesi, 38999 ve benzeri konnektörler için arka kapak, zorlanma giderme ve ekran sonlandırma aksesuarlarını tanımlar. Seçim; kablo giriş çapı, düz/45°/90° yön, çevresel sızdırmazlık, EMI sürekliliği, banding/kelepçe tipi ve gövde dişine göre yapılır. Arka kapak, ekranı 360° kavrayan bir yüzey ve kabloyu mekanik olarak tutan bir kelepçe/boot içermelidir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Aynı “kabuk boyu” ve “kontak sayısı”na bakarak iki konnektörü eşdeğer saymak. Insert düzeni (hangi boyda kaç kontak, nerede), anahtar konumu, kabuk sınıfı/finişi, sızdırmazlık sınıfı ve kontak cinsi birlikte aynı değilse konnektörler birbiriyle değiştirilemez.
</div>
`;
