# Araştırma Paketi 01 — Sinyal, Elektromanyetik Teori, Analog Çağ, Dijitalleşme

> **Proje:** "Sıfırdan Gigabit'e": EE öğrencileri için canvas tabanlı, animasyonlu, seslendirmeli Türkçe web ansiklopedisi
> **Kapsam:** Bölüm 1–4
> **Hazırlanma / erişim tarihi:** 16 Aralık 2026
> **Doğrulama notu:** Tarihler ve standart değerleri web kaynaklarıyla karşılaştırıldı. Kaynakların çeliştiği yerler **⚠** işaretiyle belirtildi. İçerik ekibi bu noktaları ekrana yazarken çekinceli ifade kullanmalı.

---

## Genel üretim kuralları (tüm bölümler)

- **Sahne süresi:** 45–55 sn anlatım. Türkçe seslendirmede bu yaklaşık 90–120 kelime eder. Aşağıdaki "anlatı özü" metinleri seslendirme metnine genişletilecek çekirdeklerdir.
- **Renk dili (tüm bölümlerde aynı):** zaman sinyali = camgöbeği `#22d3ee`, spektrum/frekans = amber `#f59e0b`, gürültü = gri `#9ca3af` (yarı saydam), E alanı = kırmızı `#ef4444`, B alanı = mavi `#3b82f6`, güç/enerji akışı = sarı `#facc15`, dijital bitler = yeşil `#22c55e`, hata/uyarı = macenta `#d946ef`.
- **Denklem overlay'i:** KaTeX ile render edilip canvas üzerinde bir DOM katmanında gösterilir. Animasyonda o an vurgulanan sembol, grafikteki karşılığıyla aynı renkte yanıp söner.
- **Lab bileşenleri:** Her lab en fazla 3 kaydırıcı (slider) ve 1 anahtar (toggle) kullanır. Sonuç değeri (dB, Hz, bps) büyük puntoyla canlı güncellenir.

---

# BÖLÜM 1 — Sinyalin Grameri

## 1.1 Doğrulanmış bilgi paketi

### Kilit kavramlar

- **Sinyal (signal):** Bilgi taşıyan, zamana (ya da uzaya) bağlı bir fiziksel büyüklüktür. **Sürekli zaman (continuous-time)** sinyalde $x(t)$, $t \in \mathbb{R}$ olur. **Ayrık zaman (discrete-time)** sinyalde $x[n]$, $n \in \mathbb{Z}$ olur. Genliği de ayrıksa sinyale **dijital** denir.
- **Sinüzoid (sinusoid):** $x(t) = A\cos(\omega t + \varphi)$, burada $\omega = 2\pi f$. Semboller: $A$ genlik [V], $f$ frekans [Hz], $\omega$ açısal frekans [rad/s], $\varphi$ faz [rad], $T = 1/f$ periyot [s].
- **Fazör (phasor):** $A\cos(\omega t+\varphi) = \mathrm{Re}\{A e^{j\varphi} e^{j\omega t}\}$. Fazör $\tilde{X} = A e^{j\varphi}$ karmaşık bir sayıdır. Tek frekanslı (doğrusal, zamanla değişmeyen) devre analizinde türev $j\omega$ ile çarpmaya dönüşür. Sezgisi şöyledir: Dönen bir vektörün gerçek eksene izdüşümü kosinüsü çizer.
- **Fourier serisi (Fourier series):** $T_0$ periyotlu bir sinyal harmoniklerin toplamıdır: $x(t) = \sum_{k=-\infty}^{\infty} c_k e^{jk\omega_0 t}$, $c_k = \frac{1}{T_0}\int_{T_0} x(t)e^{-jk\omega_0 t}dt$, $\omega_0 = 2\pi/T_0$.
  - Kare dalga (±1, %50 doluluk): $x(t) = \frac{4}{\pi}\sum_{n\,\text{tek}} \frac{1}{n}\sin(n\omega_0 t)$. Yalnızca tek harmonikler vardır ve genlikleri $1/n$ ile düşer.
- **Fourier dönüşümü (Fourier transform):** Periyodik olmayan sinyaller içindir. $X(f) = \int_{-\infty}^{\infty} x(t)e^{-j2\pi f t}dt$, $x(t) = \int X(f)e^{j2\pi f t}df$.
- **Spektrum (spectrum):** $|X(f)|$ (genlik spektrumu) ve $\angle X(f)$ (faz spektrumu). Güç spektral yoğunluğu (PSD, power spectral density) $S_x(f)$ [W/Hz].
- **Bant genişliği (bandwidth, B):** Spektrumun "anlamlı" kısmının genişliğidir [Hz]. Tanım bağlama göre değişir: −3 dB, sıfırdan sıfıra (null-to-null), %99 güç ya da eşdeğer gürültü bant genişliği. Hangi tanımın kullanıldığı ekranda mutlaka belirtilmeli.
- **Zaman–frekans belirsizliği (time–bandwidth product):** Bir sinyal zamanda ne kadar kısaysa spektrumu o kadar geniştir. Genişliği $\tau$ olan dikdörtgen darbenin spektrumu $\tau\,\mathrm{sinc}(f\tau)$ olur ve ilk sıfırı $1/\tau$'dadır. RMS genişlikler için $\Delta t\,\Delta f \ge \frac{1}{4\pi}$ (Gabor) sağlanır. Eşitliği Gauss darbesi verir.
- **Doğrusal zamanla değişmeyen sistem (LTI, linear time-invariant):** Tamamen **dürtü yanıtı (impulse response)** $h(t)$ ile tanımlanır. Çıkış **konvolüsyondur (convolution):** $y(t) = (x*h)(t) = \int x(\tau)h(t-\tau)d\tau$. Frekans uzayında bu bir çarpmaya dönüşür: $Y(f) = X(f)H(f)$. $H(f)$ transfer fonksiyonudur (frequency response).
- **Filtreler:** Alçak geçiren (LPF, low-pass), yüksek geçiren (HPF), bant geçiren (BPF), bant durduran (BSF/notch). Birinci dereceden RC LPF: $H(f) = \frac{1}{1+j2\pi f RC}$, kesim frekansı $f_c = \frac{1}{2\pi RC}$. Kesim frekansında genlik $1/\sqrt{2}$ olur (−3 dB) ve faz −45° döner.
- **Desibel (decibel):** Güç oranı $10\log_{10}(P_2/P_1)$ ile, gerilim/genlik oranı $20\log_{10}(V_2/V_1)$ ile hesaplanır (aynı empedansta). **dBm** 1 mW'a göre mutlak güçtür: $P_{dBm} = 10\log_{10}(P/1\,\text{mW})$. **dBW** 1 W'a göredir (0 dBW = 30 dBm). **dBi** izotropik antene göre kazançtır.
- **Gürültü türleri (noise):**
  - *Termal (Johnson–Nyquist) gürültü:* $P_n = kTB$. $k = 1{,}380649\times10^{-23}$ J/K (Boltzmann), $T$ mutlak sıcaklık [K], $B$ bant genişliği [Hz]. 290 K'de $kT \approx -174$ dBm/Hz olur. Gerilim karşılığı $v_{n,rms} = \sqrt{4kTRB}$.
  - *Saçma (shot) gürültüsü:* $i_{n,rms} = \sqrt{2qI B}$, $q$ elektron yükü, $I$ DC akım.
  - *1/f (flicker, pembe) gürültü:* Düşük frekansta baskındır.
  - *Girişim (interference), darbe (impulsive) gürültüsü, çapraz konuşma (crosstalk)* insan yapımı ya da sistemden kaynaklanan gürültülerdir.
  - Haberleşmede standart model **AWGN**'dir (additive white Gaussian noise): eklenir, düz PSD'lidir ($N_0/2$), genlik dağılımı Gauss'tur.
- **SNR (signal-to-noise ratio):** $\mathrm{SNR} = P_s/P_n$, $\mathrm{SNR_{dB}} = 10\log_{10}(P_s/P_n) = P_{s,dBm} - P_{n,dBm}$. Akılda tutulacak noktalar: 3 dB ≈ ×2, 10 dB = ×10, 20 dB = ×100, 30 dB = ×1000.

### Çözümlü örnekler

**Örnek 1.1: Termal gürültü tabanı ve SNR.** Bir alıcının bant genişliği $B = 1$ MHz, gürültü sayısı (NF, noise figure) 6 dB'dir. Girişteki sinyal −90 dBm. SNR nedir?

- Gürültü tabanı: $-174 + 10\log_{10}(10^6) + NF = -174 + 60 + 6 = -108$ dBm.
- $\mathrm{SNR} = -90 - (-108) = 18$ dB (doğrusal ≈ 63).

**Örnek 1.2: dB aritmetiği.** Bir verici 2 W çıkış verir. Kablo kaybı 3 dB, anten kazancı 6 dBi. EIRP (eşdeğer izotropik ışıma gücü) nedir?

- $2\,\text{W} = 10\log_{10}(2000) = 33{,}0$ dBm.
- $\mathrm{EIRP} = 33 - 3 + 6 = 36$ dBm ≈ 4 W.
- Ders: dB'de çarpma toplamaya dönüşür, bu yüzden link bütçeleri bir "alışveriş listesi" gibi toplanarak hesaplanır.

### Kritik tarihçe

- 1807/1822: Joseph Fourier, ısı iletimi çalışmalarında trigonometrik seri açılımını önerdi ve *Théorie analytique de la chaleur* (1822) eserinde yayımladı.
- 1928: J. B. Johnson termal gürültüyü ölçtü, H. Nyquist teorik açıklamasını yaptı (Physical Review, 1928).
- 1946: D. Gabor, "Theory of Communication" ile zaman–frekans belirsizliğini haberleşmeye taşıdı.
- 1948–49: C. E. Shannon kanal kapasitesini tanımladı: $C = B\log_2(1+\mathrm{SNR})$. Bu formül Bölüm 4'teki modem tartışmasına köprü kurar.

### Yaygın yanlış anlamalar

