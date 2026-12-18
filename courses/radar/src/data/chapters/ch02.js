export default {
  id: 2,
  number: '02',
  label: 'RADAR DENKLEMİ',
  title: 'Bir Yankının Güç Bütçesi',
  subtitle: '4π’ler, R⁴ laneti ve hedefin imzası: menzili belirleyen dört sayı.',
  accent: '#f59e5b',
  accent2: '#6ee7a8',
  lab: 'radareq',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Yankı Neden Bu Kadar Zayıf?',
      narration: `Verici anteniniz bir küre gibi ışıma yapar; güç mesafenin karesiyle ters orantılı olarak yayılır. Hedefe ulaşan gücün yoğunluğu, hedefin radar kesit alanıyla çarpılır ve hedef bu gücü yeniden her yöne saçar. Geri dönen kısmın yoğunluğu bir kez daha mesafenin karesiyle azalır. Son olarak alıcı anten, kendi etkin açıklığı kadarını toplar. Sonuç, radar denklemidir: alınan güç eşittir verici gücü çarpı iki anten kazancı çarpı dalga boyunun karesi çarpı hedefin radar kesit alanı, bölü dört pi'nin küpü çarpı menzilin dördüncü kuvveti. Gidiş ve dönüş aynı menzili iki kez kullandığı için paydada dördüncü kuvvet vardır. Bu, radarın en acımasız ve en öğretici denklemidir.`,
    },
    {
      id: 'ch02-s2',
      title: 'R⁴ Laneti ve Menzil Ölçeği',
      narration: `Menzil dördüncü kuvvetle büyüdüğü için küçük istekler büyük bedeller ister. Aynı hedefi iki kat uzaktan görmek istiyorsanız verici gücünü on altı kat artırmalısınız; çünkü iki üzeri dört on altı eder. Diğer yol, anten açıklığını iki katına çıkarmaktır: kazanç alanla, yani çapın karesiyle büyüdüğü için, iki kat çap kazancı dört kat, iki yönlü kazanç çarpımını on altı kat yapar ve menzili ikiye katlar. Ya da daha düşük frekansa geçebilirsiniz; ama aynı fiziksel anten açıklığıyla dalga boyu büyüyünce kazanç düşer ve hüzme genişler. Düşük bantların uzun menzil avantajı, yağmur ve atmosfer sönümünün azalmasından ve çok daha büyük anten açıklığı kullanılabilmesinden gelir. İşte S-bandı uzun menzilli arama radarlarının, X-bandının ise hassas takip ve atış kontrol radarlarının tercih edilmesinin sebebi bu ödünleşmedir.`,
    },
    {
      id: 'ch02-s3',
      title: 'RKA: Hedefin İmzası',
      narration: `Radar kesit alanı, hedefin ne kadar büyük olduğundan çok, radarı ne kadar iyi geri yansıttığının ölçüsüdür. Tanımı gereği gelen güç yoğunluğunu, hedefin geri yansıttığı güce bölüp dört pi ile çarparız; birimi metrekaredir. Bu bir gerçek geometrik alan değildir. Bir avcı uçağı, ışın yönüne göre milyonlarca kez farklı yankı verebilir; burun, kanat kenarı, gövde yanı ve kuyruk farklı büyüklükte parlar. Modern gizlenme tasarımları biçimi düzleştirir, enerjiyi yansıtıcı yönlerin dışına saçar ve radar soğurucu malzemeler kullanır. Bir insansız hava aracının kesiti on santimetrekare mertebesindeyken bir fırkateyn binlerce metrekareye ulaşabilir. Köşe reflektör ise bu fizikten faydalanıp yankıyı bilinçli olarak büyütür.`,
    },
    {
      id: 'ch02-s4',
      title: 'Gürültü, Kayıp ve SNR',
      narration: `Alıcıya yalnızca yankı gelmez; termal gürültü de gelir. Oda sıcaklığında gürültü gücü k çarpı T çarpı B'dir. Alıcının gürültü figürü ve sistem kayıpları üstüne eklenir; bant genişliği ise ne kadar gürültü alacağımızı belirler. Sinyal gürültü oranı, gelen yankı gücünün toplam gürültü gücüne oranıdır. Tipik bir X-bandı deniz radarını düşünelim: yüz kilovat tepe güç, kırk dBi kazanç, beş metrekarelik hedef, on megahertz bant, üç desibel gürültü figürü ve sekiz desibel kayıp. Elli kilometrede tek darbe sinyali gürültüden yaklaşık dokuz desibel yukarıdadır. Eşik on üç desibel olsaydı bu hedef bu mesafeden tek darbede yakalanamazdı; darbeleri birleştirmek ya da gücü artırmak gerekirdi. Radar tasarımı tam olarak bu hesapların sanatıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Diğer bütün parametreler sabitken bir radarın menzilini 2 katına çıkarmak için tepe verici gücü kaç kat artırılmalıdır?',
      options: ['2 kat', '4 kat', '8 kat', '16 kat'],
      answer: 3,
      explain: 'Menzil, gücün dördüncü köküyle ölçeklenir: R_max ∝ P^(1/4). Menzili 2 katına çıkarmak için güç 2⁴ = 16 kat artmalıdır.',
    },
    {
      q: 'Radar kesit alanı (RKA) ile ilgili hangisi doğrudur?',
      options: [
        'Hedefin gerçek geometrik izdüşüm alanıdır ve yön değiştikçe sabit kalır',
        'Hedefin radarı geri yansıtma yeteneğinin ölçüsüdür; bakış açısına, şekle ve malzemeye bağlıdır',
        'Yalnızca hedefin ağırlığına bağlıdır',
        'Anten kazancı arttıkça RKA da aynı oranda artar',
      ],
      answer: 1,
      explain: 'RKA, 4π ile ölçeklenmiş eşdeğer yansıtıcı alandır; gerçek alandan farklıdır ve hedefin yönüne, geometrisine ve malzemesine göre büyük değişim gösterir. Anten kazancı radar denkleminde ayrı bir çarpandır.',
    },
  ],
};
