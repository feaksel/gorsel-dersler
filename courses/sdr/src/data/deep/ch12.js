export default String.raw`
<h3>Hesaplama: SDR’nin gerçek sınırı</h3>
<p>Analog ön uç sinyali temiz biçimde sayısallaştırdıktan sonra işlemciye saniyede milyonlarca örnek gelir. Her örnek için yapılabilecek işlem sayısı sınırlıdır. Bir işlemin maliyetini FLOP (kayan noktalı işlem) cinsinden yazarsak toplam yük:</p>
<div class="callout">
  $\text{Yük} = f_s \times (\text{örnek başına işlem}) \quad [\text{FLOP/s}]$
</div>
<p>FFT için kelebek sayısı $(N/2)\log_2 N$, kelebek başına yaklaşık 10 FLOP alınabilir. Sürekli spektrum için hop boyu $H$ ise saniyedeki FFT sayısı $f_s/H$’dır. Bu sayılar, bir algoritmanın CPU’da, GPU’da veya FPGA’de gerçek zamanlı çalışıp çalışamayacağını önceden kestirmeyi sağlar.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: 20 MS/s için FFT yükü</h4>
  <ol>
    <li>HackRF benzeri 20 MS/s akışta her 1024 örnekte bir 1024 noktalık FFT alalım: FFT hızı $20\times10^6/1024 = 19531$ FFT/sn.</li>
    <li>Kelebek sayısı: $(1024/2)\times10 = 5120$ → saniyede $19531\times5120 = 100$ milyon kelebek.</li>
    <li>FLOP tahmini: $100\times10^6 \times 10 = 1$ GFLOP/s. Tek çekirdek CPU’da zorlanır; GPU veya FPGA rahatça kaldırır.</li>
    <li>Hop boyu 512’ye düşürülürse yük iki katına (2 GFLOP/s) çıkar; buna karşılık spektrum güncelleme hızı iki katına çıkar.</li>
  </ol>
</div>

<h3>CPU, GPU ve FPGA: üç farklı dünya</h3>
<p><strong>CPU</strong> genel amaçlıdır: karmaşık mantık, dallanma ve prototip için esnektir; ancak yüksek hızlı örnek akışında çabuk doyuma ulaşır. <strong>GPU</strong> binlerce basit çekirdekle FFT, matris çarpımı ve öğrenme gibi veri paralel işleri çok hızlı yapar; ancak PCIe üzerinden veri aktarımı gecikme ve bant genişliği sınırı getirir. <strong>FPGA</strong> işlemleri örnek akışı üzerinden boru hattı (pipeline) biçiminde yürütür: her saat çevriminde yeni örnek girer, sabit sayıda çevrim sonra işlenmiş örnek çıkar. Gecikme mikro saniyeler mertebesindedir, güç verimliliği yüksektir ve zamanlama deterministiktir. Modern <strong>RFSoC</strong> çipleri ADC/DAC, FPGA dokusu ve ARM işlemciyi tek pakette birleştirir.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: erken seyreltmenin işlem kazancı</h4>
  <ol>
    <li>Naif yaklaşım: 2,4 MS/s’de örnek başına 120 işlem → $2{,}4\times10^6 \times 120 = 288$ MFLOP/s.</li>
    <li>Erken DDC: 2,4 MS/s’de örnek başına 8 işlem ($19{,}2$ MFLOP/s) + desimasyon sonrası 240 kS/s’de örnek başına 120 işlem ($28{,}8$ MFLOP/s) → toplam $48$ MFLOP/s.</li>
    <li>Kazanç: $288/48 = 6\times$. Aynı işlemci artık daha yüksek hızda ya da daha karmaşık demodülasyonla çalışabilir.</li>
    <li>Bu yüzden akış grafiğinde önce DDC/desimasyon, sonra ağır demodülasyon ve çözümleme blokları gelmelidir.</li>
  </ol>
</div>

<h3>Yapay zekâ ile sinyal anlama</h3>
<p>Makine öğrenmesi, özellikle spektrogram görüntüleri üzerinde çalışan evrişimli ağlar (CNN) ve zaman serileri için dizi modelleri, klasik eşik tabanlı yöntemlerin zorlandığı alanlarda yeni imkânlar sunar: otomatik modülasyon sınıflandırma (AMC), gürültü azaltma, çakışan sinyalleri ayırma, darbe tespiti ve RF parmak izi. Ancak bu modeller veriye açtır: eğitim verisinin dağılımı sahadakinden farklıysa (farklı kanal, gürültü, donanım) başarım düşer. Yanlış alarmın maliyeti, gecikme bütçesi ve kararın açıklanabilirliği de tasarımın parçasıdır. En güçlü çözümler genellikle klasik sinyal işleme ön işlemesini (DDC, senkronizasyon, FEC) öğrenilmiş sınıflandırıcılarla birleştiren melez sistemlerdir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: sınıflandırıcı eşiği ve yanlış alarm</h4>
  <ol>
    <li>Bir modülasyon sınıflandırıcısı %95 doğrulukla çalışıyorsa, saniyede 1000 tespit yapılan bir izleme sisteminde bunun %5’i ≈ 50 yanlış etiket/dakika demektir.</li>
    <li>Yanlış alarm maliyeti yüksekse karar eşiği yükseltilir (ör. sınıf olasılığı &gt; 0,95) ve belirsiz tespitler “insan incelemesi” kuyruğuna alınır.</li>
    <li>Bu, ROC eğrisi üzerinde çalışma noktası seçmekle aynı problemdir: yüksek duyarlılık mı, düşük yanlış alarm mı?</li>
    <li>Sahada güvenilir bir sistem için modelin eğitim kümesi dışındaki SNR, kanal ve donanım koşullarında da sınanması (dağılım kayması testi) şarttır.</li>
  </ol>
</div>

<h3>Gelecek: daha geniş, daha yörüngesel, daha birleşik</h3>
<p><strong>Doğrudan RF örnekleme</strong> yüksek hızlı ADC’lerle analog ara frekans katını ortadan kaldırır. <strong>GHz geniş bantlı</strong> dönüştürücüler tek cihazda yüzlerce kanalın aynı anda izlenmesini mümkün kılar. <strong>LEO küçük uydular</strong> ve açık kaynak yer istasyonları, uzay tabanlı haberleşmeyi üniversite ve topluluk düzeyine indirir. <strong>Dağıtık alıcı dizileri</strong> zayıf sinyalleri birleştirir, TDOA ve interferometriyle konumlandırma yapar. <strong>Haberleşme + algılama (ISAC)</strong> aynı dalgayı hem veri taşımak hem çevreyi algılamak için kullanır. Bütün bu gelişmelerin altında değişmeyen şey, IQ düzleminden demodülasyona uzanan temel zincirdir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Daha fazla örnek hızı her zaman daha iyidir” ya da “yapay zekâ bütün sinyal işlemeyi değiştirir, DSP öğrenmeye gerek yok” düşüncesi. Örnek hızını iki katına çıkarmak veri yolunu, depolamayı ve işlem yükünü de iki katına çıkarır; çoğu uygulamada doğru çözüm daha erken ve daha akıllı seyreltmedir. Yapay zekâ ise ancak doğru ön işleme, senkronizasyon ve kalite kontrolleriyle anlamlı sonuç verir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bu dersin laboratuvarlarını bitirdikten sonra kendi kendinize bir “mini alıcı” hedefi koyun: 2,4 MS/s’lik ham IQ kaydından başlayıp spektrum + waterfall gösteren, seçilen kanalı DDC ile tabana indiren ve basit bir FM veya AM demodülatörü çalıştıran 200–300 satırlık bir betik yazın. Ticari bir SDR uygulamasının yaptığı işin özü budur; gerisi arayüz ve optimizasyondur.
</div>
`;
