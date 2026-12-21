export default {
  id: 10,
  number: '10',
  label: 'BİRLEŞİK',
  title: 'Modülasyon ve Kodlama Birlikte',
  subtitle: 'Bitlerden sembollere giden yolda yumuşak bilgi: BICM, log-olabilirlik oranı (LLR) ve takımyıldız geometrisi.',
  accent: '#fbbf24',
  accent2: '#fb7185',
  lab: 'ber',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'BICM: Ayrık Ama Yumuşak',
      narration: `Kodlama ile modülasyonu ayrı ayrı öğrendik; gerçek sistemlerde ise onlar el ele yürür. En yaygın mimari bit serpiştirmeli kodlanmış modülasyondur: kanal kodlayıcıdan çıkan bitler serpiştirilir, sonra QPSK ya da QAM takımyıldızında sembollere eşlenir. Alıcı tarafta demodülatör yalnızca sıfır ya da bir kararı vermez; her bit için o bitin sıfır veya bir olma olasılığının logaritma oranını, yani yumuşak bilgiyi LLR cinsinden üretir ve bu bilgi kod çözücüye beslenir. Bu ayrıştırma tasarımı basitleştirir: aynı kod çözücü farklı takımyıldızlarla çalışır. Bedeli küçük bir kapasite kaybıdır; yine de Wi-Fi'den 5G'ye, uydu yayınından optik bağlantılara kadar bugünün standart mimarisi budur.`,
    },
    {
      id: 'ch10-s2',
      title: 'LLR: Yumuşak Bilginin Dili',
      narration: `Yumuşak kararın dili logaritma olabilirlik oranıdır: bir bitin sıfır olması ile bir olması olasılıklarının oranının doğal logaritması. İşareti kararı verir, büyüklüğü güveni söyler. Örneğin ikili faz kaydırmalı anahtarlamada alınan işaret artı eksi bir civarındaysa ve gürültü varyansı sigma kare ise LLR yaklaşık olarak iki çarpı alınan işaret bölü sigma karedir. Sıfır virgül sekizlik bir işaret yarım varyanslı gürültüde üç virgül ikilik LLR üretir; bu da bitin sıfır olma olasılığının yüzde doksan altı olduğunu söyler. Daha yüksek mertebeli QAM'de her bitin LLR'si genellikle en yakın aday işaretlere olan uzaklıkların farkıyla yaklaşık hesaplanır. Kod çözücüler bu yumuşak sayıları sever; çünkü bir bitin ne kadar güvenilir olduğunu bilmek bütün kelimeyi kurtarır.`,
    },
    {
      id: 'ch10-s3',
      title: 'Takımyıldızlar: QPSK’dan 256-QAM’e',
      narration: `Takımyıldız, sıfır ve birlerin karmaşık düzlemde hangi noktalara oturacağını belirler. QPSK'da dört nokta sembol başına iki bit taşır; on altı QAM'de on altı nokta dört bit, iki yüz elli altı QAM'de ise iki yüz elli altı nokta sekiz bit taşır. Ama aynı ortalama güçle daha çok nokta koymak aralarındaki mesafeyi küçültmek demektir: on altı QAM'den iki yüz elli altı QAM'e geçmek için yaklaşık on iki desibel daha fazla sinyal gürültü oranı gerekir. Bu yüzden QAM kademeleri kanal kalitesine göre uyarlanır. Gray eşlemesi komşu noktalar arasındaki farkı tek bite indirger; böylece gürültünün yaptığı çoğu sembol hatası tek bit hatası olarak kod çözücüye gider. Wi-Fi 7 dört bin doksan altı QAM'e uzanırken 5G NR veri kanallarında bugün ağırlıklı olarak QPSK'den iki yüz elli altı QAM'e kadar olan aile kullanılır.`,
    },
    {
      id: 'ch10-s4',
      title: 'Kodlama, Modülasyon ve Kazanç',
      narration: `Kodlama ve modülasyon birlikte tasarlandığında aynı bant genişliğinde çok daha yüksek güvenilir hız elde edilir. Örneğin yarım oranlı bir kod ile on altı QAM'i birleştirmek, sembol başına dört bitin yalnızca ikisini bilgiye ayırır ama bu iki biti çok daha güçlü korur. Sistem, alıcıdaki sinyal gürültü oranına göre bir modülasyon ve kodlama şeması seçer: kanal iyiyse yüksek mertebeli QAM ve yüksek kod oranına, kötüyse düşük QAM ve düşük orana geçer. Bu uyarlamalı seçim, modern bağlantıların hem uzun menzilde çalışmasını hem de yakında gigabit hızlara çıkmasını sağlar. Değişmeyen tek gerçek şudur: daha yüksek spektral verim, ya daha güçlü kodlama ya da daha yüksek sinyal kalitesi ister.`,
    },
  ],
  quiz: [
    {
      q: 'BPSK’da alınan işaret y = 0,8 ve gürültü varyansı σ² = 0,5 ise LLR = 2y/σ² yaklaşık kaçtır?',
      options: ['0,8', '1,6', '3,2', '6,4'],
      answer: 2,
      explain: 'L = 2y/σ² = 2×0,8 / 0,5 = 3,2. Pozitif işaret bitin 0 olduğunu, 3,2’lik büyüklük de güçlü bir güveni (P≈%96) gösterir.',
    },
    {
      q: 'QAM takımyıldızında Gray eşlemesinin temel avantajı nedir?',
      options: [
        'Sembol başına bit sayısını iki katına çıkarır.',
        'Komşu takımyıldız noktaları arasındaki Hamming uzaklığını 1 yapar; böylece çoğu sembol hatası tek bit hatasına dönüşür.',
        'Gürültü varyansını yarıya indirir.',
        'Kanal kodlama ihtiyacını tamamen ortadan kaldırır.',
      ],
      answer: 1,
      explain: 'Gray eşlemesinde yatay ya da dikey komşu noktaların bit etiketleri yalnızca bir bitte farklıdır. Gürültü küçük bir kayma yarattığında demodülatör çoğunlukla tek biti yanlış tahmin eder; bu da FEC için uygun bir hata deseni oluşturur.',
    },
  ],
};

