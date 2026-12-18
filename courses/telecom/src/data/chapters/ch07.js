export default {
  id: 7,
  number: '07',
  label: 'BAKIRIN SINIRLARI',
  title: 'Bakırın Sınırları',
  subtitle: 'Çift burgudan Gigabit Ethernet’e, DSL’den DOCSIS’e, koaksiyelden PoE’ye: sıradan metallerin içindeki ileri mühendislik.',
  accent: '#ff9d5c',
  accent2: '#49c6b8',
  lab: null,
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Çift Burgu: Gürültüyü Kandırmak',
      narration: `Bakır, mükemmel bir iletken olsa da çevresindeki elektrik gürültüsünü de aynı hevesle toplar. Çözümün ilk parçası diferansiyel sinyaldir: Bilgiyi tek telin toprağa göre geriliminde değil, iki tel arasındaki farkta taşırız. Gürültü her iki tele de hemen hemen aynı biçimde bindiği için alıcı iki gerilimi birbirinden çıkardığında gürültü büyük ölçüde silinir. İkinci parça ise telleri düzenli aralıklarla birbirine burgulamaktır; böylece manyetik gürültü her iki tele eşit ve zıt yönlerde etki eder. Ethernet kablolarında dört adet yüz ohm'luk çift bulunur. Kategoriler, bu çiftlerin ne kadar yüksek frekansa kadar bozulmadan taşıyabildiğini tanımlar: Cat 5e yüz megahertz, Cat 6 iki yüz elli, Cat 6A beş yüz, Cat 8 ise iki bin megahertz.`,
    },
    {
      id: 'ch07-s2',
      title: "Ethernet PHY Evrimi: 10M'den 10G'ye",
      narration: `Ethernet'in büyüleyici tarafı, aynı sekiz telli kabloyu her nesilde daha zeki bir analog haberleşme problemi olarak yeniden keşfetmesidir. İlk 10 megabitlik Ethernet iki çift kullanırken, 100 megabitlik sürüm dört-beş kodlaması ve MLT-3 ile iki çiftte yüz yirmi beş megabod hızına ulaştı. Gigabit Ethernet ise dört çiftin tamamını iki yönlü kullanır: Her çiftte saniyede yüz yirmi beş milyon sembol ve beş seviyeli PAM-5 ile sembol başına iki bit taşınır; dört çarpı iki yüz elli megabit, tam bir gigabit eder. Bunun bedeli yankı ve çapraz karışma iptalidir. On Gigabit Ethernet'te ise her çift saniyede sekiz yüz milyon sembol ve on altı seviyeli PAM-16 taşır; güçlü LDPC kodlaması, eğitim dizileri ve DSL benzeri başlık ve eşitleyicilerle çift başına saniyede iki nokta beş milyar bit bilgi aktarılır. Artık Ethernet kablosu, bir radyo kanalı kadar karmaşık bir analog bağlantıdır.`,
    },
    {
      id: 'ch07-s3',
      title: 'DSL & DOCSIS: Mevcut Kabloyu Zorlamak',
      narration: `Evlere kadar gelen bakır telefon hattı ve televizyon koaksiyeli, çoğu yerde fiberden önce vardı. Mühendisler bu kablolardan daha fazlasını çıkarmayı öğrendi. DSL, telefon hattının yüksek frekans bandını, birbirine dik binlerce küçük alt taşıyıcıya böler; her alt taşıyıcı bir QAM tonu taşır. Hat boyunca yüksek frekanslar daha çok zayıfladığı için her tonun SNR'ı farklıdır; verici her tona o tonun kaldırabileceği kadar bit yükler. Kısa hatlarda G.fast yüz megahertzin üzerine çıkıp gigabitlere yaklaşır. Kablo internet tarafında ise DOCSIS, koaksiyel ağı paylaşımlı bir geniş bant kanal olarak kullanır: Merkezden gelen OFDM kanalı, 4096-QAM'e kadar yoğun düzenler ve OFDMA ile yukarı yönde çoklu erişim. Bakır, doğru modülasyonla sandığınızdan çok daha uzun yaşar.`,
    },
    {
      id: 'ch07-s4',
      title: 'Koaksiyel, PoE ve Saha',
      narration: `Koaksiyel kablonun gücü geometrisindedir: Merkezdeki iletkenin çevresini saran dielektrik ve onu kuşatan örgülü dış iletken, elektromanyetik alanı içeride hapseder. Hem yayılan gürültüyü hem de dışarıdan gelen girişimi büyük ölçüde engeller. Yirmi birinci yüzyılın pratik dehası ise PoE'dir: Ethernet kablosundaki dört çiftin üzerinden, veriyle aynı anda doğru akım gücü de gönderilir. Trafolar veri sinyalini geçirirken DC gücü ayırır; böylece tek bir kablo hem gigabit veri hem de onlarca watt güç taşır. Yine de bakır, güçlü elektromanyetik girişime açıktır; ekranlama, ortak mod bobinleri, ferritler ve doğru topraklama, veri merkezlerinden fabrikalara kadar her yerde gürültüyü dizginlemek için kullanılır.`,
    },
  ],
  quiz: [
    {
      q: '1000BASE-T’te 1 Gbit/s hızı nasıl elde ederiz?',
      options: [
        'Tek çiftte 1.000 MBd PAM-2 kullanarak',
        'Dört çiftin her birinde 125 MBd PAM-5 ile sembol başına 2 bit (4 × 125 MBd × 2 bit)',
        'İki çiftte 500 MBd PAM-16 kullanarak',
        'Dört çiftte 800 MBd PAM-16 ve LDPC kullanarak',
      ],
      answer: 1,
      explain: '1000BASE-T: 4 çift, her çiftte 125 MBd ve PAM-5 (5 seviye; 1 seviye trellis kodu için ayrılır) ile sembol başına 2 bit → 4 × 125 × 2 = 1.000 Mbit/s. PAM-16 + 800 MBd + LDPC ise 10GBASE-T’nin tarifidir.',
    },
    {
      q: 'TDR (zaman alanı reflektometresi) ile bir kabloya darbe gönderiliyor; yansıma 1,0 µs sonra geliyor. Kablo içindeki yayılma hızı 2×10⁸ m/s ise arıza yaklaşık kaç metrededir?',
      options: ['50 m', '100 m', '200 m', '400 m'],
      answer: 1,
      explain: 'Darbe arıza noktasına gidip döner: d = v·t/2 = (2×10⁸ m/s × 1×10⁻⁶ s)/2 = 100 m. Yansımanın büyüklüğü ve işareti arızanın türü (açık/kısa devre/empedans bozukluğu) hakkında ipucu verir.',
    },
  ],
};