1. *"dB bir birimdir."* Değildir, dB bir orandır. Mutlak güç için dBm/dBW gibi bir referans gerekir.
2. *"Gerilim de 10log ile dB'ye çevrilir."* Gerilim/akım için 20log kullanılır, çünkü $P \propto V^2$.
3. *"Bant genişliği = en yüksek frekans."* Bant geçiren sinyallerde (ör. 2,4 GHz'deki 20 MHz Wi-Fi kanalı) bant genişliği taşıyıcı frekansından bağımsızdır.
4. *"Negatif frekans fiziksel değil, yok sayılabilir."* Karmaşık üstel gösterimde ± frekanslar birlikte gerçek sinyali oluşturur. Gerçek bir sinyalin spektrumu Hermit simetriklidir.
5. *"Gürültüyü filtreyle tamamen yok ederiz."* Bant içi beyaz gürültü filtrelenemez. Ancak bant genişliği daraltılarak gürültü gücü ($kTB$) azaltılabilir.

## 1.2 Storyboard (5 sahne)

### Sahne 1.1: "Dönen Ok, Dalgalanan Çizgi" (Sinüzoid ve Fazör)
- **Öğrenme hedefi:** $A$, $f$, $\omega$ ve $\varphi$ parametrelerini görsel olarak ayırt edebilmek. Fazörün dönen vektör olduğunu kavramak.
- **Anlatı özü:** Her karmaşık sinyalin yapı taşı tek bir sinüstür. Sinüs, bir çember üzerinde sabit hızla dönen bir okun gölgesidir. Okun boyu genliği, dönme hızı frekansı, başlangıç açısı fazı verir. Elektrik mühendisleri bu oku "fazör" diye adlandırır ve devreleri onunla hesaplar.
- **Canvas animasyonu:** Sol yarıda birim çember ve dönen camgöbeği bir ok var. Okun ucundan sağa yatay kesikli bir çizgi uzanır. Sağ yarıda zaman ekseni sola doğru kayar ve okun dikey izdüşümü bir sinüs çizer (iz, saniyede 60 kare `requestAnimationFrame` ile kaydırılan bir halka tampondan çizilir). Ok boyu değişince sinüsün genliği "nefes alır" ve $A$ sembolü kırmızı yanar. Dönme hızlanınca $\omega$ yanar. Başlangıç açısı kayınca ikinci (soluk) referans sinüsle aradaki faz farkı amber bir yayla gösterilir. Overlay: $x(t)=A\cos(\omega t+\varphi)$, $\omega = 2\pi f$.
- **Mini lab:** A, f ve φ kaydırıcıları. "Fazör modu" anahtarı açılınca iki fazör uç uca eklenir ve toplam sinüs çizilir (aynı frekanstaki sinüslerin toplamı yine bir sinüstür).

### Sahne 1.2: "Kare Dalgayı Sinüslerden İnşa Et" (Fourier Serisi)
- **Öğrenme hedefi:** Periyodik sinyallerin harmonik toplamı olduğunu ve keskin kenarların yüksek frekans gerektirdiğini görmek.
- **Anlatı özü:** Fourier'nin iddiası şuydu: Köşeli bir kare dalga bile sonsuz sayıda sinüsün toplamıdır. Önce temel frekansı, sonra 3., 5., 7. harmoniği ekleriz. Her ekleme kenarları biraz daha dikleştirir. Kenarlardaki inatçı %9'luk taşma Gibbs olayıdır.
- **Canvas animasyonu:** Üst panelde hedef kare dalga soluk gri kesik çizgiyle gösterilir. Harmonikler (n = 1, 3, 5, …) üst üste dönen fazörler zinciri olarak ("epicycle") çizilir. Zincirin ucu sağdaki camgöbeği toplam eğriyi çizer. Alt panelde amber bir çubuk spektrum bulunur ve her yeni harmonik eklendiğinde çubuğu yükselerek belirir (yükseklik $4/(n\pi)$). Kenardaki taşma macenta halkayla işaretlenir ve "Gibbs ≈ %9" etiketi çıkar.
- **Mini lab:** "Harmonik sayısı N" kaydırıcısı (1–51). Dalga seçici (kare / testere / üçgen). Hata enerjisi (%) canlı gösterilir. Üçgen dalgada harmoniklerin $1/n^2$ ile düştüğü ve yakınsamanın çok daha hızlı olduğu gözlenir.

### Sahne 1.3: "Kısa Darbe, Geniş Spektrum" (Fourier Dönüşümü ve Belirsizlik)
- **Öğrenme hedefi:** Zaman süresi ile bant genişliği arasındaki ters orantıyı sezmek.
- **Anlatı özü:** Periyodik olmayan sinyallerin spektrumu kesiklerden oluşmaz, süreklidir. Bir darbeyi daralttıkça spektrumu yayılır. Bu bir mühendislik kusuru değil, doğanın kuralıdır. Hızlı veri istiyorsak kısa semboller, kısa semboller içinse geniş bant gerekir.
- **Canvas animasyonu:** Solda $\tau$ genişliğinde camgöbeği bir dikdörtgen darbe, sağda amber bir sinc spektrumu yer alır. Darbe daraldıkça (yumuşak easing ile) sinc ana lobu yatayda genişler ve tepe değeri düşer. İlk sıfırların $\pm 1/\tau$'da olduğu dikey işaretçilerle gösterilir. İki panel arasında "τ × B ≈ sabit" yazılı bir tahterevalli ikonu sallanır. Overlay: $\mathrm{rect}(t/\tau) \leftrightarrow \tau\,\mathrm{sinc}(f\tau)$.
- **Mini lab:** Darbe şekli seçimi (dikdörtgen / Gauss / yükseltilmiş kosinüs). τ kaydırıcısı. Canlı "%99 güç bant genişliği" ölçümü. Gauss seçildiğinde $\Delta t\Delta f$ değerinin minimuma ulaştığı rozetle kutlanır.

### Sahne 1.4: "Sistemin Parmak İzi" (Dürtü Yanıtı, Konvolüsyon, Filtre)
- **Öğrenme hedefi:** Konvolüsyonu "kaydır–çarp–topla" olarak görmek. Zamandaki konvolüsyonun frekansta çarpma olduğunu bağlamak.
- **Anlatı özü:** Bir sisteme çok kısa bir vuruş, yani dürtü verirsek verdiği tepki onun parmak izidir. Herhangi bir girişi minik dürtülerin toplamı sayarsak çıkış, bu parmak izlerinin kaydırılmış toplamı olur. Buna konvolüsyon denir. Frekans tarafında ise iş basitleşir: Giriş spektrumu filtre eğrisiyle çarpılır.
- **Canvas animasyonu:** Üç şerit kullanılır. (1) Giriş $x(\tau)$ camgöbeği renktedir. (2) Ters çevrilmiş ve kaydırılmış $h(t-\tau)$ mor renkte soldan sağa kayar. Çakışma bölgesi yarı saydam sarıyla doldurulur. (3) Çıkış $y(t)$, sarı alanın değeri kadar yükselen bir nokta olarak yerinde çizilir. Sağ üstte küçük bir Bode penceresi vardır: RC LPF genlik eğrisi, $f_c$'de −3 dB işareti.
- **Mini lab:** RC devresi lab'ı. R ve C kaydırıcılarıyla $f_c = 1/(2\pi RC)$ canlı hesaplanır. Giriş olarak kare dalga verilir ve çıkıştaki yuvarlanma izlenir. "Zaman / frekans" anahtarı aynı olayı iki uzayda gösterir.

### Sahne 1.5: "Gürültü Denizinde Sinyal" (dB, dBm, SNR)
- **Öğrenme hedefi:** dB ölçeğini kullanmak, termal gürültü tabanını ve SNR'ı hesaplamak.
- **Anlatı özü:** Her alıcı, sıcaklığın yarattığı bir gürültü denizinde yüzer. Oda sıcaklığında bu deniz her hertz başına yaklaşık −174 dBm'dir. Bant genişliğini on kat artırırsak deniz 10 dB yükselir. Sinyalin bu denizin ne kadar üstünde kaldığı, yani SNR, iletişimin kalitesini belirler.
- **Canvas animasyonu:** Dikey bir "dB cetveli" (−180 … +40 dBm) çizilir. Yanında gri, dalgalanan bir gürültü katmanı vardır (yüzeyi Perlin benzeri gürültüyle oynar). Seviyesi $-174 + 10\log B + NF$'e göre yükselip alçalır. Amber bir sinyal çubuğu denizin üstünde durur ve aradaki mesafe sarı oklu bir ölçü çizgisiyle "SNR = … dB" olarak etiketlenir. Zaman panelinde aynı SNR'deki sinüs + Gauss gürültüsü örneği gösterilir. SNR düştükçe sinüs gürültüde kaybolur.
- **Mini lab:** "Link bütçesi hesap makinesi". Kaydırıcılar: verici gücü (dBm), bant genişliği (log ölçekli kaydırıcı, 1 kHz–100 MHz), NF. Çıkış: gürültü tabanı, SNR ve Shannon kapasitesi önizlemesi. Bonus anahtar: "Watt ↔ dBm" çevirici.

## 1.3 Kaynakça (Bölüm 1)

- MIT OpenCourseWare, *6.003 Signals and Systems*, Fall 2011. https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/ (erişim: 16.12.2026)
- A. V. Oppenheim, A. S. Willsky, S. H. Nawab, *Signals and Systems*, 2. baskı, Prentice Hall, 1996 (6.003'ün ders kitabı).
- J. B. Johnson, "Thermal Agitation of Electricity in Conductors," *Physical Review* 32, 97 (1928); H. Nyquist, "Thermal Agitation of Electric Charge in Conductors," *Physical Review* 32, 110 (1928). DOI: 10.1103/PhysRev.32.97 / 10.1103/PhysRev.32.110
- D. Gabor, "Theory of Communication," *J. IEE* Part III, 93(26), 429–457, 1946. DOI: 10.1049/ji-3-2.1946.0074
- C. E. Shannon, "Communication in the Presence of Noise," *Proc. IRE* 37(1), 10–21, 1949. DOI: 10.1109/JRPROC.1949.232969
- B. P. Lathi, Z. Ding, *Modern Digital and Analog Communication Systems*, 5. baskı, Oxford University Press, 2018.

## 1.4 Derinleşme paneli (Bölüm 1)

**Formül özeti**

| Büyüklük | Formül | Not |
|---|---|---|
| Sinüzoid | $A\cos(2\pi f t + \varphi)$ | $T = 1/f$ |
| Fazör | $\tilde X = A e^{j\varphi}$ | $d/dt \to j\omega$ |
| Fourier dönüşümü | $X(f) = \int x(t)e^{-j2\pi ft}dt$ | |
| Parseval | $\int\lvert x(t)\rvert^2dt = \int\lvert X(f)\rvert^2df$ | Enerji iki uzayda da aynıdır |
| Konvolüsyon | $y = x*h \leftrightarrow Y = XH$ | LTI sistemler |
| RC kesim | $f_c = 1/(2\pi RC)$ | −3 dB, −45° |
| Termal gürültü | $P_n = kTB$ | 290 K: −174 dBm/Hz |
| SNR | $10\log_{10}(P_s/P_n)$ | dB |
| Shannon | $C = B\log_2(1+\mathrm{SNR})$ | SNR doğrusal oran |

**Fourier ailesi karşılaştırması**

| Zaman uzayı | Frekans uzayı | Araç |
|---|---|---|
| Sürekli, periyodik | Ayrık (harmonikler) | Fourier serisi |
| Sürekli, periyodik değil | Sürekli | Fourier dönüşümü (CTFT) |
| Ayrık, periyodik değil | Sürekli, periyodik | DTFT |
| Ayrık, sonlu (N örnek) | Ayrık, periyodik | DFT / FFT |

Bu tablodaki "bir uzayda ayrıklık ↔ öteki uzayda periyodiklik" ikiliği Bölüm 4'teki örnekleme ve aliasing konusunun temelidir. Öğrenciye erken söylenmesi önerilir.

**Pratik mühendislik notları**

- *dB "hızlı hesap" tablosu:* 1 dB ≈ ×1,26; 3 dB ≈ ×2; 6 dB ≈ ×4; 7 dB ≈ ×5; 10 dB = ×10. Örneğin 47 dB = 40 + 7 → 10⁴ × 5 = 50 000.
- *dBm ↔ güç:* 0 dBm = 1 mW; 10 dBm = 10 mW; 20 dBm = 100 mW (tipik Wi-Fi verici); 30 dBm = 1 W; −30 dBm = 1 µW; −100 dBm = 0,1 pW (zayıf ama kullanılabilir hücresel sinyal mertebesi).
- *50 Ω'da gerilim:* 0 dBm ≈ 0,224 V_rms. Ses tekniğindeki **dBu** 0,775 V_rms'yi referans alır (600 Ω'da 1 mW'tan türemiştir). Öğrenci dBV, dBu ve dBm'yi karıştırmamalı.
- *Gürültü sayısı (NF) ve kaskad:* Friis gürültü formülü $F = F_1 + \frac{F_2 - 1}{G_1} + \frac{F_3-1}{G_1G_2}+\dots$ ilk katın (LNA, düşük gürültülü kuvvetlendirici) neden kritik olduğunu açıklar. LNA'nın kazancı yüksekse sonraki katların gürültüsü $G_1$'e bölünerek önemsizleşir.
- *Bant genişliği tanımı tuzakları:* Spektrum analizörlerindeki RBW (resolution bandwidth) ölçülen gürültü seviyesini doğrudan değiştirir. RBW'yi 10 kat artırmak gürültü tabanını 10 dB yükseltir, sinüs tonunun seviyesi ise aynı kalır.
- *Konvolüsyonun hesap maliyeti:* Doğrudan konvolüsyon $O(NM)$, FFT tabanlı konvolüsyon $O(N\log N)$ maliyetlidir. Uzun FIR filtreler pratikte FFT ile uygulanır (overlap-add / overlap-save).
- *Gerçek filtreler:* İdeal "tuğla duvar" LPF nedensel değildir (dürtü yanıtı sinc, $t<0$'da da sıfırdan farklı). Bu yüzden gerçek sistemler geçiş bandı (transition band) bırakır. Bu, Bölüm 4'te 8 kHz örneklemede 3,4 kHz ses bandı için bırakılan "guard band"in ta kendisidir.
- *AWGN'nin sınırı:* Gerçek kanallarda sönümleme (fading), darbe gürültüsü ve girişim de vardır. AWGN bir alt sınır analizidir, gerçeğin tamamı değildir.

---

# BÖLÜM 2 — Görünmeyen Kuvvet

## 2.1 Doğrulanmış bilgi paketi

### Kilit kavramlar

- **Yük ve Coulomb yasası:** $\vec F = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}\hat r$. Burada $\varepsilon_0 \approx 8{,}854\times10^{-12}$ F/m boşluğun dielektrik geçirgenliğidir (permittivity), $q$ yük [C], $r$ mesafe [m].
- **Elektrik alanı (E):** Birim yük başına kuvvettir [V/m]. **Manyetik akı yoğunluğu (B)** [T]: Hareketli yüke etkiyen Lorentz kuvveti $\vec F = q(\vec E + \vec v\times\vec B)$ ile tanımlanır. $\vec H = \vec B/\mu$ manyetik alan şiddetidir [A/m]. $\mu_0 \approx 4\pi\times10^{-7}$ H/m boşluğun manyetik geçirgenliğidir (permeability). 2019 SI tanımından beri $\mu_0$ ölçülen bir değerdir ve $4\pi\times10^{-7}$'ye ~10⁻¹⁰ göreli hassasiyetle eşittir.
- **Maxwell denklemleri** ($\rho$ yük yoğunluğu [C/m³], $\vec J$ akım yoğunluğu [A/m²], $\vec D = \varepsilon\vec E$, $\vec B = \mu\vec H$):

| Yasa | İntegral form | Diferansiyel form | Sezgisel anlamı |
|---|---|---|---|
| Gauss (elektrik) | $\oint_S \vec D\cdot d\vec A = Q_{iç}$ | $\nabla\cdot\vec D = \rho$ | Elektrik alan çizgileri yükte başlar ve yükte biter |
| Gauss (manyetik) | $\oint_S \vec B\cdot d\vec A = 0$ | $\nabla\cdot\vec B = 0$ | Manyetik tek kutup yoktur, B çizgileri kapalı döngüdür |
| Faraday | $\oint_C \vec E\cdot d\vec l = -\frac{d}{dt}\int_S\vec B\cdot d\vec A$ | $\nabla\times\vec E = -\partial\vec B/\partial t$ | Değişen manyetik akı girdap biçiminde bir E alanı doğurur (jeneratör, transformatör) |
| Ampère–Maxwell | $\oint_C \vec H\cdot d\vec l = I_{iç} + \frac{d}{dt}\int_S\vec D\cdot d\vec A$ | $\nabla\times\vec H = \vec J + \partial\vec D/\partial t$ | Akım **ve değişen elektrik alanı** (yerdeğiştirme akımı, displacement current) manyetik girdap doğurur |

- **Dalga denklemi:** Kaynaksız boşlukta Faraday ve Ampère–Maxwell yasaları birleştirilince $\nabla^2\vec E = \mu_0\varepsilon_0\,\partial^2\vec E/\partial t^2$ elde edilir. Bu bir dalga denklemidir ve hızı $c = 1/\sqrt{\mu_0\varepsilon_0} = 299\,792\,458$ m/s'dir (tam değer, SI tanımı gereği). Maxwell, bu hızın ölçülen ışık hızına eşit olmasından ışığın elektromanyetik bir dalga olduğu sonucunu çıkardı (1865).
- **Düzlem dalga (plane wave):** $\vec E \perp \vec B \perp \hat k$, $|E|/|H| = \eta_0 = \sqrt{\mu_0/\varepsilon_0} \approx 376{,}73\ \Omega \approx 120\pi\ \Omega$ (boşluğun dalga empedansı, wave impedance). Ortamda $v = c/n$, $n = \sqrt{\mu_r\varepsilon_r}$ ve $\eta = \eta_0\sqrt{\mu_r/\varepsilon_r}$ olur.
- **Poynting vektörü:** $\vec S = \vec E\times\vec H$ [W/m²], enerji akış yoğunluğudur. Zaman ortalaması (fazörlerle) $\langle\vec S\rangle = \frac12\mathrm{Re}\{\vec E\times\vec H^*\}$, düzlem dalgada $\langle S\rangle = \frac{E_0^2}{2\eta_0}$.
- **Polarizasyon (polarization):** E vektörünün ucunun izlediği yoldur. *Doğrusal*: tek eksende salınır. *Dairesel*: eşit genlikli, 90° faz farklı iki bileşen (RHCP/LHCP). *Eliptik*: genel durum. Doğrusal–dairesel uyumsuzluğu 3 dB, dik doğrusal polarizasyonlar ideal durumda tam (∞ dB) kayıp verir.
- **Anten:** Kılavuzlu dalgayı serbest uzay dalgasına dönüştüren yapıdır. Işıma için **ivmelenen yük** gerekir.
  - *Kısa (Hertz) dipol* ($l \ll \lambda$): $R_{rad} = 80\pi^2(l/\lambda)^2$ Ω, yönlülük (directivity) $D = 1{,}5$ (1,76 dBi).
  - *Yarım dalga dipol* ($l \approx \lambda/2$): $R_{rad} \approx 73\ \Omega$, $D \approx 1{,}64$ (2,15 dBi). Radyasyon diyagramı $\frac{\cos(\frac{\pi}{2}\cos\theta)}{\sin\theta}$ ile verilir: eksen yönünde sıfır, eksene dik düzlemde (E-düzlemi "8", H-düzlemi çember) maksimumdur. Pratikte uç etkisi nedeniyle ~0,47–0,48λ'da rezonansa girer.
  - *Kazanç (gain):* $G = e_{rad}\cdot D$, $e_{rad}$ ışıma verimidir. **Işıma direnci** (radiation resistance) ışınan gücü $P_{rad} = \frac12 I_0^2R_{rad}$ ile eşleyen hayali dirençtir.
  - *Etkin açıklık (effective aperture):* $A_e = \frac{G\lambda^2}{4\pi}$.
- **Friis iletim denklemi** (Friis, 1946): $P_r = P_t G_t G_r \left(\frac{\lambda}{4\pi d}\right)^2$. Uzak alanda ($d > 2D^2/\lambda$), uyumlu polarizasyonda ve uyumlu empedansta geçerlidir.
  - **Serbest uzay yol kaybı (FSPL):** $\mathrm{FSPL} = \left(\frac{4\pi d}{\lambda}\right)^2$. dB cinsinden $\mathrm{FSPL_{dB}} = 20\log_{10}d_{km} + 20\log_{10}f_{MHz} + 32{,}44$ (ITU-R P.525 ile uyumlu).
- **Kılavuzlu dalgalar ve iletim hatları (transmission lines):** Hat uzunluğu dalga boyunun ~1/10'una yaklaştığında devre teorisi yetersiz kalır ve dağıtık model gerekir. Birim uzunluk parametreleri $R, L, G, C$'dir. **Karakteristik empedans (characteristic impedance)** $Z_0 = \sqrt{\frac{R+j\omega L}{G+j\omega C}} \xrightarrow{\text{kayıpsız}} \sqrt{L/C}$. Faz hızı $v_p = 1/\sqrt{LC}$.
  - *Koaksiyel kablo:* $Z_0 = \frac{60}{\sqrt{\varepsilon_r}}\ln\frac{D}{d}$ Ω ($D$ dış iletkenin iç çapı, $d$ iç iletkenin çapı). RF'de 50 Ω (güç taşıma kapasitesi ile kayıp arasında bir uzlaşma), TV/kabloda 75 Ω (hava dielektrikte en düşük kayıp ~77 Ω'a yakındır) standarttır.
- **Yansıma katsayısı (reflection coefficient):** $\Gamma = \frac{Z_L - Z_0}{Z_L + Z_0}$. **VSWR** $= \frac{1+|\Gamma|}{1-|\Gamma|}$. **Geri dönüş kaybı (return loss)** $= -20\log_{10}|\Gamma|$ dB. Yüke giden güç oranı $1-|\Gamma|^2$'dir (uyumsuzluk kaybı, mismatch loss).
- **Smith chart** (P. H. Smith, *Electronics*, Ocak 1939): Normalize empedans $z = Z/Z_0$ düzleminin $\Gamma$ düzlemine eşlenmesidir. Sabit $r$ çemberleri ve sabit $x$ yaylarından oluşur. Hat boyunca yük tarafından kaynağa doğru ilerlemek, merkez etrafında saat yönünde dönmek demektir. $\lambda/2$ ilerleme bir tam turdur.
- **Empedans uyumlama (impedance matching):** Çeyrek dalga transformatörü $Z_1 = \sqrt{Z_0Z_L}$, L-ağı (iki reaktif eleman) ya da stub (tek/çift saplama) ile yapılır. Amaç $\Gamma \to 0$ ve en yüksek güç aktarımıdır (konjuge uyum $Z_L = Z_S^*$).
- **Dispersiyon (dispersion):** Faz hızının frekansa bağlı olmasıdır. Darbe yayılır ve semboller birbirine karışır (ISI, intersymbol interference). Kaynakları: malzeme dispersiyonu ($n(\lambda)$), dalga kılavuzu/mod dispersiyonu, kayıplı hattaki $R$ ve $G$ etkileri. Heaviside koşulu $R/L = G/C$ sağlanırsa hat bozulmasızdır (distortionless). Bu koşul 1890'lardan itibaren telefon hatlarında yükleme bobini (loading coil) uygulamasının teorik dayanağı oldu.

### Çözümlü örnekler

**Örnek 2.1: 2,4 GHz, 1 km link bütçesi.** $P_t = 20$ dBm, iki yarım dalga dipol (2,15 dBi), $d = 1$ km, $f = 2400$ MHz.

- $\mathrm{FSPL} = 20\log(1) + 20\log(2400) + 32{,}44 = 0 + 67{,}60 + 32{,}44 = 100{,}04$ dB.
- $P_r = 20 + 2{,}15 + 2{,}15 - 100{,}04 = -75{,}7$ dBm.
- Mesafe iki katına çıkarsa kayıp +6 dB artar (ters kare yasası). Frekans iki katına çıkarsa da +6 dB artar. Ama bu artış izotropik kazançla tanımlı antenlerde geçerlidir. Sabit fiziksel açıklıklı antenlerde (parabol) frekans arttıkça kazanç da arttığı için toplam tablo değişir. Bu fark yaygın bir sınav tuzağıdır.

**Örnek 2.2: Uyumsuzluk.** $Z_0 = 50\ \Omega$ hat, $Z_L = 100\ \Omega$ yük.

- $\Gamma = (100-50)/(100+50) = 1/3$; $\mathrm{VSWR} = (4/3)/(2/3) = 2{,}0$.
- Geri dönüş kaybı $= -20\log(1/3) = 9{,}54$ dB; yüke giden güç $1 - 1/9 = 0{,}889$ → uyumsuzluk kaybı $\approx 0{,}51$ dB.
- Çözüm: $Z_1 = \sqrt{50\cdot100} = 70{,}7\ \Omega$ empedanslı $\lambda/4$ hat (tek frekansta tam uyum sağlar).

**Örnek 2.3: Sabitlerin doğrulanması.** $c = 1/\sqrt{(4\pi\times10^{-7})(8{,}854\times10^{-12})} \approx 2{,}998\times10^8$ m/s. $\eta_0 = \sqrt{\mu_0/\varepsilon_0} \approx 376{,}7\ \Omega$. Bu, $\mu_0 c$ çarpımına eşittir.

### Kritik tarihçe

- 1785: Coulomb'un burulma terazisi deneyleri.
- 1820: Ørsted akımın pusulayı saptırdığını gözledi. 1831: Faraday elektromanyetik indüksiyonu keşfetti.
- 1865: J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field". Denklemlerin bugünkü dört vektör denklemlik biçimi 1880'lerde O. Heaviside (ve bağımsız olarak Hertz) tarafından verildi.
- 1887–1888: H. Hertz elektromanyetik dalgaları deneysel olarak üretip algıladı (OpenStax UP2 §16.1 bu doğrulamayı aktarır).
- 1939: Phillip H. Smith, Smith chart'ı *Electronics* dergisinde yayımladı.
- 1946: H. T. Friis, "A Note on a Simple Transmission Formula," *Proc. IRE*.

### Yaygın yanlış anlamalar

1. *"377 Ω bir dirençtir, ısı üretir."* Hayır. Boşlukta E ile H arasındaki orandır ve enerji ısıya dönüşmez, yayılır.
2. *"Yol kaybı havanın sinyali emmesinden kaynaklanır."* FSPL'de hiç emilme yoktur. Kayıp, enerjinin genişleyen küre yüzeyine yayılması ve alıcı antenin sınırlı etkin açıklığından gelir. Atmosferik emilim (ITU-R P.676) ayrıca eklenir.
3. *"Yüksek frekans duvarı daha kötü geçer, FSPL bu yüzden artar."* Bu iki ayrı mekanizmadır. FSPL'deki $f^2$ terimi $\lambda^2/4\pi$ etkin açıklık tanımından gelir.
4. *"Yer değiştirme akımı gerçek bir yük akışıdır."* Değildir. $\partial\vec D/\partial t$ terimidir. Ama onsuz dalga denklemi ve kondansatörden geçen AC akım açıklanamaz.
5. *"50 Ω kablo, her uzunlukta 50 Ω ölçülür."* Kablo yalnızca $Z_0$ ile sonlandırıldığında girişten $Z_0$ görünür. Aksi halde giriş empedansı uzunlukla periyodik olarak değişir.

## 2.2 Storyboard (5 sahne)

### Sahne 2.1: "Alan Çizgilerinin Dansı" (Coulomb, E ve B)
- **Öğrenme hedefi:** Alan kavramını, yani uzaydaki her noktaya atanmış vektörü sezmek. E ve B'nin kaynaklarını ayırt etmek.
- **Anlatı özü:** İki yük birbirine dokunmadan nasıl itişir? Faraday'in cevabı "alan"dı: Yük, çevresindeki uzayı gerer. Durgun yük elektrik alanı, hareket eden yük ise ek olarak manyetik alanı doğurur. Bu iki alan aynı madalyonun iki yüzüdür.
- **Canvas animasyonu:** Sürüklenebilir kırmızı (+) ve mavi (−) yükler. Arka planda 30×20 ızgarada küçük oklardan oluşan bir vektör alanı vardır (ok uzunluğu log ölçekli). Ayrıca RK4 ile entegre edilmiş, pozitif yükten çıkıp negatife giden kırmızı alan çizgileri çizilir. "Akım" anahtarı açılınca ekranın ortasına dik bir tel girer ve etrafında dönen mavi B çemberleri (sağ el kuralı ikonu ile) belirir. Overlay: $F = \frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}$.
- **Mini lab:** "Elektrostatik kum havuzu". En fazla 6 yük eklenebilir. Fare imlecindeki $|E|$ (V/m) değeri canlı okunur. Test yükü bırakılınca alan çizgisi boyunca hareketi izlenir.

