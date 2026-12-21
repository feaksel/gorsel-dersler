export default String.raw`
<h3>DO-178C'nin mantığı: hedef tabanlı güvence</h3>
<p><strong>DO-178C / ED-12C</strong>, Aralık 2011'de tamamlanıp Ocak 2012'de kullanıma sunuldu ve DO-178B'nin (1992) yerini aldı. FAA bunu 21 Temmuz 2017'de yayımlanan <strong>AC 20-115D</strong>, EASA ise <strong>AMC 20-115D</strong> ile kabul edilebilir uyumluluk yöntemi olarak tanır. Belge, belirli bir yaşam döngüsü modeli (şelale, çevik vb.) dayatmaz; her seviye için karşılanması gereken <em>hedefleri</em>, her hedef için yapılacak <em>faaliyetleri</em> ve üretilecek <em>yaşam döngüsü verilerini</em> tanımlar.</p>
<p>Ek A'daki on tablo (A-1'den A-10'a) hedefleri süreç alanlarına göre gruplar: planlama, geliştirme, doğrulama, konfigürasyon yönetimi, kalite güvencesi ve sertifikasyon irtibatı. Seviye yükseldikçe hedef sayısı ve özellikle <em>bağımsız</em> karşılanması gereken hedef sayısı artar:</p>
<div class="key-grid">
  <div><strong>Seviye A — Felaket</strong><span>71 hedef; 30'u bağımsız (%42,3). Yapısal kapsama: deyim + karar + MC/DC.</span></div>
  <div><strong>Seviye B — Tehlikeli</strong><span>69 hedef; 18'i bağımsız (%26,1). Yapısal kapsama: deyim + karar.</span></div>
  <div><strong>Seviye C — Büyük</strong><span>62 hedef; 5'i bağımsız (%8,1). Yapısal kapsama: deyim.</span></div>
  <div><strong>Seviye D — Küçük</strong><span>26 hedef; 2'si bağımsız (%7,7). Yapısal kapsama hedefi yok.</span></div>
</div>
<p>Seviye E (güvenlik etkisi yok) için hedef yoktur. Yine de yazılımın uçuştan çıkarılmasını engelleyen bir arıza yaratmaması beklenir ve otoriteyle kapsam netleştirilir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Hedef kapsama ve bağımsızlık oranı</h4>
  <ol>
    <li>Seviye B bir projede 69 hedeften 66'sı karşılanmış, 3'ü açık olsun. Ham kapsama $66/69 = 0{,}9565$, yani %95,7'dir.</li>
    <li>Bu yüzde “neredeyse tamam” gibi görünse de sertifikasyon açısından kabul edilebilir bir oran değildir: her hedef ya karşılanır ya da otoritenin kabul ettiği gerekçeli bir sapma/alternatif uyumluluk yöntemiyle ele alınır.</li>
    <li>Bağımsız hedefler için oran: $18/69 = 0{,}2609$. Yani hedeflerin yaklaşık dörtte biri, geliştirmeden ayrı bir sorumlulukla doğrulanmalıdır.</li>
    <li>Seviye A'da aynı oran $30/71 = 0{,}4225$'e çıkar; seviye yükseldikçe yalnızca hedef sayısı değil, bağımsız doğrulama yükü de belirgin şekilde artar.</li>
  </ol>
</div>

<h3>Planlama: PSAC ve beş temel plan</h3>
<p>Planlama süreci tüm yaşam döngüsünü şekillendirir. Projede tipik olarak şu planlar bulunur:</p>
<ul>
  <li><strong>PSAC (Plan for Software Aspects of Certification):</strong> Otoriteyle uzlaşılan ana çerçeve; sistem genel bakışı, yazılım seviyesi, yaşam döngüsü, araçlar (hangi araç neden nitelendirilir/nitelendirilmez), tedarikçi denetimi, kritik konular.</li>
  <li><strong>SDP (Software Development Plan):</strong> Gereksinim, tasarım, kod ve entegrasyon standartları; mimari ve düşük seviye gereksinim yaklaşımı.</li>
  <li><strong>SVP (Software Verification Plan):</strong> İnceleme, analiz ve test stratejisi; bağımsızlık, normal ve sağlamlık testleri, yapısal kapsama analizi.</li>
  <li><strong>SCMP (Software Configuration Management Plan):</strong> Baseline'lar, değişiklik kontrolü, problem raporları, konfigürasyon indeksi.</li>
  <li><strong>SQAP (Software Quality Assurance Plan):</strong> Süreç ve ürün uygunluk denetimleri, bulguların takibi.</li>
</ul>
<p>Gereksinim yönetimi, problem raporu yönetimi ve araç nitelendirme gibi süreçler de kullanılıyorsa ayrıca planlanır. Her plan yalnızca “ne yapılacak” sorusunu değil, “bittiğini nasıl anlarız” (çıkış kriterleri) sorusunu da yanıtlar.</p>

<h3>Geliştirme: HLR, LLR ve türetilmiş gereksinimler</h3>
<p><strong>Yüksek seviye gereksinimler (HLR)</strong>, yazılımın sistem seviyesinden aldığı işlevsel ve performans gereksinimlerini tanımlar. <strong>Düşük seviye gereksinimler (LLR)</strong>, tasarımın uygulanabilir hâlini; algoritmalar, veri akışları, zamanlama ve kaynak kullanımı gibi ayrıntıları içerir. Tasarım veya kod yazılırken ortaya çıkan <strong>türetilmiş gereksinimler</strong> sistem sürecine geri bildirilir ve orada doğrulanır. HLR–LLR–kod–test arasındaki iki yönlü izlenebilirlik, doğrulamanın belkemiğidir.</p>

<h3>Doğrulama ve yapısal kapsama</h3>
<p>Doğrulama yalnızca test değildir: gereksinimlerin, tasarımın ve kodun incelemeleri, analizler ve testleri birlikte kullanılır. Testler iki ailedir: <strong>normal</strong> koşullar (beklenen girdi aralıkları) ve <strong>sağlamlık (robustness)</strong> testleri (geçersiz girdiler, aşırı değerler, zamanlama hataları, bozuk veri). Testler geçtikten sonra yapısal kapsama analizi, gereksinim tabanlı testlerin kodu ne ölçüde çalıştırdığını ölçer.</p>
<p>Seviye A'da <strong>MC/DC</strong> (Modified Condition/Decision Coverage) istenir: Her kararın her iki sonucu da alınmalı ve her koşulun, diğer koşullar sabitken kararın sonucunu tek başına değiştirebildiği en az bir test çifti gösterilmelidir. $n$ bağımsız koşullu bir karar için en az $n+1$ test durumu gerekir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Dört koşullu karar için MC/DC testleri</h4>
  <ol>
    <li>Karar $D = A \land B \land C \land D_4$ (dört koşulun VE'si) olsun. Tüm koşullar doğruyken karar doğrudur: <code>T T T T</code>.</li>
    <li>Her koşulu sırayla yanlış yapıp diğerlerini doğru bırakalım: <code>F T T T</code>, <code>T F T T</code>, <code>T T F T</code>, <code>T T T F</code>.</li>
    <li>Toplam $4 + 1 = 5$ test durumu, her koşulun tek başına kararı değiştirdiğini gösterir. Bu, MC/DC için gereken en az test sayısıdır.</li>
    <li>Yalnızca karar kapsaması istenseydi iki test (bir T, bir F) yeterli görünebilirdi; MC/DC dört koşulun her birini ayrı ayrı sınar.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Kapsama açığı raporu</h4>
  <ol>
    <li>Kodda 480 karar ve 2.400 deyim olduğunu varsayalım. Seviye B testleri sonunda 456 kararın her iki dalı da çalıştırılmışsa karar kapsaması $456/480 = 0{,}95$, yani %95'tir.</li>
    <li>Deyim kapsaması için 2.328/2.400 = %97,0 hesaplanır. Ancak Seviye B'de karar kapsaması da zorunlu olduğundan 24 karar açığı kapatılmalıdır.</li>
    <li>Her açık karar için ya ek test yazılır ya da o dalın ulaşılamaz olduğu (ör. savunma amaçlı ölü kod) analizle gerekçelendirilir ve kodun kaldırılması değerlendirilir. Yüzde raporu tek başına kapanış kanıtı değildir.</li>
  </ol>
</div>

<h3>CM, QA ve otorite inceleme noktaları (SOI)</h3>
<p>Konfigürasyon yönetimi, tüm yaşam döngüsü verilerini kimliklendirir ve değişiklikleri kontrol eder. Kalite güvencesi, süreçlerin planlara uygunluğunu ve ürünlerin tutarlılığını denetler; bulgular kapatılana kadar takip edilir. Sertifikasyon irtibatı ise otoriteyle iletişimi yürütür. Otorite genellikle dört <strong>Stages of Involvement (SOI)</strong> noktasında projeyi inceler: SOI#1 planlama, SOI#2 geliştirme, SOI#3 doğrulama, SOI#4 nihai uygunluk. Süreç sonunda <strong>SAS (Software Accomplishment Summary)</strong> tüm hedeflerin nasıl karşılandığını, araçları, sapmaları ve kalan konuları özetler.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Kapsama %100 oldu, yazılım doğru” demek. Yapısal kapsama yalnızca hangi kodun çalıştırıldığını gösterir; kodun gereksinimi doğru uyguladığını göstermez. Kapsama, gereksinim tabanlı testlerin eksiklerini görünür kılan bir analizdir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Planları proje başında yazmak ama gerçeklikten kopuk bırakmamak gerekir. Denetimde “plan şunu söylüyordu, siz neden farklı yaptınız?” sorusuna en iyi cevap, planı değişiklik kontrolüyle güncellemiş olmak ve gerekçesini kaydetmektir.
</div>
`;
