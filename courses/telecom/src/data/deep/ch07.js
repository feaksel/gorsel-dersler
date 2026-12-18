export default String.raw`
<h3>Çift burgu: gürültüyü ortak moddan çıkarmak</h3>
<p>Bir iletken çifti, çevredeki elektromanyetik girişimi (EMI) bir anten gibi toplar. İki teli <strong>diferansiyel</strong> sürerek bilgiyi <span class="inline-math">$V_{diff}=V_+-V_-$</span> farkında taşırız; ortak moda binen gürültü <span class="inline-math">$V_{cm}=(V_++V_-)/2$</span> alıcının diferansiyel girişinde reddedilir. Kabloyu burgulamak, gürültünün iki tele eşit kuplajlanmasını ve çiftin dışarıya yaydığı alanın komşu çiftlerle dengelenmesini sağlar. Bu dengeyi bozan <strong>dengesizlik (unbalance)</strong>, ekranlama ve konnektör kalitesi CMRR’yi düşürür.</p>

<div class="fcard">
  <span class="flabel">KARAKTERİSTİK EMPEDANS & YANSIMA</span>
  <div class="fmath">$$Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}\ \xrightarrow{\text{yüksek }f}\ \sqrt{\frac{L}{C}},\qquad \Gamma=\frac{Z_L-Z_0}{Z_L+Z_0}$$</div>
  <p>Ethernet çiftleri <span class="inline-math">$100\ \Omega$</span>, koaksiyel <span class="inline-math">$50\ \Omega$</span> (RF/test) veya <span class="inline-math">$75\ \Omega$</span> (video/kablo yayını), ses hatları <span class="inline-math">$600\ \Omega$</span> civarındadır. <span class="inline-math">$Z_L\ne Z_0$</span> ise enerji yansır; yüksek hızlı hatlarda konnektör, kıvrım ve kablolama hataları <strong>geri dönüş kaybı</strong> (return loss) ve sembol bozulması yaratır.</p>
</div>

<h3>Kategoriler ve Ethernet PHY evrimi</h3>
<table>
  <thead><tr><th>Kategori</th><th>Bant</th><th>Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td>Cat 5e</td><td>100 MHz</td><td>1000BASE-T 100 m; 2,5GBASE-T kısa mesafe</td></tr>
    <tr><td>Cat 6</td><td>250 MHz</td><td>1000BASE-T 100 m; 10GBASE-T 55 m’ye kadar</td></tr>
    <tr><td>Cat 6A</td><td>500 MHz</td><td>10GBASE-T 100 m (yabancı çapraz karışma azaltılmış)</td></tr>
    <tr><td>Cat 7 / 7A</td><td>600 / 1000 MHz</td><td>ISO/IEC sınıf F/FA; 10GBASE-T 100 m, özel konnektörler</td></tr>
    <tr><td>Cat 8.1 / 8.2</td><td>2000 MHz</td><td>25G/40GBASE-T, 30 m’ye kadar veri merkezi</td></tr>
  </tbody>
</table>

<table>
  <thead><tr><th>PHY</th><th>Yıl</th><th>Kablo / çift</th><th>Sembol & kodlama</th><th>Hat hızı</th></tr></thead>
  <tbody>
    <tr><td>10BASE-T</td><td>1990</td><td>2 çift (ayrı yön)</td><td>Manchester</td><td>10 Mbit/s</td></tr>
    <tr><td>100BASE-TX</td><td>1995</td><td>2 çift (ayrı yön)</td><td>4B5B + MLT-3, 125 MBd</td><td>100 Mbit/s</td></tr>
    <tr><td>1000BASE-T</td><td>1999</td><td>4 çift, çift yönlü</td><td>PAM-5, 125 MBd, sembol/çift 2 bit</td><td>1 Gbit/s</td></tr>
    <tr><td>10GBASE-T</td><td>2006</td><td>4 çift, çift yönlü, Cat 6A</td><td>PAM-16 + 128-DSQ, 800 MBd, LDPC, DSP</td><td>10 Gbit/s</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek: 10GBASE-T’de 3,125 bit nereden gelir?</h4>
  <ol>
    <li>Hedef: çift başına <span class="inline-math">$10\ \text{Gbit/s}/4=2{,}5\ \text{Gbit/s}$</span>.</li>
    <li>Sembol hızı <span class="inline-math">$R_s=800\ \text{MBd}$</span> → çift başına sembol başına bilgi: <span class="inline-math">$2500/800=3{,}125\ \text{bit/sembol}$</span>.</li>
    <li>Ham PAM-16 + 128-DSQ eşlemesi sembol başına 3,5 bit taşır; LDPC ve çerçeveleme ek yükü bunu 3,125’e indirir: <span class="inline-math">$4\times800\times3{,}125=10\,000\ \text{Mbit/s}$</span>.</li>
    <li>Kod oranı kabaca <span class="inline-math">$3{,}125/3{,}5\approx 0{,}893$</span>’tür; yani bilginin ~%10,7’si hata düzeltme ve çerçeveleme için harcanır.</li>
  </ol>
</div>

<p><strong>Neden DSP?</strong> 10GBASE-T’de sembol süresi 1,25 ns’dir; 100 m Cat 6A’da yüksek frekans kaybı, yankı, NEXT/FEXT ve yabancı çapraz karışma (alien crosstalk) ciddi bozulma yapar. Her çiftin kendi yankı iptalcisi, kanal kestirici eğitim dizileri, Tomlinson-Harashima ön-kodlama / karar geri beslemeli eşitleyici ve LDPC çözücüsü vardır. Başka bir deyişle 10GBASE-T, dört paralel DSL modemden oluşan bir sistemdir.</p>

<h3>DSL: telefon hattında DMT ve bit yükleme</h3>
<p><strong>DMT (ayrık çok tonlu iletim)</strong>, OFDM’in pratik DSL adıdır. Hat, 4,3125 kHz’lik (ADSL) veya 8,625 kHz’lik alt taşıyıcılara (tonlara) bölünür. Tipik bantlar: ADSL ~1,1 MHz; ADSL2+ 2,2 MHz; VDSL2 17a 17,7 MHz / 35b 35,3 MHz; G.fast 106 veya 212 MHz (TDD). Her tonun SNR’ı ölçülür ve o tonun kapasitesine göre QAM kademesi (0–15 bit/ton) atanır: düşük frekanslı, yüksek SNR’lı tonlara çok bit; yüksek frekanslı, zayıf tonlara az bit veya sıfır. Bu <strong>bit yükleme</strong>, Shannon’un su doldurma sezgisinin doğrudan mühendislik uygulamasıdır. VDSL2/G.fast’ta <strong>vektörleme</strong> (çok hatlı MIMO benzeri çapraz karışma iptali) ve G.fast’ta TDD çerçeve yapısı ile yankı sorunu yönetilir. Kısa hat = daha az zayıflama = daha yüksek hız; bu yüzden fiber kabini (FTTC) ile bakırın son birkaç yüz metresi birlikte kullanılır.</p>

<h3>DOCSIS: koaksiyelde paylaşımlı geniş bant</h3>
<p>Kablo internet, 75 Ω koaksiyel ağacı (fiber düğümden evlere splitter’larla) paylaşımlı bir ortam olarak kullanır. <strong>CMTS</strong> (merkez) aşağı yönde geniş bantlı bir OFDM kanalı yayınlar; <strong>DOCSIS 3.0</strong> birden çok 6 veya 8 MHz’lik QAM kanalını “kanal birleştirme” (channel bonding) ile toplar. <strong>DOCSIS 3.1</strong> aşağı yönde OFDM, yukarı yönde OFDMA, 4096-QAM’e kadar yoğun düzenler ve daha geniş kanallar getirir; aşağı yön bir yayın ortamı gibi paylaşılırken yukarı yön zamanlama ve istek-grant mekanizmalarıyla yönetilir. Bu yüzden ADSL’de hız mesafeyle belirgin düşerken kablo internette komşu yoğunluğu (aynı segmentteki kullanıcılar) tepe saatlerde hissedilir.</p>

<h3>Koaksiyel, PoE, EMC ve saha ölçümü</h3>
<p>Koaksiyel kablo merkez iletken (AWG), dielektrik (köpük PE), örgü/foli ekran ve kılıftan oluşur. Dış iletkenin iç yüzeyi yüksek frekansta <strong>deri etkisi (skin effect)</strong> nedeniyle akımı taşır; zayıflama frekansın kareköküyle artar. Ekranın örgü yoğunluğu ve transfer empedansı, dışarıya sızan gürültüyü ve içeri giren girişimi belirler. <strong>PoE</strong>’de güç, veri çiftlerine <em>hayalet (phantom)</em> biçimde uygulanır: PSE tarafında güç enjeksiyonu için ortası kademeli trafolar, PD tarafında DC’yi ayıran köprü doğrultucu bulunur; veri trafoları DC’yi geçirmez, AC veri sinyali geçer.</p>

<table>
  <thead><tr><th>PoE standardı</th><th>PSE çıkışı</th><th>PD’ye garanti</th><th>Tipik yük</th></tr></thead>
  <tbody>
    <tr><td>802.3af (Type 1)</td><td>15,4 W</td><td>12,95 W</td><td>VoIP telefon, basit AP</td></tr>
    <tr><td>802.3at (Type 2, PoE+)</td><td>30 W</td><td>25,5 W</td><td>Wi-Fi 6 AP, PTZ kamera</td></tr>
    <tr><td>802.3bt (Type 3)</td><td>60 W</td><td>51 W</td><td>Çok antenli AP, ekran</td></tr>
    <tr><td>802.3bt (Type 4, PoE++)</td><td>90 W</td><td>71,3 W</td><td>Yüksek güçlü AP, aydınlatma</td></tr>
  </tbody>
</table>

<p><strong>EMC/EMI:</strong> Her yüksek hızlı dijital hat istemeden bir vericidir. Yayılan emisyon limitleri (FCC Part 15, CISPR 32/EN 55032 sınıf B) ve bağışıklık (immunity) testleri, ürünün sertifikasyonunun ön koşuludur. Ortak mod akımlarını bastıran ortak mod bobinleri, ferrit boncuklar, ekranlı kablolar, seri sonlandırma ve yayılmış spektrum saat (SSC) jitter ile emisyonu düşürür; ancak her biri sinyal bütünlüğü veya maliyetle ödünleşim yaratır. <strong>TDR</strong>, kabloya darbe gönderip yansımanın dönüş süresini ölçerek arıza mesafesini bulur: <span class="inline-math">$d=v\,t/2$</span>; <span class="inline-math">$v\approx2\times10^8\ \text{m/s}$</span> için 1 µs’lik gidiş-dönüş 100 m’ye karşılık gelir. Yansımanın polaritesi açık devre (+), kısa devre (−) veya empedans süreksizliği hakkında bilgi verir.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “Kablo dijitaldir, gürültüden etkilenmez”: Ethernet hattındaki işaret analog bir dalga biçimidir; EMI, yansıma ve karışma bit hatalarına yol açar. “Cat 7, Cat 6A’dan her zaman daha iyidir”: Cat 7’nin 600 MHz’i 10GBASE-T için 100 m’de gerekli değildir; uyumluluk, konnektör ve maliyet dengesi önemlidir. “PoE her Ethernet kablosunda 90 W verir”: kayıplar ve kablo direnci yüzünden iletilebilir güç sınırlıdır; uzun ve ince kabloda gerilim düşer. “DSL’de tüm tonlar aynı biti taşır”: bit yükleme ton başına SNR’a göre değişir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bakır bir hatta hız düşüşü ya da kopma görüyorsanız önce <strong>kablo sertifikasyonu</strong> (uzunluk, ekleme, kıvrılma, kılıf bütünlüğü, NEXT ve dönüş kaybı) ve <strong>PoE bütçesi</strong> (kablo direnci × akım = gerilim düşümü) ölçün. 100 m sınırını aşan “çalışan” hatlar genellikle 1000BASE-T’de düşük hıza düşer veya aralıklı hata verir; geçici çalışma kalıcı doğrulama değildir.
</div>
`;
