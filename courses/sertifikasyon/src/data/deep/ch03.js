export default String.raw`
<h3>Güvenlik değerlendirmesi neden tasarımla başlar?</h3>
<p><strong>ARP4761</strong> (1996) ve güncel karşılığı <strong>ARP4761A</strong> (Aralık 2023; Avrupa'da ED-135), sivil uçak, sistem ve ekipmanların güvenlik değerlendirmesini yürütmenin rehberidir. ARP4761A, ARP4754B ile aynı dönemde yayımlandı ve ayrıntılı güvenlik değerlendirme faaliyetlerini bu belgede topladı. Değerlendirme, üç ana aşamada ilerler:</p>
<ol>
  <li><strong>FHA — Functional Hazard Assessment:</strong> Her fonksiyonun hangi arıza durumlarında hangi etkiyi yaratacağını niteliksel ve niceliksel olarak tanımlar. Uçak seviyesi FHA'dan sistem seviyesi FHA'ya inilir.</li>
  <li><strong>PASA — Preliminary Aircraft Safety Assessment:</strong> Taslak mimarinin güvenlik hedeflerini karşılayıp karşılayamayacağını inceler; mimari öneriler ve güvenlik gereksinimleri üretir.</li>
  <li><strong>ASA — Aircraft Safety Assessment:</strong> Olgunlaşan tasarımın güvenlik hedeflerini karşıladığını doğrular ve bir sonraki adım için güvenlik verisini toplar.</li>
</ol>

<h3>Arıza etkisi sınıfları ve hedefler</h3>
<p>CS-25.1309 / 14 CFR 25.1309 ve AC/AMC 25.1309 rehberi, arıza durumlarını etkilerine göre sınıflandırır ve her sınıfa uçuş saati başına hedef olasılık atar. Aşağıdaki değerler büyüklük mertebesi hedefleridir; sayısal güvenlik analizi ve mimari kanıt bu hedefleri destekler:</p>
<div class="key-grid">
  <div><strong>Felaket (Catastrophic)</strong><span>Ölümler, genellikle uçağın kaybı. Hedef: ekstrem derecede uzak, $P \le 10^{-9}$ / uçuş saati. DAL A.</span></div>
  <div><strong>Tehlikeli (Hazardous)</strong><span>Güvenlik marjında büyük kayıp, ağır yaralanma veya yüksek iş yükü. Hedef: ekstrem derecede uzak, $P \le 10^{-7}$ / saat. DAL B.</span></div>
  <div><strong>Büyük (Major)</strong><span>Güvenlik marjında belirgin azalma, iş yükü artışı. Hedef: uzak, $P \le 10^{-5}$ / saat. DAL C.</span></div>
  <div><strong>Küçük (Minor)</strong><span>Güvenlik marjında hafif azalma, yolcu rahatsızlığı. Hedef: makul derecede olası, $P \le 10^{-3}$ / saat. DAL D.</span></div>
</div>
<p><strong>Güvenlik etkisi yok</strong> (No Safety Effect) sınıfı DAL E'ye karşılık gelir. Bu sayılar “arıza olmayacak” garantisi değil, tasarımın güvenlik hedefidir; hedefe ulaşıldığı niceliksel analiz, niceliksel olmayan argümanlar ve doğrulama kanıtıyla gösterilir.</p>

<h3>Hata ağacı analizi (FTA) ve olasılık matematiği</h3>
<p>Bir bileşenin sabit arıza oranı $\lambda$ (arıza/uçuş saati) ise ortalama arıza aralığı $\mathrm{MTBF} = 1/\lambda$ olur. Küçük $\lambda t$ için $t$ süresinde arıza olasılığı yaklaşık $P(t) \approx \lambda t$, daha kesin ifade $P(t) = 1 - e^{-\lambda t}$ şeklindedir. Hata ağacında temel kapılar şunlardır:</p>
<p>$$\text{VE (AND): } P_{\text{tepe}} = \prod_i P_i \quad (\text{bağımsız olaylar}), \qquad \text{VEYA (OR): } P_{\text{tepe}} = 1 - \prod_i (1 - P_i) \approx \sum_i P_i$$</p>
<p>Küçük olasılıklarda VEYA kapısı toplamaya, VE kapısı çarpmaya yaklaşır. Ancak bağımsızlık varsayımı çökerse çarpım da çöker.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: MTBF'den tek kanal ve çift kanal olasılığı</h4>
  <ol>
    <li>Bir kanalın MTBF değeri $200.000$ saat ise $\lambda = 1/200.000 = 5 \times 10^{-6}$ / saattir.</li>
    <li>Tek kanalın 1 uçuş saatindeki arıza olasılığı: $P_1 \approx 5 \times 10^{-6} \times 1 = 5 \times 10^{-6}$.</li>
    <li>İki bağımsız kanal aynı anda arızalanırsa (VE): $P_{2} = (5 \times 10^{-6})^2 = 2{,}5 \times 10^{-11}$ / saat.</li>
    <li>Bu değer $10^{-7}$ hedefinin çok altındadır. Ancak kanallar ortak bir güç kaynağı veya ortak yazılım paylaşıyorsa bu hesap geçersizdir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: VEYA kapısı ve baskın arıza modu</h4>
  <ol>
    <li>Bir fonksiyonun iki farklı arıza modu olsun: kısa devre $\lambda_1 = 2 \times 10^{-5}$ / saat, açık devre $\lambda_2 = 3 \times 10^{-6}$ / saat.</li>
    <li>Bunlar VEYA kapısıyla aynı üst olaya bağlanıyorsa yaklaşık toplam $P \approx 2 \times 10^{-5} + 3 \times 10^{-6} = 2{,}3 \times 10^{-5}$ / saat olur.</li>
    <li>Bu değer DAL C ($10^{-5}$) hedefini aşar. En büyük katkı kısa devre modudur ($2 \times 10^{-5}$); tasarım iyileştirmesi öncelikle bu modu azaltmaya odaklanmalıdır.</li>
  </ol>
</div>

<h3>FMEA, FMES ve ortak neden analizi</h3>
<p><strong>FMEA</strong>, her bileşenin arıza modlarını, etkilerini, tespit yöntemlerini ve telafi edici önlemleri tablo hâlinde inceler. <strong>FMES</strong> bu tabloları sistem seviyesinde özetler. <strong>CCA</strong> ise yedekliliğin gerçekten bağımsız olup olmadığını üç mercekle sorgular:</p>
<ul>
  <li><strong>ZSA (Zonal Safety Analysis):</strong> Aynı bölgedeki ekipmanların ortak çevre, yangın, sıvı, titreşim ve kablaj etkileri.</li>
  <li><strong>PRA (Particular Risks Analysis):</strong> Yıldırım, kuş çarpması, lastik patlaması, yüksek yoğunluklu radyo alanı (HIRF) gibi belirli dış riskler.</li>
  <li><strong>CMA (Common Mode Analysis):</strong> Aynı tasarım hatası, yazılım hatası, üretim kusuru veya bakım hatasının birden çok kanalı etkilemesi.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 3: Ortak neden katsayısı (β) etkisi</h4>
  <ol>
    <li>İki kanalın her biri $\lambda = 1 \times 10^{-5}$ / saat olsun; toplam $\lambda_{\text{toplam}} = 2 \times 10^{-5}$.</li>
    <li>β-faktör modelinde ortak neden arızalarının toplam arızanın $\beta = 0{,}05$'i olduğu kabul edilsin: $\lambda_{\text{ortak}} \approx \beta \lambda_{\text{toplam}} = 0{,}05 \times 2 \times 10^{-5} = 1 \times 10^{-6}$ / saat.</li>
    <li>Bağımsız çift arıza katkısı $1 \times 10^{-10}$ iken toplam $\approx 1 \times 10^{-6}$ olur. Ortak neden, bağımsız çarpımdan $10.000$ kat baskındır.</li>
    <li>Sonuç: Yedeklilik kazancı ancak ortak nedenler azaltıldığında (fiziksel ayrım, farklı tasarım, bağımsız doğrulama, DO-160G kalifikasyonunun bölgeyle uyumu) gerçekleşir.</li>
  </ol>
</div>

<h3>Güvenlik hedeflerinden kanıta</h3>
<p>Güvenlik değerlendirmesinin çıktıları şunlardır: tanımlanmış arıza durumları ve sınıfları, her biri için güvenlik hedefleri, mimari gereksinimler (bağımsızlık, ayrım, koruma), sistem/kalem güvenlik gereksinimleri ve DAL tahsisleri. Bu çıktılar ARP4754A sürecine, oradan DO-178C ve DO-254 planlarına akar. Örneğin “tek kanal arızasında güvenli çıkışa 100 ms içinde geçilecek” bir güvenlik gereksinimi; yazılımda bir HLR, kodda bir zamanlayıcı görevi, testte ise ölçülen yanıt süresi kanıtı hâline gelir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Bağımsızlığı varsayıp olasılıkları çarpmak. İki kanal aynı bölgede, aynı güç kaynağında veya aynı yazılım kütüphanesini kullanıyorsa “bağımsız” değildir; CCA yapılmadan hesaplanan çarpım denetimde çöker.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> FHA toplantılarına yazılım ve donanım mühendislerinin erken katılması, sonradan “bu güvenlik gereksinimini kodda nasıl karşılayacağız?” sürprizlerini önler. Güvenlik hedefleri tasarımın ilk gününde mimariyi şekillendirmelidir.
</div>
`;
