export default String.raw`
<h3>Evrişimli ağda boyut, parametre ve alıcı alan</h3>
<p>Bir evrişim katmanı <span class="inline-math">$K\times K$</span> çekirdek, adım (stride) <span class="inline-math">$S$</span>, dolgu (padding) <span class="inline-math">$P$</span> ve <span class="inline-math">$C_{\text{out}}$</span> filtre kullanırsa çıkış uzamsal boyutu ve parametre sayısı:</p>
<div class="fcard">
  <span class="flabel">EVRİŞİM KATMANI HESABI</span>
  <div class="fmath">$$H_{\text{out}}=\left\lfloor\frac{H_{\text{in}}+2P-K}{S}\right\rfloor+1,\qquad \#\text{param}=(K^2C_{\text{in}}+1)\,C_{\text{out}}$$</div>
  <p>“same” dolgu için <span class="inline-math">$P=(K-1)/2$</span> seçilirse <span class="inline-math">$S=1$</span>’de boyut korunur. Ağırlık paylaşımı sayesinde tam bağlantılı katmana kıyasla parametre sayısı görüntü boyutundan bağımsızdır. Alıcı alan (receptive field) <span class="inline-math">$K\times K$</span> evrişimlerin art arda uygulanmasıyla büyür: iki adet 3×3 evrişim 5×5, üç adet 3×3 ise 7×7 etkili alan görür ve daha az parametreyle daha derin doğrusallık dışı temsil sağlar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — AlexNet ilk evrişim katmanı</h4>
  <ol>
    <li>Giriş <span class="inline-math">$224\times224\times3$</span>; çekirdek <span class="inline-math">$7\times7$</span>, adım 2, dolgu 3, filtre sayısı 64.</li>
    <li>Çıkış boyutu: <span class="inline-math">$\lfloor(224+6-7)/2\rfloor+1=\lfloor223/2\rfloor+1=111+1=112$</span>; yani <span class="inline-math">$112\times112\times64$</span>.</li>
    <li>Parametre: <span class="inline-math">$(7^2\times3+1)\times64=(147+1)\times64=9\,472$</span>.</li>
    <li>Aynı katman üç kanal yerine 96 kanal girişe sahip olsaydı parametre <span class="inline-math">$(49\times96+1)\times64=301\,120$</span> olurdu. Parametre sayısı giriş kanal sayısıyla doğrusal, filtre sayısıyla doğrusal artar.</li>
  </ol>
</div>

<h3>Sınıflandırma mimarilerinin kısa tarihi</h3>
<table>
  <tr><th>Model</th><th>Yıl</th><th>Katman</th><th>ImageNet top-5 hata</th><th>Ana fikir</th></tr>
  <tr><td>LeNet-5</td><td>1998</td><td>7</td><td>— (MNIST)</td><td>Evrişim + havuzlama + tam bağlantılı katman</td></tr>
  <tr><td>AlexNet</td><td>2012</td><td>8</td><td>%15,3</td><td>ReLU, dropout, veri artırma, GPU eğitimi</td></tr>
  <tr><td>VGG-16/19</td><td>2014</td><td>16/19</td><td>%7,3 (VGG-16)</td><td>Küçük 3×3 çekirdekleriyle derinlik</td></tr>
  <tr><td>GoogLeNet</td><td>2014</td><td>22</td><td>%6,7</td><td>Inception modülleri, çok ölçekli özellikler</td></tr>
  <tr><td>ResNet-152</td><td>2015</td><td>152</td><td>%3,57</td><td>Artık bağlantılar, toplu normalleştirme</td></tr>
  <tr><td>ViT-H/14</td><td>2020+</td><td>—</td><td>~%1–2 (büyük veri)</td><td>16×16 yamalar üzerinde dikkat (transformer)</td></tr>
</table>

<div class="worked">
  <h4>Çözümlü örnek 2 — Artık blok neden derin eğitimi kolaylaştırır?</h4>
  <ol>
    <li>Artık blok çıkışı <span class="inline-math">$y=x+F(x;\theta)$</span> biçimindedir. <span class="inline-math">$F=0$</span> olursa blok kimlik fonksiyonuna indirgenir; derin ağ en kötü ihtimalle sığ bir ağ kadar iyi çalışır.</li>
    <li>Geri yayılımda gradyan <span class="inline-math">$\partial \mathcal{L}/\partial x=(\partial \mathcal{L}/\partial y)(1+\partial F/\partial x)$</span> olur; “1” terimi gradyanın doğrudan erken katmanlara akmasını sağlar ve kaybolan gradyanı azaltır.</li>
    <li>ResNet-152’nin 152 katmanlı olmasına karşın 3,57% top-5 hatası, 2012’deki %15,3’e göre yaklaşık 4,3 kat iyileşmedir.</li>
    <li>Artık bağlantılar yalnızca sınıflandırmada değil, U-Net atlamalarında ve günümüz difüzyon/transformer ağlarında da standarttır.</li>
  </ol>
</div>

<h3>Tespit, bölütleme ve değerlendirme ölçütleri</h3>
<div class="fcard">
  <span class="flabel">IoU, NMS, PRECISION/RECALL/F1</span>
  <div class="fmath">$$\text{IoU}=\frac{|A\cap B|}{|A\cup B|},\qquad \text{Precision}=\frac{TP}{TP+FP},\quad \text{Recall}=\frac{TP}{TP+FN},\quad F_1=\frac{2PR}{P+R}$$</div>
  <p>Maksimum olmayan bastırma (NMS) tespitleri güven puanına göre sıralar, en yükseği tutar ve onunla <span class="inline-math">$\text{IoU}&gt;\tau$</span> (ör. 0,5) örtüşen diğer kutuları eler. AP (average precision) PR eğrisinin alanıdır; mAP sınıflar üzerinden ortalamadır. Bölütlemede piksel düzeyinde Dice, nesne düzeyinde sınır F-ölçütü ve panoptik kalite kullanılır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — NMS ve dengesiz sınıf metriği</h4>
  <ol>
    <li>Üç tespit: A (puan 0,92), B (0,85), C (0,40). A ile B IoU = 0,62, A ile C IoU = 0,10, eşik <span class="inline-math">$\tau=0,5$</span>.</li>
    <li>NMS A’yı tutar; B elenir (0,62 &gt; 0,5). C A ile örtüşmediği için kalır. Sonuç kutuları: A ve C.</li>
    <li>Nadir bir kusur sınıfı için <span class="inline-math">$TP=80,\;FP=20,\;FN=20$</span>: Precision = 0,80, Recall = 0,80, F1 = 0,80.</li>
    <li>Aynı modelde 9.880 negatif örnek varken 100 pozitif örnek varsa doğruluk (accuracy) <span class="inline-math">$(80+9880)/10000=99,6\%$</span> görünür; ama tüm pozitifleri kaçıran bir model bile %99 doğruluk verir. Bu yüzden dengesiz veride PR-AUC, F1 ve sınıf başına recall raporlanmalıdır.</li>
  </ol>
</div>

<h3>Veri, önyargı, değerlendirme ve temel modeller</h3>
<p>Etiketli veri kümeleri dünyanın tarafsız bir fotoğrafı değildir: hangi şehirlerden, hangi hastanelerden, hangi kameralardan toplandığı modelin öğrendiği kısa yolları belirler. Veri bölme işlemi hasta bazında veya coğrafi bölge bazında yapılmazsa aynı hastanın farklı kesitleri hem eğitim hem test kümesine düşebilir ve sonuçlar olduğundan iyi görünür. Veri artırma (döndürme, kırpma, renk bozmaları, SAR’a özgü gürültü ekleme) çeşitliliği artırır ama test kümesine sızacak biçimde uygulanmamalıdır.</p>
<div class="key-grid">
  <div><strong>Vision Transformer (2020)</strong><span>Görüntü 16×16 yamalara bölünür, her yama doğrusal gömülür ve öz-dikkat ile bağlam ilişkileri modellenir. Çok büyük veriyle eğitildiğinde CNN’leri geçer.</span></div>
  <div><strong>CLIP (2021)</strong><span>Görüntü ve metin eşleştirmeli kontrastif öğrenme; sıfır atış sınıflandırma ve metin istemli görüntü erişimi sağlar.</span></div>
  <div><strong>Segment Anything (2023)</strong><span>İstem (nokta/kutu/metin) verilen herhangi bir nesnenin maskesini üretir; 1,1 milyar maskelik SA-1B veri kümesiyle eğitilmiştir.</span></div>
  <div><strong>Difüzyon ve restorasyon (2020+)</strong><span>Gürültüden görüntü üretme süreci; süper çözünürlük, gürültü giderme ve SAR’dan optik sentezleme gibi görevlerde kullanılır.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Transfer öğrenme ve sınıf dengesizliği</h4>
  <ol>
    <li>10.000 görüntülük bir veri kümesinde sınıflar 9.000 / 1.000 dağılsın (9:1). Model her görüntüyü çoğunluk sınıfına atarsa doğruluk %90’dır; ancak azınlık sınıfı recall = 0.</li>
    <li>Sınıf ağırlıklı kayıp (ör. azınlığa 9 kat ağırlık) veya aşırı örnekleme ile model azınlık sınıfını öğrenmeye zorlanır.</li>
    <li>Ön eğitimli bir omurga (ResNet/ConvNeXt) alıp son katmanı 2 sınıflı olacak şekilde değiştirmek, yalnızca birkaç yüz etiketli örnekle bile güçlü sonuç verir; bu transfer öğrenmedir.</li>
    <li>Doğrulama kümesi hasta/bölge bazında ayrılmalı ve karar eşiği PR eğrisi üzerinden işletme maliyetine göre seçilmelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: veri sızıntısı ve tek bir metrikle karar vermek.</strong> Artırılmış kopyaları orijinal görüntüyle aynı kümeye koymak, aynı hastanın farklı kesitlerini eğitim ve testte paylaşmak veya test görüntüleriyle normalizasyon istatistiklerini hesaplamak yanıltıcı yüksek skorlar üretir. Ayrıca mAP veya doğruluk tek başına yeterli değildir: güven kalibrasyonu (ECE), sınıf başına performans, sınır kalitesi ve dış veri kümesi testi birlikte raporlanmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Görüntü tabanlı üretim sistemlerine model koyarken klasik ön işleme hâlâ değerlidir: doğru beyaz dengesi, gölge düzeltmesi ve kalite kontrolü olmadan derin ağ da sınırlı kalır. Tıbbi veya güvenlik kritik kararlarda açıklanabilirlik haritaları (Grad-CAM, dikkat), belirsizlik tahmini (ensemble, MC dropout) ve insan onayı zorunlu bir akış tasarlanmalıdır.
</div>
`;
