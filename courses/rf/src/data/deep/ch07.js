export default String.raw`
<h3>Anten ailelerine genel bakış: uygulama geometriyi belirler</h3>
<p>Anten seçimi; bant genişliği, kazanç, hüzme genişliği, polarizasyon, boyut, ağırlık, maliyet ve güç dayanımı arasındaki ödünleşmelerle yapılır. Hiçbir anten ailesi bütün ölçütlerde üstün değildir. Aşağıdaki tablo ders boyunca incelenen ailelerin tipik aralıklarını özetler.</p>
<table>
  <thead><tr><th>Aile</th><th>Tipik kazanç</th><th>Bant genişliği</th><th>Polarizasyon</th><th>Ayırt edici özellik</th></tr></thead>
  <tbody>
    <tr><td>Monopol / dipol</td><td>2–5 dBi</td><td>%5–10 (kalınlaştıkça artar)</td><td>Doğrusal</td><td>Basit, her yöne yakın</td></tr>
    <tr><td>Yagi-Uda</td><td>6–20 dBi</td><td>%10–20</td><td>Doğrusal</td><td>Yönlü, düşük maliyet, TV/amatör</td></tr>
    <tr><td>Yama (patch)</td><td>5–8 dBi (dizi ile daha yüksek)</td><td>%2–5</td><td>Doğrusal / dairesel</td><td>Düşük profil, PCB üretimi</td></tr>
    <tr><td>Horn</td><td>10–25 dBi</td><td>%30–50</td><td>Doğrusal / dairesel</td><td>Ölçüm standardı, besleme anteni</td></tr>
    <tr><td>Parabolik reflektör</td><td>30–60+ dBi</td><td>%5–15</td><td>Doğrusal / dairesel</td><td>Uydu, radar, derin uzay</td></tr>
    <tr><td>Helisel</td><td>10–15 dBi</td><td>≈1 oktav</td><td>Dairesel</td><td>Eksenel mod, telemetri</td></tr>
    <tr><td>Log-periyodik / spiral</td><td>6–12 dBi</td><td>10:1 ve üzeri</td><td>Doğrusal / dairesel</td><td>EMC ölçümü, geniş bant</td></tr>
    <tr><td>Fazlı dizi / AESA</td><td>20–40+ dBi</td><td>%10–30</td><td>Esnek</td><td>Elektronik tarama, çoklu hüzme</td></tr>
  </tbody>
</table>

<h3>Monopol, dipol ve Yagi-Uda</h3>
<p><strong>Monopol:</strong> Sonsuz iletken bir düzlem üzerine dikilmiş çeyrek dalga tel, görüntü yöntemiyle yarım dalga dipolün yarısına eşdeğerdir. Işıma direnci yarım dipolün yarısı, yani yaklaşık <span class="inline-math">$36{,}5\ \Omega$</span>’dur; yalnızca üst yarı kürede ışır. Gerçek zeminde sonlu toprak düzlemi ve kıvrılan akımlar nedeniyle desen yükselir ve giriş empedansı değişir.</p>
<p><strong>Katlanmış dipol:</strong> Uçları birleştirilmiş iki paralel iletken giriş empedansını yaklaşık dört katına, yani <span class="inline-math">$300\ \Omega$</span>’a çıkarır; 50 Ω koaksiyele 4:1 balunla bağlanır. Geniş bantlıdır ve Yagi antenlerinde tahrikli eleman olarak sık kullanılır.</p>
<p><strong>Yagi-Uda:</strong> Bir tahrikli eleman, bir yansıtıcı (tahrikli elemandan biraz uzun) ve birkaç yönlendiriciden (biraz kısa) oluşur. Yansıtıcı geri ışımayı bastırır, yönlendiriciler dalgayı öne odaklar. Eleman uzunlukları ve aralıkları (tipik <span class="inline-math">$0{,}15\text{–}0{,}25\lambda$</span>) değiştikçe kazanç, ön/arka oranı ve giriş empedansı değişir. 5–10 elemanlı bir Yagi 8–15 dBi kazanç sağlar; bant genişliği %10–20 civarındadır.</p>

<h3>Yama (patch) ve mikroşerit antenler</h3>
<p>Yama anten, dielektrik tabakanın bir yüzündeki iletken yama ile diğer yüzdeki toprak düzleminden oluşur. Yamanın iki kenarı arasında yarım dalga rezonansı oluşur; kenar alanları (fringing) etkin elektriksel boyu uzatır. Yaklaşık tasarım bağıntıları:</p>
<div class="fcard"><span class="flabel">YAMA ANTEN BOYUTLARI</span>
<div class="fmath">$$W\approx\frac{\lambda_0}{2}\sqrt{\frac{2}{\varepsilon_r+1}}, \qquad L\approx0{,}49\,\frac{\lambda_0}{\sqrt{\varepsilon_r}}, \qquad f_0\approx\frac{c}{2L\sqrt{\varepsilon_{\text{eff}}}}$$</div>
<p>Düşük profil, hafiflik ve seri üretim avantajına karşılık dar bant (%2–5), düşük kazanç (5–8 dBi) ve yüzey dalgası kayıpları vardır. Kalın ve düşük dielektrik sabitli alttaş bant genişliğini artırır. Kazancı artırmak için yamalar <span class="inline-math">$\lambda/2$</span> aralıklı dizilere dönüştürülür; dairesel polarizasyon için köşeler kesilir veya iki dik noktadan 90° faz farkıyla beslenir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1 — 2,4 GHz yama anten boyutu (FR-4, εr = 4,4)</h4>
  <ol>
    <li><span class="inline-math">$\lambda_0=3\times10^8/2{,}4\times10^9=12{,}5\ \text{cm}$</span>.</li>
    <li><span class="inline-math">$W\approx(12{,}5/2)\sqrt{2/5{,}4}=6{,}25\cdot0{,}6086=3{,}80\ \text{cm}$</span>.</li>
    <li><span class="inline-math">$L\approx0{,}49\cdot12{,}5/\sqrt{4{,}4}=0{,}49\cdot12{,}5/2{,}098=2{,}92\ \text{cm}$</span>.</li>
    <li>Kenar alanları ve besleme probu nedeniyle gerçek rezonans ölçümle ince ayar ister; toprak düzlemi yamadan en az birkaç kat büyük olmalıdır.</li>
  </ol>
</div>

<h3>Horn, reflektör ve lens antenler</h3>
<p><strong>Horn:</strong> Dalga kılavuzunun ağzı açılarak alanın serbest uzaya yumuşakça uyumlanması sağlanır. Ağız alanı büyüdükçe kazanç artar; geniş bantlıdır ve ölçüm anteni olarak yaygın kullanılır. <strong>Parabolik reflektör:</strong> Odaktaki besleme hornundan çıkan küresel dalga çanak yüzeyinden yansıyıp düzlem dalgaya dönüşür. Çap <span class="inline-math">$D$</span>, frekans ve yüzey verimi <span class="inline-math">$\eta$</span> ile kazanç:</p>
<div class="fcard"><span class="flabel">PARABOLİK ÇANAK KAZANCI VE HÜZME GENİŞLİĞİ</span>
<div class="fmath">$$G=\eta\left(\frac{\pi D}{\lambda}\right)^2, \qquad \mathrm{HPBW}\approx70^\circ\frac{\lambda}{D}, \qquad \frac{f}{D}\approx0{,}25\text{–}0{,}5$$</div>
<p><span class="inline-math">$f/D$</span> oranı aydınlatma düzenini belirler: küçük <span class="inline-math">$f/D$</span> derin çanak, daha düzgün aydınlatma; büyük <span class="inline-math">$f/D$</span> sığ çanak, beslemenin gölgelemesi azalır. Cassegrain düzeninde ikincil bir yansıtıcı beslemeyi çanağın arkasına taşır; ofset çanakta besleme ana hüzmenin dışındadır. Lens antenler dielektrik kırılmayla dalgayı odaklar, milimetre dalgada besleme gölgelemesini azaltır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 2 — 1,2 m çanak, 12 GHz, η = 0,65</h4>
  <ol>
    <li><span class="inline-math">$\lambda=3\times10^8/12\times10^9=0{,}025\ \text{m}=2{,}5\ \text{cm}$</span>.</li>
    <li><span class="inline-math">$\pi D/\lambda=\pi\cdot1{,}2/0{,}025=150{,}8$</span>; karesi <span class="inline-math">$22\,737$</span>.</li>
    <li><span class="inline-math">$G=0{,}65\cdot22\,737=14\,779$</span> → <span class="inline-math">$10\log_{10}=41{,}7\ \text{dBi}$</span>.</li>
    <li><span class="inline-math">$\mathrm{HPBW}\approx70\cdot0{,}025/1{,}2=1{,}46^\circ$</span>. Çap iki katına çıkarsa kazanç +6 dB artar, hüzme yarıya iner.</li>
  </ol>
</div>

<h3>Helisel, spiral, log-periyodik ve Vivaldi antenler</h3>
<p><strong>Eksenel mod helisel anten:</strong> Sarmalın çevresi <span class="inline-math">$C\approx\lambda$</span>, sarım adımı <span class="inline-math">$S\approx\lambda/4$</span> seçildiğinde geniş bantlı, dairesel polarizasyonlu ve 10–15 dBi kazançlı olur. Sarmal üzerinde ilerleyen dalga eksen boyunca uçlu hüzme oluşturur. <strong>Log-periyodik anten:</strong> Eleman uzunlukları geometrik bir oranla (ör. <span class="inline-math">$\tau\approx0{,}9$</span>) ölçeklenen dipol dizisidir; her frekansta o frekansa uygun boyuttaki elemanlar aktif olur. 10:1 bant genişliği ve ~6–10 dBi kazanç sağlar; EMC ölçümlerinde standarttır. <strong>Spiral anten:</strong> Düzlemsel sarmal, çok oktavlık bantta dairesel polarizasyon verir. <strong>Vivaldi anten:</strong> Üstel açılan bir yarık yapısıyla geniş bant, yönlü ve düzlemseldir; UWB ve radar uygulamalarında kullanılır.</p>

<h3>Fazlı diziler ve AESA</h3>
<p>Fazlı dizi, çok sayıda elemanın genlik ve fazını kontrol ederek hüzme yönünü mekanik hareket olmadan değiştirir. <strong>Pasif fazlı dizide</strong> tek bir merkezî güç yükselteci ve dağıtım ağı vardır; her elemanda yalnızca faz kaydırıcı bulunur. Kayıplar dağıtım ağında birikir. <strong>Aktif elektronik taramalı dizi (AESA)</strong> her elemana kendi verici-alıcı (T/R) modülünü koyar: güç yükselteci, düşük gürültülü yükselteç, faz kaydırıcı, zayıflatıcı ve koruma devresi. Kazanç eleman başına dağıtıldığı için kayıp azalır, güvenilirlik artar (tek modül arızası tüm sistemi durdurmaz), çoklu hüzme ve adaptif sıfırlama mümkün olur. Bedeli: eleman başına maliyet, güç yoğunluğu, ısı yönetimi ve karmaşık kalibrasyondur. Galyum nitrür (GaN) yüksek güç yoğunluğu ve verim sağlar.</p>

<div class="worked">
  <h4>Çözümlü örnek 3 — Izgara lobu sınırı</h4>
  <ol>
    <li>Bir dizi <span class="inline-math">$\phi_0=45^\circ$</span>’ye taranacak. Geniş kenar için <span class="inline-math">$d\le\lambda/2$</span> yeterli olsa da taramada sınır <span class="inline-math">$d\le\lambda/(1+\sin45^\circ)=0{,}586\lambda$</span>’dır.</li>
    <li><span class="inline-math">$d=0{,}6\lambda$</span> seçilirse <span class="inline-math">$45^\circ$</span> taramada ızgara lobu belirir; <span class="inline-math">$0{,}5\lambda$</span> güvenli bir seçimdir.</li>
    <li>AESA tasarımında tarama açısı büyüdükçe hüzme genişliği <span class="inline-math">$1/\cos\phi_0$</span> kadar büyür ve kazanç düşer; buna <em>tarama kaybı</em> denir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata: anten ailelerini yalnızca kazançla karşılaştırmak.</strong> “Kazancı yüksek olan daha iyidir” yaklaşımı yanıltıcıdır: yüksek kazanç dar hüzme, dikkatli yönelim ve geniş boş alan ister. Yama antenin bant genişliğinin %2–5 olduğunu unutup geniş bant beklemek, Yagi eleman sayısını artırırken empedansın 50 Ω’dan uzaklaştığını görmemek, AESA’nın maliyet ve ısı yükünü hesaba katmamak saha sorunlarına yol açar. Dairesel polarize antenin doğrusal antenle 3 dB kayıpla çalıştığını unutmayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Yönlü bir anteni (Yagi, çanak, panel) monte ederken hem azimut hem yükseliş açısını ölçün; sıcaklık ve rüzgârla oluşan mekanik sapma dar hüzmelerde birkaç dB kayba yol açar. AESA panellerinde kalibrasyon tabloları sıcaklıkla güncellenmelidir; modül arızası tespit edildiğinde dizi ağırlıkları yeniden hesaplanır. Uydu çanağında besleme hornunun odakta olup olmadığını ve kutuplanma düzlemini (LNB dönüşü) kontrol edin.
</div>
`;
