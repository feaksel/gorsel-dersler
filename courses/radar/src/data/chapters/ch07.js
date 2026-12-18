export default {
  id: 7,
  number: '07',
  label: 'GEMİDE RADAR',
  title: 'Denizlerin Dijital Gözleri',
  subtitle: 'Ufuk bir duvardır; gemi radarı bu duvarın önünde, üstünde ve ötesinde görev paylaşımı yapan bir sensör ekosistemidir.',
  accent: '#2dd4bf',
  accent2: '#60a5fa',
  lab: 'naval',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Ufuk Bir Duvardır',
      narration: `Bir gemi radarı çok güçlü olsa bile denizin eğriliği karşısında çaresizdir. Dünya'nın yüzeyi kavisli olduğu için radar ışını ufkun altına inemez; hedef ancak iki ufkun birbirini gördüğü yüksekliğe çıktığında görünür. Standart atmosfer kırılmasıyla yaklaşık menzil, dört virgül on iki çarpı radar yüksekliğinin karekökü artı hedef yüksekliğinin karekökü kilometredir. Otuz metre yükseklikteki bir direğin ufku yaklaşık yirmi iki kilometredir; on metrede uçan bir seyir füzesi, yükseklik farkından dolayı ancak otuz beş kilometre civarına kadar görülebilir. Aynı direk on bin metredeki bir uçağı dört yüz kilometreden fazla uzakta görebilir. Bu yüzden ufuk, deniz hava savunmasının en temel kısıtıdır.`,
    },
    {
      id: 'ch07-s2',
      title: 'Gemi Radar Süiti: Kim Neye Bakar?',
      narration: `Bir savaş gemisinin radarı tek bir cihaz değildir; görevlerine göre uzmanlaşmış bir sensör ailesidir. Uzun menzilli hacim araması için S veya L bandında dönen ya da dört yüzeyli büyük bir arama radarı vardır. Ufka ve deniz yüzeyine bakan X-bandı bir başka radar, alçak ve küçük hedefleri yakalar. Çok fonksiyonlu AESA, aynı anda hem arama yapar hem de yüzlerce hedefi hassas izler. Atış kontrol radarı, seçilen hedefe kilitlenip top veya füze için miliradyan mertebesinde açı ve hız verisi üretir. Aydınlatma radarı, yarı aktif füzelerin hedefe kilitlenmesi için sürekli dalga gönderir. Bütün bunlara dostu düşmandan ayıran IFF, elektronik destek sistemleri ve elektro-optik sensörler eklenir. Bu izleri tek bir hava resminde birleştiren savaş yönetim sistemi ise geminin beynidir.`,
    },
    {
      id: 'ch07-s3',
      title: 'Deniz Clutter’ı ve Alçak İrtifa',
      narration: `Deniz radarının en zor sınavı, ufkun hemen üzerinde alçaktan gelen bir füzedir. Deniz yüzeyi radara çok yakın olduğu için gelen yansıma ile denizden sıçrayan yansıma anten üzerinde girişim yapar; buna çok yollu lob oluşması denir. Bazı açılarda hedef görünür, hemen yanındaki açılarda kaybolur. Ayrıca dalga tepelerinden gelen clutter, küçük hedefin yankısını gölgede bırakır. Bu yüzden alçak irtifa hedeflerine karşı yüksek çözünürlüklü darbeler, dar hüzme, Doppler işleme ve CFAR birlikte kullanılır. Yüksek PRF ve uzun bakış süresi hedefin Doppler'ini görünür kılar; frekans çeşitlemesi ise çok yollu sönümlenmeye karşı direnç sağlar. Denizde radar yapmak, fizikle güreşmektir.`,
    },
    {
      id: 'ch07-s4',
      title: 'Dönen Yüz mü, Dört Sabit Yüz mü?',
      narration: `Gemi radarlarında iki temel mimari yarışır. Dönen anten tek bir yüzü üç yüz altmış derece çevirir; avantajı daha az modül, daha düşük maliyet ve daha küçük güç ihtiyacıdır. Ancak aynı yöne saniyede ancak birkaç kez bakabilir. Dört sabit yüzeyli AESA ise gemi çevresini üç yüz altmış derece kesintisiz kapatır; her yüz yaklaşık doksan dereceye bakar ve hüzmesini elektronik olarak tarar. Aynı hedefe çok daha sık dönebilir, aynı anda arama yaparken takip edebilir ve ateş kontrolüne veri verebilir. Bedeli dört kat daha fazla modül, daha yüksek güç, soğutma ve ağırlıktır. Üstelik dört büyük yüzey gemiye aerodinamik direnç ve radar kesit alanı ekler. Bu yüzden uzun menzilli arama için dönen büyük antenler hâlâ caziptir; kısa reaksiyon süresi ve çoklu görev gerektiren yerlerde ise sabit yüzeyler kazanır.`,
    },
    {
      id: 'ch07-s5',
      title: 'Dünya Deniz Radarlarına Bakış',
      narration: `Deniz radarları dünyasında iki büyük ekol görürüz. Amerika'nın Aegis sisteminde uzun yıllar S-bandı dört sabit yüzeyli pasif faz dizili SPY-1 ailesi kullanıldı; yeni nesil SPY-6 ise aynı mimariyi aktif modüler bloklarla ve çok daha yüksek hassasiyetle yeniden inşa ediyor. İngiltere'nin Type 45 muhriplerinde S-bandı çift yüzeyli dönen Sampson, Fransa ve İtalya'nın Horizon gemilerinde C-bandı dönen EMPAR, yeni nesil Sea Fire'da ise tam sayısal S-bandı sabit yüzeyler bulunur. İsrail'in MF-STAR'ı, Hollanda ve Almanya hattının APAR'ı, Thales'in NS serisi ve Leonardo'nun Kronos ailesi, Çin'in Type 346 radarları ve ülkemizin CENK, ÇAFRAD, AKREP ailesi aynı soruya farklı cevaplar verir: hangi bant, kaç yüz, ne kadar güç, ne kadar zekâ?`,
    },
  ],
  quiz: [
    {
      q: '30 m yükseklikteki bir gemi direği ile 10 m irtifada uçan bir hedef arasındaki radar ufku yaklaşık ne kadardır?',
      options: ['22 km', '36 km', '43 km', '130 km'],
      answer: 1,
      explain: 'd ≈ 4,12(√h_radar + √h_hedef) km = 4,12(√30 + √10) ≈ 4,12(5,48 + 3,16) ≈ 35,6 km. Yalnızca geminin kendi ufku 22,6 km’dir; hedef yüksekliği menzili uzatır.',
    },
    {
      q: 'Dört sabit yüzeyli AESA’nın dönen tek yüzeyli radara göre başlıca avantajı ve bedeli hangisidir?',
      options: [
        'Daha düşük maliyet; bedeli daha yavaş güncelleme',
        'Daha sık hedef güncellemesi ve eşzamanlı çoklu görev; bedeli daha fazla modül, güç, soğutma ve ağırlık',
        'Daha uzun dalga boyu; bedeli daha büyük anten',
        'Daha az elektronik harp direnci; bedeli daha yüksek çözünürlük',
      ],
      answer: 1,
      explain: 'Dört yüzey 360°’yi kesintisiz kapatır ve her yüz elektronik tarandığı için arama, takip ve güdüm iç içe yapılabilir. Bunun karşılığında dört kat modül, yüksek güç/ısı yönetimi ve gemi üst yapısında daha fazla hacim gerekir.',
    },
  ],
};
