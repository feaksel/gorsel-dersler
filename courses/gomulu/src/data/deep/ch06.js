export default String.raw`
<h3>ADC: sürekli dünyayı basamaklara indirmek</h3>
<p>Gerilim, sıcaklık, ışık ve basınç süreklidir; mikrodenetleyici ise sonlu sayıda bitle hesap yapar. STM32F446'daki 12 bitlik ardışık yaklaşımlı (SAR) ADC, 0 ile <span class="inline-math">$V_{REF+}$</span> arasındaki girişi 0–4095 arası bir koda çevirir. Ölçeğin en küçük basamağı LSB, referans 3,3 V alındığında:</p>

<div class="fcard">
  <span class="flabel">ADC KODU VE LSB</span>
  <div class="fmath">$$LSB = \frac{V_{REF+}}{2^{N}} = \frac{3{,}3}{4096} = 805{,}7\,\mu V, \qquad kod \approx \frac{V_{in}}{V_{REF+}} \times (2^{N} - 1)$$</div>
  <p>Dikkat: bölme <span class="inline-math">$2^N = 4096$</span> basamak sayısıyla, çarpım ise en büyük kod <span class="inline-math">$4095$</span> ile yapılır. Tam ölçek <span class="inline-math">$V_{in} = V_{REF+}$</span> için kod 4095 olur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 1,65 V girişte kod ve geri çevirme</h4>
  <ol>
    <li>Kod: <span class="inline-math">$1{,}65 / 3{,}3 \times 4095 = 0{,}5 \times 4095 = 2047{,}5 \approx 2048$</span>.</li>
    <li>2048 kodu geri çevrilirse <span class="inline-math">$2048 \times 3{,}3 / 4096 = 1{,}65\,V$</span> veya <span class="inline-math">$2048 \times 3{,}3 / 4095 = 1{,}6504\,V$</span>.</li>
    <li>Aradaki 0,4 mV fark yarım LSB'den küçüktür; hangi yaklaşımın kullanıldığı belgelenmelidir.</li>
    <li>3,3 V üzerindeki girişler kodu doyurur (4095'te kalır) ve doygunluk algılanmazsa sessiz ölçüm hatası oluşur; girişler direnç bölücü veya op-amp ile sınırlanmalıdır.</li>
  </ol>
</div>

<h3>Örnekleme süresi ve kaynak empedansı</h3>
<p>SAR ADC'nin girişinde küçük bir örnekleme kondansatörü vardır. Dönüşüm başlamadan önce bu kondansatör giriş kaynağından şarj edilir; buna <em>örnekleme süresi</em> denir. Kaynak direnci yüksekse kondansatör yeterince dolmadan örnekleme biter ve ölçüm olduğundan düşük çıkar. Bu yüzden <code>ADC_SMPR1/2</code> kayıtlarındaki 3 bitlik alanla kanal başına 3, 15, 28, 56, 84, 112, 144 veya 480 ADC çevrimi seçilebilir.</p>

<div class="fcard">
  <span class="flabel">DÖNÜŞÜM SÜRESİ VE ÖRNEKLEME HIZI</span>
  <div class="fmath">$$t_{conv} = \frac{N_{sample} + 12}{f_{ADC}}, \qquad f_{s,max} = \frac{f_{ADC}}{N_{sample} + 12}$$</div>
  <p>STM32F446'da ADC saati en fazla 36 MHz'dir; PCLK2 = 90 MHz'den /4 bölmeyle 22,5 MHz elde edilir. 15 çevrim örnekleme + 12 çevrim dönüşüm = 27 çevrim → <span class="inline-math">$t_{conv} = 27/22{,}5\,MHz = 1{,}2\,\mu s$</span>, tek kanalda yaklaşık 833 ksample/s.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: 10 kHz örnekleme için süre bütçesi</h4>
  <ol>
    <li>Hedef örnekleme <span class="inline-math">$f_s = 10\,kHz$</span> olsun; örnekler arası süre <span class="inline-math">$100\,\mu s$</span>.</li>
    <li>Üç kanal tarama kipinde okunuyorsa kare başına 3 dönüşüm gerekir: <span class="inline-math">$3 \times 1{,}2\,\mu s = 3{,}6\,\mu s$</span>; 100 µs bütçesinin yalnızca %3,6'sı.</li>
    <li>Örnekleme süresini 480 çevrime çıkarmak (yüksek empedanslı sensör için) dönüşümü <span class="inline-math">$(480+12)/22{,}5\,MHz = 21{,}9\,\mu s$</span> yapar; üç kanal 65,6 µs eder ve bütçenin %66'sını kullanır.</li>
    <li>Bu durumda ya ADC saatini artırmak (maksimum 36 MHz) ya da daha düşük örnekleme hızı seçmek gerekir. DMA dairesel tampona yazarken CPU yalnızca tamponu işler.</li>
  </ol>
</div>

<h3>Tarama, tetikleme ve DMA</h3>
<p>Çok kanallı okumada <code>SQR1</code> üst bitleri (<code>L</code>) kaç dönüşüm yapılacağını, <code>SQR3</code>/<code>SQR2</code>/<code>SQR1</code> ise hangi kanalın hangi sırada dönüştürüleceğini belirler. <code>CR2.EXTEN</code> ve <code>EXTSEL</code> ile dönüşümü zamanlayıcı tetiklemesine (ör. TIM2 TRGO) bağlamak, örnekleme anlarını jitter'sız hâle getirir. <code>CR2.DMA</code> ve <code>CR2.DDS</code> açıldığında her dönüşüm sonucu <code>DR</code> üzerinden DMA'ya aktarılır; DMA akışı dairesel kipte çalışarak <code>uint16_t buf[256]</code> gibi bir tamponu sürekli doldurur. <code>EOC</code> ve <code>OVR</code> bayrakları izlenmeli; tampon yarısı/dolu kesmeleriyle çift tampon (ping-pong) işleme yapılabilir.</p>

<h3>DAC, sinüs üretimi ve süzgeç</h3>
<p>12 bitlik DAC çıkışı <span class="inline-math">$V_{out} = D/4095 \times V_{REF+}$</span> ile verilir. <code>DAC_DHR12R1</code> yazmacına yazılan değer tampon üzerinden <code>DOR</code>'a geçer. Tek başına DAC çıkışı basamaklıdır; yumuşak bir dalga için zamanlayıcı + DMA ile tablo akıtılır ve çıkışa tampon (buffer) amplifikatör ile RC alçak geçiren süzgeç eklenir.</p>

<div class="fcard">
  <span class="flabel">RC SÜZGEÇ VE SİNÜS TABLOSU</span>
  <div class="fmath">$$f_c = \frac{1}{2\pi R C}, \qquad N_{tablo} = \frac{f_{sample}}{f_{cikis}}, \qquad D[n] = \mathrm{round}\!\left(2047{,}5 + 2047{,}5\sin\!\frac{2\pi n}{N}\right)$$</div>
  <p>R = 1 kΩ, C = 100 nF için <span class="inline-math">$f_c = 1/(2\pi \cdot 1000 \cdot 100\cdot10^{-9}) = 1591{,}5\,Hz$</span>. 440 Hz ses tonu için 44,1 kHz örnekleme kullanılırsa tabloda <span class="inline-math">$44100/440 \approx 100$</span> nokta yeterlidir; kesim frekansı 440 Hz'in üzerinde olduğu için temel bileşen geçer, yüksek basamak harmonikleri zayıflar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: RC süzgeç ve DAC adımı</h4>
  <ol>
    <li>1 kΩ ve 100 nF ile kesim frekansı <span class="inline-math">$1{,}59\,kHz$</span>.</li>
    <li>1 kHz sinüs üretirsek 1 kHz &lt; 1,59 kHz olduğundan geçer; 10 kHz'lik bir girişim ise yaklaşık <span class="inline-math">$20\log_{10}(1{,}59/10) \approx -16\,dB$</span> zayıflar.</li>
    <li>DAC'nin 1 LSB'lik adımı <span class="inline-math">$3{,}3/4096 = 805{,}7\,\mu V$</span>'tur; 12 bit çözünürlük ses için fazlasıyla yeterlidir.</li>
    <li>Tablo 100 noktaysa 44,1 kHz örneklemede çıkış frekansı <span class="inline-math">$44100/100 = 441\,Hz$</span> olur; tam 440 Hz için 100,23 nokta gerekir, bu yüzden faz akümülatörü (DDS) kullanmak daha esnektir.</li>
  </ol>
</div>

<h3>Gerçek sensör zinciri ve yazılım süzgeci</h3>
<p>İyi bir ölçüm zinciri şu sırayı izler: sensör → tampon/gerilim bölücü → anti-alias RC süzgeci → ADC → yazılım süzgeci → kalibrasyon. Hareketli ortalama <span class="inline-math">$y[n] = \frac{1}{N}\sum_{k=0}^{N-1} x[n-k]$</span> beyaz gürültüyü <span class="inline-math">$\sqrt{N}$</span> oranında azaltır. Tek kutuplu IIR süzgeç <span class="inline-math">$y[n] = \alpha x[n] + (1-\alpha) y[n-1]$</span> daha az bellek kullanır; <span class="inline-math">$\alpha$</span> küçüldükçe süzgeç yavaşlar. Aşırı örnekleme (her 4× örnekleme ~1 bit ek çözünürlük) ve ardından seyreltme, basit ama etkili bir çözünürlük artırma yöntemidir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> ADC girişini 3,3 V üzerine çıkarmak (giriş diyotları iletime girer, ölçüm bozulur ve yonga zarar görebilir); kaynağı doğrudan yüksek empedanslı bir sensöre bağlayıp kısa örnekleme süresi kullanmak; <code>VREF+</code> beslemesini yeterince filtrelememek ve ilk okumayı kalibrasyon beklemeden almak. Ayrıca çok kanallı okumada DMA tamponunu <code>volatile</code> yapmamak derleyicinin eski değerleri kullanmasına neden olur.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir sıcaklık sensörünün okuması oda sıcaklığında doğruyken sahada 2–3 °C sapıyorsa ilk şüpheli ADC değil referanstır: 3,3 V regülatörün gerçek gerilimini ölçün ve ölçüm formülünü gerçek <code>VREF+</code> ile yeniden hesaplayın. Ayrıca sensör kablosunun uzunluğu parazit toplar; çift burgu ve RC süzgeci çoğu zaman yazılım düzeltmesinden daha ucuz ve kalıcıdır.
</div>
`;
