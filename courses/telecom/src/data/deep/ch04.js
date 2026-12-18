export default String.raw`
<h3>Örnekleme: zamandaki sürekliliği kesmek</h3>
<p>Nyquist–Shannon örnekleme teoremi: en yüksek frekansı <span class="inline-math">$f_m$</span> olan bant sınırlı bir sinyal, <span class="inline-math">$f_s &gt; 2f_m$</span> koşuluyla alınan örneklerinden kusursuz geri kazanılabilir. Eşitlik durumu (<span class="inline-math">$f_s=2f_m$</span>) ideal filtreler gerektirdiği için pratikte tehlikelidir; bu yüzden her zaman koruma payı bırakılır.</p>

<div class="fcard">
  <span class="flabel">NYQUIST & ALIASING</span>
  <div class="fmath">$$f_s > 2f_m,\qquad f_{\text{alias}} = \left|f - k f_s\right|_{\min},\qquad f_s = 8000\ \text{Hz}\Rightarrow f_m^{\max}=4000\ \text{Hz}$$</div>
  <p>Örnekleme frekansının katları etrafında spektrumun kopyaları oluşur. Kopyalar üst üste binerse yüksek frekanslar <span class="inline-math">$f_s$</span>’ye katlanarak düşük frekans gibi görünür: <strong>aliasing</strong>. 1 kHz’lik bir ton 1,5 kHz ile örneklenirse 500 Hz’lik sahte bir ton duyulur. Çözüm: örneklemeden önce analog <strong>anti-aliasing alçak geçiren filtre</strong> ve yeterli örnekleme hızı.</p>
</div>

<h3>Kuantizasyon: genlikteki sürekliliği kesmek</h3>
<p><span class="inline-math">$B$</span> bitlik bir kuantizör <span class="inline-math">$2^B$</span> seviye kullanır. Adım büyüklüğü tam ölçek aralığı <span class="inline-math">$V_{FS}$</span> için <span class="inline-math">$\Delta = V_{FS}/2^B$</span>’dir. Hata en fazla <span class="inline-math">$\pm\Delta/2$</span> olur; hata yaklaşık düzgün dağılımlıysa gücü <span class="inline-math">$\Delta^2/12$</span>’dir. Tam ölçekli sinüzoid için:</p>

<div class="fcard">
  <span class="flabel">SQNR (TAM ÖLÇEKLİ SİNÜZOİD)</span>
  <div class="fmath">$$\mathrm{SQNR_{dB}} \approx 6{,}02\,B + 1{,}76\ \text{dB},\qquad \text{her ek bit } \approx +6\ \text{dB}$$</div>
  <p>8 bit → 49,9 dB; 12 bit → 74,0 dB; 16 bit → 98,1 dB; 24 bit → 146,3 dB. Bu bağıntı tam ölçekli sinüs içindir; sinyal seviyesi düştükçe SQNR da düşer (her 6 dB seviye kaybı ~6 dB SQNR kaybı).</p>
</div>

<h3>PCM ve companding</h3>
<p><strong>Darbe kod modülasyonu (PCM)</strong> = örnekle + kuantize et + ikili koda yaz. Standart dar bant telefon için:</p>
<div class="fcard">
  <span class="flabel">DS0 — SAYISAL SES KANALI</span>
  <div class="fmath">$$R_b = f_s \times B = 8000\ \text{örnek/s} \times 8\ \text{bit/örnek} = 64\ \text{kbit/s}$$</div>
  <p><strong>Companding</strong> (sıkıştırma + genişletme), kuantizasyon basamaklarını logaritmik biçimde dağıtır: küçük genliklerde ince, büyük genliklerde kaba basamaklar. Avrupa ve Türkiye’de <strong>A-law</strong> (13 doğru parçası), Kuzey Amerika ve Japonya’da <strong>μ-law</strong> (15 parça) kullanılır. 8 bitlik kod, konuşma için ~12–14 bitlik doğrusal kuantizasyon benzeri dinamik aralık sağlar. PCM’in temel patentleri Alec Reeves’e (1937/1938 başvuruları) dayanır; ticari sayısal telefon 1960’larda T1 ile başladı.</p>
</div>

<h3>T1, E1 ve zaman bölmeli çoklama (TDM)</h3>
<p>FDM aynı kabloyu <em>frekansta</em> dilimler; TDM ise <em>zamanda</em>. Her kanal kendi örneğini kısa bir zaman dilimine yazar; çerçeve içinde kanallar sırayla dizilir, alıcı her dilimi doğru kanala yönlendirir.</p>

<div class="fcard">
  <span class="flabel">T1 / DS1 ÇERÇEVESİ</span>
  <div class="fmath">$$8000\ \text{çerçeve/s}\;\Rightarrow\;T_f=\frac{1}{8000}=125\ \mu\text{s}$$$$1\ \text{bit çerçeveleme} + 24\times 8\ \text{bit} = 193\ \text{bit}\;\Rightarrow\;193\times8000 = 1{,}544\ \text{Mbit/s}$$</div>
  <p>Kuzey Amerika’da 24 kanal (DS0) bir T1/DS1 hattı oluşturur. Avrupa standardı <strong>E1</strong>’de 32 zaman dilimi vardır: 30 ses + 1 çerçeveleme + 1 sinyalleşme; hız <span class="inline-math">$32\times64\ \text{kbit/s}=2{,}048\ \text{Mbit/s}$</span>’dir. Türkiye’deki klasik sayısal telefon omurgası E1 ve üzerindeki PDH/SDH hiyerarşisine dayanır.</p>
</div>

<p><strong>PDH → SDH/SONET:</strong> Plesiyokron dijital hiyerarşi (PDH) T1/E1’leri T2/E2, T3/E3 gibi seviyelerde birleştirir; ancak her seviyede farklı hızlar ve çoklama yöntemleri vardır. Senkron dijital hiyerarşi (SDH, Avrupa/ITU) ve SONET (Kuzey Amerika) ortak bir saatten senkron çerçeveler kullanır: STM-1 <span class="inline-math">$155{,}52\ \text{Mbit/s}$</span>, STM-4 <span class="inline-math">$622{,}08\ \text{Mbit/s}$</span>, STM-16 <span class="inline-math">$2{,}488\ \text{Gbit/s}$</span>, STM-64 <span class="inline-math">$9{,}953\ \text{Gbit/s}$</span> (OC-192). Bu çerçeveler doğrudan fiber üzerinden optik taşıyıcıyla (Bölüm 8) taşınır ve modern IP/MPLS ile Ethernet omurgalarının atasıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek: E1’de kaç ses kanalı ve neden 2,048 Mbit/s?</h4>
  <ol>
    <li>Bir konuşma kanalı: <span class="inline-math">$8000\ \text{Hz}\times8\ \text{bit}=64\ \text{kbit/s}$</span>.</li>
    <li>E1 çerçevesi 32 zaman dilimi × 8 bit = 256 bit; saniyede 8000 çerçeve → <span class="inline-math">$256\times8000=2{,}048\ \text{Mbit/s}$</span>.</li>
    <li>32 dilimin 30’u konuşmaya ayrılır: <span class="inline-math">$30\times64=1{,}920\ \text{kbit/s}$</span> faydalı ses; kalan 128 kbit/s çerçeveleme ve sinyalleşmedir.</li>
    <li>T1’de ise <span class="inline-math">$193\times8000=1{,}544\ \text{Mbit/s}$</span>; 24 kanalın tamamı ses taşır, senkronizasyon tek bir çerçeveleme bitiyle yapılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “Dijital ses kesintisizdir” yanıltıcıdır: örnekler ve basamaklar arasında süreksizlik vardır; iyi tasarlanmış sistemde bu fark duyulmaz. “Daha yüksek örnekleme hızı her zaman daha iyi sestir” de eksiktir: bant sınırlıysa fayda sınırlıdır, bit derinliği ve dönüştürücü kalitesi de belirleyicidir. “Aliasing yazılımla tamamen düzeltilebilir” yanlıştır; katlanan bileşenler orijinal sinyalden ayrılamaz — örneklemeden önce analog filtre şarttır. Ayrıca 64 kbit/s PCM ses için standarttır, ama müzik yayını için yetersizdir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir ses hattında “sayısal” sorun araştırırken önce seviyeyi ölçün: PCM hatları belirli bir dBm0 seviyesinde çalışır; aşırı yüklenen kodlayıcı tepe kırpılmasına, çok düşük seviye ise kuantizasyon gürültüsüne yol açar. E1/T1 hatlarında çerçeve senkronizasyon kaybı, hiza kayması (slip) ve CRC hataları tipik arıza göstergeleridir.
</div>
`;
