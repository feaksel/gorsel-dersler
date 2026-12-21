export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Kontrol Nedir? Açık ve Kapalı Çevrim',
  subtitle: 'Bir termostatın aç-kapa kararından gimbalin sarsılmaz bakışına: geri beslemenin fikri ve bedeli.',
  accent: '#b48cff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Termostatın Gizli Mantığı',
      narration: `Oda sıcaklığına bakın: yirmi iki derece. Bir termostat, sıcaklığı sürekli ölçer ve iki basit kurala göre kombiyi açar ya da kapatır. Sıcaklık alt sınırın altına düşünce ısıtıcı devreye girer; üst sınıra ulaşınca kesilir. Aradaki bir derecelik bant, histerezis, gereksiz aç-kapayı önler. Bu basit aç-kapa mantığı bile bir kontrol döngüsünün bütün parçalarını taşır: ölçülen çıktı, hedefle karşılaştırılır, hata hesaplanır ve düzeltici bir eylem başlatılır. Peki bu eylem neden iki eşik arasında salınır? Çünkü ortada ne bir model ne de sürekli bir ayar vardır; yalnızca evet-hayır kararı vardır.`,
    },
    {
      id: 'ch00-s2',
      title: 'İki Döngü: Açık ve Kapalı',
      narration: `Kontrolün en temel ayrımı iki soruyla netleşir: çıktıyı ölçüyor musunuz, ölçtüğünüzü girişe geri veriyor musunuz? Açık çevrimde hayır. Tost makinesine süre ayarı verirsiniz; ekmek yanmış olsa da makine bildiğini okur. Kapalı çevrimde çıktı ölçülür, hedeften çıkarılır, hata bir denetleyiciye girer ve sistemin girişini düzeltir. Rüzgâr sıcaklığı düşürdüğünde termostat bunu fark eder ve ısıtıcıyı açar. Geri besleme, bozucuyu önceden bilmeden sonucunu düzeltmenin yoludur. Bedeli ise ölçüm gürültüsü, gecikme ve döngünün kendi kendini salındırabilme riskidir. Bu derste o bedeli yönetmeyi ve geri beslemeyi güce çevirmeyi öğreneceğiz.`,
    },
    {
      id: 'ch00-s3',
      title: 'Geri Beslemenin Bedeli ve Gücü',
      narration: `Geri beslemenin gücü, kötü modellenmiş bir dünyada bile işe yaramasıdır: Watt'ın 1788'de buhar makinesine taktığı santrifüj governor, yük değişse de devri yakın tuttu. Buhar basıncı, sürtünme, kömür kalitesi değişiyordu; governor yalnızca hızı ölçüp buhar vanasını ayarlıyordu. Aynı fikir bugün pilotun otopilotunda, gimbalin titreşim süzgecinde, füzenin güdümünde yaşıyor. Karşılığında ise modele, sensöre ve dikkatli bir tasa ihtiyaç var: fazla kazanç salınımı, az kazanç tembelliği getirir. Şimdi bu dengeyi matematikle kurmaya başlıyoruz.`,
    },
  ],
  quiz: [
    {
      q: 'Bir termostatın sıcaklık 21 °C’nin altına düşünce ısıtıcıyı açması, 23 °C’ye çıkınca kapatması hangi kavramı örnekler?',
      options: [
        'Açık çevrim kontrolü ve saf ileri besleme',
        'Geri besleme ile birlikte histerezis (iki eşikli anahtarlama)',
        'Sürekli oransal denetim ve sıfır aşma',
        'Durum geri beslemesi ve kutup atama',
      ],
      answer: 1,
      explain: 'Termostat çıktıyı (sıcaklığı) ölçüp girişe (ısıtıcıya) geri besler; iki eşik arasındaki bant ise gereksiz anahtarlamayı önleyen histerezistir.',
    },
    {
      q: 'Kapalı çevrim kontrolün açık çevrime göre en temel avantajı aşağıdakilerden hangisidir?',
      options: [
        'Ölçüm gürültüsünü tamamen ortadan kaldırır',
        'Sensör ve denetleyici maliyetini düşürür',
        'Bozucuyu ve model belirsizliğini önceden bilmeden çıktı hatasını düzeltir',
        'Sistemin açık çevrim kutuplarını değiştirmeden hızını artırır',
      ],
      answer: 2,
      explain: 'Geri besleme, çıktı ile referans arasındaki farkı kullanarak bozucuların ve model hatalarının etkisini azaltır; ancak gürültü ve kararsızlık riskini de beraberinde getirir.',
    },
  ],
};
