export default String.raw`
<h3>Analog dünyadan dijitale: iki ayrı adım</h3>
<p>Bir ses sinyali havada basınç değişimi, mikrofon çıkışında ise sürekli bir gerilimdir: zamanın her anında tanımlıdır ve sonsuz sayıda olası değer alabilir. Dijital sistemin ise yalnızca sonlu sayıda ayrık durumu vardır. Bu geçiş tek bir adım değil, iki ayrı işlemdir:</p>
<ol>
  <li><strong>Örnekleme (zamanda ayrıklaştırma):</strong> Sinyal $T_s = 1/f_s$ aralıklarla okunur. Nyquist–Shannon örnekleme teoremine göre $f_{max}$ bant genişliğine sahip bir sinyalin kayıpsız temsil edilebilmesi için $f_s \ge 2 f_{max}$ olmalıdır.</li>
  <li><strong>Kuantizasyon (genlikte ayrıklaştırma):</strong> Her örnek, $L = 2^n$ seviyeden en yakınına yuvarlanır. Bu yuvarlama, geri dönüşü olmayan bir <em>kuantizasyon gürültüsü</em> ekler.</li>
</ol>
<p>Bu iki adımın sonunda bitler elde edilir. Bitlerin güzelliği, gürültüye karşı dayanıklılıkta ortaya çıkar: 0,9 V ile 1,1 V arasındaki bir gerilim aynı mantıksal değeri temsil eder; küçük bir parazit bilgiyi bozmaz. Daha sonra bu bitleri depolayabilir, kopyalayabilir, şifreleyebilir ve bir sonraki cihaza aktarabiliriz.</p>

<div class="fcard"><span class="flabel">NYQUIST İLİŞKİSİ</span>
  <div class="fmath">$$f_s \ge 2 f_{max}, \qquad f_{alias} = |\,f - k f_s\,|$$</div>
  <p>Örnekleme hızı yetersiz kalırsa yüksek frekanslı bileşenler $f_s$'nin katları etrafındaki kopyalara biner ve düşük frekanslı bir sahte (alias) sinyal gibi görünür. Bu, geri döndürülemez bir bozulmadır.</p></div>

<div class="fcard"><span class="flabel">KUANTİZASYON GÜRÜLTÜSÜ</span>
  <div class="fmath">$$\mathrm{SQNR} \approx 6{,}02\,n + 1{,}76\ \text{dB}$$</div>
  <p>Eşit aralıklı kuantizasyon ve tam ölçekli sinüzoidal giriş varsayımıyla her ek bit yaklaşık 6 dB kazanç sağlar. 16 bit için SQNR $\approx 98{,}1$ dB; 24 bit için $\approx 146{,}2$ dB olur.</p></div>

<h3>Çözümlü örnek 1: CD kalitesinde ses dosyası</h3>
<div class="worked">
  <h4>44,1 kHz · 16 bit · stereo · 3 dakika</h4>
  <ol>
    <li>Saniyedeki bit sayısı: $44\,100 \times 16 = 705\,600\ \text{bit/s}$ (tek kanal).</li>
    <li>Stereo için iki katı: $2 \times 705\,600 = 1\,411\,200\ \text{bit/s} \approx 1{,}41\ \text{Mbit/s}$.</li>
    <li>3 dakika = 180 s: $1\,411\,200 \times 180 = 254\,016\,000\ \text{bit}$.</li>
    <li>Bayta çevir (8'e böl): $31\,752\,000\ \text{B} \approx 31{,}75\ \text{MB}$. (Başlık ve sıkıştırma yok sayıldı.)</li>
  </ol>
</div>

<h3>Çözümlü örnek 2: 12 bitlik ADC'nin çözünürlüğü</h3>
<div class="worked">
  <h4>3,3 V tam ölçek, 12 bit</h4>
  <ol>
    <li>Seviye sayısı: $2^{12} = 4096$.</li>
    <li>Tek adım (LSB) gerilimi: $\Delta = 3{,}3 / 4096 = 0{,}8057\ \text{mV}$.</li>
    <li>Yuvarlama hatası en fazla $\pm \Delta/2 = \pm 0{,}403\ \text{mV}$.</li>
    <li>Teorik SQNR: $6{,}02 \times 12 + 1{,}76 = 74{,}0\ \text{dB}$.</li>
  </ol>
</div>

<h3>Çözümlü örnek 3: 20 kHz'i kaç Hz ile örneklemeli?</h3>
<div class="worked">
  <h4>İnsan işitme sınırı ve CD</h4>
  <ol>
    <li>Nyquist sınırı: $f_s \ge 2 \times 20\,000 = 40\,000\ \text{Hz}$.</li>
    <li>CD 44,1 kHz seçer; $44\,100 / 2 = 22\,050\ \text{Hz}$'e kadar katlama olmadan temsil edebilir.</li>
    <li>Pratikte geçiş bölgesi için pay bırakılır: 20 kHz ses, 44,1 kHz'de yaklaşık %10 emniyet payıyla örneklenir.</li>
  </ol>
</div>

<h3>Lojik seviyeler ve gürültü payı</h3>
<p>Bir CMOS girişi, gerilimi iki banttan birine yerleştirir: $V_{IL}$ altı mantıksal 0, $V_{IH}$ üstü mantıksal 1. Arada kalan geçiş bölgesinde devre kararlı bir mantık değeri garanti etmez. 3,3 V LVCMOS için tipik değerler $V_{IL,max}=0{,}8\ \text{V}$, $V_{IH,min}=2{,}0\ \text{V}$, $V_{OL,max}=0{,}4\ \text{V}$, $V_{OH,min}=2{,}4\ \text{V}$'dir. Buradan gürültü payları:</p>
<div class="fcard"><span class="flabel">GÜRÜLTÜ PAYLARI</span>
  <div class="fmath">$$NM_H = V_{OH,min} - V_{IH,min} = 2{,}4 - 2{,}0 = 0{,}4\ \text{V}, \qquad NM_L = V_{IL,max} - V_{OL,max} = 0{,}8 - 0{,}4 = 0{,}4\ \text{V}$$</div>
  <p>Toplam 0,8 V'luk gürültü payı, kart üzerindeki crosstalk ve besleme dalgalanmasına karşı güvenli bir bant sağlar. Hız arttıkça bu bantlar daralır; bu yüzden yüksek hızlı arayüzlerde diferansiyel sinyalleşme tercih edilir.</p></div>

<div class="callout warn">
  <strong>Sık yapılan hata: "16 bit = 16 seviye" ya da "daha çok örneklemek her sorunu çözer".</strong> n bit $2^n$ seviye demektir; 16 bit 65.536 seviyedir. Ayrıca $f_s$'yi artırmak, kuantizasyon gürültüsünü tek başına azaltmaz; genliği daha iyi çözmek için bit sayısı ya da dither gerekir. Yanlış yerde harcanan örnekleme hızı, dosya boyutunu büyütürken çözünürlük sorununu çözmez.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yeni bir kartı ilk kez osiloskobunla incelerken önce toprak noktasını, sonra besleme rayını ölç. Lojik seviye eşiklerini datasheet'teki $V_{IL}/V_{IH}$ değerlerinden doğrula; "3,3 V çıktı görünüyor" demek, "mantıksal 1 olarak güvenle okunuyor" demek değildir. Yüksüz ölçüm yanıltır; 10× prob bile kapasitif yük ekler.
</div>

<h3>Neden FPGA? Üç yaklaşımın karşılaştırması</h3>
<table>
  <thead><tr><th>Ölçüt</th><th>İşlemci + yazılım</th><th>ASIC</th><th>FPGA</th></tr></thead>
  <tbody>
    <tr><td>Esneklik</td><td>Çok yüksek (yazılım)</td><td>Yok (yeni maske gerekir)</td><td>Yüksek (bit akışı yeniden yüklenir)</td></tr>
    <tr><td>Başlangıç maliyeti</td><td>Düşük</td><td>Çok yüksek (maske, IP, akış)</td><td>Düşük–orta</td></tr>
    <tr><td>Birim maliyeti (büyük seri)</td><td>Orta</td><td>En düşük</td><td>Yüksek</td></tr>
    <tr><td>Paralellik</td><td>Sınırlı (çekirdek sayısı)</td><td>İstenen kadar</td><td>İstenen kadar</td></tr>
    <tr><td>Tasarım süresi</td><td>Kısa</td><td>Aylar–yıllar</td><td>Haftalar (prototip saatler)</td></tr>
    <tr><td>Tipik kullanım</td><td>Genel amaçlı sistemler</td><td>Yüksek hacimli ürünler</td><td>Prototip, haberleşme, niş seri, hızlandırma</td></tr>
  </tbody>
</table>
<p>Bu ders boyunca FPGA'i "boş bir çip"ten çok, üzerine istediğiniz zaman yeniden çizebileceğiniz bir <em>dijital kâğıt</em> gibi düşüneceğiz. Yolculuğun sırası şöyle: Boolean ve kapılar (Bölüm 01–02), zaman ve hafıza (03–04), FPGA kumaşı (05), onu tarif etme dili (06–07), hız ve ölçek (08), bellek ve arayüzler (09), RISC-V işlemcisi (10), tehlikeler ve SoC (11), sentez ve gerçek kart (12). Her bölümün sonunda laboratuvar ve mini test ile sezgilerinizi sağlamlaştırabilirsiniz.</p>
`;
