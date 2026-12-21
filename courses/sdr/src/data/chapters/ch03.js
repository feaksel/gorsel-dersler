export default {
  id: 3,
  number: '03',
  label: 'ÖRNEKLEME & DDC',
  title: 'Örnekleme ve Dijital Aşağı Çevirme',
  subtitle: 'Nyquist’ten NCO’ya, CIC’ten desimasyona: geniş bandı dar bir kanala indirmenin matematiği.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: 'ddc',
  labLabel: 'DDC & Desimasyon',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Nyquist ve Örnekleme Teorisi',
      narration: `Bir sinyali örneklerken en yüksek frekansının en az iki katı hızda örneklememiz gerekir; buna Nyquist koşulu denir. Örnekleme, spektrumu her örnekleme frekansında bir öncekinin kopyasını oluşturacak biçimde tekrarlar. Kopyalar birbirine değmiyorsa özgün bant filtrelenerek kusursuz geri kazanılır. Eğer bant, örnekleme frekansının yarısını aşarsa komşu kopyalar üst üste biner ve yüksek frekanslar düşük frekanslı sahte bir hayalete katlanır. Buna örtüşme, yani aliasing denir. Analog ön filtrenin görevi tam da bunu engellemektir. Karma örneklemede ise tek taraflı bir bant genişliği söz konusudur: saniyede f_s karma örnek, sıfır merkezli f_s genişliğinde bir pencere verir. Örnekleme hızı ile bant genişliği arasındaki bu basit oran, bütün alıcı tasarımının ilk hesabıdır.`,
    },
    {
      id: 'ch03-s2',
      title: 'Bant Geçiren Örnekleme',
      narration: `Örnekleme frekansını, sinyalin en yüksek frekansının iki katından küçük seçmek her zaman hata değildir. Eğer sinyal dar bir banda sıkışmışsa, yeterince yüksek bir ara frekanstaki bu bandı bilinçli olarak katlayabiliriz. Örneğin yüz megahertzlik bir yayını, kırk megahertz gibi bir örnekleme hızıyla örneklediğimizde kopyalardan biri tabana yakın bir yere düşer. Yeter ki bandın genişliği kopyalar arasındaki boşluğa sığsın ve bandın hiçbir parçası başka bir kopyanın üstüne binmesin. Buna bant geçiren örnekleme denir. RTL-SDR gibi kartlar da yüksek frekanslı sinyalleri önce iç karıştırıcıyla ara frekansa indirip örnekler; bazı kartlar ise doğrudan örnekleme kipiyle çalışır.`,
    },
    {
      id: 'ch03-s3',
      title: 'Dijital Aşağı Çevirme: NCO ve Karıştırıcı',
      narration: `Dijital aşağı çevirme zinciri, istenen kanalı geniş bantlı örnek akışının içinden seçip tabana taşır. İlk adım sayısal kontrollü osilatör, yani NCO'dur. Her örnekte açısını sabit bir adımla artıran bir faz akümülatörü, eksi frekansa dönen karma bir üstel üretir. Bu üstel, gelen karma örneklerle çarpıldığında seçilen kanal sıfır frekansa kayar; komşu kanallar ise yana savrulur. Bu işlem sıradan bir karma çarpımdır ve dört gerçek çarpma ile iki toplamadan oluşur. İstenen kanal artık tabanda olduğuna göre, onu diğerlerinden ayıracak bir alçak geçiren filtre uygulanır. Kalan örnekler ise artık gereksiz hızda olduğu için seyreltilir. Sayısal olarak yapılan bu kaydırma, analog bir karıştırıcının bütün sınırlamalarını geride bırakır.`,
    },
    {
      id: 'ch03-s4',
      title: 'CIC, FIR ve Desimasyon',
      narration: `Aşağı çevirmeden sonra örnek hızı hâlâ gereğinden yüksektir; seyreltme, yani desimasyon, her M örnekten birini tutarak hızı düşürür. Ama önce alçak geçiren bir filtreyle yeni örnekleme frekansının yarısını aşan her şeyi bastırmak zorundayız; yoksa savrulan komşu kanallar tabana katlanır. Yüksek hızda çalışan bu filtrenin ilk kademesi sıklıkla CIC filtresidir: yalnızca toplayıcı ve gecikme hatlarından oluşur, çarpma gerektirmez. CIC'in sinc biçimli geçişi yüksek frekanslarda hafif bir düşüş yaratır; bunu sonraki FIR filtresi düzeltir. Sonunda yüz iki yüz kilosample saniyelik dar bantlı bir akış kalır ve demodülasyon çok daha az işlemle yapılır. Böylece filtreleme ve seyreltme, aynı hız bütçesi içinde birbirini tamamlayan iki adım olur.`,
    },
    {
      id: 'ch03-s5',
      title: 'Desimasyon Oranı ve Örnek Hızı Bütçesi',
      narration: `Desimasyon oranını seçmek bir bütçe problemidir. Geniş bantlı FM yayını için en az iki yüz kilohertzlik bir bant gerekir; bu da en az iki yüz kırk kilosample saniyelik bir karma örnek hızı demektir. Dar bantlı amatör bir SSB kanalı için altmış kilosample, hatta kırk sekiz kilosample yeterlidir. Girişte iki buçuk megaörnek varsa, önce dörde, sonra beşe, ardından ikiye bölerek adım adım inebiliriz. Her kademedeki oranın tamsayı olması filtrenin daha kolay tasarlanmasını sağlar. Örnek hızını gereğinden fazla düşürmek kanalın kenarlarını keser; gereğinden yüksek tutmak ise işlemciyi boşa yorar. Doğru oran, bant genişliğinin biraz üzerinde bir güvenlik payı bırakır.`,
    },
  ],
  quiz: [
    {
      q: '2,4 MS/s karma örnekle 200 kHz genişliğinde bir FM kanalını 240 kS/s’ye indirmek için toplam desimasyon oranı kaç olmalıdır?',
      options: ['4', '5', '10', '24'],
      answer: 2,
      explain: '2,4×10⁶ / 240×10³ = 10. Örneğin 2,4 MS/s → ÷2 = 1,2 MS/s → ÷5 = 240 kS/s; toplam desimasyon oranı 2×5 = 10’dur.',
    },
    {
      q: 'Bant geçiren (IF) örneklemede 70 MHz merkezli 200 kHz genişliğinde bir bandı 2. Nyquist bölgesinden tabana katlamak için uygun bir örnekleme hızı aşağıdakilerden hangisidir?',
      options: ['1 MS/s', '4 MS/s', '25 MS/s', '140 MS/s'],
      answer: 2,
      explain: '70 MHz bandı için 2f_H/k < f_s < 2f_L/(k−1) koşulları sağlanmalıdır. k = 6 civarında f_s ≈ 23,5–24 MS/s seçilebilir; 25 MS/s bandı tabana yakın bir kopyaya taşır. 140 MS/s doğrudan Nyquist örneklemedir, 4 ve 1 MS/s ise bandı çok yüksek k bölgelerinde katlayamaz.',
    },
  ],
};
