export default String.raw`
<h3>Havacılıkta EMC: DO-160G çerçevesi</h3>
<p>Havacılık ekipmanı, yerde ve havada karşılaşacağı tüm çevresel etkenlere birlikte dayanmak zorundadır. RTCA tarafından yayımlanan <strong>DO-160</strong> (Avrupa’da EUROCAE ED-14) bu aileyi tek belgede toplar. İlk sürüm 28 Şubat 1975’te yayımlanmış, güncel G sürümü Aralık 2010’da çıkmıştır (Change 1: 2014). Belge 26 bölümden oluşur; sıcaklık, yükseklik, titreşim, nem, tuz sisi gibi klasik çevresel başlıkların yanında elektromanyetik başlıklar da içerir:</p>
<ul>
  <li><strong>Bölüm 15:</strong> Manyetik etki.</li>
  <li><strong>Bölüm 16–17:</strong> Güç girişi ve gerilim darbeleri.</li>
  <li><strong>Bölüm 18–19:</strong> Ses frekansı iletim bağışıklığı ve endüklenen sinyal bağışıklığı.</li>
  <li><strong>Bölüm 20:</strong> Radyo frekansı bağışıklığı (ışıma ve iletim).</li>
  <li><strong>Bölüm 21:</strong> Radyo frekansı enerjisi emisyonu (ışıma ve iletim).</li>
  <li><strong>Bölüm 22:</strong> Yıldırımın endüklediği geçici reaksiyonlar.</li>
  <li><strong>Bölüm 23:</strong> Doğrudan yıldırım etkileri; <strong>Bölüm 25:</strong> Elektrostatik deşarj.</li>
</ul>
<p>Hangi bölümün ve kategorinin uygulanacağı ekipmanın uçaktaki konumuna, işlevine ve uçak tipine göre bir test planında belirlenir; tüm bölümler her cihaza uygulanmaz.</p>

<h3>Bölüm 21: emisyon kategorileri</h3>
<p>Bölüm 21, ekipmanın iletim ve ışıma RF emisyonlarını sınırlar. İletim ölçümleri 150 kHz’den başlar; ışıma ölçümleri 100 MHz’den 6 GHz’e uzanır ve uçağın haberleşme, seyrüsefer ve GPS alıcılarını korumak için ilgili alıcı bantlarında limitin gevşetildiği çentikler bırakılır. Kategori, ekipmanın ve kablolarının uçaktaki konumuna ve alıcı antenlere uzaklığına göre seçilir:</p>
<ul>
  <li><strong>B:</strong> Girişimin tolere edilebilir düzeyde tutulması istenen genel ekipman.</li>
  <li><strong>L:</strong> Antenlerden ve açıklıklardan uzak; tipik elektronik bölme.</li>
  <li><strong>M:</strong> Pencere gibi açıklıkların elektromanyetik olarak önemli olduğu, antenin doğrudan görüşünde olmayan kokpit/kabin.</li>
  <li><strong>H:</strong> Alıcı antenin doğrudan görüşünde olan, tipik olarak dış gövdedeki ekipman.</li>
  <li><strong>P / Q:</strong> HF, VHF veya GPS alıcı antenlerine yakın ekipman ve kablolaj için özel kategoriler.</li>
</ul>

<div class="worked">
  <h4>Çözümleme 1 — Kategori seçimi</h4>
  <ol>
    <li>Bir uydu haberleşme terminali uçağın dış gövdesine, üst antenin yanına monte ediliyor: antenin doğrudan görüşünde olduğu için <strong>H</strong> kategorisi adaydır; antene çok yakınsa P/Q değerlendirilir.</li>
    <li>Aynı sistemin kokpit içindeki göstergesi pencerelere yakın fakat anten görüşünde değil: <strong>M</strong> kategorisi.</li>
    <li>Elektronik bölmedeki güç dağıtım ünitesi antenlerden uzak: <strong>L</strong> kategorisi değerlendirilebilir.</li>
    <li>Kategori yalnızca konuma değil, uçak tipine ve kablolajın antene yakınlığına da bağlıdır; nihai karar test planında verilir.</li>
  </ol>
</div>

<h3>Bölüm 20 ve 22: bağışıklık ve yıldırım</h3>
<p>Bölüm 20, ekipmanın dış RF alanlarına ve kablolarına iletim yoluyla binen RF akımlarına dayanımını kategorilerle ölçer. Işıma bağışıklığı kategorileri B, D, F, G, L, R, S, T, W ve Y gibi harflerle; iletim seviyeleri M, O, R, S, T, W ve Y gibi harflerle tanımlanır. Örneğin Kategori B için ışıma seviyeleri 100–700 MHz arasında 20 V/m, 700 MHz–1 GHz arasında 20 V/m, 1–8 GHz arasında 25 V/m, 8–12 GHz arasında 38 V/m’dir. Daha yüksek kategoriler yüzlerce V/m’ye çıkabilir. Uygulanacak kategori uçak tipine ve ekipman konumuna göre belirlenir.</p>
<p>Bölüm 22, yıldırımın kablolara ve pinlere endüklediği geçicileri ele alır. İki test grubu vardır: <strong>pin enjeksiyonu</strong> (hasar dayanımı) ve <strong>kablo demeti</strong> testleri (tek darbe, çoklu darbe, çoklu patlama; işlevsel bozulma ve hasar). Kategori kodu altı karakterden oluşur (örneğin <strong>B3G4L3</strong>): pin dalga seti, pin seviyesi (1–5), kablo tek/çoklu darbe dalga seti, darbe seviyesi (1–5), çoklu patlama dalga seti ve patlama seviyesi (1–5).</p>

<div class="worked">
  <h4>Çözümleme 2 — Bölüm 22 seviyeleri</h4>
  <ol>
    <li>Pin enjeksiyonu, dalga seti B, dalga 3/3, Seviye 3: açık devre gerilimi 600 V, kısa devre akımı 24 A (Tablo 22-2).</li>
    <li>Kablo demeti tek darbe, dalga 3/3, Seviye 3: 600 V / 120 A (Tablo 22-3).</li>
    <li>Çoklu patlama, dalga seti L (dalga 3), Seviye 3: 360 V / 6 A (Tablo 22-5).</li>
    <li>Kategori kodu <strong>B3G4L3</strong> bu üç testin seçildiği bir profili örnekler: pin B seti seviye 3; kablo tek+çoklu darbe G seti seviye 4; çoklu patlama L seti seviye 3. Bu ders eğitim amaçlıdır; resmi profil test planında belirlenir.</li>
  </ol>
</div>

<h3>MIL-STD-461G: askeri EMC standardı</h3>
<p>ABD Savunma Bakanlığı’nın MIL-STD-461 standardı askeri platformlardaki alt sistemlerin EMI kontrolünü düzenler. İlk kez 1967’de yayımlanmış, A sürümü 1968’de çıkmıştır. <strong>G sürümü 11 Aralık 2015</strong>’te yayımlanmıştır; 2015 sonrası sözleşmelerde sıkça referans verilir. G sürümü 19 test içerir:</p>
<table>
  <thead><tr><th>Aile</th><th>Testler</th><th>Anlam</th></tr></thead>
  <tbody>
    <tr><td>CE</td><td>CE101, CE102, CE106</td><td>İletim emisyonu (güç hatları, anten portu)</td></tr>
    <tr><td>CS</td><td>CS101, CS103, CS104, CS105, CS109, CS114, CS115, CS116, CS117, CS118</td><td>İletim bağışıklığı (güç, anten portu, gövde akımı, toplu kablo, yıldırım, ESD)</td></tr>
    <tr><td>RE</td><td>RE101, RE102, RE103</td><td>Işıma emisyonu (manyetik alan, elektrik alan, anten)</td></tr>
    <tr><td>RS</td><td>RS101, RS103, RS105</td><td>Işıma bağışıklığı (manyetik alan, elektrik alan, geçici EM alan)</td></tr>
  </tbody>
</table>
<p>G sürümü CS106’yı (güç hattı geçicileri) kaldırmış; CS117 (yıldırım kaynaklı geçiciler) ve CS118 (personel kaynaklı ESD) testlerini eklemiştir. Hangi testlerin uygulanacağı Tablo V’teki platform matrisine göre belirlenir: <strong>A</strong> uygulanır, <strong>L</strong> ilgili paragrafta sınırlı olarak uygulanır, <strong>S</strong> tedarik şartnamesinde belirtilmesi gerekir. Örneğin Hava Kuvvetleri uçak satırında CE101, CS109, RE101, RS101 ve RS105 boş (uygulanmaz); CS103/104/105 şartnameye bağlıdır. Sözleşmede hangi sürüm yazıyorsa o sürüm esas alınır; 2026’da H sürümü de yayımlanmıştır.</p>

<div class="worked">
  <h4>Çözümleme 3 — Platform matrisi okuma</h4>
  <ol>
    <li>Askeri uçak (Hava Kuvvetleri) satırı: 19 testten CE102, CS101, CS114, CS115, CS116, CS118, RE102, RS103 için A; CE106, CS117, RE103 için L; CS103, CS104, CS105 için S; diğerleri uygulanmaz.</li>
    <li>Toplam: 8 A + 3 L + 3 S = 14 test satırı dikkate alınır; 5 test (CE101, CS109, RE101, RS101, RS105) bu platform için uygulanmaz.</li>
    <li>Yüzey gemisi satırında CE101, CE102, CS101, CS114, CS116, RE101, RE102 ve RS103 A; CE106, CS104, CS109, CS117, RE103, RS101 ve RS105 L; CS103, CS105, CS115 ve CS118 S olarak işaretlenir.</li>
    <li>Bu tablo eğitim amaçlı özettir; nihai test listesi tedarik şartnamesi ve yetkili test planına göre kesinleşir.</li>
  </ol>
</div>

<p>RF alan bağışıklık seviyeleri uzak alanda elektrik alan şiddetiyle ifade edilir. Bir vericinin EIRP’si ile belirli mesafedeki alan şiddeti arasındaki ilişki:</p>
$ E[\text{dB}\mu\text{V/m}] = P_{\text{EIRP}}[\text{dBm}] - 20\log_{10}(d[\text{m}]) + 104{,}8 $
<p>Bu bağıntı, test laboratuvarında istenen alan seviyesini üretebilmek için ne kadar RF gücü ve anten kazancı gerektiğini anlamayı kolaylaştırır. Örneğin 20 V/m’lik bir alan $20\log_{10}(20/10^{-6}) \approx 146\ \text{dB}\mu\text{V/m}$’ye karşılık gelir.</p>

<div class="worked">
  <h4>Çözümleme 4 — Alan şiddeti ve EIRP</h4>
  <ol>
    <li>20 V/m hedef alan: $E = 20\ \text{V/m} = 20\times10^{6}\ \mu\text{V/m}$; $20\log_{10}(2\times10^{7}) \approx 146{,}0\ \text{dB}\mu\text{V/m}$.</li>
    <li>3 m mesafede bu alanı üretmek için gereken EIRP: $146{,}0 + 20\log_{10}(3) - 104{,}8 = 146{,}0 + 9{,}54 - 104{,}8 \approx 50{,}7\ \text{dBm}$.</li>
    <li>Kontrol: $P = (E d)^2/30 = (20\times3)^2/30 = 120\ \text{W}$; $10\log_{10}(120\,000\ \text{mW}) \approx 50{,}8\ \text{dBm}$.</li>
    <li>Bu, yüksek alan seviyelerinin neden güçlü yükselteçler ve kalibre edilmiş odalar gerektirdiğini gösterir; eğitim amaçlı özettir, resmî test düzeneği standartta tanımlıdır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> İnternette veya eski notlarda bulunan test listelerini güncel standart sanmak. MIL-STD-461’in sürümleri arasında testler eklenip çıkarılmıştır (CS106 kaldırıldı, CS117/CS118 eklendi); DO-160 da A’dan G’ye birçok kez revize edilmiştir. Ayrıca “bu seviyeleri geçmek yeterlidir” diye genelleme yapmak yanıltıcıdır: seviyeler platforma, konuma ve sözleşmeye göre değişir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Havacılık/savunma projelerinde EMC mühendisliği belge yönetimiyle başlar: uygulanacak standart sürümü, test planı, kablolaj şablonu ve kabul kriterleri baştan yazılı olmalıdır. Test sırasında kabloların uzunluğu, yüksekliği ve yönlendirmesi standart şablonlara göre sabitlenir; aksi halde sonuçlar tekrarlanabilir olmaz.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>RTCA DO-160G, <em>Environmental Conditions and Test Procedures for Airborne Equipment</em> (Aralık 2010; Change 1, 2014).</li>
  <li>MIL-STD-461G, <em>Requirements for the Control of Electromagnetic Interference Characteristics of Subsystems and Equipment</em> (11 Aralık 2015).</li>
  <li>MIL-STD-461H (17 Nisan 2026) — yeni sürüm; sözleşmede belirtilen sürüm esastır.</li>
  <li>EUROCAE ED-14G — DO-160G’nin Avrupa eşdeğeri.</li>
</ul>
`;