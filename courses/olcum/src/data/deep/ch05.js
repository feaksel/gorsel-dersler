export default String.raw`
<h3>Ağ analizörü: dalgaların oranı</h3>
<p>Yüksek frekanslı devrelerde gerilim ve akım ölçmek zordur; bunun yerine her kapıya giren ve çıkan normalleştirilmiş güç dalgaları ölçülür. Bir vektör ağ analizörü (VNA) bir kapıdan bilinen bir gelen dalga gönderir, her iki kapıdan yansıyan ve iletilen dalgaların genliğini ve fazını ölçer. Bu oranlara saçılma (S) parametreleri denir. S parametreleri doğrusal, zamanla değişmeyen ağları tam olarak tanımlar.</p>

<div class="fcard">
  <span class="flabel">İKİ KAPILI S PARAMETRELERİ</span>
  <div class="fmath">$$S_{11} = \left.\frac{b_1}{a_1}\right|_{a_2=0}, \quad S_{21} = \left.\frac{b_2}{a_1}\right|_{a_2=0}, \quad S_{22} = \left.\frac{b_2}{a_2}\right|_{a_1=0}, \quad S_{12} = \left.\frac{b_1}{a_2}\right|_{a_1=0}$$</div>
  <p>$a_1, a_2$ kapılara gelen; $b_1, b_2$ kapılardan çıkan güç dalgalarıdır. $a_2=0$ koşulu ikinci kapının referans empedansıyla (50 Ω) sonlandırıldığı anlamına gelir. Pasif, karşılıklı ağlarda $S_{21}=S_{12}$ olur.</p>
</div>

<div class="fcard">
  <span class="flabel">YANSIMA, VSWR VE GERİ DÖNÜŞ KAYBI</span>
  <div class="fmath">$$\Gamma = \frac{Z_L - Z_0}{Z_L + Z_0}, \qquad \text{VSWR} = \frac{1+|\Gamma|}{1-|\Gamma|}, \qquad \text{RL} = -20\log_{10}|\Gamma|$$</div>
  <p>Bir kapılı yansıma ölçümünde $S_{11}=\Gamma$’dır. Smith diyagramı $\Gamma$ karmaşık düzlemini gösterir; merkez $|\Gamma|=0$ (50 Ω), dış çember $|\Gamma|=1$ (açık/kısa devre) demektir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 75 Ω ve 100 + j50 Ω yük</h4>
  <ol>
    <li>$Z_L = 75\ \Omega$: $\Gamma = (75-50)/(75+50) = 0{,}20$. $\text{VSWR}=(1+0{,}2)/(1-0{,}2)=1{,}50$; $\text{RL}=-20\log_{10}(0{,}2)=13{,}98\ \text{dB}$.</li>
    <li>$Z_L = 100+j50\ \Omega$: $\Gamma = (50+j50)/(150+j50)$. Pay ve paydayı $(150-j50)$ ile çarpınca $\Gamma = (10000+j5000)/25000 = 0{,}4+j0{,}2$.</li>
    <li>$|\Gamma| = \sqrt{0{,}4^2+0{,}2^2} = 0{,}4472$; açı $\arctan(0{,}2/0{,}4)=26{,}57^\circ$.</li>
    <li>$\text{VSWR}=(1+0{,}4472)/(1-0{,}4472)=2{,}62$; $\text{RL}=-20\log_{10}(0{,}4472)=6{,}99\ \text{dB}$.</li>
  </ol>
</div>

<h3>SOLT kalibrasyonu ve hata modeli</h3>
<p>VNA’nın ölçtüğü ham değer; analizörün yönlülüğü, kaynak ve yük uyumsuzluğu, izleme (tracking) ve izolasyon hataları ile kabloların etkisini içerir. SOLT kalibrasyonu dört bilinen standart kullanır: açık devre ($\Gamma=+1$), kısa devre ($\Gamma=-1$), 50 Ω yük ($\Gamma=0$) ve iletim hattı ($S_{21}=1=0\ \text{dB}$). Tek kapılı ölçümde üç hata terimi (yönlülük, kaynak uyumu, yansıma izlemesi), iki kapılı ölçümde on iki terimli hata modeli çözülür.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Referans düzlemi ve port uzatma</h4>
  <ol>
    <li>Hız faktörü $v_f = 0{,}66$ olan 1,00 m koaksiyel kablo: $v = 0{,}66 \times 3\times10^8 = 1{,}98\times10^8\ \text{m/s}$.</li>
    <li>Tek yönlü gecikme: $\tau = l/v = 1{,}00 / 1{,}98\times10^8 = 5{,}05\ \text{ns}$.</li>
    <li>Yansıma iki yönlü yolu kat ettiği için $2\tau = 10{,}10\ \text{ns}$.</li>
    <li>1 GHz’te toplam faz dönmesi: $\Delta\phi = -360^\circ f (2\tau) = -360^\circ \times 10^9 \times 10{,}10\times10^{-9} = -3636{,}36^\circ$.</li>
    <li>360° modunda: $-3636{,}36^\circ + 10\times360^\circ = -36{,}36^\circ$. Port uzatma, bu dönmeyi hesaba katarak referans düzlemini kablonun DUT ucuna taşır.</li>
  </ol>
</div>

<h3>Zaman alanı (TDR) ve de-embed</h3>
<p>$S_{11}(f)$ eğrisinin ters Fourier dönüşümü zaman alanında yansıma profilini verir. Yansımanın geliş zamanı $t$, sinyalin kablo boyunca gidiş-dönüş süresidir. Mesafe $d = v\,t/2$ ile bulunur. Zaman kapısı, belirli bir zaman penceresindeki yansımayı seçip konnektör gibi diğer yansımaları bastırır. De-embed ise test fixture’ının veya soketin S parametrelerini bilinen bir modelle sonuçtan ayıklar; böylece yalnızca çipin performansı görülür.</p>

<div class="fcard">
  <span class="flabel">TDR MESAFE VE ÇÖZÜNÜRLÜK</span>
  <div class="fmath">$$d = \frac{v\,t}{2} = \frac{v_f\,c\,t}{2}, \qquad \Delta z \approx \frac{v}{2\,\Delta f_{\text{span}}}$$</div>
  <p>1 m kablo için $t=10{,}10\ \text{ns}$ ve $v/2 = 0{,}99\times10^8\ \text{m/s}$ olduğundan $d=1{,}00\ \text{m}$ bulunur. Frekans spanı genişledikçe zaman çözünürlüğü ve dolayısıyla mesafe ayırım gücü artar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: TDR ile kablo boyu ve de-embed</h4>
  <ol>
    <li>İşaretçi bir yansımayı 10,10 ns’de gösteriyor; hız faktörü 0,66.</li>
    <li>$d = 1{,}98\times10^8 \times 10{,}10\times10^{-9}/2 = 1{,}00\ \text{m}$.</li>
    <li>Aynı kablo 2,5 GHz’lik span ile ölçülürse $v/(2\Delta f) = 1{,}98\times10^8/(2\times2{,}5\times10^9) = 39{,}6\ \text{mm}$ mesafe çözünürlüğü elde edilir.</li>
    <li>Fixture 2,0 ns ek gecikme getiriyorsa de-embed bu gecikmeyi ve kaybı S parametreleriyle soyup DUT’un gerçek S11’ini kurtarır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Kalibrasyonu konnektör ucunda yapıp sonucu DUT’un ucunda sanmak. Aradaki kablo ve soket hem fazı döndürür hem kayıp ekler; 1 GHz’te 1 m kablo fazı 10 tam turdan fazla döndürür. Ayrıca kalibrasyon standartlarının (yük, açık, kısa) kalitesi ve tekrarlanabilirliği ihmal edilirse 12 terimli model doğru çözülse bile sonuç belirsizliği büyük kalır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir filtre kartının S21’i kalibrasyon sonrası beklenenden 2 dB kötü çıkıyordu. Sorunun filtrede değil, test kartındaki uzun besleme hatlarında ve SMA konnektörlerde olduğu görüldü. Aynı fixture’ın iletim hattı ölçülüp de-embed edildiğinde ölçüm tabloya oturdu. Fixture’ı da ölçüm sisteminin bir parçası olarak kalibre etmek veya de-embed etmek şarttır.
</div>

<div class="key-grid">
  <div><strong>Γ ve VSWR</strong><span>75 Ω → Γ 0,20, VSWR 1,50, RL 13,98 dB.</span></div>
  <div><strong>SOLT</strong><span>Açık, kısa, yük, iletim; 1 kapı 3, 2 kapı 12 hata terimi.</span></div>
  <div><strong>Port uzatma</strong><span>vf 0,66 · 1 m → τ 5,05 ns; 2τ 10,10 ns; 1 GHz’de −36,4°.</span></div>
  <div><strong>TDR / de-embed</strong><span>d = v·t/2; fixture etkisini S parametreleriyle ayıkla.</span></div>
</div>
`;
