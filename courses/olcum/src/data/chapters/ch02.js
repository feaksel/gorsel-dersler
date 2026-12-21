export default {
  id: 2,
  number: '02',
  label: 'OSİLOSKOP',
  title: 'Osiloskop',
  subtitle: 'Görünmeyen sinyali zaman ekseninde görünür kılan cihaz: bant genişliği, örnekleme, trigger ve hafıza.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: 'scope',
  labLabel: 'Osiloskop Tezgâhı',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Osiloskop Neye Bakar?',
      narration: `Osiloskop, bir gerilimin zamanla nasıl değiştiğini gösteren bir grafik çizer. Girişteki zayıflandırıcı ve yükselteç sinyali ekranın dikey bölmelerine sığdırır; yatay taban ise zamanı ölçer. Sekiz dikey ve on yatay bölmeli tipik bir ızgarada, 2 volt bölme ve 1 milisaniye bölme ayarıyla 4 volt tepe-tepe bir sinüs tam iki dikey bölme kaplar. Bir kilohertzlik sinüsün periyodu 1 milisaniye olduğundan her yatay bölmede bir çevrim görünür. Ölçüm yapmadan önce dikey ölçek, yatay ölçek, kutuplama, bant genişliği ve trigger ayarlarını okumak gerekir; ekrandaki şekil ancak bu ayarlarla anlam kazanır. Sinyal önce uygun dikey zayıflandırıcıdan geçirilmeden ölçülmez.`,
    },
    {
      id: 'ch02-s2',
      title: 'Bant Genişliği ve Yükselme Süresi',
      narration: `Osiloskopun bant genişliği, sinüs genliğinin yüzde yetmiş bire, yani eksi üç desibele düştüğü frekanstır. Zaman alanındaki karşılığı ise yükselme süresidir: Gauss yanıtlı bir sistemde yükselme süresi yaklaşık 0,35 bölü bant genişliğidir. Yüz megahertzlik bir osiloskop bu yüzden en iyi durumda 3,5 nanosaniyelik bir kenar gösterebilir. Bir nanosaniyelik gerçek kenarı doğru okumak için en az 350 megahertz, biçimi bozmadan görmek için ise daha geniş bant gerekir. Sinyalin kendi yükselme süresi ile osiloskopunki karesel olarak toplanır; yavaş bir osiloskop hızlı kenarı yuvarlak gösterir ve yükselme süresini olduğundan uzun ölçer. Bu yüzden bant genişliği, osiloskop seçiminin ilk maddesidir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Örnekleme ve Aliasing',
      narration: `Dijital osiloskop sinyali belirli aralıklarla örnekler. Nyquist kuralına göre örnekleme hızı, sinyaldeki en yüksek frekansın en az iki katı olmalıdır. On megahertzlik bir sinüsü saniyede on iki milyon örnekle izlerseniz, yetersiz örnekleme yüzünden ekranda iki megahertzlik sahte bir dalga görürsünüz; aradaki fark, yani 12 eksi 10, iki megahertzlik alias frekansıdır. Güvenli örnekleme için yirmi megahertzin üzerine çıkmalı, pratikte beş ila on kat fazlasını hedeflemelisiniz. Hafıza derinliği de önemlidir: saniyede bir milyar örnekle bir milisaniye yakalamak bir milyon nokta ister. Kayıt uzunluğu, yakalama süresi ile örnekleme hızının çarpımıdır. Anti-alias süzgeci, örnekleyiciden önce yüksek frekansları bastırarak bu tuzağı önler.`,
    },
    {
      id: 'ch02-s4',
      title: 'Trigger: Dalgayı Sabitlemek',
      narration: `Osiloskop ekranını doldurmak kolaydır; zor olan aynı dalgayı her seferinde aynı yerde tutmaktır. Trigger, sinyalin belirlediğiniz bir seviyeyi seçtiğiniz kenarda geçmesini bekler ve kaydı o anda başlatır. Örneğin sıfır üç virgül üç voltluk bir kare dalgayı 1,65 voltta yükselen kenarda tetiklerseniz, her yakalama yükselen kenarın aynı noktasından başlar ve ekrandaki görüntü sabit kalır. Tetikleme olmadan dalga ekranda rastgele kayar. Otomatik kip sinyal olmasa bile ekranı tazeler; normal kip yalnızca tetik geldiğinde günceller; tek kip ise tek bir olayı yakalar. Holdoff süresi, tekrarlayan karmaşık darbelerde yanlış tetiklemeyi önler. Trigger seviyesi sinyalin doğru bölgesinde seçilmelidir.`,
    },
    {
      id: 'ch02-s5',
      title: 'Dikey Çözünürlük, Hafıza ve Ölçüm',
      narration: `Bir osiloskop ekranındaki dikey çözünürlük, analog dijital çeviricinin bit sayısıyla sınırlıdır. Sekiz bitlik bir çevirici 256 seviye verir. Sekiz bölme ve bölme başına iki volt ile on altı voltluk tam ölçekte her seviye 62,5 milivolta karşılık gelir; yani bir en küçük anlamlı bit. Gerçek bir cihazda gürültü ve bozulma nedeniyle etkin bit sayısı daha düşüktür. Örneğin sinyal gürültü ve bozulma oranı 44 desibel ise etkin bit sayısı, 44 eksi 1,76 bölü 6,02 ile yaklaşık 7 bit çıkar. Derin hafıza, yavaş sinyalleri uzun süre kaydedip yakınlaştırmaya izin verir. Vpp, etkin değer ve yükselme süresi gibi otomatik ölçümler bu örneklerden hesaplanır. Ölçüm belirsizliğini raporlarken bu sınırları da düşünmek gerekir.`,
    },
  ],
  quiz: [
    {
      q: 'Yükselme süresi 1 ns olan bir kenarı, osiloskopun kendi yükselme süresi kenarın en fazla üçte biri olacak şekilde ölçmek için osiloskop bant genişliği en az yaklaşık kaç olmalıdır? (tr ≈ 0,35 / BW)',
      options: ['350 MHz', '1,05 GHz', '3,5 GHz', '10,5 GHz'],
      answer: 1,
      explain: 'Sinyalin bant genişliği 0,35 / 1 ns = 350 MHz’dir. Osiloskopun yükselme süresi en fazla 1 ns / 3 ≈ 333 ps olmalıdır; bu da BW ≈ 0,35 / 333 ps ≈ 1,05 GHz gerektirir. Böylece toplam ölçülen yükselme süresi √(1² + 0,333²) ≈ 1,054 ns, yani %5,4 hata ile kalır.',
    },
    {
      q: '10 MHz sinusoidal bir sinyal saniyede 12 milyon örnekle (12 MS/s) örneklenirse ekranda hangi alias frekansı görünür?',
      options: ['1 MHz', '2 MHz', '6 MHz', '22 MHz'],
      answer: 1,
      explain: 'Örnekleme hızı 12 MS/s, Nyquist sınırı olan 20 MS/s’nin altındadır. Alias frekansı |f_s − f| = |12 − 10| = 2 MHz olur. Çözüm, örnekleme hızını artırmak ya da girişe anti-alias süzgeci koymaktır.',
    },
  ],
};
