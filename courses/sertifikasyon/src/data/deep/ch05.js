export default String.raw`
<h3>DO-330: araç nitelendirmenin kural kitabı</h3>
<p>Havacılık yazılım projelerinde derleyiciler, kod üreticiler, kapsama analizörleri, statik analiz araçları ve kendi yazdığınız betikler kullanılır. <strong>DO-330 / ED-215</strong>, bir aracın sertifikasyon kanıtı üretirken ne kadar güvenilir olması gerektiğini ve bu güvenilirliğin nasıl gösterileceğini tanımlar. DO-178C yalnızca <em>nitelendirme gerekip gerekmediğini</em> söyler (bölüm 12.2); nasıl yapılacağı DO-330'dadır.</p>
<p>Nitelendirme kararı iki soruyla başlar:</p>
<ol>
  <li>Araç, DO-178C süreçlerinden birini ortadan kaldırıyor, azaltıyor veya otomatikleştiriyor mu?</li>
  <li>Aracın çıktısı başka bir yolla (ör. inceleme, test) doğrulanmıyor mu?</li>
</ol>
<p>İkisinin cevabı da “evet” ise araç nitelendirilir. Hangi derinlikte nitelendirileceğini <strong>kriter</strong> ve <strong>yazılım seviyesi</strong> belirler:</p>
<div class="key-grid">
  <div><strong>Kriter 1 — Geliştirme aracı</strong><span>Çıktısı uçuş yazılımının parçasıdır; hata ekleyebilir. TQL: A→1, B→2, C→3, D→4.</span></div>
  <div><strong>Kriter 2 — Azaltıcı doğrulama aracı</strong><span>Başka doğrulama faaliyetlerini azaltmak için kullanılır. TQL: A/B→4, C/D→5.</span></div>
  <div><strong>Kriter 3 — Doğrulama aracı</strong><span>Yalnızca hatayı kaçırabilir (kapsama, kural denetimi). TQL: 5.</span></div>
  <div><strong>Seviye E</strong><span>Araç nitelendirmesi gerekmez.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Üç aracın nitelendirme kararı</h4>
  <ol>
    <li><strong>Kod üretici, Seviye A, üretilen kod incelenip test edilmiyor:</strong> Çıktı uçuş yazılımının parçası → Kriter 1 → <strong>TQL-1</strong>. Kodun tamamı incelenip test edilirse çıktı başka yolla doğrulanmış olur ve nitelendirme gerekmez.</li>
    <li><strong>Kapsama analizörü, Seviye A:</strong> Yalnızca kapsama kanıtı üretir, kodu değiştirmez → Kriter 3 → <strong>TQL-5</strong>. Enstrümante edilmiş yapı uçuşa gitmez; uçuş kodu ayrı derlenir.</li>
    <li><strong>Statik analizör, Seviye C, analiz sonuçlarına dayanarak bazı sağlamlık testleri çıkarılıyor:</strong> Başka doğrulama faaliyetini azaltıyor → Kriter 2 → <strong>TQL-5</strong>. Aynı araç yalnızca bir inceleme maddesini otomatikleştirseydi Kriter 3, TQL-5 olurdu; Seviye A/B'de Kriter 2 olsaydı TQL-4 olurdu.</li>
  </ol>
</div>

<h3>DO-331: model tabanlı geliştirme ve doğrulama</h3>
<p><strong>DO-331 / ED-218</strong>, DO-178C ve DO-278A'ya ek olarak model tabanlı geliştirmeyi (MBD) ve model tabanlı doğrulamayı (MBV) düzenler. Model, yalnızca bir çizim veya dokümantasyon yardımcısı değil; gereksinim veya tasarım ifadesi olarak yaşam döngüsü verisidir. Bu nedenle:</p>
<ul>
  <li>Modelin hangi gereksinimleri karşıladığı ve modelden koda/tasarıma izlenebilirlik kayıt altına alınır.</li>
  <li>Model üzerinde yapılan simülasyonlar, doğrulama kanıtı olarak kullanılabilir; ancak modelin doğruluğu ve simülasyon ortamının temsiliyeti gösterilmelidir.</li>
  <li>Model kapsama analizi (karar, MC/DC, durum geçişi vb.) seviyeye göre gerekli olabilir.</li>
  <li>Otomatik kod üretici kullanılıyorsa DO-330 kapsamında araç nitelendirmesi değerlendirilir.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 2: Model kararı için MC/DC test sayısı</h4>
  <ol>
    <li>Bir model kararı üç bağımsız koşul içeriyorsa ($C_1 \lor C_2 \lor C_3$) MC/DC için en az $3 + 1 = 4$ test durumu gerekir.</li>
    <li>Örnek vektörler: <code>T T T</code> (karar T), <code>F T T</code>? Bu, $C_1$'i tek başına değiştirmez; doğru vektörler: <code>T F F</code> (T), <code>F T F</code> (T), <code>F F T</code> (T), <code>F F F</code> (F).</li>
    <li>Her koşul için onu F yapıp diğerlerini F bıraktığımızda karar T'den F'ye döner; dört vektör bu bağımsızlığı gösterir. Yani model kapsaması da aynı mantıkla ölçülür.</li>
  </ol>
</div>

<h3>DO-332: nesne yönelimli teknoloji</h3>
<p><strong>DO-332 / ED-217</strong>, nesne yönelimli programlama ve ilgili tekniklerin DO-178C hedefleriyle nasıl ele alınacağını açıklar. Kalıtım, çok biçimlilik (polimorfizm), sanal çağrılar, dinamik bellek tahsisi ve şablonlar gibi özellikler yasak değildir; ancak doğrulama üzerinde yarattıkları etkiler analiz edilmelidir:</p>
<ul>
  <li><strong>Dinamik bağlama/sanal çağrılar:</strong> Hangi fonksiyonun çağrılacağı çalışma zamanında belirlenir; çağrı grafiği ve kapsama analizi için ek analiz gerekir.</li>
  <li><strong>Dinamik bellek yönetimi:</strong> Bellek ayırma/boşaltma hataları, parçalanma ve determinizm riskleri; genellikle önceden ayrılmış bellek havuzları tercih edilir.</li>
  <li><strong>Kalıtım ve yeniden kullanım:</strong> Üst sınıf değişikliğinin alt sınıflara etkisi izlenmeli; kütüphane kodunun hangi seviyede doğrulandığı değerlendirilmelidir.</li>
</ul>
<p>DO-332'nin özü “nesne yönelimli kod yazma” değil, yazılan kodun davranışını izlenebilir ve doğrulanabilir kılmaktır.</p>

<h3>DO-333: biçimsel yöntemler</h3>
<p><strong>DO-333 / ED-216</strong>, biçimsel yöntemlerin (formal methods) DO-178C hedeflerini nasıl karşılayabileceğini veya değiştirebileceğini tanımlar. Biçimsel yöntemler; matematiksel özellik belirtimi, model denetleme (model checking), teorem ispatlama, soyut yorumlama ve eşdeğerlik denetimi gibi teknikleri kapsar. Doğru kullanıldığında özellikle eşzamanlılık, zamanlama ve karmaşık karar mantığındaki hataları testten daha sistematik biçimde ortaya çıkarabilir.</p>
<p>Ancak biçimsel kanıtın değeri üç koşula bağlıdır: (1) belirtimin gerçek gereksinimi doğru ifade etmesi, (2) kullanılan aracın sesli (sound) olması veya kısıtlarının bilinmesi, (3) kanıtın geçerli olduğu varsayımların (ortam, aralıklar, bellek modeli) açıkça yazılması. DO-333, testleri tamamen kaldırmaz; hangi hedeflerin biçimsel kanıtla karşılanacağını ve kalan doğrulama faaliyetlerini tanımlar. Biçimsel araçlar da DO-330 kapsamında nitelendirmeye tabi olabilir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Ek seçim matrisi</h4>
  <ol>
    <li>Ekip, uçuş kontrol yasasını Simulink benzeri bir ortamda modelleyip otomatik kod üretiyor: <strong>DO-331</strong> + kod üretici için <strong>DO-330</strong> değerlendirmesi.</li>
    <li>Kritik bir sıralayıcı bileşen C++ sınıfları ve dinamik çağrılarla yazılıyor: <strong>DO-332</strong> kapsamında çağrı grafiği, bellek yönetimi ve kapsama analizi planlanır.</li>
    <li>Bir protokol durum makinesinin güvenlik özellikleri model denetleyiciyle kanıtlanıyor: <strong>DO-333</strong> kapsamında belirtim, varsayımlar ve araç nitelendirmesi belgelenir.</li>
    <li>Üç ek aynı projede birleşirse hedefler birleştirilir; her ek yeni bir “serbestlik” değil, yeni bir kanıt yükümlülüğü getirir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Satın aldığımız aracın nitelendirme kiti var, o hâlde aracımız nitelikli” demek. Kit, geliştirici tarafının kanıtlarını sağlar; nitelendirme projenin kendi ortamında, kendi operasyonel gereksinimleri ve ayarlarıyla yapılır. Kullanılmayan seçenekler veya farklı ana makine yeni kanıt gerektirir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Araç stratejisini ilk planlama toplantısında masaya koyun. Son dakikada “bu raporu üreten betiği kimse kontrol etmemiş” fark edilirse, tüm kapsama ve izlenebilirlik kanıtları yeniden üretilmek zorunda kalabilir.
</div>
`;
