// RF Formül Föyü — ansiklopedinin beşinci sekmesi (KaTeX ile dizilir)
export const formulaSheet = String.raw`
<p><strong>RF mühendisliğinin saha föyü.</strong> İletim hattından link bütçesine, gürültüden ölçüme kadar dersin omurgasını oluşturan bağıntılar; her kartta tanım, kullanım notu ve tipik değerler yer alır. Tüm açılar radyan, logaritmalar 10 tabanlıdır; güç oranları için $10\log_{10}$, gerilim oranları için $20\log_{10}$ kullanılır.</p>

<div class="formula-legend">
  <span class="formula-pill">İletim hattı</span>
  <span class="formula-pill">Smith chart</span>
  <span class="formula-pill">Uyumlama</span>
  <span class="formula-pill">S-parametreleri</span>
  <span class="formula-pill">Anten & dizi</span>
  <span class="formula-pill">Link bütçesi</span>
  <span class="formula-pill">Gürültü & doğrusallık</span>
  <span class="formula-pill">Mikrodalga & ölçüm</span>
</div>

<h3>1 · İletim hatları</h3>
<div class="fcard"><span class="flabel">KARAKTERİSTİK EMPEDANS VE YAYILMA</span>
<div class="fmath">$$Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}},\qquad Z_0^{\text{kayıpsız}}=\sqrt{\frac{L}{C}},\qquad v_p=\frac{1}{\sqrt{LC}},\qquad \beta=\frac{\omega}{v_p}=\frac{2\pi}{\lambda_g}$$</div>
<p>$R,L,G,C$ metre başına değerlerdir. Koaksiyelde tipik $Z_0=50\ \Omega$, hız faktörü $VF\approx 0{,}66$. Kayıpsız hatta $\lambda_g=\lambda_0\cdot VF$.</p></div>

<div class="fcard"><span class="flabel">YANSIMA KATSAYISI, VSWR VE DÖNÜŞ KAYBI</span>
<div class="fmath">$$\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0},\qquad \mathrm{VSWR}=\frac{1+|\Gamma|}{1-|\Gamma|},\qquad |\Gamma|=\frac{\mathrm{VSWR}-1}{\mathrm{VSWR}+1}$$</div>
<div class="fmath">$$\mathrm{RL}=-20\log_{10}|\Gamma|\ \text{(dB)},\qquad \frac{P_{\text{yansıyan}}}{P_{\text{gelen}}}=|\Gamma|^2,\qquad L_{\text{uyumsuz}}=-10\log_{10}\!\left(1-|\Gamma|^2\right)$$</div>
<p>Örnek: $Z_L=100\ \Omega$, $Z_0=50\ \Omega$ → $\Gamma=1/3$, $\mathrm{VSWR}=2$, $\mathrm{RL}=9{,}54$ dB, yansıyan güç %11,1, uyumsuzluk kaybı 0,51 dB.</p></div>

<div class="fcard"><span class="flabel">HAT ÜZERİNDE GİRİŞ EMPEDANSI</span>
<div class="fmath">$$Z_{\text{in}}(l)=Z_0\frac{Z_L+jZ_0\tan\beta l}{Z_0+jZ_L\tan\beta l}$$</div>
<p>$\beta l=\pi/2$ ($\lambda/4$): $Z_{\text{in}}=Z_0^2/Z_L$. $\beta l=\pi$ ($\lambda/2$): $Z_{\text{in}}=Z_L$. Açık stub $\lambda/4$ girişte kısa devre, kısa stub $\lambda/4$ girişte açık devre görünür.</p></div>

<div class="fcard"><span class="flabel">KAYIPLI HAT VE DERİ ETKİSİ</span>
<div class="fmath">$$P_{\text{çıkış}}=P_{\text{giriş}}\,10^{-\alpha l/10},\qquad \delta=\frac{1}{\sqrt{\pi f\mu\sigma}}$$</div>
<p>Bakırda $\delta\approx 66\ \mu\text{m}/\sqrt{f_{\text{MHz}}}$; 100 MHz’de 6,6 µm, 1 GHz’de 2,1 µm. RG-58 sınıfı koaksiyel: 100 MHz’de ≈0,2 dB/m, 1 GHz’de ≈0,6 dB/m.</p></div>

<h3>2 · Smith chart ve uyumlama</h3>
<div class="fcard"><span class="flabel">SMITH CHART DÖNÜŞÜMÜ</span>
<div class="fmath">$$z=\frac{Z}{Z_0}=r+jx,\qquad \Gamma=\frac{z-1}{z+1},\qquad z=\frac{1+\Gamma}{1-\Gamma}$$</div>
<p>Pasif yükler ($r\ge 0$) birim çember $|\Gamma|\le 1$ içine düşer. Sabit $r$ çemberi: merkez $\left(\frac{r}{1+r},0\right)$, yarıçap $\frac{1}{1+r}$. Sabit $x$ yayı: merkez $\left(1,\frac{1}{x}\right)$, yarıçap $\frac{1}{|x|}$. Jeneratöre doğru hareket saat yönünde $2\beta l$ döndürür; $\lambda/2$ tam tura karşılık gelir.</p></div>

<div class="fcard"><span class="flabel">L-NETWORK TASARIMI</span>
<div class="fmath">$$Q=\sqrt{\frac{R_{\text{yüksek}}}{R_{\text{düşük}}}-1},\qquad X_s=Q\,R_{\text{düşük}},\qquad X_p=\frac{R_{\text{yüksek}}}{Q}$$</div>
<p>Örnek 50 ↔ 200 Ω: $Q=\sqrt{3}\approx 1{,}73$, $X_s=86{,}6\ \Omega$, $X_p=115{,}5\ \Omega$. 100 MHz’de $L=137{,}8$ nH, $C=13{,}8$ pF. Fraksiyonel bant genişliği ≈ $1/Q$.</p></div>

<div class="fcard"><span class="flabel">ÇEYREK DALGA TRAFO VE STUB</span>
<div class="fmath">$$Z_0'=\sqrt{Z_0 Z_L},\qquad l_{\text{stub}}=\frac{\lambda_g}{2\pi}\arctan\!\left(\frac{B_{\text{stub}}}{Y_0}\right)\ \text{(açık stub)}$$</div>
<p>50 → 100 Ω için $Z_0'=70{,}7\ \Omega$. 1 GHz’de $VF=0{,}66$ koaksiyelde $\lambda_g=19{,}8$ cm, $\lambda_g/4=4{,}95$ cm. Çok kademeli trafo ve taper hatlar bant genişliğini artırır; Bode–Fano sınırı temel ödünleşmeyi verir.</p></div>

<h3>3 · S-parametreleri ve VNA</h3>
<div class="fcard"><span class="flabel">SAÇILMA MATRİSİ</span>
<div class="fmath">$$\begin{bmatrix}b_1\\b_2\end{bmatrix}=\begin{bmatrix}S_{11}&S_{12}\\S_{21}&S_{22}\end{bmatrix}\begin{bmatrix}a_1\\a_2\end{bmatrix},\qquad S_{ij}=\left.\frac{b_i}{a_j}\right|_{a_k=0\ (k\ne j)}$$</div>
<p>Tüm kapılar $Z_0=50\ \Omega$ ile sonlandırılır. Karşılıklı ağda $S_{12}=S_{21}$; kayıpsız ağda $S^\dagger S=I$. $S_{11}$ giriş yansıması, $S_{21}$ iletim kazancı/kaybıdır.</p></div>

<div class="fcard"><span class="flabel">dB, KAYIP VE GRUP GECİKMESİ</span>
<div class="fmath">$$\mathrm{IL}=-20\log_{10}|S_{21}|\ \text{(dB)},\qquad \mathrm{RL}=-20\log_{10}|S_{11}|\ \text{(dB)},\qquad \tau_g=-\frac{d\phi_{21}}{d\omega}$$</div>
<p>Örnek: $S_{11}=-16$ dB → $|\Gamma|=0{,}158$, VSWR ≈ 1,38. $S_{21}=-2{,}5$ dB → gücün %56’sı geçer. 10 dB = 10 kat güç, 3 dB ≈ 2 kat güç.</p></div>

<h3>4 · Anten, dizi ve yayılım</h3>
<div class="fcard"><span class="flabel">ANTEN PARAMETRELERİ</span>
<div class="fmath">$$D=\frac{4\pi U_{\max}}{P_{\text{rad}}},\qquad G=\eta D,\qquad \mathrm{EIRP}=P_t+G_t-L_t,\qquad G\approx\frac{41253}{\theta_E^\circ\,\theta_H^\circ}$$</div>
<p>Yarım dalga dipol: $R_{\text{rad}}\approx 73\ \Omega$, $D=1{,}64=2{,}15$ dBi. Parabol çanak: $G=\eta\left(\frac{\pi D}{\lambda}\right)^2$. Örnek: $D=1{,}2$ m, 12 GHz, $\eta=0{,}65$ → 41,7 dBi.</p></div>

<div class="fcard"><span class="flabel">DİZİ FAKTÖRÜ VE TARAMA</span>
<div class="fmath">$$\mathrm{AF}(\theta)=\frac{\sin\!\left(\frac{N\psi}{2}\right)}{N\sin\!\left(\frac{\psi}{2}\right)},\qquad \psi=kd\cos\theta+\alpha,\qquad \alpha=-kd\sin\theta_0$$</div>
<p>Geniş kenar ($\theta_0=0$): $\alpha=0$. Yarı güç genişliği $\approx 0{,}886\lambda/(Nd\cos\theta_0)$. Düzgün uyarımda ilk yan lob −13,2 dB. Izgara lobunu önlemek için $d\le\lambda/(1+|\sin\theta_0|)$; geniş kenar için $d\le\lambda/2$.</p></div>

<div class="fcard"><span class="flabel">FRIIS DENKLEMİ VE SERBEST UZAY YOL KAYBI</span>
<div class="fmath">$$P_r=P_tG_tG_r\left(\frac{\lambda}{4\pi d}\right)^2,\qquad \mathrm{FSPL}=20\log_{10}\!\left(\frac{4\pi d}{\lambda}\right)=32{,}44+20\log_{10}d_{\text{km}}+20\log_{10}f_{\text{MHz}}$$</div>
<p>Örnek 2,4 GHz, 100 m: FSPL ≈ 80,0 dB; 20 dBm + 2 + 2 dBi → −56,0 dBm. Mesafe veya frekans iki katına çıkınca +6 dB kayıp gelir.</p></div>

<div class="fcard"><span class="flabel">FRESNEL BÖLGESİ VE UZAK ALAN</span>
<div class="fmath">$$r_1=\sqrt{\frac{\lambda d_1d_2}{d_1+d_2}},\qquad r_{\text{FF}}=\frac{2D^2}{\lambda},\qquad h_{\text{kabartı}}\approx\frac{d_1d_2}{2kR_E}\ (k=4/3)$$</div>
<p>İlk Fresnel bölgesinin %60’ı açık olmalıdır. 5 km, 5,8 GHz orta nokta: $r_1\approx 8{,}0$ m, %60’ı 4,8 m. $D=1$ m, 10 GHz → $r_{\text{FF}}\approx 66{,}7$ m.</p></div>

<div class="fcard"><span class="flabel">LINK BÜTÇESİ VE GÜRÜLTÜ TABANI</span>
<div class="fmath">$$P_r=P_t+G_t-L_{\text{tx}}-\mathrm{FSPL}-L_{\text{atm}}-L_{\text{rain}}+G_r-L_{\text{rx}},\qquad N=-174+10\log_{10}B_{\text{Hz}}+\mathrm{NF}\ \text{(dBm)}$$</div>
<p>$\mathrm{SNR}_{\text{dB}}=P_{r,\text{dBm}}-N_{\text{dBm}}$. Örnek 3,5 GHz, 1 km: FSPL = 103,3 dB; 30 dBm + 12 dBi − 2 dB − 103,3 dB = −63,3 dBm; $B=100$ MHz, NF 7 dB → $N=-87$ dBm, SNR = 23,7 dB.</p></div>

<h3>5 · Gürültü, doğrusallık ve mimari</h3>
<div class="fcard"><span class="flabel">GÜRÜLTÜ SAYISI VE KASKAD (FRIIS)</span>
<div class="fmath">$$F=\frac{\mathrm{SNR}_{\text{in}}}{\mathrm{SNR}_{\text{out}}},\quad \mathrm{NF}=10\log_{10}F,\quad T_e=(F-1)T_0,\quad T_0=290\ \text{K}$$</div>
<div class="fmath">$$F_{\text{toplam}}=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+\cdots$$</div>
<p>Örnek: LNA $G=15$ dB, NF 1,2 dB; karıştırıcı NF 7 dB; IF yükselteci NF 4 dB → toplam NF ≈ 1,62 dB. LNA öncesi 3 dB kayıp toplam NF’yi 4,6 dB’ye çıkarır. Termal gürültü: −174 dBm/Hz (290 K).</p></div>

<div class="fcard"><span class="flabel">DOĞRUSALSIZLIK, IP3 VE DİNAMİK ARALIK</span>
<div class="fmath">$$\mathrm{OIP3}=\mathrm{IIP3}+G\ \text{(dB)},\qquad \mathrm{SFDR}=\frac{2}{3}\left(\mathrm{IIP3}-N_{\text{floor}}\right)\ \text{(dB)}$$</div>
<p>Üçüncü mertebeden bozulma ürünleri $2f_1-f_2$ ve $2f_2-f_1$; girişte her +1 dB’ye karşılık +3 dB büyür. Örnek: IIP3 = +10 dBm, gürültü tabanı −100 dBm → SFDR = 73,3 dB.</p></div>

<div class="fcard"><span class="flabel">DUYARLILIK VE VERİCİ SINIFLARI</span>
<div class="fmath">$$P_{\text{sens}}=-174+10\log_{10}B+\mathrm{NF}+\mathrm{SNR}_{\min}\ \text{(dBm)}$$</div>
<p>Örnek: $B=200$ kHz, NF 5 dB, $\mathrm{SNR}_{\min}=10$ dB → −106,0 dBm. PA sınıfları: A ≈ %50, B ≈ %78,5, AB %50–78,5, C daha yüksek ama dar bantlı; anahtarlamalı D/E/F yüksek verim, doğrusallık için DPD gerekir.</p></div>

<h3>6 · Mikrodalga, rezonatör ve ölçüm</h3>
<div class="fcard"><span class="flabel">REZONANS, Q VE FİLTRE</span>
<div class="fmath">$$f_0=\frac{1}{2\pi\sqrt{LC}},\qquad Q=\frac{\omega_0 L}{R}=\frac{1}{R}\sqrt{\frac{L}{C}},\qquad BW=\frac{f_0}{Q_L}$$</div>
<p>Örnek: 100 nH ∥ 10 pF → 159,15 MHz. Cohn kayıp yaklaşımı: $\mathrm{IL}\approx 4{,}343\,\Sigma g_i/(Q_u\cdot \mathrm{FBW})$ dB. Örnek: $\Sigma g=3{,}21$, $Q_u=1000$, FBW %2 → 0,70 dB.</p></div>

<div class="fcard"><span class="flabel">MİKROŞERİT VE DALGA KILAVUZU</span>
<div class="fmath">$$\varepsilon_{\text{eff}}\approx\frac{\varepsilon_r+1}{2}+\frac{\varepsilon_r-1}{2}\frac{1}{\sqrt{1+12h/w}},\qquad Z_0\approx\frac{87}{\sqrt{\varepsilon_r+1{,}41}}\ln\!\left(\frac{5{,}98h}{0{,}8w+t}\right)$$</div>
<div class="fmath">$$f_{c,TE_{10}}=\frac{c}{2a},\qquad \lambda_g=\frac{\lambda_0}{\sqrt{1-(f_c/f)^2}}$$</div>
<p>FR-4’te 50 Ω için $w/h\approx 1{,}9$. WR-90 ($a=22{,}86$ mm): $f_c=6{,}56$ GHz, önerilen bant 8,2–12,4 GHz; 10 GHz’de $\lambda_g\approx 39{,}8$ mm.</p></div>

<div class="fcard"><span class="flabel">SPEKTRUM ANALİZÖRÜ VE ÖLÇÜM</span>
<div class="fmath">$$N_{\text{ekran}}\approx -174+10\log_{10}(\mathrm{RBW})+\mathrm{NF}\ \text{(dBm)}$$</div>
<p>RBW 10 kat azalınca gürültü tabanı 10 dB düşer. Örnek: RBW 10 kHz, NF 20 dB → −114 dBm. Emisyon ön uyumda CISPR 32 sınır çizgileri; bağışıklıkta IEC 61000-4-2 (ESD), 4-3 (ışıyan RF alan), 4-4 (EFT).</p></div>

<div class="fcard"><span class="flabel">UYDU VE YÖRÜNGE HIZLI NOTLAR</span>
<div class="fmath">$$t_{\text{RTT}}=\frac{2d}{c},\qquad \mathrm{FSPL}(12\ \text{GHz},\ 35\,786\ \text{km})\approx 205{,}1\ \text{dB}$$</div>
<p>GEO: 35 786 km, RTT ≈ 239 ms. LEO 550 km: RTT ≈ 3,7 ms, FSPL(12 GHz) ≈ 168,8 dB. Dairesel polarizasyon, doğrusal antenle ≈3 dB kayıpla çalışır; Faraday dönmesine dayanıklıdır.</p></div>

<div class="callout field"><strong>Saha notu.</strong> Formül kâğıt üzerinde doğru olsa da ölçüm düzlemi, kablo kaybı, sıcaklık, tolerans ve kalibrasyon belirsizliği sonucu değiştirir. Her hesapta birimleri yazın, desibel ile doğrusal oranı karıştırmayın ve tasarımı en az 10–20 dB marjla doğrulayın.</div>
`;
