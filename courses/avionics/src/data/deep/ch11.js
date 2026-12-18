export default String.raw`
<h3>1. Üretim ortamı: ESD, FOD, temizlik, takım kontrolü</h3>
<ul>
  <li><strong>ESD kontrolü:</strong> İnsan vücudu ve ekipman statik yük biriktirebilir. Hassas aviyonik ve yalıtım malzemeleri ESD korumalı alanda, bilek askısı ve topraklanmış çalışma yüzeyiyle işlenir; ambalajlar ESD korumalıdır.</li>
  <li><strong>FOD (Foreign Object Debris/Damage):</strong> Kesilen tel uçları, yalıtım kırıntıları, etiket artıkları, alet uçları konnektör veya ekipman içine kaçabilir. Kontrollü kesim, artık sayımı, iş sonu temizliği ve kapalı kutular FOD’un temel önlemleridir.</li>
  <li><strong>Takım kontrolü:</strong> Krimp aletleri, pozisyonerler, mastarlar, tork anahtarları ve kesiciler kalibre edilmiş ve kayıtlı olmalıdır. İş sonunda alet sayımı yapılır; eksik alet, potansiyel FOD’dur.</li>
  <li><strong>Temizlik:</strong> Lehim kalıntısı, flux, yağ, iz ve kirlilik yalıtım direncini ve korozyon dayanımını bozar. Temizlik maddeleri malzemeyle uyumlu seçilir; kalıntı bırakmayacak şekilde durulanır ve kurutulur.</li>
  <li><strong>Yetkinlik ve izlenebilirlik:</strong> Operatör ve denetçi eğitimleri belgelenir; malzeme lotu, alet ayarı, işlem adımları ve test sonuçları izlenebilir kayda bağlanır.</li>
</ul>

<h3>2. Test piramidi</h3>
<table>
  <thead><tr><th>Test / kontrol</th><th>Ne arar?</th><th>Tipik yöntem / sınır notu</th></tr></thead>
  <tbody>
    <tr><td>Görsel ve işlem içi muayene</td><td>Krimp kusuru, tel dışarıda, hasarlı yalıtım, yanlış etiket, tork</td><td>Büyütme altında, onaylı kabul kriterlerine göre (IPC/WHMA-A-620, NASA-STD-8739.4)</td></tr>
    <tr><td>Süreklilik / pim haritası</td><td>Açık devre, yanlış pim, kısa devre</td><td>Düşük akımlı ölçüm; beklenen bağlantılar için düşük direnç, ayrı iletkenler arasında yüksek direnç</td></tr>
    <tr><td>İzolasyon direnci (IR)</td><td>Yalıtım hasarı, nem, kirlilik, kaçak yollar</td><td>Genellikle 50–500 V DC test gerilimiyle ölçülür; kabul sınırı (ör. ≥100 MΩ) ürün spesifikasyonundadır</td></tr>
    <tr><td>Dielektrik dayanım (DWV / hi-pot)</td><td>Yalıtımın yüksek gerilime dayanımı</td><td>AC veya DC test gerilimi uygulanır; gerilim ve süre spesifikasyondan alınır; hassas devreye bağlıyken uygulanmaz</td></tr>
    <tr><td>Ekran / yapı bağlantı direnci</td><td>Zayıf ekran sonlandırma, kirli boya, gevşek bağlantı</td><td>Dört telli Kelvin ölçümü; EMI bağlantıları için mΩ mertebesi (ör. 2,5 mΩ faying yüzey, 15 mΩ ekran-gövde hedefi)</td></tr>
    <tr><td>TDR / empedans</td><td>Empedans süreksizliği, kırık, ezilmiş koaksiyel, hatalı konnektör</td><td>Zaman alanı reflektometresi; arıza mesafesini yaklaşık verir</td></tr>
    <tr><td>Insertion / return loss</td><td>Koaksiyel ve fiber hat kalitesi</td><td>Ağ analizörü / optik kaynak-ölçer; frekansa ve standarda göre sınır</td></tr>
    <tr><td>Çevresel nitelik / ESS</td><td>Titreşim, ısı, nem, sızdırmazlık, EMC</td><td>DO-160, MIL-STD-810/461/464, program nitelik testleri</td></tr>
  </tbody>
</table>
<p><strong>Kritik nokta:</strong> IR ve DWV testleri, yalıtımı kanıtlar; ancak yanlış gerilim veya süre hassas ekipmana zarar verebilir. Test planı, hangi testin hangi sırayla, hangi gerilimle ve hangi kabul kriteriyle uygulanacağını açıkça yazmalıdır.</p>

<h3>3. Ölçüm ve arıza teşhisi</h3>
<p>Arıza bulmada sistematik yaklaşım:</p>
<ol>
  <li><strong>Belirtiyi netleştir:</strong> Kalıcı mı, kesintili mi? Titreşim, sıcaklık, nem veya esneme ile tetikleniyor mu? Hangi koşulda ortaya çıkıyor?</li>
  <li><strong>Doğru ölçüm aleti:</strong> Düşük direnç için dört telli Kelvin; süreklilik için düşük test akımı; yalıtım için uygun gerilimli megohmmeter; yüksek hızlı hatlar için TDR/VNA.</li>
  <li><strong>Yarım bölme:</strong> Hattı konnektör, ek veya erişim noktalarından bölerek arızalı segmenti daralt.</li>
  <li><strong>Fiziksel muayene:</strong> Ölçüm sonucu kadar görsel ipuçları (ezik, aşınma, ısı izi, korozyon, gevşek kontak) önemlidir.</li>
  <li><strong>Onaylı onarım ve doğrulama:</strong> Arıza bulunduktan sonra onaylı bakım verisiyle onarılır; aynı testler tekrarlanır ve kayıt güncellenir.</li>
</ol>
<div class="fcard"><span class="flabel">KELVIN ÖLÇÜMÜ</span><div class="fmath">$$R_{\text{bağlantı}}=\frac{V_{\text{ölçülen}}}{I_{\text{test}}}\quad(\text{test uçları direnci yok sayılır})$$</div><p>İki telli multimetre, test uçlarının ve kabloların direncini de ölçüme ekler. Birkaç miliohm’luk bağlantı direnci ölçerken bu hata sonucu tamamen maskeler. Dört telli yöntemde akım ve gerilim ayrı çiftlerden taşınır.</p></div>

<h3>4. Uçuşa hazırlık kapısı</h3>
<p>Bir harness uçuş donanımı olarak kullanılacaksa son kontrol listesi tipik olarak şunları kapsar:</p>
<ul>
  <li>Onaylı çizim/kablo listesiyle bire bir uyum: parça numarası, revizyon, uzunluk, pim haritası, etiketler.</li>
  <li>Malzeme ve lot izlenebilirliği, sertifikalar, sapma/onay kayıtları.</li>
  <li>Krimp/lehim işçilik kayıtları, alet kalibrasyonu, çekme testi sonuçları.</li>
  <li>Süreklilik, IR, DWV (gerekiyorsa), ekran/bond ölçümü, sinyal testleri.</li>
  <li>Fiziksel muayene: sızdırmazlık, tork, emniyet teli, etiket, konnektör yönü, yabancı cisim.</li>
  <li>Ambalajlama, koruma, uçuş donanımı etiketi ve kırmızı etiket (red tag) sistemiyle diğer parçalardan ayrılma.</li>
  <li>AS9102 ilk makale muayenesi (yeni parça veya değişiklikte), test raporu ve uygunluk sertifikası (CoC).</li>
</ul>

<h3>5. Bir arıza senaryosu</h3>
<div class="worked">
  <h4>Kesintili arıza: “Uçak titreşimde bazen hata veriyor”</h4>
  <ol>
    <li>Süreklilik testi statikte temiz çıkar; bu, arızanın kesintili olduğunu düşündürür.</li>
    <li>Hassas direnç ölçümünde bir pimde artmış direnç görülür. Fiziksel muayenede kontak yuvada tam oturmamış veya tırnak ezilmiş olabilir.</li>
    <li>Kontak çıkarılıp incelenir; krimp kesiti ve tel telleri kontrol edilir.</li>
    <li>Onaylı kontakla, doğru alet ve ayarla yeni krimp yapılır; kontak yerleştirme aletiyle oturtulur ve hafif çekmeyle doğrulanır.</li>
    <li>Süreklilik, IR ve gerekliyse sinyal testleri tekrarlanır; işlem ve lot kaydı güncellenir.</li>
  </ol>
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Test ekipmanı da bir ölçüm belirsizliği kaynağıdır. Kalibrasyon tarihi geçmiş bir megohmmeter ya da test uçları kirli bir multimetre, sizi yanlış teşhise götürür. Ölçümden önce cihazı ve bağlantıları doğrulayın.
</div>
`;
