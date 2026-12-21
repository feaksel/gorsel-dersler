export default String.raw`
<h3>Neden anahtarlamalı? Kayıp, ısı ve ölçek</h3>
<p>Bir güç dönüştürücüsünün tek cümlelik tanımı şudur: <em>enerjiyi, yarı iletken anahtarlarla zaman dilimlerine ayırıp manyetik ve kapasitif elemanlarda depolayarak istenen gerilim ve akım biçimine sokmak</em>. Bu tanımın kalbinde <strong>kayıp</strong> vardır: gerilimi düşürmek için gerilim farkını bir direnç üzerinde harcamak yerine, anahtarı ya tamamen açık ya da tamamen kapalı tutarız. İdeal bir anahtarda iki durumda da güç kaybı sıfırdır: açıkken <span class="inline-math">$i=0$</span>, kapalıyken <span class="inline-math">$v=0$</span>. Gerçek anahtarda ise iletimde küçük bir direnç ya da doyma gerilimi, geçiş anlarında ise sonlu bir süre boyunca aynı anda gerilim ve akım bulunur.</p>

<div class="fcard">
  <span class="flabel">TEMEL BAĞINTI · VERİM</span>
  <div class="fmath">$$\eta = \frac{P_{\text{out}}}{P_{\text{in}}} = \frac{P_{\text{out}}}{P_{\text{out}} + P_{\text{kayıp}}},\qquad P_{\text{kayıp}} = P_{\text{iletim}} + P_{\text{anahtarlama}} + P_{\text{kapı}} + P_{\text{manyetik}} + P_{\text{diğer}}$$</div>
  <p>Verim bir orandır; yüzde puanlık farklar, güç büyüdükçe kilovatlık ısıya dönüşür. 1 kW’lık bir dönüştürücüde %90 verim 111 W kayıp, %98 verim ise yalnızca 20 W kayıp demektir.</p>
</div>

<h3>Lineer regülatör neden kaybeder?</h3>
<p>Lineer regülatör çıkışı sabit tutmak için transistörünü ayarlı bir direnç gibi kullanır. Girişten çıkışa geçen akım aynıdır; gerilim farkı <span class="inline-math">$V_{\text{in}} - V_{\text{out}}$</span> transistörün üzerinde kalır. Dolayısıyla kayıp, doğrudan gerilim farkı ve yük akımıyla büyür. Bu yüzden lineer regülatörler yalnızca küçük gerilim farklarında ya da düşük akımlarda ve gürültünün kritik olduğu analog beslemelerde mantıklıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — 12 V’tan 5 V / 3 A: lineer mi, anahtarlamalı mı?</h4>
  <ol>
    <li><strong>Yük:</strong> <span class="inline-math">$P_{\text{out}} = 5 \times 3 = 15\ \mathrm{W}$</span>, <span class="inline-math">$I = 3\ \mathrm{A}$</span>.</li>
    <li><strong>Lineer regülatör:</strong> giriş akımı 3 A’dır; <span class="inline-math">$P_{\text{in}} = 12 \times 3 = 36\ \mathrm{W}$</span>. Kayıp <span class="inline-math">$(12-5)\times 3 = 21\ \mathrm{W}$</span>, verim <span class="inline-math">$15/36 = 0{,}417 \Rightarrow \%41{,}7$</span>.</li>
    <li><strong>Senkron buck (tahmini):</strong> iletim yolu direnci toplamı <span class="inline-math">$20\ \mathrm{m\Omega}$</span> olsun: <span class="inline-math">$P_{\text{iletim}} \approx I^2 R = 3^2 \times 0{,}02 = 0{,}18\ \mathrm{W}$</span>.</li>
    <li>Anahtarlama, kapı ve manyetik kayıplar toplamı <span class="inline-math">$0{,}25\ \mathrm{W}$</span> alınsın: <span class="inline-math">$P_{\text{kayıp}} \approx 0{,}43\ \mathrm{W}$</span>.</li>
    <li><strong>Verim:</strong> <span class="inline-math">$\eta \approx 15 / (15 + 0{,}43) = 0{,}972 \Rightarrow \%97{,}2$</span>. Aynı iş için ısı 21 W’tan 0,43 W’a, yaklaşık 49 kat azalır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Kayıp ısıya dönüşünce soğutucu ihtiyacı</h4>
  <ol>
    <li>Bağlantı sıcaklığı en fazla <span class="inline-math">$T_{j,\max}=125\,^\circ\mathrm{C}$</span>, ortam <span class="inline-math">$T_a=40\,^\circ\mathrm{C}$</span> olsun. İzin verilen sıcaklık artışı <span class="inline-math">$\Delta T = 85\,^\circ\mathrm{C}$</span>’dir.</li>
    <li>Lineer regülatör için gereken toplam termal direnç: <span class="inline-math">$R_{\theta} \le \Delta T / P = 85/21 \approx 4{,}05\,^\circ\mathrm{C/W}$</span>. Bu, ciddi bir alüminyum soğutucu ve zorlanmış hava gerektirir.</li>
    <li>Senkron buck için: <span class="inline-math">$R_{\theta} \le 85/0{,}43 \approx 198\,^\circ\mathrm{C/W}$</span>. Küçük bir PCB bakır alanı yeterlidir; soğutucu gerekmez.</li>
    <li>Sonuç: anahtarlamalı dönüşüm yalnızca verimi değil; hacmi, ağırlığı ve güvenilirliği de belirler.</li>
  </ol>
</div>

<h3>Güç yoğunluğu ve anahtarlama frekansı</h3>
<p>Anahtarlama frekansı yükseldikçe her periyotta depolanması gereken enerji azalır; endüktör ve transformatör kesiti, kondansatör ise kapasite ve ESR açısından küçülür. Kaba bir ölçekleme: manyetik elemanın kesit çarpımı <span class="inline-math">$A_p \propto 1/f_{\text{sw}}$</span>, çıkış kapasitesi <span class="inline-math">$C \propto 1/f_{\text{sw}}$</span>. Ancak anahtarlama kaybı frekansla doğru orantılıdır: <span class="inline-math">$P_{\text{sw}} \approx \tfrac{1}{2} V I (t_r+t_f) f_{\text{sw}}$</span>. Bu iki etki arasındaki denge, SiC ve GaN gibi hızlı anahtarların neden önemli olduğunu açıklar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — Frekansı 100 kHz’den 500 kHz’e çıkarmak</h4>
  <ol>
    <li>Bir anahtarın her geçişte harcadığı enerji <span class="inline-math">$E_{\text{sw}} = \tfrac{1}{2} V I (t_r+t_f)$</span> olsun. <span class="inline-math">$V=48\ \mathrm{V}$</span>, <span class="inline-math">$I=10\ \mathrm{A}$</span>, <span class="inline-math">$t_r+t_f=20\ \mathrm{ns}$</span>: <span class="inline-math">$E_{\text{sw}} = 0{,}5 \times 48 \times 10 \times 20\times10^{-9} = 4{,}8\ \mu\mathrm{J}$</span>.</li>
    <li><span class="inline-math">$f=100\ \mathrm{kHz}$</span>’de <span class="inline-math">$P_{\text{sw}} = E_{\text{sw}} f = 0{,}48\ \mathrm{W}$</span>; <span class="inline-math">$f=500\ \mathrm{kHz}$</span>’de <span class="inline-math">$P_{\text{sw}} = 2{,}4\ \mathrm{W}$</span>.</li>
    <li>120 W çıkışta bu fark verimi <span class="inline-math">$120/(120+0{,}48+...)$</span> ile karşılaştırınca belirginleşir; 500 kHz’de toplam kayıp 3,5 W ise <span class="inline-math">$\eta=120/123{,}5\approx 97{,}2\%$</span>, 100 kHz’de toplam 1,6 W ise <span class="inline-math">$\eta=120/121{,}6\approx 98{,}7\%$</span>.</li>
    <li>Buna karşılık 12 µH endüktör 500 kHz’de yaklaşık 2 µH’ye, 200 µF çıkış kapasitesi de benzer oranda küçülebilir. Tasarım kararı bu ödünleşimdir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Verimi yalnızca gerilim oranıyla (<span class="inline-math">$V_{\text{out}}/V_{\text{in}}$</span>) hesaplamak. Buck dönüştürücüde 12 V’tan 5 V’a düşmek “%42 verim” demek değildir; bu oran yalnızca <em>lineer</em> regülatörün görev oranıdır. Anahtarlamalı devrede verim, kayıpların toplamının çıkış gücüne oranıyla belirlenir.
</div>

<h3>Dönüşüm haritası ve güç ölçeği</h3>
<div class="key-grid">
  <div><strong>DC → DC</strong><span>Buck, boost, buck-boost, izoleli topolojiler; cihaz şarjından veri merkezine, bataryadan elektrikli araca.</span></div>
  <div><strong>DC → AC</strong><span>Gerilim kaynaklı inverter; PV ve batarya şebeke bağlantısı, AC motor sürücüleri, kesintisiz güç kaynakları.</span></div>
  <div><strong>AC → DC</strong><span>Diyot/köprü doğrultucu, PFC, PWM doğrultucu; şebeke beslemeli cihazlar, HVDC, EV şarj istasyonları.</span></div>
  <div><strong>AC → AC</strong><span>Matris dönüştürücü, cycle converter, AC kıyıcı; frekans ve gerilim dönüştürme, endüstriyel ısıtma.</span></div>
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Laboratuvarda ilk ölçüm her zaman “giriş gücü” ve “çıkış gücü”nün aynı anda ölçülmesidir; iki dijital multimetre ile gerilim/akım okumak, faz farkı olan AC tarafta yanlış sonuç verir. AC tarafta gerçek gücü wattmetre ya da güç analizörü ölçer. Ayrıca ≥ 60 V DC gerilimler ve şebeke bağlantılı devreler tehlikelidir: izoleli DC güç kaynağı, akım sınırlama, boşaltma direnci ve tek elle çalışma kuralları olmadan enerjili ölçüm yapılmamalıdır.
</div>

<div class="callout">
  <strong>Bu dersin yolu:</strong> Bölüm 01’de anahtarı ve kayıplarını tanıdıktan sonra 02’de AC’yi DC’ye, 03–04’te DC’den DC’ye dönüştürecek, 05’te PWM ve geri beslemeyle kontrol edeceğiz. 06 manyetik ve termal tasarımı, 07 harmonik ve çok seviyeli inverterleri, 08–09 motor ve şebeke bağlantısını, 10–11 ise tasarım, EMC ve güvenilirliği ele alacak. Her bölümdeki laboratuvarlar, defterdeki denklemleri canlı dalga formlarına çevirecek.
</div>
`;
