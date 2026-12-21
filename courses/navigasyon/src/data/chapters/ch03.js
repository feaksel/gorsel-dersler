export default {
  id: 3,
  number: '03',
  label: 'ATALET SENSÖRLERİ',
  title: 'İvmeölçer ve Jiroskop',
  subtitle: 'MEMS yapılarından özgül kuvvete, açısal hız entegrasyonundan bias ve gürültüye: atalet navigasyonunun duyu organları.',
  accent: '#c084fc',
  accent2: '#34d399',
  lab: 'gyro',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'MEMS: Silikondan Duyu Organlarına',
      narration: `Modern atalet sensörleri, bir kredi kartından küçük silikon çiplerde mekanik hareketi elektriğe çevirir. İvmeölçerde sismik kütle, yaylar üzerinde asılıdır ve ivme onu yerinden oynattığında tarak biçimli kapasitörlerin arasındaki mesafe değişir; değişim kapasite, sonra gerilim olur. Jiroskopta ise titreyen bir kütle, döndüğünde Coriolis kuvvetiyle dik yönde sapar ve bu sapma açısal hızı verir. Üç eksenli bir IMU, üç ivmeölçer ve üç jiroskobu tek pakette birleştirir; manyetometre eklendiğinde dokuz eksenli sensör olur. Mikroelektromekanik sistemlerin küçük boyutu, düşük maliyeti ve düşük gücü, navigasyonu laboratuvarlardan cebe taşıdı. Ama bu küçük kütleler, gürültü ve sıcaklığa karşı da hassastır.`,
    },
    {
      id: 'ch03-s2',
      title: 'İvmeölçer: Yerçekimini Ölçmek',
      narration: `İvmeölçer hızı ya da konumu değil, özgül kuvveti ölçer. Durgun bir masa üstündeki sensör, yerçekimine karşı destek kuvvetini hissettiği için yaklaşık bir g yerçekimi ivmesi okur; serbest düşen bir asansörde ise sıfır görür. Bu ayrım navigasyonun en sık karıştırılan noktasıdır. z ekseni aşağı olan bir gövdede durgun okuma eksi g'dir; buradan roll ve pitch açıları yerçekimi vektörünün yönünden hesaplanabilir. Ancak araç hızlandığında ya da döndüğünde ölçüme merkezcil ivme ve titreşim karışır; ivmeölçer tek başına hem yerçekimini hem hareket ivmesini ayırt edemez. Bu yüzden tilt kestirimi için jiroskopla birleştirilir, uzun süreli yönelim için de manyetometre ve uydu çözümlerinden destek alınır.`,
    },
    {
      id: 'ch03-s3',
      title: 'Jiroskop: Açısal Hızı Entegre Etmek',
      narration: `Jiroskop bir açıyı doğrudan ölçmez; gövdenin üç ekseni etrafındaki açısal hızını, saniyede radyan ya da derece cinsinden ölçer. Açıyı bulmak için ölçüm zamanla entegre edilir: küçük açı değişimi açısal hız çarpı zaman adımıdır. Saniyede yüz örnek alan bir sensör, bir saniyelik dönüşü yüz küçük yamukla toplayarak izler. Bu yöntem kısa vadede son derece hassastır; ama her örnekteki küçük sabit sapma, yani bias, toplanarak büyür. Bir derece bölü saatlik bir sapma, bir saatlik entegrasyondan sonra bir derecelik yön hatası demektir. Dahası, sıcaklık değişimi ve gürültü bu sapmayı zamanla değiştirir. Bu nedenle jiroskop entegrasyonu her zaman bir referans ölçümle desteklenmek zorundadır.`,
    },
    {
      id: 'ch03-s4',
      title: 'Bias, Ölçek Faktörü ve Gürültü',
      narration: `Gerçek bir jiroskobun ölçüm modeli tek bir katsayıdan ibaret değildir: ölçülen değer, gerçek açısal hızın ölçek faktörüyle çarpımına, sabit bir sapma, eksen kaçıklığı ve rastgele gürültü eklenmiş hâlidir. Bias sıcaklıkla değişir, açılışta oturana kadar kayar; ölçek faktörü hatası ise yalnızca dönüş varken ortaya çıkar. Gürültünün iki temel ölçüsü vardır: açısal rastgele yürüyüş, kısaca ARW, gürültünün karekök zamanla büyümesini belirtir ve derece bölü karekök saat birimiyle verilir; bias kararsızlığı ise Allan varyansı eğrisinin düz bölgesinden okunur. Bir derece bölü saat, saniyede yaklaşık 4,85 mikroradyan demektir. Bu birimleri doğru çevirmek, veri sayfası okumaktan tasarıma geçişin ilk şartıdır.`,
    },
    {
      id: 'ch03-s5',
      title: 'Entegrasyon ve Sürüklenme',
      narration: `Jiroskop verisini toplamak kolay görünür: her adımda açısal hızı zaman adımıyla çarpıp önceki açıya ekleyin. Eğer ölçüm mükemmel olsaydı, sonuç gerçek dönüşü birebir verirdi. Ama ölçümde bir derece bölü saatlik bir sapma varsa, açı hatası her saat bir derece büyür; on derece bölü saatlik sapmada bir derecelik hata yalnızca altı dakikada oluşur. Gürültü ise sıfır ortalamalı olsa bile karekök zamanla büyüyen bir belirsizlik yaratır: yarım derece bölü karekök saatlik ARW, dört saatte bir derecelik standart sapmaya ulaşır. Bu yüzden gyro entegrasyonu tek başına konum için kullanılmaz. Çözüm ya durgun anlarda biası kestirmek, ya manyetometre ve ivmeölçerle kısa vadeli sapmayı düzeltmek, ya da GNSS ve yıldız izleyici gibi mutlak referanslarla hatayı sınırlamaktır.`,
    },
  ],
  quiz: [
    {
      q: 'Durgun hâldeki bir ivmeölçer neden sıfır yerine yaklaşık 1 g okur?',
      options: [
        'İçindeki kütle yerçekimiyle birlikte serbest düşer',
        'Sensör yerçekimine karşı destek kuvvetini, yani özgül kuvveti hisseder',
        'Sensör yalnızca hareket ivmesini ölçer, yerçekimini algılamaz',
        'Sıcaklık biası her zaman 1 g kadardır',
      ],
      answer: 1,
      explain: 'İvmeölçer özgül kuvveti yani a − g’yi ölçer. Durgun bir masada a = 0 olduğundan okuma −g’ye karşılık gelen yukarı yönlü 1 g’lik destek kuvvetidir; serbest düşüşte okuma sıfırdır.',
    },
    {
      q: '10 °/h sabit jiroskop biası ile entegrasyonda açı hatası ne kadar sürede 1°’ye ulaşır?',
      options: ['6 dakika', '1 saat', '6 saat', '36 saniye'],
      answer: 0,
      explain: 'Δθ = b·t; 10 °/h = 10/60 °/dk = 1/6 °/dk. 1° için t = 1 / (1/6) = 6 dakika gerekir. 1 °/h biası olsaydı süre 1 saat olurdu.',
    },
  ],
};
