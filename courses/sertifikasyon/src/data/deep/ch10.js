export default String.raw`
<h3>Konfigürasyon yönetimi neden sertifikasyonun omurgasıdır?</h3>
<p>Bir sertifikasyon dosyası, yıllar süren bir mühendislik geçmişinin kanıtıdır. Bu geçmişte yüzlerce gereksinim, tasarım çizimi, kaynak dosyası, test prosedürü, test sonucu, problem raporu ve onay belgesi bulunur. <strong>Konfigürasyon yönetimi (CM)</strong>, bu verilerin hangi sürümünün hangi ürünü temsil ettiğini izler; değişiklikleri kontrol altına alır ve denetlenebilir bir kayıt bırakır. DO-178C'de SCMP, DO-254'te konfigürasyon yönetimi süreci bu disiplinin çerçevesini çizer.</p>
<p>Temel kavramlar:</p>
<ul>
  <li><strong>Konfigürasyon öğesi (CI):</strong> Ayrı olarak tanımlanan ve sürümlenen herhangi bir yaşam döngüsü verisi veya ürün parçası.</li>
  <li><strong>Baseline:</strong> Bir geliştirme aşamasında onaylanmış ve artık kontrollü değişiklik gerektiren referans küme. Fonksiyonel, tahsis edilmiş ve ürün baseline'ları tipik aşamalardır.</li>
  <li><strong>Değişiklik kontrol kurulu / süreci:</strong> Değişiklik talebini etki analizi, onay, uygulama ve doğrulama adımlarıyla yönetir.</li>
  <li><strong>Konfigürasyon indeksi:</strong> Onaylı ürünü oluşturan tüm parçaların, dosyaların ve araç sürümlerinin listesi.</li>
</ul>

<h3>İzlenebilirlik matrisi ve iki yönlü bağ</h3>
<p>İzlenebilirlik, her gereksinimin tasarım, kod ve testte bir karşılığı olmasını; her kod ve testin de bir gereksinime dayanmasını sağlar. Biçimsel olarak dört küme düşünelim: yüksek seviye gereksinimler $H$, düşük seviye gereksinimler $L$, kod birimleri $C$ ve testler $T$. Aranan ilişkiler:</p>
<p>$$\forall h \in H,\ \exists l \in L,\ c \in C,\ t \in T:\ h \to l \to c \to t, \qquad \forall c \in C,\ \exists h \in H:\ h \leadsto c$$</p>
<p>Pratikte üç tür kopukluk görülür: (1) <strong>yetim gereksinim</strong> — hiçbir tasarım/test karşılığı yok; (2) <strong>yetim kod</strong> — hiçbir gereksinime bağlanamıyor; (3) <strong>yetim test</strong> — bir gereksinimi doğrulamıyor veya sonucu kayıtlı değil. Ayrıca “bağlantı var görünüyor ama test başarısız” durumu da açık bir bulgudur.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Değişiklik etki analizi</h4>
  <ol>
    <li>Bir HLR değişikliği 3 LLR'yi, bu LLR'ler 9 kod birimini ve bu kod birimleri 24 testi etkiliyor olsun; ayrıca arayüz dokümanı ve 2 sistem gereksinimi de güncellenecek.</li>
    <li>Etkilenen doğrulama kapsamı: 24 testin tamamı yeniden çalıştırılır; ek olarak değişen davranışlar için 4 yeni test eklenirse toplam 28 test koşulur.</li>
    <li>Değişiklik kontrolünde yalnızca “kod güncellendi” değil; güncellenen gereksinim, tasarım, kod, test, sonuç, problem raporu ve konfigürasyon indeksi maddeleri kapatılır.</li>
    <li>Etki analizi yapılmadan yalnızca 9 kod biriminin derlenmesi, sertifikasyon açısından kanıtlanmamış bir değişiklik bırakır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: İzlenebilirlik denetim puanı</h4>
  <ol>
    <li>320 HLR'nin 316'sı en az bir LLR'ye bağlıysa ileri kapsama $316/320 = 0{,}9875$ (%98,8) olur; 4 HLR açıktır.</li>
    <li>800 kod biriminden 788'i bir HLR'ye kadar izlenebiliyorsa geri kapsama $788/800 = 0{,}985$ (%98,5) olur; 12 yetim kod birimi incelenmelidir.</li>
    <li>640 testten 628'i geçerli bir gereksinime bağlı ve sonucu kayıtlıysa test kapsaması $628/640 = 0{,}98125$ (%98,1) olur.</li>
    <li>Bu üç oranın ortalaması %98,5 olsa da açık madde sayısı 4 + 12 + 12 = 28'dir. Kapı kararı ortalamaya değil, 28 açık maddenin kapatılmasına veya gerekçelendirilmesine bakar.</li>
  </ol>
</div>

<h3>Problem raporları ve değişiklik yaşam döngüsü</h3>
<p>Her problem raporu (PR) benzersiz bir kimlik alır ve şu yaşam döngüsünden geçer: açıldı → sınıflandırıldı (etki, öncelik, güvenlik etkisi) → kök neden analizi → düzeltme planı → uygulama → doğrulama/regresyon → kapatma. Kapatma yetkisi, düzeltmeyi yapan kişiden farklı olmalıdır; yüksek seviyelerde bu bağımsızlık özellikle önemlidir. Açık PR'lar uçuş öncesi kapanmalı; kapatılamayanlar için gerekçeli kabul, telafi edici önlem ve otorite mutabakatı gerekir.</p>
<p><strong>Sürüm kayması</strong> (version drift), konfigürasyon yönetiminin en sinsi düşmanıdır. Derleyici güncellendiğinde, bir kütüphane yükseltildiğinde veya bir FPGA IP çekirdeği değiştiğinde, eski test sonuçları artık yeni ürünü temsil etmeyebilir. Bu yüzden derleyici sürümü, seçenekler, bağlantı betikleri, işletim sistemi imajı ve test ortamı da konfigürasyon kaydında yer alır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Yeniden üretilebilirlik maliyeti</h4>
  <ol>
    <li>Bir projede 640 testten 500'ü derleyiciye duyarlı olsun. Derleyici sürümü proje ortasında değişirse, en az 500 testin yeniden çalıştırılması gerekir.</li>
    <li>Her test koşumu ve incelemesi ortalama 20 dakika sürerse ek iş yükü $500 \times 20 = 10.000$ dakika = yaklaşık 167 adam-saat olur.</li>
    <li>Bir de 40 testin yeni derleyiciyle farklı sonuç verdiği varsayılırsa, bu 40 testin analiz ve inceleme süresi eklenir; toplam maliyet ve takvim etkisi değişiklik kontrolünde değerlendirilmelidir.</li>
  </ol>
</div>

<h3>Yaşam döngüsü verileri ve denetim</h3>
<p>DO-178C'de yaşam döngüsü verileri planları, gereksinimleri, tasarımı, kaynak kodu, nesne kodu, test prosedürlerini, test sonuçlarını, kapsama raporlarını, problem raporlarını, uygunluk özetini ve konfigürasyon indeksini içerir. DO-254'te PHAC, HVP, gereksinimler, tasarım verileri, doğrulama sonuçları, HCI ve HAS karşılık gelir. Denetimde bu verilerin bütünlüğü, tutarlılığı ve istenen sürüme ait olduğu kontrol edilir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Kod aynı, sadece derleyici sürümü değişti” diyerek testleri yeniden çalıştırmamak. Derleyici; optimizasyon, kayan nokta davranışı ve eklenen başlatma kodu ile nesne kodunu değiştirebilir; doğrulama kanıtı nesne koduna aittir, kaynak metne değil.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> İzlenebilirlik matrisini elle Excel'de tutmak, ilk değişiklikte güncelliğini yitirmesine yol açar. Gereksinim kimliklerini kod yorumlarına ve test adlarına bağlayan otomatik bir araç kullanın; ancak ürettiği matrisi periyodik olarak gözle kontrol edin (araç nitelendirmesi gerekliliğini unutmayın).
</div>
`;
