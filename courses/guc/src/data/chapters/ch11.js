export default {
  id: 11,
  number: '11',
  label: 'EMC & KORUMA',
  title: 'EMC, Koruma ve Güvenilirlik',
  subtitle: 'Hızlı anahtarların gölgesinde: dv/dt gürültüsü, topraklama, koruma ve arıza modları.',
  accent: '#ff8f6b',
  accent2: '#facc15',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'dv/dt ve di/dt: Gürültünün Doğuşu',
      narration: 'Güç elektroniğinin en gürültülü anı, bir anahtarın açılıp kapandığı nanosaniyelerdir. 400 voltluk bir anahtar düğümü 20 nanosaniyede yükselirse gerilim değişim hızı saniyede yirmi milyon volt olur. Komütasyon çevrimindeki parazitik endüktans, hızlı akım değişimiyle birlikte gerilim sıçramaları doğurur; anahtarın çıkış kapasitesiyle halkalanarak onlarca megahertzde salınım yapar. Bu hızlı kenarlar, Miller kapasitesi üzerinden kapıya ve toprak kapasiteleri üzerinden şasiye akım enjekte eder; yayılan ve iletilen gürültünün kaynağı budur. Çözüm tek bir şeydir: anahtarlama çevriminin alanını küçültmek, dönüş yollarını kısa tutmak, uygun kapı direnci ve snubber seçmek. Bu yüzden hızlı anahtarlarda yerleşim, devre şeması kadar önemlidir.',
    },
    {
      id: 'ch11-s2',
      title: 'EMI, Filtreler ve Topraklama',
      narration: 'Elektromanyetik uyumluluk iki cepheden sınanır: iletim ve ışıma. Anahtarlama gürültüsü genellikle 150 kilohertz ile 30 megahertz arasında kablolar üzerinden iletilir; bunun için önce diferansiyel mod ve ortak mod ayrımı yapılır. Diferansiyel mod akımı hat ile nötr arasında zıt yönlerde akar, X kondansatörü ve diferansiyel şokla bastırılır. Ortak mod akımı ise her iki hatta aynı yönde akıp topraktan döner; Y kondansatörleri ve ortak mod şoklarıyla süzülür. Topraklama, ekranlama ve yıldız noktası düzeni bu akımın nereye döneceğini belirler. PCB’de yüksek akım değişim hızına sahip döngüleri kısa ve geniş bakırla kurmak, gerilim referansını güç dönüşünden ayrı tutmak ve kapı yollarını ekranlamak temel kurallardır. CISPR 11 ve CISPR 32 sınırları testte doğrulanır. İyi bir PCB yerleşimi, filtreden önce gürültünün kaynağını küçültür.',
    },
    {
      id: 'ch11-s3',
      title: 'Koruma: Aşırı Akım, Gerilim ve Sıcaklık',
      narration: 'Güç devreleri mikrosaniyeler içinde kendini yok edebilecek enerjiler taşır; koruma bu yüzden isteğe bağlı değil, tasarımın çekirdeğidir. Kapı sürücüsü, anahtarın aşırı akımını doygunluk algılamasıyla izler; kısa devrede akım hızla yükselirken doyma gerilimi de artar ve sürücü birkaç mikrosaniye içinde kapıyı yumuşakça kapatır. Daha yavaş korumalarda akım sensörü veya şönt direnç üzerinden ölçülen akım, periyot periyot sınırlanır; aşırı yükte darbe genişliği kısaltılır. Aşırı gerilimde TVS diyotları ve varistörler enerjiyi emer; girişteki ani akım NTC veya röleyle sınırlanır. Sigortaların erime enerjisi, yarı iletkenin kısa devre dayanımıyla uyumlu seçilmelidir. Elektrikli araçlarda aktif kısa devre, motoru güvenli torkla durdurmak için kullanılır. Koruma gecikmesi, yarı iletkenin kısa devre dayanımından kısa olmalıdır.',
    },
    {
      id: 'ch11-s4',
      title: 'Güvenilirlik ve Arıza Modları',
      narration: 'Bir güç dönüştürücüsünün ömrü, tek bir iyi günle değil, on yıl boyunca süren termal yorulmayla ölçülür. Güvenilirlikte banyo eğrisi olarak bilinen arıza hızı eğrisi; erken arızaları, kararlı kullanım ömrünü ve aşınma bölgesini anlatır. Kararlı bölgede arıza hızı, milyar cihaz saati başına arıza sayısıyla ifade edilir. Sıcaklık her on santigrat derece arttığında birçok kimyasal bozulma mekanizmasının hızı yaklaşık iki katına çıkar; bu yüzden bağlantı sıcaklığını düşürmek ömrü uzatır. Güç çevrimleri lehim ve bağ teli yorulmasına yol açar; sıcaklık salınımının büyüklüğü ve sayısı ömrü belirler. FMEA, derating ve hızlandırılmış testlerle zayıf noktalar tasarım aşamasında bulunur. Güvenilirlik, tasarımın son adımı değil, baştan sona süren bir disiplindir.',
    },
  ],
  quiz: [
    {
      q: 'Anahtar düğümü 400 V’tan 0 V’a 20 ns’de düşüyorsa ortalama dv/dt ne kadardır?',
      options: [
        '2 V/ns (2×10⁶ V/s)',
        '20 V/ns (2×10⁷ V/s)',
        '200 V/ns (2×10⁸ V/s)',
        '0,05 V/ns',
      ],
      answer: 1,
      explain: 'dv/dt = ΔV/Δt = 400 V / 20 ns = 20 V/ns = 20 × 10⁹ V/s = 2 × 10⁷ V/s. Bu hız, parazitik kapasiteler üzerinden akım enjekte eder: i = C·dv/dt; örneğin 20 pF kapasite için 0,4 A’lık bir tepe akımı doğar.',
    },
    {
      q: 'Arrhenius kuralına göre sıcaklık her 10 °C arttığında bozulma hızı iki katına çıkıyorsa, çalışma sıcaklığı 55 °C’den 85 °C’ye çıkan bir kondansatörün ömrü yaklaşık nasıl değişir?',
      options: [
        'Yaklaşık 2 kat uzar',
        'Yaklaşık 3 kat kısalır',
        'Yaklaşık 8 kat kısalır',
        'Değişmez; sıcaklık ömrü etkilemez',
      ],
      answer: 2,
      explain: 'Sıcaklık farkı 85 − 55 = 30 °C, yani üç adet 10 °C artışı vardır. Her adımda hız yaklaşık iki katına çıktığından bozulma hızı 2³ = 8 katına çıkar; yaklaşık ömür 1/8’e, yani 8 kat kısalır. Bu yüzden termal tasarım ve derating güç elektroniğinde hayati önemdedir.',
    },
  ],
};
