export default String.raw`
<h3>I/Q düzlemi: bütün modülasyonların ortak haritası</h3>
<p>Bant geçiren her sinyal, aynı frekansta iki dik taşıyıcının doğrusal bileşimi olarak yazılabilir. Böylece taşıyıcının genliği, fazı ve frekansı tek bir karmaşık zarfın içine hapsedilir:</p>

<div class="fcard">
  <span class="flabel">I/Q GÖSTERİMİ</span>
  <div class="fmath">$$s(t) = I(t)\cos(2\pi f_c t) - Q(t)\sin(2\pi f_c t) = \mathrm{Re}\left\{\left[I(t)+jQ(t)\right]e^{j2\pi f_c t}\right\}$$</div>
  <p>Karmaşık zarf <span class="inline-math">$I+jQ$</span>’nun uzunluğu genlik <span class="inline-math">$\sqrt{I^2+Q^2}$</span>, açısı faz <span class="inline-math">$\arctan(Q/I)$</span>’dır. ASK genliği, PSK açıyı, QAM ise hem uzunluğu hem açıyı kullanır. Frekans kaydırmalı FSK’da ise I/Q vektörü zamanla döner; bu yüzden FSK’nın sabit zarflı kardeşi MSK/CPFSK ayrı bir aile olarak ele alınır.</p>
</div>

<p><strong>Sembol başına bit:</strong> <span class="inline-math">$M=2^b$</span> noktalı bir düzen <span class="inline-math">$b=\log_2 M$</span> bit/sembol taşır: BPSK 1, QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8, 1024-QAM 10, 4096-QAM 12. Sembol hızı <span class="inline-math">$R_s$</span> (Bd) ile bit hızı <span class="inline-math">$R_b=b\,R_s$</span>’dir. <strong>Baud ile bit/s aynı şey değildir:</strong> 20 MBd’lik 256-QAM, hat kodlama ve pilot hariç 160 Mbit/s taşır.</p>

<h3>QAM, gürültü ve EVM</h3>
<p>Kare M-QAM’de I ve Q eksenlerinde <span class="inline-math">$\sqrt{M}$</span>’ar seviye vardır. Gray eşlemesi, komşu noktalar arasında tek bit fark bırakır; böylece en olası hatalar tek bit hatası olur. Ortalama sembol enerjisi <span class="inline-math">$E_s$</span>, bit başına enerji <span class="inline-math">$E_b=E_s/b$</span>’dir. AWGN’de yaklaşık sembol hata olasılığı:</p>

<div class="fcard">
  <span class="flabel">M-QAM HATA OLASILIĞI (YAKLAŞIK, AWGN)</span>
  <div class="fmath">$$P_s \approx 4\left(1-\frac{1}{\sqrt{M}}\right)Q\!\left(\sqrt{\frac{3b}{M-1}\frac{E_b}{N_0}}\right),\qquad Q(x)=\frac{1}{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du$$</div>
  <p>Karesel QAM’de <span class="inline-math">$b$</span> çift tam sayıdır. Aynı <span class="inline-math">$E_b/N_0$</span>’da <span class="inline-math">$M$</span> büyüdükçe <span class="inline-math">$(M-1)$</span> paydası hata olasılığını artırır; hedef BER’i korumak için daha yüksek SNR gerekir. <strong>EVM</strong>, alınan sembolün ideal noktadan sapmasının ortalama karekökünün referans büyüklüğe oranıdır: <span class="inline-math">$\mathrm{EVM_{RMS}}(\%)=100\cdot\sqrt{\frac{1}{N}\sum|e_k|^2}/S_{ref}$</span>. Yüksek kademeli QAM’de EVM birkaç yüzdeyi geçince karar sınırları aşılır.</p>
</div>

<h3>Darbe şekillendirme, göz diyagramı ve eşitleme</h3>
<p>Her sembol bir darbe şeklindedir. Sembol süresi <span class="inline-math">$T_s$</span> olan ideal Nyquist darbeleri, <span class="inline-math">$t=kT_s$</span> örnekleme anlarında diğer tüm darbelerin sıfır olmasını sağlar; böylece <strong>semboller arası karışma (ISI)</strong> oluşmaz. Uygulamada verici <strong>kök-yükseltilmiş kosinüs (RRC)</strong> filtresi, alıcı ise eşleşen RRC filtresi kullanır; toplam yanıt yükseltilmiş kosinüs olur. Sıfır-dışı roll-off (fazlalık bant) faktörü <span class="inline-math">$\alpha\in[0,1]$</span> ile bant genişliği ve zaman yayılımı arasında denge kurulur: geçiş bantlı RF bant genişliği yaklaşık <span class="inline-math">$B_{RF}\approx R_s(1+\alpha)$</span>’dır. <span class="inline-math">$\alpha$</span> küçüldükçe bant verimliliği artar, ancak darbe kuyrukları uzar ve zamanlama hatasına duyarlılık büyür.</p>
<p>Osiloskopta sembol periyotları üst üste bindirildiğinde <strong>göz diyagramı</strong> oluşur. Gözün dikey açıklığı gürültü payını, yatay açıklığı zamanlama payını gösterir. Çok yollu bir kanalda gecikmiş kopyalar gözü kapatır; alıcı bir <strong>eşitleyici</strong> (FFE/DFE, MMSE, Viterbi; OFDM’de alt taşıyıcı başına tek katsayı) ile kanalın tersini uygular. BER-SNR eğrileri <span class="inline-math">$Q(\sqrt{2E_b/N_0})$</span> gibi “şelale” biçiminde düşer; QPSK’da <span class="inline-math">$10^{-5}$</span> BER için kabaca <span class="inline-math">$E_b/N_0\approx9{,}6\ \text{dB}$</span> gerekirken 256-QAM’de bu değer kodlamasız olarak belirgin biçimde daha yüksektir — yüksek spektral verim, güç pahasına satın alınır.</p>

<h3>OFDM: geniş bandı küçük düz kanallara bölmek</h3>
<p>Kablosuz kanalın darbe yanıtı gecikme yayılımı <span class="inline-math">$\tau_{rms}$</span> nedeniyle frekansta seçici sönümlenme yaratır. OFDM’de bant, aralıkları <span class="inline-math">$\Delta f=1/T_u$</span> olan <span class="inline-math">$N$</span> alt taşıyıcıya bölünür; her alt taşıyıcı bir sembol süresi <span class="inline-math">$T_u$</span> boyunca tam sayıda çevrim yapar ve diğerlerinin tam sıfır noktalarında örneklenir (diklik). Alt taşıyıcı aralığı kanalın tutarlılık bant genişliğinden küçükse, her alt taşıyıcı düz bir kanal görür ve tek katsayılı bir eşitleyici yeterli olur.</p>

<div class="fcard">
  <span class="flabel">OFDM & DÖNGÜSEL ÖNEK</span>
  <div class="fmath">$$x[n]=\frac{1}{N}\sum_{k=0}^{N-1}X[k]\,e^{j2\pi kn/N}\ \ (\text{IFFT}),\qquad T_{sym}=T_u+T_{cp},\qquad \Delta f=\frac{1}{T_u}$$</div>
  <p>Verici, paralel QAM sembollerini IFFT ile tek bir zaman işaretine çevirir; alıcı FFT ile tekrar alt taşıyıcılara ayırır. Sembolün son <span class="inline-math">$T_{cp}$</span>’lik kısmı başa kopyalanır (<strong>döngüsel önek</strong>): kanal gecikmesi <span class="inline-math">$T_{cp}$</span>’den kısaysa ISI engellenir ve doğrusal konvolüsyon dairesel konvolüsyona dönüşür. Bedel: <span class="inline-math">$T_{cp}/(T_u+T_{cp})$</span> oranında kapasite ve enerji kaybı. Ayrıca çok sayıda alt taşıyıcının aynı fazda toplandığı anlarda <strong>PAPR</strong> yükselir; güç kuvvetlendiricinin doğrusallık payı bu tepe için ayrılır.</p>
</div>

<p><strong>Kaynak ızgarası ve su doldurma:</strong> LTE/5G/Wi-Fi’da zaman ve frekans, kaynak bloklarına bölünür. Kanal iyi olan alt taşıyıcılara daha çok bit (ör. 1024-QAM), zayıf olanlara az bit (QPSK) veya sıfır yüklenir; bu uyarlamalı yükleme, “su doldurma” sezgisinin pratik karşılığıdır. LTE’de 15 kHz aralıkla 20 MHz kanalda 100 kaynak blok (1200 alt taşıyıcı) bulunur; 5G NR’de <span class="inline-math">$\Delta f=2^\mu\cdot15\ \text{kHz}$</span> esnek nümerolojisi ile veri için 15, 30, 60, 120 kHz (240 kHz yalnızca senkronizasyon sinyal bloğu için) kullanılır. Alt taşıyıcı aralığı büyüdükçe sembol süresi kısalır (düşük gecikme); aynı zamanda Doppler kaymasına tolerans artar (<span class="inline-math">$f_D/\Delta f$</span> küçülür), bedeli ise daha kısa sembol süresi nedeniyle döngüsel önek yükünün artmasıdır.</p>

<h3>Yayılı spektrum, CDMA ve MIMO</h3>
<p><strong>DSSS:</strong> Veri sembolü <span class="inline-math">$R_c$</span> çip/s hızındaki bir çip dizisiyle çarpılır; işleme kazancı <span class="inline-math">$G_p=R_c/R_b$</span>’dir. Alıcı aynı kodla korele edince dar bantlı girişim bastırılır ve sinyal <span class="inline-math">$G_p$</span> kadar yükselir; GPS ve IS-95/CDMA2000, eski 802.11b bunun örnekleridir. <strong>FHSS:</strong> Taşıyıcı, sözde rastgele bir desenle kanallar arasında atlar; Bluetooth klasik ve askeri telsizler kullanır. <strong>CDMA:</strong> Kullanıcılar ortogonal (Walsh) veya yarı-ortogonal (altın kod) dizilerle ayrılır; aynı hücredeki güçler alıcıya yakınlık nedeniyle çok farklıysa “yakın-uzak problemi” doğar, bu yüzden hızlı güç kontrolü zorunludur.</p>

<div class="fcard">
  <span class="flabel">MIMO: ÇEŞİTLEME, ÇOĞULLAMA, HÜZMELEME</span>
  <div class="fmath">$$C_{\text{SISO}}=B\log_2(1+\mathrm{SNR}),\qquad C_{\text{MIMO}}\approx \min(N_t,N_r)\,B\log_2(1+\mathrm{SNR})\quad(\text{yüksek SNR, i.i.d. kanal})$$</div>
  <p><span class="inline-math">$N_t$</span> verici, <span class="inline-math">$N_r$</span> alıcı antenle uzaysal çoğullama kazancı <span class="inline-math">$\min(N_t,N_r)$</span>, tam çeşitleme kazancı ise (uygun uzay-zaman koduyla) <span class="inline-math">$N_tN_r$</span>’dir. Örnek: SNR 20 dB’de 1×1 SISO ideal olarak <span class="inline-math">$6{,}66\ \text{bit/s/Hz}$</span> taşırken 4×4 MIMO aynı bant ve güçle yaklaşık <span class="inline-math">$4\times6{,}66=26{,}6\ \text{bit/s/Hz}$</span> taşıyabilir — ama antenler arası korelasyon, girişim ve kanal kestirme hataları bu kazancı azaltır. Hüzmeleme, <span class="inline-math">$N$</span> elemanlı dizide hedef yönde <span class="inline-math">$N$</span>’e varan dizi kazancı ve dar hüzme sağlar; hareketli kullanıcıyı izlemek için kanal durumu (CSI) sürekli güncellenmelidir.</p>
</div>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “Daha yüksek QAM her zaman daha iyidir”: hayır, aynı SNR’de daha yüksek kademe daha yüksek BER demektir; sistem kanal kalitesine göre kademeyi düşürür (AMC). “OFDM’de alt taşıyıcılar birbirinden bağımsız, ayrı alıcılarla alınır”: diklik sayesinde FFT hepsini aynı anda ayırır. “MIMO anten sayısını artırmak kapasiteyi sınırsız artırır”: min(Nt,Nr) kadar çoğullama kazancı vardır; fiziksel boyut, korelasyon, pilot gürültüsü ve RF zinciri maliyeti sınırlar. “BPSK ile QPSK aynı BER’i verir”: aynı <span class="inline-math">$E_b/N_0$</span>’da QPSK (2 bit/sembol) BPSK ile aynı bit enerjisi verimini korur, ama aynı <em>sembol</em> enerjisi/SNR’de QPSK’nın hata olasılığı daha yüksektir.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir Wi-Fi/5G bağlantısında hız düşüyorsa ilk bakılacak şey “kaç çubuk” değil, hangi MCS (modülasyon-kodlama şeması) ve kaç uzaysal akış kullanıldığıdır. SNR 3–6 dB azaldığında sistem 1024-QAM’den 256-QAM’e, sonra 64-QAM’e düşer; kullanıcı hızın yarıya indiğini görür ama bağlantı kopmaz. Bu, uyarlamalı modülasyonun tasarım amacıdır: hızı değil, önce bağlantıyı korumak.
</div>
`;
