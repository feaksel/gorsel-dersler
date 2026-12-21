export default String.raw`
<h3>Entropi: belirsizliğin ölçüsü</h3>
<p>Bir kaynağın çıktısı ne kadar “sürprizliyse” o kadar bilgi taşır. Olasılığı <span class="inline-math">$p$</span> olan bir olayın sürprizi <span class="inline-math">$-\log_2 p$</span> bittir; beklenen sürpriz ise <strong>entropi</strong>dir:</p>
<div class="fcard">
  <span class="flabel">ENTROPİ (SHANNON, 1948)</span>
  <div class="fmath">$$H(X) = -\sum_x p(x)\log_2 p(x)\ \text{bit},\qquad H(X,Y) = H(X) + H(Y\mid X)$$</div>
  <p>İkili kaynakta <span class="inline-math">$H_2(p) = -p\log_2 p - (1-p)\log_2(1-p)$</span>. <span class="inline-math">$p=0{,}5$</span> için 1 bit; <span class="inline-math">$p=0$</span> ya da 1 için 0 bit. Kayıpsız kaynak kodlamada ortalama uzunluk en az <span class="inline-math">$H(X)$</span>’tir (Shannon’ın kaynak kodlama teoremi); Huffman ve aritmetik kodlama bu sınıra yaklaşır.</p>
</div>

<h3>Kanal kapasitesi ve karşılıklı bilgi</h3>
<p>Kanal çıktısı verildiğinde girişin kalan belirsizliği <span class="inline-math">$H(X\mid Y)$</span>’dir. Girişin çıktı hakkında taşıdığı bilgi <strong>karşılıklı bilgi</strong> <span class="inline-math">$I(X;Y)=H(X)-H(X\mid Y)$</span>’dir. Kanalın kapasitesi bu büyüklüğün giriş dağılımı üzerinden en büyüğüdür: <span class="inline-math">$C=\max_{p(x)} I(X;Y)$</span>.</p>
<ul>
  <li><strong>BSC(p):</strong> her bit <span class="inline-math">$p$</span> olasılıkla döner. <span class="inline-math">$C = 1 - H_2(p)$</span> bit/kanal kullanımı.</li>
  <li><strong>AWGN:</strong> <span class="inline-math">$C = B\log_2(1+\mathrm{SNR})$</span> bit/s (Shannon–Hartley). <span class="inline-math">$\mathrm{SNR}$</span> doğrusal orandır; dB değil.</li>
  <li><strong>Sonsuz bant sınırı:</strong> <span class="inline-math">$C = (E_b/N_0)^{-1}$</span>’in altına inilemez; <span class="inline-math">$E_b/N_0 > \ln 2 \approx 0{,}693 = -1{,}59\ \mathrm{dB}$</span>.</li>
</ul>

<div class="fcard">
  <span class="flabel">SHANNON SINIRI VE \(E_b/N_0\)</span>
  <div class="fmath">$$\frac{E_b}{N_0} \ge \frac{2^{\eta}-1}{\eta},\qquad \lim_{\eta\to 0}\frac{2^{\eta}-1}{\eta}=\ln 2 \approx 0{,}693\;(-1{,}59\ \mathrm{dB})$$</div>
  <p>Spektral verim <span class="inline-math">$\eta$</span> arttıkça gereken <span class="inline-math">$E_b/N_0$</span> üstel olarak büyür. <span class="inline-math">$\eta=1$</span> için sınır <span class="inline-math">$1=0\ \mathrm{dB}$</span>; <span class="inline-math">$\eta=2$</span> için <span class="inline-math">$1{,}5\approx 1{,}76\ \mathrm{dB}$</span>.</p>
</div>

<h3>Çözümlü Örnek 1 — BSC kapasitesi</h3>
<div class="worked">
  <h4><span class="inline-math">$p=0{,}1$</span> hata olasılıklı ikili simetrik kanal</h4>
  <ol>
    <li><span class="inline-math">$H_2(0{,}1) = -0{,}1\log_2 0{,}1 - 0{,}9\log_2 0{,}9 = 0{,}3322 + 0{,}1368 = 0{,}4690$</span> bit.</li>
    <li><span class="inline-math">$C = 1 - 0{,}4690 = 0{,}531$</span> bit/kanal kullanımı.</li>
    <li>Kod oranı <span class="inline-math">$R &lt; 0{,}531$</span> seçilirse hata olasılığı sıfıra giden kodlar vardır; <span class="inline-math">$R &gt; 0{,}531$</span> için bu garanti edilemez.</li>
    <li><strong>Yorum:</strong> Kanal her kullanımda 1 bit taşıma kapasitesi sunsa da gürültü bilginin ancak %53’ünü geçirir; bu yüzden BSC(0,1) için oran 1/2 kodlar Shannon sınırının hemen altındadır.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — AWGN kapasitesi ve spektral verim</h3>
<div class="worked">
  <h4>20 MHz bant, 20 dB SNR</h4>
  <ol>
    <li><span class="inline-math">$\mathrm{SNR}_{\text{lin}} = 10^{20/10} = 100$</span>.</li>
    <li><span class="inline-math">$C = 20\times10^6 \cdot \log_2(101) \approx 20\times10^6 \cdot 6{,}66 \approx 133\ \mathrm{Mbit/s}$</span>.</li>
    <li>Spektral verim sınırı <span class="inline-math">$\eta \le 6{,}66$</span> bit/s/Hz; pratikte kod oranı, pilot ve koruma payıyla ulaşılabilir hız bunun %60–80’ine iner.</li>
    <li><strong>Kodlama bağlantısı:</strong> 256-QAM (8 bit/sembol) ile <span class="inline-math">$\eta=6{,}66$</span>’ya erişmek için <span class="inline-math">$R=\eta/\log_2 M \approx 0{,}83$</span> gerekir; 5G NR’de buna karşılık gelen MCS tabloları ~0,93’e kadar kod oranı içerir (3GPP TS 38.214).</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Entropi ve sıkıştırma</h3>
<div class="worked">
  <h4>Dört sembollü kaynak: p = (1/2, 1/4, 1/8, 1/8)</h4>
  <ol>
    <li><span class="inline-math">$H = \tfrac12(1) + \tfrac14(2) + \tfrac18(3) + \tfrac18(3) = 0{,}5 + 0{,}5 + 0{,}375 + 0{,}375 = 1{,}75$</span> bit/sembol.</li>
    <li>Sabit uzunluklu 2 bit/sembol yerine ortalama 1,75 bit yeter; Huffman kodu bu kaynak için tam olarak 1,75 bit/sembol ortalama verir.</li>
    <li>Kodlama (kanal) tarafında ise tersi geçerlidir: bilgi bitlerine <em>fazladan</em> bit eklenir. Kaynak kodlama sıkıştırır, kanal kodlama korur; ikisi farklı teoremlerdir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Shannon–Hartley’de SNR’yi dB cinsinden doğrudan formüle koymak ya da <span class="inline-math">$C$</span>’yi sembol/saniye sanmak. <span class="inline-math">$\mathrm{SNR}_{\text{dB}}=10\log_{10}(\mathrm{SNR}_{\text{lin}})$</span> dönüşümü yapılmalıdır. Ayrıca <span class="inline-math">$E_b/N_0$</span> ile <span class="inline-math">$\mathrm{SNR}$</span> aynı şey değildir: <span class="inline-math">$\mathrm{SNR} = \eta\,E_b/N_0$</span>. Sınırı <span class="inline-math">$-1{,}59\ \mathrm{dB}$</span> sanıp BPSK’nın <span class="inline-math">$10^{-5}$</span> için <span class="inline-math">$9{,}6\ \mathrm{dB}$</span> istemesini çelişki saymak da sık görülen kavram yanılgısıdır: sınır sonsuz blok uzunluğu ve oran sıfır limitindedir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 5G NR PBCH (fiziksel yayın kanalı) 24 bitlik bilgiyi 512 bitlik Polar kodla kodlar; oran uydurma (rate matching) sonrası 864 bit yayınlanır ve 8 kez tekrarlanır (3GPP TS 38.212 §7.3). Yani spektral verim çok düşüktür ama yayın kanalı hücrenin her yerinde en zor koşulda bile okunmalıdır. Kapasite teorisi “ne kadar hızlı?” sorusunu yanıtlar; standartlar ise “hangi gecikme, hangi karmaşıklık, hangi kapsama?” sorusuyla birlikte karar verir.
</div>

<p><strong>Kaynaklar:</strong> C. E. Shannon, <em>Bell System Technical Journal</em> 27 (1948) 379–423, 623–656; C. E. Shannon, <em>Proc. IRE</em> 37 (1949) 10–21; Cover &amp; Thomas, <em>Elements of Information Theory</em>, 2. baskı; 3GPP TS 38.212/38.214. Pratik ölçümler için Bölüm 11’deki BER laboratuvarına bakın.</p>
`;