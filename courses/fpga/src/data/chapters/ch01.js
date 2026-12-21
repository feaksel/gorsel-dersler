export default {
  id: 1,
  number: '01',
  label: 'BOOLEAN & KAPILAR',
  title: 'Boolean Cebri ve Kapılar',
  subtitle: 'Sıfır ve birin cebri; AND, OR, NOT’tan NAND’ın evrenselliğine ve CMOS transistörlerine.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'gates',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Boolean Cebri ve Üç Temel Kapı',
      narration: `Dijital tasarımın alfabesi yalnızca iki harften oluşur: sıfır ve bir. George Boole'un on dokuzuncu yüzyılda kurduğu mantık cebri, bu iki değer üzerinde üç temel işlem tanımlar. AND, yani VE işlemi, ancak bütün girişler bir ise bir verir; çarpma gibi yazılır. OR, yani VEYA işlemi, girişlerden en az biri bir ise bir verir; toplama gibi yazılır. NOT ise girişi ters çevirir. Üç değişkenli bir fonksiyonun doğruluk tablosu sekiz satırdır; her satır bir minterimi, yani o girdi birleşimini temsil eder. Devre tasarımı, işte bu tabloyu en az kapıyla gerçekleştirme sanatıdır. Bir kapının giriş sayısı arttıkça doğruluk tablosunun satırları ikiye katlanır.`,
    },
    {
      id: 'ch01-s2',
      title: 'De Morgan ve NAND’ın Evrenselliği',
      narration: `De Morgan yasaları, bir AND kapısını çevirileriyle birlikte OR'a dönüştürmenin yolunu gösterir: çarpımın tersi, terslerin toplamına eşittir. Aynı şekilde toplamın tersi de terslerin çarpımıdır. Bu kural, devre şemalarındaki kabarcıkları istediğiniz gibi taşımanızı sağlar. Daha şaşırtıcı olan NAND'ın evrenselliğidir: yalnızca NAND kapıları kullanarak NOT, AND ve OR üretebilirsiniz; dolayısıyla her dijital devreyi kurabilirsiniz. 7400 serisi bir tümleşik devrede dört adet iki girişli NAND kapısı bulunur. Bu yüzden NAND, mantık devrelerinin en çok kullanılan yapı taşıdır. Bir tümleşik devre içindeki bütün kapılar aynı NAND ailesinden üretilebilir.`,
    },
    {
      id: 'ch01-s3',
      title: 'CMOS Kapılarının İçi',
      narration: `Bir CMOS evirici iki tür transistörle kurulur. Üstteki PMOS, giriş sıfır olduğunda iletir ve çıkışı pozitif besleme gerilimine bağlar. Alttaki NMOS, giriş bir olduğunda iletir ve çıkışı toprağa çeker. Kararlı durumda bu iki yol aynı anda açık olmadığı için neredeyse hiç sürekli akım akmaz; CMOS'un düşük güç tüketiminin sırrı budur. NAND kapısında PMOS'lar paralel, NMOS'lar seri bağlanır; böylece girişlerden biri sıfır olduğunda çıkış yukarı çekilir. Kapının gecikmesi, yük kapasitesini doldurabilme hızına bağlıdır; güçlü sürücü daha hızlıdır. Giriş gerilimi eşiği geçerken kısa süre her iki transistör de iletime girer; bu kısa devre akımı dinamik gücün bir parçasıdır.`,
    },
    {
      id: 'ch01-s4',
      title: 'Karnaugh Haritası ve Sadeleştirme',
      narration: `Doğruluk tablosundan devreye giden en kısa yol Karnaugh haritasıdır. Değişkenler satır ve sütunlara Gray koduyla dizer: komşu hücreler yalnızca bir bitte farklıdır. Tablodaki birleri ikili, dörtlü ya da sekizli gruplar hâlinde çerçeveleriz; her grup, değişen değişkeni eleyip tek bir çarpım terimi bırakır. Örneğin A'nın tersi çarpı B ile A çarpı B terimleri, B tek başına kalacak şekilde sadeleşir. Daha az terim ve daha az değişken, daha az kapı, daha az gecikme ve FPGA'da daha az LUT demektir. Bulguların en sade hâlini doğrulamak için cebirsel dönüşümlerle de karşılaştırmak gerekir. Büyük fonksiyonlarda sezgisel gruplama yerine algoritmalar en sade kapsamayı arar.`,
    },
  ],
  quiz: [
    {
      q: 'Yalnızca NAND kapıları kullanarak hangi devreler kurulabilir?',
      options: [
        'Yalnızca AND ve OR kapıları',
        'Yalnızca toplama devreleri',
        'Herhangi bir Boolean fonksiyonu ve herhangi bir dijital devre',
        'Yalnızca NOT kapısı; diğer kapılar transistör ister',
      ],
      answer: 2,
      explain: 'NAND evrensel bir kapıdır: NOT, AND, OR ve tümleşik olarak her Boolean fonksiyonu NAND kapılarıyla gerçekleştirilebilir. Bu yüzden teknoloji kütüphanelerinin temelidir.',
    },
    {
      q: 'Karnaugh haritasında dört hücreli bir grup neden bir değişkeni eler?',
      options: [
        'Grup içindeki birlerin hepsi aynı çıktı değerine sahip olduğu için',
        'Grup boyunca ilgili değişken hem sıfır hem bir değerini alıp terimden düştüğü için',
        'Dört hücre her zaman dört değişkene karşılık geldiği için',
        'Gray kodunda bütün değişkenler aynı anda değiştiği için',
      ],
      answer: 1,
      explain: '2 elemanlı grupta 1, 4 elemanlı grupta 2, 8 elemanlı grupta 3 değişken elenir; çünkü grup içinde o değişkenin her iki değeri de görülür ve cebirsel olarak X + X′ = 1 olur.',
    },
  ],
};
