export default {
  id: 6,
  number: '06',
  label: 'KABLO & YERLEŞİM',
  title: 'Kablolar, Konektörler, Yerleşim',
  subtitle: 'Çift burgu, ekranlı kablo ve 360 derece sonlandırma, döngü alanı, kablo ayrımı, konektör pini yerleşimi ve demet yönlendirme.',
  accent: '#ffb347',
  accent2: '#34d399',
  lab: 'looparea',
  labLabel: 'Döngü Alanı & Kablo Yerleşimi',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'Çift Burgu ve Dengeli Hat',
      narration: `Bir sinyal iletkeni ile dönüş iletkeni ayrı ayrı döşendiğinde aralarında geniş bir halka kalır ve dış manyetik alan bu halkada gerilim endükler. Çift burgu, iki iletkeni düzenli aralıklarla birbirinin etrafına sararak bu halkaları çok küçük ve birbirine zıt yönlü hale getirir. Dışarıdan gelen düzgün bir manyetik alanın endüklediği gerilimler ardışık burgularda birbirini götürür. Ayrıca iki iletkenin toprağa göre empedansları eşitse, ortak mod gürültüsü diferansiyel bir hataya dönüşmeden reddedilir. Ethernet, CAN ve RS-485 gibi haberleşmeler bu yüzden çift burgu ve diferansiyel sinyal kullanır. Burgu adımı düzenli olmalı ve konnektörlere kadar bozulmadan devam etmelidir. Burgu adımı ne kadar sıkı olursa halkalar o kadar küçülür, ama iletkenler arası kapasite artar ve karakteristik empedans düşer; bu yüzden kablolar haberleşme standardının belirlediği empedansa göre üretilir.`,
    },
    {
      id: 'ch06-s2',
      title: 'Ekranlı Kablo: 360° Sonlandırma',
      narration: `Ekranlı kabloda folyo ya da örgü, içerideki iletkenleri elektrik alanından korur. Ama ekranın kendisi de üzerinde ortak mod akım taşıyan bir iletkendir. Ekranı konnektörden çıkarıp yüz milimetrelik ince bir damlama teliyle şasiye bağlarsanız, bu tel yaklaşık yüz nanohenri endüktans ekler; yüz megahertzde bu yüzden altmış üç ohm empedans demektir ve yüksek frekanslı akım artık şasiye geçemez. Doğru yöntem, ekranı konnektörün metal arka kabuğuna üç yüz altmış derece saran bir kelepçeyle bağlamaktır. Düşük frekansta ekranı tek uçtan topraklamak döngü akımını önler; yüksek frekansta ise iki uçtan ve mümkünse ara noktalardan kesintisiz şasiye bağlamak gerekir.`,
    },
    {
      id: 'ch06-s3',
      title: 'Döngü Alanı ve Yerleşim',
      narration: `Kablajda EMC'nin altın kuralı şudur: akımın döndüğü yolu bil ve halkayı küçült. Sinyal kablosu ile dönüş iletkeni yan yana gitmeli, güç kablolarıyla duyarlı sinyal kabloları arasında mesafe bırakılmalıdır. Manyetik kuplaj mesafeyle hızla azalır; kesişme zorunluysa kabloları doksan derece çaprazlamak ortak alanı en aza indirir. Uzun kablolar şasiden uzakta, havada asılı değil, iletken bir yüzeye yakın ve onun üzerindeki yarıklardan uzak yürütülmelidir. Motor ve anahtarlama kabloları için ayrı demet ve ekran tercih edilir. Kabloyu bir anten gibi düşünmek, hem ışımayı hem de bağışıklığı aynı anda iyileştirir. Kablo uzunluğu yarım dalga boyuna yaklaştıkça rezonans verimi artar; bu yüzden yüz megahertz civarında bir metre mertebesindeki kablolar en güçlü ışıma kaynaklarıdır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Konektörler ve Ayırma',
      narration: `Konektör, kablonun gövdeye girdiği sınırdır ve çoğu zaman EMC'nin en zayıf halkasıdır. Metal gövdeli konektörün arka kabuğu şasiye geniş yüzeyle bağlanmalı; plastik konektörlerde ise ekran sürekliliği özel olarak tasarlanmalıdır. Pim yerleşiminde yüksek hızlı veya gürültülü sinyallerin yanına toprak pimleri konur, böylece dönüş yolu kısalır ve komşu pimlere kuplaj azalır. Duyarlı analog girişler ile anahtarlamalı güç pimleri aynı sırada karıştırılmaz. Konektörün hemen arkasına yerleştirilen ESD diyotları ve küçük kapasiteler, gelen darbeleri cihazın içine girmeden şasiye yönlendirir. Bu koruma elemanlarının toprak bağlantısı ne kadar kısaysa o kadar etkilidir. Konektörde kullanılmayan pimler toprağa bağlanabilir veya sinyal pimlerinin arasına toprak yerleştirilebilir; bu basit önlem yüksek frekansta kuplajı belirgin biçimde düşürür.`,
    },
  ],
  quiz: [
    {
      q: 'Ekranlı bir kablonun ekranı şasiye 100 mm’lik ince bir “pigtail” (damlama teli) ile bağlanıyor. Bu bağlantının 100 MHz’deki yaklaşık endüktif empedansı nedir? (1 nH/mm)',
      options: ['0,63 Ω', '6,3 Ω', '63 Ω', '630 Ω'],
      answer: 2,
      explain: 'L ≈ 100 mm × 1 nH/mm = 100 nH. X_L = 2πfL = 2π·10⁸·100·10⁻⁹ ≈ 62,8 Ω. Bu yüksek empedans, yüksek frekanslı ortak mod akımın ekrandan şasiye geçmesini engeller; bu yüzden 360° kelepçe kullanılır.',
    },
    {
      q: 'Düzenli çift burgu (twisted pair) kablo manyetik kuplajı neden azaltır?',
      options: [
        'İletkenlerin direncini sıfıra indirdiği için',
        'Ardışık burguların oluşturduğu küçük halkalarda endüklenen gerilimlerin birbirini götürmesi sayesinde',
        'Kabloyu elektriksel olarak yalıttığı için',
        'Yalnızca yüksek gerilimlerde çalıştığı için',
      ],
      answer: 1,
      explain: 'Burgu, gidiş-dönüş halkasını küçük ve zıt yönlü alt halkalara böler. Düzgün bir dış manyetik alanın bu halkalarda endüklediği gerilmeler toplamda birbirini götürür; bu nedenle manyetik girişime karşı etkilidir.',
    },
  ],
};
