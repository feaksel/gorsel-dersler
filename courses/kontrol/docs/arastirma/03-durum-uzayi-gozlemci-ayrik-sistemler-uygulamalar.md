# Araştırma Notu 03 — Durum Uzayı, Gözlemciler, Ayrık Zaman, Doğrusal Olmayan Kontrol ve Gerçek Sistemler (Bölüm 08–12)

> **Kapsam:** Bölüm 08 (durum uzayı, kutup atama, LQR), 09 (Luenberger, Kalman), 10 (z-dönüşümü, ZOH, dijital PID, gecikme), 11 (doyum, histerezis, kayan kipli, pratik ipuçları), 12 (gimbal, quadrotor, PN güdüm, otopilot)
> **Kaynak omurgası:** Kalman (1960); Luenberger (1964); Ackermann (1972); Kailath (1980); Åström & Wittenmark (1997); Slotine & Li (1991); Mahony, Kumar & Corke (2012); Zarchan (2012); Stevens, Lewis & Johnson (2015).

## 1. Durum Uzayı ve Geri Besleme (Bölüm 08)

\[
\dot x=Ax+Bu,\qquad y=Cx+Du.
\]
Ders örneği: \(A=\begin{bmatrix}0&1&0\\0&0&1\\-6&-11&-6\end{bmatrix},\;B=\begin{bmatrix}0\\0\\1\end{bmatrix},\;C=\begin{bmatrix}1&0&0\end{bmatrix}\). Karakteristik polinom \(s^3+6s^2+11s+6=(s+1)(s+2)(s+3)\).

**Kontrol edilebilirlik:** \(W_c=[B\;AB\;A^2B]=\begin{bmatrix}0&0&1\\0&1&-6\\1&-6&25\end{bmatrix}\), \(\det W_c=-1\neq0\). **Gözlenebilirlik:** \(W_o=[C;CA;CA^2]=I_3\), \(\det W_o=1\). PBH testi: her \(\lambda\) için \(\operatorname{rank}[\lambda I-A\;\;B]=n\) ve \(\operatorname{rank}[\lambda I-A;C]=n\). Geri besleme \(u=-Kx\) kontrol edilebilirliği, gözlemci \(L\) gözlenebilirliği değiştirmez.

**Ackermann kutup atama:** istenen karakteristik polinom \(\phi(A)=A^n+a_{n-1}A^{n-1}+\dots+a_0I\) ile
\[
K=\begin{bmatrix}0&\dots&0&1\end{bmatrix}W_c^{-1}\phi(A),\qquad u=-Kx.
\]
Kutup atama zaman alanı hedeflerini (\(\zeta,\omega_n\), gerçek kutup) doğrudan koyar; kontrol çabası sınırsız olabilir.

**LQR:** \(J=\int_0^\infty(x^TQx+u^TRu)\,dt\), Riccati denklemi
\[
A^TP+PA-PBR^{-1}B^TP+Q=0,\qquad K=R^{-1}B^TP.
\]
Çift integratör \(A=\begin{bmatrix}0&1\\0&0\end{bmatrix},B=\begin{bmatrix}0\\1\end{bmatrix}\), \(Q=\operatorname{diag}(q_1,q_2),R=r\) için kapalı form:
\[
P_{12}=\sqrt{q_1r},\quad P_{22}=\sqrt{r(2P_{12}+q_2)},\quad
K=\begin{bmatrix}\sqrt{q_1/r}&\sqrt{(2\sqrt{q_1r}+q_2)/r}\end{bmatrix}.
\]
\(Q=\operatorname{diag}(4,1),R=1\Rightarrow K=[2,\ \sqrt5]\approx[2,\ 2{,}236]\). Bryson kuralı: \(Q_{ii}\approx1/x_{i,\max}^2,\;R_{jj}\approx1/u_{j,\max}^2\). \(R\) büyürse kazançlar küçülür, cevap yavaşlar ama ekonomikleşir.

## 2. Gözlemciler ve Kalman Filtresi (Bölüm 09)

**Luenberger gözlemcisi:** \(\dot{\hat x}=A\hat x+Bu+L(y-\hat y),\;\hat y=C\hat x\); hata \(e=\hat x-x\) için \(\dot e=(A-LC)e\). Gözlemci kutupları genellikle denetleyici kutuplarından 2–5 kat hızlıdır; aşırı hızlı gözlemci gürültüyü büyütür. Ayrılma ilkesi: \(\{A-BK\}\) ve \(\{A-LC\}\) bağımsız tasarlanır, birleşim LQG kontrolünü verir.

