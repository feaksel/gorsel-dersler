export default String.raw`
<h3>Tam iç yansıma ve sayısal açıklık</h3>
<p>Fiber, <span class="inline-math">$n_1$</span> kırılma indisli <strong>çekirdek (core)</strong> ile ondan biraz düşük <span class="inline-math">$n_2$</span> indisli <strong>kılıf (cladding)</strong>dan oluşur. Snell yasası <span class="inline-math">$n_1\sin\theta_1=n_2\sin\theta_2$</span>’ye göre, çekirdekten kılıfa geçmek isteyen ışık gelme açısı <span class="inline-math">$\theta_c=\arcsin(n_2/n_1)$</span> kritik açısını aştığında kırılamaz ve tamamen geri yansır: <strong>tam iç yansıma (TIR)</strong>. Işık, kılıfın içine “kaçmadan” çekirdek boyunca zikzak çizerek ilerler.</p>

<div class="fcard">
  <span class="flabel">SAYISAL AÇIKLIK & KABUL KONİSİ</span>
  <div class="fmath">$$\mathrm{NA}=\sqrt{n_1^2-n_2^2},\qquad \theta_a=\arcsin(\mathrm{NA})\quad(\text{hava})$$</div>
  <p>NA, fiberin ucuna havadan bakıldığında ışığı kabul edebileceği yarım açının sinüsüdür. Tipik tek modlu fiberde <span class="inline-math">$\mathrm{NA}\approx0{,}10$</span>–<span class="inline-math">$0{,}14$</span>, çok modluda <span class="inline-math">$\approx0{,}20$</span> civarındadır. NA büyükse ışık daha geniş açıyla girer ve bağlantı toleransı artar, ama birden çok mod uyarılır; tek mod isteniyorsa çekirdek çapı ve NA küçük tutulur. Çekirdek/kılıf çapları: tek mod <span class="inline-math">$\approx9/125\ \mu\text{m}$</span>, çok mod <span class="inline-math">$50/125$</span> veya <span class="inline-math">$62{,}5/125\ \mu\text{m}$</span>.</p>
</div>

<h3>Mod, dispersiyon ve zayıflama</h3>
<p><strong>Çok modlu fiber (MMF):</strong> Geniş çekirdekte farklı açılardaki ışınlar farklı modlar olarak ilerler. Yol uzunlukları farklı olduğundan aynı anda çıkan darbe, çıkışta zamanda yayılır: <strong>modal dispersiyon</strong>. Kademeli (graded-index) kırılma indisi, dış bölgelerde ışığı daha hızlı yayarak bu farkı azaltır. MMF, 850 nm’de VCSEL lazerlerle veri merkezi ve kampüs bağlantılarında (OM3/OM4/OM5, 100–400 m) ucuz ve pratiktir.</p>
<p><strong>Tek modlu fiber (SMF):</strong> <span class="inline-math">$\approx9\ \mu\text{m}$</span> çekirdekte yalnızca temel mod yayılır; uzun mesafe ve yüksek hızın standardıdır (G.652 vb.). İki başlıca bozulma kalmıştır: <strong>kromatik dispersiyon (CD)</strong> — farklı dalga boyları farklı grup hızlarıyla ilerler; ve <strong>kutuplama modu dispersiyonu (PMD)</strong> — iki dik polarizasyonun hızlarındaki rastgele fark. 1310 nm civarında CD sıfıra yakındır; 1550 nm’de en düşük zayıflama vardır, bu yüzden uzun mesafede CD ya optik eşitleyiciyle ya da eşevreli DSP ile telafi edilir.</p>

<table>
  <thead><tr><th>Pencere</th><th>Kullanım</th><th>Tipik zayıflama</th></tr></thead>
  <tbody>
    <tr><td>850 nm</td><td>MMF, kısa mesafe, VCSEL</td><td>~3 dB/km (MMF)</td></tr>
    <tr><td>1310 nm (O bandı)</td><td>SMF, düşük dispersiyon, erişim/metro</td><td>~0,33–0,35 dB/km</td></tr>
    <tr><td>1550 nm (C bandı)</td><td>SMF, uzun mesafe, EDFA, DWDM</td><td>~0,18–0,22 dB/km</td></tr>
    <tr><td>1625 nm civarı (L bandı)</td><td>C+L geniş bantlı WDM</td><td>~0,22 dB/km</td></tr>
  </tbody>
</table>

<p>Zayıflamanın iki temel nedeni <strong>Rayleigh saçılması</strong> (camdaki mikroskobik yoğunluk dalgalanmaları; <span class="inline-math">$\propto 1/\lambda^4$</span>) ve uzun dalga boylarındaki kızılötesi soğurumdur. Ayrıca makro bükülme ve mikro bükülme (<span class="inline-math">$\lambda$</span> mertebesindeki yüzey pürüzleri) ışığı çekirdekten kaçırabilir; bükülmeye duyarlı fiber (G.657) dar köşelerde kullanılır. Fiberin gecikmesi <span class="inline-math">$t=L\,n_g/c$</span>; tipik <span class="inline-math">$n_g\approx1{,}47$</span> ile <span class="inline-math">$\approx4{,}9\ \mu\text{s/km}$</span>’dir.</p>

<div class="worked">
  <h4>Çözümlü örnek: fiber bütçesi</h4>
  <ol>
    <li>100 km SMF, 1550 nm, zayıflama 0,2 dB/km → hat kaybı <span class="inline-math">$20\ \text{dB}$</span>.</li>
    <li>4 adet füzyon ekleme × 0,05 dB = 0,2 dB; 2 konnektör × 0,3 dB = 0,6 dB; toplam ≈ 20,8 dB.</li>
    <li>Verici çıkışı +2 dBm, alıcı duyarlılığı −28 dBm ise bütçe <span class="inline-math">$2-(-28)=30\ \text{dB}$</span>’dir.</li>
    <li>Kalan pay: <span class="inline-math">$30-20{,}8=9{,}2\ \text{dB}$</span>; yaşlanma, sıcaklık ve onarım için rahat bir sistem marjı kalır. Aynı hattı EDFA ile yükseltmek zayıflamayı yok etmez, yalnızca OSNR’yi koruyarak güç seviyesini geri kazandırır.</li>
  </ol>
</div>

<h3>Vericiler, alıcılar ve eşevreli optik</h3>
<p><strong>Doğrudan algılama (IM-DD):</strong> Verici lazeri (DFB, EML veya MMF’de VCSEL) aç-kapa ya da PAM4 sürer; alıcı PIN veya APD fotodiyot gelen optik gücü akıma çevirir. PIN’in yanıtı <span class="inline-math">$R\approx0{,}8$</span>–<span class="inline-math">$1\ \text{A/W}$</span>’dır; APD iç çarpma kazancıyla daha düşük güçte çalışabilir ama ek gürültü ve yüksek gerilim ister. Duyarlılık tipik olarak −20 ile −28 dBm arasındadır.</p>
<p><strong>Eşevreli optik:</strong> 100G ve üzeri uzun mesafe / metro taşıyıcılarda ışığın genliği, fazı ve polarizasyonu birlikte kullanılır. Verici <strong>DP-QAM</strong> (dual-polarization QAM: iki polarizasyon × I/Q) sembolleri üretir. Alıcıda yerel osilatör (LO) lazeri, 90° optik karıştırıcı ve dengeli fotodiyot çiftleri sinyalin I ve Q bileşenlerini her iki polarizasyonda da seçer; yüksek hızlı ADC’lerden sonra CMOS DSP, taşıyıcı frekansı/fazı geri kazanımı, polarizasyon ayrıştırma, kromatik dispersiyon ve PMD eşitlemesini yazılımla yapar. Bu sayede 400G, 800G ve 1,6T dalga boyu hızları tek bir lazer çiftinde mümkün olur.</p>

<h3>EDFA, WDM ve dalga boyu planı</h3>
<div class="fcard">
  <span class="flabel">EDFA & DWDM KAPASİTESİ</span>
  <div class="fmath">$$C_{\text{fiber}}\approx N_\lambda \times R_\lambda,\qquad 80\times400\ \text{Gbit/s}=32\ \text{Tbit/s}\ \text{(C bandı, 50 GHz ızgara)}$$</div>
  <p><strong>EDFA:</strong> Erbiyum katkılı fiber, 980 veya 1480 nm pompa lazerleriyle uyarılır; 1530–1565 nm arasındaki (C bandı, ~4 THz) sinyalleri doğrudan fotonik olarak yükseltir. Gürültü sayısı tipik 4–6 dB’dir; eklenen kendiliğinden yayılan ışıma (ASE) zincir boyunca birikir, bu yüzden OSNR yönetimi kritik olur. <strong>Raman yükseltme</strong> fiberin kendisinde, pompa ile sinyal arasındaki frekans farkı kadar kaydırılmış saçılmayla dağıtık kazanç sağlar. <strong>WDM:</strong> ITU-T G.694.1 frekans ızgarası (193,1 THz referans, 100 veya 50 GHz aralık) üzerinde her dalga boyu bağımsız bir kanaldır. C bandında 50 GHz aralıkla ~80 yuva vardır; C+L bantlarıyla iki katına yakın bant ve daha yüksek kapasite elde edilir. <strong>ROADM</strong> (yeniden yapılandırılabilir optik ekle/çıkar çoğullayıcı) her dalga boyunu optik alanda yönlendirmeye, eklemeye veya çıkarmaya izin verir. Doğrusal olmayan etkiler (Kerr, dört dalga karışması) yüksek güçte kapasiteyi sınırlar; bu yüzden “sınırsız fiber kapasitesi” söylemi yanıltıcıdır.</p>
</div>

<h3>PON: fiberi eve kadar getirmek</h3>
<p><strong>PON (pasif optik ağ):</strong> Merkezde <strong>OLT</strong>, dağıtım ağında güç gerektirmeyen pasif <strong>bölücüler</strong> (1:32, 1:64), evde <strong>ONT/ONU</strong> bulunur. Aşağı yön (1490 nm) TDM yayınıdır; her ONT kendi zaman dilimini seçer, diğerlerinin verisi şifreli olduğu için dinleyemez. Yukarı yön (1310 nm) TDMA’dır: ONT’ler kendilerine verilen zaman diliminde patlamalı (burst) gönderir; OLT lazerlerin güç seviyelerini ve varış zamanlarını ayarlar. RF video overlay 1550 nm ile eklenebilir.</p>
<table>
  <thead><tr><th>PON standardı</th><th>Aşağı / Yukarı</th><th>Not</th></tr></thead>
  <tbody>
    <tr><td>GPON (G.984)</td><td>2,488 / 1,244 Gbit/s</td><td>Yaygın FTTH, 1:32–1:64</td></tr>
    <tr><td>XGS-PON (G.9807.1)</td><td>10 / 10 Gbit/s</td><td>Simetrik 10G, GPON ile dalga boyu uyumlu</td></tr>
    <tr><td>NG-PON2 (G.989)</td><td>~40 Gbit/s (4×10G TWDM)</td><td>Çoklu dalga boyu, dalga boyu hareketliliği</td></tr>
  </tbody>
</table>

<h3>Denizaltı kabloları ve gezegen ölçeği</h3>
<p>Uluslararası veri trafiğinin neredeyse tamamı denizaltı fiber kablolarıyla taşınır (TeleGeography ve ITU verilerine göre dünya çapında ~1,5 milyon km’yi aşan kablo ağı). Tipik bir modern denizaltı kablosu 8–24 fiber çiftine sahiptir; her çift C+L bantlı DWDM ve eşevreli 400G/800G dalga boylarıyla onlarca Tbit/s taşır. Tekrarlayıcılar (optik yükselteçler) yaklaşık 60–100 km’de bir hatta seri olarak eklenir; güç kablodan DC olarak beslenir. Kıtalar arası gecikme ışık hızı ve camın kırılma indisiyle sınırlıdır: örneğin 10.000 km’lik bir rota tek yönlü en az <span class="inline-math">$\approx 50\ \text{ms}$</span> ekler. Kablo kesintilerinin başlıca nedenleri balıkçılık ağları/çapalar, ankrajlar ve deniz tabanı heyelanlarıdır; onarım gemilerle haftalar sürebilir. Bu yüzden omurga ağları farklı rotalarda yedeklilik (diversity) ile tasarlanır. Uydular bu omurganın yerine geçmez; kırsal, denizcilik ve afet senaryolarında tamamlayıcıdır.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “Fiber sınırsız kapasite taşır”: zayıflama, dispersiyon, ASE gürültüsü, doğrusal olmayan etkiler ve lazer/algılayıcı bant genişliği kapasiteyi sınırlar. “Fiberde ışık boşluktaki hızıyla gider”: camda <span class="inline-math">$c/n\approx2\times10^8\ \text{m/s}$</span>, yani ~%33 daha yavaştır. “Eşevreli optik yalnızca güç artırır”: kazancı güçten değil, faz/polarizasyon bilgisini ölçüp DSP ile bozulmaları tersine çevirmesinden gelir. “Tek modlu fiberde hiç dispersiyon yoktur”: modal dispersiyon yoktur; kromatik ve kutuplama modu dispersiyonu devam eder.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Fiber arızalarında OTDR (optik zaman alanı reflektometresi) kullanılır: kısa optik darbelerin Rayleigh saçılma izini ve yansımaları ölçerek ekleme noktalarını, bükülme kayıplarını, kopukluğu ve mesafeyi haritalar. Canlı hatta <span class="inline-math">$1550\ \text{nm}$</span>’deki yüksek güçlü sinyaller OTDR’ye ve göze zarar verebilir; ölçüm öncesi hat güvenliği ve uygun dalga boyu seçimi (canlı sistemde 1625 nm) kontrol edilmelidir.
</div>
`;
