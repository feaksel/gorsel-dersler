export default String.raw`
<h3>Otomasyon çağında güvence nasıl değişiyor?</h3>
<p>Havacılık yazılımı ve donanımı geliştirmek pahalı ve zaman alıcıdır; bu nedenle ekipler sürekli entegrasyon (CI), otomatik test, otomatik kapsama analizi, model tabanlı geliştirme ve kod üretimi gibi yöntemlere yönelir. Bu araçlar doğru kullanıldığında kaliteyi artırır ve tekrarı azaltır. Ancak sertifikasyon açısından kritik ilke değişmez: <em>her otomatik adımın çıktısı güvenilir olmalı veya başka bir yolla doğrulanmalıdır.</em> Otomasyon sorumluluğu devretmez; yalnızca kanıt üretimini hızlandırır.</p>

<h3>CI/CD hattı ve araç nitelendirme kararı</h3>
<p>Bir CI hattı her commit'te derleme, statik analiz, birim testleri, donanım döngüsü testleri ve izlenebilirlik matrisi üretimi yapabilir. DO-178C açısından her aracın nitelendirilmesi gerekmez; belirleyici olan kullanımıdır:</p>
<ul>
  <li>Derleyicinin nesne kodu gereksinim tabanlı testlerle doğrulanıyorsa derleyici genellikle nitelendirilmez (Seviye A'da derleyicinin eklediği kod ayrıca analiz edilir).</li>
  <li>Kapsama analizörü doğrulama kanıtı üretiyor ve çıktısı elle kontrol edilmiyorsa DO-330 kriter 3, TQL-5 kapsamındadır.</li>
  <li>İzlenebilirlik matrisi üreten betik kabul edilmeden önce insan incelemesinden geçiyorsa nitelendirme gerekmez; doğrudan kanıt sayılıyorsa kriter 3 kapsamında değerlendirilir.</li>
  <li>Otomatik kod üretici çıktısı incelenip test edilmiyorsa kriter 1'dir; Seviye A'da TQL-1'e kadar çıkar.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 1: Otomasyonun zaman kazancı ve riski</h4>
  <ol>
    <li>Manuel bir regresyon turu 120 test × 15 dakika = 1.800 dakika = 30 adam-saat sürüyor olsun. Haftada 4 tur yapılan bir projede bu ayda $4 \times 4 \times 30 = 480$ adam-saat eder.</li>
    <li>Otomatik koşum süresi 40 dakika ve inceleme 4 adam-saat ise haftalık $4 \times (0{,}67 + 4) \approx 18{,}7$ adam-saat; aylık yaklaşık 75 adam-saat. Kazanç ~405 adam-saat/aydır.</li>
    <li>Ancak koşum betiği yanlış test sonucu üretirse (false pass) veya test seçimini hatalı yaparsa, kazanç bir anda kanıt kaybına dönüşür. Bu nedenle koşum aracının ve raporlama betiklerinin nitelendirme ihtiyacı, testler kadar ciddiye alınmalıdır.</li>
  </ol>
</div>

<h3>Model tabanlı geliştirme (DO-331)</h3>
<p>Model tabanlı geliştirmede model, gereksinim veya tasarımın makinede çalıştırılabilir ifadesidir. Model tabanlı doğrulamada ise simülasyon çıktıları test kanıtı olarak kullanılır. DO-331 bu kullanımın koşullarını düzenler: model-kod izlenebilirliği, modelin doğruluğu, simülasyon ortamının fiziksel gerçekliği temsil etmesi, model kapsamı ve parametre verileri. Model kapsamı da yazılım kapsamı gibi seviyeye bağlıdır; Seviye A'da model kararlarında MC/DC aranır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Model kararı MC/DC test sayısı</h4>
  <ol>
    <li>Bir model kararı $M = (A > 10) \land (B < 5) \lor C$ olsun. Bağımsız koşullar: $c_1=(A>10)$, $c_2=(B<5)$, $c_3=C$ olmak üzere 3 koşul vardır.</li>
    <li>MC/DC için en az $3 + 1 = 4$ test durumu gerekir. Örneğin $c_1=T, c_2=T, c_3=F$ (M=T); $c_1=F, c_2=T, c_3=F$ (M=F, $c_1$ bağımsız etkisini gösterir); $c_1=T, c_2=F, c_3=F$ (M=F, $c_2$ etkisi); $c_1=F, c_2=F, c_3=T$ (M=T, $c_3$ etkisi).</li>
    <li>Dört vektör, her koşulun diğerlerini sabit tutarak kararı değiştirdiğini gösterir. Model tabanlı test üretimi bu vektörleri otomatik oluşturabilir; yine de her vektörün beklenen sonucu gereksinimden türetilmiş olmalıdır.</li>
  </ol>
</div>

<h3>Yapay zekâ ve otonomi: neden mevcut standartlar yetmiyor?</h3>
<p>DO-178C, DO-254 ve ARP4754A/B, davranışı önceden tanımlanmış, belirlenimci sistemler için tasarlanmıştır. Makine öğrenmesi (ML) tabanlı bileşenlerde davranış, eğitim verisi ve öğrenilen parametrelerce belirlenir; aynı girdiye çoğunlukla aynı çıktı verilse bile bu çıktının <em>neden</em> doğru olduğunu satır satır izlemek zordur. Otoriteler ve standart kuruluşları bu alanda rehberlik geliştirmektedir; EASA ve FAA yapay zekâ/ML yol haritaları ve konsept belgeleri yayımlamış, ancak kritik seviyeli uçuş fonksiyonları için genel kabul görmüş bir sertifikasyon standardı henüz olgunlaşmamıştır.</p>
<p>Bugünkü pratik yaklaşımlar şunlardır: ML bileşenini kritik olmayan veya sınırlı yetkili bir katmanda kullanmak; çalışma zamanı izleme (runtime monitoring) ve bağımsız bir "güvenlik zarfı" ile çıktıyı sınırlamak; veri kalitesi, dağılım kapsamı, belirsizlik ve dağılım dışı girdi testlerini ayrıntılı yürütmek; model değişikliğini konfigürasyon yönetimine tabi tutmak. Bu konudaki içerik güncel resmî rehberlik yerine geçmez.</p>

<h3>Açık kaynak ve önceden geliştirilmiş yazılım</h3>
<p>Açık kaynak yazılım (OSS), havacılıkta giderek daha fazla kullanılmaktadır. Lisansı ve kaynağı belli olan bir kütüphane, DO-178C açısından diğer tüm koddan farklı değildir: gereksinimlere bağlanmalı, güvenlik seviyesine uygun kanıtla veya önceden geliştirilmiş yazılım değerlendirmesiyle ele alınmalıdır. Ek olarak yazılım tedarik zinciri güvenliği (SBOM, bilinen zafiyetler, bakım sürekliliği) ayrı bir risk alanıdır. Havacılıkta siber güvenlik, DO-326A/ED-202A (airworthiness security process) ve DO-356A/ED-203A (security methods) gibi belgelerle yönetilir; bunlar DO-178C'nin yerine geçmez, onu tamamlar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Açık kaynak bileşen envanteri ve risk puanı</h4>
  <ol>
    <li>Bir projede 40 açık kaynak bileşen kullanılsın. Bunlardan 6'sı doğrudan uçuş yazılımına bağlanıyor, 14'ü test/araç zincirinde, 20'si geliştirme ortamında.</li>
    <li>Uçuş yazılımına bağlanan 6 bileşenin 2'si daha önce başka projede DO-178C Seviye C ile doğrulanmış, 4'ü yeni. Yeni 4 bileşenin gereksinim-kod-test kanıtı ve güncel sürüm sabitlemesi yapılmalıdır.</li>
    <li>Test/araç zincirindeki 14 bileşen araç nitelendirme değerlendirmesine girer; geliştirme ortamındaki 20 bileşen ise çıktıyı doğrudan etkilemiyorsa daha düşük risklidir.</li>
    <li>Toplam risk önceliği: 4 yüksek (yeni uçuş kodu) + 14 orta (araç/doğrulama) + 2 düşük (yeniden kullanılan) + 20 düşük (ortam). Tüm 40 bileşen SBOM'da kayıtlı olmalıdır.</li>
  </ol>
</div>

<h3>Geleceğe bakış</h3>
<ul>
  <li><strong>DO-254A / ED-80A:</strong> FPGA/ASIC karmaşıklığı ve modern doğrulama yöntemleri için güncelleme çalışması sürüyor; yayımlandığında proje bazında geçiş planı gerekir.</li>
  <li><strong>DO-160H:</strong> Yeni çevresel test gereksinimleri ve rehberlik için SC-135 çalışmaları sürüyor; yayımlanmış güncel sürüm DO-160G'dir.</li>
  <li><strong>ARP4754B / ARP4761A:</strong> Aralık 2023'te yayımlandı; FAA AC 20-174 hâlâ ARP4754A'yı tanıdığından hangi sürümün kullanılacağı otoriteyle netleştirilmelidir.</li>
  <li><strong>Yapay zekâ güvencesi:</strong> Veri yönetimi, çalışma zamanı güvencesi ve açıklanabilirlik üzerine rehberler gelişmektedir.</li>
</ul>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Otomasyonu “kanıt üreten sihirli kutu” sanmak. CI hattının ürettiği rapor, ancak kullanılan araçların kullanım amacına uygunluğu ve çıktının doğruluğu gösterildiğinde sertifikasyon kanıtı olur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yeni bir teknoloji (model tabanlı tasarım, otomatik kod üretimi, açık kaynak kütüphane) getirmeden önce “hangi DO-178C/DO-254 hedefini nasıl etkiler, hangi ek kanıtı doğurur?” sorularını yazılı yanıtlayın. Sonradan eklenen araç, planları ve nitelendirme stratejisini baştan yazdırabilir.
</div>
`;
