export default String.raw`
<h3>IMU hata bütçesi: sistematik ve rastgele bileşenler</h3>
<p>Bir atalet ölçüm biriminin hatası iki büyük gruba ayrılır. <strong>Sistematik hatalar</strong> tekrarlanabilir ve kalibrasyonla düzeltilebilir: sabit bias, ölçek faktörü hatası, eksen kaçıklığı (misalignment), açılış biası ve sıcaklıkla değişen kayma. <strong>Rastgele hatalar</strong> her çalıştırmada farklıdır ve deterministik olarak düzeltilemez: beyaz gürültü, bias rastgele yürüyüşü ve bias kararsızlığı. Tasarımda hangi hatanın konum üzerinde ne hızla büyüdüğü analiz edilir.</p>
<div class="fcard">
  <span class="flabel">ÖLÇÜM MODELİ VE HATA BÜYÜMESİ</span>
  <div class="fmath">$$\tilde{\mathbf f}=(\mathbf I+\mathbf S+\mathbf M)\mathbf f+\mathbf b_a+\mathbf n_a,\qquad \tilde{\boldsymbol\omega}=(\mathbf I+\mathbf S_g+\mathbf M_g)\boldsymbol\omega+\mathbf b_g+\mathbf n_g$$</div>
  <div class="fmath">$$\Delta p_{\text{ivme biası}}\approx\tfrac12 b_a t^2,\qquad \Delta p_{\text{gyro biası}}\approx\tfrac16 g\,\sin(b_g)\,t^3\approx\frac{g\,b_g\,t^3}{6}$$</div>
  <p>İkinci ifade, sabit jiroskop biasının yarattığı küçük tilt açısının ($\theta=b_g t$) yerçekimini yatay ivmeye çevirmesinden doğar: $a_h\approx g b_g t$, iki kez entegre edilince $g b_g t^3/6$ elde edilir. Bu yüzden jiroskop biası ivme biasından daha tehlikelidir; ancak gerçek INS’te Schuler geri beslemesi bu büyümeyi sınırlar.</p>
</div>

<h3>Gürültü istatistikleri ve Allan varyansı</h3>
<p>Beyaz gürültünün güç spektral yoğunluğu sabittir; ölçüm gürültüsü yoğunluğu $N$ (birimi °/s/√Hz) ise 1 Hz örneklemede tek örnek standart sapması $\sigma_\omega=N$ olur. Entegre açıdaki belirsizlik $\sigma_\theta(t)=\text{ARW}\sqrt t$ ile büyür ve $\text{ARW}=60\,N$ (°/√h) ilişkisi geçerlidir. Daha genel gürültü analizi için <strong>Allan varyansı</strong> kullanılır:</p>
<div class="fcard">
  <span class="flabel">ALLAN VARYANSI</span>
  <div class="fmath">$$\sigma_A^2(\tau)=\frac{1}{2}\left\langle\left(\bar y_{k+1}-\bar y_k\right)^2\right\rangle,\qquad \bar y_k=\frac{1}{n}\sum_{i=1}^{n}y_{kn+i},\qquad \tau=n\,\Delta t$$</div>
  <p>Log-log grafikte üç tipik bölge görülür: eğim $-1/2$ beyaz gürültü (ARW), eğim $0$ bias kararsızlığı, eğim $+1/2$ ise oran rastgele yürüyüşü (rate random walk). $\tau=1$ s’deki değer ARW’yi, eğrinin minimumu bias kararsızlığını verir. Allan sapması standart sapma değildir; komşu blok ortalamalarının farkına dayanır ve düşük frekanslı kaymayı ayırt edebilir.</p>
</div>

<h3>Sıcaklık, ölçek ve altı konum kalibrasyonu</h3>
<p>MEMS sensörlerin biası sıcaklıkla belirgin biçimde kayar; tipik bir tüketici jiroskopta sıcaklık katsayısı $\pm0{,}05$–$0{,}15\ ^\circ/\text{h}/^\circ\text{C}$ mertebesindedir. Açılışta çip ısınırken bias birkaç dakika içinde oturur (turn-on bias). Bu nedenle kalibrasyon çalışma sıcaklığında yapılmalı ve sıcaklık ölçümüyle polinom düzeltme $b(T)=c_0+c_1T+c_2T^2$ uygulanmalıdır. Ölçek faktörü hatası yalnızca dönüş sırasında görülür: $\Delta\omega=s\,\omega$.</p>
<p><strong>Altı konum kalibrasyonu</strong>nda ivmeölçer sırayla $+X,-X,+Y,-Y,+Z,-Z$ yüzleri yukarı bakacak şekilde yerleştirilir. Her eksen için $+g$ ve $-g$ okumalarından bias ve ölçek ayrı ayrı çözülür: $b=(y_{+}+y_{-})/2$, $1+s=(y_{+}-y_{-})/(2g)$. Eksen kaçıklığı için ek dönüş konumları veya referans tabla gerekir. Jiroskop için ise durgun uzun kayıt ve Allan analizi yapılır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1 — 1 mg ivme biası</h4>
  <ol>
    <li>$1\,\text{mg}=0{,}001\times9{,}80665=0{,}00981$ m/s².</li>
    <li>60 s sonunda konum hatası $\tfrac12\times0{,}00981\times60^2=17{,}7$ m.</li>
    <li>1 saatte ($t=3600$ s): $\tfrac12\times0{,}00981\times3600^2=63\,579$ m $\approx63{,}6$ km.</li>
    <li>Aynı bias 300 s’de $\tfrac12\times0{,}00981\times90\,000=441$ m yapar. Bu sayılar bir saatlik GNSS kesintisinde neden yardımcı sensör (baro, ZUPT, harita) gerektiğini açıkça gösterir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Ölçek ve sıcaklık</h4>
  <ol>
    <li>Jiroskop ölçek hatası $s=0{,}001$ (%0,1) ve dönüş hızı $\omega=200^\circ/\text{s}$ ise hız hatası $\Delta\omega=0{,}2^\circ/\text{s}$.</li>
    <li>30 s’lik sabit dönüşte entegre açı hatası $0{,}2\times30=6^\circ$ olur; durgun hâlde bu hata sıfırdır, bu yüzden kalibrasyon dönüşlü testler içermelidir.</li>
    <li>Sıcaklık katsayısı $0{,}08\ ^\circ/\text{h}/^\circ\text{C}$ olan jiroskop $30^\circ\text{C}$ ısınırsa bias $2{,}4\ ^\circ/\text{h}$ kayar; 1 saatlik entegrasyonda $2{,}4^\circ$ ek hata demektir.</li>
    <li>Polinom düzeltme uygulandığında kalan artık tipik olarak $0{,}2$–$0{,}5\ ^\circ/\text{h}$ düzeyine iner; kalan kısım rastgele bias kararsızlığıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Altı konumdan bias ve ölçek</h4>
  <ol>
    <li>Bir ivmeölçerin $+Z$ yukarı konumunda $y_+=+9{,}82$ m/s², $-Z$ (ters) konumunda $y_-=-9{,}79$ m/s² okuduğunu varsayalım (işaretler sensörün ölçüm eksenine göre düzenlenir; burada eksen yukarı kabul edildi).</li>
    <li>Bias: $b=(9{,}82+(-9{,}79))/2=+0{,}015$ m/s² ($\approx1{,}5$ mg).</li>
    <li>Ölçek: $1+s=(9{,}82-(-9{,}79))/(2\times9{,}80665)=19{,}61/19{,}6133=0{,}99983$; yani ölçek hatası $-170$ ppm.</li>
    <li>Aynı hesap x ve y eksenleri için de yapıldığında altı ölçümle üç bias ve üç ölçek katsayısı elde edilir; katsayılar sıcaklık tablolarıyla birlikte yazılıma alınır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Allan varyansını sıradan standart sapmayla karıştırmak ve veri sayfasındaki “bias instability (°/h)” değerini doğrudan “1 saatte oluşan hata” sanmak. Bias kararsızlığı uzun süreli ortalama biasın dalgalanmasıdır; kısa vadeli hatayı ARW belirler. Ayrıca gürültü yoğunluğu (°/s/√Hz) ile ARW (°/√h) arasındaki 60 çarpanını atlamak, ARW’yi 60 kat küçük hesaplamaya yol açar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Kalibrasyonu laboratuvardan sahaya taşırken: (1) ölçümleri çalışma sıcaklığına ulaştıktan sonra alın (en az 5–10 dk bekleme), (2) sensörü sabitleyen vida torkunu ve titreşim yalıtımını kaydedin — söküp takmak eksen kaçıklığını değiştirir, (3) kalibrasyon artıklarını (residual) dağılım grafiğiyle kontrol edin; sistematik eğri varsa model yetersizdir, (4) jiroskop durgun kaydını en az birkaç saat tutup Allan eğrisini çıkarın; eğri minimumu hangi süre boyunca entegrasyona güvenilebileceğini söyler.
</div>

<h3>Kaynaklar</h3>
<ul>
  <li>IEEE Std 952-1997 ve IEEE Std 1293-1998 (jiroskop ve ivmeölçer test standartları).</li>
  <li>D. W. Allan, “Statistics of Atomic Frequency Standards”, <em>Proceedings of the IEEE</em>, 54(2):221–230, 1966.</li>
  <li>P. D. Groves, <em>Principles of GNSS, Inertial, and Multisensor Integrated Navigation Systems</em>, bölüm 5, Artech House, 2013.</li>
  <li>Analog Devices, <em>AN-1291: Inertial Sensor Calibration and Allan Variance</em>, uygulama notu.</li>
</ul>
`;
