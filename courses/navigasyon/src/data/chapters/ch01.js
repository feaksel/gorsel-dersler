export default {
  id: 1,
  number: '01',
  label: 'KOORDİNAT ve KİNEMATİK',
  title: 'Koordinat Sistemleri ve Kinematik',
  subtitle: 'WGS-84 elipsoidinden ECEF ve NED düzlemine, Euler açılarından kuaterniyonlara, hızdan rota açısına: navigasyonun geometrik dili.',
  accent: '#a78bfa',
  accent2: '#5ad7e8',
  lab: 'coord',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'ECEF ve Jeodezik Koordinatlar',
      narration: `Dünya mükemmel bir küre değil, kutuplardan basık bir elipsoiddir. WGS-84 elipsoidinin yarı büyük ekseni altı milyon üç yüz yetmiş sekiz bin yüz otuz yedi metre, basıklığı iki yüz doksan sekiz virgül iki yüz elli yedide birdir. Bir noktayı enlem, boylam ve yükseklikle tarif ettiğimizde jeodezik koordinatları kullanırız: enlem, ekvator düzlemiyle yerel normal arasındaki açıdır. Aynı noktayı ECEF çerçevesinde X, Y, Z ile göstermek için elipsoidin normal yarıçapı N hesaplanır ve üç denklem yazılır. Ankara için kuzey 39,93 derece, doğu 32,86 derece ve 890 metre yükseklik, Dünya merkezine göre yaklaşık dört bin kilometre komşuluğunda bir X, Y, Z üçlüsüne dönüşür. Bu dönüşüm, uydu yörüngeleriyle yer ölçümlerini aynı dilde konuşturmanın ilk adımıdır.`,
    },
    {
      id: 'ch01-s2',
      title: 'Yerel Düzlem: NED ve ENU',
      narration: `Uydu mesafeleri Dünya'nın merkezinden yapılan hesapları sever; ama bir aracın gördüğü dünya kendi çevresindeki yatay düzlemdir. Bir referans noktasına çizilen teğet düzlemde kuzey, doğu ve aşağı eksenlerinden oluşan NED ya da doğu, kuzey ve yukarı eksenlerinden oluşan ENU çerçevesini kurarız. ECEF fark vektörünü bu çerçeveye taşıyan matris, referans enlemi ve boylamının sinüs ve kosinüslerinden oluşan bir döndürmedir. Ankara'dan İstanbul'a giden 350 kilometrelik bir yer değiştirme, NED'de kuzeybatı yönünde iki bileşene ayrılır. GPS alıcıları çoğunlukla ECEF çözümünü bu dönüşümle NED veya ENU'ya çevirir; harita, rota açısı ve irtifa karşılaştırmaları bu yerel eksenlerde anlam kazanır.`,
    },
    {
      id: 'ch01-s3',
      title: 'Euler, DCM ve Kuaterniyon',
      narration: `Bir aracın yönelimini tarif etmek için gövde eksenlerini navigasyon eksenlerine bağlayan bir döndürme gerekir. Euler açıları yaw, pitch ve roll olarak sezgiseldir; standart Z-Y-X sırasıyla üç dönüş matrisinin çarpımı bir yön kosinüs matrisi verir. Ancak pitch tam doksan dereceye ulaştığında yaw ile roll birbirine karışır: bu tekillik gimbal lock adıyla bilinir. Kuaterniyonlar dört birim bileşenle dönüşü temsil eder, tekillik taşımaz ve iki yönelim arasında yumuşak geçiş sağlar. Bir kuaterniyonun türevi, açısal hız vektörüyle cebirsel olarak çarpılarak güncellenir. Jiroskop verisini tutuma çeviren her modern sistem, içeride ya dönüş matrisi ya da kuaterniyon taşır.`,
    },
    {
      id: 'ch01-s4',
      title: 'Hız, İvme ve Rota Açısı',
      narration: `Navigasyonda hız, yalnızca göstergedeki bir sayı değildir; kuzey ve doğu bileşenlerine ayrılır. Yer hızı bu iki bileşenin karekök toplamıdır; rota açısı ise doğu bileşeninin kuzey bileşenine oranının ark tanjantıdır ve kuzeyden saat yönünde ölçülür. Aracın burnunun baktığı yön olan heading ile gerçekte izlediği rota açısı rüzgâr ya da akıntı nedeniyle farklı olabilir: buna sürüklenme açısı denir. İvmeölçer ise hızın zamana göre değişimini değil, özgül kuvveti ölçer; yerçekiminden arındırılmış ivme entegre edilerek hız güncellenir. Dünya'nın dönüşü ve eğrilik terimleri yüksek hızlı uzun uçuşlarda ihmal edilemez. Kinematik, sensör ölçümleriyle konum arasındaki köprüdür.`,
    },
  ],
  quiz: [
    {
      q: 'WGS-84 elipsoidinde yarı büyük eksen ve basıklık değerleri hangi seçenekte doğru verilmiştir?',
      options: [
        'a = 6 378 137 m, f = 1/298,257223563',
        'a = 6 356 752 m, f = 1/298,257223563',
        'a = 6 378 137 m, f = 1/298,257',
        'a = 6 371 000 m, f = 1/305,00',
      ],
      answer: 0,
      explain: 'WGS-84: yarı büyük eksen a = 6 378 137 m, basıklık f = 1/298,257223563; yarı küçük eksen b ≈ 6 356 752,314 m ve e² ≈ 0,00669438 olur. 6 371 km ortalama küre yarıçapıdır, elipsoit parametresi değildir.',
    },
    {
      q: 'NED hız bileşenleri v_N = 30 m/s ve v_E = 30 m/s ise rota açısı yaklaşık kaç derecedir?',
      options: ['30°', '45°', '60°', '135°'],
      answer: 1,
      explain: 'χ = atan2(v_E, v_N) = atan2(30, 30) = 45°. Rota açısı kuzeyden saat yönünde ölçülür; kuzey ve doğu bileşenleri eşit olduğunda kuzeydoğu yönünü verir.',
    },
  ],
};
