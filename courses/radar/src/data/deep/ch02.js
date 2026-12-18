export default String.raw`
<h3>Radar denklemi nereden gelir?</h3>
<p>Radar denklemi, vericiden çıkan gücün hedefe gidip geri dönene kadar geçirdiği dört geometrik kaybı ve hedefin saçma özelliğini tek satırda birleştirir. Adım adım türetelim:</p>
<ol>
  <li><strong>Işıma yoğunluğu:</strong> Kazancı <span class="inline-math">$G_t$</span> olan verici, <span class="inline-math">$R$</span> uzaklığında <span class="inline-math">$S_t=P_tG_t/(4\pi R^2)$</span> güç yoğunluğu oluşturur.</li>
  <li><strong>Hedefin yakaladığı güç:</strong> Hedefin radar kesit alanı <span class="inline-math">$\sigma$</span> ise yakaladığı eşdeğer güç <span class="inline-math">$P_{\text{yansıtılan}}=S_t\sigma$</span>’dır. Hedef bu gücü her yöne eşit saçıyormuş gibi modellenir.</li>
  <li><strong>Geri dönüş yoğunluğu:</strong> Alıcı antenin olduğu yerde yoğunluk <span class="inline-math">$S_r=P_tG_t\sigma/((4\pi)^2R^4)$</span> olur.</li>
  <li><strong>Antenin topladığı güç:</strong> Alıcı antenin etkin açıklığı <span class="inline-math">$A_{er}=G_r\lambda^2/(4\pi)$</span> olduğundan <span class="inline-math">$P_r=S_rA_{er}$</span>.</li>
</ol>

<div class="fcard">
  <span class="flabel">MONOSTATİK RADAR DENKLEMİ (G_t = G_r = G)</span>
  <div class="fmath">$$P_r=\frac{P_t\,G^2\,\lambda^2\,\sigma}{(4\pi)^3\,R^4\,L},\qquad \mathrm{SNR}=\frac{P_r}{k\,T_0\,B\,F}=\frac{P_t\,G^2\,\lambda^2\,\sigma}{(4\pi)^3\,R^4\,k\,T_0\,B\,F\,L}$$</div>
  <p>Burada <span class="inline-math">$P_t$</span> tepe (darbe sırasındaki) güç, <span class="inline-math">$G$</span> anten kazancı, <span class="inline-math">$\lambda$</span> dalga boyu, <span class="inline-math">$\sigma$</span> hedefin RKA’sı, <span class="inline-math">$R$</span> menzil, <span class="inline-math">$L$</span> sistem/atmosfer kayıpları, <span class="inline-math">$B$</span> alıcı gürültü bant genişliği, <span class="inline-math">$F$</span> gürültü figürüdür. Eşleşmiş filtreli bir darbeli radarda <span class="inline-math">$B\approx1/\tau$</span> alınır; yani darbe ne kadar kısaysa gürültü bandı o kadar geniştir.</p>
</div>

<p><strong>Bistatik</strong> (verici ve alıcı ayrı yerlerde) durumda geometri değişir; <span class="inline-math">$P_r=P_tG_tG_r\lambda^2\sigma_b/[(4\pi)^3R_t^2R_r^2L]$</span> olur; <span class="inline-math">$R_t=R_r=R$</span> alınınca monostatik <span class="inline-math">$(4\pi)^3R^4$</span> ifadesine indirgenir. Günümüzde pasif radar (yabancı vericiden yansıyan yayın), çok statik ağlar ve dağıtık MIMO bu tür geometrileri kullanır.</p>

<div class="worked">
  <h4>Çözümlü örnek: X-bandı radar bütçesi</h4>
  <p>Parametreler: <span class="inline-math">$f=9{,}5\ \text{GHz}$</span>, <span class="inline-math">$P_t=100\ \text{kW}=80\ \text{dBm}$</span>, <span class="inline-math">$G=40\ \text{dBi}$</span>, <span class="inline-math">$\sigma=5\ \text{m}^2$</span>, <span class="inline-math">$R=50\ \text{km}$</span>, <span class="inline-math">$B=10\ \text{MHz}$</span>, <span class="inline-math">$F=3\ \text{dB}$</span>, <span class="inline-math">$L=8\ \text{dB}$</span>.</p>
  <ol>
    <li><span class="inline-math">$\lambda=c/f=0{,}03156\ \text{m}$</span> → <span class="inline-math">$10\log_{10}(\lambda^2)=-30{,}0\ \text{dB}$</span>.</li>
    <li>Pay (dB birimleri toplanamaz ama referansı dBm olan büyüklükler için): <span class="inline-math">$80+2(40)-30{,}0+10\log_{10}(5)=80+80-30+7=137$</span>.</li>
    <li>Payda: <span class="inline-math">$10\log_{10}((4\pi)^3)=33{,}0$</span>; <span class="inline-math">$40\log_{10}(50\,000)=187{,}96$</span>. İkisi toplam <span class="inline-math">$220{,}96\ \text{dB}$</span>.</li>
    <li>Kayıpsız yankı: <span class="inline-math">$137-220{,}96=-83{,}96\ \text{dBm}$</span>. Kayıp <span class="inline-math">$L=8\ \text{dB}$</span> düşülünce <span class="inline-math">$-91{,}96\ \text{dBm}$</span>.</li>
    <li>Gürültü: <span class="inline-math">$-174+10\log_{10}(10^7)+3=-101\ \text{dBm}$</span>.</li>
    <li>SNR: <span class="inline-math">$-91{,}96-(-101)=+9{,}04\ \text{dB}$</span>. Aradaki 4 dB’lik fark, R⁴ yasasıyla menzili <span class="inline-math">$50\times10^{-4/40}\approx39{,}8\ \text{km}$</span>’ye indirir.</li>
  </ol>
</div>

<h3>Menzil denklemi ve R⁴ laneti</h3>
<div class="fcard">
  <span class="flabel">AZAMİ MENZİL</span>
  <div class="fmath">$$R_{\max}=\left[\frac{P_t\,G^2\,\lambda^2\,\sigma}{(4\pi)^3\,k\,T_0\,B\,F\,L\,(\mathrm{SNR})_{\min}}\right]^{1/4}$$</div>
  <p>Menzil <span class="inline-math">$P_t$</span>, <span class="inline-math">$\sigma$</span> ve <span class="inline-math">$G^2$</span> ile dördüncü kök üzerinden ölçeklenir. <strong>Menzili 2 katına çıkarmak</strong> için: gücü 16 kat artırmak, ya da anten kazancını 4 kat (çapı 2 kat, alanı 4 kat) büyütmek gerekir. Frekansın etkisi, neyin sabit tutulduğuna bağlıdır: <em>kazanç sabitse</em> daha büyük <span class="inline-math">$\lambda$</span> için açıklık <span class="inline-math">$A_e\propto\lambda^2$</span> olarak büyür ve menzil <span class="inline-math">$\propto\sqrt{\lambda}$</span> artar; ancak <em>fiziksel açıklık sabitse</em> <span class="inline-math">$G=4\pi A_e/\lambda^2$</span> nedeniyle düşük frekans kazancı ve hüzme daralmasını azaltır, serbest uzayda menzil <span class="inline-math">$\propto\lambda^{-1/2}$</span> ile kısalır (RKA sabitken). L/S-bandı uzun menzil radarlarının avantajı; çok daha büyük anten açıklığı, yüksek güç, düşük yağmur/atmosfer sönümü ve genellikle daha büyük hedef RKA’sından gelir. Hedef RKA’sı dB cinsinden 4 kat (6 dB) artarsa menzil <span class="inline-math">$10^{6/40}\approx1{,}41$</span> kat, yani %41 artar.</p>
</div>

<h3>Radar kesit alanı (RKA): hedefin imzası</h3>
<p>RKA, hedefin gelen dalga yoğunluğuna verdiği eşdeğer saçılma kesitidir:</p>
<div class="fcard">
  <span class="flabel">RKA TANIMI</span>
  <div class="fmath">$$\sigma=4\pi\lim_{R\to\infty}R^2\,\frac{|E_s|^2}{|E_i|^2}$$</div>
  <p>Elektrik alan karesi güç yoğunluğuyla orantılıdır. RKA <em>hedefin gerçek izdüşüm alanı değildir</em>; hedefin geometrisine, malzemesine, radar frekansına, polarizasyona ve bakış açısına bağlıdır. Büyüklüğü <span class="inline-math">$\lambda^2$</span> mertebesinde rezonans bölgesinden <span class="inline-math">$10^5\ \text{m}^2$</span>’yi aşan gemi gövdesine kadar uzanır.</p>
</div>
<table style="width:100%;border-collapse:collapse;font-size:13px">
  <thead><tr><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Hedef</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Tipik RKA (m²)</th><th style="text-align:left;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.15)">Not</th></tr></thead>
  <tbody>
    <tr><td style="padding:6px 8px">Kuş / mikro İHA</td><td style="padding:6px 8px">0,001–0,01</td><td style="padding:6px 8px">Çok dar bantta kanat çırpma Doppler’i ayırt edici olabilir</td></tr>
    <tr><td style="padding:6px 8px">Taktik İHA</td><td style="padding:6px 8px">0,01–0,2</td><td style="padding:6px 8px">Yavaş, alçak; kuş ve clutter ile karışabilir</td></tr>
    <tr><td style="padding:6px 8px">Seyir füzesi / güdümlü mühimmat</td><td style="padding:6px 8px">0,05–0,5</td><td style="padding:6px 8px">Çok alçak ve hızlı; ufuk ve multipath belirleyici</td></tr>
    <tr><td style="padding:6px 8px">Modern avcı uçağı</td><td style="padding:6px 8px">0,1–5 (yöne göre)</td><td style="padding:6px 8px">Gövde yanı 10–100 kat daha büyük olabilir</td></tr>
    <tr><td style="padding:6px 8px">Üçgen köşe reflektör (kenar 0,5 m, λ = 3 cm)</td><td style="padding:6px 8px">≈ 291 (teorik üst sınır)</td><td style="padding:6px 8px">σ_max = 4π a⁴/(3λ²); hedefi büyütmek için kullanılır</td></tr>
    <tr><td style="padding:6px 8px">Küçük tekne</td><td style="padding:6px 8px">1–10</td><td style="padding:6px 8px">Deniz clutter’ından ayırmak için polarizasyon/Doppler gerekir</td></tr>
    <tr><td style="padding:6px 8px">Fırkateyn</td><td style="padding:6px 8px">10³–10⁵</td><td style="padding:6px 8px">Yön ve dalga boyuna göre onlarca dB değişebilir</td></tr>
  </tbody>
</table>
<p style="margin-top:10px">RKA aynı hedef için bakış açısıyla dramatik biçimde değişir. Hedefin <em>ortalama</em> RKA’sı ve dalgalanma istatistiği (Swerling modelleri: 1–4) tespit olasılığı hesaplarında kullanılır. Gizlenme (stealth) tasarımı biçimi yansıtıcı yönlerin dışına saçar, radar soğurucu malzeme (RAM) ekler ve frekans seçici yüzeylerle yalnızca tehdit bantlarında düşük RKA hedefler.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> "RKA hedefin büyüklüğüdür" yanlış: büyük ama biçimlendirilmiş bir gövde, küçük ama köşeli bir gövdeden daha düşük RKA verebilir. "Tepe güç menzili belirler tek başına" da eksiktir: enerji <span class="inline-math">$E=P_t\tau$</span>’dır; darbe sıkıştırma ve entegrasyonla aynı tepe güçle daha fazla enerji kullanılabilir. "Gürültü figürü yalnızca alıcıyı ilgilendirir" yanlış: radar denkleminde doğrudan menzilin dördüncü köküne girer.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Link bütçesi kurarken birimleri karıştırmamak için her satırı dB/dBm ya da dBW cinsinden yazın ve referansı sabit tutun (karışık dBm ve dBW aynı toplamda kullanılmaz). Kayıpları sinyal zincirinin neresinde olduğuna göre ayırın: LNA’dan önceki kayıp gürültü figürünü doğrudan kötüleştirir. Gerçek menzil doğrulamasında anten tarama kaybı, atmosferik sönümleme, multipath ve hedef dalgalanması gibi ihmal edilen terimleri de hesaba katın.
</div>
`;
