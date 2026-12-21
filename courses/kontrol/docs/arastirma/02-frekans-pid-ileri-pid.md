# Araştırma Notu 02 — Frekans Yanıtı, PID ve İleri PID Yapıları (Bölüm 05–07)

> **Kapsam:** Bölüm 05 (Bode/Nyquist, marjlar), 06 (P, I, D, pratik PID, Z-N/AMIGO), 07 (ileri besleme, kaskad, kazanç zamanlama, bumpless transfer)
> **Kaynak omurgası:** Åström & Hägglund, *Advanced PID Control* (2006); Åström & Murray, *Feedback Systems* (2021); Ziegler & Nichols (1942); Åström & Hägglund (2004, AMIGO); Nyquist (1932); Bode (1945).

## 1. Frekans Yanıtı ve Kararlılık Payları (Bölüm 05)

\[
G(j\omega)=|G(j\omega)|e^{j\angle G(j\omega)},\qquad
\omega_{gc}:\ |G(j\omega_{gc})|=1,\qquad
\omega_{pc}:\ \angle G(j\omega_{pc})=-180^\circ,
\]
\[
\mathrm{PM}=180^\circ+\angle G(j\omega_{gc}),\qquad
\mathrm{GM}=-20\log_{10}|G(j\omega_{pc})|\ \ [\mathrm{dB}] \quad(\text{ya da } 1/|G(j\omega_{pc})|).
\]

**Bode asimptotları:** her integratör eğimi \(-20\ \mathrm{dB/dek}\) ve fazı \(-90^\circ\) yapar; kazanç \(K\) eğriyi \(20\log_{10}K\) dB kaydırır; basit kutup köşede \(-3\ \mathrm{dB}\), \(-45^\circ\) verir ve sonrasında eğimi \(-20\ \mathrm{dB/dek}\), fazı \(-90^\circ\) daha düşürür. Örnek:
\[
G(s)=\frac{10}{s(s+2)}=\frac{5}{s(1+0{,}5s)}.
\]
Köşe frekansı \(\omega=2\ \mathrm{rad/s}\), düşük frekans kazancı \(20\log_{10}5\approx14{,}0\ \mathrm{dB}\); \(\omega<2\) için eğim \(-20\ \mathrm{dB/dek}\), \(\omega>2\) için \(-40\ \mathrm{dB/dek}\), faz \(\omega\to0\)'da \(-90^\circ\)'den \(\omega\to\infty\)'da \(-180^\circ\)'ye gider.

**Tasarım reçeteleri:** \(\zeta\approx\mathrm{PM}/100\); \(M_p\approx 1/\sin(\mathrm{PM})-1\) yaklaşık; hedef aralık PM \(45^\circ\)–\(60^\circ\), GM \(\ge6\ \mathrm{dB}\). Kapalı çevrim bant genişliği
\[
\frac{\omega_{BW}}{\omega_n}=\sqrt{1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}}.
\]
PM büyüdükçe aşma azalır, gecikmeye dayanıklılık artar; ancak bant genişliği ve hız düşer.

**Nyquist ölçütü:** \(N=Z-P\), burada \(Z\) kapalı çevrim sağ yarı düzlem kutup sayısı, \(P\) açık çevrim sağ yarı düzlem kutup sayısı, \(N\) eğrinin \(-1\) noktasını saat yönünde sarma sayısıdır. \(G(s)=K/(s+1)^3\) için sanal eksen geçişi \(-3\arctan\omega=-180^\circ\Rightarrow \omega=\sqrt3\) ve \(|G(j\sqrt3)|=K/8\); \(K_{\text{kritik}}=8\). Routh ile de \(s^3+3s^2+3s+1+K\) için \(3\cdot3>1+K\Rightarrow K<8\) bulunur. \(K>8\)'de \(-1\) noktası eğrinin içinde kalır ve iki RHP kutbu doğar.

## 2. PID Denetleyici (Bölüm 06)

\[
u(t)=K_p e(t)+K_i\int_0^t e(\tau)d\tau+K_d\frac{de(t)}{dt},\qquad
C(s)=K_p+\frac{K_i}{s}+K_ds.
\]
- **P:** \(u=K_p e\); birinci mertebe \(G=1/(s+1)\) için kapalı çevrim \(y_\infty=K_p/(1+K_p)\), \(e_{ss}=1/(1+K_p)\), \(\tau_{cl}=1/(1+K_p)\). Kalıcı hata ancak \(K_p\to\infty\) ile sıfıra yaklaşır; aşma ve gürültü riski büyür.
- **I:** kutup orijine eklenir; tip 0 → tip 1 basamak referansta \(e_{ss}=0\). Bedeli \(-90^\circ\) faz gecikmesi; doyum sırasında biriken integral **windup** yapar.
- **D:** \(u_D=K_d\dot e\); sönüm ve faz marjı artar, türetim vuruşu ve gürültü büyütme riski getirir. Pratikte ölçülen çıktıdan alınır ve alçak geçiren filtre eklenir:
\[
C_D(s)=\frac{K_d s}{1+T_f s},\qquad T_f=\frac{T_d}{N},\quad N\approx8\text{–}20.
\]

