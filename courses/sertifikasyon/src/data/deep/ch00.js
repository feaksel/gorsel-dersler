export default String.raw`
<h3>Bu ders nasıl okunmalı?</h3>
<p><strong>Sıfırdan Sertifikasyona — DO-178C'den DO-254'e</strong>, bir uçağın uçuşa elverişliliğini kanıtlayan belge ve süreç ağını uçtan uca ele alır. Dersin omurgası tek bir sorudur: <em>“Bu tasarımın güvenli olduğunu yetkili otoriteye hangi kanıtla göstereceğim?”</em> Bu soruya verilen cevap; sistem mühendisliği, güvenlik değerlendirmesi, yazılım ve donanım güvencesi, çevre testleri, kablaj, cihaz onayı ve konfigürasyon yönetiminin ortak dilini kurar.</p>

<div class="callout warn">
  <strong>Kapsam uyarısı.</strong> Bu içerik eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Standartların telifli tam metinleri kullanılmamış, kamuya açık özetler ve mühendislik pratiği esas alınmıştır. Bölüm, seviye ve sürüm numaraları güncel yayımlarla doğrulanmalı; projenizde bağlayıcı olan, otoritenizle uzlaştığınız sertifikasyon esası ve uygulanabilir yönetmeliktir.
</div>

<h3>Uçuşa elverişlilik bir denklem gibi düşünülebilir</h3>
<p>Uçuşa elverişlilik (airworthiness), bir uçağın güvenli biçimde uçabilecek durumda olmasıdır. Bu durum üç bileşenin çarpımı gibi düşünülebilir; bileşenlerden biri sıfırsa sonuç da sıfırdır:</p>
<p>$$\text{Uçuşa elverişlilik} \;=\; \underbrace{\text{Tasarım uygunluğu}}_{\text{tip sertifikası / STC}} \;\times\; \underbrace{\text{Üretim uygunluğu}}_{\text{üretim sertifikası}} \;\times\; \underbrace{\text{Sürekli uçuşa elverişlilik}}_{\text{bakım + denetim + kayıt}}$$</p>
<p><strong>Tip sertifikası (TC)</strong> bir uçak modelinin tasarımının ilgili hava değerlik kurallarını karşıladığını gösterir. <strong>Ek tip sertifikası (STC)</strong> onaylı bir tasarımda yapılan ve güvenliği etkileyen büyük değişikliği onaylar. <strong>Uçuşa elverişlilik belgesi (C of A)</strong> ise tek bir uçağın bu onaylı tasarıma ve güncel bakım durumuna uygun olduğunu belgeler. Üçü birbirinin yerine geçmez.</p>

<h3>Kanıt zinciri: iddia → argüman → kanıt</h3>
<p>Bir sertifikasyon dosyası, “biz iyi mühendisiz” cümlesinin kabul edilebilir hâlidir. Her güvenlik iddiası bir argümana, her argüman ise doğrulanabilir bir kanıta bağlanır. Bu yapıda üç tür bağlantı aranır:</p>
<ul>
  <li><strong>İleri izleme:</strong> gereksinim → tasarım → kod/donanım → test → sonuç. Hiçbir gereksinim sahipsiz kalmaz.</li>
  <li><strong>Geri izleme:</strong> test → gereksinim, kod → gereksinim. Hiçbir kod parçası veya test, kaynağı olmadan var olamaz.</li>
  <li><strong>Doğrulama bağımsızlığı:</strong> yüksek seviyelerde, çıktıyı doğrulayan kişi onu geliştiren kişi olmamalıdır.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 1: Hedef olasılık filo riskine nasıl çevrilir?</h4>
  <ol>
    <li>Felaket bir arıza durumu için hedef, uçuş saati başına $P_{\text{hedef}} \le 10^{-9}$ mertebesidir.</li>
    <li>120 uçaklık bir filo, uçak başına yılda 3.000 uçuş saati yapıyorsa toplam maruziyet $120 \times 3000 = 3{,}6 \times 10^5$ uçuş saatidir.</li>
    <li>Hedefin tam sınırında beklenen üst olay sıklığı: $3{,}6 \times 10^5 \times 10^{-9} = 3{,}6 \times 10^{-4}$ olay/yıl.</li>
    <li>On yılda bu, $3{,}6 \times 10^{-3}$, yani binde 3,6 mertebesindedir. Sayı küçük görünse de bu bir “garanti” değil, güvenlik hedefidir; tasarım kanıtı bu hedefi sağlamalıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: İzlenebilirlik kapsamı ve kapı kararı</h4>
  <ol>
    <li>Altı yüz kırk gereksinimden yirmi ikisinin hiçbir teste bağlanmadığını varsayalım.</li>
    <li>İzlenen gereksinim sayısı $640 - 22 = 618$; kapsama oranı $618 / 640 = 0{,}9656$, yani %96,6 olur.</li>
    <li>Yüzde 96,6 yüksek görünse de DO-178C açısından her gereksinim doğrulanmalıdır. Onay kapısı, kapsama oranına değil, <em>kalan açık maddelerin</em> kapatılmasına bakar.</li>
    <li>Bu yüzden raporlarda yalnızca yüzde değil, açık madde listesi ve her maddenin sahibi/termini de izlenir. 22 açık gereksinim, 22 yeni test veya gerekçeli kapsam dışı bırakma kararı demektir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Hangi onay yolu?</h4>
  <ol>
    <li><strong>Yeni 90 koltuklu bölgesel uçak:</strong> tasarımın tamamı yeni olduğu için tip sertifikası (TC) ve üretim sertifikası gerekir.</li>
    <li><strong>Mevcut yolcu uçağına yeni cam kokpit ve seyir bilgisayarı:</strong> uçak tip tasarımı değiştiği için STC veya tip sertifikası tadilatı gerekir; cihazın kendisi ayrıca TSO/ETSO alabilir.</li>
    <li><strong>Aynı uçağa TSO'lu bir Mode S transponder takmak:</strong> cihazın asgari performansı TSO ile kanıtlanır, ancak kurulum (güç, anten, kablaj, arayüz) ayrıca uyumluluk gerektirir. TSO tek başına kurulum onayı değildir.</li>
  </ol>
</div>

<h3>Dersin haritası</h3>
<div class="key-grid">
  <div><strong>00–01 · Çerçeve</strong><span>Uçuşa elverişlilik, kanıt zinciri, ICAO/FAA/EASA/SHGM, onay türleri.</span></div>
  <div><strong>02–03 · Sistem ve güvenlik</strong><span>ARP4754A/B, ARP4761A, FHA, FTA, FMEA, CCA, DAL.</span></div>
  <div><strong>04–05 · Yazılım</strong><span>DO-178C seviyeleri ve hedefleri, yaşam döngüsü; DO-330/331/332/333.</span></div>
  <div><strong>06 · Donanım</strong><span>DO-254/ED-80, FPGA/ASIC, basit-karmaşık, doğrulama ve araçlar.</span></div>
  <div><strong>07–08 · Çevre ve kablaj</strong><span>DO-160G bölüm 4–26, kategoriler; EWIS ve 14 CFR Part 25 Subpart H.</span></div>
  <div><strong>09–12 · Ürün ve yaşam döngüsü</strong><span>TSO/ETSO, konfigürasyon, araçlar, gelecek ve uçtan uca vaka.</span></div>
</div>

<div class="callout">
  <strong>Bir cümlede ders.</strong> Sertifikasyon, “bu sistem güvenli” iddiasını, gereksinimden teste ve sahadaki bakıma kadar izlenebilir kanıtlarla destekleme sanatıdır.
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Sertifikasyonu “testlerin sonunda yazılan rapor” sanmak. Oysa belgelerin çoğu test başlamadan önce yazılan planlardır; testler planın uygulandığını gösteren kanıtlardır. Plansız yapılan test, hangi iddiayı kanıtladığı bilinmeyen bir veri yığınıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir denetimde ilk sorulan soru genellikle “hangi seviye?” ve “bu kanıt hangi gereksinime bağlanıyor?” olur. Bu iki soruya hızlı ve net cevap veren ekip, geri kalan teknik tartışmaları çok daha kısa sürede yürütür.
</div>
`;
