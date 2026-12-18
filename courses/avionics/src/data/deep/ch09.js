export default String.raw`
<h3>1. EWIS: kablajın yasal tanımı</h3>
<p><strong>14 CFR 25.1701</strong> (ve karşılığı olan EASA CS-25.1701), <em>Electrical Wiring Interconnection System</em> (EWIS) kavramını tanımlar: uçakta elektrik enerjisi (veri ve sinyal dâhil) iletmek üzere kurulmuş kablolar, konnektörler, sonlandırma elemanları, klemensler, topraklama/bağlama elemanları, ek parçalar, koruyucu kılıflar, ekranlar, kelepçeler, kablo bağları, etiketler ve sızdırmazlık elemanları. Tip tasarımına dahil olmayan taşınabilir cihazlar, uygun sertifikasyona sahip ekipmanların iç kablajı ve fiber optikler kapsam dışındadır.</p>
<p>Temel gereksinimler (25.1703 civarı):</p>
<ul>
  <li>Her EWIS bileşeni amacına uygun tipte ve tasarımda olmalı, imalat sınırlarına uygun kurulmalıdır.</li>
  <li>Kurulum mekanik zorlanmayı en aza indirmelidir.</li>
  <li>Tel seçimi; bilinen özellikleri ve <strong>ark izi (arc tracking)</strong> riski dikkate alınarak yapılmalıdır.</li>
  <li>Ana güç kabloları fuselage deformasyonuna karşı makul esneklik payı taşımalıdır.</li>
  <li>Nem birikme bölgelerinde EWIS korunmalıdır.</li>
  <li>Yakıt, hidrolik, oksijen ve su/sanitasyon sistemlerinden güvenli ayrım sağlanmalıdır.</li>
  <li>Bağımsız güç kaynaklarına ait EWIS yolları yeterince ayrılmalı, ortak toprak noktası paylaşılmamalıdır.</li>
</ul>
<p>FAA’nın EWIS düzenlemesi 2007’de yayımlandı ve bakım muayeneleri, onarım, değişiklik ve sürekli hava elverişliliği süreçlerine kablajın sistematik olarak dâhil edilmesini zorunlu kıldı.</p>

<h3>2. Kapton dersi ve yaşlanan kablaj</h3>
<p>Poliimid (Kapton) yalıtım, 1970’lerden itibaren hafiflik ve yüksek sıcaklık dayanımı nedeniyle askeri ve ticari uçaklarda yaygınlaştı. Ancak saha tecrübesi, yalıtımın mekanik hasar, nem ve kirlilikle birleştiğinde <strong>ıslak ark izi (wet arc tracking)</strong> geliştirebildiğini gösterdi: Yüzeydeki küçük bir çatlakta başlayan kısmi ark, poliimidi karbonlaştırır; karbon iletken bir yol oluşturur ve ark bu yol boyunca ilerleyerek yalıtımı yakabilir. Düşük enerjili, kesintili bu arklar standart devre kesicileri her zaman açtırmaz.</p>
<p>İki dönüm noktası vakası:</p>
<ul>
  <li><strong>TWA Flight 800 (1996):</strong> Boeing 747’nin merkez kanat yakıt tankındaki buhar patlaması sonucu uçak düştü. NTSB’nin nihai raporu patlamanın kaynağını tank içindeki yanıcı buhar olarak belirledi ve kısa devreden kaynaklanan elektriksel arkın olası ateşleme kaynağı olarak değerlendirildi; yakıt göstergesi kablajı ve tesisat incelemede önemli yer tuttu. Sonrasında yakıt tankı güvenliği, kablo ayrımı, ark arıza koruması ve yaşlanan kablaj muayenesi konusunda geniş çaplı düzenlemeler geldi.</li>
  <li><strong>Swissair Flight 111 (1998):</strong> MD-11’in Atlantik üzerindeki düşüşüne giden yangın, kokpit üstü bölgede başladı. TSB Canada, eğlence sistemi kablosunda ark izi tespit etti ve yangın başlangıcıyla ilişkilendirdi; onaysız/yetersiz belgelenmiş tesisat değişikliği, yanıcı yalıtım malzemeleri, sertifikasyon ve bakım süreçlerindeki boşluklar raporun temel bulguları arasında yer aldı. Sonrasında yanıcılık testleri, tesisat muayeneleri ve sertifikasyon kuralları sıkılaştırıldı.</li>
</ul>
<p>Bu vakalar, kablajın yalnızca “tel çekmek” olmadığını; malzeme seçimi, güzergâh, bakım kaydı, değişiklik yönetimi ve sertifikasyonun ayrılmaz bütünü olduğunu gösterdi.</p>

<h3>3. Standartlar zinciri</h3>
<table>
  <thead><tr><th>Katman</th><th>Örnek standartlar</th><th>Ne tanımlar?</th></tr></thead>
  <tbody>
    <tr><td>Düzenleme / hava elverişliliği</td><td>14 CFR / CS-25 (EWIS), FAR 25.853</td><td>Uçak seviyesinde zorunlu güvenlik gereksinimleri</td></tr>
    <tr><td>Sistem / kurulum</td><td>SAE AS50881H, AIR6808A</td><td>Hava aracı kablajı seçimi, yönlendirme, koruma, kurulum</td></tr>
    <tr><td>Çevresel nitelik</td><td>RTCA DO-160G / EUROCAE ED-14G</td><td>Ekipmanın sıcaklık, titreşim, EMC, yıldırım, alev testleri</td></tr>
    <tr><td>EMC / E3</td><td>MIL-STD-461G, MIL-STD-464C</td><td>Ekipman ve sistem elektromanyetik uyumluluk/etki gereksinimleri</td></tr>
    <tr><td>İşçilik</td><td>IPC/WHMA-A-620F (Sınıf 1/2/3), NASA-STD-8739.4A, ECSS-Q-ST-70-26C</td><td>Krimp, lehim, ekran, harness kabul kriterleri ve süreç kontrolü</td></tr>
    <tr><td>Kalite yönetimi</td><td>AS9100, AS9102C, NADCAP</td><td>Kalite sistemi, ilk makale muayenesi, özel süreç akreditasyonu</td></tr>
    <tr><td>Bileşen / arayüz</td><td>MIL-DTL-38999, AS85049, MIL-STD-1553B, ARINC 429/664, MIL-STD-1760</td><td>Konnektör, aksesuar, veri yolu ve arayüz standartları</td></tr>
  </tbody>
</table>

<h3>4. Muayene, onarım ve konfigürasyon</h3>
<p><strong>Muayene:</strong> Zonal muayene, kablo demetlerinin bulunduğu bölgeleri belirli aralıklarla kontrol eder: gevşek kelepçe, aşınma, sıvı sızıntısı, aşırı bükülme, ısı hasarı, yabancı cisim. Gerektiğinde ayrıntılı görsel inceleme, ölçüm ve test yapılır.</p>
<p><strong>Onarım:</strong> Hasar tespit edildiğinde “yerinde halletmek” yaklaşımı yasaktır. Onaylı bakım verisi (SRM/ESPM veya üretici talimatı) hangi onarımın yapılabileceğini, hangi parçaların kullanılacağını, boy ve empedans gereksinimlerini, kaç ek yapılabileceğini tanımlar. Ek yapılan hatta test ve kayıt zorunludur.</p>
<p><strong>Konfigürasyon:</strong> Her değişiklik mühendislik değişiklik emri, güncellenmiş çizim/kablo listesi ve as-built kayıt ile izlenir. Hangi uçağın hangi revizyonda olduğu bilinmeden güvenli bakım yapılamaz.</p>

<div class="callout warn">
  <strong>Kritik ayrım.</strong> “Bu kabloyu değiştirdim, çalışıyor” demek, hava elverişliliği açısından yeterli değildir. Doğru parça, doğru boy, doğru güzergâh, doğru ekran, doğru test ve doğru kayıt birlikte gerekir.
</div>
`;
