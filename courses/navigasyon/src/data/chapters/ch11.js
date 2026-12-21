export default {
  id: 11,
  number: '11',
  label: 'SENSÖR FÜZYONU',
  title: 'Füzyon: INS/GNSS/Baro/Manyetik',
  subtitle: 'Gevşek ve sıkı bağlı füzyondan ZUPT ve barometreye, faktör grafiği ve görsel atalet odometrisine: çoklu sensör sentezi.',
  accent: '#34d399',
  accent2: '#a78bfa',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Gevşek Bağlı Füzyon: En Sağlam İkili',
      narration: `Ataletsel navigasyon ve GNSS birbirini mükemmel tamamlar. Ataletsel sistem saniyede yüzlerce kez, yüksek frekanslı ve gürültüsüz kısa vadeli hareket bilgisi verir; ama zamanla sürüklenir. GNSS ise saniyede bir ile on kez güncellenir, mutlaktır ve hata biriktirmez; ama gürültülü, yavaş ve sinyal kesintilerine açıktır. Gevşek bağlı füzyonda GNSS alıcısı kendi konum ve hız çözümünü üretir, bu çözüm Kalman filtresine ölçüm olarak verilir. Filtre her atalet adımında tahmini ilerletir, GNSS geldiğinde düzeltir. Kovaryans eğrisi testere dişi gibi görünür: ölçümler arasında büyür, düzeltmede küçülür. Gevşek bağlama kurulumu kolaydır ve modülerdir; ancak alıcı en az dört uyduyla kendi çözümünü üretemezse füzyona hiçbir ölçüm veremez.`,
    },
    {
      id: 'ch11-s2',
      title: 'Sıkı Bağlı ve Derin Füzyon',
      narration: `Sıkı bağlı füzyonda GNSS alıcısının son konum çözümü beklenmez; uydulardan gelen ham sözde mesafeler ve Doppler ölçümleri doğrudan Kalman filtresinin ölçüm modeline girer. Böylece yalnızca üç uydu göründüğünde bile, ataletsel kestirimin yardımıyla saat sapması ve konum birlikte çözülebilir; kentsel kanyonlarda, ağaç altında veya takip sırasında filtre çalışmaya devam eder. Ayrıca uydu bazında ölçüm kalitesi, yükseklik açısı ve sinyal-gürültü oranı kullanılarak gürültülü veya yansımalı ölçümler aşağı ağırlıklandırılabilir. Sıkı bağlamanın durumu daha karmaşıktır ve alıcı ile filtre arasındaki zaman senkronizasyonu titizlik ister. Derin bağlama ise GNSS sinyalinin kendi takip döngülerine atalet bilgisi enjekte eder; zayıf sinyallerde ve karıştırma altında bile taşıyıcı takibini koruyarak daha da yüksek dayanıklılık sağlar.`,
    },
    {
      id: 'ch11-s3',
      title: 'Barometre, Manyetometre ve ZUPT',
      narration: `Her yardımcı sensör GNSS'in yerini doldurmaz ama belirli bir eksiğini kapatır. Barometre basınçla yükseklik arasındaki ilişkiyi kullanarak düşey konumda metre altı kısa vadeli bilgi verir; hava değişince saatler içinde onlarca metre kaydığı için mutlak referans olarak GNSS'e ihtiyaç duyar. Manyetometre baş açısını sıfır hızda bile sınırlar; ama demir aksam ve manyetik bozulmalar dikkatle kalibre edilmelidir. Yaya navigasyonunda kullanılan sıfır hız güncellemesi ise çok etkilidir: ayak yere bastığı anda hızın sıfır olduğu bilinir ve bu sanal ölçüm hız hatalarını ve biasları sıfıra çeker. Adım algılama ve yön entegrasyonuyla birlikte ZUPT, GNSS'siz kapalı alanlarda bile onlarca metre düzeyinde yaya konumu sağlar. Bu yardımcılar, filtrenin gözlemlenebilirliğini artırır ve sürüklenmeyi dengeler.`,
    },
    {
      id: 'ch11-s4',
      title: 'Faktör Grafikleri ve Modern Haritalama',
      narration: `Klasik Kalman filtresi problemi ileri doğru, tek bir geçmişle çözer; geçmiş bir hata sonradan fark edildiğinde onu geriye dönük düzeltmek kolay değildir. Faktör grafiği yaklaşımı ise bütün zaman adımlarını düğüm, sensör ölçümlerini ve hareket kısıtlarını kenar olarak gören bir grafik kurar. IMU ön entegrasyonu, iki düğüm arasındaki yüzlerce ölçümü tek bir göreli hareket kısıtına indirger. GNSS, harita, döngü kapama ve görsel eşleştirme gibi ölçümler grafiğe faktör olarak eklenir; amaç bütün düğümlerin tutarlılığını bozan hata karelerinin toplamını en aza indirmektir. Bu en iyileme Gauss-Newton veya Levenberg-Marquardt ile çözülür. Görsel atalet ve LiDAR atalet odometrisi, döngü kapamayla biriken sürüklenmeyi geriye dönük sıfırlar. Modern İHA, otonom araç ve haritalama sistemleri bu yüzden filtrelerden grafik tabanlı düzleştiricilere geçmektedir.`,
    },
  ],
  quiz: [
    {
      q: 'Gevşek bağlı INS/GNSS füzyonunun sıkı bağlıya göre en önemli sınırı nedir?',
      options: [
        'INS’yi hiç kullanamaz',
        'GNSS alıcısı kendi başına geçerli bir konum çözümü üretemezse (örneğin 4’ten az uydu) filtreye GNSS ölçümü veremez',
        'Yalnızca tek frekanslı GPS ile çalışır',
        'Kovaryans matrisi taşıyamaz',
      ],
      answer: 1,
      explain: 'Gevşek bağlamada GNSS alıcısının ürettiği konum/hız çözümü ölçüm olarak kullanılır. Sıkı bağlamada ise ham sözde mesafe ve Doppler ölçümleri doğrudan filtreye girer; 3 uyduyla bile INS desteğiyle çözüm sürdürülebilir.',
    },
    {
      q: 'ZUPT (sıfır hız güncellemesi) hangi durumda uygulanır ve ne sağlar?',
      options: [
        'Araç en yüksek hızdayken hızı sabitler',
        'Yaya ayağı yere bastığında hızın sıfır olduğu sanal ölçüm olarak verilir; hız ve bias hatalarını sınırlar',
        'Uydu sinyali kaybolduğunda konumu doğrudan uydudan alır',
        'Barometre basıncını kalibre eder',
      ],
      answer: 1,
      explain: 'ZUPT, duruş fazında gerçek hızın sıfır olduğunu bir ölçüm gibi kullanır (z = 0, v = 0). Bu, hız hatasını ve dolaylı olarak ivmeölçer biasını düzeltir; yaya atalet navigasyonunda sürüklenmeyi büyük ölçüde kontrol altına alır.',
    },
  ],
};
