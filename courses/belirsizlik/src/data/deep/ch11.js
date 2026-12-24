export default String.raw`
<h3>Üstten alta (Top-Down) RSS hata bütçesi dağıtımı</h3>
<p>Sistem mühendisliğinde hata bütçesi iki yönlü çalışır: <strong>alttan üste</strong> (mevcut alt sistem sigmalarından toplam 3σ’yı hesaplama) ve <strong>üstten alta</strong> (tepedeki sistem 3σ hedefinden alt sistemlere 1σ payı dağıtma). Dağıtım her zaman standart sapma değil <strong>varyans (<span class="inline-math">$\sigma^2$</span>)</strong> üzerinden yapılır:</p>

<div class="fcard">
  <span class="flabel">ÜSTTEN ALTA VARYANS PAYLAŞIMI VE SİSTEM MARJI</span>
  <div class="fmath">$$\sigma_{\text{hedef}}^2 = \sigma_{\text{marj}}^2 + \sum_{i=1}^{n} \sigma_i^2, \qquad \sigma_i = \sigma_{\text{hedef}}\sqrt{w_i} \quad \left(\sum w_i + w_{\text{marj}} = 1\right)$$</div>
  <p>Olgunlaşmamış ön tasarım aşamalarında toplam varyansın genellikle <span class="inline-math">$\%10\text{–}\%20$</span>’si “büyüme/bilinmeyen payı” (<em>engineering margin</em>) olarak ayrılır; aksi hâlde tek bir alt sistemdeki küçük bir sapma tüm bütçeyi patlatır.</p>
</div>

<h3>Duyarlılık analizi ve Pareto kaldıracı</h3>
<p>Bir <span class="inline-math">$\sigma_i$</span> parametresini oransal olarak <span class="inline-math">$\delta$</span> kadar iyileştirdiğinizde toplam standart sapmadaki oransal kazanç doğrudan o bileşenin varyans payına (<span class="inline-math">$w_i$</span>) eşittir:</p>
<div class="fcard">
  <span class="flabel">ESNEKLİK (ELASTİSİTE) VE PARETO KALDIRACI</span>
  <div class="fmath">$$\frac{\partial \ln \sigma_{\text{top}}}{\partial \ln \sigma_i} = \frac{\sigma_i}{\sigma_{\text{top}}}\cdot\frac{\partial \sigma_{\text{top}}}{\partial \sigma_i} = \frac{\sigma_i^2}{\sigma_{\text{top}}^2} = w_i$$</div>
  <p>Örneğin <span class="inline-math">$w_1 = 0{,}64$</span> olan bir kalemi <span class="inline-math">$\%10$</span> iyileştirmek toplam belirsizliği <span class="inline-math">$\%6{,}4$</span> küçültürken, <span class="inline-math">$w_4 = 0{,}04$</span> olan bir kalemi <span class="inline-math">$\%10$</span> iyileştirmek toplamı yalnızca <span class="inline-math">$\%0{,}4$</span> değiştirir (16 kat fark!).</p>
</div>

<h3>Kara kutu arayüz isterleri (TİD) nasıl yazılır?</h3>
<p>İki alt sistem arasındaki Teknik İster Dokümanı (TİD / ICD) <strong>kara kutu</strong> ilkesine uymalıdır: bir tarafın iç tasarım ayrıntılarını (örneğin arayıcı FOV açısını, iç filtre yapısını veya kontrol mimarisini) öbür tarafa sızdırmadan, yalnızca <em>arayüz sınırında ölçülebilen</em> girdi kalitesini tanımlar. Eksiksiz bir konum/iz arayüz isteri şu 6 öğeyi içermelidir:</p>
<ol>
  <li><strong>İstatistiksel tanım:</strong> <span class="inline-math">$1\sigma$</span> (RMS), CEP, R95 veya %99,73 (3σ) olduğu açıkça yazılır; “maksimum” gibi tanımsız sözcükler kullanılmaz.</li>
  <li><strong>Koordinat eksen takımı ve boyut:</strong> 1B radyal, 1B çapraz, 2B yatay (NED/ENU) veya 3B küresel (ECEF).</li>
  <li><strong>Çalışma zarfı:</strong> Menzil aralığı, AESA tarama açısı (örn. <span class="inline-math">$\pm 45^\circ$</span>), irtifa ve hedef dinamiği (düz uçuş / manevra sınırı).</li>
  <li><strong>Kararlı hâl koşulu:</strong> İz başlatmadan en az kaç saniye/tarama sonra (steady-state) geçerli olduğu.</li>
  <li><strong>Zamanlama isterleri:</strong> Azami veri yaşı (<span class="inline-math">$\tau \le \dots\ \text{s}$</span>), en düşük güncelleme hızı (<span class="inline-math">$f_{\text{up}} \ge \dots\ \text{Hz}$</span>) ve zaman damgası doğruluğu.</li>
  <li><strong>Doğrulama yöntemi:</strong> Analiz, simülasyon veya saha testinde hangi referansla ve hangi örneklem büyüklüğüyle kabul edileceği.</li>
</ol>

<div class="worked">
  <h4>Çözümlü örnek 1: 300 m (3σ) sistem hedefinden alt sistem 1σ bütçesine iniş</h4>
  <ol>
    <li>Tepe hedef: <span class="inline-math">$3\sigma_{\text{hedef}} = 300\ \text{m} \Rightarrow \sigma_{\text{hedef}} = 100\ \text{m}$</span> (<span class="inline-math">$\sigma_{\text{hedef}}^2 = 10\,000\ \text{m}^2$</span>).</li>
    <li>Varyans payları: Radar izi %50 (<span class="inline-math">$5000\ \text{m}^2$</span>), INS %25 (<span class="inline-math">$2500\ \text{m}^2$</span>), Veri yaşı/manevra %15 (<span class="inline-math">$1500\ \text{m}^2$</span>), Sistem marjı %10 (<span class="inline-math">$1000\ \text{m}^2$</span>).</li>
    <li>Alt sistem 1σ isterleri: Radar <span class="inline-math">$\le 70{,}7\ \text{m}$</span>, INS <span class="inline-math">$\le 50{,}0\ \text{m}$</span>, Veri yaşı <span class="inline-math">$\le 38{,}7\ \text{m}$</span>, Marj <span class="inline-math">$= 31{,}6\ \text{m}$</span>.</li>
    <li>Kontrol: <span class="inline-math">$\sqrt{70{,}71^2 + 50^2 + 38{,}73^2 + 31{,}62^2} = \sqrt{10000} = 100{,}0\ \text{m}$</span>.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Bütçe aşımında Pareto temelli kurtarma planı</h4>
  <ol>
    <li>Mevcut prototipte <span class="inline-math">$\sigma_{\text{radar}} = 88\ \text{m}$</span>, <span class="inline-math">$\sigma_{\text{INS}} = 52\ \text{m}$</span>, <span class="inline-math">$\sigma_{\text{yaş}} = 40\ \text{m}$</span>, <span class="inline-math">$\sigma_{\text{kal}} = 15\ \text{m}$</span> → toplam <span class="inline-math">$\sigma = \sqrt{7744+2704+1600+225} = 110{,}8\ \text{m}$</span> (100 m bütçesi aşıldı!).</li>
    <li>Varyans payları: Radar %63,1, INS %22,0, Veri yaşı %13,0, Kalibrasyon %1,8.</li>
    <li>Kalibrasyonu yarıya indirmek toplamı yalnızca <span class="inline-math">$110{,}0\ \text{m}$</span> yapar (yetmez).</li>
    <li>Bunun yerine radar izini %20 iyileştirmek (<span class="inline-math">$88 \to 70{,}4\ \text{m}$</span>) + veri yaşını 0,5 s kısaltarak <span class="inline-math">$40 \to 30\ \text{m}$</span>’ye çekmek toplamı <span class="inline-math">$\sqrt{4956+2704+900+225} = 93{,}7\ \text{m}$</span>’ye indirir ve %12 marj bile bırakır!</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Kötü şartnameyi iyi kara kutu TİD maddesine dönüştürmek</h4>
  <ol>
    <li><em>Kötü madde:</em> “Radar, hedefi en fazla 60 m hatayla takip edecektir.” (Eksikler: istatistiksel ölçüt yok, eksen yok, menzil/tarama açısı yok, veri yaşı yok, kararlı hâl yok.)</li>
    <li><em>İyi kara kutu TİD maddesi:</em> “Sensör, 10–60 km menzil ve <span class="inline-math">$\pm 45^\circ$</span> yanca tarama zarfında, sabit hızlı hedefte iz yakalamadan 5 s sonra (kararlı hâl) 2B yatay konum hatasını <span class="inline-math">$\le 40\ \text{m}$</span> (1σ RMS), hız hatasını <span class="inline-math">$\le 2{,}5\ \text{m/s}$</span> (1σ), veri yaşını <span class="inline-math">$\le 0{,}4\ \text{s}$</span> ve güncelleme hızını <span class="inline-math">$\ge 2\ \text{Hz}$</span> olarak sağlayacaktır.”</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Alt sistemlere bütçe dağıtırken her ekibe “ne olur ne olmaz” diye gizli ek emniyet katsayısı koymak (<em>double-counting margin</em>), sistemin gereksiz yere aşırı pahalı ve ağır tasarlanmasına yol açar. Marj tek bir merkezi satırda şeffaf biçimde tutulmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> <em>INCOSE Systems Engineering Handbook</em> ve <em>NASA Systems Engineering Handbook (SP-2016-6105)</em>, teknik performans ölçütlerinin (TPM) proje boyunca bir “hata bütçesi defteri” olarak izlenmesini ve tasarım olgunlaştıkça ayrılan marjın adım adım serbest bırakılmasını önerir.
</div>
`;
