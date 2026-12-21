export default {
  id: 9,
  number: '09',
  label: 'GEÇİŞ TAHMİNİ',
  title: 'Yörünge ve Geçiş Tahmini',
  subtitle: 'TLE’den SGP4’e, AOS’tan LOS’a ve Doppler eğrisine: uydu ne zaman üstünden geçecek?',
  accent: '#7aa2ff',
  accent2: '#5ad7e8',
  lab: 'pass',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'TLE ve SGP4: Yörüngeyi İndirmek',
      narration: `Bir uydunun gelecekteki konumunu kestirmek için önce onun yörünge elemanlarını bilmek gerekir. İki Satırlı Eleman kümesi, yani TLE, uydunun ortalama hareketini, eğimini, çıkış düğümü açıklığını, eksantrikliğini, perijee argümanını ve ortalama anomalisini iki yoğun metin satırında saklar. Bu elemanlar bir referans zamana aittir ve Dünya’nın basıklığı ile atmosfer sürüklemesi gibi bozucuları içeren SGP4 modeliyle ileriye taşınır. Yer istasyonu, kendi konumunu da hesaba katarak uydunun azimut ve elevasyonunu zamanın fonksiyonu olarak hesaplar. TLE güncelliğini yitirdikçe hata büyür; bu yüzden operatörler düzenli olarak yeni eleman kümeleri yayımlar. TLE’ler kamuya açık katalog servislerinden indirilebilir; ancak askeri ya da hassas uyduların elemanları genellikle paylaşılmaz veya kısıtlanır.`,
    },
    {
      id: 'ch09-s2',
      title: 'Geçiş Geometrisi: AOS, TCA, LOS',
      narration: `Bir uydu geçişi, uydunun yer istasyonunun ufuk düzleminden yükselip tekrar batmasıdır. Geometri iki yarıçap ve bir üçgenle anlatılır: Dünya’nın yarıçapı, uydunun yörünge yarıçapı ve istasyonun ufuk çizgisi. Ufuk çizgisi, uydunun görülebildiği en büyük merkez açıyı belirler; irtifa arttıkça bu açı ve dolayısıyla tek geçişte görülen süre büyür. Geçiş üç kritik anla özetlenir: AOS, yani sinyalin ilk duyulduğu an; TCA, yani en yüksek elevasyon ve en kısa menzil anı; LOS, yani sinyalin kaybolduğu an. Elevasyon maskesi düşük tutulursa geçiş uzar ama atmosfer ve binalar sinyali daha çok bozar. Yer istasyonları genellikle on derece civarında bir elevasyon maskesi kullanır; daha düşük açılarda binalar, ağaçlar ve atmosferik soğurma sinyali keser.`,
    },
    {
      id: 'ch09-s3',
      title: 'Doppler Eğrisi: Yaklaşan ve Uzaklaşan Uydu',
      narration: `Uydu yaklaşırken yaydığı radyo dalgaları sıkışır, uzaklaşırken gerilir; bu frekans kaymasına Doppler etkisi denir. Kayma miktarı, uydunun yer istasyonuna göre radyal hızıyla doğru orantılıdır: f D eşittir eksi radyal hız bölü ışık hızı çarpı taşıyıcı frekans. Alçak yörüngede radyal hız saniyede yedi kilometreye yaklaşabilir; bu, 437 megahertzte yaklaşık on bir kilohertzlik, 12 gigahertzte ise üç yüz kilohertzlik bir kayma demektir. Geçiş boyunca kayma pozitiften sıfıra, sonra negatife doğru S harfi çizer. Alıcı bu eğriyi önceden kestirip taşıyıcıyı kaydırarak pahalı bir frekans arama döngüsünden kurtulur. Alıcı yazılımı, bu eğriyi TLE’den önceden hesaplayarak yerel osilatörü zamanla uyumlu biçimde kaydırır ve kilidi korur. Bu işleme Doppler ön-düzeltmesi denir.`,
    },
    {
      id: 'ch09-s4',
      title: 'Erişim Penceresi ve İndirme Planı',
      narration: `Bir yer istasyonu ile uydu arasındaki her geçiş sınırlı bir erişim penceresidir; bu pencerede ne kadar veri indirebileceğiniz bağlantı hızıyla sürenin çarpımına bağlıdır. Örneğin saniyede elli megabit hızında sekiz dakikalık bir geçişte yaklaşık iki virgül dört gigabayt veri aktarılabilir. Birden çok yer istasyonu ve uydu içeren bir takımyıldızda görev planlayıcı, geçişleri çakışmayacak ve uydunun batarya ile termal sınırlarını aşmayacak biçimde çizelgeler. Geçiş sırasında veri öncelik sırasına konur: önce telemetri ve acil olaylar, sonra bilimsel veya görüntü verisi. İyi bir çizelge, kıt geçiş dakikalarını en değerli veriye ayırır. Yerkürenin büyük bölümü denizlerle kaplı olduğundan, yörüngedeki uydular verilerini genellikle bekletip yer istasyonu görüşüne girdiklerinde toplu olarak indirir.`,
    },
  ],
  quiz: [
    {
      q: 'Bir TLE (Two-Line Element) kümesi ile SGP4 modeli arasındaki ilişki için hangisi doğrudur?',
      options: [
        'TLE uydunun fotoğrafıdır; SGP4 bu fotoğrafı sıkıştırır.',
        'TLE belirli bir referans zamanındaki ortalama yörünge elemanlarını taşır; SGP4 bu elemanlardan Dünya’nın basıklığı ve sürükleme gibi bozucu etkileri hesaba katarak konumu ileriye taşır.',
        'SGP4 yalnızca yer istasyonunun hava durumunu tahmin eder; yörüngeyle ilgisi yoktur.',
        'TLE doğrudan uydunun anlık GPS koordinatlarını verir.',
      ],
      answer: 1,
      explain: 'TLE, yörünge elemanlarını ve ortalama hareketi iki satırda taşır. SGP4, bu elemanları referans zamandan ileriye taşıyarak ECI konum ve hız üretir; Dünya’nın basıklığı ve atmosferik sürükleme gibi etkiler modele gömülüdür. TLE eskiyince kestirim hatası büyür.',
    },
    {
      q: 'Alçak yörüngede 7 km/s radyal hıza yaklaşan bir uydu 437 MHz’de yaklaşık ne kadar Doppler kayması üretir? (c ≈ 3×10⁸ m/s)',
      options: [
        'Yaklaşık 1 kHz',
        'Yaklaşık 10 kHz',
        'Yaklaşık 100 kHz',
        'Yaklaşık 1 MHz',
      ],
      answer: 1,
      explain: '|Δf| = f_c · v_r / c = 437×10⁶ × 7000 / (3×10⁸) ≈ 10 200 Hz ≈ 10,2 kHz. Aynı hız 12 GHz’de ≈ 280 kHz kayma yaratır; kayma taşıyıcı frekansıyla doğru orantılıdır.',
    },
  ],
};
