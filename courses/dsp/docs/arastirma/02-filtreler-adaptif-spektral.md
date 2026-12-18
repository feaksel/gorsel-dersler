# Araştırma Notu 02 — Filtre tasarımı, adaptif filtreler ve spektral kestirim

## FIR filtreler ve doğrusal faz
- $N$ katsayılı FIR filtrenin çıkışı $y[n]=\sum_{k=0}^{N-1}h[k]x[n-k]$’dir. Geri besleme yoktur; tüm kutuplar $z=0$’dadır ve sistem her katsayı için kararlıdır. $h[n]=h[N-1-n]$ simetrisi frekans yanıtına $e^{-j\omega(N-1)/2}$ doğrusal faz çarpanı getirir; grup gecikmesi $(N-1)/2$ örnektir.
- İdeal alçak geçiren dikdörtgen yanıtın dürtü yanıtı $h_d[n]=\sin(\omega_c n)/(\pi n)$’dir; sonsuz destekli ve nedensel değildir. Pratik tasarım: $h_d$’yi $(N-1)/2$ kaydır, pencereyle çarp, DC kazancını 1’e normalize et. Kırpma yaklaşık %9 Gibbs aşması üretir; pencere bunu azaltırken ana lobu genişletir.
- Pencere yöntemi geçiş genişliği $\Delta f\approx c f_s/N$: dikdörtgen $c=2$, Hann/Hamming $c=4$, Blackman $c=6$. Kaiser (1974) $\beta$ parametresiyle yan lob bastırma ile ana lob genişliği arasında sürekli ayar sağlar. Parks–McClellan (1972) eş dalgalı (Remez) tasarımı aynı şartnameyi daha az katsayıyla karşılayabilir.
- Örnek (derste ve labda kullanılan): $f_s=8$ kHz, $f_c=1$ kHz, $N=33$, Hamming → $M=16$, grup gecikmesi 2 ms, geçiş ≈ 970 Hz, durdurma ≈ −43 dB. 16 kHz’de $f_c=2$ kHz aynı normalize kesimle aynı katsayıları kullanır; 4,5 kHz girişimi > 50 dB bastırılır.

## IIR filtreler, prototipler ve bilinear dönüşüm
- Butterworth: $|H_a(j\Omega)|^2=1/(1+(\Omega/\Omega_c)^{2N})$; kesimde −3 dB, yüksek frekansta 20N dB/dekad. Kutuplar $\Omega_c$ çemberinin sol yarısında eşit açılarla yer alır: $p_k=\Omega_c e^{j\pi(2k+N+1)/(2N)}$.
- Chebyshev Tip I geçiş bandında $\pm$ dalgalanma (ε=0,5 için 10·log₁₀(1,25)=0,97 dB) karşılığında daha dik geçiş; eliptik (Cauer) her iki bantta eş dalgalı; Bessel düz grup gecikmesi verir.
- Bilinear dönüşüm $s=\frac{2}{T}\frac{1-z^{-1}}{1+z^{-1}}$ sol yarı s-düzlemini birim disk içine eşler; frekans ekseni $\Omega=2f_s\tan(\omega/2)$ ile bükülür. Ön-bükülme: $\Omega_c=2f_s\tan(\pi f_c/f_s)$. 2. derece Butterworth alçak geçiren için $k=\sqrt2\omega_c,\ \omega_c=\tan(\pi f_c/f_s),\ D=1+k+k^2$; $b_0=b_2=k^2/D,\ b_1=2k^2/D,\ a_1=2(k^2-1)/D,\ a_2=(1-k+k^2)/D$. 1 kHz @ 8 kHz için $b=[0{,}097631;\ 0{,}195262;\ 0{,}097631]$, $a=[1;\ -0{,}942809;\ 0{,}333333]$.
- Biquad kararlılık üçgeni: $|a_2|<1$ ve $|a_1|<1+a_2$ (eşdeğer: $1\pm a_1+a_2>0$). Eşlenik kutuplar $a_1=-2r\cos\theta,\ a_2=r^2$; tepe frekansı $\theta f_s/(2\pi)$, keskinlik $Q\approx\theta/(2(1-r))$.
- Ön-bükülme atlanırsa 8 kHz’de 3 kHz hedefi bilinear dönüşümde ≈ 2,21 kHz’e kayar (doğrudan hesaplandı).

