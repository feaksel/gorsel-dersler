export default String.raw`
<h3>1. ARINC 429: basitlik ve belirlenimcilik</h3>
<p>ARINC 429, ticari havacılıkta yaygın kullanılan, tek yönlü (simplex), yayın esaslı bir veri yoludur. Bir verici (source) aynı hatta en fazla <strong>20 alıcıya</strong> (sink) veri yayınlar. Çift yönlü konuşma gerekiyorsa iki ayrı hat kullanılır. Tipik tanım:</p>
<table>
  <thead><tr><th>Özellik</th><th>Değer</th></tr></thead>
  <tbody>
    <tr><td>Veri hızı</td><td>Düşük hız: 12,5 kbps (12–14,5 kbps); yüksek hız: 100 kbps ± %1</td></tr>
    <tr><td>Kodlama</td><td>Bipolar sıfıra dönüşlü (BPRZ), üç seviyeli: +10 V, 0, −10 V (diferansiyel)</td></tr>
    <tr><td>Kelime</td><td>32 bit: 8 bit etiket, 2 bit SDI, 19 bit veri/BNR-BCD, 2 bit SSM, 1 bit eşlik</td></tr>
    <tr><td>Kablo</td><td>78 Ω ekranlı burgulu çift; ekran her iki uçta ve varsa ara noktalarda topraklanır</td></tr>
    <tr><td>Verici / alıcı empedansı</td><td>Verici ~75 ± 5 Ω (A/B arasında eşit); alıcı ≥ 8 kΩ</td></tr>
    <tr><td>Kelimeler arası boşluk</td><td>En az 4 bit süresi NULL (0 V)</td></tr>
  </tbody>
</table>
<p>Bit hücresinin ilk yarısında hat +10 V veya −10 V’tur; ikinci yarısında sıfıra döner. Bu dönüş, alıcının saat sinyalini veriden çıkarmasını sağlar. Aynı hatta düşük ve yüksek hız karıştırılamaz. Maksimum hat uzunluğu standartta sabit değildir; alıcı sayısı, hat kapasitesi ve zayıflamaya bağlıdır (tipik sistemlerde 150 ft altı yaygın, koşullar uygunsa 300 ft üzeri mümkün). Genel sistem kapasitesi sınırları düşük hız için 30 nF, yüksek hız için 10 nF mertebesindedir.</p>

<h3>2. MIL-STD-1553B: askeri aviyoniğin omurgası</h3>
<p>1553B, komut-yanıt esaslı, çift yedekli bir çoklu veri yoludur. Üç terminal türü vardır: <strong>Bus Controller (BC)</strong> trafiği yönetir, <strong>Remote Terminal (RT)</strong> komutlara yanıt verir, <strong>Bus Monitor (BM)</strong> pasif dinler. Tek BC, en fazla 31 RT’ye adres verebilir.</p>
<table>
  <thead><tr><th>Özellik</th><th>Değer</th></tr></thead>
  <tbody>
    <tr><td>Veri hızı / kodlama</td><td>1 Mbps, Manchester II</td></tr>
    <tr><td>Kablo</td><td>Ekranlı twinax; Z₀ 70–85 Ω (tipik 78 Ω @ 1 MHz); kapasitans ≤ 30 pF/ft; burgu ≥ 4/ft</td></tr>
    <tr><td>Sonlandırma</td><td>Her iki uçta 78 Ω ± %2</td></tr>
    <tr><td>Stub</td><td>Transformatörlü tipik olarak ≤ 20 ft; doğrudan kuplaj genellikle &lt; 1 ft</td></tr>
    <tr><td>Kuplaj</td><td>Transformatör oranı 1:1,41; hata izolasyon dirençleri (tipik ~0,75 Z₀) ana hattı korur</td></tr>
    <tr><td>Yedeklilik</td><td>A ve B olmak üzere iki bağımsız hat</td></tr>
  </tbody>
</table>
<p>Stub uzunluğu, yansımayı sınırlamak için tanımlanmıştır. Her stub ana hatta bir yük (dolayısıyla bir empedans süreksizliği) ekler; transformatörlü kuplaj bu yükü ve ortak mod gürültüsünü azaltır. Ayrıca 1553 sinyali için 20 ft stub’dan dönen yansıma, bit süresiyle karşılaştırıldığında dalga biçimini bozabilecek kadar gecikebilir.</p>

<h3>3. AFDX / ARINC 664 Part 7 ve Ethernet</h3>
<p>ARINC 664 Part 7 (AFDX), ticari Ethernet’in (IEEE 802.3 MAC, IP, UDP) üzerine <strong>deterministik</strong> bir ağ katmanı ekler:</p>
<ul>
  <li><strong>Tam çift yönlü, anahtarlamalı</strong> yıldız topoloji; 10/100 Mbps (fiziksel katman ARINC 664 Part 2’de tanımlanır).</li>
  <li><strong>Çift yedekli ağ:</strong> A ve B ağları, ayrı anahtarlar ve kablolarla kurulur; çerçeveler iki ağda eşzamanlı gönderilir.</li>
  <li><strong>Sanal bağlantılar (Virtual Link, VL):</strong> kaynak-hedef arasında garanti edilen bant genişliği, sınırlı gecikme ve jitter. Trafik şekillendirme <em>BAG</em> (Bandwidth Allocation Gap) değerleri (1, 2, 4, 8, 16, 32, 64, 128 ms) ile yapılır.</li>
  <li><strong>Fiziksel ortam:</strong> 100 Ω quadrax kablo (100BASE-TX) veya fiber optik; 1000BASE-T ve üzeri için 4 çiftli kablolar/fiber.</li>
</ul>
<p><strong>ARINC 801</strong> fiber konnektör sistemi, 1,25 mm zirkonya seramik ferrule kullanan cinsiyetsiz #16 termini ve MIL-DTL-38999 tarzı gövde ile 2–32 kanal optik bağlantı sağlar. Tek mod (1310/1550 nm) ve çok mod (850/1300 nm) seçenekleri; PC, UPC ve APC yüzey cilaları vardır. Temizlik, sonlandırma kalitesi ve ölçüm (insertion loss / return loss) fiberin krimpe eşdeğer disiplinidir.</p>

<h3>4. Koaksiyel, güç ve diskret hatlar</h3>
<table>
  <thead><tr><th>Kablo (MIL-DTL-17 örnekleri)</th><th>Z₀</th><th>Yapı / kullanım</th><th>Dikkat</th></tr></thead>
  <tbody>
    <tr><td>M17/113-RG316</td><td>50 Ω</td><td>İnce, esnek; dahili RF jumper</td><td>Yüksek kayıp; 3 GHz sınırı; bükülme yarıçapı sınırlı</td></tr>
    <tr><td>M17/128-RG400</td><td>50 Ω</td><td>Çift örgülü, düşük kayıp; anten/radyo</td><td>Daha kalın ve ağır; 12 GHz sınıfı</td></tr>
    <tr><td>M17/130-RG402</td><td>50 Ω</td><td>Yarı sert koaksiyel; kısa mikro dalga bağlantıları</td><td>Şekillendirilmiş; bükülme sınırı üreticiye bağlı</td></tr>
    <tr><td>M17/176-00002</td><td>77 ± 7 Ω</td><td>Twinax; 1553 veri yolu</td><td>Stub, sonlandırma, ekran 360°</td></tr>
  </tbody>
</table>
<p><strong>Güç hatları:</strong> 28 V DC, 115/200 V AC 400 Hz ve 270 V DC gibi sistemlerde kesit; akım, gerilim düşümü, kısa devre koordinasyonu ve yalıtım koordinasyonuna göre seçilir. 400 Hz, 50 Hz’e göre daha yüksek endüktif reaktans ve cilt etkisi demektir; iletken seçimi ve güzergâh buna göre değerlendirilir.</p>
<p><strong>Diskret hatlar:</strong> 28 V DC açma/kapama komutları, durum geri bildirimleri ve interloklar tek tellerle taşınır. Bu hatlarda ortak dönüş, kısa devre koruması, endüktif yük sönümleme (flyback diyot/varistör) ve mantık seviyeleri önemlidir.</p>

<div class="worked">
  <h4>Çözümlü örnek: sonlandırma hatası</h4>
  <p>78 Ω twinax hattın ucuna yanlışlıkla 100 Ω sonlandırma takılırsa yansıma katsayısı:</p>
  <p><span class="inline-math">$\Gamma=\dfrac{100-78}{100+78}=0{,}1236$</span>, yani gelen dalganın yaklaşık <strong>%12,4</strong>’ü geri yansır. VSWR <span class="inline-math">$\approx(1+0,124)/(1-0,124)=1{,}28$</span>. Açık uçta ise <span class="inline-math">$\Gamma=+1$</span>, kısa devrede <span class="inline-math">$\Gamma=-1$</span> olur; her iki durumda da dalga tamamen yansır.</p>
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Veri yolu arızalarında önce fiziksel katmanı doğrulayın: sonlandırma dirençleri doğru mu, ekran 360° bağlı mı, stub uzunluğu sınırda mı, kablo empedansı doğru mu? Çoğu “protokol hatası” aslında yansıma, ortak mod gürültüsü veya gevşek bir konnektörden kaynaklanır.
</div>
`;
