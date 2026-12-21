export default String.raw`
<h3>Kontrol döngüsünün anatomisi</h3>
<p>Bir kontrol sistemi, hedefe ulaşmak için <em>ölçer, karşılaştırır, karar verir ve eyler</em>. Bu döngüyü tek bir denklemle yazmak mümkündür: ileri yol <span class="inline-math">$G(s)$</span> (tesis + aktüatör), geri besleme yolu <span class="inline-math">$H(s)$</span> (sensör) ve negatif birim geri beslemede kapalı çevrim transfer fonksiyonu</p>
<div class="fcard">
  <span class="flabel">Kapalı çevrim</span>
  <div class="fmath">$$T(s)=\frac{Y(s)}{R(s)}=\frac{G(s)}{1+G(s)H(s)},\qquad S(s)=\frac{1}{1+G(s)H(s)}$$</div>
  <p><span class="inline-math">$S(s)$</span> duyarlılık fonksiyonudur: tesis kazancı <span class="inline-math">$G$</span>’deki bağıl değişimin çıktıya ne kadar yansıdığını verir. <span class="inline-math">$|S(j\omega)|$</span> küçükse bozucular ve model hatası bastırılıyor demektir; ancak <span class="inline-math">$S$</span>’yi her frekansta küçültmek mümkün değildir (Bode duyarlılık integrali).</p>
</div>
<table>
  <thead><tr><th>Özellik</th><th>Açık çevrim</th><th>Kapalı çevrim (geri beslemeli)</th></tr></thead>
  <tbody>
    <tr><td>Çıktı ölçümü</td><td>Yok</td><td>Var (sensör)</td></tr>
    <tr><td>Bozucu etkisi</td><td>Doğrudan çıktıya yansır</td><td>Bastırılır (yüksek kazanç / integral)</td></tr>
    <tr><td>Model hatası</td><td>Doğrudan hata üretir</td><td>Döngü kazancı kadar azaltılır</td></tr>
    <tr><td>Maliyet</td><td>Düşük, basit</td><td>Sensör, filtre, hesaplama, ayar</td></tr>
    <tr><td>Risk</td><td>Kararsızlık yok (açık çevrim kararlıysa); ama çıktı kalitesi belirsiz</td><td>Gecikme ve fazla kazanç salınım/kararsızlık üretebilir</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 1 — Termostatın histerezis bandı</h4>
  <ol>
    <li>Oda sıcaklığı saatte ortalama <span class="inline-math">$0{,}8\,^\circ\mathrm{C}/\mathrm{sa}$</span> soğuyor, ısıtıcı açıkken <span class="inline-math">$3{,}2\,^\circ\mathrm{C}/\mathrm{sa}$</span> ısınıyor.</li>
    <li>Eşikler 21 °C (aç) ve 23 °C (kapat) ise bant <span class="inline-math">$\Delta T = 2\,^\circ\mathrm{C}$</span>’dir.</li>
    <li>Isınma süresi: <span class="inline-math">$t_{\mathrm{on}} = 2/3{,}2 = 0{,}625\ \mathrm{sa} = 37{,}5\ \mathrm{dk}$</span>; soğuma süresi <span class="inline-math">$t_{\mathrm{off}} = 2/0{,}8 = 2{,}5\ \mathrm{sa} = 150\ \mathrm{dk}$</span>.</li>
    <li>Periyot <span class="inline-math">$P = 187{,}5\ \mathrm{dk}$</span>, görev oranı <span class="inline-math">$t_{\mathrm{on}}/P = 0{,}625/3{,}125 = \%20$</span>. Histerezis bantı daraltmak (ör. 22,0–22,2 °C) anahtarlama sıklığını 10 kat artırır; röle ömrünü kısaltır. Ortalama enerji aynı kalır, konfor standart sapması düşer.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Geri besleme bir model hatasını nasıl ezer?</h4>
  <ol>
    <li>Birim geri beslemeli bir sistemde <span class="inline-math">$G = 10$</span> sanılıyor, gerçekte <span class="inline-math">$G = 12$</span> (%20 hata). Açık çevrim çıkışı <span class="inline-math">$12/10 = 1{,}20$</span>, yani %20 sapar.</li>
    <li>Kapalı çevrim: tasarımda <span class="inline-math">$T = 10/11 = 0{,}909$</span>; gerçekleşen <span class="inline-math">$T = 12/13 = 0{,}923$</span>.</li>
    <li>Bağıl hata: <span class="inline-math">$(0{,}923 - 0{,}909)/0{,}909 \approx \%1{,}5$</span>. Duyarlılık <span class="inline-math">$S = 1/(1+G) = 1/11 = 0{,}091$</span>; <span class="inline-math">$|S|\cdot \Delta G/G = 0{,}091 \times 0{,}20 = \%1{,}8$</span> (küçük fark doğrusal olmayan orandan gelir).</li>
    <li>Sonuç: geri besleme, ileri yol kazancını <span class="inline-math">$1+G$</span> kadar “büyütmüş gibi” davranır; ama bu yalnızca döngü kararlıysa geçerlidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Açık mı kapalı mı daha ekonomik?</h4>
  <ol>
    <li>Bir fırında sıcaklık hedefi 200 °C. Açık çevrim: ısıtıcı gücünü kalibre edip sabit tutuyorsunuz; kapı açıldığında 12 °C düşüyor ve 4 dakika geri gelmiyor.</li>
    <li>Kapalı çevrim PID: kapı açıklığı bir bozucu; termokupl sıcaklığı ölçünce denetleyici gücü tam açıyor ve 40 saniyede toparlıyor.</li>
    <li>Maliyet: bir termokupl (~), bir denetleyici ve ayar işçiliği. Kazanç: her kapı açılışında ürün bozulmasını önlemek. Yılda 500 açılış varsa geri besleme kendini birkaç haftada amorti eder.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> “Geri besleme her sorunu çözer” sanmak. Geri besleme yalnızca ölçebildiğinizi düzeltir; sensör gürültüsü, ölü zaman ve doyum döngüyü kullanılamaz hâle getirebilir. Ayrıca geri beslemenin fazladan faz gecikmesi eklediğini ve yüksek kazançta kararsızlık üretebileceğini unutmamak gerekir.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Endüstriyel tesislerde kontrol mantığı PLC’lerde IEC 61131-3 dilleriyle (LD, FBD, SCL/ST) yazılır; enstrüman etiketleri ISA-5.1, operatör ekranları ISA-101 ilkeleriyle düzenlenir. Her döngünün bir “manuel” modu, limit alarmı ve güvenli kesme (interlock) mantığı olmalıdır. Kontrol tasarımı kötü ayardan değil, çoğu zaman tanımsız mod geçişinden ve eksik sınır kontrolünden zarar görür.
</div>

<h3>Bu derste izleyeceğiniz yol</h3>
<div class="key-grid">
  <div><strong>00–02 · Model ve dil</strong><span>Açık/kapalı çevrim, kütle-yay-damper, RC, DC motor, Laplace, transfer fonksiyonu, kutuplar.</span></div>
  <div><strong>03–05 · Kararlılık ve frekans</strong><span>Zaman cevabı, Routh-Hurwitz, kök yer eğrisi, Bode, Nyquist, marjlar.</span></div>
  <div><strong>06–07 · PID ve ileri yapılar</strong><span>P, I, D, pratik PID, Ziegler–Nichols, AMIGO, ileri besleme, kaskad, kazanç zamanlama.</span></div>
  <div><strong>08–09 · Durum uzayı ve kestirim</strong><span>Durum denklemleri, kontrol edilebilirlik, kutup atama, LQR, gözlemci, Kalman.</span></div>
  <div><strong>10–11 · Ayrık ve doğrusal olmayan</strong><span>z-dönüşümü, ZOH, dijital PID, gecikme, doyum, histerezis, kayan kipli.</span></div>
  <div><strong>12 · Gerçek sistemler</strong><span>Gimbal, quadrotor, güdüm, otopilot: bütün parçaların birleşimi.</span></div>
</div>
`;
