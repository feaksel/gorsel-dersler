export default String.raw`
<h3>Bir bitin yolculuğu: neden artıklık ekleriz?</h3>
<p>Bir veri merkezindeki SSD’den 5G baz istasyonuna, oradan uydudaki alıcıya kadar her iletimde bilgi bitleri gürültü, girişim, sönümlenme ve donanım belirsizliğinin içinden geçer. Haberleşmenin en saf haliyle sorunu şudur: gönderilen <span class="inline-math">$n$</span> sembolden oluşan bir blok, kanaldan bozularak çıkar. <strong>Kanal kodlama</strong>, bilgiye kontrollü <em>artıklık</em> ekleyerek alıcıya “hangi alınan kelime hangi gönderilene daha yakın?” sorusunu cevaplayacak cebirsel bir imza kazandırır.</p>
<p>Artık her şeyi tek bir oranla özetleyebiliriz: <span class="inline-math">$k$</span> bilgi biti taşıyan <span class="inline-math">$n$</span> kanal bitine <strong>kod oranı</strong> <span class="inline-math">$R = k/n$</span> denir. Oran 1’e yaklaştıkça verim artar, koruma azalır; oran küçüldükçe aynı bilgi daha çok sembolle taşınır ve hata düzeltme gücü büyür. Bu takas, dersin her bölümünde farklı bir kod ailesiyle yeniden kurulacak.</p>

<div class="fcard">
  <span class="flabel">TEMEL BÜYÜKLÜKLER</span>
  <div class="fmath">$$R = \frac{k}{n},\qquad \eta = \frac{R_b}{B} = R\log_2 M,\qquad \mathrm{BER} = \frac{\text{hatalı bit}}{\text{gönderilen bit}}$$</div>
  <p>Bilgi hızı <span class="inline-math">$R_b = k/T$</span>; <span class="inline-math">$M$</span> sembollü modülasyonda her sembol <span class="inline-math">$\log_2 M$</span> bit taşır. Spektral verim <span class="inline-math">$\eta$</span> birim bant genişliğindeki bit hızıdır.</p>
</div>

<h3>Kod kazancı: dB cinsinden kazanç</h3>
<p>Bir kodun değeri, aynı hata oranına hangi <span class="inline-math">$E_b/N_0$</span> ile ulaştığıyla ölçülür. <span class="inline-math">$E_b$</span> bilgi biti başına enerji, <span class="inline-math">$N_0$</span> gürültü güç spektral yoğunluğudur. Kodlanmamış sistemin <span class="inline-math">$10^{-5}$</span> BER’e ulaştığı nokta ile kodlu sistemin aynı BER’e ulaştığı nokta arasındaki fark <strong>kod kazancı</strong>dır:</p>
<div class="fcard">
  <span class="flabel">KOD KAZANCI</span>
  <div class="fmath">$$G_{\mathrm{dB}} = \left(\frac{E_b}{N_0}\right)_{\text{kodlanmamış}} - \left(\frac{E_b}{N_0}\right)_{\text{kodlu}}$$</div>
  <p>Kodun kendisi enerji üretmez; aynı güvenilirliği daha düşük güçle ya da aynı güçle daha yüksek hızda sağlar.</p>
</div>

<h3>Çözümlü Örnek 1 — Oran ve artıklık hesabı</h3>
<div class="worked">
  <h4>Hamming(7,4) kodunun oranı ve artıklığı</h4>
  <ol>
    <li><strong>Verilen:</strong> <span class="inline-math">$k=4$</span> bilgi biti, <span class="inline-math">$n=7$</span> kanal biti.</li>
    <li><strong>Oran:</strong> <span class="inline-math">$R = k/n = 4/7 \approx 0{,}571$</span>.</li>
    <li><strong>Artıklık:</strong> kod kelimesi başına <span class="inline-math">$n-k=3$</span> parite biti; yüzde artıklık <span class="inline-math">$(7-4)/4 = 75\%$</span>.</li>
    <li><strong>Yorum:</strong> Aynı bilgi hızıyla iletim için sembol hızının <span class="inline-math">$7/4=1{,}75$</span> katına ya da bant genişliğinin aynı oranda artmasına ihtiyaç vardır.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — Kod kazancı</h3>
<div class="worked">
  <h4>2 dB kazanç ne demek?</h4>
  <ol>
    <li>Kodlanmamış BPSK için <span class="inline-math">$\mathrm{BER}=10^{-5}$</span> yaklaşık <span class="inline-math">$9{,}59\ \mathrm{dB}$</span> <span class="inline-math">$E_b/N_0$</span> gerektirir.</li>
    <li>Bir kod aynı BER’e <span class="inline-math">$7{,}59\ \mathrm{dB}$</span>’de ulaşıyorsa kazanç <span class="inline-math">$G=9{,}59-7{,}59=2\ \mathrm{dB}$</span>’dir.</li>
    <li>Doğrusal orana çevirirsek <span class="inline-math">$10^{2/10}\approx 1{,}585$</span>; yani kod, aynı veri hızı ve gürültü yoğunluğunda iletim gücünü yaklaşık <span class="inline-math">$%37$</span> azaltır.</li>
    <li><strong>Dikkat:</strong> Karşılaştırma <em>bilgi biti başına</em> enerjiyle yapılır; sembol başına enerji kullanılırsa oran farkı hesaba katılmalıdır.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Artıklık neye bedel?</h3>
<div class="worked">
  <h4>10 Mbit/s bilgiyi sağlamak için kanal hızı</h4>
  <ol>
    <li>Kod <span class="inline-math">$R=1/2$</span> ise 10 Mbit/s <em>bilgi</em> için <span class="inline-math">$10/0{,}5=20\ \mathrm{Mbit/s}$</span> kanal biti gerekir.</li>
    <li>256-QAM (<span class="inline-math">$\log_2 M=8$</span>) kullanılırsa sembol hızı <span class="inline-math">$20/8=2{,}5\ \mathrm{Mbaud}$</span>; kodlamasız 10 Mbit/s için <span class="inline-math">$1{,}25\ \mathrm{Mbaud}$</span> yetiyordu.</li>
    <li><strong>Sonuç:</strong> Artıklık ya bant genişliği ya da modülasyon mertebesiyle “ödenir”; modülasyon mertebesini artırmak ise SNR ihtiyacını yükseltir. Bölüm 10’da bu dengeyi sayılarla kuracağız.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Kod kazancını kodlanmamış eğrinin <em>sembol</em> hızıyla ya da <span class="inline-math">$E_s/N_0$</span> ile karşılaştırmak. <span class="inline-math">$E_s/N_0 = R\log_2 M\cdot E_b/N_0$</span> olduğundan, oran ve modülasyon farkı hesaba katılmazsa kazanç olduğundan yüksek ya da negatif görünür. Her zaman aynı bilgi hızı, aynı <span class="inline-math">$E_b/N_0$</span> ve aynı hata oranı tanımıyla kıyaslayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 5G NR’de veri kanalları (PDSCH/PUSCH) LDPC, kontrol kanalları (PBCH, PDCCH, UCI) Polar kodlarla korunur (3GPP TS 38.212). Bozuk blok oranı hedefi çoğu senaryoda <span class="inline-math">$10^{-1}$</span> blok hatasıdır; bu bloklar HARQ ile yeniden gönderilerek uçtan uca <span class="inline-math">$10^{-5}$</span>’in altına inilir. Yani FEC tek başına değil, HARQ ve link adaptasyonuyla birlikte tasarlanır (Bölüm 09).
</div>

<h3>Kodlama nerede karşımıza çıkıyor?</h3>
<ul>
  <li><strong>Derin uzay:</strong> Voyager’da içte K=7 (171,133)₈ evrişimli kod + Viterbi, dışta serpiştirilmiş RS(255,223); CCSDS standartları bugün de benzer zinciri kullanır.</li>
  <li><strong>Uydu yayını:</strong> DVB-S2 (ETSI EN 302 307) dışta BCH, içte 64 800/16 200 bitlik LDPC.</li>
  <li><strong>Kablosuz LAN:</strong> IEEE 802.11n/ac/ax/be’de LDPC (648, 1296, 1944 bit) ve BCC seçenekleri; Wi-Fi 7’de 4096-QAM.</li>
  <li><strong>Hücresel:</strong> 5G NR’de LDPC (BG1/BG2) + Polar (CRC yardımlı liste çözümleme); LTE’de Turbo kod (3GPP TS 36.212).</li>
  <li><strong>Depolama:</strong> CD’de CIRC (RS(32,28), RS(28,24)), DVD’de RS-PC, Blu-ray’de LDC/BIS, SSD’lerde yumuşak LDPC.</li>
</ul>
<p>Bu dersin omurgası tek bir sorudur: <em>gürültünün içinden bilgiyi güvenilir biçimde nasıl çıkarırız?</em> Bölüm 01 entropi ve kapasiteyle sınırı çizer; 02–04 cebirsel blok kodları; 05–08 evrişimli, Turbo, LDPC ve Polar kodları; 09–11 pratik zinciri ve performans ölçümünü; 12 ise donanımı anlatır. Kaynaklar: C. E. Shannon, <em>A Mathematical Theory of Communication</em>, Bell System Technical Journal 27 (1948); T. M. Cover &amp; J. A. Thomas, <em>Elements of Information Theory</em>; 3GPP TS 38.212; IEEE 802.11; CCSDS 131.0-B.</p>
`;