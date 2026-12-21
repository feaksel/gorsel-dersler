export default {
  id: 4,
  number: '04',
  label: 'BJT',
  title: 'BJT: Akımla Kontrol',
  subtitle: 'Küçük bir baz akımı büyük bir kollektör akımını yönetir: beta, çalışma bölgeleri ve Q noktası.',
  accent: '#f98b6a',
  accent2: '#ffd166',
  lab: 'transistor',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Üç Bölgeli Silikon: NPN ve PNP',
      narration: `Bin dokuz yüz kırk yedide Bell Laboratuvarlarında John Bardeen ve Walter Brattain nokta temaslı ilk transistörü yaptı; kısa süre sonra William Shockley bağlantı tipi transistörü geliştirdi. Bugün kullandığımız bipolar transistör, ince bir baz bölgesiyle ayrılmış iki PN ekleminden oluşur: NPN veya PNP. Emetörden giren elektronların büyük kısmı ince bazdan geçip kollektöre ulaşır; bazdan çıkan küçük kontrol akımı bu büyük akımı yönetir. Emetör akımı, kollektör ve baz akımlarının toplamıdır. Akım kazancı beta yüz elli ise yirmi mikroamperlik baz akımı üç miliamper kollektör akımı açar.`,
    },
    {
      id: 'ch04-s2',
      title: 'Çalışma Bölgeleri ve Karakteristikler',
      narration: `Transistörün davranışını çıkış karakteristik eğrileriyle okuruz: yatay eksen kollektör-emetör gerilimi, düşey eksen kollektör akımı. Baz akımı sıfırken transistör kesimdedir; kollektör ile emetör arası açık bir anahtar gibidir. Baz akımı verildiğinde aktif bölgede eğriler yataylaşır: kollektör akımı büyük ölçüde baz akımına bağlıdır ve transistör akım kontrollü bir kaynak gibi davranır. Kollektör-emetör gerilimi sıfır virgül iki volt civarının altına düşerse doyum bölgesine geçilir; transistör burada kapalı bir anahtar gibi çalışır. Yük doğrusu, besleme ve dirençlerin çizdiği sınırı gösterir; çalışma noktası bu doğru ile seçilen baz akımının kesişimidir.`,
    },
    {
      id: 'ch04-s3',
      title: 'Q Noktası ve Gerilim Bölücülü Önyargı',
      narration: `Yükselteç tasarımının kalbi, transistörü aktif bölgenin ortasında kararlı tutmaktır. On iki volt besleme, kırk yedi ve on kiloohm'luk gerilim bölücü, iki virgül iki kiloohm kollektör ve bir kiloohm emetör direnciyle klasik bir önyargı devresi kuralım. Baz tarafının Thevenin eşdeğeri iki virgül on bir volt ve sekiz virgül iki kiloohm'dur. Baz-emetör düşüşü sıfır virgül yedi volt alınınca baz akımı yaklaşık sekiz virgül sekiz mikroamper, kollektör akımı bir virgül otuz iki miliamper bulunur. Kollektör-emetör gerilimi yedi virgül yetmiş altı volt olur; yani Q noktası yük doğrusunun sağlıklı bir yerindedir. Emetör direnci negatif geri besleme sağlar. Q noktasını yerleştirirken iki uçtan yeterince uzaklaşmak gerekir: doyum sınırına çok yaklaşan bir kollektör gerilimi negatif yarım dalgada kırpılır, kesime yaklaşan bir akım ise pozitif yarım dalgayı kırpar. Bu yüzden sinyal salınımını yük doğrusu üzerinde simetrik tutacak şekilde önyargı seçilir. Emetör direnci sıcaklık ve beta değişimini geri beslemeyle dengelemekle kalmaz, aynı zamanda giriş empedansını artırır ve kazancı öngörülebilir kılar. Ancak üzerindeki DC gerilim düşüşü besleme payını yer; çok büyük seçilirse çıkış salınımı daralır.`,
    },
    {
      id: 'ch04-s4',
      title: 'Ortak Emetör ve Sıcaklık',
      narration: `Ortak emetör yükselteci, bazdan verilen küçük sinyali kollektörden büyütülmüş ama ters fazlı olarak verir. Toplam transfer iletkenliği gm, kollektör akımının termal gerilime bölümüyle bulunur; bir virgül otuz iki miliamperde yaklaşık elli bir milisiemens'tir. Emetör direnci kondansatörle kısa devre edilirse gerilim kazancı eksi gm çarpı kollektör direnci olur ve yüzü aşar. Emetör direnci baypas edilmezse kazanç eksi iki civarına iner, ama devre doğrusallaşır ve kararlılık artar. Sıcaklık arttıkça baz-emetör düşüşü her santigrat derecede yaklaşık iki milivolt azalır, beta ise yükselir; emetör direnci bu kaymayı dizginler.`,
    },
  ],
  quiz: [
    {
      q: 'Akım kazancı β = 150 olan bir NPN transistörde baz akımı 20 µA ise kollektör ve emetör akımları nedir?',
      options: [
        'Ic = 3,0 mA, Ie = 3,02 mA',
        'Ic = 3,0 mA, Ie = 2,98 mA',
        'Ic = 0,13 mA, Ie = 0,13 mA',
        'Ic = 30 mA, Ie = 30,02 mA',
      ],
      answer: 0,
      explain: 'Ic = β·Ib = 150 · 20 µA = 3000 µA = 3,0 mA. Ie = Ic + Ib = 3,0 mA + 0,02 mA = 3,02 mA. α = β/(β+1) = 150/151 ≈ 0,9934; Ie = Ic/α ≈ 3,02 mA.',
    },
    {
      q: 'Vcc = 12 V, Rc = 2,2 kΩ, Re = 1 kΩ olan bir devrede kollektör-emetör gerilimi 0,1 V a düşerse transistör hangi bölgededir?',
      options: [
        'Kesim bölgesi',
        'Aktif bölge',
        'Doyum bölgesi',
        'Ters aktif bölge',
      ],
      answer: 2,
      explain: 'Vce ≈ 0,1–0,2 V seviyesine inmek doyum bölgesinin işaretidir: hem baz-emetör hem de baz-kollektör eklemi ileri beslenir, kollektör akımı artık β·Ib ile değil dış devre dirençleriyle sınırlıdır. Kesimde Ib ≈ 0 ve Ic ≈ 0; aktif bölgede ise Vce yaklaşık 0,3 V üzerindedir.',
    },
  ],
};
