export default {
  id: 5,
  number: '05',
  label: 'FREKANS YANITI',
  title: 'Frekans Yanıtı: Bode ve Nyquist',
  subtitle: 'Sinüs girer, sinüs çıkar: genlik ve fazın frekansla dansı, marjlar ve kararlılığın geometrisi.',
  accent: '#34d399',
  accent2: '#5ad7e8',
  lab: 'bode',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Sinüs Girer, Sinüs Çıkar',
      narration: `Doğrusal, zamanla değişmeyen bir sisteme sinüzoidal bir giriş uyguladığınızda, geçici rejim söndükten sonra çıkış da aynı frekansta bir sinüzoid olur. Değişen yalnızca iki şeydir: genlik ve faz. Çıkışın genliğinin girişe oranı kazanç, çıkışın girişe göre kayması ise faz kaymasıdır. Bu iki sayı frekansın fonksiyonudur ve birlikte sistemin frekans yanıtını oluşturur. Matematiksel olarak bu yanıt, transfer fonksiyonunda s yerine j omega koyarak elde edilir; kazanç G j omega’nın büyüklüğü, faz ise argümanıdır. Frekansı yavaşça taradığınızda sistemin hangi ritimlere nasıl cevap verdiğini görürsünüz. Bu bakış, zaman alanında göremediğimiz gecikmeleri, rezonansları ve kararlılık payını doğrudan açığa çıkarır.`,
    },
    {
      id: 'ch05-s2',
      title: 'Bode: İki Grafik, Bir Karakter',
      narration: `Bode diyagramı frekans yanıtını iki ayrı grafik hâlinde sunar: üstte desibel cinsinden kazanç, altta derece cinsinden faz; yatay eksen ise logaritmik frekanstır. Bu seçim tesadüf değildir; çünkü kazançlar çarpılırken desibeller toplanır, güç yasaları ise log eksende düz doğrulara dönüşür. Bir integratör kazancı her on kat frekansta yirmi desibel düşürür ve fazı sabit eksi doksan derecedir. Birinci mertebe kutup ise köşe frekansına kadar düz kalır, orada üç desibel aşağı düşer; sonrasında on kat frekansta yirmi desibel zayıflar ve fazı toplam eksi doksan dereceye kadar kayar. Kutup frekansında faz kayması tam eksi kırk beş derecedir. Asimptotik çizimler tasarımcıya elde hesap yapma, gerçek eğri ise ince ayrıntıyı kontrol etme imkânı verir.`,
    },
    {
      id: 'ch05-s3',
      title: 'Kazanç ve Faz Marjı',
      narration: `Kapalı çevrim bir sistemin kararlılıktan ne kadar uzakta olduğunu iki sayı özetler: kazanç marjı ve faz marjı. Kazanç marjı, açık çevrim kazancının büyüklüğü bir olan kazanç kesim frekansında ölçülür; bu frekansın ötesine, kazanç daha da artırılırsa sistem kararsızlığa yaklaşır. Faz marjı ise fazın eksi yüz seksen dereceye ulaştığı faz kesim frekansında kazanılan ek fazdır. Sağlam bir tasarımda faz marjı tipik olarak kırk beş ile altmış derece arasında, kazanç marjı ise en az altı ile on desibel civarında tutulur. Marjlar gecikmelere, modele eklenen küçük kutuplara ve kazanç belirsizliklerine karşı bir tampon görevi görür. Bode diyagramında bu marjları iki yatay çizgi ve iki işaretle doğrudan okuyabilirsiniz.`,
    },
    {
      id: 'ch05-s4',
      title: 'Nyquist Eğrisi ve −1 Noktası',
      narration: `Nyquist ölçütü, frekans yanıtını karmaşık düzlemde bir eğri olarak çizer ve kararlılığı eksi bir noktasıyla ilişkilendirir. Açık çevrim G j omega, omega eksi sonsuzdan artı sonsuza taranırken çizilen eğri, sağ yarı düzlemi de kapsayan bir konturun görüntüsüdür. Kapalı çevrim kararlıdır eğer eğri eksi bir noktasını sarım sayısı, açık çevrim sağ yarı düzlem kutuplarının sayısını doğru yönde dengeliyorsa. Payda bir artı G H sıfır olduğunda kapalı çevrim kutbu sağ yarı düzleme geçer; geometrik olarak bu, eksi bir noktasının eğrinin içinde kalmasıdır. Nyquist’in güzelliği, açık çevrim kararsız olsa bile çalışması ve gecikmelerin fazı nasıl döndürdüğünü göstermesidir. Bode’daki marjların gizli geometrisi bu eğride açığa çıkar.`,
    },
    {
      id: 'ch05-s5',
      title: 'Tasarım Reçeteleri: PM ↔ ζ',
      narration: `Faz marjı ile zaman alanı arasındaki bağ, frekans tasarımını sezgiyle birleştirir. İkinci mertebe sistemlerde faz marjı yaklaşık olarak yüz çarpı sönüm oranına eşittir; bu yüzden yüzde on altı aşma hedefleyen sıfır virgül beş sönüm için kırk beş ile elli derece faz marjı istenir. Aşma yüzdesi kabaca faz marjının sinüsünün tersine bağlıdır. Kapalı çevrim bant genişliği ise sistemin ne kadar hızlı tepki vereceğini belirler; doğal frekansla birlikte sönüm oranı büyüdükçe azalır. Daha yüksek bant genişliği daha hızlı cevap demektir ama gürültüyü daha çok geçirir ve gecikme marjını daraltır. Bu yüzden iyi tasarım en yüksek hız peşinde koşmak değil, belirsizliklere karşı yeterli payı koruyarak hedef hıza ulaşmaktır. Bode laboratuvarında kazancı oynatarak bu ödünleşimi canlı izleyeceksiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Birinci mertebe bir kutup (1/(τs+1)) Bode diyagramında köşe frekansı ω = 1/τ civarında nasıl davranır?',
      options: [
        'Kazanç 3 dB artar, faz +45° kayar',
        'Kazanç 3 dB düşer, faz −45° kayar; sonrasında −20 dB/dekad eğim ve −90°’ye yaklaşan faz',
        'Kazanç sabit kalır, faz değişmez',
        'Kazanç −40 dB/dekad eğimle düşer, faz −180° olur',
      ],
      answer: 1,
      explain: 'Köşe frekansında |G(jω)| = 1/√2 (−3 dB) ve faz = −45°’dir. Yüksek frekansta eğim −20 dB/dekad, faz −90°’ye gider.',
    },
    {
      q: 'Faz marjı 30°’ye düşürülmüş bir kapalı çevrim sistem için hangisi tipik olarak beklenir?',
      options: [
        'Aşma azalır, sistem daha sağlam olur',
        'Aşma artar, salınım eğilimi ve gecikmeye duyarlılık büyür',
        'Sistemin kalıcı hatası sıfır olur',
        'Bant genişliği her zaman artar',
      ],
      answer: 1,
      explain: 'PM ≈ 100ζ ilişkisi gereği 30° PM yaklaşık 0,3 sönüm oranına karşılık gelir; aşma %37 civarına çıkar, salınım ve gecikme duyarlılığı artar.',
    },
  ],
};
