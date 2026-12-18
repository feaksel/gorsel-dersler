export default {
  id: 2,
  number: '02',
  label: 'MALZEME',
  title: 'İletkenler ve Yalıtım',
  subtitle: 'Bakır alaşımından floropolimer yalıtıma, AWG’den alev ve gaz çıkışı testlerine: doğru teli seçmek.',
  accent: '#f59e0b',
  accent2: '#a78bfa',
  lab: null,
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Bakır ve Kaplamaları',
      narration: `Bakır, mükemmel iletkenliği ve şekillendirilebilirliğiyle kablajın temel taşıdır. Ancak saf bakırın yüzeyi oksitlenir, yüksek sıcaklıkta yumuşar ve ince kesitlerde yorulmaya açıktır. Bu yüzden iletkenler genellikle kalay, gümüş veya nikel ile kaplanır. Kalay kaplama yüz elli derece sınıfı için ekonomiktir; gümüş, iki yüz dereceye kadar düşük temas direnci ve iyi lehimlenebilirlik sağlar; nikel ise iki yüz altmış dereceye varan sıcaklıklarda oksidasyona ve aşınmaya karşı dayanıklıdır. İnce sinyal kablolarında ve titreşimli yerlerde yüksek mukavemetli bakır alaşımı tercih edilir. Kaplama seçimi yalnızca sıcaklıkla değil, kullanılan konnektör kontağı ve krimp prosesiyle de uyumlu olmak zorundadır.`,
    },
    {
      id: 'ch02-s2',
      title: 'AWG, Kesit ve Akım',
      narration: `Amerikan kablo standardı AWG'de numara küçüldükçe iletken kalınlaşır. Her üç numara yaklaşık iki kat kesit, her on numara ise yaklaşık on kat kesit demektir. Yirmi sekiz AWG ince bir sensör teli iken, sekiz AWG bir güç dağıtım kablosudur. Doğru kesiti bulmak iki hesabın buluşmasıdır: birincisi izin verilen sıcaklık artışını aşmamak, ikincisi yükün ucunda yeterli gerilimi korumaktır. Uçakta yükseklik arttıkça hava yoğunluğu düştüğü için soğutma azalır; demette teller birbirini ısıttığı için akım taşıma kapasitesi düşer. Bu nedenle serbest havadaki akım değeri, demet, irtifa ve ortam sıcaklığına göre ayrıca derate edilmelidir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Yalıtım Aileleri',
      narration: `Yalıtım, iletkeni yalnızca elektriksel olarak yalıtmaz; aynı zamanda aşınma, alev, sıcaklık, nem ve kimyasallara karşı korur. Havacılıkta floropolimer ailesi öne çıkar: PTFE yüksek sıcaklığa ve kimyasala dayanıklıdır; ETFE daha esnek ve aşınmaya dirençlidir; ışınla çapraz bağlanmış ETFE ise yüz elli ila iki yüz derece sınıfında ince cidarlı, hafif kablolar sağlar. Poliimid film, yani Kapton, hafifliği ve ince et kalınlığıyla bir dönem yaygın kullanıldı; ancak nemli ortamda ark izi denilen sinsi bir bozulmaya duyarlı olduğu anlaşıldı. Bugün AS22759 ve benzeri ailelerde sıcaklık, gerilim, ağırlık ve aşınma dengesine göre seçim yapılır.`,
    },
    {
      id: 'ch02-s4',
      title: 'Alev, Duman, Toksisite, Gaz',
      narration: `Havada uçan bir sistemde malzeme seçimi yalnızca elektriksel değildir. Kablo yalıtımı, kılıflar, ısı ile büzüşen borular, bağlar ve etiketler alev yayılımı, duman yoğunluğu ve toksik gaz salınımı açısından test edilmelidir. Ticari uçaklarda FAR 25.853 ve ilgili testler; askeri ve uzay sistemlerinde ek gereklilikler devreye girer. Uzayda ise vakum altında malzemeden gaz çıkışı kritik bir sorundur: ASTM E595 testi toplam kütle kaybını ve yoğuşabilen uçucu maddeleri ölçer. Genel kabul eşiği yüzde bir TML ve yüzde onda bir CVCM'dir. Bir kablo, görev süresi boyunca optik bir merceği veya güneş panelini kirletme riski taşıyorsa, en iyi elektriksel performans bile yeterli değildir.`,
    },
  ],
  quiz: [
    {
      q: 'Aynı iletken kesiti için AWG numarası küçüldükçe ne olur?',
      options: ['İletken incelir', 'İletken kalınlaşır ve akım taşıma kapasitesi artar', 'Yalıtım sıcaklık sınıfı düşer', 'Empedans her zaman sıfırlanır'],
      answer: 1,
      explain: 'AWG numarası küçüldükçe kesit büyür. Örneğin 8 AWG, 22 AWG’den çok daha kalındır ve daha yüksek akım taşıyabilir.',
    },
    {
      q: 'Uzay uygulamalarında malzeme seçiminde ASTM E595 testi neden önemlidir?',
      options: [
        'Mekanik çekme dayanımını ölçtüğü için',
        'Vakumda kütle kaybı ve yoğuşabilen uçucu maddeleri ölçerek optik/sensör kirlenmesini değerlendirdiği için',
        'İletkenin iletkenliğini ölçtüğü için',
        'Yalnızca renk ve etiket dayanıklılığını belirlediği için',
      ],
      answer: 1,
      explain: 'ASTM E595, 125 °C ve vakum altında TML ve CVCM’yi ölçer. Yaygın tarama eşikleri TML ≤ %1,0 ve CVCM ≤ %0,10’dur; kritik yüzeylerde daha sıkı sınırlar istenebilir.',
    },
  ],
};
