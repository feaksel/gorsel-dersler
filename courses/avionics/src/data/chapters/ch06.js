export default {
  id: 6,
  number: '06',
  label: 'HARNESS',
  title: 'Harness: Demetten Sisteme',
  subtitle: 'Şema ve kablo listesinden formboard’a, demet çapından güzergâh, ayırma, etiketleme ve konfigürasyona.',
  accent: '#a78bfa',
  accent2: '#34d399',
  lab: 'harness',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Şemadan Formboard’a',
      narration: `Bir harness, birbirine bağlanmış kabloların rastgele bir demeti değildir; bir şema, bir kablo listesi ve bir yerleşim planıyla üretilen mühendislik ürünüdür. Şema hangi sinyalin nereye gittiğini anlatır. Kablo listesi ise her tel için başlangıç ve bitiş konnektörünü, pim numarasını, parça numarasını, kesitini, rengini, boyunu ve ekran bilgisini verir. Formboard ya da çivi tahtası, harnessın düz zeminde gerçek boyutlarıyla kurulduğu üretim şablonudur; kablolar doğal güzergâhlarında, doğru boyda ve doğru dallanma noktalarında yerleştirilir. İyi bir formboard, tellerin gerginlik yapmadan uzanmasını, dalların doğru açıyla ayrılmasını ve konnektörlerin doğru yönde durmasını sağlar. Etiketleme ve kontrol noktaları daha bu aşamada belirlenir.`,
    },
    {
      id: 'ch06-s2',
      title: 'Demet Çapı ve Doluluk',
      narration: `Kablolar bir araya geldiğinde tek tek davrandıkları gibi davranmazlar. Demetin çapı, tellerin toplam kesit alanı ve doluluk oranıyla tahmin edilir; kablolar arasında hava boşlukları kalır, bağlama ve kılıflama çapı daha da büyütür. Doluluk oranı çok yüksek tutulursa demet sertleşir, bükülmesi zorlaşır ve teller birbirini aşındırır. Bükülme yarıçapı da malzeme ve içeriğe göre değişir: NASA-STD-8739.4 tablosuna göre yalnızca on numara ve daha ince tellerden oluşan koaksiyelsiz bir harness için en az bükülme yarıçapı çapın üç katı, koaksiyel ya da sekiz numara ve daha kalın tel içeren demetlerde altı katı, poliimid yalıtımlı teller varsa on katıdır. Optimum değerler ise sırasıyla on ve on beş kat olarak önerilir.`,
    },
    {
      id: 'ch06-s3',
      title: 'Ayırma, Kenetleme, Aşınma',
      narration: `Bir harness uçakta boşlukta asılı durmaz; yapıya, cihazlara, yakıt hatlarına ve sıcak yüzeylere yakın geçer. Bu nedenle güzergâh tasarımı, elektriksel olduğu kadar fiziksel bir problemdir. Güç kabloları, düşük seviyeli sinyaller, RF koaksiyelleri ve piroteknik hatlar birbirinden ayrılır; zorunlu yakınlık varsa mesafe, yönlendirme ve ekranlama artırılır. Demet, kenetlerle belirli aralıklarla desteklenir; kenetlerin altında yumuşak bir tampon ve doğru çap seçimi olmalıdır ki ne kabloyu ezsin ne de titreşimde serbest kalsın. Keskin kenarlar, vida dişleri, kapı menteşeleri ve sıcak yüzeyler ayrıca korunur. Yakıt, hidrolik sıvı ve yoğuşma birikebilecek bölgelerde damlama halkası ve sızdırmaz geçişler kullanılır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Etiket, İzlenebilirlik, Değişiklik',
      narration: `Bir harness, uçakta yıllarca kalır; onu üreten, test eden ve monte eden ekipler değişir. Bu yüzden her telin ve her konnektörün kimliği okunabilir olmalıdır. Havacılıkta teller renk, çizgi veya baskı koduyla; konnektörler ise kalıcı etiketlerle işaretlenir. Etiketler ısıya, sıvılara ve aşınmaya dayanıklı malzemeden seçilir; yönleri, okunabilir olmaları ve kablo boyunu değiştirmemeleri gerekir. Bir harness üretildiğinde hangi telin hangi lot numaralı malzemeden geldiği, hangi aletle krimplendiği ve hangi testlerden geçtiği kayıt altına alınır. Tasarım değişikliği gerektiğinde mühendislik değişiklik emriyle yeni konfigürasyon yayımlanır; sahadaki kayıt dışı onarım, izlenebilirliği ve hava elverişliliğini yok eder.`,
    },
  ],
  quiz: [
    {
      q: 'Koaksiyel kablo ve 8 AWG güç teli içeren bir harness için NASA-STD-8739.4’e göre minimum bükülme yarıçapı kaç çap (OD) olmalıdır?',
      options: ['2× OD', '3× OD', '6× OD', '15× OD'],
      answer: 2,
      explain: 'Tablo 7-1’e göre koaksiyel veya 8 AWG ve daha kalın tel içeren harnesslarda minimum 6×OD, optimum 10×OD’dur. 3×OD yalnızca koaksiyelsiz ve 10 AWG ve daha ince tellerden oluşan demetler içindir.',
    },
    {
      q: 'Formboard (çivi tahtası) üretimde ne işe yarar?',
      options: [
        'Kabloların elektriksel testini otomatik yapar',
        'Harnessı gerçek boyut ve güzergâhıyla düz zeminde kurmaya yarayan şablonu sağlar',
        'Konnektör kontaklarının krimp ayarını belirler',
        'Yalnızca etiket yazdırmak için kullanılır',
      ],
      answer: 1,
      explain: 'Formboard, tellerin doğru boyda, doğru dallanma noktalarında ve doğru konnektör yönlerinde monte edilmesini sağlayan fiziksel üretim şablonudur.',
    },
  ],
};
