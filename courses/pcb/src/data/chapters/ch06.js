export default {
  id: 6,
  number: '06',
  label: 'YÜKSEK HIZ',
  title: 'Diferansiyel Çiftler ve Yüksek Hız',
  subtitle: 'Uzunluk eşlemeden via stub’a, sonlandırmadan göz diyagramına: gigabitlerin fiziksel sınırlarını yönetmek.',
  accent: '#a78bfa',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Diferansiyel Mod ve Ortak Mod',
      narration: `Bir diferansiyel çiftte iki izden eşit genlikte ve zıt yönde gerilimler gider: bir iz artarken diğeri azalır. Alıcı, iki hattın farkına bakar; böylece her iki hatta da aynı yönde binen gürültü, yani ortak mod bileşeni, çıkarma işlemiyle büyük ölçüde yok olur. Diferansiyel sinyalin karakteristik empedansı Z diferansiyel, hat çiftinin uçları arasından görülen empedanstır; her izin toprağa karşı empedansı ise tek uçlu değerdir. İki iz arasındaki kuplaj, diferansiyel ve ortak modun farklı empedanslarla ilerlemesine neden olur. Mükemmel simetride bu modlar birbirine karışmaz. Ancak uzunluk farkı, farklı via sayısı veya asimetrik referans düzlemi bu dengeyi bozar ve diferansiyel enerjinin bir kısmı ortak moda dönüşerek yayılan emisyonu artırır.`,
    },
    {
      id: 'ch06-s2',
      title: 'Uzunluk Eşleme ve Skew',
      narration: `Diferansiyel çiftin iki izi aynı anda varıp aynı anda dönmelidir. FR-4 üzerinde bir mikroşerit izde sinyal yaklaşık altı pik saniye bölü milimetre, striplinede ise yaklaşık yedi pik saniye bölü milimetre hızla ilerler. Dolayısıyla beş milimetrelik bir uzunluk farkı otuz ile otuz beş pik saniyelik bir zaman kayması, yani skew yaratır. Bu kayma çiftin dengesini bozar, ortak moda dönüşür ve göz diyagramını daraltır. Tasarımcı kısa izi, uzun izle aynı yola gelene kadar kıvrımlar, yani meander veya trombone desenleriyle uzatır. Ancak kıvrımlar arasındaki boşluk yeterince geniş olmalıdır; aksi hâlde iz kendi kendisiyle kuplaja girip gecikmeyi değiştirir. Eşleme yalnızca çift içinde değil, çok hatlı arayüzlerde hatlar arasında da yapılır.`,
    },
    {
      id: 'ch06-s3',
      title: 'Via Stub ve Geri Yansıma',
      narration: `Yüksek hızlı bir sinyal, standart bir geçiş viasıyla iç katmandan dış katmana çıktığında via'nın kullanılmayan alt kısmı açık uçlu bir iletim hattı gibi davranır. Bu artık parçaya via stub denir. Stub, sinyalin bir kısmını geri yansıtır; belli frekanslarda çeyrek dalga rezonatörü gibi davranarak aktarım eğrisinde derin çentikler oluşturur ve yüksek hızlı bağlantıyı bozar. Çözümlerden biri kontrollü derinlikte matkapla stub'ı geri delmek, yani back-drilling yapmaktır. Diğer yol ise yalnızca gerekli katmanlar arasında açılan mikro via'lar ya da gömülü via'larla HDI yapısı kullanmaktır. Sinyal hızı arttıkça via sayısı ve via tipi, iz yönlendirmesi kadar kritik bir tasarım kararı hâline gelir.`,
    },
    {
      id: 'ch06-s4',
      title: 'Sonlandırma: Yansımayı Söndürmek',
      narration: `Bir iletim hattının ucundaki yük, hattın karakteristik empedansına eşit değilse, gelen dalganın bir kısmı geri yansır. Yansıma katsayısı, yük eksi hat empedansı bölü yük artı hat empedansıdır; uç açıksa artı bir, kısa devreyse eksi bir olur. Yansıyan dalga kaynağa dönüp tekrar yansıyarak bir sıçrama, halka ve gürültü treni başlatır. Bunu önlemenin üç yaygın yolu vardır: kaynakta seri sonlandırma direnci, hattın ucunda paralel veya Thevenin sonlandırma ve AC kuplaj kondansatörüyle birlikte kullanılan uç sonlandırma. Seri direnç, sürücünün çıkış empedansı ile toplamı hat empedansına eşit olacak şekilde seçilir ve ilk yansımayı kaynakta emer. Uç sonlandırma ise hattın her iki ucunda yansıma olmamasını sağlar, ancak sürekli güç tüketir.`,
    },
    {
      id: 'ch06-s5',
      title: 'Göz Diyagramı ve Jitter',
      narration: `Yüksek hızlı bir seri bağlantının sağlığını tek bir dalga formundan okumak zordur; bunun için osiloskopta ardı ardına gelen sembolleri birim aralık boyunca üst üste bindiririz. Ortaya çıkan şekle göz diyagramı denir: ortadaki açıklık göz yüksekliği ve göz genişliği olarak ölçülür. Göz ne kadar açıksa alıcının biti doğru örnekleme payı o kadar büyüktür. Gürültü gözü dikeyde kapatır, zamanlama belirsizliği ise yani jitter yatayda daraltır. Jitter rastgele ve deterministik bileşenlerden oluşur; kablolama ve kodlama kaynaklı deterministik kısım veri desenine bağlıdır. Göz maskesi, standartların belirlediği yasak bölgedir; temiz bir sinyal bu maskeye değmeden geçmelidir. Maske testi, göz açıklığının yanında zamanlama payının da yeterli olduğunu gösterir.`,
    },
  ],
  quiz: [
    {
      q: 'FR-4 üzerindeki bir mikroşerit izde (εeff ≈ 3,22) yayılma gecikmesi yaklaşık kaç ps/mm’dir?',
      options: ['2,1 ps/mm', '6,0 ps/mm', '12,5 ps/mm', '25 ps/mm'],
      answer: 1,
      explain: 't_pd = √εeff / c = 3,3356·√εeff ps/mm ≈ 3,3356 × 1,795 ≈ 5,99 ps/mm. Striplinede εr = 4,3 için bu değer ≈ 6,9 ps/mm olur.',
    },
    {
      q: 'Yüksek hızlı bir via’da “stub” sorununun etkisi ve çözümü hangi seçenekte doğru verilmiştir?',
      options: [
        'Stub, sinyali güçlendirir; çözüm via’yı büyütmektir.',
        'Via’nın kullanılmayan kısmı açık uçlu hat gibi davranıp yansıma ve rezonans yaratır; back-drilling veya mikro via ile kısaltılır.',
        'Stub yalnızca DC direnci artırır; yüksek frekansta etkisi yoktur.',
        'Stub sorunu yalnızca tek katmanlı kartlarda görülür.',
      ],
      answer: 1,
      explain: 'Kullanılmayan via gövdesi açık uçlu bir iletim hattı oluşturur; çeyrek dalga rezonanslarında aktarımda çentikler yaratır. Back-drilling veya yalnızca gerekli katmanı bağlayan mikro via’lar çözümdür.',
    },
  ],
};
