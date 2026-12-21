export default String.raw`
<h3>Sinüzoidal kararlı durum ve frekans yanıtı</h3>
<p>Kararlı bir LTI sisteme <span class="inline-math">$u(t)=\sin(\omega t)$</span> uygulandığında geçici rejim söndükten sonra çıkış <span class="inline-math">$y(t)=|G(j\omega)|\sin(\omega t+\angle G(j\omega))$</span> olur. Yani sistem frekansı değiştirmez; genliği <span class="inline-math">$|G(j\omega)|$</span> kadar ölçekler ve fazı <span class="inline-math">$\angle G(j\omega)$</span> kadar kaydırır.</p>
<div class="fcard">
  <span class="flabel">Frekans yanıtı ve desibel</span>
  <div class="fmath">$$|G(j\omega)|_{\mathrm{dB}}=20\log_{10}|G(j\omega)|,\qquad \phi(\omega)=\angle G(j\omega)$$</div>
  <p>Bir integratör <span class="inline-math">$1/s$</span> için <span class="inline-math">$|G|=1/\omega$</span>: her on kat frekansta <span class="inline-math">$-20\ \mathrm{dB}$</span>, faz sabit <span class="inline-math">$-90^\circ$</span>. Basit kutup <span class="inline-math">$1/(1+sT)$</span> için köşe frekansı <span class="inline-math">$\omega_c=1/T$</span>’dir; orada kazanç <span class="inline-math">$-3\ \mathrm{dB}$</span>, faz <span class="inline-math">$-45^\circ$</span> olur, yüksek frekansta eğim <span class="inline-math">$-20\ \mathrm{dB/dekad}$</span>’a ve faz <span class="inline-math">$-90^\circ$</span>’ye gider.</p>
</div>
<table>
  <thead><tr><th>Eleman</th><th>Kazanç eğrisi</th><th>Faz</th></tr></thead>
  <tbody>
    <tr><td>Kazanç <span class="inline-math">$K$</span></td><td><span class="inline-math">$20\log K$</span> dB yukarı kaydırır</td><td><span class="inline-math">$0^\circ$</span></td></tr>
    <tr><td>İntegratör <span class="inline-math">$1/s$</span></td><td><span class="inline-math">$-20$</span> dB/dekad</td><td><span class="inline-math">$-90^\circ$</span></td></tr>
    <tr><td>Kutup <span class="inline-math">$(1+sT)^{-1}$</span></td><td>Köşeye kadar düz; sonra <span class="inline-math">$-20$</span> dB/dekad</td><td><span class="inline-math">$0^\circ\to-90^\circ$</span>, köşede <span class="inline-math">$-45^\circ$</span></td></tr>
    <tr><td>Sıfır <span class="inline-math">$(1+sT)$</span></td><td>Köşeden sonra <span class="inline-math">$+20$</span> dB/dekad</td><td><span class="inline-math">$0^\circ\to+90^\circ$</span></td></tr>
    <tr><td>Ölü zaman <span class="inline-math">$e^{-sL}$</span></td><td>Değiştirmez</td><td><span class="inline-math">$-\omega L$</span> rad (frekansla doğrusal)</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Marjları okumak</h4>
  <ol>
    <li><span class="inline-math">$G(s)=\dfrac{35}{(s+1)(s+2)(s+5)}$</span>. Kazanç kesim frekansında <span class="inline-math">$|G(j\omega_{gc})|=1$</span> → <span class="inline-math">$\omega_{gc}\approx2{,}05\ \mathrm{rad/s}$</span>.</li>
    <li>Bu frekansta faz: <span class="inline-math">$\angle G=-[\arctan(2{,}05)+\arctan(1{,}025)+\arctan(0{,}41)]$</span> <span class="inline-math">$=-(64{,}0^\circ+45{,}7^\circ+22{,}3^\circ)=-132{,}0^\circ$</span>. Faz marjı <span class="inline-math">$\mathrm{PM}=180^\circ-132{,}0^\circ\approx48{,}0^\circ$</span>.</li>
    <li>Faz kesim frekansı <span class="inline-math">$\omega_{pc}\approx4{,}12\ \mathrm{rad/s}$</span> (üç kutbun fazı toplam <span class="inline-math">$-180^\circ$</span>). Buradaki kazanç <span class="inline-math">$|G(j4{,}12)|=\dfrac{35}{\sqrt{17{,}97}\sqrt{20{,}97}\sqrt{41{,}97}}$</span> <span class="inline-math">$=35/125{,}8=0{,}278$</span>, yani <span class="inline-math">$-11{,}1\ \mathrm{dB}$</span>. Kazanç marjı <span class="inline-math">$\mathrm{GM}=11{,}1\ \mathrm{dB}$</span>.</li>
    <li>Yorum: <span class="inline-math">$\mathrm{PM}=48^\circ$</span> makul bir pay; <span class="inline-math">$\zeta\approx\mathrm{PM}/100=0{,}48$</span> ve aşma yaklaşık <span class="inline-math">$e^{-\pi\cdot0{,}48/\sqrt{1-0{,}48^2}}\approx\%18$</span>. Kazanç <span class="inline-math">$126$</span>’ya çıkarılırsa PM sıfırlanır (kök yer eğrisindeki <span class="inline-math">$K_{\mathrm{kritik}}$</span> ile aynı).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Gecikmenin faz marjını yemesi</h4>
  <ol>
    <li>Yukarıdaki sisteme <span class="inline-math">$L=0{,}1\ \mathrm{s}$</span> ölü zaman eklenirse <span class="inline-math">$\omega_{gc}=2{,}05$</span>’te ek faz kaybı <span class="inline-math">$\omega_{gc}L=0{,}205\ \mathrm{rad}=11{,}7^\circ$</span> olur.</li>
    <li>Yeni faz marjı <span class="inline-math">$48{,}0-11{,}7\approx36{,}3^\circ$</span>; aşma tahmini <span class="inline-math">$\%30$</span> civarına çıkar.</li>
    <li>Gecikme marjı (kazanç sabitken kararsızlığa kadar eklenebilecek gecikme): <span class="inline-math">$T_d=\mathrm{PM}_{\mathrm{rad}}/\omega_{gc}$</span> <span class="inline-math">$=0{,}838/2{,}05\approx0{,}41\ \mathrm{s}$</span>. Yani 0,41 saniyelik ek gecikme sistemi kararsız yapar.</li>
    <li>Faz marjı 60°’ye çıkarılmak istenirse kazanç düşürülmeli (K=35 → yaklaşık 22) ya da ileri faz (lead) denetleyici eklenmelidir; bu da hızı düşürür — ödünleşim kaçınılmazdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Nyquist ile kararlılık sınırı</h4>
  <ol>
    <li><span class="inline-math">$G(s)=\dfrac{K}{(s+1)^3}$</span>. <span class="inline-math">$|G(j\omega)|=K/(1+\omega^2)^{3/2}$</span>, <span class="inline-math">$\angle G=-3\arctan\omega$</span>.</li>
    <li>Faz <span class="inline-math">$-180^\circ$</span> olduğunda <span class="inline-math">$3\arctan\omega=180^\circ\Rightarrow\omega=\tan60^\circ=\sqrt3$</span> <span class="inline-math">$=1{,}732\ \mathrm{rad/s}$</span>.</li>
    <li>Bu frekansta <span class="inline-math">$|G|=K/(1+3)^{3/2}=K/8$</span>. Eğri <span class="inline-math">$-1$</span> noktasından geçtiğinde <span class="inline-math">$K/8=1\Rightarrow K_{\mathrm{kritik}}=8$</span>; <span class="inline-math">$K<8$</span> kararlı, <span class="inline-math">$K>8$</span> kararsızdır.</li>
    <li><span class="inline-math">$K=4$</span> için <span class="inline-math">$\mathrm{GM}=-20\log_{10}(4/8)=6{,}0\ \mathrm{dB}$</span>; kazanç kesim frekansı <span class="inline-math">$(1+\omega^2)^{3/2}=4$</span> <span class="inline-math">$\Rightarrow\omega_{gc}\approx1{,}10\ \mathrm{rad/s}$</span>, <span class="inline-math">$\mathrm{PM}=180^\circ-3\arctan(1{,}10)$</span> <span class="inline-math">$=180^\circ-142{,}5^\circ=37{,}5^\circ$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — PM’den sönüme</h4>
  <ol>
    <li><span class="inline-math">$\mathrm{PM}=45^\circ$</span> → <span class="inline-math">$\zeta\approx0{,}45$</span> → <span class="inline-math">$M_p=100\,e^{-\pi\cdot0{,}45/\sqrt{1-0{,}2025}}$</span> <span class="inline-math">$\approx\%20{,}5$</span>.</li>
    <li><span class="inline-math">$\mathrm{PM}=60^\circ$</span> → <span class="inline-math">$\zeta\approx0{,}60$</span> → <span class="inline-math">$M_p\approx\%9{,}5$</span>.</li>
    <li>Kapalı çevrim bant genişliği (ikinci mertebe için) <span class="inline-math">$\omega_{BW}/\omega_n=\sqrt{1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}}$</span>. <span class="inline-math">$\zeta=0{,}45$</span>: <span class="inline-math">$\omega_{BW}/\omega_n\approx1{,}33$</span>; <span class="inline-math">$\zeta=0{,}60$</span>: <span class="inline-math">$\approx1{,}15$</span>. Daha yüksek faz marjı daha yavaş (daha dar bant) cevap demektir.</li>
    <li>Sezgisel kural <span class="inline-math">$\zeta\approx\mathrm{PM}/100$</span> yalnızca <span class="inline-math">$\mathrm{PM}\lesssim65^\circ$</span> için iyidir; çok yüksek PM’de gerçek <span class="inline-math">$\zeta$</span> ve aşma doygunluğa ulaşır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Kazanç marjını desibel cinsinden değil oran olarak karıştırmak (<span class="inline-math">$\mathrm{GM}=11\ \mathrm{dB}$</span> demek kazancın <span class="inline-math">$10^{11/20}\approx3{,}55$</span> kat artabileceği anlamına gelir), faz marjının işaretini ters almak veya fazı <span class="inline-math">$+180^\circ$</span>’ye sarmalamadan okumak. Bir diğer yaygın hata “PM ne kadar büyükse o kadar iyi” demektir: <span class="inline-math">$\mathrm{PM}=80^\circ$</span> çok sağlam görünür ama sistem aşırı yavaşlamıştır; hedef 45°–60° dengesidir. Nyquist’te ise sarım yönünü (saat yönü pozitif) karıştırmak ya da açık çevrim sağ yarı düzlem kutup sayısı <span class="inline-math">$P$</span>’yi hesaba katmamak ölümcül hatadır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Frekans yanıtı ölçümü (sweep sinüs, darbe testi veya röle testi) sahada kapalı çevrim gerektirmeyen güçlü bir tanılama aracıdır. Motor sürücülerinde akım döngüsü, güç kaynaklarında gerilim döngüsü, uçuş kontrolünde açısal hız döngüsü hep Bode marjlarıyla değerlendirilir. Ölçüm yaparken test sinyalinin genliği aktüatörü doyurmamalı, sistem doğrusal bölgede kalmalıdır; aksi hâlde ölçülen “frekans yanıtı” doğrusal olmayan etkilerle bozulur.
</div>
`;
