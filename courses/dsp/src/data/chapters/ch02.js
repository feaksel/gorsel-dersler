export default {
  id: 2,
  number: '02',
  label: 'AYRIK ZAMAN',
  title: 'Ayrık Zaman Sistemleri ve Konvolüsyon',
  subtitle: 'Dürtü yanıtı bir sistemin parmak izidir. Konvolüsyon, bu parmak izinden çıkışı hesaplamanın yoludur.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Ayrık Zaman Sinyalleri',
      narration: `Ayrık zamanlı bir sinyal, yalnızca tam sayı indeksli anlarda tanımlı bir sayı dizisidir: x[n]. Birim dürtü yalnızca sıfır anında birdir; birim basamak sıfırdan sonra hep birdir. Ayrık sinüzoidlerde açısal frekans radyan bölü örnek cinsindendir ve ikiπ periyodiktir. Bu yüzden ayrık dünyada benzersiz frekanslar yalnızca sıfır ile π arasındadır; ω ile ω artı ikiπ aynı diziyi verir. Sıfıra yakın frekanslar yavaş salınım, π'ye yakın frekanslar ise en hızlı salınımdır. Enerji ve ortalama güç kavramları da aynı mantıkla dizinin karelerinden hesaplanır. Bazı frekansların örnekleme hızının tam yarısında birbirine karışması da bu nedenle ayrık dünyanın doğal sınırıdır.`,
    },
    {
      id: 'ch02-s2',
      title: 'LTI Sistemler ve Dürtü Yanıtı',
      narration: `Doğrusal ve zamanla değişmeyen bir sistem, iki basit kurala uyar: girişlerin toplamına toplamı yanıt verir ve girişi geciktirmek çıkışı aynı miktarda geciktirir. Bu iki özellik sayesinde herhangi bir girişi kaydırılmış birim dürtülerin ağırlıklı toplamı olarak yazabiliriz. Sistemin birim dürtüye verdiği yanıt h[n], tüm davranışını eksiksiz tanımlar. Öyleyse çıkış, her dürtünün ağırlığıyla çarpılmış kaydırılmış yanıtlarının toplamıdır. Bu tek fikir, filtre tasarımından kanal modellemeye kadar ayrık zaman sistemlerinin temelini oluşturur; bir sistemi anlamak için dürtü yanıtını bilmek yeterlidir. Sistemin frekans yanıtı da bu dürtü yanıtının birim çember üzerindeki Fourier dönüşümünden başka bir şey değildir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Konvolüsyon',
      narration: `Dürtü yanıtından çıkışı hesaplayan işlemin adı konvolüsyondur. y[n] eşittir x[k] çarpı h[n eksi k]'nın tüm k üzerinden toplamı. Sezgisel tarifi şudur: dürtü yanıtını ters çevir, n kadar kaydır, girişle nokta nokta çarp ve topla. Örneğin x eşittir bir, iki, üç ve h eşittir bir, sıfır virgül beş için çıkış bir, iki nokta beş, dört, bir nokta beş olur. Konvolüsyon değişme özelliğine sahiptir; uzunluklar toplamının bir eksiği kadar çıkış üretir. Frekans alanında konvolüsyon basitçe çarpmaya dönüşür; bu eşdeğerlik hızlı filtrelemenin anahtarıdır. Hesapları hızlandırmak için kısa dizilerde doğrudan toplama, uzun dizilerde ise FFT tabanlı çarpma tercih edilir.`,
    },
    {
      id: 'ch02-s4',
      title: 'Nedensellik, Kararlılık ve Yapılar',
      narration: `Gerçek zamanlı bir sistem geçmişte kalmayan çıkış üretemez; h[n]'nin sıfırdan küçük indekslerde sıfır olmasına nedensellik denir. Sınırlı her giriş için sınırlı çıkış üretmesi ise BIBO kararlılığıdır ve dürtü yanıtının mutlak değerlerinin toplamının sonlu olmasını gerektirir. Sonlu dürtü yanıtına sahip FIR filtreler her zaman kararlıdır ve kolayca doğrusal fazlı yapılabilir. Sonsuz dürtü yanıtlı IIR filtreler ise daha az katsayıyla keskin geçiş sağlar ama geri besleme içerdikleri için kararlılıkları kutupların yerine bağlıdır. Örneğin h[n] eşittir sıfır virgül beş üzeri n çarpı u[n] dizisinin mutlak toplamı iki olduğundan kararlıdır. Fark denklemleri bu iki filtre ailesini aynı çatı altında yazar; katsayıların sıfır olup olmaması yapıyı belirler.`,
    },
  ],
  quiz: [
    {
      q: 'Bir LTI sistemin birim dürtü yanıtı h[n] biliniyorsa aşağıdakilerden hangisi söylenebilir?',
      options: [
        'Sistemin yalnızca frekans yanıtı bilinir, zaman yanıtı bilinmez.',
        'Herhangi bir giriş için çıkış konvolüsyonla hesaplanabilir.',
        'Sistemin kararlı olduğu kesinleşir.',
        'Sistemin doğrusal olduğu ancak zamanla değiştiği anlaşılır.',
      ],
      answer: 1,
      explain: 'LTI sistemlerde giriş, kaydırılmış dürtülerin ağırlıklı toplamıdır; süperpozisyon ve zamanla değişmezlik sayesinde çıkış giriş ile h[n]’nin konvolüsyonudur. Kararlılık için ayrıca Σ|h[n]| < ∞ koşulu gerekir.',
    },
    {
      q: 'x[n] = {1, 2, 3} ve h[n] = {1, 0.5} dizilerinin konvolüsyonu hangisidir?',
      options: [
        '{1, 2.5, 4, 1.5}',
        '{1, 2, 3, 0.5}',
        '{1, 4, 6, 1.5}',
        '{1, 2.5, 4}',
      ],
      answer: 0,
      explain: 'Her n için y[n] = Σ x[k]h[n−k] hesaplanır: y[0]=1, y[1]=1·0,5+2=2,5, y[2]=2·0,5+3=4, y[3]=3·0,5=1,5. Çıkış uzunluğu 3+2−1=4’tür.',
    },
  ],
};