### Sahne 2.2: "Dört Denklem, Bir Evren" (Maxwell)
- **Öğrenme hedefi:** Dört denklemin her birinin fiziksel resmini kurmak. Yerdeğiştirme akımının kritik rolünü görmek.
- **Anlatı özü:** Maxwell, dağınık dört yasayı tek bir sistemde topladı ve Ampère yasasına bir eksik parça ekledi: değişen elektrik alanı da manyetik alan üretir. Bu küçük ekleme her şeyi değiştirdi. Artık değişen E, B'yi doğurur, değişen B de E'yi doğurur. Alanlar birbirini besleyerek uzayda kendi başına ilerleyebilir.
- **Canvas animasyonu:** Ekran dört kadrana bölünür. (1) Gauss-E: Kapalı bir yüzeyden çıkan kırmızı akı okları sayılır, sayaç = içteki yük. (2) Gauss-B: Mıknatısı saran yüzeye giren ve çıkan mavi çizgiler eşittir, sayaç = 0. (3) Faraday: Halkaya yaklaşan mıknatıs, halkada dönen sarı akım okları ve yanıp sönen bir ampul. (4) Ampère–Maxwell: Şarj olan kondansatör plakaları arasında artan kırmızı E çizgileri, çevresinde mavi B halkaları; "yerdeğiştirme akımı" etiketi macenta parlar. Son 10 saniyede dört kadran ortada birleşir ve diferansiyel form overlay'i yazılır.
- **Mini lab:** "Faraday jeneratörü": Mıknatıs hızını ve bobin sarım sayısını ayarla, indüklenen EMK'yı ($\mathcal{E} = -N\,d\Phi/dt$) osiloskop penceresinde gör. Hız iki katına çıkınca tepe gerilimin de iki katına çıktığı görülür.

### Sahne 2.3: "Işığın Hızını Kalemle Bulmak" (Dalga Denklemi, c, η₀, Poynting, Polarizasyon)
- **Öğrenme hedefi:** $c = 1/\sqrt{\mu_0\varepsilon_0}$ sonucunu, E⊥B⊥k geometrisini, enerji akışını ve polarizasyonu görmek.
- **Anlatı özü:** Maxwell iki sabiti çarpıp kökünü aldığında saniyede yaklaşık üç yüz bin kilometrelik bir hız buldu. Bu, ışığın ölçülen hızıydı. Elektromanyetik dalgada E ve B birbirine ve ilerleme yönüne diktir, oranları boşluğun 377 ohm'luk empedansıdır. Enerji, Poynting vektörü yönünde akar.
- **Canvas animasyonu:** Sahte 3B (izometrik projeksiyon, elle hesaplanan 2D dönüşüm) bir z ekseni. Dikey düzlemde kırmızı E sinüsü, yatay düzlemde mavi B sinüsü aynı fazda sağa ilerler. İleri doğru sarı Poynting okları dalga tepelerinde kalınlaşır. Sağ üstte $\mu_0$ ve $\varepsilon_0$ kartları birleşir, "hesap makinesi" animasyonu $2{,}998\times10^8$ m/s sonucunu verir. Polarizasyon modunda ekran z eksenine bakan görünüme döner ve E vektörünün ucu çizgi, çember ya da elips çizer.
- **Mini lab:** "Polarizasyon tezgahı": $E_x$, $E_y$ genlikleri ve aralarındaki faz farkı kaydırıcılarla ayarlanır. Doğrusal, dairesel ve eliptik polarizasyon gözlenir. İkinci aşamada bir polarizör (Malus yasası, $I = I_0\cos^2\theta$) döndürülür ve geçen güç ölçülür.

