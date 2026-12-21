export default String.raw`
<h3>BER eğrisi okumak: şelale ve taban</h3>
<p>Bir kodun performansı <span class="inline-math">$\mathrm{BER}$</span> (ya da BLER) eğrisinin <span class="inline-math">$E_b/N_0$</span>’ya karşı çizilmesiyle görülür: yatay eksen dB, dikey eksen logaritmik. İki bölge ayırt edilir: <strong>şelale bölgesi</strong> (waterfall), <span class="inline-math">$E_b/N_0$</span> birkaç ondalık dB artınca BER’in birkaç dekad düştüğü dik bölge; ve <strong>hata tabanı</strong> (error floor), düşük BER’de eğrinin düzleştiği bölge. Hata tabanı, düşük ağırlıklı kod kelimeleri (turbo) ya da tuzak kümeleri (LDPC) yüzünden ortaya çıkar; şelale bölgesi ise kodun asıl “çalıştığı” yerdir.</p>
<div class="fcard">
  <span class="flabel">TEMEL BER FORMÜLLERİ (AWGN, BPSK)</span>
  <div class="fmath">$$Q(x)=\frac{1}{\sqrt{2\pi}}\int_x^\infty e^{-t^2/2}\,dt=\tfrac12\operatorname{erfc}\!\left(\frac{x}{\sqrt{2}}\right),\qquad P_b^{\text{kodlanmamış}}=Q\!\left(\sqrt{2\,\frac{E_b}{N_0}}\right)$$
  $$P_b \le \frac{1}{k}\sum_{w} A_w\,Q\!\left(\sqrt{2\,w\,R\,\frac{E_b}{N_0}}\right)\quad\text{(birleşim sınırı)}$$</div>
  <p>Kodlu bir sistemde <span class="inline-math">$E_b$</span> <em>bilgi biti</em> başına enerjidir; <span class="inline-math">$R=k/n$</span> olduğundan kanal sembolü başına enerji <span class="inline-math">$E_s=R\,E_b$</span>’dir. <span class="inline-math">$A_w$</span>, kodda <span class="inline-math">$w$</span> ağırlıklı sıfırdışı kaç kod kelimesi olduğunu veren ağırlık sayacıdır.</p>
</div>
<p><strong>Kod kazancı</strong>, kodlu ve kodlanmamış eğrilerin aynı BER’e (ör. <span class="inline-math">$10^{-5}$</span>) ulaştığı <span class="inline-math">$E_b/N_0$</span> farkıdır. Kodlanmamış BPSK için <span class="inline-math">$10^{-5}$</span> yaklaşık <span class="inline-math">$9{,}59\ \mathrm{dB}$</span>’dir. Aynı bilgi hızı, aynı <span class="inline-math">$E_b/N_0$</span> tanımı ve aynı hata oranı olmadan yapılan kıyas adil değildir.</p>

<h3>Çözümlü Örnek 1 — Kodlanmamış BPSK’da 10⁻⁵ noktası</h3>
<div class="worked">
  <h4><span class="inline-math">$P_b=Q(\sqrt{2E_b/N_0})=10^{-5}$</span> için <span class="inline-math">$E_b/N_0$</span></h4>
  <ol>
    <li>Standart normal kuyruğunda <span class="inline-math">$Q(4{,}265)\approx1{,}0\times10^{-5}$</span>.</li>
    <li><span class="inline-math">$\sqrt{2E_b/N_0}=4{,}265 \Rightarrow 2E_b/N_0=18{,}19 \Rightarrow E_b/N_0=9{,}095$</span> (doğrusal).</li>
    <li>dB: <span class="inline-math">$10\log_{10}(9{,}095)=9{,}59\ \mathrm{dB}$</span>.</li>
    <li>Kontrol: <span class="inline-math">$1\ \mathrm{dB}$</span> daha az (<span class="inline-math">$8{,}59\ \mathrm{dB}\to 7{,}23$</span>) için <span class="inline-math">$Q(\sqrt{14{,}46})=Q(3{,}80)\approx7{,}2\times10^{-5}$</span>, yani 7 kat daha kötü.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — Hamming(7,4) birleşim sınırı</h3>
<div class="worked">
  <h4>6 dB’de <span class="inline-math">$R=4/7$</span>, <span class="inline-math">$A_3=7,\ A_4=7,\ A_7=1$</span></h4>
  <ol>
    <li><span class="inline-math">$E_b/N_0=10^{0{,}6}=3{,}98$</span>; <span class="inline-math">$R\,E_b/N_0=(4/7)(3{,}98)=2{,}27$</span>.</li>
    <li><span class="inline-math">$w=3$</span>: argüman <span class="inline-math">$\sqrt{2\cdot3\cdot2{,}27}=\sqrt{13{,}63}=3{,}69$</span>, <span class="inline-math">$Q(3{,}69)\approx1{,}1\times10^{-4}$</span>; katkı <span class="inline-math">$7\cdot1{,}1\times10^{-4}=7{,}7\times10^{-4}$</span>.</li>
    <li><span class="inline-math">$w=4$</span>: <span class="inline-math">$\sqrt{18{,}18}=4{,}26$</span>, <span class="inline-math">$Q\approx1{,}0\times10^{-5}$</span>; katkı <span class="inline-math">$7\times10^{-5}$</span>. <span class="inline-math">$w=7$</span>: <span class="inline-math">$\sqrt{31{,}8}=5{,}64$</span>, <span class="inline-math">$Q\approx8\times10^{-9}$</span>; ihmal edilebilir.</li>
    <li>Toplam <span class="inline-math">$\approx8{,}4\times10^{-4}$</span>; <span class="inline-math">$1/k=1/4$</span> → <span class="inline-math">$P_b\lesssim2{,}1\times10^{-4}$</span>.</li>
    <li>Yorum: Bölüm 01’deki BSC sınırı yerine AWGN’de gerçek işaret uzaklıkları devreye girer; <span class="inline-math">$d_{\min}=3$</span> koddaki en kalabalık ağırlık sınıfı (7 kelime) performansı belirler — birleşim sınırının “baskın terim” mantığı budur.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Monte Carlo: kaç hata saymalı?</h3>
<div class="worked">
  <h4>%10 bağıl doğrulukla BER tahmini</h4>
  <ol>
    <li>Sayılan hata <span class="inline-math">$N_e$</span> bağımsız Bernoulli ise bağıl standart sapma <span class="inline-math">$\approx1/\sqrt{N_e}$</span>’dir.</li>
    <li>Hedef bağıl hata %10 → <span class="inline-math">$1/\sqrt{N_e}=0{,}1 \Rightarrow N_e=100$</span> hata.</li>
    <li><span class="inline-math">$\mathrm{BER}=10^{-4}$</span> için <span class="inline-math">$N_{\text{bit}}\approx100/10^{-4}=10^6$</span> bilgi biti; <span class="inline-math">$10^{-6}$</span> için <span class="inline-math">$10^8$</span> bit gerekir.</li>
    <li>Hamming(7,4) benzetiminde 1 milyon bilgi biti = 7 milyon kanal biti; dB başına birkaç eğri noktası için toplam ~50 milyon bit işlenir. Düşük BER’de (<span class="inline-math">$10^{-6}$</span> altı) Monte Carlo pahalıdır; birleşim sınırı, önem örneklemesi (importance sampling) veya EXIT/density evolution analizi kullanılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Kodlu sistemin <span class="inline-math">$E_b/N_0$</span>’sını kanal sembolü enerjisiyle karıştırmak: <span class="inline-math">$R\ne1$</span> iken <span class="inline-math">$E_b=E_s/R$</span>’dir; grafikte yanlış tanım kullanmak kazancı <span class="inline-math">$10\log_{10}R$</span> kadar (ör. <span class="inline-math">$R=1/2$</span> için 3 dB) bozar. İkincisi, düşük <span class="inline-math">$N_e$</span> (<10–20 hata) ile ölçüp eğri çizmek: güven aralığı kuyrukta çok geniştir. Üçüncüsü, <span class="inline-math">$\mathrm{BER}$</span> ile <span class="inline-math">$\mathrm{BLER}$</span>’i karıştırmak: 5G gibi paket sistemleri BLER hedefler; bir blokta birden çok bit hatası olabileceğinden ikisi farklı sayılardır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Ticari sistemlerde hedef neredeyse daima <em>blok</em> hata oranıdır: 5G NR veri kanallarında ilk iletimde hedef BLER ≈%10, HARQ sonrası kalan hata <span class="inline-math">$10^{-5}$</span> altına iner. LTE’de turbo kod 65536 bitlik serpiştiriciyle <span class="inline-math">$10^{-5}$</span> BER’e ~0,7 dB’de ulaşıyordu (Berrou’nun özgün gösterimi); 5G’de LDPC ve Polar, dedektör gecikmesini düşürmek için kısa bloklarda da etkilidir. Bir karşılaştırma yaparken kod oranı, blok uzunluğu, yineleme sayısı ve modülasyonu sabitleyin — yoksa “kazanç” elmayla armut toplamak olur.
</div>

<p><strong>Kaynaklar:</strong> J. G. Proakis &amp; M. Salehi, <em>Digital Communications</em>, 5. baskı, Bölüm 5–8; S. Lin &amp; D. J. Costello, <em>Error Control Coding</em>; M. C. Jeruchim, P. Balaban, K. S. Shanmugan, <em>Simulation of Communication Systems</em> (Monte Carlo güven aralıkları); 3GPP TS 38.212/38.214; C. Berrou vd., ICC 1993.</p>
`;