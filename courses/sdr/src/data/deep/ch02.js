export default String.raw`
<h3>Neden karma sayılar? Tek gerilimin yetmediği yer</h3>
<p>Gerçek bir sinüzoid $x(t)=A\cos(2\pi f_0 t+\varphi)$ üç bilinmeyen içerir: genlik $A$, frekans $f_0$ ve faz $\varphi$. Yalnızca gerilim örnekleri aldığınızda $+f_0$ ile $-f_0$ frekanslarını ayırt edemezsiniz; çünkü $\cos(2\pi(-f_0)t+\varphi)=\cos(2\pi f_0 t-\varphi)$ bir başka faz değeriyle aynı ölçümdür. Karma (I/Q) örnekleme bu belirsizliği ortadan kaldırır: sinyal iki dik bileşene ayrılır,</p>
<div class="callout">
  $z(t) = I(t) + jQ(t) = A e^{j(2\pi f_0 t + \varphi)} = A\cos(2\pi f_0 t+\varphi) + jA\sin(2\pi f_0 t+\varphi)$
</div>
<p>Artık frekansın işareti dönüş yönüyle kodlanmıştır: $+f_0$ saat yönünün tersine, $-f_0$ saat yönüne döner. Bir SDR kartının çıkışı bu nedenle I ve Q’dan oluşan ikili bir akıştır.</p>

<h3>Karma üstel ve spektrum simetrisi</h3>
<p>Euler formülüyle $\cos(2\pi f_0 t) = \tfrac12 e^{j2\pi f_0 t} + \tfrac12 e^{-j2\pi f_0 t}$. Yani gerçek bir kosinüs, spektrumunda $\pm f_0$’da iki simetrik çizgi üretir. Karma bir $e^{j2\pi f_0 t}$ sinyali ise yalnızca $+f_0$’da tek çizgi verir. Karma örneklemede spektrum $[-f_s/2, +f_s/2]$ aralığında tek kopyadır; bu, $f_s$ hızında karma örneklemenin $f_s$ genişliğinde bir pencere sağlaması demektir (gerçek örneklemede yalnızca $f_s/2$ kullanılabilir).</p>

<div class="worked">
  <h4>Çözümlü örnek 1: karma karıştırma ve frekans kayması</h4>
  <ol>
    <li>Örnek hızı $f_s = 240$ kS/s olan karma bir akışta istenen ton $+30$ kHz’dedir. Karıştırıcı frekansı $f_{\text{NCO}} = +30$ kHz seçilir.</li>
    <li>Çarpma: $z[n]e^{-j2\pi (30/240)n}$. İstenen ton $30 - 30 = 0$ Hz’e iner.</li>
    <li>$+100$ kHz’deki komşu $100 - 30 = +70$ kHz’e; $-60$ kHz’deki komşu $-60 - 30 = -90$ kHz’e kayar.</li>
    <li>Bu noktadan sonra $|f| &lt; 60$ kHz geçiren bir alçak geçiren filtre isteneni korur, komşuları bastırır. Aynı işlem gerçek karıştırmayla yapılsaydı $+70$ ve $-90$ kHz’in aynaları da istenen bandın içine katlanabilirdi.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: IQ dengesizliği ve görüntü bastırma oranı</h4>
  <ol>
    <li>İdeal karma ton $z[n] = e^{j2\pi f_0 n}$. I yolundaki kazanç $1+\varepsilon/2$, Q yolundaki kazanç $1-\varepsilon/2$ olsun ($\varepsilon = 0{,}10$).</li>
    <li>Yeni sinyal: $I' = (1+\varepsilon/2)\cos\theta$, $Q' = (1-\varepsilon/2)\sin\theta$. Bu ifadeyi $e^{\pm j\theta}$ cinsinden yazarsak istenen bileşenin yanında $\varepsilon/2$ genliğinde bir eşlenik (hayalet) doğar.</li>
    <li>Görüntü bastırma oranı yaklaşık $\text{IRR} \approx 20\log_{10}(2/\varepsilon) = 20\log_{10}(20) \approx 26\ \text{dB}$ olur.</li>
    <li>Faz hatası $\delta$ eklendiğinde hayalet genliği $\sqrt{(\varepsilon/2)^2 + (\delta/2)^2}$ mertebesine çıkar. $\varepsilon = 0{,}10$, $\delta = 6^\circ = 0{,}105$ rad için genlik $\approx\sqrt{0{,}05^2+0{,}052^5} \approx 0{,}072$, yani IRR $\approx 22{,}9$ dB.</li>
    <li>Kalibrasyonla (DC ortalamayı çıkarma, Q kanalını ölçekleme, fazı döndürme) bu hayalet 50 dB’nin üzerinde bastırılabilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: karma örneklemede bant genişliği</h4>
  <ol>
    <li>RTL-SDR 2,4 MS/s karma örnek üretir. Nyquist aralığı $[-1{,}2\ \text{MHz}, +1{,}2\ \text{MHz}]$ olur; toplam genişlik 2,4 MHz’dir.</li>
    <li>Gerçek örnekleme kullanan bir sistemde aynı bilgiyi sıfır frekans etrafında simetrik olmadan taşımak için 4,8 MS/s gerekirdi.</li>
    <li>Bu yüzden yayın FM’i (200 kHz kanal) rahatça sığar; ADS-B’nin 1 Mbit/s darbe konum modülasyonu için ~2 MHz bant gerekir, 2,4 MS/s zar zor yeterlidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Negatif frekansı “fiziksel olmayan, göz ardı edilebilir bir matematik hilesi” sanmak. Karma örneklemede negatif frekanslar bandın yarısını oluşturur ve gerçek sinyallerde hayalet olarak yeniden ortaya çıkar. Ayrıca dengesizlik giderme sırasında yalnızca DC ofsetine odaklanıp kazanç/faz uyuşmazlığını ihmal etmek, spektrumda −f₀’daki hayaletin sürmesine neden olur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> RTL-SDR benzeri kartlarda merkezdeki DC lekesi çoğu zaman kanalın tam ortasına düşer. Pratik çözüm: dinlemek istediğiniz kanalı ±100–300 kHz kaydırarak kaydedin (ör. 100,0 MHz yerine 100,2 MHz merkez) ve yazılımda NCO ile tabana taşıyın. Böylece DC lekesi kanal dışında kalır. Bu numara aynı zamanda IQ dengesizliğinin etkisini gözlemlemeyi de kolaylaştırır.
</div>
`;