### Sahne 2.4: "Antenden Uzaya, Uzaydan Antene" (Dipol, Diyagram, Friis)
- **Öğrenme hedefi:** Yarım dalga dipolün ışımasını, radyasyon diyagramını ve kazancı anlamak. Friis/FSPL ile link hesaplamak.
- **Anlatı özü:** Bir telde ileri geri koşan elektronlar ivmelenir ve ivmelenen yük ışır. Yarım dalga boyundaki dipolde akım ortada en büyüktür ve alan, simit biçiminde (çörek) bir diyagramla yayılır. Uzakta bu enerji dev bir küre yüzeyine dağılır. Alıcı anten bu küreden ancak küçük bir pencere kadarını yakalar.
- **Canvas animasyonu:** Ortada dikey bir dipol, üzerinde akım dağılımını gösteren sarı yarım sinüs zarfı. Dipolden dışa doğru genişleyen kırmızı E-alan halkaları (literatürdeki klasik "kopan döngüler" animasyonu, 2D parametrik eğrilerle). Sağda polar grafik: $\cos(\frac{\pi}{2}\cos\theta)/\sin\theta$, kutupsal "8" şekli, −3 dB ışın genişliği (~78°) işaretli. Alt şeritte vericiden alıcıya giden genişleyen küre kesitleri ve alıcının "pencere"si ($A_e$) amber bir kare olarak çizilir. Mesafe arttıkça pencereye düşen nokta (enerji kuantı) sayısı azalır.
- **Mini lab:** "Link bütçesi simülatörü": Kaydırıcılar f (MHz–GHz), d (m–km), $G_t$/$G_r$ (dBi). Çıktı FSPL, $P_r$ ve Bölüm 1'den gelen gürültü tabanına göre SNR. "Mesafeyi 2× yap" butonu +6 dB kuralını gösterir.

### Sahne 2.5: "Kablonun Gizli Hayatı" (İletim Hattı, Z₀, Γ, VSWR, Smith Chart, Dispersiyon)
- **Öğrenme hedefi:** Yansıma, duran dalga, Smith chart üzerinde uyumlama ve dispersiyon kavramlarını görselleştirmek.
- **Anlatı özü:** Yüksek frekansta kablo bir "tel" olmaktan çıkar ve dalga kılavuzu gibi davranır. Hattın sonundaki yük karakteristik empedansla uyuşmazsa dalganın bir kısmı geri yansır. Gelen ve yansıyan dalgalar üst üste binerek duran dalga oluşturur. Smith chart bu karmaşayı tek bir çember üzerindeki dönüşe indirger.
- **Canvas animasyonu:** Yatay bir koaksiyel hat (iç iletken sarı, dış iletken gri). Soldan sağa ilerleyen camgöbeği darbe yük ucunda kısmen yansır: $Z_L > Z_0$ ise aynı işaretle, $Z_L < Z_0$ ise ters işaretle döner, açık uçta tam ve aynı işaretli, kısa devrede tam ve ters işaretli yansıma olur. Sinüs modunda gelen (camgöbeği), yansıyan (macenta) ve toplam zarf (beyaz) çizilir. $V_{max}$/$V_{min}$ işaretlenip VSWR hesaplanır. Sağda Smith chart: Yük noktası kırmızı nokta olarak konur. "Hat uzunluğu" kaydırıcısı ilerletilince nokta sabit |Γ| çemberinde saat yönünde döner. Uyumlama modunda seri/paralel eleman eklendikçe nokta sabit r/g çemberleri boyunca kayarak merkeze ulaşır. Dispersiyon alt sahnesinde keskin bir darbe dispersif hatta ilerlerken yayılır ve frekans bileşenleri (renkli ince sinüsler) birbirinden ayrışır.
- **Mini lab:** "Uyumla ve kazan": Rastgele bir $Z_L$ verilir, öğrenci L-ağı elemanlarını seçerek VSWR < 1,2 hedefine ulaşmaya çalışır. Puan geri dönüş kaybına (dB) göre verilir.

## 2.3 Kaynakça (Bölüm 2)

- OpenStax, *University Physics Volume 2*, Bölüm 16: "Electromagnetic Waves" (§16.1 Maxwell's Equations and Electromagnetic Waves; §16.2 Plane Electromagnetic Waves; Key Equations). https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves ve https://openstax.org/books/university-physics-volume-2/pages/16-key-equations (erişim: 16.12.2026)
- MIT OpenCourseWare, *6.013 Electromagnetics and Applications* (Spring 2009). https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/ (erişim: 16.12.2026)
- J. C. Maxwell, "A Dynamical Theory of the Electromagnetic Field," *Phil. Trans. R. Soc. London* 155, 459–512 (1865). DOI: 10.1098/rstl.1865.0008
- H. T. Friis, "A Note on a Simple Transmission Formula," *Proc. IRE* 34(5), 254–256, 1946. DOI: 10.1109/JRPROC.1946.234568
- ITU-R P.525, *Calculation of free-space attenuation*. https://www.itu.int/rec/R-REC-P.525 (erişim: 16.12.2026)
- D. M. Pozar, *Microwave Engineering*, 4. baskı, Wiley, 2011 (iletim hatları, Smith chart, uyumlama).
- C. A. Balanis, *Antenna Theory: Analysis and Design*, 4. baskı, Wiley, 2016 (dipol, ışıma direnci, yönlülük).
- F. T. Ulaby, U. Ravaioli, *Fundamentals of Applied Electromagnetics*, 8. baskı, Pearson, 2019.
- NIST CODATA, fiziksel sabitler (c, μ0, ε0). https://physics.nist.gov/cuu/Constants/ (erişim: 16.12.2026)

## 2.4 Derinleşme paneli (Bölüm 2)

**Sabitler ve hızlı değerler**

| Sabit | Değer | Not |
|---|---|---|
| $c$ | 299 792 458 m/s | Tam (tanım) |
| $\mu_0$ | ≈ 1,25663706×10⁻⁶ H/m | 2019 SI sonrası ölçülen değer |
| $\varepsilon_0$ | ≈ 8,8541878×10⁻¹² F/m | $1/(\mu_0c^2)$ |
| $\eta_0$ | ≈ 376,73 Ω | $\mu_0 c$ |
| 290 K'de $kT$ | −174 dBm/Hz | Gürültü tabanı |

**Anten karşılaştırma tablosu**

| Anten | Yönlülük | $R_{rad}$ | Tipik kullanım |
|---|---|---|---|
| İzotropik (kuramsal) | 0 dBi | — | Referans |
| Kısa dipol ($l \ll \lambda$) | 1,76 dBi | $80\pi^2(l/\lambda)^2$ | AM alıcı çubukları, RFID |
| Yarım dalga dipol | 2,15 dBi | ≈ 73 Ω | FM/TV, referans anten (dBd) |
| Çeyrek dalga monopol (ideal zemin) | 5,15 dBi | ≈ 36,5 Ω | Araç ve el telsizi |
| Parabolik çanak | $\approx 10\log(e_a(\pi D/\lambda)^2)$ | — | Uydu, radyolink |

0 dBd = 2,15 dBi. Satıcı broşürlerinde "dB" yazan kazancın dBi mi dBd mi olduğu mutlaka sorulmalı.

**İletim hattı formülleri**

- Giriş empedansı (kayıpsız): $Z_{in} = Z_0\frac{Z_L + jZ_0\tan\beta l}{Z_0 + jZ_L\tan\beta l}$, $\beta = 2\pi/\lambda$.
- Özel durumlar: $l = \lambda/4$ için $Z_{in} = Z_0^2/Z_L$ (transformatör). $l = \lambda/2$ için $Z_{in} = Z_L$. Kısa devreli $\lambda/8$ hat endüktans, açık devreli $\lambda/8$ hat kapasitans gibi davranır.
- VSWR ↔ geri dönüş kaybı: VSWR 1,5 → RL ≈ 14 dB (|Γ| = 0,2, %4 güç yansır). VSWR 2 → RL ≈ 9,5 dB (%11). VSWR 3 → RL ≈ 6 dB (%25).

**Pratik mühendislik notları**

- *Uzak alan sınırı:* Fraunhofer mesafesi $2D^2/\lambda$'dır. 1 m çaplı bir çanak 12 GHz'de ($\lambda$ = 2,5 cm) 80 m'den itibaren uzak alandadır. Friis bu mesafenin altında geçerli değildir.
- *Neden 50 Ω?* Hava dielektrikli koaksiyelde en yüksek güç taşıma ~30 Ω, en düşük zayıflama ~77 Ω civarındadır. 50 Ω bu ikisi arasında tarihsel bir uzlaşmadır. Video ve kablo TV'de düşük kayıp öncelikli olduğu için 75 Ω seçilmiştir.
- *Deri etkisi (skin effect):* $\delta = \sqrt{2/(\omega\mu\sigma)}$. Bakırda 1 MHz'de ~66 µm, 1 GHz'de ~2 µm'dir. Kablo kaybının frekansla artmasının ($\propto\sqrt f$) başlıca nedenidir.
- *Smith chart okuma ipuçları:* Üst yarı endüktif, alt yarı kapasitiftir. Sağ uç açık devre, sol uç kısa devre, merkez uyumlu yüktür. Admitans çizelgesi empedans çizelgesinin 180° döndürülmüş halidir.
- *Dispersiyon ve bit hızı:* Kayıplı bakır hatlarda yüksek frekanslar hem daha çok zayıflar hem de farklı hızla ilerler. Bu nedenle telefon hatlarında yükleme bobinleri ses bandını iyileştirdi, fakat 4 kHz üstünü kestiği için DSL çağında sökülmek zorunda kalındı. Bu not Bölüm 5+ ile köprü kurar.

---

# BÖLÜM 3 — Analog Çağ

## 3.1 Doğrulanmış bilgi paketi

### Kilit kavramlar

- **Telgraf (telegraph):** Akım var/yok, yani açık/kapalı (on-off) anahtarlama ile sembol iletir. Bu ilk "dijital" haberleşmedir: Mors alfabesinin nokta ve çizgileri ikili olmayan ama ayrık bir koddur. Sık kullanılan harflere kısa kodlar verilmiştir (E = ·, T = −). Bu, entropi kodlamasının (Huffman) sezgisel bir atasıdır.
- **LC rezonans ve ayar devresi (tuner):** $f_0 = \frac{1}{2\pi\sqrt{LC}}$. Kalite faktörü $Q = f_0/B_{3dB}$ (seri RLC için $Q = \frac{1}{R}\sqrt{L/C}$). Değişken kondansatörle $f_0$ kaydırılarak istasyon seçilir.
- **Telefon:** Mikrofon ses basıncını akım değişimine (karbon mikrofonda direnç değişimi), ahize akımı yeniden sese çevirir. Telefon ses bandı **300–3400 Hz**'dir (ITU-T G.712/G.711 bağlamı). Konuşma anlaşılırlığı için yeterlidir, müzik için dardır. "s" ve "f" seslerinin telefonda karışması bu yüzdendir.
- **Çift burgu (twisted pair):** Burgu iki şey sağlar. (1) Dış manyetik alanın her bükümde ters yönde EMK indüklemesi ile indüktif kuplajı azaltır. (2) Diferansiyel (dengeli, balanced) iletimle ortak mod gürültüyü bastırır. Bunu 1881'de A. G. Bell patentledi. Ham telefon hattının tipik empedansı ~600 Ω'dur.
- **4–20 mA akım döngüsü (current loop):** Endüstriyel ölçüm iletiminde kullanılan analog standarttır. Akım, hat direncinden bağımsız olduğu için uzun kablolarda ölçüm doğruluğu korunur. 4 mA'lık "canlı sıfır" (live zero), kopuk hattı (0 mA) gerçek sıfır ölçümünden ayırt etmeyi ve sahadaki vericiyi döngüden beslemeyi mümkün kılar. Kökü 3–15 psi pnömatik standarta dayanır (1950'ler). Standart: ANSI/ISA-50.00.01-1975 (eski adıyla ISA S50.1). ⚠ İlk yayın yılı bazı forumlarda 1972 olarak geçer. Birincil kaynakla doğrulanabilen sürüm 1975'tir. Telekom değil, otomasyon konusudur. Bölümde "yan kutu" olarak verilmesi önerilir.
- **Taşıyıcı dalga (carrier) ve modülasyon:** Ses (~kHz) doğrudan anten ile ışınamaz, çünkü $\lambda/2$ dipol için kilometrelerce uzunluk gerekir. Ayrıca herkes aynı bandı kullanırsa sinyaller çakışır. Çözüm, bilgiyi yüksek frekanslı bir sinüsün genliğine, frekansına ya da fazına yüklemektir.
- **AM (genlik modülasyonu, DSB-LC / tam taşıyıcılı çift yan bant):**
  - $s(t) = A_c[1 + m\cos(2\pi f_m t)]\cos(2\pi f_c t)$. $A_c$ taşıyıcı genliği, $f_c$ taşıyıcı frekansı, $f_m$ mesaj frekansı, $m = A_m/A_c$ modülasyon indeksidir ($0 \le m \le 1$; $m > 1$ aşırı modülasyondur ve zarf bozulur).
  - Spektrumda $f_c$ ve $f_c \pm f_m$ bileşenleri bulunur. **Bant genişliği** $B = 2f_m$ (mesajın en yüksek frekansının iki katı).
  - Güç: $P_t = P_c(1 + m^2/2)$. **Verim** $\eta = \frac{m^2}{2+m^2}$ olur ve $m = 1$ iken en fazla %33,3'tür. Gücün büyük kısmı bilgi taşımayan taşıyıcıya gider. Karşılığında zarf dedektörü (diyot + RC) gibi son derece ucuz bir alıcı mümkün olur.
  - Varyantlar: DSB-SC (taşıyıcısız), SSB (tek yan bant, $B = f_m$), VSB (artık yan bant, analog TV).
