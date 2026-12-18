export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Yankıyla Başlayan Hikâye',
  subtitle: 'Bir darbe gönder, dönen yankının gecikmesinden mesafeyi, frekansından hızı oku. Radarın bütün macerası bu iki soruda saklıdır.',
  accent: '#f6b64e',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Bir Yankı Nasıl Doğar?',
      narration: `Bir gemi, karanlık denizin ortasında gözlerini kapatmış gibidir. Ta ki radarını çalıştırıncaya kadar. Radar, elektromanyetik bir darbe gönderir; bu darbe havada ışık hızıyla ilerler, bir uçağa, bir gemiye ya da bir füzeye çarpar ve küçük bir kısmı geri yansır. Aradan geçen süre bize mesafeyi verir: yankı yüz elli kilometre uzaktaki bir hedeften yaklaşık bir milisaniyede döner. Dönen sinyalin frekansındaki kayma ise hedefin bize doğru mu, bizden uzağa mı gittiğini söyler. İşte radarın bütün büyüsü, bu iki sorunun cevabında saklıdır: ne kadar uzakta ve ne kadar hızlı?`,
    },
    {
      id: 'ch00-s2',
      title: 'Radar Bir Zincirdir',
      narration: `Ama radar yalnızca bir antenden ibaret değildir. Bir dalga biçimi üreticisi darbeyi tasarlar; verici onu güçlendirir; anten onu uzaya hüzme olarak yollar. Yankı önce antende toplanır, alıcıda gürültüyle birlikte yükseltilir, sayısal sinyal işleme biriminde sıkıştırılır, filtrelenir ve Doppler'e göre ayrıştırılır. Ardından tespit eşiği, hedefin gerçek mi yoksa gürültü mü olduğuna karar verir; izleyici ise zamana yayılmış ölçümlerden hedefin yörüngesini çıkarır. En üstte savaş yönetim sistemi, bu izleri silah sistemlerine ve operatöre taşır. Bu zincirin her halkası, bir sonrakinin ne görebileceğini belirler. Zayıf bir halka, en güçlü anteni bile işe yaramaz hale getirir.`,
    },
    {
      id: 'ch00-s3',
      title: 'Bir Asırlık Yankı',
      narration: `Bu hikâye bir asırdan uzun süredir yazılıyor. Maxwell'in denklemleri ve Hertz'in deneyleri elektromanyetik dalgaları ortaya çıkardı. Bin dokuz yüz dörtte Christian Hülsmeyer, Telemobiloscope adını verdiği aletle yaklaşan bir gemiyi yankısından ayırt etmeyi denedi. Bin dokuz yüz otuz beşte Robert Watson-Watt'ın ekibi, kısa dalga yayınlarıyla bir bombardıman uçağını uzaktan gördü; İngiltere'nin Chain Home ağı İkinci Dünya Savaşı'nın eşiğinde doğdu. Bin dokuz yüz kırkta Birmingham'da icat edilen boşluklu magnetron, santimetre dalga boyunda güçlü radarların kapısını açtı. Ardından darbe sıkıştırma, Doppler işleme, sentetik açıklıklı radar ve faz dizili antenler geldi. Doksanlarda sayısal devrim AESA'yı getirdi. Ve Türkiye, bin dokuz yüz doksan birde başlayan kararlı bir yatırımla bugün CENK'ten ÇAFRAD'a, AKREP'ten MURAD'a uzanan kendi radar ailesini kurdu.`,
    },
  ],
  quiz: [
    {
      q: 'Bir radar, hedefine darbe gönderip yankının dönüş süresini ölçüyor. Hedefin mesafesi nasıl bulunur?',
      options: [
        'R = c · Δt (yalnızca gidiş süresi)',
        'R = c · Δt / 2 (gidiş ve dönüş aynı mesafeyi iki kez kat eder)',
        'R = Δt / c',
        'R = c · Δt² / 2',
      ],
      answer: 1,
      explain: 'Darbe hedefe gidip geri döner; kat edilen toplam yol 2R = c·Δt olduğundan R = c·Δt/2 bulunur. 150 km’deki hedeften yankı yaklaşık 1 ms’de döner.',
    },
    {
      q: 'Bir radarın gördüğü en zayıf yankıyı iyileştirmek için aşağıdakilerden hangisi doğrudan kazanç sağlar?',
      options: [
        'Alıcının gürültü figürünü yükseltmek',
        'Darbe enerjisini ve anten etkin açıklığını artırmak',
        'Hedefin radar kesit alanını küçültmek',
        'Sistem kayıplarını artırmak',
      ],
      answer: 1,
      explain: 'Radar denkleminde alınan güç verici gücü, anten kazancı (açıklık) ve dalga boyuyla artar; gürültü figürü ve kayıplarla azalır. Hedefin RKA’sı radarın değil, hedefin özelliğidir.',
    },
  ],
};
