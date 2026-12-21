export default String.raw`
<h3>Kuralların dört katmanı</h3>
<p>Havacılık düzenlemeleri tek bir belgeden değil, birbirine bağlı dört katmandan oluşur. Bu katmanları ayırt etmek, bir mühendislik kararının hangi metne dayandığını anlamanın ilk şartıdır:</p>
<ol>
  <li><strong>Uluslararası çerçeve:</strong> Chicago Sözleşmesi (1944) ve ICAO Ekleri. Örneğin Ek 8 <em>Airworthiness of Aircraft</em>, uçuşa elverişlilik için asgari standartları tanımlar.</li>
  <li><strong>Ulusal/ulusalüstü mevzuat:</strong> ABD'de 14 CFR (özellikle Part 21, 23, 25, 27, 29, 33, 35); Avrupa'da Temel Tüzük ve onun eki Part-21; Türkiye'de SHGM yönetmelikleri (ör. SHY-21).</li>
  <li><strong>Teknik standartlar ve sertifikasyon şartnameleri:</strong> CS-23, CS-25 gibi uçak standartları; RTCA/EUROCAE belgeleri (DO-178C, DO-254, DO-160G); SAE ARP'leri (ARP4754A/B, ARP4761A). Bunlar kuralın kendisi değil, kuralı karşılamanın kabul edilmiş yollarıdır.</li>
  <li><strong>Kabul edilebilir uyumluluk yöntemleri ve rehberler:</strong> FAA AC'leri, EASA AMC/GM'leri, otorite emirleri (Order) ve sertifikasyon notları.</li>
</ol>
<p>$$\text{Chicago Sözleşmesi} \rightarrow \text{ICAO Ekleri} \rightarrow \text{ulusal mevzuat} \rightarrow \text{CS/TSO} \rightarrow \text{AC/AMC} \rightarrow \text{proje sertifikasyon planı}$$</p>

<h3>ICAO: standart koyar, sertifika vermez</h3>
<p>ICAO'nun 193 üye ülkesi vardır ve 19 Ek (Annex) yayımlar. Ekler doğrudan bağlayıcı uluslararası kanun değildir; ülkeler bunları kendi mevzuatına aktarırken farklılık (difference) bildirebilir. Uçuşa elverişlilikte Ek 8; uçak tasarımı, üretimi, bakımı ve personel yeterliliği için ortak çerçeveyi çizer. Pratik sonuç şudur: Bir ülkenin verdiği tip sertifikasının başka bir ülkede tanınması, ikili anlaşmalara ve o ülkenin ulusal kurallarına bağlıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Onay türünü sınıflandırma</h4>
  <ol>
    <li><strong>Yeni motor tipi:</strong> motorun kendi tip sertifikası (14 CFR Part 33 / EASA CS-E) gerekir; uçağa entegrasyon için uçak tip sertifikası veya STC'de değişiklik yapılır.</li>
    <li><strong>Mevcut uçağa uydu haberleşme terminali:</strong> terminal cihazı TSO/ETSO alır (ör. ilgili TSO numarası); kurulum ayrıca STC veya tip tasarım değişikliği ile onaylanır.</li>
    <li><strong>Mevcut uçakta yazılım güncellemesi:</strong> uçuş fonksiyonunu etkiliyorsa yeni yazılım konfigürasyonu DO-178C kanıtlarıyla birlikte onay tadilatı kapsamına girer; yalnızca “TSO'lu cihaz” olması yeterli değildir.</li>
  </ol>
</div>

<h3>FAA: 14 CFR ve danışma genelgeleri</h3>
<p>FAA 1958 Federal Havacılık Kanunu ile kuruldu. Kural yapısında en sık karşılaşacağınız kısımlar şunlardır:</p>
<ul>
  <li><strong>Part 21 — Certification Procedures for Products and Articles:</strong> tip sertifikası, STC, TSO yetkilendirmesi, üretim sertifikası, parça üretim onayı (PMA).</li>
  <li><strong>Part 23 / 25 / 27 / 29:</strong> küçük uçaklar, nakliye kategorisi uçaklar, normal ve nakliye kategorisi helikopterler için hava değerlik standartları.</li>
  <li><strong>Part 33 / 35:</strong> uçak motorları ve pervaneleri.</li>
  <li><strong>Part 43 / 145:</strong> bakım, onarım ve bakım kuruluşu onayı.</li>
</ul>
<p>FAA uyumluluğu göstermek için AC'ler (Advisory Circular) yayımlar. Örneğin yazılım için <strong>AC 20-115D</strong> (2017) DO-178C/ED-12C'yi, donanım için <strong>AC 20-152A</strong> DO-254/ED-80'i, sistem geliştirme için <strong>AC 20-174</strong> ARP4754A'yı tanır. Yetkilendirilmiş mühendisler (DER) ve onaylı kuruluşlar (ODA) FAA adına bulguları inceleyebilir; ancak nihai onay sorumluluğu otoritede kalır.</p>

<h3>EASA: Part-21, CS ve AMC</h3>
<p>EASA 2002'de kuruldu ve 2003'ten itibaren JAA'nın teknik görevlerini devraldı. AB'de tasarım ve üretim onayları, 748/2012 sayılı Tüzüğün eki olan <strong>Part-21</strong> ile yürütülür. Bölümler kabaca şöyledir: Subpart B tip sertifikaları, Subpart D değişiklikler ve STC'ler, Subpart G üretim kuruluşu onayı (POA), Subpart J tasarım kuruluşu onayı (DOA), Subpart O Avrupa teknik standart emri (ETSO) yetkilendirmeleri. Uçak seviyesi şartnameler <strong>CS-23, CS-25, CS-27, CS-29</strong>'dur; bunları karşılamanın kabul edilebilir yolları AMC ve GM metinlerindedir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Olasılık bütçesini paylaştırmak</h4>
  <ol>
    <li>Felaket bir üst olay için hedef $10^{-9}$ / uçuş saati olsun. Bu üst olaya yol açabilecek üç bağımsız alt fonksiyon varsa ve eşit paylaşım seçilirse her fonksiyona $10^{-9}/3 \approx 3{,}3 \times 10^{-10}$ düşer.</li>
    <li>Alt fonksiyonlardan biri için iki bağımsız kanal kullanılıyorsa ve her kanalın arıza olasılığı $10^{-5}$ ise VE kapısı çarpımı $10^{-5} \times 10^{-5} = 10^{-10}$ olur; bu, ayrılan $3{,}3 \times 10^{-10}$ bütçesinin altındadır.</li>
    <li>Ancak ortak neden katkısı $10^{-8}$ mertebesindeyse toplam $10^{-10} + 10^{-8} \approx 1{,}01 \times 10^{-8}$ olur ve bütçe aşılır. Bu yüzden mimari bağımsızlık kanıtlanmadan yalnızca çarpıma güvenilmez.</li>
  </ol>
</div>

<h3>SHGM ve ulusal uygulama</h3>
<p>Türkiye'de Sivil Havacılık Genel Müdürlüğü (SHGM), Ulaştırma ve Altyapı Bakanlığı'na bağlıdır. Mevzuat büyük ölçüde ICAO ve AB düzenlemeleriyle harmonizedir: tasarım ve sertifikasyon için SHY-21, bakım kuruluşları için SHY-145, eğitim için SHY-147 gibi yönetmelikler yürürlüktedir. Türk hava yolları işletmecileri EASA kurallarına tabi olabildiği gibi, ikili anlaşmalar ve karşılıklı tanıma mekanizmalarıyla FAA onaylı tasarımlar da kullanılır. Ulusal otorite ile erken temas, hangi yabancı onayların kabul edileceğini ve ek hangi kanıtların isteneceğini netleştirir.</p>

<div class="key-grid">
  <div><strong>TC / Tip sertifikası</strong><span>Uçak, motor veya pervane modelinin tasarımını onaylar.</span></div>
  <div><strong>STC / Ek tip sertifikası</strong><span>Onaylı tasarımdaki büyük değişikliği veya yeni kurulumu onaylar.</span></div>
  <div><strong>TSO / ETSO</strong><span>Belirli bir cihazın asgari performans standartını karşıladığını gösterir.</span></div>
  <div><strong>C of A</strong><span>Tek bir uçağın onaylı tasarıma ve bakım durumuna uygun olduğunu belgeler.</span></div>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “TSO'lu cihaz takıldı, uçak onaylı oldu” demek. TSO/ETSO cihazın performansına ilişkindir; kurulum uyumluluğu (güç, soğutma, kablaj, arayüz, yerleşim) STC veya tip tasarım değişikliği kapsamında ayrıca kanıtlanır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir projede ilk hafta yapılacak en verimli iş, sertifikasyon esasını (certification basis) ve uygulanacak kabul edilebilir uyumluluk yöntemlerini otoriteyle yazılı hâle getirmektir. Sonradan değişen esas, tüm plan ve kanıt setini yeniden yazdırabilir.
</div>
`;
