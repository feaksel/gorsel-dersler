export default String.raw`
<h3>Turbo fikir: iki zayıf çözücü, birbirini besleyince</h3>
<p>1993’te Claude Berrou, Alain Glavieux ve Punya Thitimajshima Cenevre’deki ICC konferansında şaşırtıcı bir sonuç açıkladı: iki özyinelemeli sistematik evrişimli (RSC) kodlayıcı, aralarında bir <strong>serpiştirici</strong> ve alıcıda birbirine yumuşak bilgi (dışsal bilgi) besleyen iki MAP çözücüsüyle, <span class="inline-math">$10^{-5}$</span> BER’e yalnızca <span class="inline-math">$0{,}7\ \mathrm{dB}$</span> <span class="inline-math">$E_b/N_0$</span>’da ulaşılıyordu (65536 bitlik serpiştirici, 18 yineleme). Shannon sınırına o güne dek görülmemiş bir yakınlık; kodlama dünyasının gidişatı bir gecede değişti.</p>
<div class="fcard">
  <span class="flabel">PARALEL BİRLEŞTİRİLMİŞ TURBO KODLAYICI</span>
  <div class="fmath">$$c = \left(u,\ p^{(1)},\ p^{(2)}\right),\quad p^{(1)}=\mathrm{RSC}_1(u),\quad p^{(2)}=\mathrm{RSC}_2(\pi(u))$$</div>
  <p>Doğal oran <span class="inline-math">$1/3$</span>: <span class="inline-math">$k$</span> sistemli bit + iki <span class="inline-math">$k$</span>’lık parite. Oran 1/2 için pariteler sırayla delinir (tek konumlarda <span class="inline-math">$p^{(1)}$</span>, çiftlerde <span class="inline-math">$p^{(2)}$</span>); böylece <span class="inline-math">$2k$</span> bit kalır. LTE turbo kodu (3GPP TS 36.212): 8 durumlu RSC, <span class="inline-math">$g_0=1+D^2+D^3$</span> geri beslemesi, <span class="inline-math">$g_1=1+D+D^3$</span> ileri beslemesi (13, 15₈), QPP serpiştirici, <span class="inline-math">$K=40\dots6144$</span> arası 188 blok boyu, anneye oran 1/3, kafes sonlandırma için 12 kuyruk biti.</p>
</div>
<p>Çözücü tarafında her RSC için <strong>BCJR (MAP)</strong> algoritması çalışır: ileri <span class="inline-math">$\alpha$</span>, geri <span class="inline-math">$\beta$</span> ve dal <span class="inline-math">$\gamma$</span> ölçütleriyle her bitin sonsal LLR’si hesaplanır. Bir çözücünün ürettiği <strong>dışsal bilgi</strong> (kendi önsel girdisi ve kanal bilgisi dışında kalan kısım) serpiştirilip öteki çözücüye önsel bilgi olarak verilir:</p>
<div class="fcard">
  <span class="flabel">SISO GÜNCELLEME VE DIŞSAL BİLGİ</span>
  <div class="fmath">$$L_{\text{toplam}}(u_i) = L_a(u_i) + L_c\,y_i^{s} + L_e(u_i),\qquad L_e = L_{\text{toplam}} - L_a - L_c\,y_i^{s}$$</div>
  <p>İkinci çözücü sistematik biti görmediğinden (serpiştirilmiş hâlde parite üretir) <span class="inline-math">$L_e$</span> yeni bilgi taşır. Log-MAP’te <span class="inline-math">$\ln(e^a+e^b)=\max(a,b)+\ln(1+e^{-|a-b|})$</span>; max-log-MAP ikinci terimi atar (~0,1–0,2 dB kayıp, çok daha az işlem).</p>
</div>

<h3>Çözümlü Örnek 1 — Oran ve delme hesabı</h3>
<div class="worked">
  <h4><span class="inline-math">$k=1024$</span> bilgi biti için turbo kod çıkışı</h4>
  <ol>
    <li>Ham çıkış: <span class="inline-math">$1024$</span> sistematik + <span class="inline-math">$1024$</span> <span class="inline-math">$p^{(1)}$</span> + <span class="inline-math">$1024$</span> <span class="inline-math">$p^{(2)}$</span> = 3072 bit → <span class="inline-math">$R=1/3$</span>.</li>
    <li>Oran 1/2 için her bitte sistematik bit + dönüşümlü olarak bir parite tutulur: <span class="inline-math">$p^{(1)}$</span> ve <span class="inline-math">$p^{(2)}$</span> sırayla atılır (delme kalıbı), 1024 parite kalır → 2048 bit → <span class="inline-math">$R=1/2$</span>.</li>
    <li>Oran 2/3 için her 6 çıkış bitinden 2 parite bırakılır; kuyruk bitleri ayrıca 12 bit ekler.</li>
    <li><strong>Yorum:</strong> Serpiştirici <span class="inline-math">$p^{(1)}$</span> ve <span class="inline-math">$p^{(2)}$</span>’nin zayıf kaldığı bit kümelerini birbirinden ayırır; bu yüzden turbo performansı blok boyuna ve serpiştirici tasarımına güçlü biçimde bağlıdır.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — Dışsal bilgi güncellemesi</h3>
<div class="worked">
  <h4>Tek bit için iki yinelemeli SISO</h4>
  <ol>
    <li>Kanal bilgisi <span class="inline-math">$L_c y = +1{,}2$</span>; 1. çözücüye başlangıç önseli <span class="inline-math">$L_a=0$</span>.</li>
    <li>1. çözücü toplam sonrası <span class="inline-math">$L^{(1)}=+2{,}1$</span> verdi → dışsal <span class="inline-math">$L_e^{(1)}=2{,}1-0-1{,}2=+0{,}9$</span>.</li>
    <li>2. çözücü serpiştirilmiş bu değeri önsel alır: <span class="inline-math">$L_a^{(2)}=+0{,}9$</span>; kanal bilgisi olarak kendi paritesinden <span class="inline-math">$L_c y'=-0{,}4$</span> gelir. Sonuç <span class="inline-math">$L^{(2)}=+1{,}5$</span> ise dışsal <span class="inline-math">$L_e^{(2)}=1{,}5-0{,}9-(-0{,}4)=+1{,}0$</span>.</li>
    <li>Geri serpiştirilip 1. çözücüye <span class="inline-math">$L_a^{(1)}=+1{,}0$</span> verilir; karar <span class="inline-math">$L_{\text{toplam}}\gtrless 0$</span> ile verilir (burada +: bit 0). Dışsal bilgi her turda büyürse güven artar, işaretler çelişirse yineleme çekişmesi olur.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — QPP serpiştirici (LTE)</h3>
<div class="worked">
  <h4><span class="inline-math">$K=40$</span>, <span class="inline-math">$f_1=3$</span>, <span class="inline-math">$f_2=10$</span>: <span class="inline-math">$\pi(i)=(f_1 i+f_2 i^2)\bmod 40$</span></h4>
  <ol>
    <li><span class="inline-math">$\pi(0)=0$</span>; <span class="inline-math">$\pi(1)=3+10=13$</span>; <span class="inline-math">$\pi(2)=6+40=46\equiv6$</span>; <span class="inline-math">$\pi(3)=9+90=99\equiv19$</span>; <span class="inline-math">$\pi(4)=12+160=172\equiv12$</span>.</li>
    <li>İlk değerler: 0, 13, 6, 19, 12, 5, 38, 31, 24, 17… (her adımda mod 40). <span class="inline-math">$f_1$</span> tek ve <span class="inline-math">$f_2$</span> çift olduğundan dönüşüm permütasyondur; 40 bitin tamamı bir kez ziyaret edilir.</li>
    <li>Neden QPP? <span class="inline-math">$\pi$</span> ikinci dereceden olduğundan hem serpiştirme hem ters serpiştirme adresi az işlemle, çakışmasız paralel bellek erişimiyle hesaplanır; LTE’de 188 farklı <span class="inline-math">$(K, f_1, f_2)$</span> üçlüsü tabloda verilmiştir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Turbo kodunu “iki evrişimli kodu art arda eklemek” sanmak. Kazancı veren şey paralel birleştirme + serpiştirici + <em>yinelemeli dışsal bilgi</em> alışverişidir; RSC’lerin her biri tek başına zayıftır. İkinci sık hata, dışsal bilgiyi hesaplarken kanal ve önsel terimleri çıkarmayı unutup çözücüler arasında aynı bilgiyi tekrar tekrar dolaştırmaktır (pozitif geri besleme yanılsaması). Üçüncüsü: yineleme sayısını sınırsız sanmak; pratikte 6–8 yineleme sonrası kazanç doyuma ulaşır ve hata tabanı (error floor) blok boyu/serpiştiriciyle belirlenir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> LTE (4G) 2009’dan itibaren veri kanallarında turbo kod kullandı; 5G NR’de yüksek hız ve düşük gecikme için LDPC’ye geçildi (3GPP TS 38.212). Turbo’nun mirası ise yaşıyor: yinelemeli SISO çözümleme, extrinsic bilgi kavramı ve EXIT grafiği analizi, LDPC inanç yayılımı ve BICM-ID’nin (Bölüm 10) ortak dilidir. DVB-RCS ve bazı uydu standartlarında turbo kodlar hâlâ kullanılmaktadır.
</div>

<p><strong>Kaynaklar:</strong> C. Berrou, A. Glavieux, P. Thitimajshima, <em>Near Shannon Limit Error-Correcting Coding and Decoding: Turbo-Codes</em>, IEEE ICC 1993, Cenevre, 1064–1070; C. Berrou &amp; A. Glavieux, <em>Near Optimum Error Correcting Coding and Decoding: Turbo-Codes</em>, IEEE Trans. Commun. 44 (1996) 1261–1271; L. Bahl, J. Cocke, F. Jelinek, J. Raviv, IEEE Trans. IT 20 (1974) 284–287; 3GPP TS 36.212; S. ten Brink, <em>Convergence Behavior of Iteratively Decoded Parallel Concatenated Codes</em>, IEEE Trans. Commun. 49 (2001).</p>
`;