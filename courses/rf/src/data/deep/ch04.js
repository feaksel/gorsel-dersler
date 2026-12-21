export default String.raw`
<h3>S-parametreleri: yürüyen dalgaların dili</h3>
<p>Alçak frekansta bir iki kapılı devreyi <span class="inline-math">$Z$</span>, <span class="inline-math">$Y$</span> veya <span class="inline-math">$h$</span> parametreleriyle tanımlarız; bunların ölçümü açık devre veya kısa devre koşulları gerektirir. Yüksek frekansta açık devre uçları arasındaki parazitik kapasite, kısa devre telinin endüktansı ve ölçüm problarının etkisi sonucu belirsizleştirir. Ayrıca gerilimi doğrudan ölçmek zordur. <strong>Saçılma (S) parametreleri</strong> bu sorunu çözer: bütün kapılar referans empedans <span class="inline-math">$Z_0$</span> (genelde 50 Ω) ile sonlandırılır ve kapılara gelen/yansıyan güç dalgaları tanımlanır.</p>
<div class="fcard"><span class="flabel">GÜÇ DALGALARI VE SAÇILMA MATRİSİ</span>
<div class="fmath">$$a_i=\frac{V_i^+}{\sqrt{Z_0}},\quad b_i=\frac{V_i^-}{\sqrt{Z_0}},\qquad \begin{bmatrix}b_1\\b_2\end{bmatrix}=\begin{bmatrix}S_{11}&S_{12}\\S_{21}&S_{22}\end{bmatrix}\begin{bmatrix}a_1\\a_2\end{bmatrix}$$</div>
<div class="fmath">$$S_{ij}=\left.\frac{b_i}{a_j}\right|_{a_k=0\ (k\ne j)}$$</div>
<p><span class="inline-math">$S_{11}$</span>: 2. kapı uyumlu iken 1. kapıdan yansıyan dalganın gelen dalgaya oranı (giriş yansıması). <span class="inline-math">$S_{21}$</span>: 1. kapıdan gelenin 2. kapıya iletilme oranı (iletim kazancı/kaybı). <span class="inline-math">$S_{22}$</span> çıkış yansıması, <span class="inline-math">$S_{12}$</span> ters iletimdir. Karşılıklı (reciprocal) pasif bir ağda <span class="inline-math">$S_{12}=S_{21}$</span>; kayıpsız bir ağda saçılma matrisi üniterdir: <span class="inline-math">$S^\dagger S=I$</span>. Kayıpsız ve karşılıklı iki kapılı ağda <span class="inline-math">$|S_{11}|^2+|S_{21}|^2=1$</span> enerji korunumunu ifade eder.</p></div>

<h3>Desibel, kayıp ve referans empedanı</h3>
<p>RF ölçümlerinde büyüklükler çoğunlukla desibel cinsinden verilir. Güç oranları için <span class="inline-math">$10\log_{10}$</span>, gerilim/akım oranları için <span class="inline-math">$20\log_{10}$</span> kullanılır; sabit empedansta <span class="inline-math">$P\propto V^2$</span> olduğundan ikisi aynı sonucu verir. S-parametreleri gerilim dalgası oranları olduğu için <span class="inline-math">$20\log_{10}|S_{ij}|$</span> ile desibele çevrilir.</p>
<div class="fcard"><span class="flabel">EKLEME KAYBI, DÖNÜŞ KAYBI VE GRUP GECİKMESİ</span>
<div class="fmath">$$\mathrm{IL}=-20\log_{10}|S_{21}|, \qquad \mathrm{RL}=-20\log_{10}|S_{11}|, \qquad \tau_g=-\frac{d\phi_{21}}{d\omega}$$</div>
<p>Örnek: <span class="inline-math">$S_{11}=-16\ \text{dB}$</span> → <span class="inline-math">$|S_{11}|=10^{-16/20}=0{,}158$</span>; <span class="inline-math">$\mathrm{VSWR}=(1+0{,}158)/(1-0{,}158)=1{,}38$</span>. <span class="inline-math">$S_{21}=-2{,}5\ \text{dB}$</span> → geçen güç oranı <span class="inline-math">$10^{-0{,}25}=0{,}562$</span>, yani %56,2. Bir yükselteçte <span class="inline-math">$S_{21}=+22\ \text{dB}$</span> ise 0 dBm giriş 22 dBm (≈158,5 mW) çıkış verir.</p></div>

<h3>Vektör ağ analizörü nasıl çalışır?</h3>
<p>Bir VNA’da sinyal kaynağı süpürmeli bir RF osilatörüdür. Kaynak sinyali yönlü kuplör/bölücüyle referans alıcısına (R) ve test portuna yönlendirilir. Test portuna bağlanan DUT’tan yansıyan ve iletilen dalgalar alıcı kanallar (A, B) tarafından ölçülür; genellikle bir yerel osilatör ve karıştırıcıyla ara frekansa indirilip sayısallaştırılır. Cihaz, ölçülen karmaşık oranları <span class="inline-math">$A/R$</span> ve <span class="inline-math">$B/R$</span> olarak hesaplar. Böylece hem genlik hem faz frekansa göre elde edilir.</p>
<p>Ancak ölçülen ham oran yalnızca DUT’a ait değildir. Yönlü kuplörün sonlu yönlülüğü, kaynak ve alıcı uyumsuzlukları, izolasyon sızıntısı ve izleme (tracking) hataları ölçüme karışır. Bu hatalar doğrusal bir hata modeliyle altı terimde toplanır: yönlülük (directivity), kaynak uyumsuzluğu (source match), yansıma izleme (reflection tracking), izolasyon, yük uyumsuzluğu (load match) ve iletim izleme (transmission tracking). Kalibrasyon, bilinen standartlarla bu terimleri ölçüp düzeltmeyi sağlar.</p>
<div class="fcard"><span class="flabel">SOLT KALİBRASYONU</span>
<p><strong>SOLT</strong> = Open (açık devre), Short (kısa devre), Load (50 Ω yük) ve Thru (doğrudan geçiş). İlk üç standart tek kapılı yansıma kalibrasyonunu (yönlülük, kaynak uyumu, yansıma izleme) yapar; Thru ise iki kapılı iletim/yük uyumu/izolasyon terimlerini belirler. Kalibrasyon sonrası ölçüm referans düzlemi standartların bağlandığı konektör yüzüne taşınmış olur.</p></div>
<p><strong>TRL</strong> (Thru–Reflect–Line) kalibrasyonu, SOLT’un konektör ve yük standardı gerektiren kısıtlarını aşar: thru hattı, yansıtıcı (örn. açık/kısa) ve ikinci bir hat uzunluğu kullanılır. Özellikle mikroşerit fikstürlerde ve yonga üstü ölçümlerde fikstür düzlemine kadar kalibrasyon yapmak için tercih edilir. <strong>De-embedding</strong>, ölçülen toplam matristen test fikstürünün etkisini matematiksel olarak çıkarır (TRL, AFR, port uzatma, zaman alanı geçitleme).</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — S₁₁’den VSWR ve dönüş kaybı</h4>
  <ol>
    <li>Bir filtre girişinde <span class="inline-math">$S_{11}=-16\ \text{dB}$</span> ölçülüyor. <span class="inline-math">$|S_{11}|=10^{-16/20}=0{,}1585$</span>.</li>
    <li><span class="inline-math">$\mathrm{VSWR}=(1+0{,}1585)/(1-0{,}1585)=1{,}377$</span>. Dönüş kaybı tanım gereği 16 dB’dir.</li>
    <li>Yansıyan güç oranı <span class="inline-math">$|S_{11}|^2=0{,}0251$</span>, yani gelen gücün %2,5’i; yüke yaklaşık %97,5’i ulaşır (filtre içi kayıp ayrıca düşülür).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ekleme kaybı ve kazanç bütçesi</h4>
  <ol>
    <li>Bant geçiren filtrenin merkez frekansta <span class="inline-math">$S_{21}=-2{,}5\ \text{dB}$</span> ölçülüyor. Geçen güç oranı <span class="inline-math">$10^{-2{,}5/10}=10^{-0{,}25}\approx0{,}562$</span>.</li>
    <li>Filtreden önce sinyal seviyesi +10 dBm ise filtre çıkışı <span class="inline-math">$10-2{,}5=+7{,}5\ \text{dBm}$</span> (≈5,62 mW) olur.</li>
    <li>Ardından 22 dB kazançlı bir LNA gelirse çıkış <span class="inline-math">$7{,}5+22=+29{,}5\ \text{dBm}$</span> (≈891 mW) olur; filtre kaybı LNA’nın giriş gürültü sayısına da 2,5 dB eklenir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Kablo gecikmesinin faz ve Smith izine etkisi</h4>
  <ol>
    <li>VF = 0,66 olan 1 m koaksiyelde gecikme <span class="inline-math">$\tau=l/v=l/(0{,}66c)=1/(1{,}979\times10^8)=5{,}05\ \text{ns}$</span>.</li>
    <li>2,4 GHz’de gidiş-dönüş faz dönmesi <span class="inline-math">$\Delta\phi=-360^\circ f\cdot2\tau=-360\cdot2{,}4\times10^9\cdot10{,}1\times10^{-9}=-8726^\circ$</span>; mod 360 → <span class="inline-math">$-86^\circ$</span> (yani <span class="inline-math">$+274^\circ$</span>).</li>
    <li>Bu nedenle kalibrasyon konektör yüzünde yapılmışsa ve ölçülecek DUT kablonun ucundaysa, S₁₁ izi saat yönünde döner. Zaman alanı geçitleme (TDR) veya port uzatma/de-embedding ile bu dönme düzeltilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: S parametrelerini yüksüz/empedanssız düşünmek.</strong> S parametreleri daima belirli bir referans empedanda (50 Ω) ve diğer kapılar sonlandırılmış hâlde tanımlıdır; 75 Ω sisteme ait bir S₁₁’i 50 Ω cihazla yorumlamak yanıltıcıdır. Desibel dönüşümünde S parametreleri için <span class="inline-math">$20\log_{10}$</span> kullanılırken güç oranı için <span class="inline-math">$10\log_{10}$</span> kullanıldığını karıştırmayın. “Ham” eğri üzerinde gürültü ve dalgalanma görüyorsanız önce kalibrasyon düzlemine, kablo hareketine ve IFBW’ye bakın; ölçümü suçlamadan önce DUT’u bilinen 50 Ω yükle doğrulayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> VNA ölçümünde kaynak gücünü mümkün olduğunca düşük tutun (örneğin −10 ile 0 dBm arası); yüksek güç yükselteç veya karıştırıcı gibi aktif DUT’ları sıkıştırır ve S parametreleri doğrusal olmaktan çıkar. Kalibrasyon standartlarını bağlamadan önce konektörleri izopropil alkolle temizleyin ve uygun torkla sıkın. Ölçüm sonucunu raporlarken referans empedanı, IFBW, kaynak gücü, kalibrasyon türü ve referans düzlemini yazmak iyi mühendislik pratiğidir.
</div>
`;
