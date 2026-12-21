export default {
  id: 1,
  number: '01',
  label: 'DONANIM',
  title: 'Sinyal Zinciri ve SDR Donanımı',
  subtitle: 'Antenden örnek akışına: filtre, yükselteç, karıştırıcı ve analog sayısal dönüştürücü.',
  accent: '#58d8f8',
  accent2: '#9d8cff',
  lab: null,
  scenes: [
    {
      id: 'ch01-s1',
      title: 'RF Ön Uç: Antenden Örneklemeye',
      narration: `Anten, havadaki elektromanyetik dalgayı çok küçük bir gerilime çevirir. Bu gerilim genellikle mikrovolt düzeyindedir; bu yüzden önce bant geçiren filtre istenmeyen güçlü yayınları ve görüntü frekanslarını bastırır, ardından düşük gürültülü yükselteç sinyali güçlendirir. Her katmanın bir kazancı, bir kaybı ve bir gürültü figürü vardır. Zincirin toplam gürültü figürünü büyük ölçüde ilk yükselteç belirler; sonraki kazançlar sinyali yükseltirken gürültüyü de birlikte büyütür. Amaç, analog sayısal dönüştürücüyü ne doyurmak ne de sinyali gürültü tabanının altında bırakmaktır. Kırk elli ohm empedans uyumu da yansımaları önler. Bu ön ucun kazancını ve gürültüsünü ayrı ayrı bilmek, sorunun nerede doğduğunu görmeyi kolaylaştırır.`,
    },
    {
      id: 'ch01-s2',
      title: 'Karıştırıcı ve Yerel Osilatör',
      narration: `Karıştırıcı, sinyali bir yerel osilatörle çarparak frekansını kaydırır. İki sinüs çarpıldığında toplam ve fark frekansları doğar: yüz megahertzlik bir yayın, doksan dokuz megahertzlik bir osilatörle çarpılırsa hem iki yüz on dokuz hem de bir megahertzlik bileşenler oluşur. Filtre birini seçer. Klasik alıcı bunu ara frekansa çevirerek yapar; sıfır ara frekanslı alıcı ise sinyali doğrudan tabana indirir. Tabana indirmede sinyalin hem kosinüs hem de sinüs kopyasıyla çarpılması gerekir; böylece pozitif ve negatif frekanslar birbirine karışmaz. Osilatör sızıntısı ve dengesizlikler ise spektrumda istenmeyen lekeler bırakır. Bu yüzden osilatörün saflığı ve I/Q eşleşmesi, en çok özen gösterilen tasarım kalemlerindendir.`,
    },
    {
      id: 'ch01-s3',
      title: 'ADC: Analogu Sayıya Çevirmek',
      narration: `Analog sayısal dönüştürücü, sürekli sinyali saniyede milyonlarca kez örnekler ve her örneği sınırlı sayıda basamağa yuvarlar. Bit sayısı dinamik aralığı belirler: ideal bir dönüştürücüde her bit yaklaşık altı desibel kazandırır; sekiz bitlik bir kartın teorik sinyal gürültü oranı elli desibel civarındadır. RTL-SDR sekiz bit ve yaklaşık iki buçuk milyon örnekle çalışırken, USRP B210 on iki bit ve elli altı megaörnekle saniyede daha geniş bir pencere açar. Örnekleme hızı genişliği, bit derinliği ise küçük sinyalleri görebilme yeteneğinizi belirler. Gerçek performansı ise kazanç, filtre ve gürültü belirler. Zayıf bir uydu sinyali, bit derinliği yetmeyen bir kartta gürültü basamakları arasında kolayca kaybolur.`,
    },
    {
      id: 'ch01-s4',
      title: 'Örnek Akışı ve Veri Yolu',
      narration: `Örneklenen IQ çiftini bilgisayara yetiştirmek ciddi bir veri yolu gerektirir. Sekiz bitlik karma bir örnek iki bayttır; iki buçuk milyon örnek saniyede yaklaşık kırk sekiz megabit demektir ve USB iki veri yoluna rahatça sığar. On altı bitlik karma örnek ise dört bayttır; yirmi megaörnekte saniyede üç yüz yirmi megabitlik bir akış doğar ve USB iki'nin pratik sınırlarını zorlar. Bu yüzden geniş bant kartları USB üç veya Gigabit Ethernet kullanır. Kayıt dosyaları ham IQ örneklerini içerir; aynı dosyayı tekrar oynatmak deneyleri birebir yinelenebilir kılar. librtlsdr, UHD ve SoapySDR gibi kütüphaneler donanımı ortak bir dille konuşturur.`,
    },
  ],
  quiz: [
    {
      q: 'Bir alıcı zincirinde toplam gürültü figürünü en çok hangi kademe belirler?',
      options: ['En sondaki demodülatör', 'Antene en yakın ilk yükselteç (LNA) ve ondan önceki kayıplar', 'Hoparlör yükselteci', 'USB kablosu'],
      answer: 1,
      explain: 'Friis gürültü formülüne göre sonraki kademelerin gürültü katkısı önceki kademelerin kazancıyla azalır. Bu yüzden antene yakın LNA ve öncesindeki filtre/kablo kayıpları toplam gürültü figürünü belirler.',
    },
    {
      q: '8 bitlik karma (I/Q) örnekle 2,4 MS/s hızında üretilen ham veri hızı yaklaşık ne kadardır?',
      options: ['4,8 Mbit/s', '19,2 Mbit/s', '38,4 Mbit/s', '480 Mbit/s'],
      answer: 2,
      explain: 'Her karma örnek I ve Q için 2 × 8 = 16 bit = 2 bayttır. 2,4×10⁶ örnek/s × 16 bit = 38,4 Mbit/s (4,8 MB/s) eder; USB 2.0’a rahatça sığar.',
    },
  ],
};
