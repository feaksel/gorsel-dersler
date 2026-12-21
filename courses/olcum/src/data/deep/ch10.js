export default String.raw`
<h3>Kalibrasyon, izlenebilirlik ve belirsizlik: güvenin dili</h3>
<p>Bir ölçüm sonucunun bilimsel ve ticari değeri, yalnızca sayının kendisiyle değil, o sayının ne kadar güvenilir olduğunun belgelenmesiyle ölçülür. Kalibrasyon bu güveni karşılaştırma yoluyla kurar; izlenebilirlik zinciri onu uluslararası birimlere bağlar; ölçüm belirsizliği ise güvenin sayısal ifadesini verir. ISO/IEC 17025:2017 ve GUM bu alanın iki temel belgesidir.</p>

<div class="fcard">
  <span class="flabel">TİPİK BELİRSİZLİK AKTARIMI</span>
  <div class="fmath">$$u_{\text{dikdörtgen}} = \frac{a}{\sqrt{3}}, \qquad u_{\text{üçgen}} = \frac{a}{\sqrt{6}}, \qquad u_c = \sqrt{\sum_i \left(c_i u_i\right)^2}, \qquad U = k\,u_c$$</div>
  <p>$a$ yarım genişliktir. Duyarlılık katsayısı $c_i = \partial f/\partial x_i$, giriş katkısının ölçülen büyüklüğe nasıl taşındığını gösterir. Bağımsız katkılar karesel olarak toplanır; $k=2$ normal dağılımda yaklaşık %95 kapsama verir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Tam belirsizlik bütçesi (10 V ölçümü)</h4>
  <p>10 V ölçümünde katkılar: kazanç $\pm\%0{,}5$ (a = 50 mV), doğrusallık $\pm\%0{,}2$ (a = 20 mV), sıcaklık $\pm\%0{,}1$ (a = 10 mV), çözünürlük 1 mV adım (a = 0,5 mV) ve kalibrasyon sertifikası $U=0{,}20\ \text{mV}$, $k=2$.</p>
  <ol>
    <li>Dikdörtgen katkılar: $u_1 = 50/\sqrt{3} = 28{,}87\ \text{mV}$; $u_2 = 20/\sqrt{3} = 11{,}55\ \text{mV}$; $u_3 = 10/\sqrt{3} = 5{,}77\ \text{mV}$; $u_4 = 0{,}5/\sqrt{3} = 0{,}289\ \text{mV}$.</li>
    <li>Kalibrasyon: $u_5 = U/k = 0{,}20/2 = 0{,}10\ \text{mV}$.</li>
    <li>Kareler toplamı: $833{,}3 + 133{,}3 + 33{,}3 + 0{,}083 + 0{,}010 = 1000{,}09\ \text{mV}^2$.</li>
    <li>$u_c = \sqrt{1000{,}09} = 31{,}62\ \text{mV}$; $U = 2 \times 31{,}62 = 63{,}25\ \text{mV} \approx 0{,}063\ \text{V}$.</li>
    <li>Baskın katkı kazanç hatasıdır (kareler toplamının %83’ü). Belirsizliği azaltmak için önce kazanç kalibrasyonunu iyileştirmek gerekir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: DMM doğruluk belirtiminden belirsizlik</h4>
  <p>6,5 haneli DMM, 10 V aralığında 1 yıllık doğruluk: $\pm(0{,}0035\%\ \text{okuma} + 0{,}0005\%\ \text{aralık})$.</p>
  <ol>
    <li>Okunan değer 10,00000 V: $0{,}0035\% \times 10 = 0{,}00035\ \text{V} = 0{,}35\ \text{mV}$.</li>
    <li>Aralık terimi: $0{,}0005\% \times 10 = 0{,}00005\ \text{V} = 0{,}05\ \text{mV}$; toplam yarım genişlik $a = 0{,}40\ \text{mV}$.</li>
    <li>Dikdörtgen dağılım: $u_{\text{DMM}} = 0{,}40/\sqrt{3} = 0{,}231\ \text{mV}$.</li>
    <li>Kalibrasyon sertifikası $U_{\text{cal}} = 0{,}05\ \text{mV}$ ($k=2$) → $u_{\text{cal}} = 0{,}025\ \text{mV}$.</li>
    <li>$u_c = \sqrt{0{,}231^2 + 0{,}025^2} = \sqrt{0{,}05396} = 0{,}232\ \text{mV}$; $U = 2 \times 0{,}232 = 0{,}46\ \text{mV}$. Sonuç: $10{,}00000 \pm 0{,}00046\ \text{V}$.</li>
  </ol>
</div>

<h3>Karar kuralı ve kalibrasyon aralığı</h3>
<p>Bir ölçümün tolerans içinde olup olmadığına karar verirken belirsizlik ihmal edilemez. ILAC G8, basit kabul (belirsizliği yok sayarak sınırla karşılaştırma) ve koruma bantlı kabul (kabul bölgesini $U$ kadar daraltma) arasında seçim yapmayı ve seçilen kuralın raporda açıkça yazılmasını önerir. Koruma bantlı kabulde ölçülen hata artı belirsizlik toleransı aşıyorsa uygunluk iddia edilemez.</p>

<div class="fcard">
  <span class="flabel">KORUMA BANTLI KABUL</span>
  <div class="fmath">$$\text{Basit kabul: } |e| \le T, \qquad \text{Koruma bantlı kabul: } |e| \le T - U$$</div>
  <p>Tolerans $T = \pm1{,}0\ \text{mV}$, ölçülen hata $e = +0{,}60\ \text{mV}$, $U = 0{,}46\ \text{mV}$ ($k=2$). Basit kabulde $0{,}60 \le 1{,}00$ → geçer. Koruma bantlı kabulde kabul sınırı $1{,}00 - 0{,}46 = 0{,}54\ \text{mV}$; $0{,}60 > 0{,}54$ olduğundan sonuç belirsiz bölgededir ve uygunluk iddia edilemez.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Kalibrasyon aralığı seçimi</h4>
  <ol>
    <li>Bir cihazın geçmiş kalibrasyon verilerinden ortalama kayması 0,1 mV/ay, toleransı ±1,0 mV.</li>
    <li>Salt drift ile toleransın dolacağı süre $1{,}0/0{,}1 = 10$ ay.</li>
    <li>Ölçüm belirsizliği $U = 0{,}46\ \text{mV}$ ise güvenli kullanım sınırı $1{,}0 - 0{,}46 = 0{,}54\ \text{mV}$; buna karşılık gelen süre $0{,}54/0{,}1 = 5{,}4$ ay olur.</li>
    <li>Geçmiş verilerde driftin doğrusal olmadığı ve sıcaklık etkisinin bulunduğu görülürse 5–8 ay arasında bir aralık güvenli olur. 10 ay sınırda kalır; 12 ay ise risklidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Kalibrasyon sertifikasındaki genişletilmiş belirsizliği doğrudan standart belirsizlik gibi kullanmak ($u=U$ almak) veya $k$ değerini yok saymak. Üretici doğruluk belirtimini zaten kapsama katsayısı 2 ile verilmişse önce $k$’ya bölmek, sonra bütçeye katmak gerekir. Ayrıca B tipi katkıların tümünü normal dağılım saymak belirsizliği olduğundan küçük gösterebilir; belirtimler tipik olarak sınır değerlerdir ve dikdörtgen dağılım daha uygundur.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Akredite bir kalibrasyon laboratuvarında 10 V referansı ölçülürken en büyük belirsizlik katkısının kablodaki termoelektrik gerilim (yaklaşık 2 µV/°C) olduğu görüldü. Kabloların sıcaklık gradyanını azaltmak ve bakır uçlar kullanmak birleşik belirsizliği %30 düşürdü. Belirsizlik bütçesi, hangi iyileştirmenin gerçekten değer katacağını gösteren bir yol haritasıdır.
</div>

<div class="key-grid">
  <div><strong>Dikdörtgen / üçgen</strong><span>u = a/√3 veya a/√6; belirtimler çoğunlukla dikdörtgen dağılımdır.</span></div>
  <div><strong>Birleşik / genişletilmiş</strong><span>u_c = √Σ(c_i u_i)²; U = k·u_c, k=2 ≈ %95.</span></div>
  <div><strong>10 V örneği</strong><span>u_c = 31,62 mV; U = 63,25 mV; kazanç katkısı baskın.</span></div>
  <div><strong>Karar kuralı</strong><span>Koruma bantlı kabulde |e| ≤ T − U; aksi halde uygunluk iddia edilemez.</span></div>
</div>
`;