### 2.1 Pratik PID ve anti-windup
- Doyum farkındalığı: \(u_{\text{sat}}=\mathrm{sat}(u_{\text{raw}})\); geri hesaplama ile
\[
\dot I = K_i e+\frac{u_{\text{sat}}-u_{\text{raw}}}{T_t},\qquad T_t\approx\sqrt{T_iT_d}.
\]
- Setpoint ağırlıkları \(b,c\): \(u=K_p(be-y)+I+K_d(c\dot r-\dot y)\) türetim vuruşunu azaltır.
- Manuel/otomatik geçişte **bumpless transfer**: integral \(I\leftarrow u_{\text{man}}-K_p e\) ile çıkış sürekliliği korunur.

### 2.2 Ayar kuralları — FOPDT modeli
\[
G(s)\approx\frac{K e^{-Ls}}{1+Ts}.
\]
Ders örneği: \(K=2{,}4,\;T=0{,}42\ \mathrm{s},\;L=0{,}11\ \mathrm{s}\).

| Kural | Formüller | Örnek sonuç |
|---|---|---|
| Z-N basamak (PID) | \(K_p=1{,}2T/(KL),\;T_i=2L,\;T_d=0{,}5L\) | \(K_p=1{,}91,\;T_i=0{,}22\ \mathrm{s}\;(K_i=8{,}68),\;T_d=0{,}055\ \mathrm{s}\;(K_d=0{,}105)\) |
| AMIGO | \(K_p=\frac{1}{K}(0{,}2+0{,}45T/L)\); \(T_i=\frac{0{,}4L+0{,}8T}{L+0{,}1T}L\); \(T_d=\frac{0{,}5LT}{0{,}3L+T}\) | \(K_p=0{,}799,\;T_i=0{,}275\ \mathrm{s}\;(K_i=2{,}91),\;T_d=0{,}051\ \mathrm{s}\;(K_d=0{,}041)\) |

Z-N agresiftir (~%60+ aşma, doyumda salınım); AMIGO daha ölçülüdür (%10–20 aşma). Diğer araçlar: salınım yöntemi (\(K_p=0{,}6K_u,\;T_i=T_u/2,\;T_d=T_u/8\)), Cohen-Coon, röle otomatik ayar. Hiçbir kural son söz değildir; doyum, gürültü ve gecikme sahadaki nihai hakemdir.

## 3. İleri PID Yapıları (Bölüm 07)

### 3.1 İleri besleme (feed-forward)
Bozucu ölçülebiliyorsa modelden ters çevrilir:
\[
G_{ff}(s)=-\frac{G_d(s)}{G_p(s)}.
\]
İdeal iptal yalnızca model kusursuzsa ve ters model nedensel/kararlıysa mümkündür; gecikme ve model hatası artığı geri besleme temizler. İleri besleme geri beslemenin yerini almaz, yükünü hafifletir.

### 3.2 Kaskad kontrol
İç döngü hızlı değişkeni (akış/akım/hız), dış döngü yavaş değişkeni (sıcaklık/konum) denetler. Kural: iç döngü bant genişliği dış döngünün **3–10 katı**. İç bozucular (vana doğrusalsızlığı, basınç dalgalanması) dış değişkene ulaşmadan bastırılır.

### 3.3 Kazanç zamanlama (gain scheduling)
Çalışma noktası \(v\)'ye göre \(K(v),T(v)\) değişiyorsa katsayılar tablodan/interpolasyondan güncellenir. Ders örneği: \(K(v)=1+1{,}5v,\;T(v)=0{,}4+0{,}9v\), hedef \(\omega_n=2{,}2,\ \zeta=0{,}8\):
\[
K_p(v)=\frac{2\zeta\omega_nT(v)-1}{K(v)},\qquad K_i(v)=\frac{\omega_n^2T(v)}{K(v)}.
\]
Katsayı sıçraması kontrol işaretini zıplatmasın diye geçişler yumuşatılır ve integral durumu taşınır (LPV yaklaşımı).

### 3.4 Bumpless transfer
Manuelden otomatiğe geçerken integrali manuel çıkışa eşitlemek (\(I\leftarrow u_{\text{man}}-K_p e\)) kontrol işaretinde sıçramayı önler; aksi hâlde motor zıplar, vana çarpar, ürün bozulur.

## 4. Doğrulama ve Notlar

`verify-numbers.mjs`; Bode asimptotlarını, Nyquist \(K_{\text{kritik}}=8\) ve \(\omega=\sqrt3\) geçişini, PM↔ζ reçetelerini, Z-N ve AMIGO katsayılarını (yukarıdaki tablo), anti-windup geri hesaplama sabitini, kaskad bant genişliği kuralını ve Tustin/örnekleme bağıntılarını doğrular. Görsel rötuşta `ch06-s5` tablo/araç paneli taşmaları, `ch07-s1/s2/s3/s4` diyagram ve grafik çakışmaları düzeltilmiş ve tüm sahnelerin %62 kareleri yeniden çekilmiştir (`docs/QA-RAPORU.md`).
