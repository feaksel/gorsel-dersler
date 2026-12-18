export default String.raw`
<h3>Telgraftan telefona: ilk elektriksel ağlar</h3>
<p>1837’de Cooke ve Wheatstone’un İngiliz patentli telgraf sistemi ve aynı yıl Morse’un elektromanyetik telgrafı, elektriksel haberleşmenin başlangıcı sayılır. 24 Mayıs 1844’te Morse, Washington’dan Baltimore’a <em>“What hath God wrought”</em> mesajını gönderdi. Mors kodu değişken uzunluklu bir koddur: sık harfler kısa işaretlerle, seyrek harfler uzun işaretlerle temsil edilir — kaynak kodlamanın (Bölüm 5) erken bir örneği.</p>
<p>Telefonun ticari doğuşu 1876’daki Bell patentine ve 1878’de New Haven’de açılan ilk santrale dayanır. Ses bandı <strong>300–3400 Hz</strong> olarak standartlaştı. Neden 4 kHz değil de 3,4 kHz? Çünkü 8 kHz örnekleme (Bölüm 4) için Nyquist sınırı 4 kHz’tir; 3,4 kHz üstünde bırakılan 600 Hz’lik boşluk, gerçek filtrelerin ideal olmayan geçiş bandına ve koruma bandına alan açar.</p>

<h3>Taşıyıcı dalga ve genlik modülasyonu (AM)</h3>
<p>Verimli bir anten için dalga boyu <span class="inline-math">$\lambda=c/f$</span> makul olmalıdır. 1 kHz’lik bir ses tonu için <span class="inline-math">$\lambda=300\ \text{km}$</span>’dir; 1 MHz taşıyıcıda ise 300 m. Modülasyon, mesajı bu yüksek frekanslı taşıyıcının üzerine yazar.</p>

<div class="fcard">
  <span class="flabel">DSB-LC AM (TAM TAŞIYICILI)</span>
  <div class="fmath">$$s(t) = A_c\left[1 + m\,x(t)\right]\cos(2\pi f_c t),\qquad B_{\text{AM}} = 2f_m$$</div>
  <p><span class="inline-math">$m$</span> modülasyon indeksidir; <span class="inline-math">$|x(t)|\le 1$</span> için <span class="inline-math">$m&lt;1$</span> zarfın bozulmadan kalmasını sağlar. <span class="inline-math">$m&gt;1$</span> aşırı modülasyon: zarf kesilir, yan bantlar taşar, ses bozulur. Spektrumda taşıyıcı <span class="inline-math">$f_c$</span> ve yan bantlar <span class="inline-math">$f_c\pm f_m$</span> bulunur.</p>
</div>

<div class="fcard">
  <span class="flabel">AM GÜÇ VERİMLİLİĞİ</span>
  <div class="fmath">$$\eta = \frac{P_{\text{yan bantlar}}}{P_{\text{toplam}}} = \frac{m^2}{2+m^2}\quad(\text{tek ton}),\qquad m=1\Rightarrow \eta=\tfrac13\approx\%33{,}3$$</div>
  <p>Tek tonlu tam modülasyonda bile gücün üçte ikisi bilgi taşımayan taşıyıcıya gider. Buna karşılık alıcı yalnızca bir zarf dedektörüyle (diode + RC) çalışabildiği için AM, yayıncılıkta ve havacılıkta hâlâ kullanılır. <strong>Rezonans:</strong> bir LC tank devresinin <span class="inline-math">$f_0=1/(2\pi\sqrt{LC})$</span> civarında yüksek empedans göstermesi, alıcının istasyon seçmesini sağlar.</p>
</div>

<h3>Frekans modülasyonu (FM) ve gürültü bağışıklığı</h3>
<p>FM’de bilgi taşıyıcının anlık frekansındadır: <span class="inline-math">$f_i(t)=f_c+k_f m(t)$</span>. Taşıyıcı genliği sabit kaldığı için alıcı bir <strong>limiter</strong> ile genlik gürültüsünü kırpabilir; bu, yüksek SNR’da gürültü bağışıklığı kazancı sağlar. Ödenecek bedel bant genişliğidir.</p>

<div class="fcard">
  <span class="flabel">FM & CARSON KURALI</span>
  <div class="fmath">$$\beta = \frac{\Delta f}{f_m},\qquad B_{\text{FM}} \approx 2(\Delta f + f_m) = 2(\beta+1)f_m$$</div>
  <p>Ticari FM yayında tepe sapma <span class="inline-math">$\Delta f=75\ \text{kHz}$</span>, ses 15 kHz’e kadar çıkarsa <span class="inline-math">$B\approx 2(75+15)=180\ \text{kHz}$</span>; bu yüzden kanal aralığı 200 kHz’tir. <span class="inline-math">$\beta\ll 1$</span> dar bant FM, <span class="inline-math">$\beta\gg 1$</span> geniş bant FM’dir. FM’in gürültü avantajı, taşıyıcı-gürültü oranı belirli bir eşiğin altına düşünce aniden kaybolur (“FM eşik etkisi”).</p>
</div>

<h3>Süperheterodin alıcı: tek frekansta ustalaşmak</h3>
<p>Antene aynı anda binlerce sinyal gelir. Hepsini doğrudan yüksek frekansta filtreleyip kuvvetlendirmek pahalı ve zordur. Süperheterodin mimaride anten sinyali <span class="inline-math">$f_{RF}$</span>, ayarlanabilir yerel osilatör <span class="inline-math">$f_{LO}$</span> ile bir <strong>karıştırıcıda</strong> çarpılır; fark frekansı <span class="inline-math">$f_{IF}=|f_{RF}-f_{LO}|$</span> sabit bir <strong>ara frekansa</strong> iner (AM’de tipik 455 kHz, FM’de 10,7 MHz). Artık keskin kanal filtresi, yüksek kazanç ve demodülatör hep aynı IF’de çalışır. <em>Görüntü frekansı</em> <span class="inline-math">$f_{RF}\pm 2f_{IF}$</span> ve harmonik karışmalar bu mimarinin başlıca düşmanlarıdır.</p>

<h3>FDM: frekansı dilimlemek</h3>
<p>FDM’de her kanal farklı bir taşıyıcıya bindirilir, yan bantlar koruma boşluklarıyla ayrılır ve hepsi tek bir geniş bantlı hatta (koaksiyel, radyo röle) toplanır. Analog telefon hiyerarşisinde 12 ses kanalı (12 × 4 kHz = 48 kHz) bir <strong>grup</strong>, beş grup (60 kanal) bir <strong>süpergrup</strong> oluşturur. Alıcıda bant geçiren filtreler ve karıştırıcılar kanalları tekrar ayırır. FDM’in dijital kardeşi TDM ise aynı hattı frekans yerine <em>zaman dilimlerine</em> böler; Bölüm 4’te T1’in 24 konuşmayı nasıl 125 mikrosaniyelik çerçevelere sığdırdığını göreceğiz.</p>

<div class="callout warn">
  <strong>Sık karıştırılanlar.</strong> “AM’de bant genişliği taşıyıcı frekansı kadardır” yanlıştır; bant genişliği mesajın en yüksek frekansının iki katıdır (<span class="inline-math">$2f_m$</span>), taşıyıcı yalnızca spektrumun nereye kaydırıldığını belirler. “FM’de genlik değişmediği için hiç gürültü yoktur” da yanlıştır: gürültünün genlik kısmı kırpılır, ama faz/frekans gürültüsü kalır. “AM verimsizdir, o yüzden artık kullanılmaz” da eksiktir: düşük maliyetli alıcı ve zarf dedektörü gerektiren uygulamalarda (ör. havacılık VHF telsiz, orta dalga yayın) hâlâ yaygındır.
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Bir AM vericisini spektrum analizöründe izlerken modülasyon indeksini zaman alanında zarfın tepe ve çukurundan <span class="inline-math">$m=(V_{max}-V_{min})/(V_{max}+V_{min})$</span> ile ölçün; <span class="inline-math">$%100$</span>’ü geçen tepe anlık aşırı modülasyonu yakalamak için osiloskopta uzun süreli zarf takibi gerekir. FM’de ise <span class="inline-math">$\Delta f$</span>’yi Bessel yan bantlarından veya modülasyon analizörünün demodüle edilmiş frekans sapması ölçümünden doğrulayın.
</div>
`;
