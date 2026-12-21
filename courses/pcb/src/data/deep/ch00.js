export default String.raw`
<h3>Çıplak karttan ölçülebilir geometriye</h3>
<p>Bir baskılı devre kartına ilk bakışta gördüğünüz şey genellikle yeşil bir levhadır; oysa elektronik tasarımın dili bu yüzeyin altında milimetre, mikron ve mil cinsinden konuşur. Kartın mekanik taşıyıcısı <strong>substrat</strong>tır: cam elyafı dokuması epoksi reçineyle doyurulup sertleştirilmiştir. Üzerine yapıştırılan <strong>bakır folyo</strong> aşındırma veya kaplamayla izlere, pedlere ve düzlemlere bölünür. Bakırın üzerini örten <strong>lehim maskesi</strong> yalnızca lehimlenecek pedleri açıkta bırakır; en üstteki <strong>silkscreen</strong> ise bileşen konumlarını, polariteyi ve referans kodlarını insan gözüne okutur.</p>

<p>Bu dört katmanı tek bir kesitte düşünmek, tasarımın neden mekanik, kimyasal ve elektriksel kısıtların kesişimi olduğunu anlamayı sağlar. Lehim maskesi yanlış açılırsa ped oksitlenir; bakır çok ince kalırsa akım taşımaz; substrat kalınlığı yanlış seçilirse 50 Ω iz beklenmedik genişliğe çıkar.</p>

<div class="fcard">
  <span class="flabel">TEMEL İLİŞKİ — İZ DİRENCİ</span>
  <div class="fmath">$$R = \rho\,\frac{\ell}{w\cdot t}$$</div>
  <p>Burada <span class="inline-math">$\rho$</span> bakırın özdirenci (20 °C için <span class="inline-math">$1{,}72\times10^{-8}\;\Omega\cdot\text{m}$</span>), <span class="inline-math">$\ell$</span> iz uzunluğu, <span class="inline-math">$w$</span> iz genişliği ve <span class="inline-math">$t$</span> bakır kalınlığıdır. Dikdörtgen kesitin alanı <span class="inline-math">$w\cdot t$</span>’dir. Aynı ifadeyi <span class="inline-math">$w\cdot t = A$</span> diye yazdığımızda izin kesit alanının neden doğrudan akım ve ısıyla ilişkili olduğunu görürüz.</p>
</div>

<h3>Bakır kalınlığı: ounce, mikron ve kare direnci</h3>
<p>PCB’de bakır kalınlığı “ounce” (oz) ile anılır: 1 oz bakır, 1 ft² alana yayıldığında <span class="inline-math">$34{,}8\;\mu\text{m}$</span> (yaklaşık 35 µm) kalınlık verir; 2 oz ise 70 µm’dir. 1 oz bakırın kare başına direnci, kalınlık ve özdirençten doğrudan çıkar:</p>

<div class="fcard">
  <span class="flabel">BAKIR LEVHA DİRENCİ</span>
  <div class="fmath">$$R_\square = \frac{\rho}{t} = \frac{1{,}72\times10^{-8}}{35\times10^{-6}} \approx 0{,}49\;\text{m}\Omega/\text{kare}$$</div>
  <p>Bu sayı çok kullanışlıdır: 1 oz bakırda uzunluğu genişliğinin <span class="inline-math">$N$</span> katı olan bir izin direnci yaklaşık <span class="inline-math">$N\times0{,}49\;\text{m}\Omega$</span>’dur. Kalınlık iki katına çıkarsa (2 oz) kare direnci yarıya iner.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: 100 mm’lik izin direnci ve gerilim düşümü</h4>
  <ol>
    <li>1 oz bakır (35 µm) ve <span class="inline-math">$w = 0{,}20\;\text{mm}$</span> genişlik için kesit alanı: <span class="inline-math">$A = 0{,}20\times10^{-3}\times35\times10^{-6} = 7{,}0\times10^{-9}\;\text{m}^2$</span>.</li>
    <li>100 mm uzunluk için direnç: <span class="inline-math">$R = 1{,}72\times10^{-8}\times0{,}10 / (7{,}0\times10^{-9}) = 0{,}246\;\Omega$</span>.</li>
    <li>0,5 A akımda gerilim düşümü: <span class="inline-math">$\Delta V = I\cdot R = 0{,}5\times0{,}246 = 123\;\text{mV}$</span>; güç kaybı <span class="inline-math">$P = I^2R = 61{,}5\;\text{mW}$</span>.</li>
    <li>Aynı izi 0,80 mm genişliğe çıkarırsak direnç dörtte bire iner: 61,5 mΩ, düşüm 30,8 mV, kayıp 15,4 mW.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Bir via’nın direnci</h4>
  <ol>
    <li>Matkap çapı <span class="inline-math">$d = 0{,}30\;\text{mm}$</span>, bakır cidar kalınlığı <span class="inline-math">$t_{\text{cu}} = 25\;\mu\text{m}$</span>, delik uzunluğu (kart kalınlığı) <span class="inline-math">$\ell = 1{,}60\;\text{mm}$</span> olsun.</li>
    <li>Cidarın kesit alanı bir halka değil, açılmış ince bir silindir yüzeyidir: <span class="inline-math">$A \approx \pi d\,t_{\text{cu}} = \pi\times0{,}30\times10^{-3}\times25\times10^{-6} = 2{,}36\times10^{-8}\;\text{m}^2$</span>.</li>
    <li><span class="inline-math">$R_{\text{via}} = \rho\ell/A = 1{,}72\times10^{-8}\times1{,}6\times10^{-3} / (2{,}36\times10^{-8}) \approx 1{,}17\;\text{m}\Omega$</span>.</li>
    <li>Tek via 1,17 mΩ iken 2 A taşıyan bir hatta 10 via paralel kullanmak direnci 0,117 mΩ’a indirir; asıl kazanç ısı yayılımıdır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Via dizisi ve bakır ağırlığı karşılaştırması</h4>
  <ol>
    <li>2,0 A taşıyan bir güç hattı katman değiştirirken 4 adet 0,30 mm / 25 µm cidarlı via kullanılıyor. Akım her via’ya eşit dağılırsa via başına 0,5 A düşer.</li>
    <li>Tek via direnci 1,17 mΩ olduğundan 4 paralel via direnci ≈ 0,29 mΩ, gerilim düşümü <span class="inline-math">$0{,}5\times1{,}17 = 0{,}585\;\text{mV}$</span> (paralel eşdeğerde 2 A × 0,29 mΩ). Isı kaybı via başına <span class="inline-math">$I^2R = 0{,}25\times1{,}17\times10^{-3} \approx 0{,}29\;\text{mW}$</span> — ihmal edilebilir; asıl gerekçe güvenilirlik ve ısı yayılımıdır.</li>
    <li>Aynı 0,20 mm genişlikli 100 mm izi 2 oz bakırla (70 µm) üretirsek direnç yarıya iner: 0,123 Ω; 0,5 A’da düşüm 61,5 mV’a düşer. Ancak 2 oz bakır ince iz gravüründe daha geniş minimum boşluk ister; bu da yönlendirme yoğunluğunu azaltır.</li>
  </ol>
</div>

<h3>Ölçekleri karıştırmamak: mm, µm ve mil</h3>
<p>Kart kalınlığı milimetreyle (standart 1,6 mm), bakır kalınlığı mikronla (1 oz ≈ 35 µm), iz genişliği ise tasarımcıya göre milimetre veya mil ile (0,20 mm ≈ 7,9 mil) konuşulur. <strong>Mil</strong> inçin binde biridir: 25,4 µm. İngilizce kaynaklarda “10 mil iz” ifadesi 0,254 mm’ye, “1 mil bakır” ise 25,4 µm’ye karşılık gelir. Birimi yazmadan konuşulan her sayı, teknik bir hatanın davetiyesidir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: oz’u µm sanmak.</strong> “1 oz iz” gibi ifadeler yanlıştır; ounce bakırın <em>ağırlığını</em> (kalınlığını) belirtir, iz genişliğini değil. Ayrıca 1 oz’u 35 µm yerine 25 µm almak direnci %40 yanlış hesaplamaya götürür. Hesaplarınızda daima birim ve referans sıcaklığı (20 °C özdirenç) yazın.
</div>

<h3>Katmanların birbirine emanet ettiği görevler</h3>
<div class="key-grid">
  <div><strong>Substrat</strong><span>Mekanik dayanım, yalıtım ve dielektrik kalınlık. Kalınlığı doğrudan 50 Ω iz genişliğini belirler.</span></div>
  <div><strong>Bakır</strong><span>Akım ve sinyal iletimi. Direnç, ısı yayılımı ve empedans geometrisinin oluşturucusu.</span></div>
  <div><strong>Lehim maskesi</strong><span>İzleri oksitlenme, lehim köprüsü ve çizilmeye karşı korur; ped açıklıkları kritik toleranstır.</span></div>
  <div><strong>Silkscreen</strong><span>Montaj ve onarımın haritası. Açık pedin üzerine binmemesi üretim kuralıdır.</span></div>
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yonganın doğrudan altındaki termal pedlerde lehim maskesi bilinçli olarak <em>açık bırakılmaz</em>; çoğu zaman ped, ince bakır köprülerle (thermal relief) beslenen geniş bir bakır alana bağlanır. Böylece hem ısı yayılır hem de pedin düzleme aşırı ısı kaçırması engellenir. “Her açıklık iyidir” diye düşünmek yerine, her açıklığın hangi üretim veya elektriksel amaca hizmet ettiğini sorun.
</div>
`;
