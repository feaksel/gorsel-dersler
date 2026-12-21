export default String.raw`
<h3>Zaman cevabı: karakteri üç ölçüyle okumak</h3>
<p>Birinci mertebe sistem <span class="inline-math">$G(s)=K/(\tau s+1)$</span> için basamak yanıtı <span class="inline-math">$y(t)=K(1-e^{-t/\tau})$</span>’dır: aşma yoktur, %63,2’ye <span class="inline-math">$\tau$</span>’da, %95’e <span class="inline-math">$3\tau$</span>’da, %99,3’e <span class="inline-math">$5\tau$</span>’da ulaşır. Bant genişliği <span class="inline-math">$\omega_c = 1/\tau$</span>’dir. İkinci mertebe sistemde</p>
<div class="fcard">
  <span class="flabel">İkinci mertebe basamak cevabı (0 ≤ ζ &lt; 1)</span>
  <div class="fmath">$$T(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2},\qquad y(t)=1-\frac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\sin\!\big(\omega_d t+\phi\big)$$</div>
  <p><span class="inline-math">$\omega_d=\omega_n\sqrt{1-\zeta^2}$</span>, <span class="inline-math">$\phi=\arccos\zeta$</span>. Zarf <span class="inline-math">$e^{-\zeta\omega_n t}$</span> sönümü, <span class="inline-math">$\omega_d$</span> salınım hızını verir.</p>
</div>
<table>
  <thead><tr><th>Ölçü</th><th>İfade</th><th>Sezgi</th></tr></thead>
  <tbody>
    <tr><td>Aşma <span class="inline-math">$M_p$</span></td><td><span class="inline-math">$100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}$</span></td><td>Yalnızca <span class="inline-math">$\zeta$</span>’ya bağlı</td></tr>
    <tr><td>Tepe zamanı <span class="inline-math">$t_p$</span></td><td><span class="inline-math">$\pi/\omega_d$</span></td><td>İlk tepenin anı</td></tr>
    <tr><td>Yerleşme (%2)</td><td><span class="inline-math">$t_s\approx 4/(\zeta\omega_n)$</span></td><td>Zarf <span class="inline-math">$e^{-4}\approx0{,}018$</span></td></tr>
    <tr><td>Yükselme (%10–90)</td><td><span class="inline-math">$t_r\approx 1{,}8/\omega_n$</span> (ζ≈0,5 için)</td><td>Hız ölçüsü</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Ölçüleri hesaplama</h4>
  <ol>
    <li><span class="inline-math">$\zeta=0{,}5$</span>, <span class="inline-math">$\omega_n=4\ \mathrm{rad/s}$</span>.</li>
    <li><span class="inline-math">$\omega_d=4\sqrt{1-0{,}25}=4\sqrt{0{,}75}=3{,}464\ \mathrm{rad/s}$</span>; kutuplar <span class="inline-math">$-2\pm j3{,}464$</span>.</li>
    <li><span class="inline-math">$M_p=100\,e^{-\pi\cdot0{,}5/\sqrt{0{,}75}}\approx \%16{,}3$</span>; <span class="inline-math">$t_p=\pi/3{,}464=0{,}907\ \mathrm{s}$</span>.</li>
    <li><span class="inline-math">$t_s\approx4/(0{,}5\cdot4)=2{,}0\ \mathrm{s}$</span> (%2); %5 bant için <span class="inline-math">$3/(\zeta\omega_n)=1{,}5\ \mathrm{s}$</span>.</li>
    <li>Ters tasarım: <span class="inline-math">$M_p\le\%10$</span> isteniyorsa <span class="inline-math">$\zeta \ge 0{,}59$</span> gerekir (<span class="inline-math">$\zeta=0{,}6$</span> için <span class="inline-math">$M_p\approx\%9{,}5$</span>).</li>
  </ol>
</div>

<h3>Routh–Hurwitz: katsayılardan kararlılık</h3>
<p>Karakteristik polinom <span class="inline-math">$a_n s^n+a_{n-1}s^{n-1}+\dots+a_0$</span> için Routh dizisi şöyle kurulur: ilk iki satır çift ve tek kuvvetlerin katsayılarıdır; sonraki her eleman, önceki iki satırdan <span class="inline-math">$b_i=(a_{n-1}a_{2i}-a_n a_{2i+1})/a_{n-1}$</span> çapraz çarpımıyla elde edilir. <strong>İlk sütundaki işaret değişimi sayısı, sağ yarı düzlemdeki kök sayısına eşittir.</strong></p>

<div class="worked">
  <h4>Çözümlü örnek 2 — Routh ile kritik kazanç</h4>
  <ol>
    <li><span class="inline-math">$1+K G(s)$</span>, <span class="inline-math">$G(s)=\dfrac{1}{(s+1)(s+2)(s+3)}=\dfrac{1}{s^3+6s^2+11s+6}$</span>. Karakteristik: <span class="inline-math">$s^3+6s^2+11s+(6+K)=0$</span>.</li>
    <li>Routh satırları: <span class="inline-math">$s^3:\;1,\;11$</span>; <span class="inline-math">$s^2:\;6,\;6+K$</span>; <span class="inline-math">$s^1:\;\dfrac{6\cdot11-(6+K)}{6}=\dfrac{60-K}{6},\;0$</span>; <span class="inline-math">$s^0:\;6+K$</span>.</li>
    <li>Kararlılık için <span class="inline-math">$60-K>0$</span> ve <span class="inline-math">$6+K>0$</span> → <span class="inline-math">$-6<K<60$</span>. Pozitif kazançta <span class="inline-math">$K_{\mathrm{kritik}}=60$</span>.</li>
    <li>Tam sınırda <span class="inline-math">$s^2$</span> satırından <span class="inline-math">$6s^2+66=0 \Rightarrow s=\pm j\sqrt{11}=\pm j3{,}317$</span>. Yani <span class="inline-math">$K=60$</span>’ta sistem <span class="inline-math">$3{,}32\ \mathrm{rad/s}$</span>’de kalıcı salınıma girer.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Tüm katsayılar pozitifken kararsız!</h4>
  <ol>
    <li><span class="inline-math">$s^4+2s^3+3s^2+4s+5=0$</span>. Tüm katsayılar pozitif; naif “gerekli koşul” sağlanıyor, ama yeterli değil.</li>
    <li>Routh: <span class="inline-math">$s^4:\;1,\;3,\;5$</span>; <span class="inline-math">$s^3:\;2,\;4,\;0$</span>; <span class="inline-math">$s^2:\;(2\cdot3-1\cdot4)/2=1,\;(2\cdot5-0)/2=5$</span>; <span class="inline-math">$s^1:\;(1\cdot4-2\cdot5)/1=-6$</span>; <span class="inline-math">$s^0:\;5$</span>.</li>
    <li>İlk sütun: <span class="inline-math">$1,\,2,\,1,\,-6,\,5$</span>. İşaretler <span class="inline-math">$+,\,+,\,+,\,-,\,+$</span> → iki değişim → <strong>iki kararsız kök</strong> vardır.</li>
    <li>Ders: “Katsayıların hepsi pozitifse kararlıdır” yalnızca 1. ve 2. derece için doğrudur; 3. ve üzeri derecede yeterli değildir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Özel durumlar</h4>
  <ol>
    <li><strong>Sıfır satır:</strong> <span class="inline-math">$s^3+2s^2+4s+8=(s+2)(s^2+4)$</span>. Routh <span class="inline-math">$s^3:\;1,\;4$</span>; <span class="inline-math">$s^2:\;2,\;8$</span>; <span class="inline-math">$s^1:\;(2\cdot4-1\cdot8)/2=0$</span>. Sıfır satırı, simetrik kök çiftine işaret eder: yardımcı polinom <span class="inline-math">$2s^2+8$</span>’in türevi <span class="inline-math">$4s$</span> ile satır değiştirilir; sanal eksende <span class="inline-math">$\pm j2$</span> kutupları vardır (marjinal kararlılık).</li>
    <li><strong>İlk eleman sıfır, diğerleri değil:</strong> satırdaki sıfırın yerine küçük pozitif <span class="inline-math">$\varepsilon$</span> konur ve <span class="inline-math">$\varepsilon\to0^+$</span> limitine bakılır.</li>
    <li><strong>Katsayı sıfır/negatif:</strong> doğrudan kararsızlık veya en az bir sağ yarı düzlem kökü işaretidir; ilk kontrol edilmesi gereken budur.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Routh tablosunda satırları çarparken işaret hatası yapmak veya <span class="inline-math">$s^1$</span> satırını yanlışlıkla <span class="inline-math">$s^0$</span> ile karıştırmak. Ayrıca sanal eksen geçiş frekansını yalnızca katsayıdan değil, yardımcı polinomdan veya <span class="inline-math">$s=j\omega$</span> koyarak hesaplamak gerekir. Bir başka yaygın yanılgı: “yüksek kazanç her zaman daha iyi takip eder” — örnek 2’de <span class="inline-math">$K>60$</span> sistemi kararsız yapar.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Zaman cevabı ölçüleri (aşma, yerleşme) test raporlarında tek bir çalışma noktası için değil, kazanç ve yük aralığı boyunca raporlanmalıdır. Bir motor sürücüsünde yüksüz <span class="inline-math">$\%5$</span> aşma, tam yükte <span class="inline-math">$\%25$</span> olabilir. Ayrıca <span class="inline-math">$t_s\approx4/(\zeta\omega_n)$</span> yaklaşımı sıfır içermeyen ikinci mertebe içindir; sıfırlar ve ek kutuplar bu kestirimi bozar. Ölçüm bandı (%2 mi %5 mi) raporda açıkça yazılmalıdır.
</div>
`;
