export default {
  id: 5,
  number: '05',
  label: 'AÇISAL HATA & ÇAPRAZ MENZİL',
  title: 'Açısal Belirsizlik ve Çapraz Menzil',
  subtitle: 'Miliradyan kuralı, R·σ_θ büyümesi, polar-Kartezyen elipsoid geometrisi ve monopulse SNR bağlantısı.',
  accent: '#f59e0b',
  accent2: '#38bdf8',
  lab: 'crossrange',
  labLabel: 'Çapraz Menzil & AESA',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Derece, Miliderece ve Altın Miliradyan Kuralı',
      narration: `Açısal hataları konuşurken radyan ile derece arasındaki geçişi saniyeler içinde yapabilmek mühendise büyük hız kazandırır. Bir radyan yaklaşık elli yedi virgül üç derecedir. Bunu bine böldüğünüzde bir miliradyan elde edersiniz ve miliradyanın olağanüstü bir pratik anlamı vardır: bir miliradyanlık açı hatası, bir kilometre mesafede tam bir metre çapraz kayma yaratır! Bir derece yaklaşık on yedi virgül kırk beş miliradyandır; yani sıfır virgül bir derecelik, diğer deyişle yüz miliderecelik bir açı hatası bir virgül yetmiş beş miliradyana denktir. Sahada miliderece ile miliradyanı karıştırmak elli yedi katlık bir felakete yol açar; bu yüzden tüm hesaplarda birimleri açıkça yazarız. Bu oran sayesinde herhangi bir radar şartnamesini okur okumaz metre karşılığını zihninizde canlandırabilirsiniz.`,
    },
    {
      id: 'ch05-s2',
      title: 'Çapraz Menzil Büyümesi: R Çarpı Sigma Teta',
      narration: `Menzil hatası mesafeden büyük ölçüde bağımsız kalabilir; on kilometrede de altmış kilometrede de örneğin on beş metre olabilir. Oysa açısal hatanın metreye dönüşümü menzil ile doğrusal olarak büyür: sigma çapraz eşittir menzil R çarpı açısal standart sapma sigma teta. İki miliradyanlık açısal doğruluğa sahip bir sensör düşünün. On kilometrede çapraz menzil hatası yalnızca yirmi metredir. Aynı sensör altmış kilometrede tam yüz yirmi metre, yüz kilometrede ise iki yüz metre çapraz belirsizlik üretir! Üç sigma zarfı yüz kilometrede altı yüz metreye, yani altı futbol sahası genişliğine ulaşır. Bu yüzden uzun menzilli algılamada hata bütçesinin tartışmasız kralı neredeyse her zaman menzil değil, açısal belirsizliktir.`,
    },
    {
      id: 'ch05-s3',
      title: 'Polardan Kartezyene: Krep ve Puro Elipsoidleri',
      narration: `Radarlar dünyayı kutupsal koordinatlarda, yani menzil, yanca ve yükseliş açısıyla ölçer; ama takip filtreleri ve platformlar çoğunlukla Kartezyen x, y, z eksenlerinde çalışır. Kutupsal kovaryansı Kartezyen uzaya taşırken Jakobiyen matrisi devreye girer ve ortaya çarpıcı bir geometri çıkar. Kısa menzilde menzil ve çapraz hatalar birbirine yakın olduğundan elipsoid küreye benzer. Mesafe uzadıkça menzil ekseni ince kalırken yanca ve yükseliş eksenleri menzille orantılı olarak şişer; belirsizlik bulutu görüş hattına dik dev bir krep veya yassı disk şeklini alır. Kırk beş derecelik bir bakış açısında Kartezyen x ve y hataları arasında eksi doksan sekiz yüzdelik güçlü korelasyon doğar. Hata elipsini yanlışlıkla izotropik daire sanmak, çapraz yöndeki gerçek riski ağır biçimde gizler.`,
    },
    {
      id: 'ch05-s4',
      title: 'Hüzme Genişliği, Monopulse ve SNR',
      narration: `Peki bir radarın açısal sigmasını fiziksel olarak ne belirler? İki temel nicelik: antenin üç desibel hüzme genişliği ve hedeften dönen sinyal-gürültü oranı. Monopulse radarlarda hedef aynı anda toplam ve fark kanallarıyla karşılaştırılır; böylece hüzme genişliğinin çok küçük bir kesrine kadar açı kestirimi yapılabilir. Teorik termal gürültü sınırı, açısal standart sapmanın hüzme genişliği bölü monopulse eğimi çarpı karekök iki SNR olduğunu söyler. Örneğin iki derecelik hüzmeye ve on altı desibel SNR'a sahip bir radar, kabaca hüzmenin onda birinin altına inebilir. Daha büyük anten açıklığı hüzmeyi daraltarak açısal doğruluğu doğrudan iyileştirir. Ancak unutmayın: SNR ne kadar yükselirse yükselsin, anten kalibrasyon artığı ve radom kırılması alt sınırı, yani açısal tabanı belirler.`,
    },
  ],
  quiz: [
    {
      q: 'Açısal hatası 1σ = 2 mrad olan bir radar, R = 60 km mesafedeki hedefte kaç metre çapraz menzil belirsizliği (1σ) üretir?',
      options: ['12 m', '60 m', '120 m', '360 m'],
      answer: 2,
      explain: 'σ_çapraz = R · σ_θ = 60.000 m × 0,002 rad = 120 m. (Altın kural: 1 mrad = 1 m/km → 2 mrad × 60 km = 120 m.)',
    },
    {
      q: 'Menzil hatası sabit 15 m, açısal hatası 2,5 mrad olan bir radarın 80 km mesafedeki 3B belirsizlik elipsoidi nasıl bir şekil alır?',
      options: [
        'Kusursuz bir küre',
        'Görüş hattı boyunca uzun bir iğne',
        'Görüş hattı boyunca ince (15 m), çapraz düzlemde geniş (200 m) yassı bir disk/krep',
        'Yalnızca dikey eksende sıfır kalınlıklı bir çizgi',
      ],
      answer: 2,
      explain: '80 km’de çapraz menzil 1σ = 80 × 2,5 = 200 m iken menzil 1σ = 15 m kalır; elipsoid görüş hattına dik yönde çok genişleyen yassı bir disk şeklindedir.',
    },
  ],
};
