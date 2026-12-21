export default String.raw`
<h3>Boolean cebrinin kuralları</h3>
<p>Boolean cebri, $\{0,1\}$ kümesi üzerinde üç işlemle çalışır: AND ($\cdot$), OR ($+$) ve NOT ($'$). Bütün karmaşık devreler bu üç işlemin bileşiminden doğar. En sık kullanacağımız özdeşlikler:</p>
<div class="fcard"><span class="flabel">TEMEL ÖZDEŞLİKLER</span>
  <div class="fmath">$$A + 0 = A,\quad A \cdot 1 = A,\quad A + 1 = 1,\quad A \cdot 0 = 0,\quad A + A' = 1,\quad A \cdot A' = 0$$</div>
  <p>Değişme, birleşme ve dağılma özellikleri geçerlidir: $A(B+C) = AB + AC$. Ayrıca yutma yasaları $A + AB = A$ ve $A(A+B) = A$ sadeleştirmede büyük kolaylık sağlar.</p></div>

<div class="fcard"><span class="flabel">DE MORGAN YASALARI</span>
  <div class="fmath">$$(A \cdot B)' = A' + B', \qquad (A + B)' = A' \cdot B'$$</div>
  <p>Genel biçimi: $(A_1 \cdot A_2 \cdots A_n)' = A_1' + A_2' + \cdots + A_n'$ ve $(A_1 + \cdots + A_n)' = A_1' \cdot \cdots \cdot A_n'$. Kapı şemasında kabarcık (inversion bubble) taşımak bu kuralın görsel karşılığıdır: "kabarcığı kapıdan geçirirken AND ↔ OR olur".</p></div>

<h3>Çözümlü örnek 1: doğruluk tablosundan kanonik SOP'a</h3>
<div class="worked">
  <h4>$F(A,B,C) = 1$ ise $\{1,3,5,7\}$ minterimlerinde</h4>
  <ol>
    <li>Minterimler: $m_1 = A'B'C$, $m_3 = A'BC$, $m_5 = AB'C$, $m_7 = ABC$.</li>
    <li>Kanonik toplam: $F = A'B'C + A'BC + AB'C + ABC$.</li>
    <li>Cebirsel sadeleştirme: $A'C(B'+B) + AC(B'+B) = A'C + AC = C(A'+A) = C$.</li>
    <li>Sonuç: fonksiyon yalnızca $C$ değişkenine eşittir; 4 minterimli devre tek bir tele indirgenir.</li>
  </ol>
</div>

<h3>Çözümlü örnek 2: Karnaugh haritasıyla çoğunluk fonksiyonu</h3>
<div class="worked">
  <h4>$M(A,B,C) = 1$ ise en az iki giriş 1 (minterimler 3,5,6,7)</h4>
  <p>3 değişkenli harita 2 satır (A) × 4 sütun (BC: 00, 01, 11, 10) düzenindedir. Min-terimler:</p>
  <ol>
    <li>$m_3 = A'BC$ (satır A=0, sütun BC=11), $m_5 = AB'C$ (A=1, BC=01), $m_6 = ABC'$ (A=1, BC=10), $m_7 = ABC$ (A=1, BC=11).</li>
    <li>Gruplar: $(m_7,m_6) \Rightarrow AB$; $(m_7,m_5) \Rightarrow AC$; $(m_3,m_7) \Rightarrow BC$.</li>
    <li>En sade SOP: $M = AB + AC + BC = AB + C(A+B)$. İki seviyeli AND-OR ile 3 AND + 1 OR (3 girişli) ya da 5 iki girişli kapı gerekir.</li>
    <li>Kontrol: $A=B=C=1$ için üç terim de 1; yalnızca bir giriş 1 iken hiçbir terim 1 değildir.</li>
  </ol>
</div>

<h3>Çözümlü örnek 3: NAND kapılarıyla her şey</h3>
<div class="worked">
  <h4>NOT, AND ve OR'u yalnızca 2 girişli NAND ile kurmak</h4>
  <ol>
    <li>NOT: girişleri birleştir: $\mathrm{NAND}(A,A) = (A \cdot A)' = A'$ (1 kapı).</li>
    <li>AND: $\mathrm{NAND}(A,B)$ çıkışını bir NOT (yani ikinci bir NAND) ile ters çevir: $((AB)')' = AB$ (2 kapı).</li>
    <li>OR: önce her girişi NAND ile tersle, sonra $\mathrm{NAND}(A',B') = (A'B')' = A + B$ (De Morgan; 3 kapı).</li>
    <li>Dolayısıyla herhangi bir SOP ifadesi yalnızca NAND kapılarıyla üretilebilir; bu, NAND'ın evrensel kapı olmasının kanıtıdır.</li>
  </ol>
</div>

<h3>CMOS kapıların içi ve dinamik güç</h3>
<p>CMOS evirici bir PMOS (üstte, besleme ile çıkış arasında) ve bir NMOS (altta, çıkış ile toprak arasında) içerir. Giriş 0 iken PMOS iletir, NMOS keser, çıkış $V_{DD}$'ye çekilir; giriş 1 iken NMOS iletir, çıkış 0'a iner. Kararlı durumda iki transistörden biri her zaman kesik olduğundan statik akım yolu yoktur. Güç tüketimi esas olarak yük kapasitelerinin her çevrimde doldurulup boşaltılmasından gelir:</p>
<div class="fcard"><span class="flabel">DİNAMİK GÜÇ</span>
  <div class="fmath">$$P_{dyn} = \alpha\, C\, V_{DD}^2\, f$$</div>
  <p>$\alpha$ anahtarlama etkinliği (0–1), $C$ toplam yük kapasitesi, $f$ saat frekansı. Gerilim karesel etki ettiği için 3,3 V'tan 1,8 V'a inmek gücü yaklaşık $(1{,}8/3{,}3)^2 \approx 0{,}30$ katına düşürür.</p></div>

<div class="worked">
  <h4>Örnek hesap: tek bir kapının dinamik gücü</h4>
  <ol>
    <li>Verilenler: $C = 15\ \text{pF}$, $V_{DD} = 3{,}3\ \text{V}$, $f = 100\ \text{MHz}$, $\alpha = 0{,}2$.</li>
    <li>$P = 0{,}2 \times 15\times10^{-12} \times (3{,}3)^2 \times 10^8$.</li>
    <li>$= 0{,}2 \times 15\times10^{-12} \times 10{,}89 \times 10^8 = 3{,}27\times10^{-3}\ \text{W} \approx 3{,}3\ \text{mW}$.</li>
    <li>Aynı devre 10.000 kapı içerirse ve hepsi aynı etkinlikte olsaydı: $32{,}7\ \text{W}$ — bu yüzden büyük çiplerde saat kapılama (clock gating) ve düşük gerilim şarttır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: "NAND = tersli AND, fark etmez" ya da kablosuz (floating) CMOS girişi bırakmak.</strong> NAND'ın çıkışı sadece AND'in tersi değildir; devre topolojisi (paralel PMOS / seri NMOS) ve dolayısıyla gecikme/güç özellikleri farklıdır. Ayrıca bağlanmamış bir CMOS girişi belirsiz bir gerilimde yüzer, her iki transistörü de kısmen iletime sokar ve güç tüketimini artırıp kararsızlık üretir. Kullanılmayan girişler mutlaka besleme veya toprağa bağlanmalı ya da etkinleştirme kapısıyla kapılanmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 74LS00 gibi bir TTL yongasıyla ilk deneyinizi yaparken besleme bacaklarını (14 = VCC, 7 = GND) bağlamadan sinyal uygulamayın. Boşta kalan TTL girişleri "1" gibi davranır ama gürültüye açıktır; kullanılmayan girişleri 1 kΩ ile VCC'ye çekin. Probunuzun toprak klibini yonga toprağına en kısa yoldan bağlayın; uzun toprak teli 100 MHz'de ölçümü bozar.
</div>

<h3>Karnaugh haritasından devreye: pratik akış</h3>
<table>
  <thead><tr><th>Adım</th><th>Yapılan</th><th>Kontrol</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Girdi değişken sayısını belirle, doğruluk tablosunu doldur</td><td>Satır sayısı $2^n$ mi?</td></tr>
    <tr><td>2</td><td>1'leri Gray kodlu K-map'e taşı</td><td>Komşu hücreler tek bit farklı mı?</td></tr>
    <tr><td>3</td><td>En büyük 1, 2, 4, 8'lik grupları çerçevele (kenarlar sarar)</td><td>Her 1 en az bir grupta mı?</td></tr>
    <tr><td>4</td><td>Her grup için elenen değişkenleri yaz</td><td>Grup boyu $2^k$ ise $k$ değişken elenir</td></tr>
    <tr><td>5</td><td>Terimleri topla, gereksiz (essential olmayan) grupları at</td><td>K-map ile cebirsel sonuç aynı mı?</td></tr>
  </tbody>
</table>
<p>Dört değişkenli haritalarda 16 hücre vardır ve döngüsel sarmayı unutmamak gerekir: sol kenar sağ kenara, üst kenar alt kenara komşudur. Daha fazla değişken için Quine–McCluskey algoritması veya sentez aracının Espresso benzeri minimizasyonu kullanılır. FPGA'da nihai ölçüt kapı sayısı değil, kaç adet $k$ girişli LUT kullanıldığı ve kritik yolun kaç LUT seviyesi olduğudur.</p>
`;
