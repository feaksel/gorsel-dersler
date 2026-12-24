export default String.raw`
<h3>Devir-teslim (Handover) ve göreli hata elipsoidi</h3>
<p>Orta safhadan terminal arayıcıya geçiş anında (<em>handover</em>), arayıcının hedefi kendi görüş alanında (FOV) yakalayabilmesi mutlak koordinatlara değil, <strong>platformun kestirdiği hedef konumu ile gerçek hedef arasındaki göreli hataya</strong> bağlıdır:</p>

<div class="fcard">
  <span class="flabel">GÖRELİ DEVİR-TESLİM HATA BÜTÇESİ (ÇAPRAZ EKSEN)</span>
  <div class="fmath">$$\mathbf{e}_{\text{göreli}} = \mathbf{e}_{\text{hedef}} - \mathbf{e}_{\text{platform}}, \qquad \sigma_{\text{göreli}}^2 = \sigma_{\text{radar}}^2 + \sigma_{\text{yaş}}^2 + \sigma_{\text{manevra}}^2 + \sigma_{\text{INS}}^2 - 2\rho\,\sigma_{\text{ortak}}^2$$</div>
  <p>Eğer öz-platform yalnızca kendi yardımsız INS’ine güveniyorsa <span class="inline-math">$\rho = 0$</span> olur ve radar + INS varyansları doğrudan toplanır. Platform da aynı gözetleme radarıyla izlenip güncelleniyorsa ortak radar bias/atmosfer hataları fark alınırken (<span class="inline-math">$-2\rho\sigma_{\text{ortak}}^2$</span>) kısmen iptal edilir.</p>
</div>

<h3>Odak düzlemine açısal izdüşüm ve 3σ koni kriteri</h3>
<p>Arayıcı başlık hedefi kalan menzil <span class="inline-math">$R_{\text{kalan}}$</span> üzerinden açısal uzayda (yanca <span class="inline-math">$\psi$</span>, yükseliş <span class="inline-math">$\epsilon$</span>) görür. Metre cinsinden çapraz belirsizliğe ek olarak platformun kendi tutum (yönelim) hatası <span class="inline-math">$\sigma_{\text{tutum}}$</span> doğrudan açısal uzaya eklenir:</p>
<div class="fcard">
  <span class="flabel">ODAK DÜZLEMİ AÇISAL 1σ VE 3σ KONİ KRİTERİ</span>
  <div class="fmath">$$\sigma_{\text{açı}} = \sqrt{\left(\frac{\sigma_{\text{göreli,çapraz}}}{R_{\text{kalan}}}\right)^2 + \sigma_{\text{tutum}}^2}, \qquad \mathrm{Marj} = \theta_{\text{FOV,yarı}} - 3\sigma_{\text{açı}}$$</div>
  <p>İzotropik dairesel FOV yarı açısı <span class="inline-math">$\theta_{\text{FOV,yarı}}$</span> için 2 boyutlu analitik kilitlenme (ilk bakışta FOV içinde kalma) olasılığı:</p>
  <div class="fmath">$$P_{\text{lock}} = 1 - \exp\!\left(-\frac{\theta_{\text{FOV,yarı}}^2}{2\,\sigma_{\text{açı}}^2}\right)$$</div>
  <p>Örneğin <span class="inline-math">$\theta_{\text{FOV,yarı}} = 3\sigma_{\text{açı}}$</span> olduğunda <span class="inline-math">$P_{\text{lock}} = 1 - e^{-4{,}5} \approx \%98{,}89$</span>; <span class="inline-math">$2\sigma_{\text{açı}}$</span> olduğunda <span class="inline-math">$\%86{,}47$</span>; <span class="inline-math">$3{,}5\sigma_{\text{açı}}$</span> olduğunda ise <span class="inline-math">$\%99{,}78$</span> olur.</p>
</div>

<h3>Erken açma vs. geç açma ödünleşimi</h3>
<p>Devir-teslim menzili <span class="inline-math">$R_{\text{kalan}}$</span> seçilirken iki karşıt fizik yasası çarpışır: <strong>(1) Açısal geometri</strong> (<span class="inline-math">$\sigma_{\text{açı}} \propto 1/R_{\text{kalan}}$</span> — uzak açmak iyidir) ve <strong>(2) Radar/RF menzil denklemi</strong> (<span class="inline-math">$\mathrm{SNR} \propto R_{\text{kalan}}^{-4}$</span> — yakın açmak iyidir). Optimal devir-teslim penceresi, hem <span class="inline-math">$\mathrm{SNR}(R) \ge \mathrm{SNR}_{\min}$</span> hem de <span class="inline-math">$3\sigma_{\text{açı}}(R) \le \theta_{\text{FOV,yarı}}$</span> koşullarının birlikte sağlandığı aralıktır.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Devir-teslim odak düzlemi hesabı ve P_lock</h4>
  <ol>
    <li>Kalan menzil <span class="inline-math">$R_{\text{kalan}} = 10\ \text{km}$</span>; çapraz göreli hatalar: radar <span class="inline-math">$80\ \text{m}$</span>, INS <span class="inline-math">$60\ \text{m}$</span>, veri yaşı/manevra <span class="inline-math">$50\ \text{m}$</span>; tutum hatası <span class="inline-math">$\sigma_{\text{tutum}} = 0{,}20^\circ \approx 3{,}49\ \text{mrad}$</span>.</li>
    <li>Toplam çapraz 1σ: <span class="inline-math">$\sigma_{\text{çapraz}} = \sqrt{80^2 + 60^2 + 50^2} = \sqrt{12500} \approx 111{,}8\ \text{m}$</span>.</li>
    <li>Konum kaynaklı açısal 1σ: <span class="inline-math">$111{,}8 / 10\,000 = 11{,}18\ \text{mrad} \approx 0{,}641^\circ$</span>.</li>
    <li>Tutum dahil toplam açısal 1σ: <span class="inline-math">$\sqrt{11{,}18^2 + 3{,}49^2} = 11{,}71\ \text{mrad} \approx 0{,}671^\circ$</span> → <span class="inline-math">$3\sigma_{\text{açı}} = 2{,}01^\circ$</span>.</li>
    <li>Arayıcı yarı FOV açısı <span class="inline-math">$2{,}5^\circ$</span> ise marj <span class="inline-math">$+0{,}49^\circ$</span> ve <span class="inline-math">$P_{\text{lock}} = 1 - \exp(-2{,}5^2 / (2\times 0{,}671^2)) = 1 - e^{-6{,}94} \approx \%99{,}90$</span>!</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Arayıcıyı 10 km yerine 4 km’de (geç) açmanın sonucu</h4>
  <ol>
    <li>Aynı <span class="inline-math">$\sigma_{\text{çapraz}} = 111{,}8\ \text{m}$</span> ve <span class="inline-math">$\sigma_{\text{tutum}} = 3{,}49\ \text{mrad}$</span> değerleriyle <span class="inline-math">$R_{\text{kalan}} = 4\ \text{km}$</span> yapalım.</li>
    <li>Konum kaynaklı açısal 1σ: <span class="inline-math">$111{,}8 / 4000 = 27{,}95\ \text{mrad} \approx 1{,}60^\circ$</span>; tutumla toplam <span class="inline-math">$1{,}61^\circ$</span>.</li>
    <li><span class="inline-math">$3\sigma_{\text{açı}} = 4{,}84^\circ$</span>! Yarı FOV <span class="inline-math">$2{,}5^\circ$</span> olduğundan marj <span class="inline-math">$-2{,}34^\circ$</span> (taşma var) ve <span class="inline-math">$P_{\text{lock}} = 1 - \exp(-2{,}5^2/(2\times 1{,}61^2)) \approx \%70{,}0$</span>’a çöker!</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Öz-platform ortak sensör iptalinin kilitlenme olasılığına etkisi</h4>
  <ol>
    <li>Hedef radar hatası <span class="inline-math">$90\ \text{m}$</span>, platform izleme hatası <span class="inline-math">$90\ \text{m}$</span> ve ortak mod korelasyonu <span class="inline-math">$\rho = 0{,}75$</span>, kalan menzil <span class="inline-math">$6\ \text{km}$</span>, yarı FOV <span class="inline-math">$2{,}5^\circ$</span>.</li>
    <li>İptal yokken (<span class="inline-math">$\rho=0$</span>): <span class="inline-math">$\sigma_{\text{çapraz}} = 127{,}3\ \text{m} \Rightarrow \sigma_{\text{açı}} = 1{,}215^\circ \Rightarrow P_{\text{lock}} = \%88{,}0$</span>.</li>
    <li>Ortak hata iptaliyle (<span class="inline-math">$\rho=0{,}75$</span>): <span class="inline-math">$\sigma_{\text{çapraz}} = 90\sqrt{2(1-0{,}75)} = 63{,}6\ \text{m} \Rightarrow \sigma_{\text{açı}} = 0{,}608^\circ \Rightarrow P_{\text{lock}} = \%99{,}98$</span>!</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Odak düzlemi hesabında yalnızca çapraz konum hatasını (<span class="inline-math">$\sigma_{\text{çapraz}}/R$</span>) alıp platformun kendi tutum (yalpa/yunuslama/sapma) ve arayıcı montaj hizalama hatasını (<span class="inline-math">$\sigma_{\text{tutum}}$</span>) unutmak, özellikle uzun <span class="inline-math">$R_{\text{kalan}}$</span> mesafelerinde gerçek açısal elipsi önemli ölçüde eksik gösterir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 3σ elipsi tek bakışlık FOV’dan biraz taşsa bile arayıcı mekanik/elektronik tarama yapıyorsa “arama alanı (FOR)” içinde kilitlenebilir; ancak her ek tarama çubuğu zaman kaybettirir ve dinamik hedefte kalan menzili daraltır (<em>Zarchan, Tactical and Strategic Missile Guidance; Yanushevsky, Modern Missile Guidance</em>).
</div>
`;
