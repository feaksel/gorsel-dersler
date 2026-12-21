export default String.raw`
<h3>Hafızalı kod: kaydırmalı yazmaç + XOR</h3>
<p>Blok kodlar her mesajı ayrı ayrı kodlar; evrişimli kod ise girdi bitlerini bir <strong>kaydırmalı yazmaçtan</strong> geçirip her yeni bitte <span class="inline-math">$n$</span> çıkış biti üretir. Kodlayıcı <span class="inline-math">$m=K-1$</span> bellek hücresi tutar; <strong>kısıt uzunluğu</strong> <span class="inline-math">$K$</span> ve üretici polinomları çıkışları tanımlar. Oran çoğunlukla <span class="inline-math">$1/n$</span>’dir (pratikte delme ile 2/3, 3/4, 5/6’ya çıkarılır).</p>
<div class="fcard">
  <span class="flabel">(7,5)₈ K=3 KODLAYICI — ORAN 1/2</span>
  <div class="fmath">$$g_1(D)=1+D+D^2\ (\text{oktal }7),\qquad g_2(D)=1+D^2\ (\text{oktal }5)$$
  $$v^{(1)}_t = u_t\oplus u_{t-1}\oplus u_{t-2},\qquad v^{(2)}_t = u_t\oplus u_{t-2}$$</div>
  <p>Durum <span class="inline-math">$s_t=(u_{t-1},u_{t-2})$</span>, toplam <span class="inline-math">$2^{K-1}=4$</span> durum. Her durumdan <span class="inline-math">$u=0$</span> ve <span class="inline-math">$u=1</span> için iki dal çıkar; zamanla açılan bu grafik <strong>kafes (trellis)</strong> diyagramıdır.</p>
</div>
<p><strong>Serbest mesafe</strong> <span class="inline-math">$d_{\text{free}}$</span>, sıfır durumdan ayrılıp ilk kez sıfır duruma dönen sıfırdışı bir yolun çıkış ağırlığıdır. (7,5)₈ için yol <span class="inline-math">$00\xrightarrow{1}10\xrightarrow{0}01\xrightarrow{0}00$</span>, çıkışlar <span class="inline-math">$11,10,11$</span> → ağırlık <span class="inline-math">$2+1+2=5$</span>; yani <span class="inline-math">$d_{\text{free}}=5$</span>. Bilinen değerler: (15,17)₈ K=4 için 6, (23,35)₈ K=5 için 7, (171,133)₈ K=7 için 10.</p>

<h3>Çözümlü Örnek 1 — Kodlama ve sıfır sonlandırma</h3>
<div class="worked">
  <h4>Mesaj 1 0 1 ve iki kuyruk sıfırı</h4>
  <ol>
    <li>Başlangıç durumu 00. <span class="inline-math">$u_1=1$</span>: <span class="inline-math">$v=(1\oplus0\oplus0,\ 1\oplus0)=11$</span>; yeni durum 10.</li>
    <li><span class="inline-math">$u_2=0$</span>, durum 10: <span class="inline-math">$v=(0\oplus1\oplus0,\ 0\oplus0)=10$</span>; durum 01.</li>
    <li><span class="inline-math">$u_3=1$</span>, durum 01: <span class="inline-math">$v=(1\oplus0\oplus1,\ 1\oplus1)=00$</span>; durum 10.</li>
    <li>Kuyruk <span class="inline-math">$u_4=0$</span>, durum 10 → <span class="inline-math">$v=10$</span>, durum 01; <span class="inline-math">$u_5=0$</span>, durum 01 → <span class="inline-math">$v=11$</span>, durum 00.</li>
    <li>Çıkış dizisi: <span class="inline-math">$11\,10\,00\,10\,11 = 1110001011$</span> (10 bit; 3 bilgi + 2 kuyruk biti × 2). Kuyruk bitleri kodlayıcıyı bilinen 00 durumuna getirir; alıcı geri izlemeyi buradan başlatır.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — Viterbi ile tek hata düzeltme</h3>
<div class="worked">
  <h4>Alınan sert kararlar (bir hata): 10 · 10 · 11</h4>
  <ol>
    <li><strong>t=1:</strong> 00’dan 00’a (u=0, çıkış 00): <span class="inline-math">$d(10,00)=1$</span>; 00’dan 10’a (u=1, çıkış 11): <span class="inline-math">$d(10,11)=1$</span>. Durumlar: 00:1 (u=0), 10:1 (u=1).</li>
    <li><strong>t=2 (alınan 10):</strong> 00’a: yalnız 00’dan (u=0, çıkış 00) <span class="inline-math">$1+1=2$</span>. 10’a: 00’dan (u=1, çıkış 11) <span class="inline-math">$1+1=2$</span>. 01’e: 10’dan (u=0, çıkış 10) <span class="inline-math">$1+0=1$</span>. 11’e: 10’dan (u=1, çıkış 01) <span class="inline-math">$1+2=3$</span>.</li>
    <li><strong>t=3 (alınan 11):</strong> 00’a iki aday: 00’dan u=0 (çıkış 00) <span class="inline-math">$2+2=4$</span> ve 01’den u=0 (çıkış 11) <span class="inline-math">$1+0=1$</span> → seçilen <strong>1</strong> (01’den). 10’a: 00’dan u=1 (11) <span class="inline-math">$2+0=2$</span>; 01’den u=1 (00) <span class="inline-math">$1+2=3$</span> → seçilen <strong>2</strong>. 01’e: 10’dan u=0 (10) <span class="inline-math">$2+1=3$</span>; 11’den u=0 (01) <span class="inline-math">$3+1=4$</span> → <strong>3</strong>. 11’e: 10’dan u=1 (01) <span class="inline-math">$2+1=3$</span> → <strong>3</strong>.</li>
    <li><strong>Karar:</strong> en küçük metriği 1 olan durum 00’dır. Geri izleme: <span class="inline-math">$00\leftarrow01\ (u=0)\leftarrow10\ (u=0)\leftarrow00\ (u=1)$</span>; girdi <strong>1 0 0</strong>.</li>
    <li>Sonuç: tek bit hatası düzeltildi; hayatta kalan yolun çıkışı <span class="inline-math">$11,10,11$</span> ve alınanla uzaklığı yalnızca 1’dir. Her durumda yalnız iki adayın karşılaştırılması (<strong>ACS</strong>: topla-karşılaştır-seç) Viterbi’nin durum sayısıyla doğrusal karmaşıklığını verir.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Yumuşak karar neden ~2 dB kazandırır?</h3>
<div class="worked">
  <h4>BPSK’da iki dal için Öklid metriği</h4>
  <ol>
    <li>Eşleme: bit 0 → <span class="inline-math">$+1$</span>, bit 1 → <span class="inline-math">$-1$</span>. Alınan yumuşak değer <span class="inline-math">$y=-0{,}3$</span> olsun; dal metriği <span class="inline-math">$(y-s_b)^2$</span>.</li>
    <li>0 dalı için <span class="inline-math">$(-0{,}3-1)^2=1{,}69$</span>; 1 dalı için <span class="inline-math">$(-0{,}3+1)^2=0{,}49$</span>. Fark <span class="inline-math">$1{,}20$</span>; bit “1”e zayıf meyillidir (değer 0’a yakın).</li>
    <li>Sert karar bu değeri yalnız “1” yapar ve güveni atar; oysa yumuşak Viterbi, zayıf bir bitin yanlış olma riskini ölçütte düşük ağırlıkla taşır.</li>
    <li>Sonuç: AWGN’de yumuşak kararlı Viterbi, aynı BER için sert karara göre yaklaşık <strong>2 dB</strong> daha az <span class="inline-math">$E_b/N_0$</span> ister. Bu, Bölüm 10’daki LLR ve BICM zincirinin de temelidir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Kuyruk bitlerini unutup kafesi bilinmeyen bir durumda sonlandırmak ya da her adımda yalnızca o anki en iyi durumu izlemek (açgözlü karar). Viterbi’de tüm durumların metrikleri <em>birlikte</em> taşınır; karar geri izleme derinliği (~5K) kadar geciktirilir. İkinci sık hata, üretici polinomları oktalden ikiliye çevirirken <span class="inline-math">$7_8=111_2$</span> ve <span class="inline-math">$5_8=101_2$</span>’in hangi katsayının <span class="inline-math">$u_t$</span>, hangisinin <span class="inline-math">$u_{t-2}$</span> olduğunu karıştırmaktır (oktal sayının en sağdaki biti <span class="inline-math">$D^0$</span> katsayısıdır). Üçüncüsü: <span class="inline-math">$d_{\text{free}}$</span>’i tek bir kısa yolun ağırlığı sanmak; kafesteki bütün sıfırdan ayrılıp dönen yollar içinde en küçüğü aranır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Voyager ve CCSDS’nin iç kodu K=7, oran 1/2 (171,133)₈’tür: 64 durum, <span class="inline-math">$d_{\text{free}}=10$</span>; 1977’de fırlatılan araçlarda Viterbi çözücü sınırlı hızda çalışsa da görevin tamamında kullanıldı. Günümüzde LTE’nin küçük kontrol bloklarında (PBCH, PDCCH) kuyruk bitli evrişimli kod (TBCC) hâlâ yaşar (3GPP TS 36.212); 5G NR’de ise veri LDPC, kontrol Polar’a geçmiştir. Wi-Fi’de (802.11) ikili evrişimli kod (BCC) desteklenen seçenekler arasındadır.
</div>

<p><strong>Kaynaklar:</strong> A. J. Viterbi, <em>Error Bounds for Convolutional Codes and an Asymptotically Optimum Decoding Algorithm</em>, IEEE Trans. IT 13 (1967) 260–269; G. D. Forney, <em>The Viterbi Algorithm</em>, Proc. IEEE 61 (1973) 268–278; Lin &amp; Costello, Bölüm 5–6; CCSDS 131.0-B-3; 3GPP TS 36.212.</p>
`;