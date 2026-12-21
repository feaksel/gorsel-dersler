export default String.raw`
<h3>TSO/ETSO nedir, ne değildir?</h3>
<p><strong>TSO (Technical Standard Order)</strong>, FAA'nın belirli bir cihaz sınıfı için yayımladığı <em>asgari performans standardıdır</em> (14 CFR 21.601). Bir TSO; cihazın performansını, çevresel dayanımını, yazılım/donanım güvencesini ve işaretleme gereksinimlerini ilgili standartlara atıfla tanımlar. Avrupa'daki karşılığı <strong>ETSO</strong>'dur ve şartnameler <strong>CS-ETSO</strong> içinde yayımlanır. TSO/ETSO bir <em>uygunluk yöntemi</em>dir; cihazın uçağa kurulumunun uygun olduğunu göstermez.</p>
<p>14 CFR Part 21 Subpart O'nun temel kavramları:</p>
<ul>
  <li><strong>TSO yetkilendirmesi (TSOA):</strong> FAA tarafından üreticiye verilen <em>tasarım ve üretim onayıdır</em>; cihazın belirli bir TSO'yu karşıladığını gösterir.</li>
  <li><strong>TSO tasarım onay mektubu (LODA):</strong> Yabancı bir üreticiye verilen <em>tasarım onayıdır</em>; üretim onayı değildir (üretim, ilgili ülkenin otoritesi ve ikili anlaşmalar çerçevesinde yürütülür).</li>
  <li><strong>İşaretleme:</strong> Onaylı cihaz üzerinde TSO numarası, parça numarası, seri numarası, üretici adı gibi bilgiler bulunur.</li>
</ul>
<p>Avrupa'da EASA, Part-21 Subpart O kapsamında <strong>ETSO yetkilendirmesi</strong> düzenler; başvuru sahibi tasarım, performans, çevre ve üretim uygunluğunu gösterir. Örnek şartnameler: <strong>TSO-C112 / ETSO-C112</strong> (Mode S transponder; ETSO-C112e ve güncel listelerde C112f), <strong>TSO-C153a / ETSO-C153a</strong> (Entegre Modüler Aviyonik — IMA platform ve modülleri).</p>

<h3>TSO'lar neleri kapsar?</h3>
<p>Bir TSO, cihazın görevini ve performans sınırlarını tanımlar; sıklıkla çevresel testler için DO-160G'ye, yazılım için DO-178C'ye (veya TSO'nun belirttiği seviyeye), karmaşık donanım için DO-254'e atıf yapar. Örneğin bir TSO'nun eki “yazılım Seviye B geliştirme güvencesi” diyorsa, cihazın yazılımı için DO-178C Seviye B'nin 69 hedefi gündeme gelir. Ancak TSO'nun hangi seviyeyi istediği şartnameye ve cihazın güvenlik rolüne göre değişir; varsayım yapılmaz, ilgili TSO'nun güncel metnine bakılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: TSO yazılım hedeflerinde eksik kapatma</h4>
  <ol>
    <li>Bir TSO, cihaz yazılımı için DO-178C Seviye B istiyor. Seviye B'de 69 hedefin 18'i bağımsız doğrulama gerektirir.</li>
    <li>Proje sonunda 69 hedeften 67'si karşılanmış, 2 hedef açık kalmışsa oran $67/69 = 0{,}971$ (%97,1) olur.</li>
    <li>Oran yüksek olsa da TSO uygunluğu “çoğunluk” ile değil, tüm hedeflerin karşılanması veya otoritenin kabul ettiği gerekçeli sapma ile gösterilir. Açık iki hedef kapatılmadan TSOA/ETSOA verilmez.</li>
  </ol>
</div>

<h3>Onay ailesi: kim neyi onaylar?</h3>
<div class="key-grid">
  <div><strong>TC (Tip sertifikası)</strong><span>Uçak/motor/pervane modelinin tasarımının tamamı. Uçak seviyesi gereksinimler ve tüm sistem entegrasyonu.</span></div>
  <div><strong>STC (Ek tip sertifikası)</strong><span>Onaylı tasarımda yapılan büyük değişiklik. Yeni kokpit, yeni kabin düzeni, yeni sistem kurulumu.</span></div>
  <div><strong>TSOA / ETSOA</strong><span>Belirli cihaz için tasarım + üretim onayı (FAA TSOA) veya ETSO yetkilendirmesi. Cihaz asgari performansı.</span></div>
  <div><strong>LODA</strong><span>Yabancı üreticinin cihazı için tasarım onayı; üretim onayı değildir.</span></div>
  <div><strong>PMA</strong><span>Onaylı tasarım yerine kullanılabilecek yedek parça üretim onayı (14 CFR Part 21 Subpart K).</span></div>
  <div><strong>C of A</strong><span>Tek bir uçağın onaylı tasarıma ve bakım durumuna uygun olduğunu gösteren uçuşa elverişlilik belgesi.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Filo ölçeğinde onay maliyeti</h4>
  <ol>
    <li>Bir havayolu 150 uçaktan oluşan filoya yeni bir seyir bilgisayarı takmak istiyor. Cihaz TSO/ETSO almış olsun; kurulum için tek bir STC veya tip değişikliği onayı alınır.</li>
    <li>Onay tek bir uçak tipi/tasarımı için geçerli olduğundan 150 uçak için 150 ayrı STC gerekmez; ancak her uçakta kurulumun onaylı konfigürasyona uygun yapıldığı bakım kaydı ve uçuşa elverişlilik güncellemesi gerekir.</li>
    <li>Buna karşılık cihazın farklı bir uçak tipine takılması yeni bir STC gerektirir. Yani onay yükü uçak sayısıyla değil, <em>tasarım konfigürasyonu ve tip</em> çeşitliliğiyle ölçeklenir.</li>
  </ol>
</div>

<h3>TSO'lu cihazın kurulumu neden ayrıca onaylanır?</h3>
<p>Bir TSO cihazın laboratuvardaki performansını ve çevresel dayanımını gösterir; ancak uçaktaki gerçek kullanımı şu soruları doğurur: Uçak elektrik şebekesinin gerilim darbeleri ve harmonikleri cihazla uyumlu mu? Soğutma yeterli mi? Anten kazancı, kablo kaybı ve yerleşim performansı etkiliyor mu? Cihazın yaydığı RF diğer sistemleri bozuyor mu? Kablaj ayrımı, bağlantıları ve devre koruması EWIS kurallarına uygun mu? Kokpit yerleşimi insan faktörleri ve görüş açısı açısından uygun mu? Bu sorular tip sertifikası değişikliği veya STC kapsamında ele alınır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: ETSO işaretini okumak</h4>
  <ol>
    <li>Bir cihaz etiketinde “ETSO-C153a” yazıyorsa: ETSO = Avrupa teknik standart emri; C153 = Entegre Modüler Aviyonik (IMA) platform ve modülleri; “a” = şartnamenin revizyonu.</li>
    <li>“ETSO-C112e” Mode S transponder şartnamesinin e revizyonunu gösterir. Cihazın bu revizyonu karşıladığı, üreticinin ETSO yetkilendirmesinde listelenen parça numaraları ve sapmalarla birlikte doğrulanır.</li>
    <li>Etiket tek başına yeterli değildir; yetkilendirme belgesindeki parça numarası ve yazılım/donanım sürümü ile eşleşme kontrol edilir. “Etiketi var” ile “onaylı konfigürasyonda” farklı şeylerdir.</li>
  </ol>
</div>

<h3>Pratik kontrol listesi</h3>
<ul>
  <li>TSO/ETSO numarası ve revizyonu, cihazın kullanılacağı fonksiyonun güvenlik hedefiyle uyumlu mu?</li>
  <li>Yetkilendirme kapsamındaki parça numarası ve sürüm, satın alınan cihazla aynı mı?</li>
  <li>Kurulum için STC/tip değişikliği kapsamı, EWIS ve DO-160G uyumluluğu planlandı mı?</li>
  <li>Üretim sonrası değişiklikler (büyük değişiklik) yeniden onay gerektiriyor mu?</li>
  <li>Sürekli uçuşa elverişlilik talimatları ve bakım verileri güncel mi?</li>
</ul>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> TSO yetkilendirmesini (TSOA) yalnızca “tasarım onayı” sanmak veya LODA'yı üretim onayıyla karıştırmak. 14 CFR 21.601'e göre TSOA tasarım <em>ve</em> üretim onayıdır; LODA ise yalnızca tasarım onayıdır. Her ikisi de cihazın uçağa kurulumunu onaylamaz.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Tedarikçi seçerken “TSO'lu mu?” sorusundan önce “hangi TSO revizyonu, hangi parça numarası, hangi yazılım sürümü ve hangi sapmalarla?” diye sorun. Denetimde en sık yaşanan sürpriz, cihazın etiketindeki revizyon ile projedeki gereksinimin uyuşmamasıdır.
</div>
`;
