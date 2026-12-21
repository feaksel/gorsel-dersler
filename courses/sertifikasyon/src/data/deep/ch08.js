export default String.raw`
<h3>EWIS neden ayrı bir düzenleme oldu?</h3>
<p>Kablaj, uçağın en eski ve en çok ihmal edilen sistemlerinden biriydi. Geçmişte kablo demetleri diğer sistemlerin arkasında düşünülür, bakımda görsel denetimler yüzeysel kalırdı. Yaşlanan izolasyon, sürtünme, sıvı birikmesi ve gevşeyen bağlantılar ark, kısa devre ve yangın riskini artırdı. 2007'de yayımlanan EAPAS düzenlemesiyle 14 CFR Part 25'e eklenen <strong>Subpart H — Electrical Wiring Interconnection Systems (EWIS)</strong>, kablajı başlı başına bir sistem olarak ele aldı. Türkiye ve Avrupa'da CS-25 ve ilgili ulusal kurallar benzer yapıyı izler.</p>
<p><strong>14 CFR 25.1701</strong> EWIS'i şöyle tanımlar: Her türlü tel, kablaj cihazı (konnektör, terminal, ek, kelepçe, koruma kılıfı, bağlama elemanı vb.) ve bunların uçak içindeki bağlantıları. Tanım, güç dağıtımından veri hatlarına, topraklamadan koaksiyel kablolara, koruma ekranlarından klips ve rakorlara kadar çok geniş bir alanı kapsar.</p>

<h3>Subpart H'nin maddeleri</h3>
<div class="key-grid">
  <div><strong>25.1703 — İşlev ve kurulum</strong><span>Her EWIS bileşeni işlevine uygun, güvenli ve doğru monte edilmiş olmalıdır.</span></div>
  <div><strong>25.1705 — Sistemler ve işlevler</strong><span>EWIS'in hangi sistem ve işlevleri desteklediği, yedeklilik ve ayrım ilişkileri tanımlanır.</span></div>
  <div><strong>25.1707 — Sistem ayrımı</strong><span>Kritik sistemlerin kabloları, tek bir arıza veya hasarla birlikte zarar görmeyecek biçimde ayrılır.</span></div>
  <div><strong>25.1709 — Sistem emniyeti</strong><span>EWIS tasarımı, yangın, ark veya sıvı hasarı gibi senaryolarda güvenliği tehdit etmemelidir.</span></div>
  <div><strong>25.1711 — Bileşen tanımlama</strong><span>Her bileşen kalıcı ve okunabilir biçimde tanımlanır (kablo numarası, konnektör kodu, parça numarası).</span></div>
  <div><strong>25.1713 — Yangın koruması</strong><span>Yangın bölgelerindeki EWIS yalıtımı alev almaz/dayanıklı olmalıdır.</span></div>
  <div><strong>25.1715 — Bağlama, statik ve yıldırım</strong><span>Elektriksel bağlama ve yıldırım/statik koruma sağlanır.</span></div>
  <div><strong>25.1717 — Devre koruma</strong><span>Aşırı akım koruma cihazları (sigorta, devre kesici) seçilir ve koordine edilir.</span></div>
  <div><strong>25.1719 — Erişilebilirlik</strong><span>Kablaj denetim ve bakım için erişilebilir olmalıdır.</span></div>
  <div><strong>25.1721 / 25.1723 — Kargo ve yanıcı sıvılar</strong><span>Kargo bölmelerinde koruma; yanıcı sıvı hatlarından ayrım ve koruma.</span></div>
  <div><strong>25.1729 — Sürekli uçuşa elverişlilik talimatları</strong><span>EWIS denetim/bakım programları ICA dokümanlarında zorunlu kılınır.</span></div>
  <div><strong>25.1731 / 25.1733 — Güç sistemi ve yangın algılama</strong><span>Yangın algılama ve ilgili güç bağlantıları için ek gereksinimler.</span></div>
</div>

<h3>Tasarım pratiği: ayrım, koruma, tanımlama</h3>
<p>İyi EWIS tasarımı birkaç ilkeye dayanır. <strong>Fiziksel ayrım:</strong> yedekli kanallar farklı güzergâhlardan yürütülür; yakıt, hidrolik, sıcak yüzey ve hareketli parçalardan güvenli mesafe bırakılır (kesin mesafe değerleri uçak tipi, sıcaklık, sıvı basıncı ve AC/CS rehberine göre belirlenir; bu derste bunları yönetmelik sayısı olarak ezberlemek yerine gerekçesini anlamak esastır). <strong>Koruma:</strong> kenarlarda koruma manşonu, uygun bükülme yarıçapı, titreşimli bölgelerde gerilim giderme, konnektörlerde uygun arka koruma ve sızdırmazlık. <strong>Tanımlama:</strong> her kablo ve konnektörün kalıcı işareti, bakım hatasını azaltır. <strong>Erişim:</strong> denetim ve onarım için paneller ve açıklıklar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Kablo gerilim düşümü</h4>
  <ol>
    <li>28 V DC besleme, 5 A yük, 20 m gidiş-dönüş kablo uzunluğu ve $2{,}5\ \text{mm}^2$ bakır kesit olsun. Bakır özdirenci $\rho \approx 0{,}0175\ \Omega\cdot\text{mm}^2/\text{m}$.</li>
    <li>Direnç: $R = \rho L / A = 0{,}0175 \times 20 / 2{,}5 = 0{,}14\ \Omega$.</li>
    <li>Gerilim düşümü: $\Delta V = I R = 5 \times 0{,}14 = 0{,}70\ \text{V}$; bu, 28 V'un %2,5'idir.</li>
    <li>Yük 8 A'e çıksa düşüm $8 \times 0{,}14 = 1{,}12\ \text{V}$ (%4) olur. Tasarımda kesit büyütülerek $\Delta V$ hedef sınırın altında tutulur; ayrıca sıcaklık artışı ve demet içi akım taşıma kapasitesi ayrıca kontrol edilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Demet akımı ve derating</h4>
  <ol>
    <li>Tek başına 20 A taşıyabilen bir kablo, 12 kablonun birlikte yürüdüğü bir demet içinde kullanılacaksa demet derating katsayısı (ör. 0,6) uygulanır: $20 \times 0{,}6 = 12\ \text{A}$.</li>
    <li>Demetteki toplam yük 60 A ise ve her kablodan 5 A akıyorsa 12 kablo paralel değil ayrı devrelerdir; her birinin 5 A < 12 A olması yeterlidir. Ancak aynı demette birden çok yüksek akımlı kablo varsa toplam ısı yükselmesi ayrıca analiz edilir.</li>
    <li>Yükü 10 A'e çıkarmak kablo başına 10 A < 12 A sınırında kalır; 14 A'e çıkmak 12 A sınırını aştığı için daha büyük kesit veya ek soğutma/ayrım gerekir.</li>
  </ol>
</div>

<h3>Denetim, bakım ve zonal analiz</h3>
<p>EWIS sürekli uçuşa elverişliliğin parçasıdır. Bakım programlarında görsel denetimler (genel durum, izolasyon aşınması, bağlantı sıkılığı, sıvı birikimi, korozyon), ölçüm testleri (bant genişliği, yalıtım direnci) ve gerektiğinde ayrıntılı incelemeler yer alır. <strong>Zonal analiz</strong> aynı bölgedeki kablajın diğer sistemlerle ortak risklerini haritalar: yakıt hattı altında yürüyen demet, sıcak kanala yakın konnektör, tekerlek patlamasına maruz kalan güzergâh gibi. Arıza veya yanlış onarım (yanlış kablo, yanlış krimp, eksik kelepçe) yeni bir risk doğurabileceğinden bakım ve değişiklikler konfigürasyon kontrolüne tabidir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Ağırlıklı denetim puanı</h4>
  <ol>
    <li>Kırk maddelik bir EWIS denetim listesinde her madde risk ağırlığıyla (1–3) puanlanır. Toplam ağırlık $\sum w_i$ ve uygun maddelerin ağırlık toplamı $\sum u_i$ olsun.</li>
    <li>Örneğin 40 maddenin toplam ağırlığı 90, uygun maddelerin toplamı 78 ise ağırlıklı uyum $78/90 = 0{,}8667$, yani %86,7'dir.</li>
    <li>Basit sayım (36/40 = %90) ile ağırlıklı puan (%86,7) farklıdır; çünkü kritik ayrım, tanımlama veya yangın koruması maddeleri daha yüksek ağırlığa sahiptir. Açık kalan dört maddenin risk seviyesi yalnızca puana değil, uçuşa uygunluk kararına da yansır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> EWIS'i “sadece tel” sanmak. Konnektör, kelepçe, ek, koruma ve topraklama da sistemin parçasıdır; üstelik en sık arızalar genellikle bağlantı noktalarında ve sürtünme bölgelerinde ortaya çıkar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir kablo demetinin fotoğrafı, hangi sistemin hangi güzergâhtan geçtiğini ve hangi risklerin paylaşıldığını anlatır. Denetimden önce bölge fotoğraflarını çekip değişiklikleri karşılaştırmak, gizli hasarları erken görmenin en basit yoludur.
</div>
`;
