export default String.raw`
<h3>Dizi faktörü: elemanların toplamı</h3>
<p><span class="inline-math">$N$</span> elemanlı, aralığı <span class="inline-math">$d$</span>, eleman ağırlıkları <span class="inline-math">$w_n$</span> olan doğrusal bir dizinin uzak alan deseni dizi faktörüyle belirlenir:</p>
<div class="fcard">
  <span class="flabel">DOĞRUSAL DİZİ FAKTÖRÜ</span>
  <div class="fmath">$$AF(\theta)=\sum_{n=0}^{N-1}w_n\,e^{jn\psi},\qquad \psi=kd\sin\theta-\beta,\qquad \beta=kd\sin\theta_0$$</div>
  <p><span class="inline-math">$k=2\pi/\lambda$</span> dalga sayısı, <span class="inline-math">$\beta$</span> ise hüzmeyi <span class="inline-math">$\theta_0$</span> yönüne çevirmek için komşu elemanlara verilen faz farkıdır. Eşit ağırlıklı (<span class="inline-math">$w_n=1$</span>) dizide geometrik seri toplamı alınırsa <span class="inline-math">$|AF|=|\sin(N\psi/2)/\sin(\psi/2)|$</span> ve maksimum kazanç <span class="inline-math">$N$</span> olur (dizi kazancı <span class="inline-math">$10\log_{10}N$</span> dB).</p>
</div>
<ul>
  <li><strong>Yarım güç hüzme genişliği:</strong> <span class="inline-math">$\theta_{3\text{dB}}\approx0{,}886\,\lambda/(Nd\cos\theta_0)$</span> radyan (θ₀ tarama açısı, d eleman aralığı); tarama açısı büyüdükçe hüzme <span class="inline-math">$1/\cos\theta_0$</span> ile genişler (genişleme kaybı).</li>
  <li><strong>Grating lob:</strong> <span class="inline-math">$d>\lambda/2$</span> olduğunda <span class="inline-math">$\psi=\pm2\pi$</span> gibi ek çözümler ortaya çıkar. <span class="inline-math">$\theta_0$</span>’a kadar tarama yapılacaksa grating lobsuz koşul <span class="inline-math">$d\le\frac{\lambda}{1+|\sin\theta_0|}$</span>’dir. Bu yüzden geniş tarama için <span class="inline-math">$d=\lambda/2$</span> seçilir.</li>
  <li><strong>Tarama kaybı:</strong> hüzme <span class="inline-math">$\theta_0$</span>’a döndüğünde etkin açıklık <span class="inline-math">$\cos\theta_0$</span> kadar iz düşer; kazanç yaklaşık <span class="inline-math">$\cos\theta_0$</span>, 60°’de ~3 dB düşer.</li>
</ul>

<h3>Ağırlıklandırma: yan lobları satın almak</h3>
<p>Düzgün ağırlıklı dizinin ilk yan lobu −13,2 dB’dir. Kenarlara doğru azalan ağırlıklar (Hamming, Hann, Taylor, Dolph–Chebyshev) yan lobları −30 ila −50 dB’ye indirir. Bedeli ana lobun genişlemesi ve aydınlatma veriminin düşmesidir (kazanç kaybı). Örneğin Hamming penceresi ilk yan lobu yaklaşık −43 dB’ye indirirken hüzmeyi ~1,3–1,4 kat genişletir. Chebyshev ağırlığı belirli bir yan lob seviyesi için en dar ana hüzmeyi verir. Adaptif dizilerde ağırlıklar ölçüm sonrası güncellenerek karıştırıcı yönünde sıfır (null) yerleştirilir; bunun bedeli başka yönlerde yan lobların yükselmesi ve kalibrasyon hassasiyetidir.</p>

<h3>Monopulse: tek darbede açı ölçümü</h3>
<p>Monopulse anten, uzayda hafifçe kaymış iki hüzme (veya dört çeyrek) üretir. Toplam (Σ) ve fark (Δ) kanalları oluşturulur. Hedef merkezden <span class="inline-math">$\delta\theta$</span> kadar sapmışsa fark kanalı genliği yaklaşık <span class="inline-math">$\Delta\approx k\,\delta\theta$</span> ile orantılıdır:</p>
<div class="fcard">
  <span class="flabel">MONOPULSE AÇI HATASI</span>
  <div class="fmath">$$\delta\theta\approx\frac{1}{k}\,\Re\!\left(\frac{\Delta}{\Sigma}\right),\qquad k=\left.\frac{1}{\Sigma}\frac{d\Delta}{d\theta}\right|_{\theta=0}$$</div>
  <p><span class="inline-math">$\Delta/\Sigma$</span> oranı hedef genliğinden bağımsızdır; işareti sapma yönünü, büyüklüğü açıyı verir. Toplam ve fark kanalları aynı darbede ölçüldüğü için hedefin genlik dalgalanmasından etkilenmez. Faz monopulse (Σ ve Δ arasındaki faz farkı) yan loblara daha dayanıklıdır. Gereken açı doğruluğu hüzme genişliğinin 1/10–1/100’ü mertebesindedir; bu da çok iyi faz kalibrasyonu ve kararlı besleme ağı ister.</p>
</div>

<h3>Mekanik, PESA ve AESA: karşılaştırma</h3>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Özellik</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Mekanik</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">PESA</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">AESA</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Hüzme yönlendirme</td><td style="padding:6px 8px">Motorla dönen anten</td><td style="padding:6px 8px">Faz kaydırıcılar (tek verici)</td><td style="padding:6px 8px">Her elemanın T/R modülü</td></tr>
    <tr><td style="padding:6px 8px">Hüzme atma hızı</td><td style="padding:6px 8px">Saniyede birkaç tur</td><td style="padding:6px 8px">Mikrosaniye mertebesi</td><td style="padding:6px 8px">Mikrosaniye mertebesi, çoklu hüzme</td></tr>
    <tr><td style="padding:6px 8px">Arıza dayanıklılığı</td><td style="padding:6px 8px">Motor/verici tek nokta</td><td style="padding:6px 8px">Merkezi verici tek nokta</td><td style="padding:6px 8px">Modül modül zarif bozulma</td></tr>
    <tr><td style="padding:6px 8px">Güç dağıtımı</td><td style="padding:6px 8px">Dalga kılavuzu/feed</td><td style="padding:6px 8px">Yüksek kayıplı dağıtım ağı</td><td style="padding:6px 8px">Dağıtık, düşük kayıplı</td></tr>
    <tr><td style="padding:6px 8px">Maliyet / olgunluk</td><td style="padding:6px 8px">En düşük, çok olgun</td><td style="padding:6px 8px">Orta</td><td style="padding:6px 8px">En yüksek, hızla yaygınlaşıyor</td></tr>
    <tr><td style="padding:6px 8px">Çoklu görev / ECCM</td><td style="padding:6px 8px">Sınırlı</td><td style="padding:6px 8px">Orta</td><td style="padding:6px 8px">Yüksek: arama + takip + güdüm + EW</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek: 16 elemanlı X-bandı dizi</h4>
  <ol>
    <li><span class="inline-math">$f=9{,}5\ \text{GHz}$</span>, <span class="inline-math">$\lambda=0{,}0316\ \text{m}$</span>, <span class="inline-math">$d=\lambda/2=0{,}0158\ \text{m}$</span>, <span class="inline-math">$N=16$</span>; açıklık <span class="inline-math">$L=Nd=0{,}253\ \text{m}$</span>.</li>
    <li>Geniş kenar hüzme: <span class="inline-math">$\theta_{3\text{dB}}\approx0{,}886\lambda/L=0{,}886\times0{,}0316/0{,}253\approx0{,}111\ \text{rad}\approx6{,}3^\circ$</span>.</li>
    <li>60° taramada hüzme <span class="inline-math">$\approx6{,}3/\cos60^\circ\approx12{,}7^\circ$</span>’ye genişler.</li>
    <li>Dizi kazancı <span class="inline-math">$10\log_{10}(16)=12\ \text{dB}$</span> (eleman deseni ve kayıplar hariç).</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> "Faz kaydırma hüzme yönlendirmek için yeterlidir" doğru ama gerçek dizilerde genlik kontrolü de gerekir; aksi halde yan loblar ve tarama kaybı kötüleşir. "Daha çok eleman her zaman daha iyi" yanıltıcıdır: kazanç ve dar hüzme artar, ancak maliyet, ısı, kalibrasyon karmaşıklığı ve karşılıklı kuplaj (mutual coupling) da artar. "Grating lob yalnızca görüntü hatasıdır" yanlış: gerçek hedefi sahte yönde gösterip yanlış angajmana yol açabilir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir faz dizisini ölçerken elemanlar arası genlik/faz tutarlılığını sıcaklıkla birlikte izleyin. Aktif dizilerde her T/R modülünün kendi faz/Genlik kalibrasyon tablosu vardır; tarama açısına göre oluşan kenar etkileri ve karşılıklı kuplaj, ideal dizi faktöründen sapmaların başlıca nedenidir.
</div>
`;
