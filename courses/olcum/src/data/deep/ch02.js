export default String.raw`
<h3>Osiloskop: zamanı görünür kılmak</h3>
<p>Bir osiloskop, girişe uygulanan gerilimin zamanla değişimini iki boyutlu bir grafik olarak çizer. Dikey eksen gerilim, yatay eksen zamandır. Ekrandaki her nokta, dikey ayar (V/div) ile yatay ayarın (s/div) çarpımıyla gerçek birime çevrilir. Ölçüm yapmadan önce kutuplamayı, bant genişliği sınırını, prob oranını ve trigger ayarını okumak gerekir.</p>

<div class="fcard">
  <span class="flabel">BANT GENİŞLİĞİ – YÜKSELME SÜRESİ</span>
  <div class="fmath">$$t_r \approx \frac{0{,}35}{\text{BW}}, \qquad \text{BW} \approx \frac{0{,}35}{t_r}, \qquad t_{r,\text{ölçülen}} \approx \sqrt{t_{r,\text{sinyal}}^2 + t_{r,\text{osiloskop}}^2}$$</div>
  <p>Bağıntı Gauss yanıtlı sistemler için geçerlidir. Osiloskop kendi yükselme süresini sinyalinkine karesel olarak ekler; bu yüzden ölçülen kenar her zaman gerçek kenardan daha yavaştır. Hata payını %5 civarında tutmak için osiloskop yükselme süresi sinyalinkinin yaklaşık üçte biri seçilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Bant genişliği ve yükselme süresi</h4>
  <ol>
    <li>100 MHz bant genişlikli bir osiloskobun en iyi yükselme süresi: $t_r = 0{,}35 / 100\ \text{MHz} = 3{,}5\ \text{ns}$.</li>
    <li>Yükselme süresi 1 ns olan bir kenarı ölçmek için sinyalin bant genişliği $0{,}35/1\ \text{ns} = 350\ \text{MHz}$’tir.</li>
    <li>Osiloskop yükselme süresi sinyalin üçte biri (0,333 ns) olsun istenirse $\text{BW} = 0{,}35/0{,}333\ \text{ns} \approx 1{,}05\ \text{GHz}$ gerekir.</li>
    <li>Toplam ölçülen yükselme süresi: $\sqrt{1^2 + 0{,}333^2} = 1{,}054\ \text{ns}$, yani %5,4 hata.</li>
  </ol>
</div>

<h3>Örnekleme, Nyquist ve alias</h3>
<p>Dijital osiloskop giriş sinyalini belirli aralıklarla örnekler. Nyquist teoremine göre sinyaldeki en yüksek frekans $f_{\max}$ için örnekleme hızı $f_s > 2f_{\max}$ olmalıdır. Bu koşul sağlanmazsa yüksek frekanslı bileşenler düşük frekanslı sahte bileşenler olarak görünür; buna alias denir. Pratikte güvenli örnekleme için $f_s \ge 5f_{\max}$ ile $10f_{\max}$ arası hedeflenir.</p>

<div class="fcard">
  <span class="flabel">ALIAS VE HAFIZA</span>
  <div class="fmath">$$f_{\text{alias}} = \left| f - N f_s \right|, \qquad N = \operatorname{round}\!\left(\frac{f}{f_s}\right), \qquad \text{Kayıt} = f_s \times T_{\text{yakalama}}$$</div>
  <p>Örnek: $f = 10\ \text{MHz}$, $f_s = 12\ \text{MS/s}$ için $N = 1$ ve $f_{\text{alias}} = |10-12| = 2\ \text{MHz}$. 1 GSa/s hızla 1 ms yakalamak $10^9 \times 10^{-3} = 10^6$ nokta = 1 Mpts hafıza ister.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Örnekleme ve hafıza</h4>
  <ol>
    <li>10 MHz sinüsü 12 MS/s ile örnekleniyor; Nyquist sınırı 6 MHz olduğundan sinyal katlanır ve 2 MHz’de görünür.</li>
    <li>Örnek/çevrim oranı $12/10 = 1{,}2$’dir; bu, dalga şeklini görmek için yetersizdir.</li>
    <li>Aynı sinyal 100 MS/s ile örneklenirse örnek/çevrim 10 olur ve Nyquist koşulu rahatça sağlanır.</li>
    <li>1 GSa/s ile 10 ms kayıt alınırsa hafıza $10^9 \times 0{,}01 = 10^7$ nokta = 10 Mpts olur; her nokta arası 1 ns’dir.</li>
  </ol>
</div>

<h3>Dikey çözünürlük ve ENOB</h3>
<p>8 bitlik bir ADC 256 seviye verir. Ekran 8 dikey bölme ve bölme başına 2 V/div olduğunda tam ölçek 16 V’tur; bir LSB $16/256 = 62{,}5\ \text{mV}$ olur. Gerçek osiloskopta gürültü, bozulma ve saat jitter’ı nedeniyle etkin çözünürlük daha düşüktür. Sinyal–gürültü ve bozulma oranı SINAD (dB) cinsinden ölçülürse etkin bit sayısı bulunur.</p>

<div class="fcard">
  <span class="flabel">ÇÖZÜNÜRLÜK</span>
  <div class="fmath">$$\text{LSB} = \frac{V_{\text{tam ölçek}}}{2^{N}}, \qquad \text{ENOB} = \frac{\text{SINAD} - 1{,}76}{6{,}02}, \qquad \text{SQNR}_{\text{ideal}} = 6{,}02N + 1{,}76\ \text{dB}$$</div>
  <p>İdeal 8 bit için SQNR = $6{,}02 \times 8 + 1{,}76 = 49{,}92\ \text{dB}$. SINAD 44 dB olan bir cihazda ENOB = $(44-1{,}76)/6{,}02 = 7{,}02\ \text{bit}$ olur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Dikey ayar ve otomatik ölçüm</h4>
  <ol>
    <li>4,00 Vpp sinüs 2 V/div ayarında 2 dikey bölme kaplar.</li>
    <li>Etkin değer: $V_{\text{rms}} = V_{\text{pp}}/(2\sqrt{2}) = 4{,}00/2{,}828 = 1{,}414\ \text{V}$.</li>
    <li>8 bit, 16 V tam ölçekte LSB 62,5 mV; 4 Vpp sinyal için kaba niceleme payı $62{,}5\ \text{mV} / 4000\ \text{mV} \approx \%1{,}56$ (tepe-tepe).</li>
    <li>Daha hassas ölçüm için dikey ayarı büyütmek (örneğin 1 V/div) LSB’yi 31,25 mV’ye indirir ama ekran taşmasına dikkat etmek gerekir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> “Örnekleme hızı 1 GSa/s ise 1 GHz sinyali ölçer” varsayımı. 1 GSa/s, 1 GHz sinüsü çevrim başına yalnızca bir örnekle görür; alias üretir ve osiloskopun analog bant genişliği ayrıca yetersiz kalır. Örnekleme hızı, analog bant genişliği ve yükselme süresi birbirinden bağımsız üç sınırdır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir güç kaynağının çıkış dalgalarındaki 100 MHz zil sesi aranırken osiloskobun 20 MHz bant sınırı açık kalmıştı; ekran temiz görünüyordu. Sınır kaldırıldığında 80 mVpp salınım ortaya çıktı. Bant genişliği sınırı, gürültüyü gizleyen bir alçak geçiren süzgeç gibi davranır; ölçüm öncesi “gerçekten görmem gereken en yüksek frekans ne?” sorusu sorulmalıdır.
</div>

<div class="key-grid">
  <div><strong>tr ≈ 0,35/BW</strong><span>100 MHz → 3,5 ns; 1 ns kenar → 350 MHz sinyal bandı.</span></div>
  <div><strong>Nyquist</strong><span>fs &gt; 2fmax; pratikte 5–10× hedefle.</span></div>
  <div><strong>Hafıza</strong><span>Kayıt uzunluğu = örnekleme hızı × yakalama süresi.</span></div>
  <div><strong>ENOB</strong><span>(SINAD − 1,76)/6,02; ideal 8 bit 49,92 dB SQNR.</span></div>
</div>
`;
