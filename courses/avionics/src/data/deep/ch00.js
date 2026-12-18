export default String.raw`
<h3>Bu ders nasıl okunmalı?</h3>
<p><strong>Telden Göreve</strong>, bir uçağın ya da fırlatma aracının elektriksel sinir sistemini baştan sona ele alır: en temel elektrik yasalarından başlar, malzeme ve konnektör seçimine, krimpin kesitine, ekranın üç yüz altmış derece bağlanmasına, harness güzergâhına, aviyonik veri yollarına, sertifikasyon ve uçuşa hazırlığa kadar uzanır. Her bölüm önce <em>sezgiyi</em>, sonra <em>mühendislik kuralını</em>, en sonunda <em>sahadaki karşılığını</em> kurar.</p>

<div class="callout warn">
  <strong>Önemli sınır.</strong> Bu içerik, kamuya açık standartlar ve mühendislik kaynaklarına dayanan bir <em>eğitim ve farkındalık</em> rehberidir. Hiçbir paragraf; uçuşa elverişlilik onayı, üretim talimatı, bakım yetkisi ya da askeri sistemler için operasyonel prosedür yerine geçmez. Gerçek donanımda yalnızca yürürlükteki standart, onaylı çizim, üretici talimatı ve yetkili personel esas alınır. Piroteknik, yüksek gerilim ve uçuş kritik sistemlerde fiili çalışma özel eğitim ve yetkilendirme gerektirir.
</div>

<h3>Neden kablaj “görünmeyen sistem”dir?</h3>
<p>Bir uçağın elektrik-elektronik sistemi, üzerinde düşünülen aviyonik kutulardan ibaret değildir. Kutuları birbirine, sensörlere, aktüatörlere, antenlere ve güç kaynaklarına bağlayan kablaj olmadan hiçbir hesaplama göreve dönüşmez. Tarihsel olarak kablaj, ağırlık ve maliyet nedeniyle ikinci planda kalmış; ta ki arızaların ve kazaların maliyeti bu görünmezliği ortadan kaldırana kadar. Bugün havacılıkta kablaj, <strong>EWIS</strong> adıyla ayrı bir hava elverişliliği konusu olarak düzenlenir.</p>
<p>İyi bir tel seçimi yalnızca “akımı taşıyor mu?” sorusuna bakmaz. Şu soruların tamamı birlikte yanıtlanır:</p>
<ul>
  <li>Ortam sıcaklığı, yükseklik ve demet içi ısınma, yalıtım sıcaklık sınıfını aşıyor mu?</li>
  <li>Yükün ucunda yeterli gerilim kalıyor mu; kontaktaki ve hattaki gerilim düşümü kabul edilebilir mi?</li>
  <li>Titreşim altında kablo nerede yorulur, konnektör arkasında yükü kim taşır?</li>
  <li>Ekran nereye, kaç uçtan ve hangi empedansla bağlanacak?</li>
  <li>Tek bir bağlantı koptuğunda sistem güvenli bir duruma geçebiliyor mu?</li>
  <li>Bu parça yıllar sonra hangi lot, hangi alet ve hangi test kaydıyla izlenebilecek?</li>
</ul>

<h3>Dört aşamalı yolculuk</h3>
<div class="key-grid">
  <div><strong>00–02 · Fizik ve malzeme</strong><span>Temel elektrik, iletim hattı, diferansiyel sinyal, dönüş yolu, AWG, iletken kaplamaları, yalıtım aileleri, alev ve gaz çıkışı.</span></div>
  <div><strong>03–05 · Bileşen ve montaj</strong><span>Konnektör aileleri, MIL-DTL-38999 anatomisi, kutuplama, krimp aletleri, çekme testi, ekran sonlandırma, arka kapak ve koruma.</span></div>
  <div><strong>06–08 · Sistem ve sinyal</strong><span>Harness tasarımı, demet çapı, bükülme yarıçapı, ayırma, çevresel dayanım, ARINC 429, MIL-STD-1553B, AFDX, koaksiyel ve fiber.</span></div>
  <div><strong>09–12 · Emniyet, görev ve kalite</strong><span>EWIS, ark izi dersleri, standartlar zinciri, füze/uzay ortamları, MIL-STD-1760, piroteknik güvenlik ilkeleri, test, FAI ve saha kontrol listeleri.</span></div>
</div>

<h3>Bu derste kullanılan gösterim</h3>
<p>Denklemler KaTeX ile dizilir. Örneğin bir iletkenin sıcaklıkla değişen direnci <span class="inline-math">$R(T)=R_{20}[1+\alpha(T-20)]$</span> ile yazılır. Sayısal örneklerde Türkçe ondalık virgül kullanılır. Her bölümün sonunda <strong>Mini Test</strong>, <strong>Sözlük</strong> ve <strong>Saha Rehberi</strong> sekmeleriyle bilgiyi pekiştirebilir; laboratuvarlarda ise parametreleri değiştirerek sonucu kendiniz görebilirsiniz.</p>

<div class="callout field">
  <strong>Sahada not.</strong> Bir arıza karşısında ilk soru her zaman “hangi seviyede?” olmalıdır: fiziksel katman mı (tel, krimp, ekran, konnektör), elektriksel mi (gerilim düşümü, empedans, topraklama), çevresel mi (titreşim, ısı, nem), yoksa konfigürasyon ve kayıt mı? Doğru seviyeyi bulmak, yanlış parçayı sökmeden önce zamandan ve güvenlikten tasarruf ettirir.
</div>

<h3>Kaynak ve standartlar</h3>
<p>Ders boyunca sık atıf yapılan standartlar: <strong>SAE AS50881</strong> (hava aracı kablajı), <strong>IPC/WHMA-A-620</strong> (kablo ve harness montajı kabul kriterleri; 2025’te Revizyon F), <strong>NASA-STD-8739.4A</strong> (krimp ve harness işçiliği), <strong>RTCA DO-160G</strong> (ekipman çevresel testleri), <strong>MIL-STD-461/464</strong> (elektromanyetik uyumluluk ve etkiler), <strong>MIL-DTL-38999</strong> (dairesel konnektörler), <strong>MIL-STD-1553B</strong> ve <strong>ARINC 429/664</strong> (veri yolları), <strong>AS9100/AS9102</strong> (havacılık kalite yönetimi ve ilk makale muayenesi). Ayrıntılı kaynakça ve erişim bağlantıları için <em>KAYNAKCA.md</em> dosyasına bakın.</p>
`;
