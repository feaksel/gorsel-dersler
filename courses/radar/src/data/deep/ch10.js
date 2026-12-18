export default String.raw`
<h3>Tasarım akışı: gereksinimden donanıma</h3>
<ol>
  <li><strong>Görev ve tehdit analizi:</strong> Hangi hedefler (uçak, helikopter, İHA, seyir füzesi, balistik, küçük tekne)? Hangi RKA aralığı, hız, yükseklik, menzil? Hangi ortam (deniz, kara, kıyı, dağ, karıştırma)?</li>
  <li><strong>Kapsama ve zaman bütçesi:</strong> Hacim araması mı, ufuk hattı mı, çoklu hedef takibi mi? Hedef güncelleme süresi (örn. 2 sn) ve tepki süresi (örn. 5 sn) hedefleri belirler.</li>
  <li><strong>Bant ve anten boyutu:</strong> Bant; yağmur/atmosfer kaybı, anten açıklığı ve hüzme genişliği arasındaki ödünleşmedir. Deniz platformunda mümkün olan en büyük açıklık ve ağırlık sınırı bellidir.</li>
  <li><strong>Dalga biçimi ve işleme:</strong> Darbe genişliği, bant genişliği, PRF, CPI, darbe sayısı, Doppler çözünürlüğü, CFAR tipi.</li>
  <li><strong>Güç ve gürültü bütçesi:</strong> Radar denklemi ile istenen menzilde SNR; gerekli tepe/ortalama güç, gürültü figürü, kayıp payı.</li>
  <li><strong>Donanım ve termal:</strong> T/R modül sayısı ve gücü, soğutma kapasitesi, güç kaynağı, ağırlık/hacim, güvenilirlik (MTBF).</li>
  <li><strong>Doğrulama:</strong> Laboratuvar, yakın alan/uzak alan testi, çevresel testler, saha ve deniz kabul testleri.</li>
</ol>

<h3>Dalga biçimi ödünleşmeleri</h3>
<table style="width:100%;border-collapse:collapse;font-size:12.5px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Dalga biçimi / rejim</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Güçlü yönü</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Zayıf yönü</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Basit darbe, düşük PRF</td><td style="padding:6px 8px">Basit, belirsizsiz menzil</td><td style="padding:6px 8px">Düşük enerji, zayıf Doppler</td><td style="padding:6px 8px">Uzun menzil arama, yüzey radarı</td></tr>
    <tr><td style="padding:6px 8px">LFM chirp</td><td style="padding:6px 8px">Yüksek enerji + yüksek çözünürlük</td><td style="padding:6px 8px">Daha karmaşık işleme, yan loblar</td><td style="padding:6px 8px">Hemen her modern radar</td></tr>
    <tr><td style="padding:6px 8px">Orta PRF + MTD</td><td style="padding:6px 8px">Menzil ve hız dengesi</td><td style="padding:6px 8px">Kısmi belirsizlik, çözümleme gerekir</td><td style="padding:6px 8px">Çok fonksiyonlu arama-takip (gemi AESA)</td></tr>
    <tr><td style="padding:6px 8px">Yüksek PRF (pulse Doppler)</td><td style="padding:6px 8px">Alçak hızlı hedef, clutter bastırma</td><td style="padding:6px 8px">Menzil belirsizliği, tutulma</td><td style="padding:6px 8px">Hava-hava radarı, füze arayıcı, sea-skimmer</td></tr>
    <tr><td style="padding:6px 8px">FMCW</td><td style="padding:6px 8px">Düşük tepe gücü, LPI, yüksek çözünürlük</td><td style="padding:6px 8px">Kısa/orta menzil, izolasyon sınırları</td><td style="padding:6px 8px">Navigasyon/yüzey LPI (ALPER 100-N)</td></tr>
    <tr><td style="padding:6px 8px">Faz kodlu (Barker, m-seq, P4)</td><td style="padding:6px 8px">Düşük yan lob, düşük olasılıklı yakalama</td><td style="padding:6px 8px">Doppler kaymasına hassasiyet (kod tasarımına bağlı)</td><td style="padding:6px 8px">LPI, düşük PRF sıkıştırma</td></tr>
  </tbody>
</table>

<h3>Sayısal örnek: bütçeyi kurmak</h3>
<div class="worked">
  <h4>X-bandı radar: 50 km’de 13 dB SNR için ne gerekir?</h4>
  <ol>
    <li>Parametreler: <span class="inline-math">$f=9{,}5\ \text{GHz}$</span>, <span class="inline-math">$\lambda=0{,}03156\ \text{m}$</span>, <span class="inline-math">$G=40\ \text{dBi}$</span>, <span class="inline-math">$\sigma=5\ \text{m}^2$</span>, <span class="inline-math">$B=10\ \text{MHz}$</span>, <span class="inline-math">$F=3\ \text{dB}$</span>, <span class="inline-math">$L=8\ \text{dB}$</span>, hedef <span class="inline-math">$R=50\ \text{km}$</span>.</li>
    <li>Daha önceki hesapta 100 kW tepe güçle 50 km’de SNR = 9,04 dB bulmuştuk. Bu, 13 dB eşiğinin 3,96 dB altındadır.</li>
    <li>Menzil formülüyle: <span class="inline-math">$R_{\max}=50\times10^{-3{,}96/40}=50\times0{,}796\approx39{,}8\ \text{km}$</span>.</li>
    <li>50 km’de 13 dB’ye ulaşmak için gücü <span class="inline-math">$10^{3{,}96/10}\approx2{,}49$</span> kat artırmak gerekir: tepe güç ~249 kW. Ya da anten kazancını <span class="inline-math">$\sqrt{2{,}49}=1{,}58$</span> kat (dB olarak +2 dB, yani 42 dBi) artırmak yeterlidir.</li>
    <li>Alternatif: 4 darbe koherent entegre etmek +6 dB kazanç verir; o zaman 100 kW ile 50 km’de SNR ≈ 15 dB olur (kayıplar ve entegrasyon verimi ihmal edilirse).</li>
  </ol>
</div>
<p>Bu örnek, radar tasarımının neden bir “denge oyunu” olduğunu gösterir: güç mü, anten mi, entegrasyon süresi mi, yoksa daha düşük gürültülü alıcı mı? Her seçeneğin maliyet, ağırlık, ısı, zaman ve karmaşıklık bedeli vardır.</p>

<h3>AESA boyutlandırma</h3>
<p>Dikdörtgen <span class="inline-math">$L_x\times L_y$</span> açıklıklı bir düzlemsel dizide <span class="inline-math">$d\approx\lambda/2$</span> aralıkla eleman sayısı <span class="inline-math">$N\approx(L_x/d)(L_y/d)\approx4L_xL_y/\lambda^2$</span>’dir. Yaklaşık kazanç <span class="inline-math">$G\approx\eta N$</span> ve hüzme genişlikleri <span class="inline-math">$\theta_x\approx0{,}886\lambda/L_x$</span>, <span class="inline-math">$\theta_y\approx0{,}886\lambda/L_y$</span>’dir. Toplam tepe RF gücü <span class="inline-math">$P_t\approx N P_{\text{mod}}$</span>, ortalama güç <span class="inline-math">$P_{\text{ort}}=P_t D_{\text{duty}}$</span>; DC girişi <span class="inline-math">$P_{\text{DC}}=P_{\text{ort}}/\eta_{\text{PA}}$</span> ve atık ısı <span class="inline-math">$Q\approx P_{\text{DC}}-P_{\text{ort}}$</span>’tir.</p>
<div class="worked">
  <h4>S-bandı 1 m × 1 m dizi</h4>
  <ol>
    <li><span class="inline-math">$f=3\ \text{GHz}$</span>, <span class="inline-math">$\lambda=0{,}1\ \text{m}$</span>, <span class="inline-math">$d=0{,}05\ \text{m}$</span> → <span class="inline-math">$N=20\times20=400$</span>.</li>
    <li>Hüzme: <span class="inline-math">$0{,}886\times0{,}1/1=0{,}0886\ \text{rad}\approx5{,}1^\circ$</span> (her iki eksende).</li>
    <li>10 W/modül → 4 kW tepe; %10 görev döngüsü → 400 W ortalama RF; verim %35 → DC ≈ 1,14 kW; ısı ≈ 743 W.</li>
    <li>%5 modül arızası: kazanç kaybı <span class="inline-math">$10\log_{10}(0{,}95)=-0{,}22\ \text{dB}$</span>, menzil kaybı ≈ %1,3.</li>
    <li>60° taramada kazanç <span class="inline-math">$\cos60^\circ=0{,}5$</span> → −3 dB tarama kaybı; menzil <span class="inline-math">$\approx2^{-3/40}\approx0{,}95$</span> kat (yaklaşık %5 azalır).</li>
  </ol>
</div>

<h3>Test, kalibrasyon ve kalifikasyon</h3>
<ul>
  <li><strong>Anten ve T/R testi:</strong> Yakın alan ölçümü + NF-FF dönüşümü; modül genlik/faz karakterizasyonu; sıcaklıkla kalibrasyon tabloları; sızıntı ve izolasyon ölçümleri.</li>
  <li><strong>Çevresel testler:</strong> MIL-STD-810 tarzı titreşim, darbe, sıcaklık, nem, tuzlu sis, toz; EMC/EMI (MIL-STD-461); yüksek irtifa/düşük basınç (hava radarları).</li>
  <li><strong>Performans testleri:</strong> Menzil, açı doğruluğu, çözünürlük, yan lob seviyesi, tespit ve yanlış alarm eğrileri, iz sürekliliği; hedef simülatörleri ve uçan hedefler.</li>
  <li><strong>EMCON/EW testleri:</strong> Karıştırma altında menzil kaybı, yan lob bastırma, adaptif boşluk, frekans atlama.</li>
  <li><strong>Entegrasyon ve kabul:</strong> Gemi/araç üzerinde titreşim, elektromanyetik uyumluluk, savaş yönetim sistemiyle iz alışverişi, silah sistemleriyle atış kontrol testleri; deniz kabul testleri (SAT).</li>
</ul>
<p><strong>Güvenilirlik:</strong> MTBF (ortalama arıza aralığı) ve MTTR (ortalama onarım süresi) sahada kullanılabilirliği belirler: <span class="inline-math">$A=\mathrm{MTBF}/(\mathrm{MTBF}+\mathrm{MTTR})$</span>. ALP 300-G için üretici 3000 saat MTBCF, %99,9 kullanılabilirlik ve 30 dakika MTTR beyan eder. AESA modüllerinde zarif bozulma ve yerinde değiştirilebilir birimler bu değerleri yukarı çeker.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “Simülasyon doğruysa saha da doğrudur” yanılgısı: model; multipath, clutter, sıcaklık, gemi hareketi ve karıştırma gibi gerçek hayat etkilerini eksik temsil edebilir. “Daha büyük anten her zaman daha iyi” de yanıltıcıdır: şartnamelerdeki ağırlık, hacim, RCS ve soğutma sınırları belirleyicidir. “İz sayısı yüksek olan radar daha iyidir” yanıltıcıdır: asıl mesele o izlerin doğrulukla ve süreklilikle güncellenmesidir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Laboratuvar testlerini saha koşullarına bağlamadan önce kalibrasyon tablolarının sürüm kontrolünü yapın. Deniz kabul testlerinde farklı deniz durumları, hava sıcaklıkları, karıştırma senaryoları ve arıza modları (modül kapatma) ayrı ayrı kayıt altına alınır. Performans düşüşü çoğu zaman arızalı bir modülden değil, yanlış güncellenmiş bir kalibrasyon dosyasından kaynaklanır.
</div>
`;