- **FM (frekans modülasyonu):**
  - $s(t) = A_c\cos\left(2\pi f_c t + 2\pi k_f\int_0^t m(\tau)d\tau\right)$. Anlık frekans $f_i = f_c + k_f m(t)$ olur. Tepe frekans sapması $\Delta f = k_f\max|m(t)|$, $k_f$ frekans duyarlılığıdır [Hz/V].
  - **Modülasyon indeksi** $\beta = \Delta f/f_m$. Spektrum Bessel fonksiyonlarıyla verilir: $J_n(\beta)$ genlikli, $f_c \pm nf_m$'de sonsuz sayıda yan bant.
  - **Carson kuralı** (J. R. Carson, 1922 FM analizi; kural adını ondan alır): $B_T \approx 2(\Delta f + f_m) = 2f_m(\beta+1)$. Gücün ~%98'ini kapsar.
  - Gürültü bağışıklığı: Geniş bantlı FM, bant genişliği karşılığında SNR kazandırır. Sinüs mesaj için çıkış SNR'ı $\frac{3}{2}\beta^2$ çarpanıyla artar. Sınırlayıcı (limiter) genlik gürültüsünü siler. Bunun bedeli **eşik etkisi**dir (threshold effect, tipik ~10 dB giriş CNR'ı). Eşiğin altında performans hızla çöker. Ayrıca **yakalama etkisi** (capture effect) vardır: Güçlü istasyon zayıfı bastırır.
- **Süperheterodin alıcı (superheterodyne):** RF yükselteç → karıştırıcı (mixer, yerel osilatör LO) → sabit **ara frekans (IF, intermediate frequency)** → IF filtre/yükselteç → demodülatör. Sabit IF sayesinde keskin filtre ve yüksek kazanç tek frekansta tasarlanır. Standart IF değerleri: AM yayın için 455 kHz, FM yayın için 10,7 MHz. **İmaj frekansı (image frequency)** $f_{img} = f_{RF} + 2f_{IF}$ (LO yukarıdaysa) ön RF filtresiyle bastırılmalıdır.
- **FDM (frekans bölmeli çoklama, frequency-division multiplexing):** Her kanal farklı bir taşıyıcıya oturtulur ve kanallar arasına koruma bandı (guard band) bırakılır. Analog telefon hiyerarşisinde (ITU-T/CCITT) 4 kHz'lik kanallar kullanılır. **Temel grup (basic group)** 12 kanaldır ve 60–108 kHz bandını kaplar. **Süpergrup** 5 grup = 60 kanaldır (312–552 kHz). Ardından mastergroup/hypergroup gelir. Analog yayın da bir FDM'dir: AM orta dalga kanalları ITU Bölge 1'de 9 kHz, Amerika'da 10 kHz aralıklıdır. FM yayında kanal aralığı 200 kHz (Avrupa'da 100 kHz ızgara) olup tepe sapma ±75 kHz'dir.

### Çözümlü örnekler

**Örnek 3.1: AM gücü.** $P_c = 1000$ W, $m = 0{,}8$.
- $P_t = 1000(1 + 0{,}64/2) = 1320$ W; yan bantlar 320 W (her biri 160 W).
- $\eta = 0{,}64/2{,}64 \approx \%24{,}2$. 5 kHz'lik ses için $B = 10$ kHz.

**Örnek 3.2: FM yayın bant genişliği.** $\Delta f = 75$ kHz, $f_m = 15$ kHz → $\beta = 5$; $B_T \approx 2(75+15) = 180$ kHz. 200 kHz kanal aralığına sığar.

**Örnek 3.3: Tuner ve imaj.** AM alıcıda 1000 kHz istasyonu: $L = 240\ \mu$H için $C = \frac{1}{(2\pi f_0)^2L} \approx 105{,}5$ pF. LO = 1000 + 455 = 1455 kHz; imaj = 1455 + 455 = 1910 kHz. Ön filtre 1910 kHz'i yeterince zayıflatmazsa iki istasyon üst üste duyulur.

### Kritik tarihçe (doğrulanmış)

- **1837:** S. F. B. Morse ABD patent ofisine telgraf için ön başvuru (caveat) yaptı. ⚠ Aynı yıl (Haziran 1837) İngiltere'de Cooke ve Wheatstone iğneli telgrafı patentledi. "Telgrafı tek kişi icat etti" anlatısından kaçınılmalı.
- **24 Mayıs 1844:** Washington (ABD Kongre binası) ile Baltimore arasında "What hath God wrought" mesajı gönderildi. Hat, Kongre'nin 1843'te ayırdığı 30 000 $ ile kuruldu (Library of Congress). ⚠ Morse patentinin kesinleşme yılı kaynaklarda farklı geçer (1840 verilişi, 1854 Yüksek Mahkeme kararı). Ekranda yalnızca "1837 başvuru, 1844 ilk hat" demek güvenlidir.
- **1858:** İlk transatlantik telgraf kablosu. İlk mesajlar 16 Ağustos 1858'de geçti, kablo yaklaşık 3–4 hafta sonra yalıtım sorunlarıyla çöktü. **1866:** Great Eastern gemisiyle döşenen kablo 27 Temmuz 1866'da hizmete girdi. 1865'te kopan kablo da kurtarılıp eklendi.
- **7 Mart 1876:** A. G. Bell'e ABD 174,465 numaralı telefon patenti verildi (başvuru 14 Şubat 1876). İlk anlaşılır konuşma 10 Mart 1876'da gerçekleşti ("Mr. Watson, come here…").
- **1887–88:** Hertz'in deneyleri (Bölüm 2).
- **12 Aralık 1901:** Marconi, Poldhu'dan (Cornwall) gönderilen Mors "S" harfini Signal Hill'de (St. John's, Newfoundland) uçurtmayla kaldırılmış bir antenle aldığını bildirdi (IEEE Milestones). ⚠ IEEE de alımın bazı tarihçilerce sorgulandığını not eder.
- **1918–1920:** E. H. Armstrong süperheterodin alıcıyı geliştirdi: Aralık 1918'de Fransa'da, Şubat 1919'da ABD'de başvurdu, ABD patenti 1,342,885 olarak 8 Haziran 1920'de verildi. ⚠ Lucien Lévy ile öncelik anlaşmazlığı vardır.
- **1922:** J. R. Carson, "Notes on the Theory of Modulation" (Proc. IRE). Dar bant FM'in gürültü avantajı olmadığını gösterdi. Bant genişliği kuralı adını ondan alır.
- **26 Aralık 1933:** Armstrong dört FM patenti aldı (ETHW / IEEE History Center).
- **25 Eylül 1956:** TAT-1, ilk transatlantik telefon kablosu (İskoçya–Newfoundland) açıldı. Başlangıçta 36 telefon kanalı vardı (⚠ bazı kaynaklar 35 der). 1960'ta TASI ile ~72 konuşmaya çıkarıldı ve 1978'de emekliye ayrıldı.

### Yaygın yanlış anlamalar

1. *"AM'de bilgi taşıyıcıdadır."* Taşıyıcı sabittir ve hiç bilgi taşımaz. Bilgi yalnızca yan bantlardadır.
2. *"FM gürültüsüzdür."* FM, yeterli CNR'da üstündür. Eşiğin altında AM'den kötüdür.
3. *"Carson kuralı kesindir."* Bir tahmindir, ~%98 güç bant genişliğini verir. Kritik tasarımda Bessel tablosu kullanılır.
4. *"Telefon sesi düşük kalitedir çünkü kablo kötüdür."* Bant sınırlaması (300–3400 Hz) tasarım gereğidir. FDM kanal ekonomisi ve sonradan 8 kHz örnekleme bu bandı sabitledi.
5. *"Süperheterodin = sinyali yükseltmek."* Esas fikir frekans dönüşümüdür. Yükseltme sabit IF'te kolaylaşan bir sonuçtur.

## 3.2 Storyboard (5 sahne)

### Sahne 3.1: "Nokta, Çizgi, Kıta" (Telgraf ve Mors)
- **Öğrenme hedefi:** Ayrık sembollerle iletişimi, kod verimliliğini ve uzun hatların sorunlarını görmek.
- **Anlatı özü:** 1844'te Washington'dan Baltimore'a uzanan bir tel, ilk kez bir cümleyi ışık hızına yakın bir hızla taşıdı. Morse ve Vail'in kodu sık harflere kısa işaretler verdi. Bu, bugünkü sıkıştırma algoritmalarının atasıdır. Ama kıtaları bağlamak istediğinde mühendisler, uzun deniz kablosunun darbeleri yayıp birbirine karıştırdığını acı bir şekilde öğrendi.
- **Canvas animasyonu:** Sol üstte bir telgraf maniplesi (basılınca kontak kapanır, yeşil parıltı). Tel boyunca soldan sağa ilerleyen sarı akım darbeleri. Sağdaki alıcı kağıt şeridine nokta ve çizgiler basılır. İkinci yarıda harita animasyonu: İrlanda–Newfoundland arasında 1858 kablosu çizilir. Darbe kablo boyunca ilerlerken yayılıp yuvarlanır (RC dağıtık model; Bölüm 2 dispersiyon köprüsü). Peş peşe gelen darbeler üst üste binerek macenta renkli ISI bölgesi oluşturur. Tarih etiketleri (1837, 1844, 1858, 1866) zaman çizgisinde belirir.
- **Mini lab:** "Mors anahtarı": Klavyedeki boşluk tuşu manipledir. Öğrencinin vuruşları gerçek zamanlı çözülür. İkinci modda "kablo uzunluğu" kaydırıcısı darbe yayılmasını artırır ve öğrenci hangi hızda sembollerin karışmaya başladığını keşfeder.

### Sahne 3.2: "Sesi Akıma Çevirmek" (Telefon, Ses Bandı, Çift Burgu)
- **Öğrenme hedefi:** Analog dönüşümü, 300–3400 Hz bandını ve burgulu kablonun gürültü bastırma mekanizmasını anlamak.
- **Anlatı özü:** Bell'in telefonu sesin basınç dalgasını bire bir benzer (analog) bir akım dalgasına çevirdi. Telefon şebekesi yalnızca 300 ile 3400 hertz arasını taşıyacak şekilde tasarlandı, konuşmayı anlamak için bu yeterliydi. Uzun hatlardaki parazitle mücadelenin en zarif silahı ise basit bir hileydi: telleri birbirine burmak.
- **Canvas animasyonu:** Ses dalgası (gri yoğunluk bantlarıyla basınç bölgeleri) bir diyaframa çarpar, diyafram titreşir, altındaki karbon granülleri sıkışıp gevşer ve devredeki akım grafiği (camgöbeği) sesle aynı şekli çizer. Alt panelde konuşmanın spektrumu (amber) ve 300–3400 Hz bandı yeşil pencereyle vurgulanır. Pencere dışı soluklaşır. Burgu alt sahnesi: Paralel iki tel ve dışarıdan gelen bir manyetik alan (mavi). İndüklenen gürültü iki telde farklıdır ve alıcıda kalır (macenta). Teller burulduğunda her ilmekteki indüklenen akım okları ters yönde döner ve birbirini götürür. Sonuçta gürültü sayacı düşer.
- **Mini lab:** "Telefon filtresi": Bir müzik ya da konuşma klibi Web Audio API ile 300–3400 Hz bant geçiren filtreden geçirilir. Alt ve üst kesim kaydırıcıları ayarlanabilir. "Burgu sayısı/metre" kaydırıcısıyla ortak mod gürültüsü bastırması (dB) gözlenir. **Yan kutu:** 4–20 mA döngüsü kısa bir animasyonla anlatılır: kablo uzar ama akım değişmez, kopuk hat 0 mA alarmı verir.

### Sahne 3.3: "Taşıyıcının Sırtında" (AM, Rezonans, Tuner)
- **Öğrenme hedefi:** AM dalga biçimini, spektrumunu, modülasyon indeksini ve verimini, LC rezonansla istasyon seçimini anlamak.
- **Anlatı özü:** Sesi uzağa ışımak için yüz binlerce hertzlik bir taşıyıcının sırtına bindiririz. AM'de ses, taşıyıcının genliğini şişirip söndürür ve zarf sesin kendisi olur. Spektrumda taşıyıcının iki yanında iki kopya, yani yan bantlar belirir. Alıcıdaki bir bobin ve kondansatör, istediğimiz taşıyıcıda rezonansa girip ötekileri susturur.
- **Canvas animasyonu:** Üst şerit: mesaj (camgöbeği, yavaş), taşıyıcı (gri, hızlı), çarpım sonucu AM sinyali ve kesikli beyaz zarf. m kaydırıcısı 1'i geçince zarf sıfırı keser ve "aşırı modülasyon" macenta uyarısı çıkar. Orta şerit: $f_c$'de büyük amber taşıyıcı çubuğu, $f_c\pm f_m$'de küçük yan bant çubukları. Çubuk alanları güç olarak sağdaki pastaya akar (taşıyıcı ⅔+, yan bantlar ≤ ⅓). Alt şerit: Frekans ekseninde 5–6 istasyon. LC tuner rezonans eğrisi (çan biçimli, Q'ya göre dar ya da geniş) bir sürgüyle kaydırılır ve eğrinin altına düşen istasyon "ses verir".
- **Mini lab:** "Radyo kur": Değişken kondansatör çevrilir ($f_0$ canlı gösterilir), Q ayarlanır. Q düşükse komşu istasyon karışır, çok yüksekse yan bantlar kırpılır ve ses boğuklaşır. Bu, seçicilik ile bant genişliği arasındaki ödünleşimdir (trade-off).

### Sahne 3.4: "Frekansta Saklanan Ses" (FM, Carson, Gürültü Bağışıklığı)
- **Öğrenme hedefi:** FM sinyalini, β ve Carson bant genişliğini, gürültü karşısında AM ile farkını görmek.
- **Anlatı özü:** Armstrong, sesi genliğe değil frekansa saklamayı önerdi. Gürültü çoğunlukla genliği bozar, alıcıdaki sınırlayıcı bu bozulmayı düzleştirip atar. Bunun bedeli daha geniş banttır: Carson kuralına göre sapma ile mesaj frekansı toplamının iki katı. FM yayınının 200 kilohertzlik kanalları bu yüzden bu kadar geniştir.
- **Canvas animasyonu:** Mesaj (camgöbeği) yükseldikçe FM dalgasının sıkıştığı, alçaldıkça seyreldiği gösterilir (yoğunluk değişimi net görünsün diye taşıyıcı yavaşlatılmıştır). Altta Bessel çubuk spektrumu: β kaydırıcısıyla çubuklar doğar ya da söner. β ≈ 2,405'te taşıyıcı çubuğu sıfıra iner ("taşıyıcı kaybolur!" rozeti). Carson bandı yarı saydam yeşil kutu olarak yazılır. Sağ panelde AM ve FM'e aynı gri gürültü eklenir ve demodüle çıkışlar yan yana gösterilir. FM çıkışı daha temizdir. CNR eşiğin altına düşünce FM çıkışında "tıklama" (click) gürültüsü macenta kıvılcımlarla belirir.
- **Mini lab:** "AM vs FM düellosu": CNR kaydırıcısı ile iki çıkış dinlenir (Web Audio). β artırılır, bant genişliği ve çıkış SNR'ı tablosu güncellenir. Öğrenci eşik etkisinin noktasını bulur.

### Sahne 3.5: "Herkese Bir Şerit" (Süperheterodin ve FDM, Kıtalararası Ağ)
- **Öğrenme hedefi:** Karıştırıcı ile frekans kaydırmayı, IF'i, imaj problemini ve FDM ile çok kanallı iletimi anlamak.
- **Anlatı özü:** Her istasyon için ayrı keskin filtre yapmak imkansızdı. Armstrong'un çözümü, her istasyonu aynı ara frekansa taşımaktı. Telefon şirketleri aynı fikri tersinden kullandı: Binlerce konuşmayı farklı frekanslara kaydırıp tek bir kabloya dizdiler. 1956'da TAT-1 okyanusun altından 36 telefon konuşmasını aynı anda taşıdı.
- **Canvas animasyonu:** Blok diyagram, soldan sağa: anten → RF filtre → ⊗ karıştırıcı ← LO → IF filtre (455 kHz) → dedektör → hoparlör. Her bloğun altında mini spektrum vardır. Karıştırıcıdan sonra istasyon çubuğu IF'e "kayar" (yatay kaydırma animasyonu). İmaj istasyonu da IF'e kayıp çakışırsa macenta yanar, RF filtre etkinleştirilince söner. FDM alt sahnesi: 12 telefon kanalı (her biri 4 kHz kutu, farklı renklerde) kendi taşıyıcılarına kayarak 60–108 kHz bandında yan yana dizilir ve aralarındaki boşluklar koruma bandıdır. Sonra 5 grup süpergruba birleşir. Son karede okyanus haritasında TAT-1 hattı ve "1956 · 36 kanal" etiketi.
- **Mini lab:** "Kanal dizici": Öğrenci 4–12 sesi farklı taşıyıcılara sürükleyip bırakır. Koruma bandı daraltılırsa komşu kanal sızması (crosstalk) duyulur ya da görülür. Süperheterodin modunda LO frekansı çevrilir, IF penceresine hangi istasyonların düştüğü (asıl ve imaj) izlenir.

## 3.3 Kaynakça (Bölüm 3)

- Library of Congress, "Invention of the Telegraph," Samuel F. B. Morse Papers. https://www.loc.gov/collections/samuel-morse-papers/articles-and-essays/invention-of-the-telegraph (erişim: 16.12.2026)
- Library of Congress, "Today in History — May 24: What Hath God Wrought?" https://www.loc.gov/item/today-in-history/may-24/ (erişim: 16.12.2026)
- APS News, "This Month in Physics History: May 24, 1844" https://www.aps.org/apsnews/2002/05/this-month-in-physics-history (erişim: 16.12.2026)
- PBS American Experience, "Attempts to Lay the Transatlantic Cable." https://www.pbs.org/wgbh/americanexperience/features/cable-attempts-lay-transatlantic-cable/ (erişim: 16.12.2026)
- The Henry Ford, "Signals Under the Ocean." https://www.thehenryford.org/collections/explore/sets/detail/signals-under-the-ocean (erişim: 16.12.2026)
- A. G. Bell, US Patent 174,465 "Improvement in Telegraphy," 7 Mart 1876. https://patents.google.com/patent/US174465A (erişim: 16.12.2026)
- ETHW/IEEE, "Milestones: Reception of Transatlantic Radio Signals, 1901." https://ethw.org/Milestones:Reception_of_Transatlantic_Radio_Signals,_1901 ve "Transmission of Transatlantic Radio Signals, 1901." https://ethw.org/Milestones:Transmission_of_Transatlantic_Radio_Signals,_1901 (erişim: 16.12.2026)
- Columbia University Libraries, "The Superheterodyne" (Armstrong Papers blog). https://blogs.library.columbia.edu/armstrongpapers/2010/05/17/the-superheterodyne/ (erişim: 16.12.2026)
- IEEE REACH, E. H. Armstrong US Patent 1,342,885 birincil kaynak sayfası. https://reach.ieee.org/primary-sources/edwin-h-armstrong-of-paris-france-method-of-receiving-high-frequency-oscillations-patent-1342885-application-filed-feb-8-1919-patented-june-8-1920/ (erişim: 16.12.2026)
- ETHW, "Armstrong Receives FM Patents." https://ethw.org/Armstrong_Receives_FM_Patents (erişim: 16.12.2026)
- J. R. Carson, "Notes on the Theory of Modulation," *Proc. IRE* 10(1), 57–64, 1922. DOI: 10.1109/JRPROC.1922.219793
- ISA50 Komitesi, ANSI/ISA-50.00.01-1975 (R2012) "Compatibility of Analog Signals for Electronic Industrial Process Instruments." https://www.isa.org/standards-and-publications/isa-standards/isa-standards-committees/isa50 (erişim: 16.12.2026)
- Fluke, "What is a 4-20 mA current loop?" https://www.fluke.com/en-in/learn/blog/calibration/what-is-a-4-20-ma-current-loop (erişim: 16.12.2026)
- S. Haykin, M. Moher, *Communication Systems*, 5. baskı, Wiley, 2009 (AM/FM, süperheterodin, FM gürültü analizi).

## 3.4 Derinleşme paneli (Bölüm 3)

**Analog modülasyon karşılaştırması**

| Tür | Bant genişliği | Güç verimi | Alıcı karmaşıklığı | Tipik kullanım |
|---|---|---|---|---|
| AM (DSB-LC) | $2f_m$ | ≤ %33 | Çok düşük (zarf dedektörü) | OD/KD yayın, hava bandı |
| DSB-SC | $2f_m$ | %100 | Eşzamanlı (koherent) demodülasyon | FM stereo alt taşıyıcısı (38 kHz) |
| SSB | $f_m$ | %100 | Koherent, frekans hatasına duyarlı | Amatör telsiz, eski FDM telefon |
| VSB | $f_m$ + artık | Yüksek | Orta | Analog TV görüntüsü |
| FM (geniş bant) | $2(\Delta f + f_m)$ | %100 (sabit zarf) | Orta (limiter + diskriminatör) | VHF yayın, analog uydu |

**Önemli formüller**

- AM yan bant gücü: $P_{SB} = P_c\,m^2/2$, verim $\eta = m^2/(2+m^2)$.
- FM: $\beta = \Delta f/f_m$, Bessel: $s(t) = A_c\sum_n J_n(\beta)\cos[2\pi(f_c + nf_m)t]$, güç korunumu $\sum_n J_n^2(\beta) = 1$.
- FM çıkış SNR iyileştirmesi (sinüs mesaj, eşik üstü): $\mathrm{SNR_o} = \frac{3}{2}\beta^2\,\frac{P_c}{N_0 f_m}$ (tabana göre). Ön vurgulama/geri vurgulama (pre-/de-emphasis) ek ~10–13 dB sağlar. Zaman sabiti Avrupa'da 50 µs, ABD'de 75 µs'dir.
- LC: $f_0 = 1/(2\pi\sqrt{LC})$, $B_{3dB} = f_0/Q$.
- Süperheterodin imajı: $|f_{img} - f_{RF}| = 2f_{IF}$. Yüksek IF imaj reddini kolaylaştırır, düşük IF seçiciliği kolaylaştırır. Bu ikilem çift dönüşümlü (double-conversion) alıcıları doğurdu.

**FDM telefon hiyerarşisi (CCITT)**

| Seviye | Kanal | Bant |
|---|---|---|
| Kanal | 1 | 4 kHz (ses 300–3400 Hz + koruma) |
| Grup | 12 | 60–108 kHz |
| Süpergrup | 60 | 312–552 kHz |
| Mastergrup (CCITT) | 300 | 812–2044 kHz |

**Pratik mühendislik notları**

- *Neden 4 kHz kanal?* 3,1 kHz'lik ses bandı ile filtrelerin geçiş bölgesi için ~0,9 kHz koruma bandı. Analog çağın bu kararı, dijital çağda 8 kHz örnekleme hızını doğrudan belirledi (Bölüm 4'e köprü).
- *Telefon hattı besleme:* Klasik santral −48 V DC besleme kullanır (negatif polarite elektrolitik korozyonu azaltır). Zil sinyali ~90 V_rms 20/25 Hz'dir. 4–20 mA döngüsünde olduğu gibi besleme ve sinyal aynı çift üzerindedir.
- *Hibrit (2 tel / 4 tel):* Abone hattı tek çifttir (iki yön). Uzun mesafe yükseltme ise yönlere ayrılmış 4 telle yapılır. Hibrit transformatördeki uyumsuzluk yankıya (echo) yol açar, bu da ileride yankı iptalcilerin ve modemlerin temel sorunudur.
- *Yükleme bobinleri:* 1,83 km (6000 ft) aralıkla 88 mH (H88 yüklemesi) ses bandında düz yanıt verir, ama ~4 kHz üstünü keser. Analog döneme özgü bu çözüm DSL'in düşmanı olmuştur.
- *Tarih notu:* FM'in "gürültüsüzlüğü" Carson'ın 1922'de dar bant FM için olumsuz bulgusuyla çelişiyor gibi görünür. Fark, Armstrong'un **geniş bant** FM kullanmasıdır. Bant genişliğini SNR'a takas etme fikri, Shannon formülünün sezgisel bir öncüsüdür.

