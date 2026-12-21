export default String.raw`
<h3>Kodlama ve modülasyon ayrı mı, birlikte mi?</h3>
<p>Uzun yıllar boyunca kodlayıcı ikili bitler üretir, modülatör de bu bitleri sembollere eşlerdi. Ungerboeck 1982’de <strong>TCM</strong> (Trellis Coded Modulation) ile kodlayıcı ve eşlemeyi tek kafeste birleştirip bant genişletmeden kodlama kazancı elde etti. 1998’de Caire, Taricco ve Biglieri ise daha esnek bir mimariyi, <strong>BICM</strong>’i (Bit-Interleaved Coded Modulation) önerdi: ikili kod → bit serpiştirici → Gray eşlemeli QAM → kanal → yumuşak demapper → serpiştirici çözme → kod çözücü. Bugünkü kablosuz sistemlerin (Wi-Fi, 4G, 5G) neredeyse tamamı BICM ailesindendir.</p>
<div class="fcard">
  <span class="flabel">LLR — DEMAPPER İLE ÇÖZÜCÜ ARASINDAKİ DİL</span>
  <div class="fmath">$$L(b) = \ln\frac{P(b=0\mid y)}{P(b=1\mid y)} = \ln\frac{\sum_{s\in\mathcal{S}_0} e^{-|y-s|^2/\sigma^2}}{\sum_{s\in\mathcal{S}_1} e^{-|y-s|^2/\sigma^2}} \approx \frac{1}{\sigma^2}\left(\min_{s\in\mathcal{S}_1}|y-s|^2 - \min_{s\in\mathcal{S}_0}|y-s|^2\right)$$</div>
  <p>Sağdaki yaklaşım <strong>max-log LLR</strong>’dir: yalnız en yakın 0 ve 1 adayına bakılır. <span class="inline-math">$L&gt;0$</span> bit 0’ı, <span class="inline-math">$L&lt;0$</span> bit 1’i destekler; <span class="inline-math">$|L|$</span> güveni ölçer. Kod çözücü (Viterbi, turbo, LDPC, Polar) bu yumuşak değerlerle çalışır; sert karar (0/1) kullanmak ~2 dB kaybettirir.</p>
</div>
<p><strong>Gray eşlemesi</strong> komşu takımyıldız noktalarını tek bit farkla etiketler. Böylece bir sembol hatası (komşuya kayma) çoğunlukla tek bit hatasına dönüşür ve ikili kodun düzeltmesi kolaylaşır. BICM’de bit serpiştirici, sönümlenmede zayıf düşen sembollerin bitlerini farklı kod bitlerine dağıtır; QAM’ın yüksek mertebesinde her bitin güvenilirliği farklıdır, serpiştirme bu farkı kod boyunca dengeler.</p>

<h3>Çözümlü Örnek 1 — Spektral verim ve MCS</h3>
<div class="worked">
  <h4>20 MHz’de QPSK 1/2 ile 256-QAM 5/6</h4>
  <ol>
    <li>QPSK: <span class="inline-math">$\log_2 M=2$</span>, <span class="inline-math">$R=1/2$</span> → <span class="inline-math">$\eta=2\cdot0{,}5=1{,}0$</span> bit/s/Hz; 20 MHz’de 20 Mbit/s.</li>
    <li>256-QAM: <span class="inline-math">$\log_2 M=8$</span>, <span class="inline-math">$R=5/6\approx0{,}833$</span> → <span class="inline-math">$\eta=8\cdot5/6\approx6{,}67$</span> bit/s/Hz; 20 MHz’de 133,3 Mbit/s.</li>
    <li>Oran: <span class="inline-math">$6{,}67/1{,}0=6{,}67$</span> katı ham hız. Aynı bant genişliğinde 6,7 kat veri, ama çok daha yüksek SNR (Bölüm 11) ve güçlü bir kod ister.</li>
    <li><strong>Gerçek hız:</strong> pilot, kontrol kanalı, koruma bandı ve senkronizasyon çıkarılınca ulaşılabilir hız tipik olarak teorik tepe değerin %70–80’ine iner.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — QPSK’da yumuşak LLR</h3>
<div class="worked">
  <h4><span class="inline-math">$\sigma^2=0{,}5$</span>, alınan <span class="inline-math">$y=0{,}45-0{,}35j$</span></h4>
  <ol>
    <li>QPSK’da I ekseni ilk biti, Q ekseni ikinci biti taşır: 0 → <span class="inline-math">$+1$</span>, 1 → <span class="inline-math">$-1$</span> (ortalama sembol enerjisi 2; güç normalizasyonu ihmal edilerek).</li>
    <li>I biti için: <span class="inline-math">$L_1=\frac{2y_I}{\sigma^2}=\frac{2(0{,}45)}{0{,}5}=+1{,}8$</span> → güçlü biçimde 0.</li>
    <li>Q biti için: <span class="inline-math">$L_2=\frac{2y_Q}{\sigma^2}=\frac{2(-0{,}35)}{0{,}5}=-1{,}4$</span> → 1.</li>
    <li>Sert karar yalnız “01” derdi; yumuşak çıktı ise <span class="inline-math">$+1{,}8$</span> ve <span class="inline-math">$-1{,}4$</span> ile ikinci bitin biraz daha az güvenilir olduğunu kod çözücüye bildirir.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — 16-QAM’da max-log LLR ve SNR bedeli</h3>
<div class="worked">
  <h4>I ekseninde dört seviye: <span class="inline-math">$\pm 1/\sqrt{10},\ \pm 3/\sqrt{10}$</span></h4>
  <ol>
    <li>Seviyeler: <span class="inline-math">$\pm0{,}316$</span> (iç), <span class="inline-math">$\pm0{,}949$</span> (dış). 16-QAM’da ortalama sembol enerjisi <span class="inline-math">$2(1+9)/10=2$</span> olacak biçimde ölçeklenmiştir.</li>
    <li>İşaret biti (MSB) için, <span class="inline-math">$y_I=0{,}25$</span>, <span class="inline-math">$\sigma^2=0{,}5$</span>: <span class="inline-math">$b=0$</span> adayları içinde en yakın <span class="inline-math">$+0{,}316$</span>, uzaklık karesi <span class="inline-math">$(0{,}25-0{,}316)^2=0{,}0044$</span>; <span class="inline-math">$b=1$</span> adayları içinde en yakın <span class="inline-math">$-0{,}316$</span>, uzaklık karesi <span class="inline-math">$(0{,}25+0{,}316)^2=0{,}3204$</span>.</li>
    <li><span class="inline-math">$L\approx(0{,}3204-0{,}0044)/0{,}5=+0{,}632$</span> → bit 0, ama güven zayıf (sert karara göre bir şey kaybedilmedi; LLR büyüklüğü düşük).</li>
    <li><strong>SNR bedeli:</strong> Aynı hata performansı için M-QAM’da SNR kabaca <span class="inline-math">$(M-1)$</span> ile ölçeklenir. 16-QAM’dan 64-QAM’a geçiş: <span class="inline-math">$10\log_{10}(63/15)\approx6{,}2\ \mathrm{dB}$</span>; 64-QAM’dan 256-QAM’a: <span class="inline-math">$10\log_{10}(255/63)\approx6{,}1\ \mathrm{dB}$</span>. İşte yüksek mertebe QAM’ın “bedeli” budur ve ancak güçlü FEC + HARQ ile ödenebilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> LLR’yi sadece “yumuşak bit = <span class="inline-math">$y_I$</span>” sanıp gürültü varyansına (<span class="inline-math">$1/\sigma^2$</span>) bölmeyi unutmak: kod çözücülerin ölçek varsayımı bozulur, LDPC’de min-sum ölçeklemesi ve turbo’da extrinsic ağırlıkları yanlış olur. İkincisi, Gray eşlemeyi kullanmadan yüksek mertebe QAM’da “her sembol hatası tek bit hatasıdır” varsaymak; gri olmayan eşlemede tek sembol hatası 2–4 bit birden bozar. Üçüncüsü, TCM ile BICM’i karıştırmaktır: TCM bant genişletmeden kazanç için küme bölümleme ve kafes kullanır, BICM ise bit serpiştirme + Gray + yinelemeli SISO çözümlemeyle çalışır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 5G NR’de MCS indeksi (TS 38.214 §5.1.3) modülasyon mertebesi ile kod oranını birleştirir; QPSK’dan 256-QAM’a (Rel-16/17 ile 1024-QAM’a) uzanır. CQI raporuna göre baz istasyonu MCS seçer; hedef ilk iletimde ≈%10 BLER’dir. Wi-Fi 7 (IEEE 802.11be) 4096-QAM (12 bit/sembol) ve LDPC kullanır. BICM’in bir uzantısı olan <strong>BICM-ID</strong>’de çözücüden gelen yumuşak bilgi demappere geri beslenir; bu, Gray olmayan eşlemelerde bant genişletmeden ek kazanç sağlar ama gecikmeyi ve karmaşıklığı artırır.
</div>

<p><strong>Kaynaklar:</strong> G. Ungerboeck, <em>Channel Coding with Multilevel/Phase Signals</em>, IEEE Trans. IT 28 (1982) 55–67; G. Caire, G. Taricco, E. Biglieri, <em>Bit-Interleaved Coded Modulation</em>, IEEE Trans. IT 44(3) (1998) 927–946; E. Zehavi, IEEE Trans. Commun. 40 (1992) 873–884; 3GPP TS 38.214 §5.1.3; IEEE 802.11-2020 / 802.11be.</p>
`;