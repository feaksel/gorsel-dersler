export default String.raw`
<h3>DO-254/ED-80: hava aracı elektronik donanımı</h3>
<p><strong>RTCA DO-254 / EUROCAE ED-80</strong>, 19 Nisan 2000'de yayımlandı. FAA 2005'te AC 20-152 ile tanıdı; güncel kabul edilebilir uyumluluk yöntemi <strong>AC 20-152A</strong> (EASA karşılığı AMC 20-152A) ile DO-254/ED-80'e atıf yapılır. DO-254, karmaşık hava aracı elektronik donanımının (AEH) tasarım güvencesini düzenler: FPGA, PLD, ASIC gibi özel mikro kodlanmış bileşenler, devre kartı montajları (CBA), hat değiştirilebilir birimler (LRU), hibrit devreler ve çoklu çip modülleri. Ticari hazır (COTS) bileşenler de kullanıldıkları bağlamda değerlendirilir.</p>
<div class="callout">
  <strong>Güncel sürüm notu.</strong> 2026 sonu itibarıyla yayımlanmış güncel sürüm DO-254/ED-80'dir. RTCA SC-243 ve EUROCAE WG-128 bünyesinde <strong>DO-254A / ED-80A</strong> güncellemesi üzerinde çalışılmaktadır; yayımlanmadan önce yeni sürüm hükümlerini bağlayıcı kabul etmemek gerekir. Projede hangi sürümün kullanılacağı sertifikasyon esasıyla teyit edilmelidir.
</div>

<h3>Basit mi, karmaşık mı?</h3>
<p>DO-254 bir donanım kalemini <strong>basit</strong> (simple) veya <strong>karmaşık</strong> (complex) olarak sınıflandırır. Basit donanım, davranışı tüm öngörülebilir çalışma koşullarında <em>kapsamlı bir belirlenimci test ve analiz bileşimiyle</em> kanıtlanabilen donanımdır. Karmaşık donanımda bu mümkün değildir; tasarımın nasıl geliştirildiğini gösteren süreç kanıtı da gerekir. Bir kapı dizisi veya küçük bir kod çözücü basit olabilirken, binlerce durum içeren bir FPGA görüntü işleme hattı tipik olarak karmaşıktır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Sınıflandırma ve seviye kararı</h4>
  <ol>
    <li><strong>8 girişli sabit kod çözücü:</strong> 256 olası girişin tamamı belirlenimci testle denenebilir ve doğrulanabilir → basit donanım adayı. Yine de seviyeye uygun doğrulama planı ve kapsama kanıtı gerekir.</li>
    <li><strong>Uçuş kontrol kartı üzerindeki FPGA:</strong> içinde filtre, durum makinesi ve seri veri yolu denetleyicisi var; tüm kombinasyonları test etmek pratik değil → karmaşık donanım. Seviye B ise tam DO-254 yaşam döngüsü ve doğrulama hedefleri uygulanır.</li>
    <li><strong>COTS güç regülatörü:</strong> karmaşık değildir; tedarikçi verisi, saha deneyimi ve kart seviyesi doğrulama ile uygunluğu gerekçelendirilir. Ancak kullanım koşulları (sıcaklık, yük, giriş gerilimi) DO-160G profiliyle uyumlu olmalıdır.</li>
  </ol>
</div>

<h3>Yaşam döngüsü ve sertifikasyon verileri</h3>
<p>DO-254'nin ana süreçleri şunlardır: gereksinim yakalama, kavramsal tasarım, ayrıntılı tasarım, gerçekleştirme (kodlama/sentez/yerleştirme), üretime geçiş, doğrulama; bunları destekleyen planlama, konfigürasyon yönetimi, süreç güvencesi ve sertifikasyon irtibatı süreçleri sarar. Tipik sertifikasyon verileri:</p>
<ul>
  <li><strong>PHAC (Plan for Hardware Aspects of Certification):</strong> Seviye, yaşam döngüsü, basit/karmaşık gerekçesi, araç stratejisi, önceki geliştirilmiş donanım kullanımı.</li>
  <li><strong>HVP (Hardware Verification Plan):</strong> Gereksinimlerin hangi yöntemle (inceleme, analiz, simülasyon, test) doğrulanacağı, bağımsızlık ve kapsama hedefleri.</li>
  <li><strong>Üst düzey çizim, HCI (Hardware Configuration Index), HAS (Hardware Accomplishment Summary):</strong> Onaylı konfigürasyonun kimliği ve hedeflerin nasıl karşılandığı.</li>
</ul>

<h3>Doğrulama yöntemleri ve kapsama</h3>
<p>Donanım doğrulamasında inceleme, analiz, simülasyon ve test birlikte kullanılır. Tasarımın her katmanı doğrulanır: gereksinimlerin doğruluğu, kavramsal mimari, ayrıntılı mantık, sentez sonrası ağ listesi, zamanlama ve hedef donanım. Seviye A ve B'de doğrulamanın bağımsızlığı, daha derin kapsam analizi, kapı seviyesi simülasyonu ve yapılandırılmış (constrained-random, formal) doğrulama teknikleri öne çıkar. Üretim testi ise her fiziksel birimin doğru üretildiğini gösterir; tasarım doğrulamasının yerini tutmaz.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Arıza oranı ve yedeklilik</h4>
  <ol>
    <li>Bir FPGA'nın tahmini kalıcı arıza oranı 250 FIT olsun. 1 FIT = 1 arıza / $10^9$ saat olduğundan $\lambda = 250 \times 10^{-9} = 2{,}5 \times 10^{-7}$ / saattir.</li>
    <li>Tek kanallı bir sistemde bu, $10^{-7}$ hedefini aşar. İki bağımsız kanal VE kapısıyla birleşirse $(2{,}5 \times 10^{-7})^2 = 6{,}25 \times 10^{-14}$ / saat elde edilir.</li>
    <li>Ancak tek bir FPGA içindeki iki mantık kanalı fiziksel olarak aynı silikonda ve aynı konfigürasyonda ise bağımsız değildir; tek bir iyonlaşma olayı, saat hatası veya konfigürasyon yükleme hatası iki kanalı birden etkileyebilir. Bu durumda CCA ve DO-254 seviye/kanıt değerlendirmesi gerekir.</li>
  </ol>
</div>

<h3>Araç nitelendirme (tool assessment and qualification)</h3>
<p>DO-254'te araçlar iki açıdan değerlendirilir: (1) aracın çıktısı bağımsız olarak doğrulanıyor mu (ör. sentez sonrası ağ listesi simülasyon ve hedef testlerle doğrulanıyor mu?), (2) araç doğrulama sürecinde kullanılıyorsa hatası kanıtı geçersiz kılar mı? DO-254 geleneksel olarak, çıktısı bağımsız değerlendirilmeyen araçlar için seviye A, B ve C'de araç nitelendirmesi ister; doğrulama araçları için seviye A ve B'de araç değerlendirmesi yapar. DO-330'un TQL seviyeleri bu çalışmalarda kılavuz olarak kullanılabilir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Araç ve kapsama kararı</h4>
  <ol>
    <li><strong>Sentez aracı, Seviye B, sentez sonrası ağ listesi kapı seviyesi simülasyon ve hedef testlerle doğrulanıyor:</strong> çıktı bağımsız değerlendirildiği için araç nitelendirmesi gerekmez; ancak araç sürümü ve ayarları konfigürasyona kaydedilir.</li>
    <li><strong>Aynı sentez aracı, çıktısı hiç simüle edilmiyor:</strong> Seviye B'de araç nitelendirmesi gerekir; DO-330 TQL mantığıyla yüksek güvence (ör. TQL-2 mertebesi) beklenir.</li>
    <li><strong>Kapsama:</strong> 1.200 olası kalıcı arıza noktasından 1.140'ı tespit edilebiliyorsa kapsama $1140/1200 = 0{,}95$, yani %95'tir. Kalan 60 nokta için ya test/analiz eklenir ya da güvenli olduğu analizle gerekçelendirilir; “yeterince iyi” bir yüzde eşiği yoktur.</li>
  </ol>
</div>

<h3>Önceki geliştirilmiş donanım, IP ve COTS</h3>
<p>Hazır IP çekirdekleri, önceki projelerden kalan bloklar ve COTS bileşenler zaman kazandırır ama kanıt yükümlülüğünü ortadan kaldırmaz. Kullanım gerekçesi; bileşenin güvenlik seviyesi, kullanım ortamı, tedarikçi kanıtları, saha deneyimi, bilinen hataları (errata) ve entegrasyon doğrulamasını içerir. Örneğin üçüncü taraf bir PCIe IP'si Seviye A sistemde kullanılacaksa, IP'nin geliştirme güvencesi ve kart seviyesinde yapılacak ek doğrulama açıkça planlanmalıdır.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “DO-254 sadece ASIC/FPGA içindir, devre kartı bizim işimiz değil” demek. DO-254 kapsamı LRU ve devre kartı montajlarını da içerir; karmaşıklık gerekçesi doğru yapılmalı ve kart seviyesindeki gereksinimler, güç, saat, arayüz ve doğrulama kanıtları yaşam döngüsüne dâhil edilmelidir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> FPGA ekipleri için en büyük tuzak, tasarımı bitirdikten sonra DO-254 evraklarına başlamaktır. Gereksinim izlenebilirliği ve doğrulama planı ilk günden kurulmazsa, sentez sonrası kapı seviyesi hata ayıklaması kanıtsız kalır ve takvim ciddi biçimde uzar.
</div>
`;
