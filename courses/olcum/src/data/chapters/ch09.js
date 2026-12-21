export default {
  id: 9,
  number: '09',
  label: 'EMC ÖN ÖLÇÜM',
  title: 'EMC Ön Ölçüm ve Saha Testi',
  subtitle: 'İletilen ve yayılan emisyonlar, LISN, anten faktörü, saha ölçümü ve ön uygunluk.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch09-s1',
      title: 'EMC ve LISN',
      narration: `Elektromanyetik uyumluluk, bir cihazın hem kendi gürültüsünü sınırlı tutması hem de başkalarının gürültüsüne dayanması demektir. İletilen emisyonlar, tipik olarak 150 kilohertz ile 30 megahertz arasında şebeke kabloları üzerinden ölçülür. Bunun için hattan gelen gürültüyü 50 ohm’luk alıcıya aktaran ve cihazı şebekeden ayırıp empedansını standartlaştıran bir LISN kullanılır. CISPR 32 sınıf B sınırları, 0,15 ile 0,5 megahertz arasında 66 desibel mikrovlttan 56 desibel mikrovolta doğrusal olarak iner; 0,5 ile 5 megahertz arasında 56, 5 ile 30 megahertz arasında 60 desibel mikrovolttur. 56 desibel mikrovolt, 50 ohm üzerinde yaklaşık 0,63 milivolt ve eksi 51 dBm demektir. LISN’in 50 ohm ve 50 mikrohenrylik elemanları bu ölçümü tekrarlanabilir kılar.`,
    },
    {
      id: 'ch09-s2',
      title: 'Antenler, Alan ve Yayılan Emisyon',
      narration: `Yayılan emisyonlar, 30 megahertz ile 1 gigahertz arasında antenlerle havadaki elektrik alanını ölçerek değerlendirilir. Geniş bantlı çift konili, log periyodik ve boynuz antenler bu aralığı parçalara böler. Bir vericinin uzak alandaki elektrik alanı, karekök içinde 30 çarpı güç çarpı kazanç bölü mesafe ile hesaplanır. Örneğin 10 miliwattlık bir kaynak üç metrede metre başına 0,183 volt, yani 105 desibel mikrovlt bölü metre alan üretir; on metrede bu değer 10,5 desibel daha düşük olur. CISPR 32 sınıf B yayılan sınırları on metrede 30 ile 230 megahertz arasında 30, 230 megahertz ile 1 gigahertz arasında 37 desibel mikrovlt bölü metredir. Üç metre ölçümünde bu sınırlara yaklaşık 10,5 desibel eklenir. Anten faktörü ve kablo kaybı, alıcı gerilimini alan şiddetine çevirir.`,
    },
    {
      id: 'ch09-s3',
      title: 'Alan Probu ve Ön Uygunluk',
      narration: `Ürün geliştirirken pahalı akredite testi beklemeden önce ön uygunluk ölçümü yapmak zaman ve para kazandırır. Bir spektrum analizörüne bağlanan yakın alan probları, baskı devre üzerindeki yüksek frekanslı akım ve gerilimlerin nerede yoğunlaştığını haritalar. Uzak alan ölçümünde ise alıcının okuduğu gerilime anten faktörü ve kablo kaybı eklenerek alan şiddeti bulunur. Örneğin alıcı 20 desibel mikrovolt okurken anten faktörü 15 desibel bölü metre ve kablo kaybı 2 desibel ise elektrik alanı 37 desibel mikrovlt bölü metredir. Sınır 40,5 desibel ise ölçülen marj yalnızca 3,5 desibeldir; pratikte en az 6 desibel marj hedeflediğimizden bu sonuç yetersiz kalır. Ön uygunluk, sorunu akredite laboratuvara gitmeden önce yakalamanızı sağlar. Ön uygunluk ölçümleri akredite testin yerine geçmez ama riski büyük ölçüde azaltır.`,
    },
    {
      id: 'ch09-s4',
      title: 'Saha Testi ve Ölçüm Belirsizliği',
      narration: `Saha testleri, ürünü gerçek ortamında ya da kurulum alanında değerlendirir. Alan şiddeti ölçerleri, geniş bantlı ve izotropik olacak şekilde farklı yönlerden gelen alanları toplar. Bir alanın teslim seviyesini belirlerken tek bir nokta yeterli değildir; çevrede birkaç noktada ölçüm alınıp ortalaması ve etkin değeri hesaplanır. Örneğin beş noktada 2,1, 2,4, 2,0, 2,6 ve 2,4 volt bölü metre okunursa ortalama 2,3, etkin değer ise 2,31 volt bölü metredir. Ölçüm sonucu tek başına bir sayı değildir; prob kalibrasyonu, alıcı belirsizliği ve konumlandırma hataları genişletilmiş belirsizlikle birleşir. Karar verirken belirsizlik kadar koruma bandı da hesaba katılmalıdır. Ölçüm belirsizliği, alan şiddeti limitleriyle karşılaştırılırken koruma bandı bırakır.`,
    },
  ],
  quiz: [
    {
      q: 'CISPR 32 Sınıf B iletken emisyon sınırı 0,5–5 MHz arasında 56 dBµV’tur. Bu gerilim 50 Ω üzerinde yaklaşık kaç dBm güce karşılık gelir?',
      options: ['−71 dBm', '−51 dBm', '−31 dBm', '−11 dBm'],
      answer: 1,
      explain: '56 dBµV = 10^(56/20) µV ≈ 631 µV = 0,631 mV. 50 Ω üzerinde P = V²/R = (0,631×10⁻³)²/50 ≈ 7,96×10⁻⁹ W. 10·log10(7,96×10⁻⁹) ≈ −51,0 dBm.',
    },
    {
      q: 'Alıcı 20 dBµV okuyor; anten faktörü 15 dB/m, kablo kaybı 2 dB ise elektrik alan şiddeti ve 40,5 dBµV/m sınıra kalan marj nedir?',
      options: ['37 dBµV/m; 3,5 dB marj', '33 dBµV/m; 7,5 dB marj', '37 dBµV/m; 6 dB marj', '42 dBµV/m; sınır aşıldı'],
      answer: 0,
      explain: 'E = V + AF + CL = 20 + 15 + 2 = 37 dBµV/m. Marj = 40,5 − 37 = 3,5 dB. 6 dB ön uygunluk marjı hedefleniyorsa emisyonun en az 2,5 dB daha düşürülmesi gerekir.',
    },
  ],
};