---

# BÖLÜM 4 — Dijitalleşme

## 4.1 Doğrulanmış bilgi paketi

### Kilit kavramlar

- **Örnekleme teoremi (sampling theorem, Nyquist–Shannon):** En yüksek frekansı $B$ olan bant sınırlı bir $x(t)$, $f_s > 2B$ hızıyla alınan örneklerden tam olarak geri elde edilebilir. Geri oluşturma ideal LPF (sinc interpolasyonu) ile yapılır: $x(t) = \sum_n x(nT_s)\,\mathrm{sinc}\!\left(\frac{t - nT_s}{T_s}\right)$, $T_s = 1/f_s$. $2B$ **Nyquist hızı**, $f_s/2$ **Nyquist frekansıdır**.
  - Pratikte gerçek filtreler dik olmadığı için **koruma bandı (guard band)** bırakılır. Telefon sesinde $B = 3{,}4$ kHz → teorik minimum 6,8 kHz, kullanılan **8 kHz**. Fazlalık, anti-aliasing filtresinin geçiş bölgesi için ayrılır. CD sesinde 20 kHz bant için 44,1 kHz kullanılır.
- **Aliasing (örtüşme):** Örnekleme frekans uzayında spektrumu $f_s$ aralıklarla kopyalar (Bölüm 1 tablosu: zamanda ayrıklık ↔ frekansta periyodiklik). $f > f_s/2$ olan bir bileşen $|f - kf_s|$ frekansına "katlanır". Örnek: $f_s = 8$ kHz'de 5 kHz ton 3 kHz olarak duyulur. Görsel karşılığı, filmlerde geriye dönüyor gibi görünen araba tekerleğidir (wagon-wheel effect). Önlem, örneklemeden **önce** analog anti-aliasing LPF kullanmaktır. Aliasing sonradan düzeltilemez.
- **Quantizasyon (nicemleme, quantization):** Sürekli genliğin $L = 2^n$ ayrık seviyeye yuvarlanmasıdır. Tam ölçek aralığı $2V_{max}$ olan düzgün (uniform) nicemleyicide adım $\Delta = 2V_{max}/2^n$ olur. Hata $e \in [-\Delta/2, \Delta/2]$ aralığında düzgün dağılımlı varsayılırsa gücü $\sigma_e^2 = \Delta^2/12$ olur.
- **SQNR (signal-to-quantization-noise ratio):** Tam ölçek sinüs için $\mathrm{SQNR} \approx 6{,}02\,n + 1{,}76$ dB. Türetme: $P_s = V_{max}^2/2$, $P_e = \Delta^2/12$ → $\mathrm{SQNR} = \frac{3}{2}\cdot 2^{2n}$ → $10\log_{10}(1{,}5) + 20n\log_{10}2$. Kural: **her ek bit ≈ +6 dB.** Bu formül yalnızca tam ölçek sinüs içindir. Daha küçük sinyalde SQNR dB-dB oranında düşer. Companding'in nedeni budur.
- **PCM (darbe kod modülasyonu, pulse-code modulation):** Örnekle → nicemle → ikili kodla. Bit hızı $R = n\cdot f_s$ (kanal başına). Telefon için: 8 bit × 8000 örnek/s = **64 kbit/s** (DS0, ITU-T G.711).
- **Companding (sıkıştırma + genişletme):** Konuşmanın genlik dağılımı küçük değerlerde yoğundur. Logaritmik nicemleme ile küçük sinyallerde ince, büyüklerde kaba adım kullanılır. Böylece SQNR geniş bir dinamik aralıkta yaklaşık sabit kalır (8 bit companded ≈ 12–13 bit düzgün kalitesinde).
  - **μ-law** (Kuzey Amerika, Japonya; μ = 255): $F(x) = \mathrm{sgn}(x)\frac{\ln(1+\mu|x|)}{\ln(1+\mu)}$, $|x| \le 1$.
  - **A-law** (Avrupa ve uluslararası hatlar, Türkiye dahil; A = 87,6): $F(x) = \mathrm{sgn}(x)\begin{cases}\frac{A|x|}{1+\ln A}, & |x| < 1/A\\ \frac{1+\ln(A|x|)}{1+\ln A}, & 1/A \le |x| \le 1\end{cases}$
  - Pratikte her ikisi de parçalı doğrusal (13 parçalı A, 15 parçalı μ) segmentlerle uygulanır. Ülkeler arası çağrıda μ ↔ A dönüşümünü μ-law tarafı yapar (G.711 kuralı).
