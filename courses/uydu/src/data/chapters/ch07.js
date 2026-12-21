export default {
  id: 7,
  number: '07',
  label: 'YER İSTASYONU',
  title: 'Yer İstasyonu ve Antenler',
  subtitle: 'Uzaydaki zayıf sinyali toplayıp desibellerini geri kazandıran çanak, LNB, BUC ve SDR zinciri.',
  accent: '#5ad7e8',
  accent2: '#8fb4ff',
  lab: 'pass',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Parabol Aynanın Fiziği',
      narration: `Yer istasyonunun kalbi parabolik çanak antenidir. Bir paraboloitin her noktası, odaktan gelen ışınları yansıtarak eksene paralel bir demete dönüştürür; tersine, uzaktan gelen düzlem dalgaları da tek bir odak noktasında toplar. Bu geometrik özellik sayesinde çanak, sinyali temiz bir hüzme olarak yönlendirir ve çok yüksek kazanç sağlar. Çanağın odak uzaklığının çapına oranı, besleme düzenini ve yan lobları belirler. Yüzey hassasiyeti dalga boyunun küçük bir kesri kadar olmalıdır; bu yüzden yüksek frekanslı Ka bant antenleri çok daha pürüzsüz ve dikkatle hizalanmış yüzeyler ister. Rüzgâr ve ısıl esneme de hüzmenin kaymasına yol açabilir. Ayrıca çanak yüzeyinin yan lobları, komşu uydulardan gelen girişimi bastıracak kadar düşük tutulmalıdır.`,
    },
    {
      id: 'ch07-s2',
      title: 'LNB, BUC ve G/T: Alıcıyı Sessizleştirmek',
      narration: `Antenin odağında iki önemli cihaz oturur. Alçak gürültülü blok dönüştürücü, yani LNB, gelen çok yüksek frekanslı zayıf sinyali birkaç desibel gürültüyle yükseltip koaksiyel kablonun taşıyabileceği L bandına, yaklaşık 950 ile 2150 megahertz arasına indirir. Verici yönde ise blok yükselteç dönüştürücü, yani BUC, modemden gelen L bandı sinyalini yukarı frekansa çevirip yükseltir ve çanağa gönderir. Alıcının başarısı G bölü T ile ölçülür: anten kazancının, sistemin toplam gürültü sıcaklığına oranı. LNB’nin gürültü sıcaklığı, kablo ve alıcı kayıpları bu toplama girer. Bu yüzden büyük anten kadar sessiz bir alıcı zinciri de link bütçesini doğrudan kurtarır. Böylece gökyüzünden gelen birkaç pikovatlık sinyal, dinlenebilir bir seviyeye taşınır.`,
    },
    {
      id: 'ch07-s3',
      title: 'RF Zinciri: Modemden Çanağa',
      narration: `Bir yer istasyonunun sinyal zinciri iki yönlü çalışır. Aşağı yönde çanak, alınan mikrodalga sinyali odağa odaklar; LNB onu yükseltip L bandına çevirir ve koaksiyel kablo üzerinden modem odasına taşır. Modem sinyali sayısallaştırır, taşıyıcı ve zamanlamayı kilitler, ileri hata düzeltmesini çözer ve veri paketlerini çıkarır. Yukarı yönde modem veriyi modüle eder, BUC onu yukarı frekansa çevirip güçlendirir ve dalga kılavuzu üzerinden çanağın beslemesine gönderir. Her bağlantı noktasında kayıp ve yansıma vardır; bu yüzden yüksek frekanslarda dalga kılavuzları kısa ve düzgün tutulur, konnektörler sıkıca yalıtılır. Doğru polarizasyon hizalaması da sinyal kalitesini belirler. Sistemdeki her desibel kayıp, yağmur marjından doğrudan çalar; bu yüzden ölçüm ve bakım düzenli yapılır.`,
    },
    {
      id: 'ch07-s4',
      title: 'Takip: Azimut, Elevasyon ve Kutup Koordinatları',
      narration: `Alçak yörüngeli bir uydu gökyüzünde sabit durmaz; bir geçiş boyunca ufuktan doğar, yükselir ve birkaç dakika içinde batar. Yer istasyonu bu hareketi iki açıyla izler: kuzeyden saat yönünde ölçülen azimut ve ufuk düzleminden yukarı ölçülen elevasyon. TLE verisinden hesaplanan bu açı değerleri, anten sürücüsüne sürekli komut olarak gider. Çanak, öngörülen konuma yönelirken küçük bir koni taraması veya tek darbelik takip yan loblardaki sapmayı düzeltir. En yüksek elevasyon anındaki geçiş en kısa yolu ve en güçlü sinyali verir. Bir geçişin başlangıcına AOS, en yüksek noktasına TCA, bitişine LOS denir. Modern istasyonlar aynı anda birden fazla uyduyu izleyebilmek için birden çok anten ve hızlı sürücülerle donatılır.`,
    },
    {
      id: 'ch07-s5',
      title: 'SDR Alıcı: Sinyali Yazılıma İndirmek',
      narration: `Yazılım tanımlı radyo, geleneksel alıcının analog zincirini olabildiğince kısaltıp işlemenin çoğunu yazılıma taşır. Antenden gelen sinyal LNB ile güçlendirilip L bandına indirilir; ardından hızlı bir analog-sayısal dönüştürücü sinyali örnekler. Sayısal akış bilgisayara ulaşır ve orada filtrelenir, karıştırılır, Doppler kayması düzeltilir, demodüle edilir ve çözülür. Bir spektrum yazılımı, sinyalin su altı şelalesi gibi kayan izini gösterir; uydu geçerken bu iz bir S eğrisi çizer. Açık kaynaklı araçlar sayesinde öğrenciler küçük bir çanak ve SDR kartıyla gerçek uydu telemetrisini dinleyebilir ve çözebilir. Örnekleme hızı ve kazanç ayarları doğru seçildiğinde, küçük bir antenle bile telemetri paketleri net biçimde okunabilir ve uydunun sağlığı izlenebilir.`,
    },
  ],
  quiz: [
    {
      q: '12 GHz’de 2,4 m çapında, verimi %65 olan bir parabol çanağın kazancı yaklaşık kaç dBi’dır? (λ = c/f ≈ 0,025 m)',
      options: [
        'Yaklaşık 24 dBi',
        'Yaklaşık 36 dBi',
        'Yaklaşık 48 dBi',
        'Yaklaşık 65 dBi',
      ],
      answer: 2,
      explain: 'G = η(πD/λ)² = 0,65 × (π×2,4/0,025)² ≈ 0,65 × 90 950 ≈ 59 100 → 10log₁₀(59 100) ≈ 47,7 dBi ≈ 48 dBi. Hüzme genişliği de yaklaşık 70λ/D ≈ 0,73° olur.',
    },
    {
      q: 'Uydu alıcı sisteminde LNB’nin (alçak gürültülü blok dönüştürücü) görevi nedir?',
      options: [
        'Gelen zayıf mikrodalga sinyali düşük gürültüyle yükseltip daha kolay taşınan L bandına (≈950–2150 MHz) indirmek.',
        'Modemden gelen sinyali yükseltip çanağa göndermek.',
        'Uydunun güneş panellerini güneşe yönlendirmek.',
        'Sinyali doğrudan sayısal veri paketlerine çözmek.',
      ],
      answer: 0,
      explain: 'LNB çanaktaki beslemeden gelen yüksek frekanslı çok zayıf sinyali düşük gürültü sıcaklığıyla yükseltir ve koaksiyel kablonun düşük kayıpla taşıyabileceği L bandına çevirir. Verici yöndeki karşılığı BUC’tur; paket çözme işlemi modemdedir.',
    },
  ],
};
