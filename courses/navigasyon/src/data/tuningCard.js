// "Kalman Ayar Kartı" — ansiklopedinin derse özgü ek sekmesi (saha föyü)
export const tuningCard = String.raw`
<div class="tune-hero">
  <strong>Kalman ayarı bir formül değil, modelin dürüstlüğüdür.</strong>
  <span>Q modele ne kadar güvendiğinizi, R sensöre ne kadar güvendiğinizi söyler. Filtre bu iki sayıyı her adımda yenilik (innovation) üzerinden tartar: <b>K = P⁻Hᵀ(HP⁻Hᵀ + R)⁻¹</b>. Q büyürse kazanç artar ve filtre ölçüme koşar; R büyürse filtre modele sarılır, yavaşlar.</span>
</div>

<h3>1 · 1B Tezgâh: kazanç ve kovaryans yakınsaması</h3>
<div class="fcard">
  <span class="flabel">SABİT KONUM İÇİN KAPALI ÇÖZÜM</span>
  <div class="fmath">$$P_k^- = P_{k-1}+Q,\qquad S_k=P_k^-+R,\qquad K_k=\frac{P_k^-}{S_k},\qquad P_k=(1-K_k)P_k^-$$</div>
  <p>Denge durumunda $P_k=P_{k-1}=P_\infty$ olur ve $P_\infty^2+Q P_\infty-Q R=0$ denkleminin pozitif kökü alınır:</p>
  <div class="fmath">$$P_\infty=\frac{-Q+\sqrt{Q^2+4QR}}{2},\qquad K_\infty=\frac{P_\infty+Q}{P_\infty+Q+R}$$</div>
</div>
<div class="worked">
  <h4>Örnek: Q = 0,01 m² ve R = 4 m² (σ_ölçüm = 2 m)</h4>
  <ol>
    <li>İlk adım: önsel $P_0=100$ m², $P_1^-=100{,}01$ m², $S_1=104{,}01$ m² → $K_1\approx0{,}9615$.</li>
    <li>Ölçüm $z_1=10$ m ise $x̂_1=0+0{,}9615\times10=9{,}615$ m, $P_1=(1-0{,}9615)\times100{,}01\approx3{,}846$ m² (σ≈1,96 m).</li>
    <li>Kararlı hâl: $P_\infty=(-0{,}01+\sqrt{0{,}0001+0{,}16})/2=0{,}1951$ m² → $K_\infty=0{,}2051/4{,}2051\approx0{,}0488$.</li>
    <li>Yani ilk ölçümde %96 ölçüme güvenen filtre, 40 ölçüm sonra ölçümün yalnızca ~%5’ini modele karıştırır. Q’yu 0,2 yaparsanız $P_\infty\approx0{,}80$ m² ve $K_\infty\approx0{,}20$ olur: manevrayı daha hızlı izler, gürültüyü daha çok geçirir.</li>
  </ol>
</div>

<h3>2 · Q ve R nasıl seçilir?</h3>
<table>
  <thead><tr><th>Kaynak</th><th>R veya Q tahmini</th><th>Tipik büyüklük</th><th>Not</th></tr></thead>
  <tbody>
    <tr><td>GNSS kod konumu</td><td>R (konum)</td><td>σ = 2–6 m (HDOP’a bağlı)</td><td>σ_pos = UERE × DOP; gerçek σ’yı olduğundan küçük almak filtreyi aşırı özgüvenli yapar.</td></tr>
    <tr><td>GNSS taşıyıcı faz (RTK)</td><td>R (konum)</td><td>σ = 1–3 cm (fixed)</td><td>Sabit çözüm bayrağı düştüğünde R anında büyütülmeli veya ölçüm atılmalı.</td></tr>
    <tr><td>MEMS jiroskop</td><td>Q (tutum süreci)</td><td>bias 10–100 °/h, ARW 0,3–2 °/√h</td><td>Taktik sınıf: bias 1–10 °/h, ARW 0,1–0,5 °/√h.</td></tr>
    <tr><td>MEMS ivmeölçer</td><td>Q (hız süreci)</td><td>VRW 0,02–0,1 m/s/√h; bias 5–50 mg</td><td>1 mg ≈ 0,00981 m/s²; 60 s’de ½·b·t² ile 1,8 m konum etkisi.</td></tr>
    <tr><td>Barometre</td><td>R (irtifa)</td><td>σ = 0,3–1 m kısa vadede</td><td>Saatler içinde onlarca metre kayar; mutlak ölçek GNSS ile düzeltilmeli.</td></tr>
    <tr><td>Manyetometre</td><td>R (baş açısı)</td><td>2–10° (kalibreli)</td><td>Demir aksam yakınında R büyütülür; sapma modeli güncel tutulur.</td></tr>
  </tbody>
</table>
<div class="tune-rule">
  <div><b>Q ↑ (modele güven azalır)</b><p>Kovaryans P büyür → kazanç K artar → filtre ölçümü daha çok dinler. Manevrayı hızlı izler, ama ölçüm gürültüsü kestirime sızar.</p></div>
  <div><b>R ↑ (sensöre güven azalır)</b><p>Yenilik kovaryansı S büyür → kazanç K düşer → filtre modele sarılır. Daha pürüzsüz ama gecikmeli (lag) bir kestirim verir.</p></div>
</div>

<h3>3 · Yenilik testi: filtre tutarlı mı?</h3>
<div class="fcard">
  <span class="flabel">TUTARLILIK ÖLÇÜTLERİ</span>
  <div class="fmath">$$\text{NIS}_k=y_k^{\mathsf T}S_k^{-1}y_k,\qquad y_k=z_k-H_k\hat{x}_k^-,\qquad S_k=H_kP_k^-H_k^{\mathsf T}+R_k$$</div>
  <p>Ölçüm boyutu $m$ ise tutarlı bir filtrede $\mathbb E[\text{NIS}_k]=m$, durum boyutu $n$ ise Monte Carlo’da $\mathbb E[\text{NEES}_k]=n$ olur. Tek adımda $m=1$ için %95 kabul aralığı yaklaşık $[0{,}001;\ 5{,}02]$, $m=2$ için $[0{,}051;\ 7{,}38]$’dir; $N$ adımlık ortalama $m$ çevresinde $\pm 2\sqrt{2m/N}$ bandında kalmalıdır.</p>
</div>
<div class="tune-formula">
  <span class="tune-chip">NIS ortalama ≫ m → R çok küçük veya Q çok küçük</span>
  <span class="tune-chip">NIS ortalama ≪ m → R çok büyük veya Q çok büyük</span>
  <span class="tune-chip">Yenilikte sistematik işaret → model/bias hatası</span>
  <span class="tune-chip">Kesintiden sonra ani sıçrama → Q gerçek manevrayı temsil etmiyor</span>
</div>

<h3>4 · Ayar kontrol listesi</h3>
<div class="key-grid">
  <div><strong>1 · Birimleri teyit et</strong><span>m², (°/s)², (m/s)² gibi birimler matris boyunca tutarlı olmalı; derece ile radyan karıştırmak kazancı bozar.</span></div>
  <div><strong>2 · R’yi durgun veriden ölç</strong><span>Sabit bir hedefte ölçüm varyansını hesapla; veri sayfası değerini olduğu gibi kopyalama, gerçek ortam gürültüsünü kullan.</span></div>
  <div><strong>3 · Q’yu manevradan çıkar</strong><span>Sabit hız modeli kullanıyorsan ivme değişimlerinin gücünü (PSD) Q olarak yaz; Q=0 vermek filtresini gerçeğe kör eder.</span></div>
  <div><strong>4 · Tutarlılığı izle</strong><span>NIS/NEES, yenilik ortalaması ve kovaryans elipsinin gerçek hata dağılımıyla örtüşmesini kaydet.</span></div>
  <div><strong>5 · Joseph formu kullan</strong><span>P = (I−KH)P⁻(I−KH)ᵀ + KRKᵀ; kovaryansın simetrik ve pozitif tanımlı kalmasını güvenceye alır.</span></div>
  <div><strong>6 · Ölçek ve kapı koy</strong><span>Çok büyük yenilikleri (NIS eşiği aşan) reddetmek yerine R’yi geçici büyüt; filtrenin tek bozuk ölçümle savrulmasını engelle.</span></div>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Daha küçük R her zaman daha iyi doğruluk verir” sanmak. R gerçek gürültüden küçük seçilirse kazanç aşırı büyür, filtre ölçüm gürültüsünü ve çoklu yol sıçramalarını gerçek sanar; kovaryans olduğundan küçük görünür ve yenilik testi başarısız olur. Benzer şekilde Q’yu aşırı büyütmek de kalman filtresini gürültülü bir alçak geçiren filtreden farksız bırakır.
</div>
<div class="callout field">
  <strong>Sahadan not.</strong> Sahada ilk bakılacak üç şey: (1) kovaryans elipsinin yönü gidilen yola uyuyor mu, (2) GNSS kesintisinde elips makul hızda mı büyüyor, (3) kesinti sonrası ilk güncellemede yenilik vektörü beklenen 2σ içinde mi? Üçü de tutarlıysa ayar büyük ölçüde doğrudur; değilse önce ölçüm modeli ve sensör kalibrasyonuna, sonra Q/R değerlerine bakılır.
</div>
`;
