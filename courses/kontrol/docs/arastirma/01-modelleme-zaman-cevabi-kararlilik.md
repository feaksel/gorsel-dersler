# Araştırma Notu 01 — Modelleme, Zaman Cevabı ve Kararlılık (Bölüm 00–04)

> **Kapsam:** Bölüm 00 (kontrol fikri), 01 (sistem modelleme), 02 (Laplace ve transfer fonksiyonları), 03 (zaman cevabı ve kararlılık), 04 (kök yer eğrisi)
> **Yöntem:** Ders kitaplarındaki (Åström & Murray 2021; Nise 2015; Franklin, Powell & Emami-Naeini 2019) kapalı formüller ile `scripts/verify-numbers.mjs` ve sahnelerdeki canlı hesaplamalar çapraz doğrulandı.
> **Tarih:** 21 Aralık 2026

## 1. Kontrol Döngüsünün Anatomisi (Bölüm 00)

Kapalı çevrim kontrolün dört adımı her sistemde aynıdır: **ölç → karşılaştır → karar ver → eyle**. Açık çevrim (ileri besleme) sistemin çıktısını ölçmez; bozucu ve model hatası doğrudan çıktıya yansır. Watt'ın santrifüj governoru (1788) bu fikrin ilk endüstriyel örneğidir: devir artınca bilyeler açılır, buhar vanası kısılır. Termostat ise iki eşikli (histerezisli) bir aç-kapa denetleyicisidir; 1 °C'lik bant gereksiz anahtarlamayı önler. Negatif geri besleme (Black, 1927) kazancı düşürüp doğrusallık, bant genişliği ve kararlılık kazandırır; bedeli sensör gürültüsü, kestirim gecikmesi ve kararsızlık riskidir.

**Doğrulanan sezgisel eşikler:** geri besleme sinyali gecikirse salınım büyür; histerezisli röle + gecikme limit çevrim üretir (Bölüm 11'de ayrıntılı).

## 2. Fiziksel Modeller ve Transfer Fonksiyonları (Bölüm 01–02)

### 2.1 Kütle-yay-damper
\[
m\ddot{x}+b\dot{x}+kx=F(t),\qquad
\omega_n=\sqrt{\frac{k}{m}},\qquad
\zeta=\frac{b}{2\sqrt{km}}.
\]
Durum değişkenleri \(x_1=x\), \(x_2=\dot x\) seçilirse \(\dot x_1=x_2,\;\dot x_2=-(k/m)x_1-(b/m)x_2+(1/m)F\). Sahne örneğinde \(m=1\ \mathrm{kg},\;k=2{,}36\ \mathrm{N/m},\;b=0{,}48\ \mathrm{N\,s/m},\;F=1\ \mathrm{N}\): \(\omega_n=1{,}536\ \mathrm{rad/s}\), \(\zeta=0{,}156\) (az sönümlü, aşma yüksek).

### 2.2 RC ve RL devreleri
\[
\text{RC: } \tau=RC,\quad v_C(t)=V_s\left(1-e^{-t/\tau}\right);\qquad
\text{RL: } \tau=\frac{L}{R},\quad i(t)=\frac{V_s}{R}\left(1-e^{-Rt/L}\right).
\]
Birinci mertebe basamak cevabında \(t=\tau\)'da %63,2, \(t=3\tau\)'da %95,0, \(t=5\tau\)'da %99,3 tamamlanır. Ders kitabı alışkanlığıyla %2 yerleşme \(t_s\approx 4\tau\) alınır.

### 2.3 DC motor (armatür kontrollü)
\[
V=Ri+L\frac{di}{dt}+K_e\omega,\qquad
T=K_t i,\qquad
J\dot\omega=T-b\omega-T_L.
\]
Elektriksel zaman sabiti \(\tau_e=L/R\), mekanik zaman sabiti \(\tau_m=J/b\); tipik olarak \(\tau_e\ll\tau_m\) olduğundan hız transferi yaklaşık birinci mertebedir: \(\Omega(s)/V(s)\approx K/(\tau_m s+1)\). Sahne örneğinde \(\tau_e=3\ \mathrm{ms}\), \(\tau_m=40\ \mathrm{ms}\) mertebesindedir.

### 2.4 Laplace dönüşümü ve transfer fonksiyonu
\[
F(s)=\int_0^\infty f(t)e^{-st}\,dt,\qquad
\frac{Y(s)}{U(s)}=G(s),\qquad
Y(s)=G(s)U(s).
\]
Temel çiftler: \(1\leftrightarrow 1/s\), \(t\leftrightarrow 1/s^2\), \(e^{-at}\leftrightarrow 1/(s+a)\), \(\dot f\leftrightarrow sF(s)-f(0)\). Sıfır başlangıç koşuluyla diferansiyel denklem cebirsel denkleme indirgenir. Blok diyagramı kuralları: seri \(G_1G_2\), paralel \(G_1+G_2\), negatif geri besleme \(G/(1+GH)\).

**Sık yapılan hata:** Transfer fonksiyonunu başlangıç koşulları sıfır olmadan yazmak. Gerçek sistemde kurulum (initial condition) cevabı ayrı bir serbest yanıt terimidir.

## 3. Zaman Cevabı ve Kararlılık (Bölüm 03)

### 3.1 İkinci mertebe standart form
\[
G(s)=\frac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2},\qquad
M_p=100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\ [\%],\qquad
t_p=\frac{\pi}{\omega_d},\qquad
\omega_d=\omega_n\sqrt{1-\zeta^2},
\]
\[
t_r\approx\frac{1{,}8}{\omega_n},\qquad
t_s\approx\frac{4}{\zeta\omega_n}\ \ (\%2),\qquad
e_{ss}=\frac{1}{1+K_p}\quad(\text{tip 0, birim basamak}).
\]
Sınırlar: \(\zeta=0\) sürekli salınım; \(0<\zeta<1\) eksik sönümlü; \(\zeta=1\) kritik sönümlü; \(\zeta>1\) aşırı sönümlü. Aşma %5'in altı için \(\zeta\gtrsim0{,}69\) gerekir.

