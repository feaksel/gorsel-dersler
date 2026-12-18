export default String.raw`
<h3>Örnekleme: zamanı kesmek</h3>
<p>Nyquist–Shannon örnekleme teoremi, en yüksek frekansı $f_m$ olan bant sınırlı bir sinyalin $f_s>2f_m$ koşuluyla alınan örneklerinden kusursuz geri kazanılabileceğini söyler. İdeal kanıt, örneklemenin spektrumu $f_s$ aralıklarla kopyalamasına ve kopyaların çakışmamasına dayanır. Eşitlik durumu $f_s=2f_m$ ideal dik duvarlı filtre ve sinüzoidin tepe anlarında örneklenmesi gibi gerçekleşmeyen koşullar ister; bu yüzden pratikte her zaman koruma payı bırakılır.</p>

<div class="fcard">
  <span class="flabel">ÖRNEKLEME & ALIASING</span>
  <div class="fmath">$$f_s=\frac{1}{T_s}>2f_m,\qquad f_{\text{alias}}=\operatorname*{arg\,min}_{k\in\mathbb{Z}}\left|f-kf_s\right|,\qquad \Delta f=\frac{f_s}{N}$$</div>
  <p>$f$ frekansı $f_s$ ile örneklendiğinde görünen frekans $[0,f_s/2]$ aralığına katlanır. Örnek: $f=1200\ \text{Hz}$, $f_s=1000\ \text{Hz}$ → $|1200-1000|=200\ \text{Hz}$. Katlanan bileşen orijinalden ayrılamaz; çözüm örneklemeden önce analog anti-alias filtresidir.</p>
</div>

<h3>Spektrum kopyaları ve yeniden kurma</h3>
<p>Örneklenmiş sinyalin DTFT’si orijinal spektrumun $2\pi$ (yani $f_s$) aralıklarla periyodik kopyalarıdır: $X_s(f)=f_s\sum_k X(f-kf_s)$. Geri kazanmak için bu kopyalardan yalnızca taban bandı bırakan bir alçak geçiren filtre yeterlidir. İdeal enterpolasyon çekirdeği sinc fonksiyonudur; $x(t)=\sum_n x[n]\operatorname{sinc}((t-nT_s)/T_s)$. Pratik DAC çıkışında sıfır mertebeden tutma (ZOH) bulunur; ZOH’un frekans yanıtı $|H_0(f)|=T_s|\operatorname{sinc}(fT_s)|$ olup yüksek frekanslarda birkaç dB zarf düşmesi yaratır. Aşırı örnekleme, görüntü kopyalarını $f_s$’nin katlarına iter ve analog yeniden kurma filtresini basitleştirir.</p>

<div class="fcard">
  <span class="flabel">KUANTİZASYON & SQNR</span>
  <div class="fmath">$$\Delta=\frac{V_{FS}}{2^B},\qquad \mathrm{SQNR_{dB}}\approx 6{,}02B+1{,}76,\qquad \mathrm{ENOB}=\frac{\mathrm{SINAD}-1{,}76}{6{,}02}$$</div>
  <p>Her ek bit +6,02 dB dinamik aralık demektir. Gerçek çeviricide SINAD (sinyal+gürültü+bozulma oranı) ölçülür; ENOB etkin bit sayısını verir. Aşırı örnekleme oranı $\mathrm{OSR}=f_s/(2B)$ ile sigma-delta modülatöründe gürültü $20\log_{10}(\mathrm{OSR})$ mertebesinde bastırılabilir.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1 — Ses bandı ve anti-alias payı</h4>
  <ol>
    <li>Telefon sesi 300–3400 Hz: $f_m=3400\ \text{Hz}$, Nyquist sınırı $2f_m=6800\ \text{Hz}$.</li>
    <li>Standart $f_s=8000\ \text{Hz}$ seçilir; Nyquist $4000\ \text{Hz}$ olur ve 3400–4000 Hz arasında 600 Hz geçiş bandı kalır.</li>
    <li>Filtrenin bu 600 Hz’te örneğin 60 dB zayıflama yapması isteniyorsa eğim gereksinimi yaklaşık $60/0{,}6=100\ \text{dB/kHz}$’dir; 6. derece Butterworth bu civarda bir eğim verir (120 dB/kHz).</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2 — Katlanan frekans ve yeniden kurulum</h4>
  <ol>
    <li>Girişte 900 Hz yararlı ton ile 4,2 kHz girişim vardır; $f_s=8\ \text{kHz}$ seçildiğinde en yakın örnekleme katı 8000 Hz’tir.</li>
    <li>Katlanan frekans $|4200-8000|=3800\ \text{Hz}$ olur; yani 4,2 kHz girişim kendini 3,8 kHz’lik bir hayalet gibi gösterir.</li>
    <li>Anti-alias filtresi 4 kHz üzerindeki 4,2 kHz bileşenini bastırırsa 3,8 kHz hayaleti oluşmaz; yararlı 900 Hz tonu bozulmadan kalır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3 — Aşırı örnekleme ile filtre rahatlaması</h4>
  <ol>
    <li>44,1 kHz ses için $f_s=44{,}1\ \text{kHz}$ kullanılırsa 20 kHz’lik ses bandı ile Nyquist (22,05 kHz) arasında yalnızca 2,05 kHz geçiş payı kalır; analog filtre çok dik olmalıdır.</li>
    <li>8× aşırı örnekleme ile $f_s=352{,}8\ \text{kHz}$ olur; geçiş payı 156 kHz’e çıkar ve basit bir analog filtre yeterli olur.</li>
    <li>Sigma-delta modülatörde 64× OSR ($f_s\approx2{,}82\ \text{MHz}$) gürültünün büyük kısmını 20 kHz üstüne iter; dijital ondalık indirme filtresi bu gürültüyü atar.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Katlanmış frekansı hesaplarken yalnızca $|f-f_s|$ yazmak yetmez; $f_s$’nin herhangi bir katı olabilir, özellikle $f>f_s$ için $|f-2f_s|$ gibi katlar da gündeme gelir. Genel kural en yakın katı bulup farkın mutlak değerini almaktır. İkinci sık hata, dijital filtreyle aliasing’in “temizlenebileceğini” sanmaktır: katlanan bileşen örneklerde artık yararlı sinyalle aynı frekanstadır, hiçbir yazılım onu ayıramaz. Üçüncü hata, yalnızca sinyalin tepe frekansına bakıp örnekleme hızını seçerken girişteki geniş bant gürültüsünü ve saat jitterini yok saymaktır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir ses arayüzünde “48 kHz / 24 bit” yazması tek başına yeterli değildir; girişteki analog ön yükselteç ve ADC’nin gerçek ENOB’u ile kazanç yapısı belirleyicidir. Saha kayıtlarında 96 kHz’e çıkmak bant genişliğini 48 kHz’e göre iki katına çıkarır ama duyulabilir 20 kHz bandı için ek bilgi getirmez; asıl kazanç ADC’nin geçiş bölgesini rahatlatmak ve dijital filtre tasarımında pay kazanmaktır. Haberleşme alıcılarında ise doğrudan RF örnekleme yapılıyorsa anti-alias filtresi yerine bant geçiren filtre ve yeterli örnekleme hızı birlikte seçilmelidir.
</div>

<p><strong>Kaynaklar:</strong> Nyquist, H. (1928), “Certain Topics in Telegraph Transmission Theory”, <em>Trans. AIEE</em>; Shannon, C. E. (1949), “Communication in the Presence of Noise”, <em>Proc. IRE</em>; Oppenheim &amp; Schafer (2010), Bölüm 4; Kester, W. (2005), <em>The Data Conversion Handbook</em>, Analog Devices; ITU-T G.711.</p>
`;
