export default {
  id: 2,
  number: '02',
  label: 'CEBİR',
  title: 'Doğrusal Blok Kodlar',
  subtitle: 'Bitleri bir vektör uzayının elemanları gibi görmek: üretici matris, parite denetimi ve minimum mesafe.',
  accent: '#a78bfa',
  accent2: '#6ee7b7',
  lab: 'hamming',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'GF(2): İki Elemanlı Dünya',
      narration: `Kodlama teorisinin en güzel sadeleştirmesi, bitleri iki elemanlı bir cisimde, yani GF(2)'de sayılara benzetmektir. Bu dünyada toplama özel veya, yani XOR'dur; bir artı bir sıfır eder. Çarpma ise mantıksal ve işlemidir; sıfır çarpan her şeyi sıfırlar. Uzunluk n olan bütün bit dizileri bu cisim üzerinde n boyutlu bir vektör uzayı kurar. Bir kod kelimesinin Hamming ağırlığı, içindeki birlerin sayısıdır; iki kelime arasındaki Hamming uzaklığı ise birbirinden farklı bit konumlarının sayısıdır. Örneğin 10110 kelimesinin ağırlığı üçtür ve 01100 kelimesine uzaklığı da üçtür. Bütün doğrusal kodlar, bu basit vektör uzayı geometrisinin üzerine kurulur.`,
    },
    {
      id: 'ch02-s2',
      title: 'Alt Uzay Olarak Kod',
      narration: `Bir doğrusal blok kod, GF(2) üzerindeki n boyutlu uzayın k boyutlu bir alt uzayıdır. Bu yüzden kodda tam iki üzeri k tane kod kelimesi bulunur ve iki kod kelimesinin özel veya işlemiyle birleşimi de yine bir kod kelimesidir. Kodlayıcı, k bitlik mesajı bir k çarpı n boyutlu üretici matrisle çarparak n bitlik kod kelimesini üretir. Matrisin ilk k sütununu birim matris seçersek sistemli biçim elde ederiz: kod kelimesinin başında mesajın kendisi durur, sonuna parite sütunlarının ürettiği denetim bitleri eklenir. Örneğin iki bilgi bitinden üç parite biti üreten bir kodda, dört kod kelimesi vardır: 00000, 10110, 01011 ve 11101. Her biri en az üç bir içerir; bu yüzden tek bir hata bile bir kod kelimesini diğerine ulaştıramaz.`,
    },
    {
      id: 'ch02-s3',
      title: 'Sendrom: Hatanın Parmak İzi',
      narration: `Alıcıya gelen r vektörü, gönderilen c kod kelimesi ile hata vektörü e'nin XOR'udur. Alıcı c'yi bilmez ama bir parite denetim matrisi H vardır ve geçerli her kod kelimesi için c çarpı H'nin devriği sıfırdır. Dolayısıyla r çarpı H'nin devriği, yani sendrom s, yalnızca hataya bağlıdır: s eşittir e çarpı H'nin devriği. Sendrom sıfırsa ya hata yoktur ya da hata kendisi bir kod kelimesidir ve sezilemez. Sıfır değilse, sendrom H matrisinin sütunlarının bir doğrusal birleşimidir. H'nin sütunlarını hata konumlarının ikili adresi gibi tasarlarsak, sendrom doğrudan hangi bitin bozulduğunu söyler. Bu, Hamming'in parlak fikrinin cebirsel ifadesidir.`,
    },
    {
      id: 'ch02-s4',
      title: 'Minimum Mesafe ve Küre Paketleme',
      narration: `Bir doğrusal kodun düzeltme gücünü belirleyen tek sayı, sıfırdan farklı kod kelimelerinin en küçük ağırlığıdır: minimum mesafe d. Kod doğrusal olduğu için iki kod kelimesi arasındaki en küçük uzaklık da bu değere eşittir. d minimum mesafeli bir kod, en fazla d eksi bir bölü iki tabanı kadar bit hatasını kesin olarak düzeltir; d eksi bire kadar hatayı ise yalnızca sezer. Yarıçapı t olan Hamming kürelerini düşünürsek, kod kelimelerinin etrafındaki bu küreler üst üste binemez. Bu da küre paketleme sınırını verir: iki üzeri k çarpı toplam i sıfırdan t'ye kadar n seç i, iki üzeri n'den küçük veya eşit olmalıdır. Eşitlik sağlanıyorsa koda kusursuz denir; Hamming yedi dört tam böyle bir koddur.`,
    },
    {
      id: 'ch02-s5',
      title: 'Denk Matris Cebiri',
      narration: `Doğrusal kodların mühendislik güzelliği, karmaşık görünen işlemleri küçük matris çarpımlarına indirgemesidir. Sistemli üretici matris G eşittir birim matris ve parite matrisi P'nin yan yana yazılmasıdır. Bu durumda parite denetim matrisi H, P'nin devriği ile birim matrisin yan yana yazılmasıyla bedavaya elde edilir ve G çarpı H'nin devriği sıfırdır. Kodlayıcı yalnızca k çarpı n eksi k tane XOR kapısıyla gerçeklenebilir; alıcı ise sendromu n eksi k tane denklemle hesaplar. Minimum mesafeyi bulmanın bir yolu da H'nin sütunlarına bakmaktır: bir kod kelimesinin ağırlığı, sütunların hangi küçük alt kümesinin toplamının sıfır verdiğini söyler. En küçük doğrusal bağımlı sütun kümesinin boyutu, kodun minimum mesafesidir. Bu bakış, büyük kodları da kontrol etmeyi kolaylaştırır.`,
    },
  ],
  quiz: [
    {
      q: 'İkili doğrusal bir (n, k) blok kodda kaç farklı kod kelimesi bulunur?',
      options: ['n × k', '2ⁿ', '2ᵏ', 'n + k'],
      answer: 2,
      explain: 'Kod, GF(2) üzerinde k boyutlu bir alt uzay olduğundan tam 2ᵏ kod kelimesi içerir. Kod oranı R = k/n’dir.',
    },
    {
      q: 'Minimum Hamming mesafesi d = 3 olan bir kod için hangisi doğrudur?',
      options: [
        'Hiçbir hatayı düzeltemez, yalnızca 3 hata sezer.',
        'En fazla 1 bit hatasını kesin düzeltir, en fazla 2 bit hatasını sezer.',
        'En fazla 2 bit hatasını kesin düzeltir, 3 bit hatasını sezer.',
        'En fazla 3 bit hatasını kesin düzeltir.',
      ],
      answer: 1,
      explain: 't = ⌊(d−1)/2⌋ = ⌊2/2⌋ = 1 bit düzeltilir; d−1 = 2 bite kadar hata ise kesin sezilir. d = 2t+1 kuralı buradan gelir.',
    },
  ],
};
