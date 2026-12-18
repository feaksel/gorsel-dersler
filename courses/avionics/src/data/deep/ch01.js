export default String.raw`
<h3>1. Gerilim düşümü: “kablo akımı taşır mı?” değil, “yük çalışır mı?”</h3>
<p>Bir iletkenin direnci, kesitiyle ters, boyuyla doğru orantılıdır:</p>
<div class="fcard"><span class="flabel">İLETKEN DİRENCİ</span><div class="fmath">$$R=\rho\,\frac{\ell}{A}=\rho\,\frac{\ell}{\pi d^2/4}$$</div><p>$\rho$ özdirenç ($\approx 1{,}72\times10^{-8}\ \Omega\cdot\text{m}$ bakır için 20 °C’de), $\ell$ iletken boyu, $A$ kesit alanıdır. Gidiş-dönüş devrede toplam boy $2\ell$ alınır.</p></div>
<p>Sıcaklık arttıkça bakırın direnci artar. Yaklaşık olarak:</p>
<div class="fcard"><span class="flabel">SICAKLIK DÜZELTMESİ</span><div class="fmath">$$R(T)=R_{20}\left[1+\alpha\,(T-20\,^\circ\text{C})\right],\qquad \alpha_{\text{Cu}}\approx 0{,}00393\ \text{K}^{-1}$$</div><p>Yani 20 °C’de ölçülen direnç, 100 °C’de yaklaşık %31 daha yüksektir. Kablo seçiminde soğuk dirençle yetinmek, sıcak çalışma anında gerilim düşümünü olduğundan az hesaplamaya yol açar.</p></div>

<div class="worked">
  <h4>Çözümlü örnek: 28 V aviyonik hattı</h4>
  <p>Bir ünite 28 V DC ile besleniyor ve sürekli <strong>2 A</strong> çekiyor. Kaynaktan üniteye bir yön <strong>20 m</strong>; gidiş-dönüş <span class="inline-math">$40\ \text{m}$</span>. 20 °C’de 22 AWG bakır direnci yaklaşık <span class="inline-math">$52{,}96\ \Omega/\text{km}$</span>, 18 AWG <span class="inline-math">$20{,}95\ \Omega/\text{km}$</span>, 16 AWG <span class="inline-math">$13{,}17\ \Omega/\text{km}$</span>, 14 AWG <span class="inline-math">$8{,}28\ \Omega/\text{km}$</span>’dir.</p>
  <ol>
    <li>22 AWG: <span class="inline-math">$R=0{,}05296\times40=2{,}118\ \Omega$</span>, <span class="inline-math">$\Delta V=2\times2{,}118=4{,}24\ \text{V}$</span> → yükte <strong>23,76 V</strong> kalır; düşüm %15’tir.</li>
    <li>18 AWG: <span class="inline-math">$R=0{,}838\ \Omega$</span>, <span class="inline-math">$\Delta V=1{,}68\ \text{V}$</span> → <strong>26,32 V</strong>, düşüm %6.</li>
    <li>16 AWG: <span class="inline-math">$R=0{,}527\ \Omega$</span>, <span class="inline-math">$\Delta V=1{,}05\ \text{V}$</span> → <strong>26,95 V</strong>, düşüm %3,8.</li>
    <li>14 AWG: <span class="inline-math">$R=0{,}331\ \Omega$</span>, <span class="inline-math">$\Delta V=0{,}66\ \text{V}$</span> → <strong>27,34 V</strong>, düşüm %2,4.</li>
  </ol>
  <p>Hedef, sistem spesifikasyonunda izin verilen toplam düşümün (örneğin %2) altında kalmaksa 14 AWG gerekir. Aynı hesabı 100 °C sıcaklıkta yapmak için <span class="inline-math">$R$</span> değerleri 1,31 ile çarpılmalıdır.</p>
</div>

<h3>2. Isı: akımın karesiyle artan kayıp</h3>
<div class="fcard"><span class="flabel">GÜÇ KAYBI</span><div class="fmath">$$P_{\text{kayıp}}=I^2 R,\qquad Q=I^2R\,t$$</div><p>Kayıp güç ısıya dönüşür. Kablo yüzeyi bu ısıyı ortama atabilmelidir. Demet içinde, yüksek irtifada veya sıcak bir bölmede atma zorlaşır; bu nedenle akım taşıma kapasitesi <em>derate</em> edilir.</p></div>
<p>Pratikte serbest hava akımı önce ortam sıcaklığına, sonra demetteki tel sayısı ve yük oranına, son olarak da irtifaya göre düşürülür. Bu dersin 1 numaralı laboratuvarı bu zinciri yaklaşık bir modelle gösterir; gerçek seçim SAE AS50881, AIR6540 ve onaylı kablo verileriyle yapılmalıdır.</p>

<h3>3. Kablo bir iletim hattıdır</h3>
<p>Bir iletken çifti, birim uzunlukta endüktans <span class="inline-math">$L'$</span> ve kapasitans <span class="inline-math">$C'$</span> taşır. Yüksek frekans veya kısa yükselme süreli darbelerde bu dağılmış parametreler baskın hale gelir:</p>
<div class="fcard"><span class="flabel">KARAKTERİSTİK EMPEDANS VE YAYILMA</span><div class="fmath">$$Z_0\approx\sqrt{\frac{L'}{C'}},\qquad v_p\approx\frac{1}{\sqrt{L'C'}}=\frac{c}{\sqrt{\varepsilon_{\text{eff}}}\,\mu_{\text{eff}}^{\text{(rel)}}},\qquad t_d=\frac{\ell}{v_p}$$</div><p>Koaksiyelde $Z_0\approx\frac{138}{\sqrt{\varepsilon_r}}\log_{10}\!\left(\frac{D}{d}\right)\ \Omega$. Örneğin katı PTFE ($\varepsilon_r\approx2{,}1$) ile 50 Ω elde etmek için $D/d\approx3{,}3$ gerekir.</p></div>
<p>Bir dalga, empedansı farklı bir bölgeye çarptığında enerjisinin bir kısmı yansır. Yansıma katsayısı:</p>
<div class="fcard"><span class="flabel">YANSIMA KATSAYISI</span><div class="fmath">$$\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0},\qquad \text{VSWR}=\frac{1+|\Gamma|}{1-|\Gamma|}$$</div><p>Açık devrede $Z_L\to\infty$, $\Gamma\to+1$ (tam yansıma); kısa devrede $\Gamma=-1$; uyumlu yükte $Z_L=Z_0$, $\Gamma=0$.</p></div>
<p>Kural olarak, hattaki gidiş-dönüş gecikmesi sinyalin yükselme süresinin yarısı mertebesine geldiğinde yansımalar dalga biçimini bozmaya başlar. 1 m’lik kabloda yaklaşık 5 ns gecikme varsa, 10 ns’lik kenarlı bir sinyal için 20 m’lik hat çoktan “uzun hat” sınıfına girer.</p>

<h3>4. Diferansiyel sinyal ve ortak mod</h3>
<p>İki tel üzerinde eşit ve zıt sinyaller taşındığında alıcı farkı ölçer:</p>
<div class="fcard"><span class="flabel">DİFERANSİYEL VE ORTAK MOD</span><div class="fmath">$$V_{\text{diff}}=V_1-V_2,\qquad V_{\text{cm}}=\frac{V_1+V_2}{2}$$</div><p>Her iki tele aynı fazla binen gürültü $V_{\text{cm}}$ alıcı tarafından büyük ölçüde reddedilir. Çiftin simetrisi, büküm sıklığı ve alıcı ortak-mod bastırma oranı (CMRR) bu başarının sınırlarını belirler.</p></div>

<h3>5. Ekran, dönüş yolu ve topraklama</h3>
<p>Yüksek hızlı bir hatta dönüş akımı, giden iletkenin altındaki en düşük empedanslı yolu izler. Bu yol kesilirse akım geniş bir döngü çizer; döngü alanı büyükse hem ışıma artar hem dış alanlardan daha çok etkilenir. Bu yüzden sinyal ve dönüşü aynı çiftte, tercihen burgulu ve ekranlı tutulur.</p>
<p>Ekranın kendisi sinyal referansı değildir. Transfer empedansı <span class="inline-math">$Z_t$</span> düşükse ekran iyi çalışır:</p>
<div class="fcard"><span class="flabel">EKRAN ETKİNLİĞİ (SEZGİSEL)</span><div class="fmath">$$V_{\text{iç}}\approx Z_t\,I_{\text{ekran}}\,\ell\qquad\Rightarrow\qquad Z_t\ \text{küçük olmalı}$$</div><p>Ekranı bir “pigtail” ile tek tele bağlamak DC’de iletken görünür ama yüksek frekansta endüktans ekler. Yaklaşık $1\ \text{nH/mm}$ endüktansla 25 mm pigtail, 100 MHz’de $\sim15{,}7\ \Omega$ empedans demektir; 360° arka kapak bağlantısı ise miliohm mertebesindedir. Fark, onlarca desibel daha zayıf ekranlama demektir.</p></div>

<div class="callout field">
  <strong>Sahada not.</strong> Ekranın hangi uçtan topraklanacağı moda bağlıdır: düşük frekanslı hassas analog devrelerde tek uçlu topraklama toprak döngülerini azaltabilir; yüksek frekanslı, geniş bantlı ve yıldırım/HIRF tehdidi altındaki hatlarda her iki uçtan 360° bağlantı tercih edilir. Bu bir “her zaman şöyle yap” kuralı değil, devre ve EMC tasarım kararıdır.
</div>

<h3>Sık karıştırılanlar</h3>
<table>
  <thead><tr><th>Yanlış inanış</th><th>Doğrusu</th></tr></thead>
  <tbody>
    <tr><td>“Kablo kısa, direnç önemsiz.”</td><td>İnce kesitte 20 m bile 28 V hatta volt mertebesinde düşüm yaratabilir.</td></tr>
    <tr><td>“Ekran bir pime bağlanırsa topraklanmış olur.”</td><td>Yüksek frekansta pigtail endüktansı ekranı etkisizleştirir; 360° gövde bağlantısı gerekir.</td></tr>
    <tr><td>“Toprak her yerde aynı potansiyeldir.”</td><td>Her iletkenin empedansı vardır; yapı ve ekran üzerindeki akımlar gerilim farkı yaratır.</td></tr>
  </tbody>
</table>
`;
