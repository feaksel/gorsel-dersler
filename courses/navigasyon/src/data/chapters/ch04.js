export default {
  id: 4,
  number: '04',
  label: 'HATA ve KALİBRASYON',
  title: 'IMU Hataları ve Kalibrasyon',
  subtitle: 'Bias, ölçek faktörü, eksen kaçıklığı, sıcaklık, rastgele yürüyüş ve Allan varyansı: güvenilir bir IMU için hata bütçesi.',
  accent: '#fb923c',
  accent2: '#c084fc',
  lab: 'gyro',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Hata Bütçesi: Sistematik mi, Rastgele mi?',
      narration: `Bir IMU'nun hatasını anlamak için onu kaynaklarına ayırmak gerekir. Sistematik hatalar tekrarlanabilir: sabit bias, ölçek faktörü hatası, eksenler arası kaçıklık ve sıcaklıkla değişen kayma. Bunlar kalibrasyonla büyük ölçüde azaltılabilir. Rastgele hatalar ise her açılışta ve her örnekte farklıdır: beyaz gürültü, bias rastgele yürüyüşü ve bias kararsızlığı. Hata bütçesi kurulurken hangi hatanın konum üzerinde ne kadar büyüdüğüne bakılır: ivmeölçer biası entegrasyonda zamanın karesiyle, jiroskop biası ise yerçekimi yönünü bozarak yine zamanın karesiyle büyüyen bir konum hatasına dönüşür. Küçük bir açı hatası yerçekiminin yatay bileşenini doğurur; bir miligalin civarındaki ivme hatası bir saatte onlarca kilometreye varan bir sapma yaratabilir. Bu yüzden hata bütçesi, sensör seçiminin ilk adımıdır.`,
    },
    {
      id: 'ch04-s2',
      title: 'Gürültü ve Rastgele Yürüyüş: Allan Varyansı',
      narration: `Rastgele gürültüyü tek bir sayıyla tarif etmek yetmez; ölçümün farklı zaman ölçeklerinde nasıl davrandığına bakmak gerekir. Allan varyansı bunun standart aracıdır: veri, uzunluğu tau olan bloklara bölünür, ardışık blok ortalamalarının fark karelerinin yarısı hesaplanır. Logaritmik grafikte beyaz gürültü eksi yarım eğimle iner; yatay bölge bias kararsızlığını, artı yarım eğimle tırmanan bölge ise oran rastgele yürüyüşünü gösterir. Açısal rastgele yürüyüş, entegre açının standart sapmasının karekök zamanla büyüme katsayısıdır. Yarım derece bölü karekök saatlik bir sensör, bir saat sonra yarım derece, dört saat sonra bir derece belirsizlik verir. Allan eğrisi aynı zamanda sensörün hangi süre boyunca güvenle entegre edilebileceğini de söyler.`,
    },
    {
      id: 'ch04-s3',
      title: 'Sıcaklık, Ölçek Faktörü ve Açılış Kararlılığı',
      narration: `Bir IMU'yu masaya koyduğunuz anda verdiği değer, dakikalar sonra verdiğinden farklıdır. Farkın iki kaynağı vardır: açılışta çipin ısınmasıyla ortaya çıkan geçici bias kayması ve ölçüm eksenlerinin ideal ölçekten sapması. Ölçek faktörü hatası yüzde onda bir olan bir jiroskop, saniyede iki yüz derecelik bir dönüşte saniyede virgül iki derecelik hata üretir. Sıcaklık katsayısı, biasın derece başına kaç derece bölü saat kaydığını belirtir; bu yüzden birçok sistem açılışta birkaç saniye bekler ve sıcaklık ölçümüyle birlikte polinom düzeltmesi uygular. Laboratuvar koşullarında farklı sıcaklıklarda ölçüm alıp bias ve ölçek eğrilerini çıkarmak, arazide yapılacak en ucuz iyileştirmedir. Yüksek doğruluk isteyen sistemlerde sıcaklık kontrollü mahfazalar da kullanılır.`,
    },
    {
      id: 'ch04-s4',
      title: 'Altı Konum Kalibrasyonu ve Allan Analizi',
      narration: `İvmeölçer biasını ve ölçek faktörünü yalnızca masada dik tutarak bulmak mümkün değildir; çünkü yerçekiminin yalnızca bir bileşeni görülür. Altı konum kalibrasyonunda sensör kutu gibi sırayla altı yüzü üzerine konur; her yönde okunan değerler artı bir g ve eksi bir g referanslarıyla karşılaştırılarak eksen başına bias ve ölçek çözülür. Jiroskop için ise dönmeyen bir sistemde uzun süre veri toplanır; Allan varyansı ve ortalama çıkarılarak bias kararsızlığı ile rastgele yürüyüş katsayısı kestirilir. Kalibrasyon sabitleri katsayılara yazılır ve çalışma sırasında sıcaklıkla birlikte uygulanır. Bu adımlar, sonraki bölümlerdeki tutum ve Kalman filtrelerinin sağlıklı çalışması için sağlam bir zemin hazırlar; çünkü filtrenin varsaydığı gürültü modeli gerçek sensörle uyuşmazsa kestirim yanlı ya da aşırı özgüvenli olur.`,
    },
  ],
  quiz: [
    {
      q: 'Yüzde 0,1 ölçek faktörü hatası olan bir jiroskop 200 °/s dönüşte ne kadar hız hatası üretir?',
      options: ['0,02 °/s', '0,2 °/s', '2 °/s', '20 °/s'],
      answer: 1,
      explain: 'Ölçek hatası = 0,001 × 200 °/s = 0,2 °/s. Bu hata dönüş hızıyla orantılıdır; durgun hâlde görünmez, hareket sırasında entegre açıya eklenir.',
    },
    {
      q: 'ARW = 0,5 °/√h olan bir jiroskopta entegre açının 1σ belirsizliği 4 saat sonra kaç derecedir?',
      options: ['0,5°', '1,0°', '2,0°', '4,0°'],
      answer: 1,
      explain: 'σ_θ(t) = ARW · √t = 0,5 °/√h × √4 h = 0,5 × 2 = 1,0°. Rastgele yürüyüş zamanın kareköküyle büyür; bias gibi doğrusal değil.',
    },
  ],
};
