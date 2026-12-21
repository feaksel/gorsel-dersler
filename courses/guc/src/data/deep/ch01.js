export default String.raw`
<h3>Bir anahtarın kayıp defteri</h3>
<p>Bir güç anahtarının görevi iki uçlu bir dünyada mümkün olduğunca ideale yaklaşmaktır: <em>kapalıyken kısa devre, açıkken açık devre</em>. Gerçek cihazda ise dört ayrı kayıp kalemi vardır: iletim kaybı, anahtarlama kaybı (açılma + kapanma), kapasitif kayıp (çıkış kapasitesi ve ters toparlanma) ve kapı sürme kaybı. Bu defteri doğru tutmak, hem soğutucu boyutunu hem de verim eğrisini belirler.</p>

<div class="fcard">
  <span class="flabel">MOSFET İLETİM VE SICAKLIK</span>
  <div class="fmath">$$P_{\text{iletim}} = I_{\text{rms}}^2\,R_{\text{DS(on)}}(T_j),\qquad R_{\text{DS(on)}}(T_j) \approx R_{25}\left[1+\alpha (T_j-25\,^\circ\mathrm{C})\right]$$</div>
  <p>Silisyum MOSFET için <span class="inline-math">$\alpha \approx 0{,}006\text{–}0{,}007/^\circ\mathrm{C}$</span>, SiC MOSFET için tipik olarak <span class="inline-math">$\alpha \approx 0{,}004\text{–}0{,}005/^\circ\mathrm{C}$</span>’dir. Sıcaklıkla direncin artması, paralel bağlanan MOSFET’lerin akım paylaşımını kendiliğinden destekler; ancak kayıp hesapları mutlaka çalışma sıcaklığındaki dirençle yapılmalıdır.</p>
</div>

<h3>Anahtarlama kaybı nereden doğar?</h3>
<p>Açılma sırasında <span class="inline-math">$V_{\text{DS}}$</span> düşerken <span class="inline-math">$I_D$</span> yükselir; kapanmada ise tam tersi olur. Geçiş süresi boyunca anahtarın üzerinde aynı anda yüksek gerilim ve akım bulunduğundan her geçişte bir enerji darbesi harcanır. Sert anahtarlamada yaklaşık:</p>
<div class="fcard">
  <span class="flabel">SERT ANAHTARLAMA KAYBI</span>
  <div class="fmath">$$P_{\text{sw}} \approx \frac{1}{2} V_{\text{bus}} I_{\text{yük}} (t_r+t_f) f_{\text{sw}} + \frac{1}{2} C_{\text{oss}} V_{\text{bus}}^2 f_{\text{sw}}$$</div>
  <p>İkinci terim, anahtarın her açılışta çıkış kapasitesini boşaltırken harcadığı enerjidir. Yumuşak (ZVS) anahtarlamada bu kapasite enerjisi geri kazanılır ya da rezonans akımıyla boşaltılır.</p>
</div>

<h3>Diyot, IGBT ve tristör</h3>
<p><strong>Diyot:</strong> iletimde <span class="inline-math">$P = V_F I_{\text{ort}} + r_d I_{\text{rms}}^2$</span>. Ters toparlanma sırasında diyot kısa süre ters akım akıtır; bu, komşu anahtarın açılış akımını ve kaybını artırır. <strong>IGBT:</strong> iletimde bipolar doyma gerilimi <span class="inline-math">$V_{CE(\text{sat})}$</span> (tipik 1,5–2,5 V) ve kapanırken sönen “kuyruk” akımı vardır; bu yüzden 10–20 kHz üzerinde SiC MOSFET’lere karşı kaybeder. <strong>Tristör:</strong> kapı darbesiyle iletime girer, akım doğal olarak sıfıra inene kadar iletimde kalır; hat komütasyonlu devrelerde çok yüksek akım ve gerilimlerde eşsizdir.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — 100 V MOSFET’in toplam kaybı ve bağlantı sıcaklığı</h4>
  <ol>
    <li>25 °C’de <span class="inline-math">$R_{\text{DS(on)}}=4\ \mathrm{m\Omega}$</span>, <span class="inline-math">$\alpha=0{,}006/^\circ\mathrm{C}$</span>. 100 °C’de: <span class="inline-math">$R=4\,[1+0{,}006\times75]=4\times1{,}45=5{,}8\ \mathrm{m\Omega}$</span>.</li>
    <li>Etkin akım <span class="inline-math">$I_{\text{rms}}=15\ \mathrm{A}$</span>: <span class="inline-math">$P_{\text{iletim}}=15^2\times0{,}0058=1{,}305\ \mathrm{W}$</span>.</li>
    <li>48 V’luk barada 15 A, <span class="inline-math">$t_r+t_f=16\ \mathrm{ns}$</span>, <span class="inline-math">$f=200\ \mathrm{kHz}$</span>: <span class="inline-math">$P_{\text{sw}} \approx 0{,}5\times48\times15\times16\times10^{-9}\times200\times10^3 = 1{,}152\ \mathrm{W}$</span>.</li>
    <li>Kapı yükü <span class="inline-math">$Q_g=35\ \mathrm{nC}$</span>, <span class="inline-math">$V_{GS}=10\ \mathrm{V}$</span>: <span class="inline-math">$P_g = 35\times10^{-9}\times10\times200\times10^3 = 0{,}07\ \mathrm{W}$</span>.</li>
    <li>Toplam <span class="inline-math">$P\approx 2{,}53\ \mathrm{W}$</span>. <span class="inline-math">$R_{\theta JA}=35\,^\circ\mathrm{C/W}$</span>, <span class="inline-math">$T_a=45\,^\circ\mathrm{C}$</span>: <span class="inline-math">$T_j\approx45+2{,}53\times35\approx133{,}6\,^\circ\mathrm{C}$</span>. 100 °C varsayımı kendini doğrulamadıysa iterasyon gerekir; sıcaklıkla direnç artınca kayıp da artar.</li>
  </ol>
</div>

<h3>Geniş bant aralığı neden büyük fark yaratır?</h3>
<p>Bir yarı iletkenin bloke edebileceği gerilim, kritik elektrik alanı <span class="inline-math">$E_c$</span> ile sürüklenme bölgesi kalınlığının çarpımıdır. Aynı gerilim için SiC veya GaN’de <span class="inline-math">$E_c$</span> silisyumun yaklaşık on katı olduğundan sürüklenme bölgesi on kat incelir; özgül iletim direnci <span class="inline-math">$R_{\text{on,sp}} \propto V_{\text{BR}}^2/(\varepsilon\mu E_c^3)$</span> bağıntısıyla çok daha küçük olur. Ayrıca daha küçük çip alanı daha düşük kapasite, dolayısıyla daha hızlı anahtarlama demektir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2 — SiC MOSFET ile IGBT karşılaştırması (1200 V sınıfı)</h4>
  <ol>
    <li>IGBT’de iletim kaybı: <span class="inline-math">$V_{CE(\text{sat})}=1{,}8\ \mathrm{V}$</span>, <span class="inline-math">$I_{\text{ort}}=100\ \mathrm{A}$</span>: <span class="inline-math">$P_{\text{iletim}}\approx180\ \mathrm{W}$</span> (doyma gerilimi akımla hafifçe artar).</li>
    <li>1200 V, <span class="inline-math">$R_{\text{DS(on)}}=15\ \mathrm{m\Omega}$</span> SiC MOSFET’te aynı etkin akımda: <span class="inline-math">$P_{\text{iletim}}=100^2\times0{,}015=150\ \mathrm{W}$</span>; sıcakta 18 mΩ için 180 W. SiC’in üstünlüğü asıl olarak kapanma kaybında (kuyruk akımı yok) ve daha yüksek frekansta ortaya çıkar.</li>
    <li>IGBT’de kuyruk nedeniyle kapanma enerjisi <span class="inline-math">$E_{\text{off}}\approx 25\ \mathrm{mJ}$</span>, SiC’te <span class="inline-math">$E_{\text{off}}\approx 8\ \mathrm{mJ}$</span> olsun; 20 kHz’de fark <span class="inline-math">$(25-8)\times10^{-3}\times20\,000 = 340\ \mathrm{W}$</span> olur. Bu fark, aynı soğutucuyla daha yüksek çıkış gücü ya da daha küçük soğutucu demektir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kapı sürücüsü akımı ve sürme direnci</h4>
  <ol>
    <li>Toplam kapı yükü <span class="inline-math">$Q_g=60\ \mathrm{nC}$</span>, hedef geçiş süresi <span class="inline-math">$t=30\ \mathrm{ns}$</span>: ortalama kapı akımı <span class="inline-math">$I_g \approx Q_g/t = 60\times10^{-9}/30\times10^{-9}=2\ \mathrm{A}$</span>.</li>
    <li>Sürücü beslemesi <span class="inline-math">$V_{GS}=12\ \mathrm{V}$</span> ise seri kapı direnci <span class="inline-math">$R_g \approx V_{GS}/I_g = 6\ \Omega$</span> mertebesindedir; sürücü çıkışı ve iç direnç de hesaba katılır.</li>
    <li>Kapı direncini 6 Ω’dan 12 Ω’a çıkarmak akımı yarıya indirir, geçiş süresini ikiye katlar, anahtarlama kaybını artırır ama anahtar düğümündeki halkalanmayı ve EMI’yi azaltır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> İletim kaybını katalogdaki 25 °C <span class="inline-math">$R_{\text{DS(on)}}$</span> değeriyle hesaplamak ve <span class="inline-math">$I_{\text{ort}}^2$</span> kullanmak. Hem sıcaklık düzeltmesi hem de akımın etkin (RMS) değeri gerekir; darbe akımlarında <span class="inline-math">$I_{\text{rms}}^2 = D\,I_{\text{pk}}^2$</span> alınmalıdır. Ayrıca <span class="inline-math">$C_{\text{iss}}$</span>’i anahtarlama süresi hesabında kullanmak da yanlıştır: geçişi asıl belirleyen Miller kapasitesi <span class="inline-math">$C_{\text{gd}}$</span> ve kapı yükü <span class="inline-math">$Q_{gd}$</span>’dir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> 400 V–800 V DC baralar ölümcüldür; kondansatörler güç kesildikten sonra da dakikalarca gerilim tutar. Ölçümden önce DC baranın bir boşaltma direnciyle güvenli gerilime (< 60 V) indiğini doğrulayın. Osiloskop problarını toprakla referanslı bağlamak, yalıtımsız bir probun şasi ile kısa devre yapmasına yol açar; yüksek taraflı ölçümlerde izoleli prob, diferansiyel prob veya ayrık fark ölçümü kullanın. Kapı sürücüsünün desatrasyon ve UVLO korumalarını devre dışı bırakmayın.
</div>
`;
