export default {
  id: 7,
  number: '07',
  label: 'PCB TASARIMI',
  title: "PCB'de EMC",
  subtitle: 'Dönüş yolu, katman yığını, referans düzlemleri, decoupling, saat sinyalleri, 3W kuralı, 20H kuralı ve kenar ışıması.',
  accent: '#ff7a59',
  accent2: '#c084fc',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Dönüş Yolu: Akım Nereden Döner?',
      narration: `Bir izden akan akım, kaynağına mutlaka bir yoldan geri dönmek zorundadır. Doğru akımda ve düşük frekansta en düşük dirençli yolu, yani en kısa yolu seçer. Yüksek frekansta ise en düşük endüktanslı yolu seçer ve bu yol genellikle sinyal izinin hemen altındaki referans düzleminden geçer. Eğer toprak düzlemini bir yarıkla keserseniz, dönüş akımı bu boşluğun etrafından dolaşmak zorunda kalır; halka alanı büyür, empedans artar, ışıma ve karışma çoğalır. Bu yüzden yüksek hızlı izlerin altındaki referans düzlemi kesintisiz olmalı, katman geçişlerinde ise dönüş akımına yakın bir toprak viası bırakılmalıdır. Katman değiştiren bir iz, dönüş akımını da yanında taşımak zorundadır; sinyal viasının hemen yanına konan bir toprak viası bu geçişi kısa ve düşük endüktanslı yapar.`,
    },
    {
      id: 'ch07-s2',
      title: 'Katman Yığını ve Referans Düzlemleri',
      narration: `İki katmanlı bir kartta tüm dönüş akımları sınırlı sayıda yoldan geçmek zorunda kalır; bu yüzden dört katmanlı yığın EMC için büyük bir sıçrama sağlar. Sık kullanılan yığın sinyal, toprak, güç ve sinyal sırasıdır: her sinyal katmanı bir düzleme komşudur ve dönüş akımı hemen yanındaki düzlemde akar. Yığının dış katmanlarında mikroşerit, iç katmanlarda şerit hat oluşur; şerit hatlar daha iyi ekranlanır. Güç düzlemini kart kenarından dielektrik kalınlığının yirmi katı kadar içeri çekmek, kenardan dışarı sızan alanı azaltır. Kart kenarı boyunca toprak dikiş viası dizilerek iki toprak düzlemi kenarda birbirine dikilir ve kenar ışıması sınırlanır. Konnektörler kenara yakın ve dönüş bağlantısı kısa yerleştirilir.`,
    },
    {
      id: 'ch07-s3',
      title: 'Decoupling ve Güç Dağıtımı',
      narration: `Bir entegrenin anahtarlama anında çektiği kısa süreli akım, besleme düzleminden hemen karşılanmazsa gerilim çöker ve gürültü bütün karta yayılır. Decoupling kapasitörü bu akımı yerinde depolar, ama yalnızca bağlantı halkası yeterince küçükse. Kapasitörün lehim pedleri, viası ve düzleme inişi ek endüktans katar; birkaç milimetrelik gereksiz iz, kapasitörün yüksek frekans performansını siler. Bu yüzden kapasitörü mümkün olduğunca pine yakın koymak, viası doğrudan pede indirmek ve toprak dönüşünü kısa tutmak gerekir. Farklı değerlerdeki kapasitörler farklı frekans bölgelerini hedefler; ferrit boncuk ise güç rayları arasında yüksek frekanslı gürültüyü ayırır. Analog, dijital ve RF bölümleri düzlem üzerinde ayrı bölgelerde tutulur.`,
    },
    {
      id: 'ch07-s4',
      title: 'Saat Sinyalleri, 3W ve Kenar Işıması',
      narration: `Saat sinyalleri EMC'nin en inatçı kaynaklarındandır; çünkü keskin kenarları yüzlerce harmonik üretir ve bu harmonikler kart üzerindeki her izi antene çevirebilir. Saat izlerini kısa tutmak, bir düzlem üzerinde yürütmek, kenarlardan ve konnektörlerden uzaklaştırmak ve kaynak ucuna seri sonlandırma direnci eklemek temel önlemlerdir. Komşu izler arasındaki karışmayı azaltmak için 3W kuralı kullanılır: iz merkezleri arasındaki mesafe iz genişliğinin en az üç katı olmalıdır. Yüksek hızlı çiftler diferansiyel olarak, eşit uzunlukta ve düzlem referansı korunarak döşenir. Kristal ve osilatör çevresi koruma toprağıyla çerçevelenir ve altına başka izlerin geçmesine izin verilmez. Yayılı spektrum saati harmoniklerin tepe enerjisini birkaç kanala yayarak tepe ölçümünü düşürebilir; ancak komşu bantlarda gürültü tabanını yükselttiği için her sistemde uygun olmayabilir.`,
    },
  ],
  quiz: [
    {
      q: 'Yüksek hızlı bir sinyal izinin altındaki toprak düzlemi bir yarıkla kesilirse en önemli sonuç ne olur?',
      options: [
        'Dönüş akımı yarığın etrafından dolaşır; halka alanı ve endüktans büyür, ışıma ve karışma artar',
        'Sinyal hızı iki katına çıkar',
        'Yarık elektrik alanını tamamen engeller',
        'Toprak düzlemi yarıktan sonra gereksiz hale gelir',
      ],
      answer: 0,
      explain: 'Yüksek frekanslı dönüş akımı izin hemen altından akmak ister. Yarık bu yolu kesince akım detour yapar; döngü alanı ve endüktans büyür, empedans süreksizliği oluşur ve gürültü hem ışır hem de komşu izlere karışır.',
    },
    {
      q: 'PCB yerleşiminde “3W kuralı” hangi amacı taşır?',
      options: [
        'Güç tüketimini üç kat azaltmak',
        'Komşu izler arasındaki kapasitif ve endüktif karışmayı (crosstalk) azaltmak için iz aralığını iz genişliğinin en az üç katı yapmak',
        'Kartın üç kat daha kalın olmasını sağlamak',
        'Saat frekansını üçe bölmek',
      ],
      answer: 1,
      explain: 'İzler arasındaki mesafe arttıkça karşılıklı kapasite ve endüktans hızla düşer. 3W kuralı (merkezden merkeze mesafe ≥ 3× iz genişliği) karışmayı yaklaşık %70 azaltır; kritik hatlarda 10W’a kadar çıkılabilir.',
    },
  ],
};