### 3.2 Routh-Hurwitz ölçütü
\(a_0s^n+a_1s^{n-1}+\dots+a_n\) için Routh dizisinin ilk sütunu tümüyle pozitifse köklerin tümü sol yarı düzlemdedir; işaret değişimi sayısı sağ yarı düzlemdeki kök sayısını verir. Dersin çalışma polinomu:
\[
s^3+6s^2+8s+K=0
\quad\Longrightarrow\quad
\begin{array}{c|cc}
s^3&1&8\\
s^2&6&K\\
s^1&(48-K)/6&0\\
s^0&K&
\end{array}
\]
Kararlılık için \(K>0\) ve \(K<48\). Kritik kazançta \(s=j\omega\) konularak gerçek kısım \(K=6\omega^2=48\) ve sanal kısım \(-\omega^3+8\omega=0\) bulunur: \(\omega=2{,}83\ \mathrm{rad/s}\), \(K_{\text{kritik}}=48\). Bu sonuç hem `verify-numbers.mjs` hem Routh labıyla doğrulanmıştır.

## 4. Kök Yer Eğrisi (Bölüm 04)

\[
1+K\,G(s)H(s)=0,\qquad K\ge0.
\]
Kurallar:
1. Dallar \(n\) açık çevrim kutbundan doğar, \(m\) sonlu sıfırda biter; \(n-m\) dal asimptotlarla sonsuza gider.
2. Asimptot merkezi \(\sigma_a=(\sum p-\sum z)/(n-m)\), açıları \((2k+1)180^\circ/(n-m)\).
3. Ayrılma/çarpışma noktaları \(dK/ds=0\) ile bulunur: \(K(s)=-D(s)/N(s)\).
4. Gerçek eksen kuralı: sağında tek sayıda kutup+sıfır bulunan aralıklar yer eğrisine aittir.
5. Sanal eksen geçişi \(s=j\omega\) ya da Routh ile bulunur.

**Örnek 1:** \(G(s)=1/[s(s+2)(s+4)]\), \(n-m=3\): \(\sigma_a=(0-2-4)/3=-2\), açılar \(60^\circ,180^\circ,300^\circ\). \(K(s)=-(s^3+6s^2+8s)\), \(dK/ds=-(3s^2+12s+8)=0\) → \(s=-0{,}845\) (geçerli ayrılma, \(K=3{,}08\)). Sanal eksen geçişi \(K=48\), \(\omega=2{,}83\).

**Örnek 2 (PD etkisi):** \(C(s)=K(s+3)\) ile kapalı çevrim karakteristik denklemi \(s^3+6s^2+(8+K)s+3K=0\) olur. Routh \(s^1\) satırı \(6(8+K)-3K=48+3K>0\) olduğundan sonlu bir kritik kazanç kalmaz; sıfır, dalları sola çeker ve kararlılık aralığını genişletir. Buna karşılık türev gürültüyü büyütür ve yüksek kazançta doyum riski doğurur.

**Sık yapılan hata:** Kök yer eğrisini yalnızca "kutupların hareketi" sanıp sıfırların çekim etkisini ve kazanç ölçeğini atlamak. Ayrıca asimptot açılarını radyan/derece karıştırmak.

## 5. Doğrulama Özeti

`scripts/verify-numbers.mjs` içinde bu notun sayısal omurgası ayrı kontrollerle sınanır: ikinci mertebe metrikleri, Routh sınırı (48 ve 2,83), ayrılma noktası −0,845 / K=3,08, DA kazançları ve fiziksel model zaman sabitleri. `docs/QA-RAPORU.md` görsel rötuş turunda `drawBranches` çizimlerinin çizim alanına kırpılması ve `tfStep` kanonik gerçeklemesindeki PD payı hatası da bu bölüm sonrasında düzeltilmiştir.
