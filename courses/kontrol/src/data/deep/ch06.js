export default String.raw`
<h3>PID’in üç sesi: şimdi, geçmiş, gelecek</h3>
<p>Paralel (bağımsız) biçimde sürekli PID yasası ve onun standart (ISA) biçimi şöyledir:</p>
<div class="fcard">
  <span class="flabel">PID biçimleri</span>
  <div class="fmath">$$u(t)=K_p e(t)+K_i\int_0^t e(\tau)d\tau+K_d\frac{de}{dt}=K_p\left(e+\frac{1}{T_i}\int e\,dt+T_d\frac{de}{dt}\right)$$</div>
  <p>Burada <span class="inline-math">$K_i=K_p/T_i$</span>, <span class="inline-math">$K_d=K_pT_d$</span>’dir. <span class="inline-math">$T_i$</span> integral süresi (büyükse integral etkisi zayıf), <span class="inline-math">$T_d$</span> türev süresidir (büyükse türev etkisi güçlü). Transfer fonksiyonu:</p>
  <div class="fmath">$$C(s)=K_p\left(1+\frac{1}{T_i s}+\frac{T_d s}{1+T_f s}\right),\qquad T_f=\frac{T_d}{N}$$</div>
</div>
<table>
  <thead><tr><th>Terim</th><th>Frekans etkisi</th><th>Zaman etkisi</th><th>Bedeli</th></tr></thead>
  <tbody>
    <tr><td>P (<span class="inline-math">$K_p$</span>)</td><td>Düz kazanç artışı, faz yok</td><td>Hızlanma, kalıcı hata azalması</td><td>Aşma, salınım, gürültü</td></tr>
    <tr><td>I (<span class="inline-math">$K_i$</span>)</td><td><span class="inline-math">$-90^\circ$</span>’ye yakın faz gecikmesi</td><td>Basamak/sabit bozucuda kalıcı hata → 0</td><td>Yavaş salınım, windup</td></tr>
    <tr><td>D (<span class="inline-math">$K_d$</span>)</td><td>Yüksek frekansta <span class="inline-math">$+90^\circ$</span> faz ilerletme</td><td>Sönüm, aşma azalması</td><td>Gürültü, türetim vuruşu, doyum</td></tr>
    <tr><td>Filtre (<span class="inline-math">$N$</span>)</td><td>Yüksek frekansta türev kazancını sınırlar</td><td>Vuruşu ve gürültüyü azaltır</td><td>Küçük faz gecikmesi</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Kalıcı hata ve integral</h4>
  <ol>
    <li>Tip 0 tesis <span class="inline-math">$G(s)=1/(s+1)$</span>, oransal kontrol <span class="inline-math">$K_p$</span>: kapalı çevrim <span class="inline-math">$T(s)=K_p/(s+1+K_p)$</span>, basamak için <span class="inline-math">$e_{ss}=1/(1+K_p)$</span>.</li>
    <li><span class="inline-math">$K_p=3$</span> → <span class="inline-math">$e_{ss}=0{,}25$</span>; <span class="inline-math">$K_p=9$</span> → <span class="inline-math">$e_{ss}=0{,}10$</span>; sıfırlanmaz, yalnızca küçülür.</li>
    <li>PI ekleyin: <span class="inline-math">$C(s)=1+2/s$</span>, <span class="inline-math">$T(s)=\dfrac{s+2}{s^2+2s+2}$</span>. Kapalı çevrim <span class="inline-math">$\omega_n=\sqrt2$</span>, <span class="inline-math">$\zeta=2/(2\sqrt2)=0{,}707$</span>; basamak son değeri <span class="inline-math">$T(0)=2/2=1$</span> → <span class="inline-math">$e_{ss}=0$</span>.</li>
    <li>Sabit bozucu <span class="inline-math">$d$</span> tesis girişine girerse integral terimi gerekli düzeltmeyi kalıcı olarak üstlenir; oransal tek başına <span class="inline-math">$e_{ss}=d/(1+K_p)$</span> bırakır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ziegler–Nichols ve AMIGO başlangıç ayarı</h4>
  <ol>
    <li>FOPDT model: <span class="inline-math">$G(s)\approx \dfrac{2{,}4}{1+0{,}42s}e^{-0{,}11s}$</span> → <span class="inline-math">$K=2{,}4$</span>, <span class="inline-math">$T=0{,}42\ \mathrm{s}$</span>, <span class="inline-math">$L=0{,}11\ \mathrm{s}$</span>.</li>
    <li>Z-N PID: <span class="inline-math">$K_p=1{,}2T/(KL)=1{,}2\cdot0{,}42/(2{,}4\cdot0{,}11)=1{,}909$</span>; <span class="inline-math">$T_i=2L=0{,}22\ \mathrm{s}\Rightarrow K_i=8{,}68$</span>; <span class="inline-math">$T_d=0{,}5L=0{,}055\ \mathrm{s}\Rightarrow K_d=0{,}105$</span>.</li>
    <li>AMIGO PID: <span class="inline-math">$K_p=\frac{1}{2{,}4}\left(0{,}2+0{,}45\frac{0{,}42}{0{,}11}\right)$</span> <span class="inline-math">$=0{,}4167\cdot1{,}918=0{,}799$</span>; <span class="inline-math">$T_i=(0{,}38/0{,}152)\cdot0{,}11$</span> <span class="inline-math">$=2{,}50\cdot0{,}11=0{,}275\ \mathrm{s}\Rightarrow K_i=2{,}91$</span>; <span class="inline-math">$T_d=0{,}5\cdot0{,}11\cdot0{,}42/(0{,}3\cdot0{,}11+0{,}42)$</span> <span class="inline-math">$=0{,}051\ \mathrm{s}$</span> <span class="inline-math">$\Rightarrow K_d=0{,}041$</span>.</li>
    <li>Z-N kazancı AMIGO’nun yaklaşık 2,4 katıdır; simülasyonda <span class="inline-math">$K_i$</span>’nin büyüklüğü ve doyum nedeniyle agresif salınım (aşma %60+) görülür. AMIGO daha yavaş ama %10–20 aşma ile oturur. İkisi de yalnızca başlangıçtır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Türev filtresi ne kazandırır?</h4>
  <ol>
    <li><span class="inline-math">$T_d=0{,}1\ \mathrm{s}$</span>, <span class="inline-math">$N=10$</span> → <span class="inline-math">$T_f=T_d/N=0{,}01\ \mathrm{s}$</span>. Türev kolunun transferi <span class="inline-math">$K_d s/(1+T_f s)$</span>.</li>
    <li><span class="inline-math">$\omega=10\ \mathrm{rad/s}$</span>’te ideal türev kazancı <span class="inline-math">$K_d\omega$</span>; filtreli kazanç <span class="inline-math">$K_d\omega/\sqrt{1+(\omega T_f)^2}=K_d\omega/1{,}005$</span>: neredeyse aynı.</li>
    <li><span class="inline-math">$\omega=1000\ \mathrm{rad/s}$</span>’te ideal kazanç <span class="inline-math">$1000K_d$</span>; filtreli kazanç <span class="inline-math">$K_d\cdot1000/\sqrt{1+10^2}\approx99{,}5K_d$</span> — 10 kat sınırlama, <span class="inline-math">$20\log10=20\ \mathrm{dB}$</span> gürültü bastırma.</li>
    <li>Faz etkisi: <span class="inline-math">$\angle = 90^\circ-\arctan(\omega T_f)$</span>. <span class="inline-math">$\omega=100\ \mathrm{rad/s}$</span>’te <span class="inline-math">$90^\circ-45^\circ=45^\circ$</span> ilerletme kalmıştır; yani filtre çok agresif seçilirse (<span class="inline-math">$T_f$</span> büyük) türevin sağladığı sönüm de azalır. Tipik <span class="inline-math">$N=8\text{–}20$</span> dengesi buradan gelir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 4 — Doyum ve geri hesaplamalı anti-windup</h4>
  <ol>
    <li>PI denetleyici <span class="inline-math">$K_p=2$</span>, <span class="inline-math">$K_i=4$</span>, çıkış sınırı <span class="inline-math">$\pm5$</span>. Büyük bir basamakta hata <span class="inline-math">$e=3$</span> iken istenen çıkış <span class="inline-math">$u_{\mathrm{raw}}=K_p e+I$</span>, doyumda <span class="inline-math">$u_{\mathrm{sat}}=5$</span>.</li>
    <li>Anti-windup yoksa <span class="inline-math">$\dot I=K_i e=12$</span> birim/s hızla birikir; 2 saniyede <span class="inline-math">$I=24$</span> olur. Hata sıfırlandığında bile <span class="inline-math">$u=I=24$</span> istenir, sistem uzun süre aşırı çalışır.</li>
    <li>Geri hesaplama ile <span class="inline-math">$\dot I=K_i e+\frac{1}{T_t}(u_{\mathrm{sat}}-u_{\mathrm{raw}})$</span>. Denge durumunda <span class="inline-math">$\dot I=0\Rightarrow I=u_{\mathrm{sat}}-K_p e$</span>; örneğin <span class="inline-math">$e=3$</span> iken <span class="inline-math">$I=5-6=-1$</span>. Integral doyum süresince sınırda kalır, hedefe yaklaşınca yumuşakça devralır.</li>
    <li><span class="inline-math">$T_t\approx\sqrt{T_iT_d}$</span> seçilir; yalnız PI varsa <span class="inline-math">$T_t\approx T_i$</span> makul başlangıçtır. Geri hesaplama kazancı <span class="inline-math">$1/T_t$</span> çok büyük olursa integral sıçramaları, çok küçük olursa yavaş toparlanma olur.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Salınımı görünce hemen <span class="inline-math">$K_i$</span>’yi artırmak ya da <span class="inline-math">$K_d$</span>’yi yükseltip gürültüyü kontrol işaretine taşımak. Önce hangi terimin baskın olduğunu saptayın: yavaş, sabit genlikli salınım genelde integral fazlalığıdır; hızlı, gürültülü titreme <span class="inline-math">$K_p$</span> veya yetersiz türev filtresidir. İkinci klasik hata, simülasyonda doyumsuz doğrusal modelle ayar yapıp sahada <span class="inline-math">$u_{\mathrm{sat}}$</span> sınırına çarpmaktır. Üçüncüsü, standart form katsayılarını (<span class="inline-math">$T_i,T_d</span>) paralel formla (<span class="inline-math">$K_i,K_d</span>) karıştırmaktır — birimi bile farklıdır (s vs 1/s).
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Devreye alma sırası: (1) manuelde yön, limit ve sensör kalibrasyonu; (2) yalnız P, kazancı salınım eşiğinin %25–30 altına çek; (3) integrali yavaşça ekle, kalıcı hatayı kapat, windup korumasını aç; (4) türevi filtreli ekle; (5) ileri besleme, kaskad ve kazanç zamanlama gibi yapısal iyileştirmeleri dene. Her adımı trend kaydıyla belgeleyin. PLC’lerde IEC 61131-3 PID fonksiyon bloklarının anti-windup ve türev filtresi parametrelerini varsayılan bırakmayın; çoğu “gizli arıza” yanlış varsayılan ayardan çıkar.
</div>
`;