- **TDM (zaman bölmeli çoklama, time-division multiplexing):** Her kanal sırayla bir **zaman dilimi (timeslot)** alır. Çerçeve (frame) süresi = örnekleme periyodu = **125 µs** (8 kHz). Çerçeve hizalaması için senkron bitleri ya da kelimeleri eklenir.
- **T1 / DS1** (Kuzey Amerika, Japonya): 24 kanal × 8 bit + 1 çerçeveleme biti = **193 bit/çerçeve** × 8000 çerçeve/s = **1,544 Mbit/s**. Sinyalleşme "robbed-bit" yöntemiyle taşınır: Her 6. çerçevedeki en düşük anlamlı bit (LSB) çalınır. Süper çerçeve SF = 12, uzatılmış süper çerçeve ESF = 24 çerçevedir. Hat kodu AMI/B8ZS'dir.
- **E1** (Avrupa, ITU-T G.704/G.732): **32 zaman dilimi × 8 bit = 256 bit/çerçeve** × 8000 = **2,048 Mbit/s**. TS0 çerçeve hizalaması, TS16 sinyalleşme (CAS) için ayrılır ve **30 ses kanalı** kalır. Elektriksel arayüz G.703, hat kodu HDB3'tür.
- **PDH (plesiochronous digital hierarchy, eşzamanlıya yakın dijital hiyerarşi):** Kademeler "neredeyse" aynı saatle çalışır. Saat farkı bit doldurma (bit stuffing/justification) ile emilir. Dezavantajı: Üst seviyeden tek bir 2 Mbit/s kolu çıkarmak için tüm demultipleks zincirini açmak gerekir ("multiplexer mountain").

| Seviye | Avrupa (E) | Kuzey Amerika (T/DS) |
|---|---|---|
| 0 | E0 = 64 kbit/s | DS0 = 64 kbit/s |
| 1 | E1 = 2,048 Mbit/s (30 kanal) | T1/DS1 = 1,544 Mbit/s (24 kanal) |
| 2 | E2 = 8,448 Mbit/s (120) | T2/DS2 = 6,312 Mbit/s (96) |
| 3 | E3 = 34,368 Mbit/s (480) | T3/DS3 = 44,736 Mbit/s (672) |
| 4 | E4 = 139,264 Mbit/s (1920) | (DS4 = 274,176 Mbit/s, sınırlı kullanım) |

