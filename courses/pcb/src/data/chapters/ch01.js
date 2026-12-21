export default {
  id: 1,
  number: '01',
  label: 'TASARIMIN DİLİ',
  title: "Şemadan Netlist'e",
  subtitle: 'Fikri önce sembollerle kâğıda, sonra netlerle bağlantı listesine çevirmek: elektroniğin ortak dili.',
  accent: '#5ad7e8',
  accent2: '#a3e635',
  lab: null,
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Sembol, Pin ve Referans',
      narration: `Her PCB bir fikirle başlar, ama fikri üretime götüren ilk adım şemadır. Şema, gerçek bileşenlerin soyut sembollerle temsil edildiği bir bağlantı haritasıdır. Bir direnç iki uçlu bir dikdörtgen, bir kapasitör iki paralel çizgi, bir entegre ise işlevsel bloklar hâlinde çizilir. Her sembolün bacaklarına pin denir ve her pinin bir numarası, bir adı, bazen de elektriksel tipi vardır. Bileşenin kimliği ise referans koduyla izlenir: R1, C4, U2, Q3 gibi. Referanslar benzersiz olmalıdır; çünkü BOM, netlist ve yerleşim dosyası aynı bileşeni bu kodla tanır. Sembolün yanındaki değer, örneğin on kiloohm, tasarımın parametresini taşır. Sembollerin standart olması, farklı mühendislerin aynı şemayı aynı şekilde okumasını sağlar.`,
    },
    {
      id: 'ch01-s2',
      title: 'Net: Aynı Elektriksel Nokta',
      narration: `Şemadaki teller birer fiziksel kablo değildir; yalnızca aynı elektriksel düğüme ait pinleri anlatır. Bu düğüme net denir. İki pin arasında çizgi varsa ya da ikisi de aynı net etiketini taşıyorsa, PCB'de bakırla birbirine bağlanacaklar demektir. Bu yüzden şemada her netin anlamlı bir adı olur: üç volt üçlü güç, I2C veri hattı, USB çiftinin artı ucu gibi. Tasarım yazılımı, pinleri ve netleri birleştirerek netlist adı verilen bağlantı listesini üretir. Netlist, şema ile PCB yerleşimi arasındaki sözleşmedir; bir pini yanlış ada bağlarsanız hata şemada değil, dakikalar sonra kartın üzerinde ortaya çıkar. Bu yüzden net adlandırma, tasarımın okunabilirliği kadar hata ayıklamasını da kolaylaştırır.`,
    },
    {
      id: 'ch01-s3',
      title: 'Hiyerarşi ve Sayfa Mimarisi',
      narration: `Büyük bir tasarımı tek bir kâğıda sığdırmak ne okunur ne de bakımı kolaydır. Bu yüzden şema, işlevsel bloklara bölünür: güç, mikrodenetleyici, sensör arayüzü, haberleşme ve konnektörler. Her blok ayrı bir sayfada çizilir ve üst seviye bir kök şemada birbirine bağlanır. Bloklar arasındaki bağlantılar hiyerarşik pinler ve bağlantı noktalarıyla taşınır; böylece aynı güç filtresi birden çok projede yeniden kullanılabilir. Hiyerarşi yalnızca düzen değildir: ortak netlerin adlarını tek yerde tanımlar, ekip içinde paralel çalışmayı mümkün kılar ve bir bloktaki hatayı tüm kartı karıştırmadan izole etmenizi sağlar. İyi bir sayfa mimarisi, kartın mimarisini okunur kılar. Bir blok değiştiğinde yalnızca o sayfayı gözden geçirmek yeterlidir.`,
    },
    {
      id: 'ch01-s4',
      title: 'ERC, Netlist ve BOM',
      narration: `Şemayı PCB'ye devretmeden önce iki denetimden geçirmek gerekir. Elektriksel kural denetimi, kısaca ERC, bağlanmamış pinleri, çakışan çıkışları, sürücüsü olmayan güç pinlerini ve yanlış yöndeki diyotları yakalar. Bu uyarıların çoğu kart üretildikten sonra pahalıya mal olur; oysa şemada her biri bir tıklamayla görülür. Ardından netlist üretilir: her netin hangi bileşenlerin hangi pinlerine bağlandığını gösteren liste. Son olarak malzeme listesi, yani BOM hazırlanır: referans, değer, kılıf, üretici parça numarası ve adet. Şema artık yalnız bir çizim değil; yerleşime, satın almaya ve üretime akacak eksiksiz bir sözleşmedir. Böylece şema, PCB yerleşimine ve satın alma listesine güvenle devredilir.`,
    },
  ],
  quiz: [
    {
      q: 'Şemadaki bir “net” kavramı için aşağıdakilerden hangisi doğrudur?',
      options: [
        'Net, yalnızca iki bileşen arasındaki fiziksel kablodur.',
        'Net, aynı elektriksel düğüme bağlı tüm pinleri temsil eder ve PCB’de ortak bakırla birleştirilir.',
        'Net, bir bileşenin üretici parça numarasıdır.',
        'Net, yalnızca güç hatları için kullanılan özel bir semboldür.',
      ],
      answer: 1,
      explain: 'Net, aynı elektriksel düğümü paylaşan pinlerin kümesidir. Aynı net etiketini taşıyan pinler şemada çizgiyle bağlanmasa bile PCB’de bakırla birleştirilir.',
    },
    {
      q: 'ERC (Electrical Rule Check) aşağıdaki hatalardan hangisini şema aşamasında yakalayabilir?',
      options: [
        'Kart üzerindeki bir izin empedansının 50 Ω yerine 62 Ω çıkmasını',
        'Sürücüsü olmayan güç girişi pinini veya çakışan çıkışları',
        'SMD bileşenin lehim pastasındaki boşluğu',
        'Konnektörün kart kenarından 3 mm içeride olmasını',
      ],
      answer: 1,
      explain: 'ERC, şema düzeyindeki elektriksel tutarsızlıkları — bağlanmamış pinler, sürücüsüz güç pinleri, çıkış-çıkış çakışmaları gibi — yakalar. Empedans, pasta ve mekanik yerleşim kontrolleri sonraki aşamaların işidir.',
    },
  ],
};
