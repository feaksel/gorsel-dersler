export default {
  id: 10,
  number: '10',
  label: 'SİNYAL BÜTÜNLÜĞÜ',
  title: 'Sinyal Bütünlüğü ve EMC Kesişimi',
  subtitle: 'Yansıma, çınlama, zemin sıçraması, crosstalk ve ölçüm probunun devreye etkisi. İyi sinyal bütünlüğü, iyi EMC’nin ön koşuludur.',
  accent: '#a78bfa',
  accent2: '#ff6b6b',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Yansıma ve Empedans Uyumsuzluğu',
      narration: `Hızlı bir kenar, iletim hattı boyunca ilerleyen bir dalgadır. Hat sonundaki yükün empedansı hattın karakteristik empedansına eşit değilse enerjinin bir kısmı geri yansır. Yansıma katsayısı, yükten hat empedansı çıkarılıp toplamına bölünerek bulunur. Yansıyan dalga kaynağa dönüp yeniden yansıdığında osiloskopta çınlama ve aşma olarak görülür; aynı enerji çevreye de ışınır. Kenar süresi kısaldıkça hattın elektriksel uzunluğu önem kazanır; kritik uzunluk, kenar süresinin yayılma gecikmesinin iki katına bölümüyle kabaca karşılaştırılır. En basit çözüm, kaynak ucuna hat empedansından sürücü çıkış empedansını çıkaran bir seri sonlandırma direnci koymaktır. Bu, hem sinyali temizler hem de yüksek frekanslı emisyonu azaltır.`,
    },
    {
      id: 'ch10-s2',
      title: 'Ringing, Overshoot ve Zemin Sıçraması',
      narration: `Bir dijital çıkış aynı anda birden çok çıkışı anahtarladığında, paket içindeki bağlantı tellerinin endüktansı üzerinden çok hızlı akım değişimi geçer. Bu di bölü dt, çipin iç toprağına göre şasi toprağında kısa süreli bir gerilim sıçraması yaratır: buna zemin sıçraması denir. Aynı olgu besleme geriliminde de görülür ve çevre izlere gürültü olarak yayılır. Yüksek hızlı CMOS devrelerde onlarca çıkış aynı anda anahtarlanırsa sıçrama lojik eşiği bile aşabilir. Azaltmak için çıkış sayısını gruplayarak anahtarlamak, paket içi güç ve toprak pimlerini çoğaltmak, düşük endüktanslı decoupling kullanmak ve seri sonlandırma ile kenarları yavaşlatmak gerekir. Aşırı hız her zaman daha iyi değildir; çoğu zaman sadece daha gürültülüdür.`,
    },
    {
      id: 'ch10-s3',
      title: 'Crosstalk: Komşu Hatlar Konuşur',
      narration: `Yan yana uzanan iki iz arasında hem kapasitif hem de endüktif kuplaj vardır. Kapasitif kuplaj, gerilim değişimi hızlı olan saldırgan hattan komşuya akım enjekte eder; endüktif kuplaj ise akım değişimi hızlı olan hattan komşuda gerilim endükler. İkisinin birleşimi, hattın yakın ve uzak ucunda farklı polaritelerde gürültü oluşturur. Karışma, izlerin paralel koştuğu uzunluk ve kenar hızıyla artar; aralarındaki mesafeyle azalır. 3W kuralı, mümkünse 10W aralık, katmanlar arası toprak düzlemi, diferansiyel çiftlerde eş uzunluk ve yönlendirme disiplini başlıca araçlardır. Saldırgan saat izini duyarlı analog izlerden uzak tutmak, yazılımdan çok yerleşimle ilgili bir karardır. Diferansiyel çiftlerde iki iz simetrik ve eşit uzunlukta yürütülür; simetri bozulursa diferansiyel sinyalin bir kısmı ortak moda dönüşür ve ışıma olarak ortaya çıkar.`,
    },
    {
      id: 'ch10-s4',
      title: 'Prob Etkisi ve Ölçüm Yalanları',
      narration: `Ölçüm cihazı devreye bağlandığı anda devrenin bir parçası olur. Sıradan bir osiloskop probunun uzun toprak timsahı yaklaşık milimetre başına bir nanohenri endüktans ekler; on santimetrelik toprak teli yüz nanohenri eder ve tipik on pikofaradlık prob kapasitesiyle yaklaşık yüz altmış megahertzde rezonans yapar. Bu yüzden hızlı kenarlarda beklenmedik çınlamalar görebilirsiniz; bunların bir kısmı devrenin değil, probun eseridir. Yaylı toprak ucu, koaksiyel adaptör veya aktif diferansiyel prob kullanmak bu etkiyi azaltır. Akım pensi ve yakın alan probları ise devreye minimum yük bindirir. Ölçmek istediğiniz şeyi ölçtüğünüzden emin olmak için önce probun kendisini tanıyın.`,
    },
  ],
  quiz: [
    {
      q: '10 cm’lik toprak teli (≈1 nH/mm) ve 10 pF giriş kapasitansı olan bir osiloskop probunun rezonans frekansı yaklaşık kaçtır?',
      options: ['1,6 MHz', '16 MHz', '160 MHz', '1,6 GHz'],
      answer: 2,
      explain: 'L = 100 nH, C = 10 pF → f = 1/(2π√(LC)) = 1/(2π√(100×10⁻⁹ × 10×10⁻¹²)) ≈ 159 MHz. Bu yüzden hızlı ölçümlerde yaylı toprak ucu veya koaksiyel adaptör kullanılır.',
    },
    {
      q: 'Aşağıdakilerden hangisi PCB’de crosstalk’u azaltmak için doğru bir yaklaşımdır?',
      options: [
        'İzleri birbirine iyice yaklaştırıp paralel koşu uzunluğunu artırmak',
        'İzler arasındaki mesafeyi artırmak (3W kuralı) ve uygun katman yığınında toprak düzlemine yakın yürütmek',
        'Saat sinyalinin kenar süresini mümkün olduğunca kısaltmak',
        'Dönüş düzlemini kaldırıp tüm izleri tek katmanda toplamak',
      ],
      answer: 1,
      explain: 'Karışma mesafe arttıkça ve paralel koşu uzunluğu azaldıkça düşer; toprak düzlemine yakın şerit hatlar alanları hapseder. 3W kuralı yaklaşık %70 azalma sağlar. Kenarı kısaltmak ise kuplajı artırır.',
    },
  ],
};
