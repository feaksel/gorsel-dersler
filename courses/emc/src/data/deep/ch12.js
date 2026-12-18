export default String.raw`
<h3>Saha vakalarından öğrenmek</h3>
<p>EMC kuralları ezberlenmez, vakalarla sindirilir. Aşağıdaki üç vaka, ders boyunca işlenen ilkelerin gerçek tasarım senaryolarına nasıl uygulandığını gösteren <strong>öğretici kurgulardır</strong>; sayılar tipik aralıkları temsil eder ve gerçek ürünlerde ölçümle doğrulanmalıdır. Her vakada izlenen sıra aynıdır: ölç → teşhis et (kaynak mı, yol mu?) → en ucuz ve kalıcı müdahaleyi seç → aynı düzenekle yeniden ölç.</p>

<h3>Vaka 1: Anahtarlamalı güç kaynağı (SMPS)</h3>
<p>Bir anahtarlamalı güç kaynağı 30–230 MHz arasında sınıf B ışıma limitini aşıyor. Spektrumda anahtarlama frekansının harmonikleri keskin tepeler halinde görülüyor; kabloda akım pensi belirgin bir ortak mod akımı ölçüyor. Kök neden, anahtarlama düğümündeki yüksek $dv/dt$ geriliminin transformatörün primer–sekonder sargıları arasındaki parazitik kapasite üzerinden şasiye sıçraması ve şasi üzerinden giriş kablosuna dönmesidir. Düzeltme sırası: (1) anahtarlama kenarını yumuşatan snubber; (2) transformatöre ekran sargısı eklenip şasiye bağlanması; (3) girişte ortak mod şok bobini ve Y kapasiteleri; (4) anahtarlama halkasının küçültülmesi ve ekran sonlandırmasının 360° yapılması. Tipik olarak bu adımların toplamı 8–14 dB kazanç sağlar.</p>

<div class="worked">
  <h4>Çözümleme 1 — SMPS gürültü bütçesi</h4>
  <ol>
    <li>Başlangıç: 100 MHz’de ölçülen 52 dBµV/m, sınıf B 3 m limiti 47 dBµV/m (230 MHz altı için 40 dBµV/m; örneğin bu tepe 100 MHz’de olsaydı limit 40 dBµV/m olurdu).</li>
    <li>Snubber ile 4 dB, ekran sargısı ile 5 dB, CM şok + Y kapasitesi ile 6 dB kazanç elde edilirse toplam 15 dB azalma olur.</li>
    <li>47 dBµV/m’den 15 dB düşüş 32 dBµV/m eder; 40 dBµV/m limitine göre 8 dB marj kalır ve 6 dB hedefinin üzerindedir.</li>
    <li>Her adımın katkısı ayrı ölçülmezse hangi müdahalenin işe yaradığı bilinemez; özellikle snubber kayıp gücü artırdığı için gereksiz büyük seçilmemelidir.</li>
  </ol>
</div>

<h3>Vaka 2: Motor sürücüsü ve uzun motor kablosu</h3>
<p>Bir endüstriyel motor sürücüsü, uzun motor kablosu üzerinden çevredeki sensör kablolarına gürültü bindiriyor ve iletim emisyonu limitin üzerine çıkıyor. İnverterin hızlı anahtarlaması motor kablosunun ekranı ile şasi arasında yüksek frekanslı ortak mod akım sürüyor. Çözüm: ekranlı motor kablosu seçilir ve ekran her iki uçta 360° metal kelepçeyle şasiye bağlanır; sürücü çıkışına ortak mod şok bobini ve gerekiyorsa $dv/dt$ filtresi eklenir; sensör kabloları ayrı demette taşınır ve zorunlu kesişmeler 90° yapılır. Motor kablosunun ekranı bir filtre gibi çalışır; sonlandırması doğruysa pahalı bir filtre değişiminden daha etkilidir.</p>

<div class="worked">
  <h4>Çözümleme 2 — Motor kablosu CM akımı ve kazanç</h4>
  <ol>
    <li>Kaba bir bütçeyle 15–25 dB kazanç, ekranı iki uçta 360° sonlandırmaktan; 10–20 dB ortak mod şoktan; 6–15 dB kablo ayrımı ve dik kesişimden gelir.</li>
    <li>Örneğin ölçülen iletim tepesi limitin 12 dB üzerindeyse: 360° ekran 18 dB, CM şok 8 dB kazandırırsa toplam 26 dB azalma olur ve limitin 14 dB altına inilir.</li>
    <li>Ancak kazançlar toplanırken aynı frekansta ve aynı modda ölçüm yapılmalıdır; bir müdahale bir frekansı düşürürken başka bir frekansta rezonans yaratabilir.</li>
  </ol>
</div>

<h3>Vaka 3: ESD ve yıldırım saha arızası</h3>
<p>Kullanıcı erişimine açık bir port, elektrostatik deşarjla bozuluyor. Şemada TVS diyodu görünüyor; ancak PCB’de diyot konektörden uzakta ve ince uzun bir toprak iziyle şasiye bağlanmış. Bu uzun yol, darbe akımının yüksek frekanslı bileşenini yükseltiyor ve korunan entegreye geçit veriyor. Düzeltme: TVS konektörün hemen arkasına taşınır, toprak dönüşü kısa ve geniş bir yüzeyle şasiye bağlanır, veri hattına seri direnç ve uygun küçük kapasite eklenir. Havacılıkta benzer senaryo yıldırımın endüklediği geçicilerle ortaya çıkar; DO-160G Bölüm 22 pin enjeksiyonu ve kablo demeti testleriyle bu dayanım sınanır. Koruma zinciri GDT → seri empedans → varistör → TVS sırasıyla koordine edilir.</p>

<div class="worked">
  <h4>Çözümleme 3 — TVS yerleşimi sayısal örneği</h4>
  <ol>
    <li>8 kV ESD’de tepe akımı 30 A, kaynak empedansı yaklaşık 266,7 Ω’dur. Seri direnç 33 Ω seçilirse TVS’ten geçen akım yaklaşık 26,7 A olur.</li>
    <li>12 V kırpma gerilimli TVS’nin dinamik direnci 0,5 Ω alınırsa kırpma seviyesi $12 + 0,5\times26{,}7 \approx 25{,}3\ \text{V}$ olur.</li>
    <li>10 nH bağlantı endüktansı, 1 ns yükselme süresiyle $10\times10^{-9}\times26{,}7/10^{-9} \approx 267\ \text{V}$ aşma yaratır. 10 nF şönt kapasite ve 33 Ω seri dirençle RC süzgeci bu aşmayı 331 kat azaltıp 0,8 V’a indirir; IC’ye kalan gerilim yaklaşık 26,1 V olur ve 30 V hedefinin altındadır.</li>
    <li>Aynı devrede endüktans 50 nH’ye çıkıp kapasite 1 nF’ye düşerse kalan gerilim yüzlerce volta fırlar. Koruma elemanının yeri ve bağlantı endüktansı, elemanın kendisi kadar önemlidir.</li>
  </ol>
</div>

<h3>Yirmi kural: tasarım gözden geçirmelerinin omurgası</h3>
<p>Aşağıdaki yirmi kural, dersin 13 bölümünü tek sayfada toplar. Her tasarım gözden geçirmesinde (mimari, şema, PCB, kablaj, prototip) ilgili maddeler işaretlenir ve ölçümle doğrulanır.</p>
<div class="key-grid">
  <div><strong>01–02 · Planlama</strong><span>EMC’yi mimari aşamasında planla; her akımın dönüş yolunu bil.</span></div>
  <div><strong>03–06 · Topraklama</strong><span>Döngü alanını küçült; referans düzlemini kesintisiz tut; geniş-kısa bonding; LF yıldız, HF çok nokta.</span></div>
  <div><strong>07–11 · PCB</strong><span>Yığını dönüş yoluna göre seç; hızlı izleri kısa tut; 3W; decoupling halkasını küçült; saat ve kristali koru.</span></div>
  <div><strong>12–13 · Kablaj</strong><span>Çift burgu ve dengeli hat; kabloları ayır, dik kesiştir.</span></div>
  <div><strong>14–15 · Ekranlama</strong><span>Ekranı 360° sonlandır; kutu bütünlüğünü koru (dikiş, conta, petek).</span></div>
  <div><strong>16–18 · Filtreleme</strong><span>Filtreyi kutu girişine koy; gürültünün moduna göre filtre seç; ferriti hedef frekansa göre seç.</span></div>
  <div><strong>19 · Bağışıklık</strong><span>ESD/surge korumasını konektöre yakın, kısa ve geniş toprak dönüşüyle kur.</span></div>
  <div><strong>20 · Doğrulama</strong><span>6 dB marjla ön uyumluluk ölç; düzeneği ve ayarları kaydet.</span></div>
</div>
<p><strong>Topraklama ve bonding kontrol listesi:</strong> Tüm dönüş yolları şemada çizildi mi? PE, sinyal referansı ve şasi ayrı tanımlandı mı? Duyarlı analog devreler tek noktadan mı referans alıyor? HF dönüşler şasiye en yakın noktadan, geniş bağlantıyla mı akıyor? Boyalı/oksitli yüzeyler temizlendi mi? Ekranlar 360° kelepçeyle mi sonlandırıldı? Toprak döngüsü oluşturabilecek iki noktalı bağlantılar gözden geçirildi mi? Sinyal kabloları şasi yarıklarından uzak mı?</p>
<p><strong>Ekranlama ve filtreleme kontrol listesi:</strong> Kapak dikişleri iletken conta veya sıkı temaslı mı? Havalandırma açıklıkları λ/2’den çok küçük mü veya petek mi? Kutuyu geçen her kablo için filtre/feedthrough var mı? Filtre kutu girişinde ve gövdesi şasiye kısa-geniş bağlı mı? Filtre giriş/çıkış kabloları ayrıldı mı? Ortak ve diferansiyel mod bastırması ayrı değerlendirildi mi? Y kapasiteleri kaçak akım ve yalıtım sınırlarına uygun mu? Ferrit hedef frekans ve akım için seçildi mi, doyum riski kontrol edildi mi?</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Yirmi kuralı bir poster gibi duvara asmak ama tasarım gözden geçirmelerinde uygulamamak. EMC, sonradan eklenen bir “test aşaması” değil, her karar anında sorulan bir sorudur. Özellikle mimari ve PCB yığını kararları verildikten sonra yapılan düzeltmeler pahalı ve çoğu zaman kozmetiktir. Kuralları kontrol listesi olarak kullanın, her prototipte ön uyumluluk ölçümü yapın ve sonuçları yazılı olarak arşivleyin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir EMC sorunu çözüldüğünde yalnızca “ne yaptığınızı” değil, “hangi ölçümle doğruladığınızı” da not edin. Ertesi üretim partisinde aynı sorun tekrar ortaya çıkarsa (farklı tedarikçi kapasitörü, değişen kablo uzunluğu, yeni konnektör) bu kayıtlar kök nedeni dakikalar içinde bulmanızı sağlar. Saha geri bildirimini tasarım kurallarına geri yazmak, ekibin kurumsal hafızasını oluşturur.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — tasarım kuralları ve saha pratiği.</li>
  <li>EMC Direktifi 2014/30/EU; CISPR 32 / EN 55032; IEC 61000-4 serisi.</li>
  <li>RTCA DO-160G; MIL-STD-461G — havacılık ve savunma test gereksinimleri.</li>
  <li>Michel Mardiguian, <em>EMI Troubleshooting Techniques</em> — teşhis ve vaka analizleri.</li>
</ul>
`;