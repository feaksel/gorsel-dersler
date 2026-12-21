export default {
  id: 2,
  number: '02',
  label: 'BİRLEŞİMSEL DEVRELER',
  title: 'Birleşimsel Devreler',
  subtitle: 'MUX, decoder, toplayıcı, ALU ve PLA: çıktının yalnızca bugünün girdisine bağlı olduğu devreler.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'gates',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'MUX ve Decoder',
      narration: `Bir çoklayıcı, yani MUX, birden çok veri girişinden yalnızca birini seçip çıkışa aktarır. Dört girişli bir MUX'un seçim uçları iki bittir; seçim kodu hangi girişin geçeceğini belirler. İçeride her giriş bir AND kapısıyla kapılanır, dört yol bir OR kapısında birleşir. Seçim bitleri n ise MUX'un 2 üzeri n girişi olur. Decoder ise bunun tersini yapar: n bitlik kodu alıp 2 üzeri n çıkıştan yalnızca birini etkinleştirir. İki girişli bir decoder, dört ayrı kayıtçının ya da bellek bankasının adresini seçmek için kullanılır. MUX ve decoder, veri yollarının trafik polisleridir. MUX’lar işlemcinin veri yolunda ALU girişlerini ve kayıt yollarını seçmek için her yerde kullanılır.`,
    },
    {
      id: 'ch02-s2',
      title: 'Yarım ve Tam Toplayıcı',
      narration: `İki biti toplamak için yarım toplayıcı yeterlidir: toplam biti XOR ile, elde biti AND ile bulunur. Ancak gerçek toplamada alt basamaktan gelen bir elde daha vardır. Tam toplayıcı üç giriş alır: A, B ve elde girişi. Toplam, üç girişin XOR'udur; elde çıkışı ise A ve B'nin birlikte bir olduğu ya da elde girişinin ikisinden biriyle birlikte bir olduğu durumda bir olur. Sekiz satırlık doğruluk tablosunu Ezberlemek yerine, iki yarım toplayıcıyı art arda bağlayarak da kurabilirsiniz. Dört bitlik bir toplayıcı için dört tam toplayıcıyı basamak basamak zincirlersiniz; buna dalgalı elde, yani ripple-carry denir. Elde girişi ve elde çıkışı sayesinde aynı blok, istediğiniz genişlikte zincirleme toplama yapar.`,
    },
    {
      id: 'ch02-s3',
      title: 'Ripple-Carry’den Carry-Lookahead’a',
      narration: `Dalgalı elde toplayıcının zayıf noktası, eldenin her basamakta bir öncekini beklemesidir. Dört bit için en kötü durumda dört kapı gecikmesi, otuz iki bit için otuz iki basamak boyunca yayılan bir zincir oluşur. Elde ileriye bakma, yani carry-lookahead devresi bu zinciri kırar. Her basamak kendi üretme ve yayma sinyalini hesaplar: üretme A çarpı B, yayma A XOR B'dir. Böylece her elde, önceki eldeleri beklemeden paralel olarak hesaplanır. Karşılığında daha fazla kapı ve daha karmaşık yönlendirme gerekir. Tasarımda hız, alan ve gecikme arasındaki bu ödünleşim her yerde karşımıza çıkacak. Pratikte dört, sekiz ve otuz iki bitlik toplayıcılar kademeli olarak birleştirilir.`,
    },
    {
      id: 'ch02-s4',
      title: 'ALU ve PLA',
      narration: `Aritmetik mantık birimi, yani ALU, bir işlem seçme koduna göre toplama, çıkarma, AND, OR, XOR ve karşılaştırma yapar. Girişlerindeki iki kelime bütün işlem birimlerine paralel gider; bir MUX sonucu seçer. Ayrıca sıfır, negatif, elde ve taşma bayrakları üretilir; dallanma kararları bu bayraklara bakar. Programlanabilir mantık dizisi PLA ise iki katmanlıdır: önce bir AND düzlemi çarpım terimlerini üretir, ardından OR düzlemi bunları toplar. Düzlemlerdeki kesişim noktaları programlanarak herhangi bir iki seviyeli AND-OR fonksiyonu elde edilir. CPLD'lerin ataları olan bu yapı, düzenli gecikme ve geniş fonksiyon kapasitesi sunar. Kontrol birimi de hangi işlemin seçileceğini belirleyen kodları üretir ve bayrakları dallanma mantığına taşır.`,
    },
  ],
  quiz: [
    {
      q: '8 girişli bir çoklayıcının kaç seçim bitine ihtiyacı vardır?',
      options: ['2', '3', '4', '8'],
      answer: 1,
      explain: 'n seçim biti 2^n girişi adresleyebilir. 2^3 = 8 olduğundan 8:1 MUX için 3 seçim biti gerekir.',
    },
    {
      q: 'Tam toplayıcıda elde çıkışı (Cout) için doğru ifade hangisidir?',
      options: [
        'Cout = A ⊕ B ⊕ Cin',
        'Cout = A·B + Cin·(A ⊕ B)',
        'Cout = A + B + Cin',
        'Cout = (A ⊕ B)·Cin',
      ],
      answer: 1,
      explain: 'Toplam S = A ⊕ B ⊕ Cin’dir. Elde çıkışı, A ve B’nin ikisi de 1 ise ya da alt basamaktan elde (Cin) gelip A ile B’den biri 1 ise oluşur: Cout = AB + Cin(A ⊕ B).',
    },
  ],
};
