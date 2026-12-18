export default {
  id: 4,
  number: '04',
  label: 'DFT & FFT',
  title: 'DFT ve FFT: Spektrumun Mikroskobu',
  subtitle: 'Sonlu bir kayıttan frekansları çıkarmak; sızıntı, pencereleme ve kelebeklerle hız kazanmak.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'spectrum',
  labLabel: 'DFT/FFT Spektrum Laboratuvarı',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'DFT: Sonlu Kayıttan Spektruma',
      narration: `Bilgisayarda hiçbir sinyal sonsuz değildir; elimizde N tane örnek vardır. Ayrık Fourier dönüşümü, bu sonlu kaydı N tane karmaşık frekans bileşenine ayırır. Formül, her örneği bir karmaşık üstel ile çarpıp toplar; çıkan X[k] değeri k'ıncı frekans için genlik ve fazı taşır. Frekans çözünürlüğü, örnekleme hızının N'e bölümüdür. Örneğin sekiz kilohertzde altmış dört örnek alırsak her kutu yüz yirmi beş hertz genişliğinde olur. Gerçek bir sinyalin DFT'si eşlenik simetriktir; biz genellikle sıfırdan Nyquist'e kadar olan yarıyı çizeriz. Kutuların merkez frekansları tam olarak k çarpı fs bölü N değerindedir; başka frekanslar bu kutuların arasına düşer.`,
    },
    {
      id: 'ch04-s2',
      title: 'FFT: Kelebek Hızı',
      narration: `DFT'nin doğrudan hesabı N kare karmaşık çarpım ister; bin örnek için bir milyon işlem demektir. 1965'te Cooley ve Tukey'in popülerleştirdiği hızlı Fourier dönüşümü, bu hesabı logaritmik sayıda aşamaya böler. Radix iki kelebek yapısı, N uzunluğundaki dönüşümü her aşamada ikiye böler; log iki tabanında N aşama, her aşamada N bölü iki kelebek vardır. Böylece işlem sayısı N çarpı logN mertebesine iner. Bin yirmi dört örnek için doğrudan hesap yaklaşık bir milyon karmaşık çarpım kullanırken FFT beş bin civarında çarpımla işi bitirir. Bu hız sıçraması, gerçek zamanlı spektrum analizini ve OFDM'i mümkün kıldı. Kelebekler aynı veri üzerinde yerinde çalıştığı için ek bellek gerektirmez; bu da gömülü işlemcilerde büyük avantaj sağlar.`,
    },
    {
      id: 'ch04-s3',
      title: 'Sızıntı ve Pencereleme',
      narration: `DFT'nin ince bir varsayımı vardır: elinizdeki N örneklik kayıt, sonsuz periyodik bir sinyalin bir periyodu gibi düşünülür. Kaydı kesmek, sinyali bir dikdörtgen pencereyle çarpmak demektir. Sinyal periyottan tam sayı katı içermiyorsa kenarlar birbirine dikilmez ve frekans enerjisi komşu kutulara sızar; buna spektral sızıntı denir. Dikdörtgen pencerenin yan lobları yalnızca eksi on üç desibel civarındadır. Hann, Hamming ve Blackman pencereleri kenarları yumuşatır; yan lobları sırasıyla yaklaşık otuz bir, kırk üç ve elli sekiz desibele indirir. Karşılığında ana lob genişler, yani iki yakın tonu ayırma gücü bir miktar azalır. Pratikte sinyal periyodunu örnek sayısına tam bölecek biçimde ölçüm yapmak mümkünse sızıntı zaten çok küçük kalır.`,
    },
    {
      id: 'ch04-s4',
      title: 'Çözünürlük ve Pencere Seçimi',
      narration: `Frekans çözünürlüğü, iki ayrı tonu spektrumda ayırt edebilme yeteneğidir ve temelde kayıt süresine bağlıdır: delta f eşittir fs bölü N, aynı zamanda bir bölü kayıt süresi T. Kırk sekiz kilohertzde bin yirmi dört örnek, kırk altı nokta sekiz yüz yetmiş beş hertzlik kutu aralığı verir. Bu, kırk altı hertzden yakın iki tonun bu kayıtla ayrılamayacağı anlamına gelir. Başa sıfır eklemek, yani zero padding, spektrumu daha sık örnekler ve tepe noktalarını daha pürüzsüz gösterir; ama gerçek çözünürlüğü artırmaz. Pencere seçimi sızıntı ile çözünürlük arasında bir denge kurar: dar ana lob için dikdörtgen, temiz taban için Hann veya Blackman tercih edilir. Ölçüm süresini uzatmak, aynı donanımla daha ince frekans ayrıntısı görmenin en güvenilir yoludur.`,
    },
    {
      id: 'ch04-s5',
      title: 'Spektrumları Okumak',
      narration: `Bir spektrumu okurken önce ölçeğe bakarız: tepe değerleri mi, yoksa desibel mi? Desibel, yirmi çarpı logaritma on tabanında genlik oranıdır; böylece çok geniş dinamik aralık tek ekrana sığar. Gürültü tabanı, pencerenin ve kayıt uzunluğunun etkisiyle görünür hale gelir. FFT işleme kazancı, uzun kaydın gürültüyü daha fazla bastırmasını sağlar. Bir tonun gücünü gürültü tabanından okumak isterken pencerenin eşdeğer gürültü bandını hesaba katmak gerekir. Parseval teoremi zaman ve frekans alanındaki enerjinin korunduğunu söyler. Spektrum analizörü, bu matematiksel dönüşümü ekranda canlı olarak gösteren bir laboratuvar aletidir. Böylece ölçülen spektrumdan hem sinyal bileşenlerini hem de gürültünün dağılımını güvenle okuyabiliriz.`,
    },
  ],
  quiz: [
    {
      q: '48 kHz örnekleme hızıyla 1024 örnek alınıyor. DFT kutu aralığı (frekans çözünürlüğü) kaçtır?',
      options: ['4,69 Hz', '21,5 Hz', '46,875 Hz', '1024 Hz'],
      answer: 2,
      explain: 'Δf = fs/N = 48000/1024 = 46,875 Hz. Kayıt süresi T = N/fs ≈ 21,3 ms olduğundan Δf = 1/T de aynı sonucu verir.',
    },
    {
      q: 'Spektruma sıfır eklemek (zero padding) ne sağlar?',
      options: [
        'Gerçek frekans çözünürlüğünü iyileştirir ve yakın iki tonu ayırır.',
        'Spektrumun daha sık aralıklarla hesaplanmasını sağlar; tepe enterpolasyonunu iyileştirir ama gerçek çözünürlüğü artırmaz.',
        'Sızıntıyı tamamen yok eder.',
        'Gürültü tabanını yükseltir.',
      ],
      answer: 1,
      explain: 'Çözünürlük gerçek gözlem süresi T = N/fs ile belirlenir. Sıfır eklemek aynı kaydın DTFT’sini daha sık noktalarda örnekler; yakın iki tonu ayırmak için daha uzun gerçek kayıt gerekir.',
    },
  ],
};