**Kalman filtresi (skaler ders modeli):** \(x_{k+1}=Fx_k+w_k,\;y_k=x_k+v_k\), süreç varyansı \(Q\), ölçüm varyansı \(R\).
\[
\begin{aligned}
\text{Öngörü: }&\hat x^-=F\hat x+Bu, & P^-&=FPF^T+Q,\\
\text{Düzeltme: }&K=P^-(P^-+R)^{-1}, & \hat x&=\hat x^-+K(y-\hat x^-), & P&=(1-K)P^-.
\end{aligned}
\]
\(R\) büyük → \(K\) küçük: ölçüme az güven, model ağırlıklı (yumuşak ama gecikmeli). \(Q\) büyük → \(K\) büyük: ölçüme koş (çevik ama gürültülü). Sahne modeli \(F=0{,}97,Q=0{,}004\) ve canlı \(R\in[0{,}03;0{,}6]\) kullanır; kestirim belirsizliği \(\pm2\sigma\) bandıyla gösterilir.

**Ayrık Luenberger:** \(\hat x[k+1]=A_d\hat x[k]+B_d u[k]+L(y[k]-C\hat x[k])\), \(e[k+1]=(A_d-LC)e[k]\); özdeğerler birim çember içine yerleştirilir (deadbeat seçimiyle sonlu adımda sıfırlanır, ama gürültüyü cezalandırır).

## 3. Ayrık Zaman (Bölüm 10)

- **z-dönüşümü:** \(z=e^{sT}\); \(|z|=e^{\sigma T}\). Sol yarı düzlem birim çemberin içine katlanır; sanal eksen çemberin kendisidir. Kararlılık \(|z|<1\). Katlama: \(\omega\) ve \(\omega+2\pi/T\) aynı noktaya düşer; anti-aliasing filtresi ve \(f_s\ge10\text{–}30\times\) kapalı çevrim bant genişliği gerekir.
- **ZOH ile tam ayrıklaştırma:** \(A_d=e^{AT},\;B_d=\left(\int_0^T e^{A\tau}d\tau\right)B\). Çift integratör için \(A_d=\begin{bmatrix}1&T\\0&1\end{bmatrix},B_d=\begin{bmatrix}T^2/2\\T\end{bmatrix}\). ZOH ortalama \(T/2\) gecikme ekler.
- **Dijital PID:** konum formu \(u[k]=K_pe[k]+K_iT\sum e[j]+(K_d/T)\Delta e[k]\); hız formu \(\Delta u[k]=K_p\Delta e[k]+K_iTe[k]+(K_d/T)\Delta^2e[k]\). Konum formunda integral taşabilir; hız formu sıçramaya dirençlidir ama ikinci fark gürültüye duyarlıdır.
- **Tustin (bilineer):** \(s\approx\frac{2}{T}\frac{z-1}{z+1}\); sol yarı düzlemi birim çembere, sanal ekseni çembere eşler; yüksek frekansta hafif çarpıtma yapar.
- **Gecikme ve faz kaybı:** \(\Delta\phi=-\omega T_d\) rad \(=-\omega T_d\cdot180/\pi\) derece. \(G(s)=2{,}5/(s+1)^3\) için \(\omega_{gc}\approx0{,}92\ \mathrm{rad/s}\), \(\mathrm{PM}_0\approx52{,}3^\circ\); \(T=0{,}31\ \mathrm{s}\) (\(T_d=T/2+0{,}02=0{,}175\ \mathrm{s}\)) civarında PM \(\approx44^\circ\)'ye iner ve \(T\approx0{,}43\ \mathrm{s}\)'de sıfırlanır. Kural: \(T\) kapalı çevrim bant genişliğinin \(1/10\)–\(1/30\)'u.

## 4. Doğrusal Olmayan Kontrol ve Pratik (Bölüm 11)

- **Doyum:** \(y=\operatorname{sat}(u)\). Tanımlayıcı fonksiyon (doyum): \(N(A)=\frac{2}{\pi}\left[\arcsin\frac1A+\frac1A\sqrt{1-\frac1{A^2}}\right]\), \(A>1\); \(A\le1\) için \(N=1\). Doyumda etkin kazanç düşer, integral birikir (windup); çözüm anti-windup, referans rampası ve hız sınırlayıcıdır.
- **Histerezisli röle:** \(N(A)=\frac{4}{\pi A}\sqrt{1-(h/A)^2}-j\frac{4h}{\pi A^2}\). Limit çevrim koşulu \(1+N(A)G(j\omega)=0\). Ders simülasyonu (\(\pm1\) röle, \(h=0{,}35\), \(G(s)=1{,}4/(0{,}6s+1)\), \(0{,}5\ \mathrm{s}\) gecikme) için periyot \(\approx1{,}96\ \mathrm{s}\), tepe genlik \(\approx0{,}94\).
- **Kayan kipli kontrol (SMC):** \(s=\dot e+\lambda e\), \(u=-\lambda\dot x-k\tanh(s/\varepsilon)\). Ulaşma koşulu \(s\dot s<0\); yüzeyde \(e(t)=e(0)e^{-\lambda t}\). Eşleşen bozucu ve parametre hatasına sağlamdır; keskin anahtarlama çatırdama (chattering) üretir; sınır katmanı, doyma veya süper-burulma bunu azaltır.
- **Yapısal çözümler:** oran kontrolü (A:B sabit), seçici/override kontrol (güvenlik önce), ölü zaman telafisi (Smith kestiricisi), vana sürtünmesine karşı dither, manuel bypass + limit + alarm.

