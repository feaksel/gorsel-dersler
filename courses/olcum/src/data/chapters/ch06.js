export default {
  id: 6,
  number: '06',
  label: 'GÜÇ VE ENERJİ',
  title: 'Güç ve Enerji Ölçümü',
  subtitle: 'Gerilim ve akımdan gerçek güce: sensörler, faz, izolasyon ve verim.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Güç Sensörleri: Termal ve Diyot',
      narration: `Yüksek frekansta gücü ölçmek, gerilim ve akımı ayrı ayrı ölçüp çarpmaktan çok daha zordur; çünkü dalga boyu kısaldıkça problar devreyi bozar. Bu yüzden RF güç sensörleri gücü doğrudan absorbe ederek ölçer. Termal sensörler, dirençteki sıcaklık değişimini veya termokupul gerilimini kullanır ve gerçek etkin güce çok geniş bir aralıkta duyarlıdır. Diyot dedektörler ise küçük sinyallerde daha hassastır ama doğrusal çalışma aralıkları sınırlıdır. Ölçümler genellikle dBm ile okunur: sıfır dBm bir miliwatt, artı 30 dBm bir watt, artı 23 dBm yaklaşık 200 miliwatt, eksi 10 dBm ise 100 mikrowatt demektir. Sensörün kalibrasyon faktörü ve video bant genişliği, doğru sonuç için mutlaka hesaba katılmalıdır. Ölçüm öncesi sensörün sıfırlaması ve kalibrasyon faktörü kontrol edilmelidir.`,
    },
    {
      id: 'ch06-s2',
      title: 'Wattmetre, Faz ve Güç Faktörü',
      narration: `Alternatif akımda gerilim ile akım aynı fazda değilse görünen gücün bir kısmı iş yapmadan ileri geri salınır. Etkin gerilim 230 volt, etkin akım 5 amper olan bir yükün görünen gücü 1150 voltamperdir. Güç faktörü 0,8 ise faz açısı yaklaşık 36,9 derece, gerçek güç 920 watt, reaktif güç ise 690 var olur. Wattmetre gerçek gücü, yani gerilim ile akımın çarpımının zaman ortalamasını ölçer. Güç faktörü, gerçek gücün görünen güce oranıdır ve yükün ne kadar verimli akım çektiğini gösterir. Kırpılmış ya da harmonikli akımlarda ortalama basitçe çarpma ile bulunmaz; gerçek etkin değer ölçen bir cihaz ve doğru bant genişliği gerekir. Reaktif güç, endüktif ya da kapasitif yüklerde enerjinin salınan kısmıdır.`,
    },
    {
      id: 'ch06-s3',
      title: 'Akım Probu, Şönt ve İzolasyon',
      narration: `Akımı ölçmenin en basit yolu, bilinen küçük bir direncin üzerine düşen gerilimi okumaktır. On miliohmluk bir şönt direncinden 10 amper geçtiğinde 100 milivolt düşer; dirençte harcanan güç ise 1 watt olur. Bu yüzden şönt direnci küçük olmalı ama bağlantı telleri de ölçümü bozmamalıdır; dört telli Kelvin bağlantısı bu hatayı önler. Pensli bir akım probu ise teli kesmeden manyetik alanı ölçer; 100 milivolt bölü amperlik bir prob 10 amperde 1 volt verir. Osiloskop ve güç analizörü şebeke gerilimine bağlandığında izolasyon ve CAT sınıfı hayat kurtarır. Toprak referanslı bir osiloskopla yüzen bir devreyi ölçmek kısa devreye yol açabilir. Şönt direncinin sıcaklık katsayısı da yüksek doğruluklu ölçümde hesaba katılır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Enerji, Verim ve Bekleme Gücü',
      narration: `Güç anlık bir büyüklüktür; enerji ise gücün zaman boyunca integralidir. Bir cihaz bir saat boyunca bir kilowatt çekerse bir kilovatsaat enerji harcar; bu da 3,6 megajoule demektir. Verim, çıkış gücünün giriş gücüne oranıdır. Girişten 120 watt alan bir güç kaynağı çıkışa 108 watt veriyorsa verimi yüzde 90, kaybı 12 watt olur. Bu kayıp ısıya dönüşür ve soğutma tasarımını belirler. Bekleme gücü küçük görünse de sürekli çalıştığı için yıllık tüketimi şaşırtıcıdır: yarım watt bekleme gücü, yılda 8760 saatle çarpıldığında 4,38 kilovatsaat eder. Enerji ölçümünde gerilim kanalı ile akım kanalının aynı anda ve doğru fazda örneklenmesi gerekir. Enerji verimliliği ölçümleri, bekleme ve yüksüz kayıpları da kapsamalıdır.`,
    },
  ],
  quiz: [
    {
      q: '230 V etkin gerilim, 5 A etkin akım ve 0,8 güç faktörü ile çalışan bir yük için gerçek güç ve reaktif güç sırasıyla nedir?',
      options: ['P = 1150 W, Q = 690 var', 'P = 920 W, Q = 690 var', 'P = 920 W, Q = 1150 var', 'P = 690 W, Q = 920 var'],
      answer: 1,
      explain: 'Görünen güç S = V·I = 230 × 5 = 1150 VA. P = S·PF = 1150 × 0,8 = 920 W. Q = S·sin φ = √(S² − P²) = √(1150² − 920²) = 690 var. (sin φ = 0,6).',
    },
    {
      q: '0,01 Ω’luk bir şönt direncinden 10 A akım geçtiğinde üzerinde düşen gerilim ve harcanan güç nedir?',
      options: ['10 mV, 0,1 W', '100 mV, 1 W', '1 V, 10 W', '100 mV, 10 W'],
      answer: 1,
      explain: 'V = I·R = 10 × 0,01 = 0,1 V = 100 mV. P = I²·R = 100 × 0,01 = 1 W. Bu nedenle akım şöntleri düşük dirençli ve yeterli güç kapasiteli seçilir; Kelvin bağlantısı gerilim düşümünü doğru okumayı sağlar.',
    },
  ],
};
