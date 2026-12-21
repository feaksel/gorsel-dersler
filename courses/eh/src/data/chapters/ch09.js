export default {
  id: 9,
  number: '09',
  label: 'TANIMA & YAPAY ÖĞRENME',
  title: 'Sinyal Tanıma ve Öğrenme',
  subtitle: 'Özellik çıkarımı, deinterleaving, kural tabanlıdan makine öğrenmesine sınıflandırma ve insan denetimi.',
  accent: '#ff5d73',
  accent2: '#7ee0ff',
  lab: 'rwr',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Özellik Çıkarımı ve Deinterleaving',
      narration: `Ham darbe akışı tek başına anlamlı değildir. Alıcı önce her darbeden özellik çıkarır: frekans, darbe genişliği, genlik, geliş yönü ve zaman damgası. Ardından aynı kaynağa ait darbeleri ayırmak için deinterleaving yapılır. Tekrarlama aralığı tutarlılığı, frekans kararlılığı ve tarama desenleri bu gruplamada ipucu olur. Bazı yayıcılar frekans atlar ya da PRI değiştirir; bu durumda basit gruplama yanılabilir ve birden çok hipotez birlikte izlenir. İyi bir özellik seti, sınıflandırmanın temelidir; yanlış veya eksik özellik sonraki bütün kararları bozar. Bu katman, ham ölçümlerden anlamlı bir tehdit resmi çıkarmanın ilk basamağıdır. Bu bölümde önce darbeleri kaynaklarına ayırmayı, sonra onları tanımayı öğreneceğiz. Gürültülü ortamda bu gruplama çoğu zaman olasılıksal yapılır.`,
    },
    {
      id: 'ch09-s2',
      title: 'Sınıflandırma: Kural Tabanlıdan Makine Öğrenmesine',
      narration: `Tanıma, çıkarılan özellik vektörünü bir sınıf etiketine bağlar. Geleneksel sistemler kural tabanlıdır: frekans aralığı şu, darbe genişliği bu ise sınıf budur. Bu yöntem şeffaftır ama gürültüye ve kaymalara karşı kırılgandır. Makine öğrenmesi, örneklerden karar sınırı öğrenir; destek vektör makineleri, karar ağaçları ve sinir ağları bu amaçla kullanılabilir. Ancak iyi sonuç için kaliteli ve dengeli veri gerekir. Eğitim verisinde olmayan bir yayıcı türü test sırasında gelirse model yanlış sınıfa zorlayabilir; buna dağılım dışı örnek denir. Aşırı öğrenme de modelin eğitim setini ezberleyip yeni örneklerde zayıf kalmasına yol açar. Bu yüzden belirsizlik tahmini ve insan denetimi kritik önemdedir. Modelin güvenini ölçmek, sınıf etiketinden en az onun kadar önemlidir.`,
    },
    {
      id: 'ch09-s3',
      title: 'Veri Kalitesi, Kaydırma ve Belirsizlik',
      narration: `Öğrenen sistemler laboratuvarda değil, gürültülü ve değişken bir spektrumda çalışır. Sıcaklık, nem, anten açısı ve alıcı kalibrasyonu ölçülen özellikleri kaydırabilir. Çok yollu yansıma ve eksik darbeler özellik uzayını bulanıklaştırır. Ayrıca etiketler her zaman doğru olmayabilir; iki benzer yayıcı aynı sınıfa yazılabilir. İyi bir değerlendirme yalnızca doğruluk oranına değil, karışıklık matrisine, sınıf başına performansa ve güven aralığına bakar. Sınıf dengesizliği varsa yüksek doğruluk yanıltıcı olabilir; küçük sınıfın hatası büyük sorun yaratır. Modelin ne zaman emin olmadığını bilmesi, yanlış bir teşhisi kabul etmekten daha değerlidir. Bu bölümde sınıflandırma kararlarının nasıl denetleneceğini ve sınırlarının nasıl görüleceğini tartışacağız. Böylece hangi hatanın kabul edilebilir olduğu önceden tanımlanabilir. Veri temizliği de bu sürecin parçasıdır.`,
    },
    {
      id: 'ch09-s4',
      title: 'Otonom EH ve İnsan Denetimi',
      narration: `Elektronik harp saniyeler hatta milisaniyeler içinde karar gerektirir. Bu yüzden sensörden karar vericiye giden döngünün hızlandırılması için otonomi ve bilişsel yöntemler araştırılır. Sistem dinler, öğrenir, deneyimler ve stratejisini günceller; fakat her otonom karar bir risk taşır. Yanlış sınıflandırma dost bir yayını karıştırmaya, yanlış bir aldatma ise kaynak kaybına yol açabilir. Bu nedenle açık literatürde insan denetimi, açıklanabilirlik, test ve doğrulama ile yetki sınırları öne çıkar. Otonom bir sistemin ne yapabileceğini ve ne yapamayacağını tasarım aşamasında tanımlamak, sonradan hata ayıklamaktan çok daha güvenlidir. Güvenli geri çekilme ve manuel devralma mekanizmaları da bu tasarımın parçası olmalıdır. Böylece hız kazanılırken sorumluluk zinciri korunmuş olur. Bu denge, sistemin güvenilirliğini belirler.`,
    },
  ],
  quiz: [
    {
      q: 'Deinterleaving işlemi radar ikaz alıcısında ne yapar?',
      options: [
        'Karışık gelen darbe akışını, PRI/frekans/yön tutarlılığına göre farklı kaynak yayıcılara ait gruplara ayırır',
        'Antenin yönünü fiziksel olarak döndürür',
        'Radarın tepe gücünü ölçer',
        'Karıştırma sinyalini güçlendirir',
      ],
      answer: 0,
      explain: 'Deinterleaving, iç içe geçmiş darbe trenlerini kaynaklarına göre ayırma problemidir. Tekrarlama aralığı (PRI), taşıyıcı frekans ve geliş yönü gibi özelliklerin zaman içindeki tutarlılığı kullanılarak darbeler yayıcı gruplarına ayrılır.',
    },
    {
      q: 'Bir sınıflandırma modelinin eğitim verisinde hiç görmediği yeni bir yayıcı türüyle karşılaşmasına ne denir?',
      options: [
        'Aşırı öğrenme (overfitting)',
        'Dağılım dışı (out-of-distribution) örnek',
        'Niceleme gürültüsü',
        'Çok yollu yansıma',
      ],
      answer: 1,
      explain: 'Eğitim dağılımının dışında kalan örneklerde model genellikle fazla güvenle yanlış sınıflandırma yapabilir. Belirsizlik tahmini, ret mekanizması ve insan denetimi bu riski azaltır.',
    },
  ],
};
