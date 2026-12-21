export default String.raw`
<h3>Pil ömrü bir mimari kararıdır</h3>
<p>Pille çalışan bir düğümde ortalama akım tüketimi, pil kapasitesi ve ömür arasındaki ilişki basittir: <span class="inline-math">$t = Q / I_{ort}$</span>. Zor olan, <span class="inline-math">$I_{ort}$</span>'u hesaplamak ve düşürmektir. Düğüm genellikle zamanının çok küçük bir kısmında aktiftir; geri kalanında uyur. Bu yüzden enerji bütçesi çalışma modlarının akım–süre çarpımlarının periyoda bölünmesiyle bulunur.</p>

<div class="fcard">
  <span class="flabel">ORTALAMA AKIM VE PİL ÖMRÜ</span>
  <div class="fmath">$$I_{ort} = \frac{\sum_i I_i\,t_i}{T}, \qquad t_{pil} = \frac{Q_{pil}}{I_{ort}} \quad (\text{aynı birimlerle})$$</div>
  <p>Akımlar mA, süreler saat cinsinden alınırsa <span class="inline-math">$t_{pil}$</span> saat çıkar. Örneğin 220 mAh düğme pil ve 310 µA ortalama akım: <span class="inline-math">$220/0{,}310 = 709{,}9$</span> saat ≈ 29,6 gün.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Düğüm enerji bütçesi</h4>
  <ol>
    <li>Periyot 10 s. Uyku: 9,9 s boyunca 10 µA. Uyanık: 0,1 s boyunca ortalama 30 mA (sensör + radyo + CPU).</li>
    <li><span class="inline-math">$I_{ort} = (10\,\mu A \times 9{,}9\,s + 30\,mA \times 0{,}1\,s) / 10\,s = (99 + 3000)\,\mu A\cdot s / 10\,s = 309{,}9\,\mu A$</span>.</li>
    <li>220 mAh pil ile ömür: <span class="inline-math">$220\,mAh / 0{,}3099\,mA = 709{,}9\,h \approx 29{,}6$</span> gün.</li>
    <li>Uyanık süre 0,1 s'den 0,02 s'ye indirilirse: <span class="inline-math">$I_{ort} = (99 + 600)/10 = 69{,}9\,\mu A$</span> → ömür <span class="inline-math">$220/0{,}0699 \approx 3147\,h \approx 131$</span> gün. Uyanık süre 5 kat azalırken ömür 4,4 kat arttı.</li>
  </ol>
</div>

<p>Bu hesap ideal pil varsayar; gerçekte pilin kendi kendine boşalması, sıcaklık, regülatörün quiescent akımı ve düğme pilin yüksek darbe akımlarındaki iç direnci devreye girer. Özellikle radyo vericisi 100 mA çekerken bir CR2032'nin gerilimi çökebilir; bu yüzden büyük kondansatör veya farklı pil kimyası gerekir. Enerji bütçesini yalnızca ortalama akımla değil, tepe akım ve gerilim düşümüyle de kontrol edin.</p>

<h3>Güvenli önyükleme ve güven kökü</h3>
<p>Bağlantılı bir üründe saldırganın hedefi genellikle yeni yazılım yüklemek veya mevcut yazılımı okumaktır. Savunma, donanımda değiştirilemeyen bir <strong>güven kökünden</strong> başlar. Güvenli önyükleme zinciri şöyle işler:</p>
<ol>
  <li>Reset sonrası ROM'daki birincil önyükleyici, Flash'taki ikincil önyükleyicinin özetini ve imzasını doğrular.</li>
  <li>İkincil önyükleyici uygulamayı (veya A/B yuvalarından seçileni) doğrular.</li>
  <li>Doğrulama başarısızsa cihaz uygulamaya geçmez; güncelleme kipinde kalır veya güvenli bir yedek görüntüye döner.</li>
</ol>

<p>STM32F4'te okuma koruması (RDP) seviyeleri hata ayıklama erişimini sınırlar: seviye 0 açık, seviye 1 hata ayıklama portunu kilitler ancak toplu silmeyle geri alınabilir (bu da cihazı sıfırlar), seviye 2 ise geri döndürülemez ve SWD kalıcı olarak kapanır. Seviye 2'yi yalnızca üretim hattında ve güvenli bir güncelleme yolunuz varsa kullanın. Cortex-M23 ve M33 gibi çekirdeklerde TrustZone-M, güvenli ve güvenli olmayan yazılımı donanımda ayırır; Cortex-M4'te bu izolasyon MPU ve yazılım katmanlarıyla sağlanır.</p>

<div class="fcard">
  <span class="flabel">GÜVENLİ ÖNYÜKLEME ZİNCİRİ</span>
  <div class="fmath">$$\text{Boot ROM} \xrightarrow{\text{hash+imza}} \text{Bootloader} \xrightarrow{\text{hash+imza}} \text{Uygulama (A veya B)}$$</div>
  <p>Her halka bir sonrakini çalıştırmadan önce özetini (SHA-256) ve imzasını (ECDSA P-256 / Ed25519) doğrular. Genel anahtar yonganın korumalı alanında (OTP, opsiyon baytları veya güvenli öğe) saklanır; cihaz başına değişmez.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: İmza doğrulama ve geri alma</h4>
  <ol>
    <li>Yeni firmware paketi: 100 KB görüntü + 64 bayt başlık (sürüm, uzunluk, SHA-256 özeti, imza).</li>
    <li>Cihaz indirilen paketin özetini hesaplar, başlıktaki özetle karşılaştırır; ardından imzayı gömülü genel anahtarla doğrular.</li>
    <li>İmza geçersizse (ör. saldırgan paketi değiştirdi) yazma reddedilir ve mevcut yuva çalışmaya devam eder.</li>
    <li>İmza geçerliyse yeni yuva yazılır, deneme sayacı kurulur ve reset atılır. Yeni görüntü açılmazsa 3 denemeden sonra önyükleyici eski yuvaya döner; böylece "tuğlaya dönme" riski ortadan kalkar.</li>
  </ol>
</div>

<h3>Ürünleşme: kalibrasyon, test ve izlenebilirlik</h3>
<p>Laboratuvarda çalışan kart ile binlerce üretilen kart arasındaki farkı kapatmak için üretim süreci tasarlanır. Tipik bir hat:</p>
<ul>
  <li><strong>Test noktaları ve fikstür:</strong> SWD, UART ve besleme için pogo pinler; kart yerleştirilir, güç verilir, ürün yazılımı yüklenir.</li>
  <li><strong>Seri numarası ve kalibrasyon:</strong> Her karta benzersiz seri numarası yazılır; sensör ofset/kazanç düzeltmeleri ölçülüp Flash'ın korumalı bir bölgesine CRC'siyle kaydedilir.</li>
  <li><strong>Kendi kendini test (POST):</strong> GPIO, ADC referansı, saat frekansı, I²C/SPI cihaz kimlikleri ve akım tüketimi sınır değerlerle kontrol edilir.</li>
  <li><strong>Isıl/çevresel eleme:</strong> Erken arızaları yakalamak için sıcaklık döngüsü; EMC/ESD testleri ürün sertifikasyonu için.</li>
  <li><strong>Kayıt:</strong> Her kartın test sonucu, yazılım sürümü ve kalibrasyon verisi veritabanına işlenir; saha dönüşlerinde izlenebilirlik sağlar.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 3: Kalibrasyon doğruluğu</h4>
  <ol>
    <li>Bir sıcaklık sensörü iki noktada ölçülüyor: 0 °C'de ham kod 402, 100 °C'de ham kod 3686 olsun.</li>
    <li>Kazanç: <span class="inline-math">$k = (100 - 0)/(3686 - 402) = 100/3284 = 0{,}03045\,°C/kod$</span>.</li>
    <li>Ofset: <span class="inline-math">$b = 0 - k \times 402 = -12{,}24\,°C$</span>. Formül: <span class="inline-math">$T = 0{,}03045 \times kod - 12{,}24$</span>.</li>
    <li>Kalibrasyon sabitleri iki float (8 bayt) + CRC-16 (2 bayt) olarak saklanır; CRC tutmazsa cihaz fabrika varsayılanlarını kullanır ve test bayrağı kaldırır.</li>
  </ol>
</div>

<h3>OTA ve saha güvenliği</h3>
<p>Sahadaki cihazlar için güncelleme bir <em>fleet management</em> problemidir: paket imzalanır, sürüme ve donanım revizyonuna göre hedeflenir, dalga dalga (canary → %10 → %100) dağıtılır. Cihaz güncellemeyi arka planda indirir, imzayı doğrular, yedek yuvaya yazar ve bir sonraki uygun anda (ör. kullanıcı etkileşimi yokken) yeniden başlar. Başarısız açılmalar otomatik geri alınır ve telemetriyle raporlanır.</p>

<p>Mevzuat tarafında Avrupa Birliği'nin <strong>Siber Dayanıklılık Yasası (CRA, Regulation (EU) 2024/2847)</strong> 10 Aralık 2024'te yürürlüğe girdi; ana yükümlülükler 11 Aralık 2027'de uygulanmaya başlayacak. Üreticilerden güvenlik açıklarını yönetmeleri, güvenlik güncellemelerini desteklemeleri, teknik dokümantasyon ve yazılım malzeme listesi (SBOM) sağlamaları bekleniyor. Bu yüzden güvenli önyükleme, imzalı OTA ve telemetri artık yalnızca "iyi mühendislik" değil, pazar erişimi için tasarım gereksinimidir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Enerji bütçesini yalnızca çekirdek akımıyla hesaplayıp sensör, LED ve regülatör tüketimini unutmak; uyku moduna geçmeden önce kullanılmayan pinleri yüzen (floating) bırakmak; güvenli önyükleme için imza doğrulaması yerine yalnızca CRC kullanmak; RDP seviye 2'yi geliştirme kartında açıp kartı bir daha programlayamamak; OTA'da sürüm düşürmeyi engellememek ve kalibrasyon verisini yedeklemeden silmek.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek saha verileri çoğu zaman ortalama akım tahmininden yüksek çıkar. Bunun en yaygın nedenleri: uyanma sayısının beklenenden fazla olması, sensörlerin güç kapılarıyla kapatılmaması, radyo yeniden bağlantılarının uzun sürmesi ve düşük sıcaklıkta pil kapasitesinin düşmesi. Üründe en az bir kez gerçek akım profili (ör. Nordic PPK2 veya INA219) çıkarın; ilk 24 saatlik ölçüm, tasarımın gerçekten iddia edildiği gibi davranıp davranmadığını gösterir.
</div>
`;
