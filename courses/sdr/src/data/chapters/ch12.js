export default {
  id: 12,
  number: '12',
  label: 'SINIRLAR & GELECEK',
  title: 'Sınırlar ve Gelecek',
  subtitle: 'FFT işlem yükünden GPU ve FPGA’ye, yapay zekâdan geniş bant RFSoC’lara: radyonun yarını.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'FFT İşlem Yükü ve Hesaplama',
      narration: `FFT'nin hızlı olması onu bedava yapmaz. N noktalık bir dönüşüm, her biri bir karma çarpma ve toplama içeren yaklaşık N bölü iki çarpı logaritma N kelebek işlemi demektir. Küçük pencerelerde bu sayı önemsiz görünür, ama saniyede milyonlarca örnekten kesintisiz spektrum üretmek gerektiğinde milyarlarca işlem ortaya çıkar. Örneğin her örnekte yeni bir bin yirmi dört noktalık FFT almak, saniyede milyar mertebesinde işlem ister. Bu yüzden gerçek sistemlerde FFT'ler örtüşmeli pencerelerle daha seyrek alınır, FFT boyu ihtiyaçtan büyük seçilmez ve ağır işler paralel donanıma dağıtılır. İşlem yükü ile frekans çözünürlüğü ve güncelleme hızı arasındaki denge, SDR mühendisliğinin kaçınılmaz bir takasıdır.`,
    },
    {
      id: 'ch12-s2',
      title: 'GPU, FPGA ve Gömülü SDR',
      narration: `Yazılım tanımlı radyonun sınırlarını genellikle analog ön uç değil, hesaplama gücü çizer. Merkezi işlemci genel amaçlıdır ve yüksek hızlı örnek akışında çabuk zorlanır. Grafik işlemciler binlerce basit çekirdeğiyle FFT, filtreleme ve matris işlemlerini paralel yapar; ancak veri aktarımı ve gecikme yeni darboğazlar doğurur. FPGA'ler ise işlemleri örnekler üzerinden boru hattı biçiminde akıtır: her saat çevriminde yeni bir örnek girer, birkaç çevrim sonra işlenmiş hali çıkar. Gecikme mikro saniyeler düzeyindedir ve güç verimliliği yüksektir. Modern RFSoC çipleri analog sayısal dönüştürücüleri, FPGA dokusunu ve işlemciyi tek pakette birleştirir. Doğru mimari, işin niteliğine göre bu üç dünyayı birleştirir.`,
    },
    {
      id: 'ch12-s3',
      title: 'Yapay Zekâ ile Sinyal Anlama',
      narration: `Makine öğrenmesi, radyo sinyallerini anlamada giderek daha fazla rol oynuyor. Bir sinir ağı, spektrogram parçalarına bakarak modülasyon türünü sınıflandırabilir, gürültüyü azaltabilir, darbe çakışmalarını ayırabilir ya da bir vericinin kimliğini parmak izinden tanıyabilir. Bu modeller özellikle klasik eşik tabanlı dedektörlerin zorlandığı düşük sinyal gürültü oranlarında ve karmaşık ortamlarda umut vadediyor. Ancak yapay zekâ sihir değildir: temiz ve dengeli veri, doğru etiketleme, farklı kanal koşullarına dayanıklılık ve yanlış alarm maliyetinin hesaba katılması gerekir. Ayrıca bir modelin neden öyle karar verdiğini anlamak, kritik haberleşme ve güvenlik uygulamalarında şarttır. En iyi sonuç, klasik sinyal işleme bilgisiyle beslenen melez sistemlerden çıkıyor.`,
    },
    {
      id: 'ch12-s4',
      title: 'Geniş Bant, Yörünge ve Yarının Radyosu',
      narration: `Yarının radyosu daha geniş, daha hızlı ve daha birleşik olacak. Doğrudan radyo frekansı örnekleyen yüksek hızlı dönüştürücüler, analog ön ucu giderek sadeleştiriyor. Küçük uyduların yörüngeye yerleşmesiyle açık kaynak yer istasyonları dünya çapında bir ağa dönüşüyor. Dağıtık alıcı dizileri, tek bir antenin duyamadığı zayıf sinyalleri birleştirerek yeni algılama kipleri açıyor. Haberleşme ile algılama aynı dalgayı paylaşmaya başlıyor; radyo yalnızca konuşmuyor, aynı zamanda görüyor. Bütün bu gelişmelerin altında değişmeyen şey, sinyal zincirini ve matematiği anlamak. Antenden demodülasyona kurduğunuz bu temel, hangi yeni çip ya da algoritma gelirse gelsin size yol gösterecek. Şimdi sıra laboratuvarlarda denemekte. Belki bir gün kendi açık kaynak yer istasyonunuzu kurar, uzak bir uydudan gelen zayıf sinyali ilk siz yakalarsınız.`,
    },
  ],
  quiz: [
    {
      q: '1024 noktalık bir FFT’de kelebek işlem sayısı yaklaşık kaçtır?',
      options: ['1024', '5120', '10240', '1.048.576'],
      answer: 1,
      explain: '(N/2)·log₂N = (1024/2)·10 = 5120 kelebek. Doğrudan DFT ise N² = 1.048.576 karmaşık işlem gerektirir.',
    },
    {
      q: 'FPGA’lerin yüksek hızlı SDR akışlarında tercih edilmesinin başlıca nedeni nedir?',
      options: [
        'Yazılım yazmayı tamamen gereksiz kılmaları',
        'İşlemleri boru hattı halinde örnek akışı üzerinde çok düşük gecikmeyle ve verimli güç tüketimiyle paralel yapabilmeleri',
        'ADC bit sayısını otomatik artırmaları',
        'Radyo frekansını yükseltmeleri',
      ],
      answer: 1,
      explain: 'FPGA’de filtreler, DDC ve FFT gibi işlemler saat başına örnek akıtan boru hatları olarak gerçeklenir; bu, mikro saniye altı gecikme ve yüksek enerji verimliliği sağlar.',
    },
  ],
};