- **SDH / SONET (synchronous digital hierarchy / synchronous optical network):** Tüm ağ tek bir referans saate senkrondur. İşaretçiler (pointer) sayesinde alt kollar doğrudan eklenip çıkarılabilir (ADM, add-drop multiplexer). Çerçeve yine 125 µs'dir. SONET: STS-1/OC-1 = 51,84 Mbit/s (ANSI T1.105). SDH: STM-1 = **155,52 Mbit/s** = OC-3 (ITU-T G.707). STM-4 = 622,08, STM-16 = 2 488,32, STM-64 = 9 953,28 Mbit/s. STM-1 bir E4'ü ya da 63 adet E1'i taşıyabilir.
- **Dijital telefon santrali:** Analog çağdaki elektromekanik anahtarların (Strowger adımlı, crossbar) yerini zaman-uzay-zaman (T-S-T) anahtarlama aldı. **Zaman dilimi değiştirici (TSI, time-slot interchanger)** gelen çerçevedeki dilimleri belleğe yazıp başka sırayla okuyarak "bağlantı" kurar. AT&T **4ESS** (1976) ilk yaygın dijital toll santralidir.
- **Modem (modülatör–demodülatör):** Dijital veriyi analog ses kanalına (300–3400 Hz) uyduran cihazdır. Bell 103 (1962'den itibaren, 300 bit/s FSK) → V.32 (9,6 kbit/s, QAM + kafes kodlama) → V.34 (33,6 kbit/s) → V.90 (56 kbit/s, yalnızca aşağı yönde). V.90'ın mümkün olması, santralin dijital (PCM) tarafına doğrudan bağlanıp G.711 seviyelerini hedef almasından kaynaklanır. Teorik tavan: 8000 × 7 bit = 56 kbit/s (robbed-bit ve güç sınırları nedeniyle pratikte ~53 kbit/s). Shannon sınırı açıklaması: 3,1 kHz bant ve ~35 dB SNR için $C \approx 3100\log_2(1+3162) \approx 36$ kbit/s. V.34 bu tavana yakındır.

### Çözümlü örnekler

**Örnek 4.1: T1 bit hızı ve verimi.** 24 × 8 = 192 veri biti + 1 F biti = 193 bit. 193 × 8000 = 1 544 000 bit/s. Ses yükü 24 × 64 = 1,536 Mbit/s, ek yük (overhead) 8 kbit/s (%0,52). E1 için: 32 × 64 = 2,048 Mbit/s, ses yükü 30 × 64 = 1,920 Mbit/s, ek yük %6,25.

**Örnek 4.2: SQNR ve aliasing.** 8 bit düzgün PCM'de tam ölçek sinüs için $\mathrm{SQNR} = 6{,}02\times8 + 1{,}76 = 49{,}9$ dB. Sinyal 30 dB düşük seviyede gelirse SQNR ≈ 19,9 dB olur. Bu, companding gerekçesinin sayısal halidir. 16 bit CD için yaklaşık 98 dB. Aliasing: $f_s = 8$ kHz, giriş 4,6 kHz ton → $8 - 4{,}6 = 3{,}4$ kHz'e katlanır ve tam ses bandının içine düşer. Anti-aliasing filtresi 3,4 kHz'den sonra yeterince dik değilse duyulur.

### Kritik tarihçe (doğrulanmış)

- **1921:** P. M. Rainey (Western Electric), faks/telgraf için PCM benzeri bir yöntem patentledi.
- **1924–1928:** H. Nyquist, telgraf hız sınırları ("Certain Factors Affecting Telegraph Speed," 1924; "Certain Topics in Telegraph Transmission Theory," 1928). R. V. L. Hartley, bilgi ölçüsü (1928).
- **1937–1938:** A. Reeves (ITT, Paris) ses için PCM'i tasarladı. Fransız patent başvurusu 1938, ABD başvurusu 1939. ⚠ ABD patentinin veriliş yılı kaynaklarda 1942/1943 olarak çelişkilidir.
- **1948–1949:** Shannon, "A Mathematical Theory of Communication" ve "Communication in the Presence of Noise". Örnekleme teoremini haberleşme bağlamında kesin biçimde ifade etti. (Whittaker 1915, Kotelnikov 1933 de bağımsız olarak verdiler.)
- **1962:** Bell System'de T1 taşıyıcı ticari olarak hizmete girdi (D1 kanal bankası). Kaynaklarda ilk hattın Chicago'da Illinois Bell'in Dearborn santrali ile Skokie arasında kurulduğu belirtilir. ⚠ Bir kaynak 1961'i ilk ticari hizmet yılı olarak verir. Ekranda "1962 (yaygın kabul)" denmesi önerilir.
- ⚠ **"1936" tarihi hakkında:** Görev tanımında T1 için "1936/1962" geçiyor. 1936'yı T1 ya da PCM ile ilişkilendiren güvenilir bir kaynak bulunamadı. PCM'in kavramsal doğuşu 1937 (Reeves), T1'in ticari hizmete girişi 1962'dir. 1936 ekranda **kullanılmamalı**.
- **1962:** Bell 103 modem (300 bit/s).
- **1972:** CCITT G.711 (PCM, A-law/μ-law) ilk yayımı. Yürürlükteki temel metin 11/1988'dir, 2009'da eklemeler (amendment) yapılmıştır.
- **1976:** AT&T 4ESS dijital toll santrali hizmete girdi.
- **1988:** SONET (ANSI T1.105) ve SDH (CCITT G.707–G.709) standartları yayımlandı.

### Yaygın yanlış anlamalar

1. *"Nyquist: en yüksek frekansın iki katı örnek yeter, tam ikisi de olur."* Tam $2B$'de, örnekler sıfır geçişlerine denk gelirse sinüs kaybolabilir. Koşul katıdır ($>$) ve pratikte bir pay gerekir.
2. *"Daha yüksek örnekleme her zaman daha iyi ses verir."* Bant sınırlı sinyalde, Nyquist sağlandıktan sonra bilgi artmaz. Kaliteyi bit derinliği (SQNR) ve filtre tasarımı belirler.
3. *"Dijital sinyal gürültüden etkilenmez."* Etkilenir. Fark şudur: Rejeneratif tekrarlayıcılar (repeater) gürültü eşiği geçmedikçe sinyali sıfırdan yeniden üretir ve gürültü birikmez. Analog yükselteç ise gürültüyü de yükseltir.
4. *"Quantizasyon gürültüsü rastgele beyaz gürültüdür."* Bu, karmaşık ve yeterince büyük sinyaller için iyi bir yaklaşımdır. Küçük ya da periyodik sinyallerde hata sinyalle ilişkili (harmonik bozulma) olur. Çözüm "dither"dir.
5. *"T1 ve E1 aynı şeyin farklı adlarıdır."* Kanal sayısı, çerçeve yapısı, sinyalleşme, companding yasası (μ vs A) ve hat kodları farklıdır. Uluslararası arabağlantıda dönüştürme gerekir.

## 4.2 Storyboard (5 sahne)

### Sahne 4.1: "Sürekliyi Noktalara Bölmek" (Örnekleme ve Nyquist)
- **Öğrenme hedefi:** Örneklemeyi, Nyquist koşulunu ve sinc ile yeniden oluşturmayı görmek.
- **Anlatı özü:** Bir sesi sayılara çevirmenin ilk adımı, onu düzenli aralıklarla ölçmektir. Nyquist ve Shannon şunu gösterdi: Sinyalin en yüksek frekansının iki katından hızlı ölçersek, aradaki hiçbir bilgi kaybolmaz. Telefon sesi 3,4 kilohertze kadar uzandığı için saniyede 8000 örnek alınır. Aradaki pay, gerçek filtrelerin "nefes payı"dır.
- **Canvas animasyonu:** Camgöbeği sürekli sinüs. Üzerine düzenli aralıklarla dikey yeşil "örnek çubukları" (lolipop) düşer. Yeniden oluşturma modunda her örnekten küçük, soluk bir sinc dalgası yayılır. Bunların toplamı (beyaz) orijinal eğrinin üzerine tam oturur ve "kusursuz" rozeti çıkar. Alt panelde spektrum: orijinal bant (amber) ve $f_s$ aralıklı kopyaları. $f_s$ azaldıkça kopyalar birbirine yaklaşır. Aradaki boşluk yeşil "guard band" olarak etiketlenir.
- **Mini lab:** $f_s$ ve sinyal frekansı kaydırıcıları. "Yeniden oluştur" butonu. Telefon ön ayarı (3,4 / 8 kHz) ve CD ön ayarı (20 / 44,1 kHz) bulunur.

### Sahne 4.2: "Geri Dönen Tekerlek" (Aliasing)
- **Öğrenme hedefi:** Aliasing'in nedenini (spektral katlanma) ve neden ancak örneklemeden önce önlenebileceğini anlamak.
- **Anlatı özü:** Yavaş örneklersek hızlı bir dalga kendini yavaş bir dalga gibi gösterir. Filmlerde ileri giden arabanın tekerleği bu yüzden geri dönüyor gibi görünür. Örneklenmiş noktalara bakan hiç kimse, hangi dalganın gerçek olduğunu sonradan ayırt edemez. Tek çare, örneklemeden önce fazla yüksek frekansları süzen anti-aliasing filtresidir.
- **Canvas animasyonu:** Sol: Döndürülen bir tekerlek (6 kollu, bir kolu kırmızı). Stroboskop çakışları $f_s$'de anlık "flaş" kareleri gösterir. Dönme hızı $f_s/2$'yi geçince kırmızı kol geri dönüyormuş gibi görünür. Sağ: Yüksek frekanslı camgöbeği sinüs ve aynı örneklerden geçen düşük frekanslı macenta "hayalet" sinüs birlikte çizilir. Örnek noktaları ikisinin kesişimlerinde yeşil yanar. Alt: Frekans ekseninde $f_s/2$'de dikey bir "ayna". Giriş tonu aynayı geçince yansıyıp katlanmış konuma zıplar (katlanma animasyonu).
- **Mini lab:** "Aliasing avcısı": Giriş frekansı 0–2$f_s$ arasında taranır, algılanan frekansın testere dişi grafiği canlı çizilir. Anti-aliasing filtresi anahtarı açılınca katlanan bileşenler sönükleşir. Web Audio ile duyulur bir frekans taraması (sweep) yapılır: Ses yükseldikten sonra "geri iner".

### Sahne 4.3: "Merdiven Basamakları" (Quantizasyon, SQNR, Companding)
- **Öğrenme hedefi:** Nicemleme hatasını, 6 dB/bit kuralını ve companding'in mantığını kavramak.
- **Anlatı özü:** Örnekler hâlâ sonsuz hassasiyetli sayılardır. Onları sınırlı sayıda basamağa yuvarlamak zorundayız. Her yuvarlama küçük bir hata, yani nicemleme gürültüsü bırakır. Her ek bit bu gürültüyü yaklaşık 6 desibel azaltır. Konuşmanın çoğu fısıltı düzeyinde olduğundan, telefon sistemleri küçük sesler için daha ince basamaklar kullanan logaritmik bir merdiven seçti: A-law ve μ-law.
- **Canvas animasyonu:** Camgöbeği sinüs ve yatay gri basamak çizgileri ($2^n$ seviye). Örnekler en yakın basamağa "mıknatısla çekilir" gibi kayar (yeşil nokta, kısa ease-out). Alt şeritte hata sinyali $e[n]$ macenta renkte, $\pm\Delta/2$ bandı içinde zıplar. Sağda SQNR çubuğu: n artırıldıkça her adımda 6 dB uzar ve formül $6{,}02n + 1{,}76$ overlay'de güncellenir. Companding modunda basamak çizgileri sıfır civarında sıklaşır, kenarlarda seyrekleşir (μ = 255 eğrisi). Yanında küçük ve büyük genlikli iki konuşma parçasının SQNR'ı düzgün ve log nicemleme için karşılaştırılır.
- **Mini lab:** Bit sayısı (1–16) kaydırıcısı ile bir konuşma ya da müzik klibi gerçek zamanlı yeniden nicemlenir ve dinlenir (Web Audio). "μ-law / A-law / düzgün" seçici. Giriş seviyesi kaydırıcısı ile SQNR'ın seviyeye bağımlılığı grafiği çizilir. "Dither" anahtarı eklenebilir.

### Sahne 4.4: "Herkese 125 Mikrosaniyede Bir Dilim" (PCM, TDM, T1 ve E1)
- **Öğrenme hedefi:** 64 kbit/s'nin kökenini, TDM çerçevesini, T1 ve E1 bit hızı hesaplarını yapmak.
- **Anlatı özü:** Saniyede 8000 örnek ve örnek başına 8 bit, kanal başına 64 kilobit eder. Dijital çağın temel tuğlası budur. Analogda konuşmaları frekansa dizmiştik, dijitalde zamana diziyoruz: Her 125 mikrosaniyede her kanal sırasıyla bir baytını bırakır. Amerika'da bu çerçeve 24 kanal ve bir çerçeveleme bitiyle 1,544 megabit, Avrupa'da 32 dilimle 2,048 megabit eder.
- **Canvas animasyonu:** Solda 24 (ya da 32) kanal "şeridi", her biri farklı renkte konuşan bir yüz ikonuyla. Ortada dönen bir "komütatör" kolu (döner anahtar) her kanaldan bir bayt (8 küçük yeşil kare) alıp sağdaki konveyör bandına bırakır. Konveyörde 125 µs uzunluğunda çerçeveler oluşur. T1 modunda başa tek bir sarı F biti eklenir ve sayaç "193 bit × 8000 = 1 544 000" diye işler. E1 modunda TS0 (sarı, hizalama) ve TS16 (mor, sinyalleşme) vurgulanır, 30 ses dilimi renklidir. Sağ uçta ters komütatör baytları doğru kanallara dağıtır.
- **Mini lab:** "Çerçeve kurucu": Öğrenci kanal sayısı, bit/örnek ve örnekleme hızını seçer. Bit hızı ve ek yük yüzdesi hesaplanır. "T1'i yeniden icat et" ve "E1'i yeniden icat et" görevleri, doğru parametrelerle tamamlandığında rozetle ödüllendirilir. Bonus: Robbed-bit sinyalleşme açıldığında her 6. çerçevenin LSB'si kırmızıyla işaretlenir.

### Sahne 4.5: "Hiyerarşiler, Santraller, Modemler" (PDH/SDH, Dijital Santral, Modem)
- **Öğrenme hedefi:** PDH'den SDH/SONET'e geçiş gerekçesini, TSI ile dijital anahtarlamayı ve modemin analog kanaldaki sınırını (Shannon) bağlamak.
- **Anlatı özü:** 2 megabitlik kollar daha büyük paketlere iç içe konuldu: 8, 34, 140 megabit. Ama her seviyenin saati biraz farklıydı ve tek bir kolu çıkarmak için bütün yığını açmak gerekiyordu. SDH bu karmaşayı tek bir ortak saatle çözdü. Bu arada santraller, konuşmaları kablo değiştirerek değil baytların sırasını değiştirerek bağlamaya başladı. Bilgisayarlar ise bu ses kanalından konuşur gibi veri göndermeyi öğrendi: modem.
- **Canvas animasyonu:** (1) Matruşka bebekleri gibi iç içe giren kutular: E1 → E2 → E3 → E4. Her geçişte saat farkı küçük gri "dolgu bitleri" olarak eklenir. "Bir E1 çıkar" görevinde PDH'de bütün kutular tek tek açılır (yavaş, kırmızı süre sayacı). SDH'de işaretçi (sarı ok) doğrudan hedef kola gider ve tek hamlede çıkarır (yeşil, hızlı). (2) TSI: Gelen çerçeve bayt baytdır, belleğe yazılır (ızgara) ve kontrol tablosundaki sıraya göre okunur. Okunan sıra animasyonla yer değiştirir ve "Ali → Ayşe" bağlantı çizgisi belirir. (3) Modem: Ses bandı penceresi (300–3400 Hz). İçinde Bell 103 FSK'nın iki tonu, sonra V.34'ün yoğun QAM yıldız kümesi (constellation) belirir. Bir "Shannon tavanı" çizgisi ~36 kbit/s'de durur ve V.90'ın 56k'sı "dijital taraftan" gelen yeşil bir okla açıklanır.
- **Mini lab:** "Shannon tavanı hesaplayıcısı": B (Hz) ve SNR (dB) kaydırıcılarıyla kapasite eğrisi çizilir. Tarihsel modemler (300, 2400, 9600, 14 400, 28 800, 33 600 bit/s) noktalar olarak eklenir ve tavana nasıl yaklaştıkları görülür. Bu lab bir sonraki bölümler (dijital modülasyon, DSL, fiber) için köprüdür.

## 4.3 Kaynakça (Bölüm 4)

- ITU-T Recommendation G.711, *Pulse code modulation (PCM) of voice frequencies* (11/1988 + Amd. 2009; ilk yayın 12/1972). https://www.itu.int/rec/T-REC-G.711 (erişim: 16.12.2026)
- ITU-T G.704, *Synchronous frame structures used at 1544, 6312, 2048, 8448 and 44 736 kbit/s hierarchical levels*. https://www.itu.int/rec/T-REC-G.704 (erişim: 16.12.2026)
- ITU-T G.703, *Physical/electrical characteristics of hierarchical digital interfaces*. https://www.itu.int/rec/T-REC-G.703 (erişim: 16.12.2026)
- ITU-T G.707/Y.1322, *Network node interface for the synchronous digital hierarchy (SDH)*. https://www.itu.int/rec/T-REC-G.707 (erişim: 16.12.2026)
- ETHW, "Pulse Code Modulation." https://ethw.org/Pulse_Code_Modulation (erişim: 16.12.2026)
- O'Reilly, M. Gast, *T1: A Survival Guide*, Bölüm 1 "History of the U.S. Telephone Network." https://www.oreilly.com/library/view/t1-a-survival/0596001274/ch01.html (erişim: 16.12.2026)
- Nokia Bell Labs yayın arşivi, "Wideband Data on T1 Carrier." https://www.nokia.com/bell-labs/publications-and-media/publications/wideband-data-on-t1-carrier/ (erişim: 16.12.2026)
- *Bell System Technical Journal*, 1963 sayı 2 (T1 / D1 sistemi makaleleri), World Radio History arşivi. https://www.worldradiohistory.com/Archive-Bell-System-Technical-Journal/60s/Bell-System-Technical-Journal-1963-2-Complete.pdf (erişim: 16.12.2026)
- C. E. Shannon, "A Mathematical Theory of Communication," *Bell System Technical Journal* 27, 379–423 ve 623–656, 1948. DOI: 10.1002/j.1538-7305.1948.tb01338.x
- H. Nyquist, "Certain Topics in Telegraph Transmission Theory," *Trans. AIEE* 47(2), 617–644, 1928. DOI: 10.1109/T-AIEE.1928.5055024
- MIT OpenCourseWare, *6.450 Principles of Digital Communication I* (Fall 2006). https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/ (erişim: 16.12.2026)
- J. G. Proakis, M. Salehi, *Digital Communications*, 5. baskı, McGraw-Hill, 2008.

## 4.4 Derinleşme paneli (Bölüm 4)

**Formül özeti**

| Büyüklük | Formül |
|---|---|
| Nyquist koşulu | $f_s > 2B$ |
| Alias frekansı | $f_a = \lvert f - k f_s\rvert$, $k$ = $f/f_s$'ye en yakın tamsayı |
| Nicemleme adımı | $\Delta = 2V_{max}/2^n$ |
| Nicemleme gürültüsü | $\sigma_e^2 = \Delta^2/12$ |
| SQNR (tam ölçek sinüs) | $6{,}02n + 1{,}76$ dB |
| SQNR (genel, yük çarpanı) | $6{,}02n + 4{,}77 - 20\log_{10}(V_{max}/\sigma_x)$ dB |
| PCM bit hızı | $R = n f_s$ (× kanal sayısı + ek yük) |
| T1 | $(24\cdot8 + 1)\cdot 8000 = 1{,}544$ Mbit/s |
| E1 | $32\cdot8\cdot8000 = 2{,}048$ Mbit/s |
| STM-N | $N\times155{,}52$ Mbit/s |
| Shannon | $C = B\log_2(1+\mathrm{SNR})$ |

**T1 vs E1**

| Özellik | T1 / DS1 | E1 |
|---|---|---|
| Hız | 1,544 Mbit/s | 2,048 Mbit/s |
| Çerçeve | 193 bit / 125 µs | 256 bit / 125 µs |
| Ses kanalı | 24 | 30 |
| Hizalama | 1 F biti/çerçeve (SF/ESF) | TS0 |
| Sinyalleşme | Robbed-bit (CAS) ya da ISDN PRI'da 24. kanal | TS16 (CAS/CCS) |
| Companding | μ-law (μ = 255) | A-law (A = 87,6) |
| Hat kodu | AMI, B8ZS | HDB3 |
| Bölge | Kuzey Amerika, Japonya | Avrupa, Türkiye, dünyanın çoğu |

**Pratik mühendislik notları**

- *Neden 8 bit?* 8 bit companded PCM, telefon kalitesi için ~12–13 bit düzgün PCM'e eşdeğer dinamik aralık verir ve 64 kbit/s'yi (bir bayt × 8 kHz) tutar. Bayt hizalı oluşu, sonraki tüm dijital anahtarlama donanımını basitleştirmiştir.
- *Jitter ve kayma (slip):* Senkron olmayan iki santral arasında saat farkı tamponu taşırır ve bir çerçeve atlanır ya da tekrarlanır (controlled slip). Ses için duyulmaz, veri ve faks için ise hata kaynağıdır. SDH/SONET'in "tek saat" felsefesinin pratik nedeni budur.
- *Rejeneratif tekrarlayıcı:* T1 hatlarında yaklaşık 1,8 km (6000 ft) aralıkla tekrarlayıcılar konur. Bu aralık, eski analog yükleme bobini yuvalarıyla aynıdır. T1'in mevcut kablo altyapısını yeniden kullanması ekonomik başarısının anahtarıydı.
- *Ses dışı kodekler:* G.711 = 64 kbit/s. G.726 ADPCM = 32 kbit/s. G.729 CS-ACELP = 8 kbit/s. Hepsi aynı 8 kHz örneklemeyi miras alır. Geniş bant ses (G.722, HD Voice) 16 kHz örnekleme ve 50–7000 Hz bant kullanır.
- *Aşırı örnekleme (oversampling) ve ΣΔ:* Modern ADC'ler $f_s$'yi çok yükseltip nicemleme gürültüsünü geniş banda yayar. Her 2× aşırı örnekleme sade nicemlemede +3 dB, gürültü şekillendirme ile çok daha fazla kazanç sağlar. Bu, Bölüm 4'teki 6 dB/bit kuralının modern bir uzantısıdır ve öğrenciye "bit sayısı tek yol değildir" mesajı verir.
- *Modem → DSL köprüsü:* Ses bandı modemleri 3,1 kHz'lik santral filtresine hapsoldu. DSL bu filtreyi atlayıp bakırın MHz'lere uzanan bandını kullanır (sonraki bölüm). Yükleme bobinleri (Bölüm 3) bu yüzden sökülmek zorunda kaldı.

---

## Ek: Doğrulama günlüğü (içerik ekibi için)

| İddia | Durum | Kaynak / not |
|---|---|---|
| Morse 1837 caveat, 24.05.1844 ilk hat mesajı | Doğrulandı | LOC, APS, Senate. Patent kesinleşme yılı çelişkili, kullanılmamalı |
| Bell patenti 7.3.1876, No. 174,465 | Doğrulandı | Google Patents US174465A |
| 1858 kablo (16.8.1858) / 1866 (27.7.1866) | Doğrulandı | PBS, The Henry Ford. 1858 kablosunun ömrü 3–4 hafta (çelişkili) |
| Marconi 12.12.1901 | Doğrulandı | IEEE Milestones. Alımın kendisi tartışmalı |
| Armstrong süperheterodin 1918–1920, FM 26.12.1933 | Doğrulandı | Columbia, IEEE REACH, ETHW |
| TAT-1 25.9.1956, 36 kanal | Büyük ölçüde doğrulandı | 35/36 çelişkisi var |
| T1 1962, 24 kanal, 1,544 Mbit/s | Doğrulandı | 1961 iddiası tek kaynakta |
| T1 için "1936" | **Doğrulanamadı** | Ekranda kullanılmamalı. PCM 1937 (Reeves) |
| G.711 1972 ilk yayın | Doğrulandı | ITU-T listesi (1972 sürümü superseded) |
| 4–20 mA ISA S50.1 | 1975 sürümü doğrulandı | 1972 yalnızca forum iddiası |
| $c$, $\eta_0$, −174 dBm/Hz, SQNR formülü, AM/FM formülleri | Hesapla doğrulandı | Ders kitapları (Pozar, Haykin, Proakis) |
