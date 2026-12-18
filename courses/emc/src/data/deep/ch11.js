export default String.raw`
<h3>Ön uyumluluk neden değerlidir?</h3>
<p>Akredite bir EMC laboratuvarı testi pahalıdır ve başarısızlık durumunda takvim ve bütçe ciddi zarar görür. <strong>Ön uyumluluk</strong>, ürün laboratuvara gitmeden önce kendi masanızda yapılan göreli emisyon ve bağışıklık ölçümleriyle sorunları erken görmek ve düzeltmeleri doğrulamaktır. Amaç mutlak uygunluk belgesi üretmek değil, birkaç frekansta kaç desibel kazandığınızı güvenilir biçimde ölçmektir. Bu ayrımı baştan kabul etmek, ön uyumluluk sonuçlarını doğru yorumlamayı kolaylaştırır.</p>

<h3>Masa başı laboratuvarın temel araçları</h3>
<ul>
  <li><strong>Spektrum analizörü veya EMI alıcısı:</strong> Başlangıç/bitiş frekansı, RBW/VBW, referans seviyesi, giriş zayıflatması, ön yükselteç, tepe/max-hold ayarları doğru yapılmalıdır. Cihazın kendi gürültü tabanını ve sıkışma noktasını bilmek şarttır.</li>
  <li><strong>LISN:</strong> 150 kHz–30 MHz iletim ölçümleri için standart 50 Ω yük ve şebeke izolasyonu sağlar.</li>
  <li><strong>Yakın alan probları:</strong> Küçük H (manyetik) ve E (elektrik) probları kart üzerindeki sıcak döngüyü veya hızlı düğümü bulmak için kullanılır; kalibre edilmemişlerdir, göreli karşılaştırma yaparlar.</li>
  <li><strong>Akım pensi:</strong> Kablo üzerindeki ortak mod akımını devreye dokunmadan ölçer; teşhisin en güçlü araçlarından biridir.</li>
  <li><strong>Opsiyonel:</strong> TEM/GTEM hücresi kompakt ışıma taraması, broadband antenler ve ön yükselteç daha gelişmiş ölçüm imkânı verir.</li>
</ul>

<h3>Spektrum okuma: dar bant ve geniş bant</h3>
<p>Spektrumdaki tepelerin şekli kaynağı hakkında ipucu verir. <strong>Dar bant</strong> kaynaklar keskin, ince ve genellikle düzenli aralıklı çizgiler üretir: bir saat osilatörünün temel frekansı ve harmonikleri gibi. Örneğin 100 MHz’de keskin bir tepe, 25 MHz’lik bir saatin dördüncü harmoniği olabilir. <strong>Geniş bant</strong> kaynaklar ise yuvarlak, şişkin ve tepe taraması zor olan zarf oluşturur: anahtarlama çınlaması, fırça kıvılcımı, ESD veya geniş bantlı anahtarlama gürültüsü.</p>
<p>Analizör gürültü tabanı RBW ile değişir: RBW her 10 kat azaldığında gürültü tabanı yaklaşık 10 dB düşer. Örneğin 120 kHz RBW’den 9 kHz RBW’ye geçmek</p>
$$ 10\log_{10}\frac{120}{9} \approx 11{,}3\ \text{dB} $$
<p>daha düşük taban verir. Ancak dar RBW tarama süresini uzatır (tarama süresi kabaca bant genişliğinin RBW karesine bölümüyle orantılıdır). Ölçümde ortam gürültüsünü bilmeden yorum yapmak en sık yapılan hatadır: cihaz kapalıyken spektrumu kaydedin ve tepe noktalarını karşılaştırın.</p>

<div class="worked">
  <h4>Çözümleme 1 — Gürültü tabanı ve RBW</h4>
  <ol>
    <li>120 kHz RBW’de taban −90 dBm okunuyor. 9 kHz RBW’ye geçilirse: $10\log_{10}(120/9) \approx 11{,}3\ \text{dB}$ düşüşle taban yaklaşık −101,3 dBm olur.</li>
    <li>Bu, iletim ölçümlerinde küçük dar bant tepelerini görmeyi kolaylaştırır; ancak geniş bantlı gürültünün toplam enerjisi RBW değişince farklı görünebilir.</li>
    <li>Spektrum analizöründe ölçülen normalize gürültü tabanı (DANL) ile gösterilen ortalama gürültü tabanı arasındaki fark RBW’ye ve dedektöre bağlıdır; mutlak güç karşılaştırmalarında ayarların aynı olması gerekir.</li>
  </ol>
</div>

<h3>Dedektörler: tepe, kuazi-tepe, ortalama</h3>
<p><strong>Tepe dedektörü</strong> en yüksek anlık değeri yakalar; hızlı ön tarama için idealdir ama darbe nitelikli gürültüyü olduğundan yüksek gösterir. <strong>Kuazi-tepe (QP) dedektörü</strong> darbelerin tekrar sıklığını ve genişliğini ağırlıklandırarak insan kulağının girişim algısına yakın bir değer verir; dar bant sürekli sinyalde QP, tepeye yakındır; seyrek darbelerde tepe ile arasındaki fark büyür. <strong>Ortalama (AV) dedektörü</strong> ise enerjinin zaman ortalamasını verir; dar bant sinyalde QP’ye yakın, darbelerde çok düşüktür. Limit karşılaştırmalarında hangi dedektörün kullanıldığı mutlaka kontrol edilmelidir.</p>

<h3>Teşhis: kaynak mı, yol mu, kurban mı?</h3>
<p>Teşhis bir sıralama işidir:</p>
<ol>
  <li><strong>Frekansı oku:</strong> 100 MHz’deki tepe 25 MHz’lik bir saatin dördüncü harmoniği mi, 50 MHz’in ikinci katı mı, yoksa geniş bantlı bir şişkinlik mi?</li>
  <li><strong>Kabloyu sına:</strong> Kabloyu yarı yoldan ayırmak, kabloya ferrit klips takmak veya toprak yüzeyine yaklaştırmak tepeyi düşürüyorsa gürültü kablo üzerinden ortak modla çıkıyordur.</li>
  <li><strong>Akımı ölç:</strong> Akım pensiyle kablo üzerindeki ortak mod akımını izleyin. Frekansı tepeyle örtüşen bir akım varsa yol doğrulanmış olur.</li>
  <li><strong>Kartı tara:</strong> Yakın alan probuyla kart üzerinde dolaşıp en güçlü alanı bulun: saat izi, güç halkası veya konnektör bölgesi.</li>
  <li><strong>Düzelt ve doğrula:</strong> Kaynağı yavaşlatmak, halkayı küçültmek, filtre veya seri direnç eklemek. Her düzeltmeden sonra aynı ayarlarla yeniden ölçün ve kazancı desibel cinsinden kaydedin.</li>
</ol>

<div class="worked">
  <h4>Çözümleme 2 — 100 MHz tepesinin kimliği</h4>
  <ol>
    <li>Spektrumda 25, 50, 75, 100, 125 MHz’te eşit aralıklı dar tepeler var; 100 MHz’deki tepe 25 MHz’in dördüncü harmoniğidir (tek harmonikler baskınsa 25, 75, 125 ...; çift harmonikler simetriye göre değişir).</li>
    <li>Yakın alan probuyla en güçlü alan OSC çıkışında bulunuyor. OSC çıkışına 33 Ω seri direnç eklenince 100 MHz tepesi 8 dB düşüyor.</li>
    <li>Kabloya ferrit klips takılınca tepe 6 dB daha düşüyor; toplam kazanç 14 dB. Her adım aynı düzenek ve ayarlarla ölçülerek doğrulanıyor.</li>
  </ol>
</div>

<h3>6 dB kuralı, tekrarlanabilirlik ve sınırlar</h3>
<p>Ön uyumluluk ölçümünün değeri tekrarlanabilirliğine bağlıdır. Kablo düzeni, toprak bağlantısı, cihazın yönü ve ortam gürültüsü sonucu kolayca birkaç desibel değiştirir. Bu yüzden limitin hemen altında kalmak yeterli değildir; tipik olarak <strong>6 dB emniyet payı</strong> hedeflenir. 6 dB, gerilimde yaklaşık iki kat (faktör 2) demektir; üretim toleransı, farklı numuneler ve ölçüm belirsizliği için makul bir tampondur. Anten faktörü, kablo kaybı ve mesafe düzeltmeleri unutulmamalıdır. Ön uyumluluk bir sertifikasyon değildir; akredite laboratuvar ve geçerli standart sürümü olmadan resmi uygunluk iddia edilemez.</p>

<div class="worked">
  <h4>Çözümleme 3 — 6 dB marj ve ölçüm düzeneği</h4>
  <ol>
    <li>Limit 56 dBµV, ölçüm 52 dBµV ise marj 4 dB’dir; 6 dB hedefinin altındadır. Gerilim oranı: $10^{4/20} \approx 1{,}58$ kat; yani limitin yalnızca %63’ü. Üretimde %60’lık bir artış limiti aşabilir.</li>
    <li>Ölçüm 50 dBµV’a indirilirse marj 6 dB olur; gerilim oranı $10^{6/20} \approx 2$ kat, yani limitin yarısı. Bu, güvenli bir tampon bırakır.</li>
    <li>Aynı prototipi farklı kablo yönüyle ölçtüğünüzde sonuç 3 dB değişiyorsa, laboratuvara gitmeden önce en kötü yönü ve kablajı belgeleyin; tekrarlanabilirlik için fotoğraf ve şablon kullanın.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Ön yükselteci yanlış ayarlayıp alıcıyı sıkıştırmak veya ortam gürültüsünü ölçmeden “limit altındayız” demek. Sıkışma spektrumda sahte tepe ve genişlemeler üretir; doğru ayar için tepe seviyesini referans seviyenin birkaç desibel altında tutacak zayıflatma ve ön yükselteç kombinasyonu seçilir. Ayrıca masa başı ölçümü resmi uygunluk testi sanıp etiket/CE süreciyle karıştırmayın; ön uyumluluk yalnızca teşhis aracıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Her prototip ölçümünde aynı dosyayı doldurun: cihaz sürümü, tarih, düzenek fotoğrafı, kablo şeması, analizör ayarları, ortam gürültüsü, en yüksek 5 tepe ve her düzeltmenin öncesi/sonrası değeri. Bu kayıt, laboratuvarda çıkan bir sürprizi dakikalar içinde önceki ölçümlerle karşılaştırmanızı sağlar.
</div>

<h3>Kaynaklar ve standartlar</h3>
<ul>
  <li>CISPR 16 serisi — EMI alıcıları, LISN, antenler ve ölçüm yöntemleri.</li>
  <li>CISPR 32 / EN 55032 — sınıf A/B emisyon limitleri ve ölçüm düzenekleri.</li>
  <li>Henry W. Ott, <em>Electromagnetic Compatibility Engineering</em>, Wiley — teşhis ve ön uyumluluk pratiği.</li>
  <li>ANSI C63.4 — düşük gerilimli cihazların emisyon ölçümü (ABD).</li>
</ul>
`;