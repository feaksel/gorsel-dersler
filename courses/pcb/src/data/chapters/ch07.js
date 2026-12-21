export default {
  id: 7,
  number: '07',
  label: 'YERLEŞİM',
  title: 'Yerleşim ve Yönlendirme',
  subtitle: 'İyi bir kart, yönlendirmeyle kurtarılmaz: iyi yerleşimle kazanılır. Bileşenleri doğru yere koymak, yolların yarısını kendiliğinden çözer.',
  accent: '#5ad7e8',
  accent2: '#a3e635',
  lab: null,
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Yerleşim: Önce Yer, Sonra Yol',
      narration: `PCB tasarımında en çok zaman kaybettiren hata, bileşenleri rastgele koyup yolları sonra düzeltmeye çalışmaktır. İyi yerleşim, kartın mekanik sınırlarından ve konnektörlerden başlar: konnektörler kenarda olmalı, montaj delikleri ve anten bölgeleri boş bırakılmalıdır. Ardından güç girişi ve regülatörler, besledikleri yüklerin yakınına yerleştirilir. Mikrodenetleyici veya FPGA gibi merkezî yongaların decoupling kondansatörleri, ilgili güç pinlerinin hemen yanına konur; kristal osilatör ise saat pinlerine mümkün olduğunca yakın durur. Analog ve dijital bölgeler ayrılır, yüksek hızlı arayüzler kendi konnektöründen yongaya en kısa yoldan bağlanacak şekilde hizalanır. Yerleşim bittiğinde bağlantı çizgileri, yani ratsnest, ne kadar kısaldıysa tasarım o kadar rahatlar. İyi bir yerleşimde yönlendirme, çoğu zaman kısa ve doğal bir tamamlama gibi görünür.`,
    },
    {
      id: 'ch07-s2',
      title: 'Katman Ataması ve Yönlendirme',
      narration: `Katman ataması, hangi sinyalin hangi katmanda ve hangi yönde koşacağına karar vermektir. Yaygın alışkanlık üst katmanda yatay, alt katmanda dikey ağırlıklı yönlendirme yapmaktır; böylece geçişler azalır ve kanallar tıkanmaz. Yönlendirme sırası önemlidir: önce güç hatları ve saat sinyalleri, sonra diferansiyel çiftler ve yüksek hızlı veri yolları, en son ise yavaş kontrol hatları çizilir. Diferansiyel çiftler birlikte ve simetrik yürütülür, referans düzlemleri değiştirilmez. İzler kırk beş derece köşelerle döner; doksan derece dönüşler keskin köşelerde gereksiz kapasitans ve üretim sorunları yaratır. Yönlendirme tamamlandığında kalan bakır alanlar toprak düzlemine bağlanır ve dikiş via'larıyla birleştirilir; böylece dönüş yolları her yerde hazır olur.`,
    },
    {
      id: 'ch07-s3',
      title: 'Net Sınıfları ve Tasarım Kuralları',
      narration: `Her iz aynı genişlikte ve aynı boşlukta olmak zorunda değildir; ama her izin kurallara uyması gerekir. Tasarım yazılımında netler sınıflara ayrılır: güç hatları geniş bakır ve büyük via'larla, yüksek hızlı tek uçlu hatlar elli ohm kuralıyla, diferansiyel çiftler ise hedef empedans, eşleme ve aralık kurallarıyla yönetilir. Kural motoru, iz genişliği, bakırdan bakıra boşluk, bakırdan deliğe boşluk, via çapı ve pad boyutu gibi sınırları her net için ayrı uygular. Bu kurallar üreticinin yetenek dosyasından, yani tasarımın minimum çizgi ve boşluk değerlerinden türetilir. Kural seti baştan doğru tanımlanırsa, yönlendirme sırasında yapılan her hamle anında denetlenir; sonradan gelen sürpriz DRC hatalarının önü kapanır. Kısacası iyi kurallar, tasarımı baştan disipline eder.`,
    },
    {
      id: 'ch07-s4',
      title: 'Uzunluk Ayarı ve Eşleme',
      narration: `Bazı arayüzlerde bitler aynı saatle örneklenir; bu yüzden veri hatlarının ve saat hattının birbirine kıyasla belirli bir gecikme penceresinde kalması gerekir. DDR bellek veri yolları, paralel veri yolları ve bazı kamera arayüzleri bunun tipik örnekleridir. Tasarımcı, hedef uzunluğu hesaplar ve kısa kalan izleri meander, yani yılan desenleriyle uzatır. Uzunluk farkı doğrudan zaman farkına çevrilir: bakır üzerinde her milimetre yaklaşık altı ile yedi pik saniye demektir. Bu yüzden on milimetrelik fark altmış pik saniyelik bir setup veya hold marjı kaybı yaratabilir. Ayarda dikkat edilmesi gereken nokta, meander kıvrımlarının birbirinden yeterince ayrık olması ve dönüş yolu için altlarında kesintisiz bir referans düzlemi bulunmasıdır. Uzunluk sayacı ve skew raporu, bu işin son kontrolüdür.`,
    },
  ],
  quiz: [
    {
      q: 'Yerleşimde bir mikrodenetleyicinin decoupling kondansatörleri için en doğru konum nerededir?',
      options: [
        'Kartın başka bir köşesinde, güç girişinin yanında',
        'İlgili güç ve toprak pinlerinin mümkün olduğunca yakınında, kısa ve geniş bağlantılarla',
        'Yalnızca alt katmanda, herhangi bir yerde',
        'Konnektörün hemen üzerinde',
      ],
      answer: 1,
      explain: 'Decoupling kondansatörü, akım döngüsü endüktansını küçültmek için yonganın güç/toprak pinlerine mümkün olduğunca yakın yerleştirilir; aksi hâlde ESL ve iz endüktansı etkinliği azaltır.',
    },
    {
      q: 'Yönlendirmede neden 45° köşeler tercih edilir?',
      options: [
        '90° köşelerden daha kısa yol sağladıkları için',
        '90° keskin köşelerin gereksiz kapasitans, empedans süreksizliği ve üretim sorunları yaratmasını önlemek için',
        'Bakır tüketimini yarıya indirdiği için',
        'Yalnızca estetik görünüm için',
      ],
      answer: 1,
      explain: '45° dönüşler 90° köşelere göre daha düzgün akım dağılımı ve daha az parazitik etki sağlar; ayrıca üreticinin asit tuzağı (acid trap) riskini azaltır.',
    },
  ],
};
