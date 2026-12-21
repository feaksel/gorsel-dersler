export default {
  id: 6,
  number: '06',
  label: 'MODÜLASYON & KODLAMA',
  title: 'Modülasyon ve Kodlama Uyduda',
  subtitle: 'Uyduda hız değil güvenilirlik kazanır: DVB-S2, LDPC, yayılı spektrum ve yağmura uyum sağlayan adaptif kodlama.',
  accent: '#4fd1c5',
  accent2: '#6c8cff',
  lab: null,
  scenes: [
    {
      id: 'ch06-s1',
      title: 'DVB-S2: Uydunun Ortak Dili',
      narration: `Uydu yayıncılığının ortak dili DVB-S2 standardıdır. Bu standart, veriyi önce ileri hata düzeltme kodlarıyla korur, sonra QPSK, 8PSK, 16APSK veya 32APSK gibi kademeli modülasyonlardan birine eşler. Her modülasyon-kod çifti, yani MODCOD, farklı bir veri hızı ile dayanıklılık arasında seçim sunar. Düşük kademe kapalı havada bile çalışır; yüksek kademe daha çok bit taşır ama daha iyi bir taşıyıcı-gürültü oranı ister. Çerçeve yapısı, pilot semboller ve dar yuvarlanma faktörü sayesinde alıcı taşıyıcıyı ve zamanlamayı güvenle kilitler. DVB-S2X ise daha ince kademeler, daha büyük takımyıldızlar ve geniş bantlı yüksek verim modlarıyla bu aileyi genişletir. Alıcılar sinyal kalitesini izleyip hangi kademenin güvenle çözülebileceğini sürekli yeniden değerlendirir.`,
    },
    {
      id: 'ch06-s2',
      title: 'LDPC: Shannon Sınırına Yarım Desibel',
      narration: `Hata düzeltme kodlarının büyük hedefi, Shannon sınırına mümkün olduğunca yaklaşmaktır. Düşük yoğunluklu denetim kodları, yani LDPC, seyrek bağlantılı bir çizge üzerinde çalışır. Kodun her denetim düğümü, ona bağlı bitlerin toplamının çift parite tutmasını ister; her bit düğümü ise denetimlerden gelen güven mesajlarını birleştirir. Alıcı, gürültülü kanaldan gelen yumuşak kararlarla başlayıp bu mesajları onlarca tur boyunca iki yönlü geçirir. Her turda hatalı bitlerin güveni artar ve çoğu zaman bir desibel içinde kalan bir açıklıkla hatasız çözüme ulaşılır. Uyduda bu yüzden LDPC ve BCH kodları birlikte kullanılır. Bu yüzden aynı anda iki farklı kod ailesi kullanılır: iç kod hataları düzeltir, dış kod ise kalan seyrek hataları yakalar.`,
    },
    {
      id: 'ch06-s3',
      title: 'Yayılı Spektrum ve CDMA: Gürültünün Altında',
      narration: `Bazen sinyal gürültü tabanının altında kalır ve yine de kurtarılabilir. Yayılı spektrum tekniğinde veri, çok daha hızlı bir çip dizisiyle çarpılarak geniş bir banda yayılır; böylece güç yoğunluğu gürültünün altına iner. Alıcı aynı çip dizisini bilerek sinyali yeniden topladığında, istenen sinyal dar bir tepeye yoğunlaşırken gürültü geniş bantta dağılmış kalır. İşleme kazancı, çip hızının veri hızına oranıdır; örneğin iki yüz elli altı kat yayma, yirmi dört desibel ek kazanç demektir. GPS’in C/A kodu ve birçok kurtarma uydusunun telekomutu bu ilkeyle çalışır. CDMA sistemlerinde birden çok kullanıcı farklı kodlarla aynı bandı aynı anda paylaşır. Bu kazanç, düşük güçlü bir sinyalin dar bantta yeniden gürültüden ayrılmasını mümkün kılar.`,
    },
    {
      id: 'ch06-s4',
      title: 'Adaptif Kodlama: Yağmura Uyum Sağlamak',
      narration: `Uydu kanalı bulutsuz havada güçlüyken yağmur bulutuyla bir anda zayıflayabilir. Adaptif kodlama ve modülasyon, alıcının ölçtüğü taşıyıcı-gürültü oranına bakarak vericiyi atmosferik koşullara göre ayarlar. Hava bozulduğunda sistem 32APSK gibi yüksek verimli bir kademeden QPSK’nın dayanıklı kademesine düşer; böylece bağlantı tamamen kopmaz. Yağmur geçtiğinde ise kademeyi yükselterek kapasiteyi geri kazanır. Bu geri besleme döngüsü, uydu modemlerinin standart bir özelliğidir. Yeni nesil uydularda bu karar saniyeler hatta milisaniyeler içinde verilir; böylece kullanıcı yağmurda kesinti yerine yalnızca daha yavaş bir bağlantı hisseder. Hava ölçümü yer istasyonunda yapılır ve geri dönüş kanalıyla uyduya bildirilir; böylece kapalı çevrim bir kontrol sağlanır ve yağmurda bile veri akışı sürer.`,
    },
  ],
  quiz: [
    {
      q: 'DVB-S2’de yüksek kademeli bir MODCOD (örneğin 32APSK, yüksek kod oranı) seçmenin sonucu nedir?',
      options: [
        'Daha düşük veri hızı, daha düşük C/N gereksinimi.',
        'Daha yüksek veri hızı, ancak daha yüksek taşıyıcı-gürültü oranı gereksinimi ve yağmura karşı daha düşük dayanıklılık.',
        'Hata düzeltme tamamen gereksiz hale gelir.',
        'Bant genişliği iki katına çıkar ve gürültü azalır.',
      ],
      answer: 1,
      explain: 'Daha büyük takımyıldız ve yüksek kod oranı sembol başına daha çok bilgi taşır (daha yüksek verim), fakat sembol noktaları birbirine yaklaştığından aynı hata oranı için daha yüksek Es/N₀ gerekir. Bu yüzden yüksek kademe güçlü sinyalde, düşük kademe yağmurda kullanılır.',
    },
    {
      q: 'Çip hızı 1,023 Mchip/s olan bir yayılı spektrum sisteminde veri hızı 50 bit/s ise işleme kazancı yaklaşık kaç dB’dir?',
      options: [
        'Yaklaşık 13 dB',
        'Yaklaşık 23 dB',
        'Yaklaşık 43 dB',
        'Yaklaşık 100 dB',
      ],
      answer: 2,
      explain: 'İşleme kazancı Gp = 10·log₁₀(çip hızı / veri hızı) = 10·log₁₀(1,023×10⁶ / 50) = 10·log₁₀(20460) ≈ 43,1 dB. Yayma oranı büyüdükçe sinyal gürültünün daha altına gömülebilir.',
    },
  ],
};
