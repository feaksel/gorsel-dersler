export default String.raw`
<h3>Vaka: temsilî bir uçuş kontrol kartı</h3>
<p>Bu bölümde, hayalî bir “yunuslama ekseni tutum koruma ve komut takibi” fonksiyonunun sertifikasyon yolculuğunu uçtan uca izliyoruz. Amaç, önceki bölümlerde öğrenilen araçların gerçek bir projede nasıl birbirine bağlandığını görmektir. Vaka temsilîdir; herhangi bir gerçek uçak, üretici veya sertifikasyon programına ait değildir ve resmî bir uygulama kılavuzu değildir.</p>
<p><strong>Sistem tanımı:</strong> Kart, üç eksenli bir atalet ölçüm biriminden ve hava veri bilgisayarından gelen verileri işler; yunuslama ekseninde tutum koruma yasası çalıştırır ve iki aktüatör kanalına komut üretir. Kart üzerinde bir işlemci (yazılım), bir FPGA (G/Ç ve zamanlama denetleyicisi), güç kartı ve ARINC 429/ayrık G/Ç arayüzleri bulunur.</p>

<h3>1. Güvenlik hedefleri ve DAL tahsisi</h3>
<p>Fonksiyonel tehlike değerlendirmesinde, yunuslama kontrolünün kontrolsüz kaybının “tehlikeli” (hazardous) arıza etkisi yarattığı belirlenir. ARP4754A/ARP4761A akışıyla bu etki FDAL B ve uçuş saati başına $P \le 10^{-7}$ hedefine karşılık gelir. Mimari, iki bağımsız aktüatör kanalı ve iki ayrı güç beslemesi içerir; ancak her iki kanal da aynı kontrol kartındaki aynı yazılımı ve FPGA'yi kullanır. Bu nedenle kartın yazılım ve donanım kalemleri için IDAL B atanır: DO-178C Seviye B (69 hedef, 18'i bağımsız) ve DO-254 Level B.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Güvenlik hedefinin doğrulanması</h4>
  <ol>
    <li>Kartın iki bağımsız aktüatör kanalı her biri $\lambda_k = 2 \times 10^{-5}$ / saat arıza oranına sahipse bağımsız çift arıza katkısı $(2\times10^{-5})^2 = 4 \times 10^{-10}$ / saattir.</li>
    <li>CCA sonucunda ortak neden katkısı (ortak yazılım, ortak FPGA, ortak güç) $\lambda_{cc} = 5 \times 10^{-8}$ / saat hesaplanmış olsun. Toplam $\approx 4\times10^{-10} + 5\times10^{-8} = 5{,}04 \times 10^{-8}$ / saat olur.</li>
    <li>Bu değer $10^{-7}$ hedefinin altındadır; ancak payın %99'undan fazlası ortak nedenden gelmektedir. Bu yüzden kartın DO-178C Seviye B ve DO-254 Level B güvencesi, ortak neden iddiasının kanıtı olarak kritik önem taşır.</li>
  </ol>
</div>

<h3>2. Planlama ve gereksinimler</h3>
<p>Program sertifikasyon esası ve kabul edilebilir uyumluluk yöntemleri otoriteyle netleştirilir: ARP4754A (veya program bazında ARP4754B), ARP4761A, DO-178C, DO-254, DO-160G, 14 CFR 25.1701 vd. Kart için <strong>PSAC</strong>, SDP, SVP, SCMP, SQAP ve <strong>PHAC</strong>, HVP hazırlanır. Gereksinimler uçak seviyesinden karta iner:</p>
<ul>
  <li><strong>HLR örnekleri:</strong> Yunuslama açısı komutu ±0,5° doğrulukla izlenecek; sensör geçerlilik penceresi dışındaki veri reddedilecek; arıza tespitinde 100 ms içinde güvenli çıkış moduna geçilecek; aktüatör komutu limitleri aşmayacak.</li>
  <li><strong>LLR örnekleri:</strong> Filtre katsayıları, hata izleme zamanlayıcıları, FPGA seri protokol durum makinesi, bellek haritası, görev zamanlaması.</li>
  <li><strong>Arayüz kontrol dokümanı:</strong> 28 V DC güç, ARINC 429 etiketleri, ayrık giriş-çıkışlar, aktüatör komut sinyali, zamanlama ve birimler.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 2: Gereksinim ayrıştırma ve kapsama</h4>
  <ol>
    <li>Uçak seviyesinde 8 gereksinim, sistem seviyesinde 32, kalem seviyesinde (yazılım + donanım) 160 gereksinim tanımlandığını varsayalım: her üst seviye ortalama 4–5 alt gereksinime ayrılmıştır.</li>
    <li>Kalem gereksinimlerinden 154'ü en az bir teste veya analize bağlanmışsa kapsama $154/160 = 0{,}9625$ (%96,3) olur; 6 gereksinim açıktır.</li>
    <li>Seviye B'de yapısal kapsama için deyim + karar kapsaması gerekir. 360 karardan 342'sinin iki dalı da test edilmişse karar kapsaması $342/360 = 0{,}95$ (%95) olur; 18 karar açığı kapatılmalıdır.</li>
    <li>Her iki oran da “yüksek” görünse de kapı kapanışı 6 gereksinim ve 18 karar açığının kapatılmasına veya gerekçelendirilmesine bağlıdır.</li>
  </ol>
</div>

<h3>3. Yazılım ve donanım kanıtı</h3>
<p><strong>Yazılım tarafında:</strong> HLR–LLR–kod–test izlenebilirliği kurulur; normal ve sağlamlık testleri yazılır; bağımsız doğrulama ekibi gereksinimleri, tasarımı, kodu ve test sonuçlarını inceler; yapısal kapsama analizi (deyim + karar) yapılır; konfigürasyon indeksi ve SAS hazırlanır. Kullanılan araçlar (derleyici, kapsama analizörü, izlenebilirlik betiği) PSAC'ta listelenir ve DO-330 kapsamında değerlendirilir.</p>
<p><strong>Donanım tarafında:</strong> FPGA için gereksinim yakalama, kavramsal ve ayrıntılı tasarım, sentez, yerleştirme, zamanlama analizi, kapı seviyesi simülasyon ve hedef kart testleri yapılır. Kullanılan IP blokları ve COTS bileşenler gerekçelendirilir. Sentez aracının çıktısı bağımsız doğrulanıyorsa nitelendirme gerekmez; aksi hâlde DO-254 araç nitelendirmesi gündeme gelir. Üretim testi her birimin doğruluğunu gösterir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: DO-160G profili ve ortak neden bağlantısı</h4>
  <ol>
    <li>Kart, basınçlandırılmış ve sıcaklığı kontrollü aviyonik bölmeye monte edilecekse Bölüm 4 için <strong>A1</strong> kategorisi (15.000 ft eşdeğerine kadar basınç, kontrollü sıcaklık) adaydır.</li>
    <li>Aynı kart motor bölmesine yakın basınçsız bir bölgeye taşınsaydı C veya D grubu ve motor bölmesi rakamı (ör. C3/D3) gündeme gelir; sıcaklık ve titreşim profili belirgin şekilde sertleşirdi.</li>
    <li>Yıldırım için kablo demeti ve pin enjeksiyonu seviyeleri (ör. Seviye 3 pin enjeksiyonu ve uygun kablo demeti seviyesi) kurulum bölgesine göre seçilir. Test raporu, iki yedek kanalın da aynı çevresel zarfa uygun olduğunu gösterir.</li>
    <li>Eğer bir kanal daha düşük sıcaklık kategorisinde test edilmişse, ortak bölgedeki sıcak bir olay o kanalı önce devre dışı bırakabilir; bu yüzden iki kanalın en zayıf ortak kategorisi CCA'da ayrıca incelenir.</li>
  </ol>
</div>

<h3>4. Kurulum, TSO cihazları ve EWIS</h3>
<p>Kartın kendisi özel tasarım olduğundan TSO kapsamında değildir; ancak kartla birlikte kullanılan GPS alıcısı, Mode S transponder gibi hazır cihazlar TSO/ETSO kapsamındadır. Bu cihazların yetkilendirmeleri ve sürümleri kontrol edilir. Kartın uçağa kurulumu için güç dağıtımı, soğutma, ARINC 429 hatları ve aktüatör arayüzleri STC/tip değişikliği kapsamında değerlendirilir. Kablaj; yedekli kanalların ayrımı (25.1707), tanımlama (25.1711), yangın koruması (25.1713), bağlama/yıldırım (25.1715), devre koruma (25.1717) ve bakım talimatları (25.1729) açısından EWIS kurallarına göre tasarlanır.</p>

<h3>5. Denetim, onay ve sonrası</h3>
<p>Otorite inceleme noktalarında planlar, geliştirme verileri, doğrulama sonuçları ve uygunluk özetleri incelenir. Bulgular problem raporlarına dönüştürülür, düzeltilir ve kapatılır. Yazılım Uygunluk Özeti (SAS) ve Donanım Uygunluk Özeti (HAS), hedeflerin nasıl karşılandığını özetler. Kurulum onayı (STC/tip değişikliği) alındıktan sonra her uçağın uçuşa elverişlilik belgesi bu onaylı konfigürasyona göre güncellenir. Hizmete girişten sonra kartın davranışı izlenir; yazılım güncellemesi veya FPGA konfigürasyon değişikliği yeni bir etki analizi, regresyon ve konfigürasyon kaydı gerektirir.</p>

<h3>Dersin beş çıkarımı</h3>
<div class="key-grid">
  <div><strong>1. Güvenlik önce gelir</strong><span>DAL, arıza etkisinden türetilir; kanıtın derinliğini bu seviye belirler.</span></div>
  <div><strong>2. Kanıt zinciri bütündür</strong><span>Gereksinim, tasarım, kod, test, sonuç ve konfigürasyon birbirine bağlıdır.</span></div>
  <div><strong>3. Bağımsızlık kanıt ister</strong><span>Yedeklilik ancak ortak nedenler analiz edilip azaltıldığında işe yarar.</span></div>
  <div><strong>4. Standartlar canlıdır</strong><span>DO-178C, DO-254, DO-160G ve ARP'lerin güncel sürümlerini ve otorite tanımalarını doğrulayın.</span></div>
  <div><strong>5. Onay bir başlangıçtır</strong><span>Sertifikasyon, hizmet boyunca değişiklik ve bakım kanıtıyla sürer.</span></div>
  <div><strong>Kapsam uyarısı</strong><span>Bu ders eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez.</span></div>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Sertifikasyonu “onay belgesi alınınca biten bir proje” sanmak. Onaylı konfigürasyondan sapma yaratan her değişiklik, kanıt zincirinin yeniden kurulmasını gerektirir; bakım ve değişiklik kontrolü bu yüzden sertifikasyonun ayrılmaz parçasıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir programda en değerli alışkanlık, her teknik kararı “hangi gereksinimi karşılıyor, hangi kanıtı üretiyor, hangi riski azaltıyor?” sorularıyla kaydetmektir. Bu üç soruya cevap veren bir ekip, denetimde sürpriz yaşamaz.
</div>
`;
