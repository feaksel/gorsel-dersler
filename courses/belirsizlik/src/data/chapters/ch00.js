export default {
  id: 0,
  number: '00',
  label: 'BELİRSİZLİĞE GİRİŞ',
  title: 'Belirsizlik Neden Kaçınılmazdır?',
  subtitle: 'Kusursuz ölçüm efsanesinden olasılıksal düşünceye ve 3σ hata bütçesinin yol haritasına.',
  accent: '#38bdf8',
  accent2: '#f59e0b',
  lab: 'bell',
  labLabel: 'Çan Eğrisi & 1σ–3σ',
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Kusursuz Ölçüm Efsanesi',
      narration: `Bir mesafeyi aynı lazer telemetreyle on kez peş peşe ölçtüğünüzü hayal edin. Hedef kıpırdamıyor, cihaz sabit, ama ekranda on farklı sayı beliriyor: on bin yirmi metre, dokuz bin dokuz yüz seksen yedi metre, on bin altı metre. Bu bir arıza değildir; fiziğin temel gerçeğidir. Alıcı devrelerdeki elektronların ısıl titreşimi, atmosferin değişken kırılma indisi, saat kristallerinin mikro saniyelik kayması ve sayısallaştırma basamakları her ölçümü hafifçe sarsar. Bütün bu mikroskobik etkiler üst üste binerek her okumaya benzersiz bir gürültü imzası bırakır. Mühendislikte kusursuz ölçüm diye bir şey yoktur; yalnızca sınırları bilinen, modellenebilen ve yönetilebilen belirsizlik vardır. Belirsizliği yok sayan sistem sahada çöker, onu ölçen sistem ise güvenilir çalışır.`,
    },
    {
      id: 'ch00-s2',
      title: 'Tek Sayıdan Dağılıma Geçiş',
      narration: `Klasik ders kitaplarında bir hedefin konumu tek bir sayı gibi yazılır: menzil on kilometre. Oysa gerçek bir sensör bize hiçbir zaman tek bir nokta vermez; bir olasılık bulutu verir. Deterministik düşüncede "hedef tam buradadır" deriz, olasılıksal mühendislikte ise "hedef bu merkez çevresinde, şu standart sapmayla yayılan bir olasılık yoğunluğu içindedir" deriz. Tek bir sayı yerine bir dağılım düşündüğünüz an bakış açınız kökten değişir. Artık yalnızca en olası konumu değil, bu konumun etrafındaki belirsizlik genişliğini, yani bir sigma, iki sigma ve üç sigma zarflarını da tasarlamak zorundasınız. Her arama kapısı, her uçuş koridoru ve her güvenlik sınırı işte bu olasılık yoğunluğuna göre biçimlenir. Modern algılama ve güdüm bu dönüşümle başlar.`,
    },
    {
      id: 'ch00-s3',
      title: 'Ceres Yörüngesinden Hata Bütçesine',
      narration: `Bin sekiz yüz bir yılında cüce gezegen Ceres, gökyüzünde sadece kırk gün göründükten sonra Güneş arkasında kayboldu. Astronomlar gürültülü gözlemlerle onun yeniden nerede belireceğini hesaplayamıyordu. Yirmi dört yaşındaki Carl Friedrich Gauss, ölçümlerdeki rastgele hataların çan biçimli bir dağılım izlediğini varsayarak en küçük kareler yöntemini geliştirdi ve Ceres'in yerini yarım dereceden küçük bir yanılmayla öngördü. Bu tarihi başarı, ölçüm hatasının rastgele bir kusur değil, matematiğe dökülebilen bir yapı olduğunu tüm bilim dünyasına kanıtladı. Aynı matematik önce topçu dağılımına ve jeodeziye, yirminci yüzyılda radar izlemeye, ataletsel seyrüsefere ve uzay yörünge kestirimine taşındı. Bugün bir sistemin arayüz isterini yazarken hâlâ Gauss'un iki asırlık temel diliyle konuşuyoruz.`,
    },
    {
      id: 'ch00-s4',
      title: 'Tek Sigmadan Sistem İsterine Yol Haritası',
      narration: `Bu ders boyunca tek bir standart sapma sayısından kapsamlı bir sistem hata bütçesine uzanan altı temel basamağı çıkacağız. İlk adımda ortalama, sapma ve bir-iki-üç sigma kurallarını, ardından bir boyutlu menzil kapılarını ve iki-üç boyutlu kovaryans elipslerini kuracağız. Sonra hataların karekök toplamı ve korelasyonla nasıl birleştiğini, hatta ortak hatanın nasıl iptal edildiğini göreceğiz. Orta bölümde radar çapraz menzil hatasını, elektronik tarama kaybını, zamanla büyüyen ataletsel sürüklenmeyi ve kararlı hâl filtrelemeyi inceleyeceğiz. Son durakta ise devir-teslim konisi, Monte Carlo doğrulaması ve kara kutu arayüz isterleriyle bütün tabloyu birleştireceğiz. Her basamağı canlı görseller ve altı etkileşimli laboratuvarla kendi ellerinizle sınayarak gerçek mühendislik sezgisine dönüştüreceksiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Sabit bir hedefi aynı sensörle 10 kez ölçtüğümüzde farklı değerler elde etmemizin temel nedeni nedir?',
      options: [
        'Sensörün arızalı olması ve hemen değiştirilmesi gerekmesi',
        'Termal gürültü, ortam dalgalanmaları, zamanlama ve sayısallaştırma gibi kaçınılmaz rastgele hata kaynakları',
        'Hedefin fiziksel boyutunun her saniye değişmesi',
        'Matematiksel yuvarlama kurallarının yalnızca tek ölçüme izin vermesi',
      ],
      answer: 1,
      explain: 'Her fiziksel ölçüm zincirinde termal gürültü, atmosferik/ortam etkileri, saat kayması ve kuantizasyon bulunur; bu nedenle gerçek ölçümler tek bir sayı değil bir olasılık dağılımı üretir.',
    },
    {
      q: '1801 yılında Ceres cüce gezegeninin yörüngesini gürültülü gözlemlerden kestirerek modern hata teorisinin temellerini atan yöntem hangisidir?',
      options: [
        'Hızlı Fourier Dönüşümü',
        'En küçük kareler yöntemi ve Gauss hata dağılımı',
        'Shannon kanal kapasitesi teoremi',
        'Nyquist örnekleme teoremi',
      ],
      answer: 1,
      explain: 'Carl Friedrich Gauss, gözlem hatalarının karelerinin toplamını en küçükleyen yöntemle Ceres’in konumunu yüksek doğrulukla öngörmüş ve normal (Gauss) dağılımın temellerini atmıştır.',
    },
  ],
};
