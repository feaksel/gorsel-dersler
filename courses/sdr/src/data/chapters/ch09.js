export default {
  id: 9,
  number: '09',
  label: 'SDR ALICI',
  title: 'Yazılım Tanımlı Alıcı',
  subtitle: 'GNU Radio akış grafiğinden Python’a, IQ kaydından gerçek zamanlı performansa.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: 'ddc',
  labLabel: 'DDC & Desimasyon',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'GNU Radio ve Akış Grafiği',
      narration: `Yazılım tanımlı radyoda akış grafiği, sinyal işleme zincirini görsel bir dille kurmayı sağlar. Kaynak blok donanımdan gelen karma örnekleri üretir; her blok arayüzündeki örnek tipiyle konuşur: karma, gerçek float ya da bayt. Örnekler bağlantı telleri boyunca akar ve her blok bunları dönüştürür. Örneğin bir RTL-SDR kaynağından gelen iki buçuk megaörnek, önce rasyonel yeniden örnekleme ile daha uygun bir hıza iner, alçak geçiren filtreden geçer, kuadratür demodülatörle ses bandına çevrilir ve ses kartına gider. GNU Radio'da bu grafiği hem grafik arayüzle çizebilir hem de Python koduna dönüştürebilirsiniz. Akış grafiği, bloklar arasındaki örnek hızı ilişkisini açıkça görmeyi öğretir.`,
    },
    {
      id: 'ch09-s2',
      title: 'Bloklar: Kaynak, Filtre, Dönüştürücü',
      narration: `Bir SDR akış grafiği az sayıda blok ailesiyle kurulur. Kaynaklar sinyali donanımdan, bir dosyadan ya da bir sinyal üretecinden alır. Filtreler spektrumu şekillendirir: alçak geçiren, bant geçiren, frekans kaydıran FIR filtreler. Çarpıcılar sinyali NCO ile karıştırır. Dönüştürücüler örnek tipini ve hızını değiştirir; rasyonel yeniden örnekleyici pay ve payda oranıyla çalışır. Demodülatörler karma sinyali gerçek ses ya da bit akışına çevirir: zarf, kuadratür, WBFM ve takımyıldız çözücü gibi. Kayıt blokları ise akışı diske yazar. Her bloğun bir örnek hızı, bir gecikmesi ve bir hesaplama maliyeti vardır. Grafiği tasarlamak, bu hızları tutarlı biçimde birbirine bağlamakla başlar.`,
    },
    {
      id: 'ch09-s3',
      title: 'Kayıt, Oynatma ve IQ Dosyaları',
      narration: `Ham IQ kaydı, bir radyo bandının zaman içindeki en eksiksiz fotoğrafıdır. Kaydedilen dosya, örnekleme hızı ve merkez frekansıyla birlikte anlam kazanır; bu bilgiler olmadan dosya yalnızca bir sayı yığınıdır. Karma float otuz iki bit formatında her örnek sekiz bayt yer kaplar; iki buçuk megaörnek saniyede on dokuz megabayt gibi ciddi bir veri üretir. Sekiz bitlik ham dosya bunun dörtte birini kullanırken on altı bitlik dosya yarısını kullanır. Sıkıştırılabilir mi? Gürültüye benzeyen IQ örnekleri sıkıştırmaya pek yüz vermez. Bu yüzden uzun kayıtlar için disk hızı, format seçimi ve bazen yalnızca ilgili bandın kaydedilmesi gerekir. Aynı dosyayı tekrar oynatmak, algoritmaları birebir yinelenebilir koşullarda sınamayı sağlar.`,
    },
    {
      id: 'ch09-s4',
      title: 'GRC’den Python’a: Bir FM Alıcısı',
      narration: `Bir akış grafiği öğrendikten sonra aynı zinciri birkaç satır Python koduyla kurmak, özü görmenin en iyi yoludur. NumPy dizisi olarak okunan karma örnekler önce seyreltilir, sonra karma bir üstel ile çarpılarak istenen kanal tabana taşınır. Tasarımı doğrulanmış bir FIR filtre ile kanal seçilir ve örnekler kısaltılır. Kuadratür demodülatör ardışık örneklerin açı farkını hesaplar; çıkan gerçek ses bir alçak geçiren filtre ve de-emphasis ile temizlenir. Aynı işlemleri GNU Radio bloklarıyla yapmak daha hızlı prototip üretmeyi, Python ile yazmak ise her adımı anlamayı sağlar. Öğrenme yolculuğunda ikisi birbirini besler: önce grafiği kurun, sonra kodla yeniden yazın.`,
    },
    {
      id: 'ch09-s5',
      title: 'Gerçek Zamanlılık ve Performans',
      narration: `Gerçek zamanlı bir SDR, saniyede milyonlarca örneği örnek başına birkaç on işlem bütçesiyle işlemek zorundadır. Örnek hızı iki katına çıktığında işlem yükü de iki katına çıkar; bu yüzden seyreltmeyi zincirin mümkün olan en başında yapmak hayat kurtarır. Bloklar arası tamponlar kısa tutulursa gecikme azalır, uzun tutulursa ani işlemci dalgalanmalarına karşı dayanıklılık artar. CPU'da vektörel komutlar ve önbellek dostu işlemler büyük fark yaratır; yüksek hızlarda ise iş yükü FPGA ya da GPU'ya devredilir. Ekranda görülen O harfleri, çıktı tamponunun boşaldığını ve örnek kaybedildiğini gösterir. Kararlı bir akış için örnek hızı, tampon boyu ve işlemci gücü birlikte tasarlanmalıdır.`,
    },
  ],
  quiz: [
    {
      q: '2,4 MS/s hızında karma float32 (8 bayt/örnek) IQ kaydı 10 saniyede yaklaşık ne kadar yer kaplar?',
      options: ['19,2 MB', '48 MB', '192 MB', '1,92 GB'],
      answer: 2,
      explain: '2,4×10⁶ örnek/s × 8 bayt = 19,2 MB/s; 10 saniyede 192 MB eder. Aynı kayıt int16 (4 bayt) ile 96 MB, uint8 (2 bayt) ile 48 MB olur.',
    },
    {
      q: 'GNU Radio akış grafiğinde bir bloğun çıkış örnek hızı, giriş hızından farklıysa bu farkı hangi blok türü düzenler?',
      options: [
        'Yalnızca kaynak blokları',
        'Rasyonel yeniden örnekleyici (interpolasyon/desimasyon oranlarıyla) veya desimasyon/interpolasyon blokları',
        'Yalnızca ses kartı',
        'Takımyıldız çözücü',
      ],
      answer: 1,
      explain: 'Rational Resampler gibi bloklar interpolation ve decimation çarpanlarıyla örnek hızını oranlı olarak değiştirir; FIR filtre ve desimasyon blokları da hız dönüşümü yapar.',
    },
  ],
};