## Çoklu hız işleme
- Desimasyon $M$: filtre kesimi $\pi/M$ (eski hızda), sonra her $M$. İnterpolasyon $L$: araya $L-1$ sıfır, kazancı $L$ ve kesimi $\pi/L$ olan filtre. Rasyonel $L/M$: 44,1→48 kHz için 160/147; ara hız 7,056 MHz; birleşik filtre kesimi $\pi/\max(L,M)$.
- Polifaz ayrıştırma $H(z)=\sum_{k=0}^{L-1}z^{-k}E_k(z^L)$ yüksek hızda çarpımı $L$ veya $M$ kat azaltır; $N=192,M=3$ örneğinde doğrudan 9,216 M MAC/s yerine 1,024 M MAC/s (M²=9× kazanç). Hogenauer (1981) CIC filtreleri yalnızca toplama/çıkarmayla yüksek oranlı dönüşüm sağlar.

## Adaptif filtreler
- Wiener çözümü: $\mathbf w^*=\mathbf R^{-1}\mathbf p$, $J_{\min}=\sigma_d^2-\mathbf p^T\mathbf w^*$. LMS güncellemesi $\mathbf w[n+1]=\mathbf w[n]+2\mu e[n]\mathbf x[n]$; yakınsama $0<\mu<1/\lambda_{\max}$, kararlılık sınırı $2/\lambda_{\max}$, artık hata (misadjustment) küçük $\mu$ için $M\approx\frac{\mu}{2}\operatorname{tr}(\mathbf R)$.
- NLMS: $\mathbf w[n+1]=\mathbf w[n]+\frac{\mu}{\varepsilon+\|\mathbf x\|^2}e[n]\mathbf x[n]$, $0<\mu<2$; giriş seviyesi değişimine dayanıklı. Widrow ve arkadaşları (1975) adaptif gürültü gidermeyi (referans sensör + çıkarıcı) tanımladı; aynı ilke hat yankısı ve akustik eko iptalinde kullanılır. Haykin (2014) kapsamlı kuramsal kaynaktır.
- Kalman filtresi (1960) doğrusal-Gauss durum kestiriminde özyinelemeli en iyi çözümü verir; Wiener filtresi durağan LTI ortamda frekans alanındaki karşılığıdır.

## Spektral kestirim
- Periodogram $\hat P(\omega)=\frac{1}{N}|\sum x[n]e^{-j\omega n}|^2$: $\mathbb E[\hat P]\to S_{xx}$ ama $\operatorname{Var}(\hat P)\approx S_{xx}^2$ $N$’den bağımsız; tutarsız. Güç ortalaması yapmak gerekir; dB ortalaması Fisher dağılımı yüzünden ~2,51 dB aşağı yanlıdır ($10\log_{10}e^{-\gamma}=-2{,}507$ dB).
- Welch (1967): %50 örtüşmeli Hann pencereli $K$ segmentin güçlerini ortalar; varyans ~1/K azalır, çözünürlük $\Delta f=f_s/L$ parça uzunluğuna bağlıdır.
- AR(p): $x[n]=-\sum_{k=1}^p a_kx[n-k]+e[n]$, Yule–Walker $R\mathbf a=-\mathbf r$; Levinson–Durbin $O(p^2)$. $A(z)=1+a_1z^{-1}+a_2z^{-2}$, $r=0{,}95,\theta=0{,}6$ → $a_1=-1{,}568$, $a_2=0{,}9025$, tepe ≈ 764 Hz @ 8 kHz. Parametrik yöntem pürüzsüz tepe verir ama gürültü tabanını düşük gösterebilir (Kay 1988; Stoica & Moses 2005).

## Kaynaklar
- Oppenheim & Schafer (2010); Proakis & Manolakis (2007); Parks & McClellan (1972); Kaiser (1974); Hogenauer (1981); Welch (1967); Widrow vd. (1975); Haykin (2014); Kay (1988); Stoica & Moses (2005); Rice (2009).
