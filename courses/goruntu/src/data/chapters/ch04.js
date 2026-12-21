export default {
  id: 4,
  number: '04',
  label: 'FREKANS ALANI',
  title: 'Frekans Alanında Görüntü',
  subtitle: 'İki boyutlu Fourier dönüşümü, spektrum, maske filtreleri, çentik filtreler ve homomorfik aydınlatma düzeltme.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'fft',
  labLabel: '2B FFT & Homomorfik Filtre',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'İki Boyutlu Fourier',
      narration: `Fourier dönüşümü, bir sinyali farklı frekanslardaki sinüzoidlerin toplamı olarak yazmamızı sağlar. Bir görüntüde bu fikir iki boyuta genişler: her frekans çifti, yatay ve düşey yönde belirli bir hızda salınan iki boyutlu bir dama desenidir. İki boyutlu ayrık Fourier dönüşümü, görüntüdeki her pikseli bu temel desenlerle çarpıp toplayarak her frekansın ne kadar güçlü olduğunu bulur. Sonuç karmaşık bir sayıdır: genliği o frekansın ne kadar enerji taşıdığını, fazı ise o desenin uzayda nereye kaydığını söyler. Faz bilgisini atarsanız görüntünün yapısını kaybedersiniz; genliği değiştirmek ise görüntüyü bozmadan doku ve aydınlatmayı değiştirmenize olanak tanır. Doğrudan hesap çok pahalıdır, bu yüzden pratikte hızlı Fourier dönüşümü kullanılır.`,
    },
    {
      id: 'ch04-s2',
      title: 'Merkezlenmiş Spektrum',
      narration: `Ham Fourier spektrumunda sıfır frekans, yani görüntünün ortalama parlaklığı sol üst köşede durur ve yüksek frekanslar dört kenara yayılır. Görsel olarak anlamlı bir spektrum için köşeleri merkeze taşıyan bir kaydırma yapılır; buna fftshift denir. Spektrumun genliği çok geniş bir aralığa yayıldığından ekranda göstermek için logaritması alınır. Merkezdeki parlak nokta ortalama aydınlatmadır; merkezden dışarı doğru gidildikçe daha ince ayrıntılar ve yönlü kenarlar belirir. Yatay kenarlar düşey eksende, düşey kenarlar yatay eksende parlak çizgiler oluşturur. Gerçek bir fotoğrafın spektrumu genellikle merkezden uzaklaştıkça yavaşça sönen bir bulut gibidir. Bu deseni okumayı öğrenmek, görüntüdeki bozulmaları teşhis etmenin en hızlı yoludur.`,
    },
    {
      id: 'ch04-s3',
      title: 'Frekans Alanında Filtreleme',
      narration: `Frekans alanında doğrusal bir filtre uygulamak, spektrumu bir maske fonksiyonuyla çarpmaktan ibarettir. Alçak geçiren maske merkezi açık bırakır ve yüksek frekansları söndürür; sonuç bulanıklaşmış bir görüntüdür. Yüksek geçiren maske merkezi kapatır ve kenarları, dokuları, gürültüyü öne çıkarır. Maske eğrisi seçimi sonucu belirler: ideal filtre keskin bir kesme yapar ama uzamsal alanda halka biçimli salınımlar, yani Gibbs olayı üretir. Gauss filtresi pürüzsüz bir geçiş sunar ve halka üretmez. Butterworth filtresi ise derece parametresiyle ideal ile Gauss arasında ayarlanabilir bir keskinlik sağlar. Bant geçiren ve bant söndüren maskeler belirli bir doku ölçeğini vurgulamak veya atmak için kullanılır. Filtre tasarımı, görüntünün hangi ölçeklerini tutmak istediğinize dair bir karardır.`,
    },
    {
      id: 'ch04-s4',
      title: 'Periyodik Gürültü ve Çentik Filtre',
      narration: `Bazı görüntü bozulmaları uzamsal alanda garip görünür ama frekans alanında son derece düzenlidir. Örneğin bir tarayıcı motorundan veya elektrik hattından gelen periyodik parazit, görüntüde dalga benzeri bir desen oluşturur. Bu desenin Fourier spektrumunda merkeze göre simetrik, birbirinden ayrık iki parlak nokta olarak göründüğünü görmek çok kolaydır. O noktaları küçük dairesel maskelerle söndürmek, yani çentik filtre uygulamak, görüntüyü neredeyse hiç bozmadan deseni yok eder. Aynı mantıkla düzenli dokuları, yarı tonlu baskı ızgaralarını veya sensör satır gürültüsünü de hedefleyebilirsiniz. Ancak çentik genişliğini fazla büyütmek, o frekansın çevresindeki gerçek görüntü enerjisini de siler ve bulanıklık yaratır. Filtrelemede her zaman hedef ile yan etki arasında bir denge vardır.`,
    },
    {
      id: 'ch04-s5',
      title: 'Homomorfik Filtre',
      narration: `Birçok gerçek görüntüde ışık kaynağı düzgün dağılmaz: bir taraf parlak, öteki taraf gölgeli olur. Bu tür bozulmayı iki bileşenin çarpımı olarak modelleyebiliriz: yavaş değişen aydınlatma ve nesnelerin yansıtma özelliği. Logaritma almak çarpımı toplama çevirir; böylece bileşenler frekans alanında ayrılabilir. Aydınlatma alçak frekanslarda, ayrıntılar ve yansıtma yüksek frekanslarda toplanır. Homomorfik filtre, alçak frekansları bastırıp yüksek frekansları güçlendiren bir maske uygular ve sonunda üstel alarak görüntüyü geri döndürür. Sonuç, dengesiz ışığın düzeldiği ve koyu bölgelerdeki ayrıntıların belirdiği bir görüntüdür. Bu fikir, ışığın çarpımsal gölgelemesini tersine çevirme amacıyla Oppenheim ve arkadaşları tarafından geliştirilmiştir.`,
    },
  ],
  quiz: [
    {
      q: 'Spektrumda merkeze göre simetrik iki parlak nokta görüyorsunuz. Bu büyük olasılıkla neyin işaretidir ve nasıl giderilir?',
      options: [
        'Genel bulanıklığın; Gauss alçak geçiren filtreyle',
        'Periyodik bir gürültünün; o noktalara uygulanan çentik (notch) filtreyle',
        'Yüksek kontrastın; histogram eşitlemeyle',
        'Renk kaymasının; RGB’den HSV’ye geçişle',
      ],
      answer: 1,
      explain: 'Uzamsal alanda periyodik bir desen, spektrumda DC dışında eşlenik simetrik iki keskin tepe oluşturur. Küçük dairesel çentik maskeleri o frekansı söndürür.',
    },
    {
      q: 'Homomorfik filtrede logaritma neden kullanılır?',
      options: [
        'Görüntünün çözünürlüğünü artırmak için',
        'Aydınlatma ile yansıtmanın çarpımını toplama dönüştürüp frekansta ayrıştırılabilir hale getirmek için',
        'Renkleri gri seviyeye çevirmek için',
        'FFT’yi daha hızlı çalıştırmak için',
      ],
      answer: 1,
      explain: 'f = i·r çarpımı log alınınca ln f = ln i + ln r olur. Alçak frekanslı aydınlatma ile yüksek frekanslı yansıtma toplamsal olarak ayrılır, maske uygulanır ve exp ile geri dönülür.',
    },
  ],
};
