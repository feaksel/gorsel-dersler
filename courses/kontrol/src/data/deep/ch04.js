export default String.raw`
<h3>Kök yer eğrisi: kazancın haritası</h3>
<p>Kapalı çevrim karakteristik denklemi <span class="inline-math">$1+K\frac{N(s)}{D(s)}=0$</span> ise <span class="inline-math">$K=-\frac{D(s)}{N(s)}$</span> yazılabilir. Bu denklem iki koşula ayrılır:</p>
<div class="fcard">
  <span class="flabel">Açı ve büyüklük koşulları</span>
  <div class="fmath">$$\angle N(s)-\angle D(s)=(2k+1)180^\circ,\qquad K=\frac{|D(s)|}{|N(s)|}\;\ge 0$$</div>
  <p>Açı koşulu kök yer eğrisinin <em>şeklini</em> (geometrisini), büyüklük koşulu ise her noktaya karşılık gelen <em>kazancı</em> belirler. Örneğin gerçek eksenin bir parçası kök yer eğrisine aitse, o noktanın sağında kalan kutup ve sıfır sayısı tek sayıdadır.</p>
</div>
<table>
  <thead><tr><th>Kural</th><th>İfade</th></tr></thead>
  <tbody>
    <tr><td>Dalların sayısı</td><td><span class="inline-math">$n$</span> (açık çevrim kutup sayısı); <span class="inline-math">$K=0$</span>’da kutuplardan başlar</td></tr>
    <tr><td>Bitiş</td><td><span class="inline-math">$m$</span> dal sonlu sıfırlarda biter; kalan <span class="inline-math">$n-m$</span> dal sonsuza gider</td></tr>
    <tr><td>Ağırlık merkezi</td><td><span class="inline-math">$\sigma_a=\dfrac{\sum p_i-\sum z_j}{n-m}$</span></td></tr>
    <tr><td>Asimptot açıları</td><td><span class="inline-math">$\theta_k=\dfrac{(2k+1)180^\circ}{n-m}$</span></td></tr>
    <tr><td>Ayrılma/çarpışma</td><td><span class="inline-math">$K(s)=-D(s)/N(s)$</span> için <span class="inline-math">$dK/ds=0$</span></td></tr>
    <tr><td>Sanal eksen geçişi</td><td>Routh ya da <span class="inline-math">$s=j\omega$</span> koyarak gerçek/sanal kısımları sıfırla</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Klasik üç kutuplu sistem</h4>
  <ol>
    <li><span class="inline-math">$G(s)=\dfrac{1}{s(s+2)(s+4)}$</span>; kutuplar <span class="inline-math">$0,-2,-4$</span>, sıfır yok.</li>
    <li>Ağırlık merkezi: <span class="inline-math">$\sigma_a=(0-2-4-0)/3=-2$</span>; asimptot açıları <span class="inline-math">$180^\circ/3=60^\circ$</span>, <span class="inline-math">$180^\circ$</span>, <span class="inline-math">$300^\circ$</span>.</li>
    <li>Ayrılma: <span class="inline-math">$K(s)=-(s^3+6s^2+8s)$</span>, <span class="inline-math">$dK/ds=-(3s^2+12s+8)=0$</span> → <span class="inline-math">$s=\dfrac{-12\pm\sqrt{144-96}}{6}=(-12\pm6{,}928)/6$</span>. Kökler <span class="inline-math">$-0{,}845$</span> ve <span class="inline-math">$-3{,}155$</span>.</li>
    <li><span class="inline-math">$s=-0{,}845$</span> <span class="inline-math">$0$</span> ile <span class="inline-math">$-2$</span> arasında ve <span class="inline-math">$K=-(s^3+6s^2+8s)=3{,}079>0$</span> olduğundan geçerli ayrılma noktasıdır. <span class="inline-math">$-3{,}155$</span> iki kutup arasında olmadığından (<span class="inline-math">$-2$</span> ile <span class="inline-math">$-4$</span> dışında) dallara ait değildir; <span class="inline-math">$K<0$</span> verir.</li>
    <li>Karakteristik <span class="inline-math">$s^3+6s^2+8s+K$</span>; Routh <span class="inline-math">$s^1:(48-K)/6$</span> → <span class="inline-math">$K_{\mathrm{kritik}}=48$</span>, <span class="inline-math">$\omega=\sqrt{8}=2{,}828\ \mathrm{rad/s}$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — İki kutuplu sistemde sönüm oranı</h4>
  <ol>
    <li><span class="inline-math">$G(s)=\dfrac{1}{s(s+2)}$</span> → karakteristik <span class="inline-math">$s^2+2s+K=0$</span>, kökler <span class="inline-math">$s=-1\pm\sqrt{1-K}$</span>.</li>
    <li>Standart biçimle karşılaştırma: <span class="inline-math">$\omega_n=\sqrt{K}$</span>, <span class="inline-math">$2\zeta\omega_n=2\Rightarrow \zeta=1/\sqrt{K}$</span>.</li>
    <li><span class="inline-math">$\zeta=0{,}5$</span> isteniyorsa <span class="inline-math">$K=1/\zeta^2=4$</span>; kutuplar <span class="inline-math">$-1\pm j\sqrt3$</span> (ayrılma <span class="inline-math">$K=1$</span>’de <span class="inline-math">$s=-1$</span>).</li>
    <li><span class="inline-math">$K<1$</span> ise iki gerçek kutup (aşırı sönümlü), <span class="inline-math">$K>1$</span> ise karmaşık çift (eksik sönümlü). Sanal eksen geçişi yoktur: kutupların gerçek kısmı hep <span class="inline-math">$-1$</span>’dir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — PD ile sıfır eklemek</h4>
  <ol>
    <li>Aynı tesise <span class="inline-math">$z=-3$</span>’te sıfır ekleyin: <span class="inline-math">$G_{\mathrm{PD}}(s)=\dfrac{s+3}{s(s+2)(s+4)}$</span>.</li>
    <li>Karakteristik: <span class="inline-math">$s^3+6s^2+(8+K)s+3K=0$</span>.</li>
    <li>Routh: <span class="inline-math">$s^3:\;1,\;8+K$</span>; <span class="inline-math">$s^2:\;6,\;3K$</span>; <span class="inline-math">$s^1:\;\dfrac{6(8+K)-3K}{6}=\dfrac{48+3K}{6}$</span>; <span class="inline-math">$s^0:\;3K$</span>.</li>
    <li><span class="inline-math">$K>0$</span> için ilk sütunun tümü pozitiftir: <strong>kritik kazanç sonsuzdur</strong>, sıfır eklemek sanal eksen geçişini ortadan kaldırmıştır. Ayrıca ağırlık merkezi <span class="inline-math">$(0-2-4+3)/2=-1{,}5$</span>’e, asimptot açıları <span class="inline-math">$\pm90^\circ$</span>’ye kayar: iki dal sonsuza dikey gider.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Çıkış açısı</h4>
  <ol>
    <li><span class="inline-math">$G(s)=\dfrac{1}{s(s^2+2s+2)}$</span>; kutuplar <span class="inline-math">$0$</span> ve <span class="inline-math">$-1\pm j$</span>.</li>
    <li><span class="inline-math">$p=-1+j$</span>’den çıkış açısı <span class="inline-math">$\theta_d$</span> için tüm açıların toplamı <span class="inline-math">$180^\circ$</span> (tek katı) olmalıdır: <span class="inline-math">$\angle(p-0)+\angle(p-(-1-j))+\theta_d=180^\circ$</span>.</li>
    <li><span class="inline-math">$\angle(-1+j)=135^\circ$</span>; <span class="inline-math">$\angle(j2)=90^\circ$</span>. Buradan <span class="inline-math">$\theta_d=180^\circ-(135^\circ+90^\circ)=-45^\circ$</span> (yani <span class="inline-math">$315^\circ$</span>).</li>
    <li>Simetri gereği alt kutuptan da <span class="inline-math">$+45^\circ$</span> ile çıkılır; dallar önce sağa doğru açılıp sonra asimptotlara (<span class="inline-math">$\sigma_a=-2/3$</span>, <span class="inline-math">$\pm60^\circ,180^\circ$</span>) yönelir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Ayrılma noktasını her zaman iki kutbun tam ortası sanmak. Ortalama yalnızca iki eşit ağırlıklı gerçek kutup (<span class="inline-math">$s(s+2)$</span>) için geçerlidir; genel durumda <span class="inline-math">$dK/ds=0$</span> çözülmeli ve bulunan kökün gerçekten <span class="inline-math">$K>0$</span> verdiği ve iki kutup arasında kaldığı denetlenmelidir. İkinci sık hata, sanal eksen geçişini yalnızca Routh sabit terimiyle bulmaya çalışmaktır; asimptot ve sıfır eklemeleri tabloyu değiştirir. Üçüncüsü: kök yer eğrisini kapalı çevrim DC kazancıyla karıştırmak — eğri kutupları gösterir, genlik ölçeklemesini değil.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Kök yer eğrisi tek parametreli (yalnızca <span class="inline-math">$K$</span>) bir tasarım aracıdır. Gerçek sistemde birden çok belirsizlik varsa (kazanç, zaman sabiti, ölü zaman) kök yer eğrisi yalnızca “aday bölge” verir; seçilen kazancın Bode marjları ve zaman simülasyonuyla doğrulanması gerekir. PD sıfırı eklerken gürültü ve doyum da hesaba katılmalıdır: sıfırı çok uzağa koymak etkisini kaybettirir, çok yakına koymak türev kazancını ve gürültüyü büyütür.
</div>
`;
