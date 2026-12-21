export default String.raw`
<h3>Hafıza nasıl doğar? Mandaldan flip-flopa</h3>
<p>Birleşimsel devrede çıkış, girişin aynasıdır; giriş kalktığında bilgi kaybolur. Hafıza için çıktının bir kısmını girişe geri beslemek gerekir. Çapraz bağlanmış iki NOR (veya NAND) kapısı, SR mandalını oluşturur. NOR tabanlı SR mandalının davranışı:</p>
<table>
  <thead><tr><th>S</th><th>R</th><th>Q<sub>sonraki</sub></th><th>Durum</th></tr></thead>
  <tbody>
    <tr><td>0</td><td>0</td><td>Q</td><td>Hatırla (hold)</td></tr>
    <tr><td>0</td><td>1</td><td>0</td><td>Sıfırla (reset)</td></tr>
    <tr><td>1</td><td>0</td><td>1</td><td>Kur (set)</td></tr>
    <tr><td>1</td><td>1</td><td>—</td><td>Yasak: Q ve Q' birlikte 0 olur</td></tr>
  </tbody>
</table>
<p>Mandal seviye duyarlıdır: kapı (enable) açıkken girişteki her değişiklik çıkışa yansır. Bunu önlemek için iki mandal art arda bağlanır; ilki saat yüksekken "ustala", ikincisi saat düşerken veriyi çıkışa aktarır. Sonuç: <strong>kenar tetiklemeli D flip-flopu</strong>. Yükselen kenarda örnekleme yapan D flip-flopunun karakteristik denklemi:</p>
<div class="fcard"><span class="flabel">D FLIP-FLOPU</span>
  <div class="fmath">$$Q^{+} = D \quad (\text{yalnızca } clk: 0\to1 \text{ kenarında}), \qquad Q^{+} = Q \quad (\text{diğer zamanlarda})$$</div>
  <p>Yazmaç (register), n adet D flip-flopunun ortak saat ve sıfırlama ile birleşimidir; n bitlik veriyi kenar anında saklar. FPGA'da her dilimde 8 flip-flop bulunur; 41.600 flip-flop 5.200 dilimin dolu hali demektir.</p></div>

<h3>Zamanlama sözleşmesi: setup ve hold</h3>
<p>Bir D flip-flopunun doğru örnekleme yapması için girişi $D$, saat kenarı çevresinde kararlı olmalıdır. Bu, iki zaman parametresiyle tanımlanır:</p>
<div class="fcard"><span class="flabel">KURULUM & TUTMA PENCERESİ</span>
  <div class="fmath">$$t_{setup}: \text{kenardan önce kararlı olma süresi}, \qquad t_{hold}: \text{kenardan sonra değişmeden kalma süresi}$$</div>
  <p>Kenar anında $t_{setup}$ öncesi ile $t_{hold}$ sonrası arasındaki pencere "yasak bölge"dir. Veri bu aralıkta değişirse çıkış metastabil kalabilir.</p></div>

<h3>Çözümlü örnek 1: tek yazmaçlı bir yolun en yüksek saati</h3>
<div class="worked">
  <h4>t<sub>cq</sub> = 1,2 ns, t<sub>comb</sub> = 6,5 ns, t<sub>setup</sub> = 0,8 ns, skew = 0,4 ns</h4>
  <ol>
    <li>En küçük saat periyodu: $T_{min} = t_{cq} + t_{comb} + t_{setup} + t_{skew} = 1{,}2 + 6{,}5 + 0{,}8 + 0{,}4 = 8{,}9\ \text{ns}$.</li>
    <li>100 MHz'de ($T = 10\ \text{ns}$) slack: $10 - 8{,}9 = +1{,}1\ \text{ns}$ — zamanlama sağlanır.</li>
    <li>En yüksek frekans: $F_{max} = 1 / 8{,}9\ \text{ns} = 112{,}36\ \text{MHz}$.</li>
    <li>Kombinasyonel mantık 4,5 ns'ye indirilirse: $T_{min} = 1{,}2 + 4{,}5 + 0{,}8 + 0{,}4 = 6{,}9\ \text{ns} \Rightarrow F_{max} = 144{,}9\ \text{MHz}$.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: tutma (hold) ihlali</h4>
  <ol>
    <li>Kısa yol: $t_{cq,min} = 0{,}6\ \text{ns}$, $t_{comb,min} = 0{,}2\ \text{ns}$; hedefte $t_{hold} = 0{,}5\ \text{ns}$, negatif skew $=-0{,}15\ \text{ns}$ (hedef saat erken geliyor).</li>
    <li>Varış: $0{,}6 + 0{,}2 = 0{,}8\ \text{ns}$; gereken: $t_{hold} + |skew| = 0{,}65\ \text{ns}$ → slack $= +0{,}15\ \text{ns}$ (güvenli).</li>
    <li>Skew $+0{,}25\ \text{ns}$ (hedef saat geç geliyor) olsaydı gereken $0{,}75\ \text{ns}$, slack $= +0{,}05\ \text{ns}$ kalırdı.</li>
    <li>Varış 0,6 ns olsaydı slack $-0{,}15\ \text{ns}$ olurdu; çözüm yola tampon ekleyip $t_{comb,min}$'i artırmaktır. Tutma ihlalleri saat periyodundan bağımsızdır!</li>
  </ol>
</div>

<h3>Sonlu durum makineleri (FSM)</h3>
<p>FSM üç parçadan oluşur: <strong>durum yazmacı</strong>, <strong>sonraki durum mantığı</strong> $\delta(s, x)$ ve <strong>çıkış mantığı</strong> $\lambda$. Moore'da $\lambda(s)$, Mealy'de $\lambda(s, x)$. Durum kodlama (binary, one-hot, Gray) alan ve hızı etkiler: one-hot n durum için n flip-flop ister ama çıkış/geçiş mantığı çok sadeleşir; FPGA'da one-hot çoğu zaman daha hızlıdır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: 1011 dizi dedektörü — Moore ve Mealy karşılaştırması</h4>
  <ol>
    <li>Aranan dizi: 1011. Moore makinesi "şu ana kadar eşleşen önek uzunluğu" durumlarını tutar: S0 (yok), S1 (1), S2 (10), S3 (101), S4 (1011 → çıkış 1). 5 durum, 3 bit ile kodlanır.</li>
    <li>Geçişler: S0: 1→S1, 0→S0. S1: 0→S2, 1→S1. S2: 1→S3, 0→S0. S3: 1→S4 (eşleşme), 0→S2 (1010’un son iki biti “10”). S4: 0→S2 (10110 sonu “10”), 1→S1 (10111 sonu “1”).</li>
    <li>Mealy makinesi 4 durum kullanır (S0–S3); S3'te giriş 1 geldiğinde aynı çevrimde çıkış 1 olur ve durum S1'e döner. Çıkış = durum ∧ giriş olduğundan girişteki bir sıçrama çıkışta kısa bir glitch üretebilir.</li>
    <li>Moore çıktısı yazmaçtan geldiği için temizdir, ancak son bit geldikten bir çevrim sonra görünür. Mealy aynı çevrimde görür. Seçim: çıkışın bir sonraki devreye saatli gireceği yerlerde Moore, gecikmenin kritik olduğu yerlerde Mealy tercih edilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: saatli blokta bloklayan atama kullanmak veya sıfırlamayı unutmak.</strong> <code>always_ff</code> içinde <code>=</code> kullanmak, aynı çevrimde bir sonraki satırın güncel değeri görmesine ve farklı simülatör/sentez sonuçlarına (yarış) yol açar; daima <code>&lt;=</code> kullanın. Ayrıca <code>rst</code> sinyalini bütün durum yazmaçları için ele alın; sıfırlanmayan bir FSM, FPGA yapılandırmasındaki rastgele başlangıç durumundan dolayı kilitlenebilir. Testbench'te sıfırlamayı yeterince uzun tutup çıkışları o anda denetleyin.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 74LS74 gibi bir D flip-flopu ile deney yaparken kurulum/tutma sürelerini veri sayfasından okuyun (LS ailesinde onlarca nanosaniye). Eski TTL serilerinde kullanılmayan SET/CLEAR bacaklarını pasif seviyeye (yüksek) bağlamayı unutmayın; aksi halde çıkış rastgele sıfırlanır. Modern FPGA'da ise ilk get-up (bring-up) işi aynıdır: saat geldi mi, reset bırakıldı mı, ilk yazmaç doğru değeri alıyor mu? Bunları ILA ile tek tek doğrulayın.
</div>
`;