## 5. Gerçek Sistemler (Bölüm 12)

- **Gimbal (eksen başına):** \(J\ddot\theta+b\dot\theta=K_tu+d(t)\); gövde hızı ileri beslemesi \(u_{ff}=-(J\dot\omega_b+b\omega_b)/K_t\) bozucuyu hata büyümeden iptal eder. Örnek parametreler \(J=0{,}012\ \mathrm{kg\,m^2},\;b=0{,}018\ \mathrm{N\,m\,s/rad},\;K_t=0{,}5\ \mathrm{N\,m/V}\), doyum \(\pm24\ \mathrm{V}\); jiroskop + PID + ileri besleme iki katmanı oluşturur.
- **Quadrotor:** 6 serbestlik, 4 motor (eksik eylemlendirilmiş). İtki \(T=b\sum\omega_i^2\); torklar \(\tau_{\text{yunus}}=d\,b(\omega_4^2-\omega_2^2)\), \(\tau_{\text{yalpa}}=d\,b(\omega_3^2-\omega_1^2)\), \(\tau_{\text{sapma}}=k(\omega_1^2+\omega_3^2-\omega_2^2-\omega_4^2)\). Kaskad: Konum → Hız → Açı → Açısal hız → Mikser; dış döngüler 10–100 Hz, iç döngü 250–1000 Hz; gyro + ivmeölçer Kalman filtresiyle birleştirilir.
- **Oransal seyrüsefer (PN):** \(a_n=N\,V_c\,\dot\lambda\); \(N=3\text{–}5\), ivme hız vektörüne diktir. Ders simülasyonu (\(V_m=380\ \mathrm{m/s}\), hedef \(V_t=110\ \mathrm{m/s}\), başlangıç menzili \(\approx2{,}75\ \mathrm{km}\), doyma \(\pm160\ \mathrm{m/s^2}\), isabet yarıçapı 18 m): \(N=1\) için ıskalama \(\approx155{,}8\ \mathrm{m}\); \(N=3,4,5\) için isabet (\(R<18\ \mathrm{m}\), \(\approx15\text{–}17\ \mathrm{m}\)). Güdüm (dış) ivme komutu üretir, otopilot (iç) kanatçık/dümen + itki ile uygular.
- **Otopilot (tutuş açısı):** \(\ddot\theta+0{,}9\dot\theta=u+d(t)\); ani rüzgâr \(t=2{,}5\text{–}3{,}4\ \mathrm{s}\) arasında \(\Delta\theta\) üretir. PD otopilot \(u=-K_p\theta-K_d\dot\theta\) (\(K_p=9,\;K_d=4{,}2\), doyum \(\pm12\)) sapmayı söndürür; kazanç zamanlama hıza göre katsayıları günceller. Otopilot kapalıyken sapma 6 s'de \(\approx18{,}8^\circ\)'ye (ölçekli) büyür, açıkken \(\approx2^\circ\) bandında sönümlenir.

## 6. Fotoğraf Arşivi ve Tarihçe

17 Wikimedia Commons fotoğrafı (PD/CC0/CC BY/CC BY-SA) `public/img/history/` altında WebP olarak saklanır; tam lisans/atıf tablosu `docs/KAYNAKCA.md` §3'tedir. Tarihçe zaman tüneli 15 duraktan oluşur ve 12'si fotoğraflıdır (1788 Watt → 1868 Maxwell → 1892 Lyapunov → 1908/1914 Sperry → 1922 Minorsky → 1927 Black → 1932 Nyquist → 1942 Ziegler–Nichols → 1945 Bode → 1948 Wiener → 1960 Kalman → 1969 Apollo AGC → 1970'ler–günümüz gimbal/quadrotor/İHA). Sahne içi fotoğraf kartları 6 bölümde 9 sahnede kullanılır (00, 01, 06, 08, 09, 12).

## 7. Doğrulama Notu

`scripts/verify-numbers.mjs`; \(W_c\) determinantı (−1), LQR kazançları, Kalman kazanç/güncelleme bağıntıları, ZOH çift integratör matrisleri, gecikme faz kaybı ve kritik örnekleme periyodu, tanımlayıcı fonksiyon değerleri, SMC yüzey dinamiği, gimbal/quadrotor/PN/otopilot parametrelerini ve fotoğraf/veri sayımlarını doğrular. Görsel rötuşta Bölüm 08–12'deki diyagram taşmaları (ayrılma ilkesi, LQR kartları, gözlemci blok şeması, doyum/histerezis panelleri, oran kontrolü, quadrotor tork satırı, PN barları, otopilot grafiği) düzeltilmiş; `tfStep` kanonik gerçeklemesindeki PD payı hatası giderilmiştir.
