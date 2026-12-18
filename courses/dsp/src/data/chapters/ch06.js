export default {
  id: 6,
  number: '06',
  label: 'IIR FİLTRELER',
  title: 'IIR Filtreler ve Analog Prototipler',
  subtitle: 'Geri beslemenin gücü: az katsayıyla keskin kesim, karşılığında kutuplara ve faz eğrisine dikkat.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'biquad',
  labLabel: 'IIR Biquad & Kararlılık',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'IIR ve Geri Besleme',
      narration: `IIR filtre, çıkışını hesaplarken yalnızca girişin geçmişine değil, kendi geçmiş çıkışlarına da bakar. Bu geri besleme sayesinde dürtü yanıtı sonsuza uzanır fakat aynı keskinlikteki bir FIR filtreye göre çok daha az katsayı ve çarpım gerektirir. Fark denkleminde pay katsayıları sıfırları, payda katsayıları kutupları belirler. Geri beslemenin bedeli kararlılık ve fazdır: kutuplar birim çemberin içinde kalmalıdır ve faz neredeyse her zaman doğrusal değildir. Ayrıca dar bir rezonansa sahip yüksek dereceli filtrelerde katsayı kuantizasyonu kutupları istenmedik yere kaydırabilir. Bu yüzden yüksek dereceli IIR filtreler ikinci dereceden biquad bölümlerine ayrılır. Bu yüzden aynı şartnamede çok düşük güç ya da çok küçük gecikme gerekiyorsa IIR hâlâ vazgeçilmez bir araçtır.`,
    },
    {
      id: 'ch06-s2',
      title: 'Analog Prototipler',
      narration: `IIR filtre tasarımının klasik yolu önce analog bir prototip seçmek, sonra onu ayrık zamana dönüştürmektir. Butterworth filtresi kesim frekansına kadar mümkün olan en düz geçiş bandını verir; kesimde üç desibel zayıflar ve her kutup on desibel bölü dekatlık ek eğim katar. Chebyshev filtresi geçiş bandında dalgalanmaya izin vererek daha dik bir geçiş elde eder. Eliptik filtre hem geçiş hem durdurma bandında dalgalanır ama en keskin geçişi sunar. Bessel filtresi ise doğrusal fazı andıran düz grup gecikmesi için tercih edilir. Prototip seçimi, keskinlik ile faz ve dalgalanma arasındaki mühendislik ödünüdür. Aynı derecede karşılaştırıldığında Butterworth en yumuşak, eliptik ise en agresif frekans yanıtını verir.`,
    },
    {
      id: 'ch06-s3',
      title: 'Bilinear Dönüşüm ve Ön-Bükülme',
      narration: `Analog prototipi ayrık zamana taşımanın en yaygın yolu bilinear dönüşümdür. s değişkeni yerine iki bölü T çarpı bir eksi z üzeri eksi bir bölü bir artı z üzeri eksi bir yazılır. Bu dönüşüm sol yarı Laplace düzlemini birim çemberin içine eşler; kararlı analog filtre kararlı ayrık filtreye dönüşür. Ancak frekans ekseni doğrusal değil, tanjant eğrisiyle bükülür. Kesim frekansı tam istediğimiz yere gelsin diye önce ön-bükülme yaparız: analog kesim, iki fs çarpı tan(π fc bölü fs) olur. Örneğin sekiz kilohertzde bir kilohertz kesim için ikinci derece Butterworth katsayıları sıfır virgül sıfır dokuz yedi altı, sıfır virgül bir doksan beş ve sıfır virgül sıfır dokuz yedi altı olur. Ön-bükülme yapılmazsa yüksek kesim frekanslarında hedef frekans ciddi biçimde kayar; bu hata ses ve kontrol filtrelerinde kolayca fark edilir.`,
    },
    {
      id: 'ch06-s4',
      title: 'Biquad ve Kararlılık',
      narration: `Biquad, iki kutup ve iki sıfırdan oluşan ikinci dereceden bir filtredir. Paydası bir artı a bir z üzeri eksi bir artı a iki z üzeri eksi iki biçimindedir. Kutupların birim çemberin içinde kalması için kararlılık üçgeni koşulları sağlanmalıdır: a ikinin mutlak değeri birden küçük, a bir ise birden eksi a iki ile bir artı a iki arasında olmalıdır. Kutup yarıçapı ve açısıyla katsayılar arasındaki ilişki basittir: a bir eşittir eksi iki r kosinüs teta, a iki eşittir r kare. Yarıçap bire yaklaştıkça rezonans keskinleşir ve katsayı hassasiyeti kritikleşir; bu yüzden yüksek dereceli filtreler güvenli biquad kaskadlarına bölünür. Katsayılar sabit noktalı işlemcide yuvarlanırken özellikle yüksek Q değerli biquad bölümlerinde frekans kayması ve kararsızlık belirtileri ortaya çıkabilir.`,
    },
  ],
  quiz: [
    {
      q: 'Bilinear dönüşümün frekans ekseninde yarattığı bükülmeyi (warping) düzeltmek için ne yapılır?',
      options: [
        'Örnekleme hızı iki katına çıkarılır.',
        'Analog prototipin kesim frekansı 2·fs·tan(π·fc/fs) ile ön-bükülür (pre-warping).',
        'Kutuplar birim çemberin dışına taşınır.',
        'Katsayılar Q1.15’e yuvarlanır.',
      ],
      answer: 1,
      explain: 'Bilinear dönüşüm Ω = (2/T)·tan(ω/2) eşlemesi yapar. Dijital fc hedefi için analog prototip kesimi 2fs·tan(π fc/fs) seçilerek bükülme telafi edilir.',
    },
    {
      q: 'Paydası 1 + a₁z⁻¹ + a₂z⁻² olan bir biquad’ın kararlı olması için hangi koşul çifti gereklidir?',
      options: [
        '|a₂| < 1 ve |a₁| < 1 + a₂',
        'a₁ > 0 ve a₂ > 0',
        '|a₂| > 1 ve a₁ = 0',
        'a₁ + a₂ = 1',
      ],
      answer: 0,
      explain: 'İki kutbun da birim çember içinde kalması için Jury/kararlılık üçgeni koşulları: 1 + a₁ + a₂ > 0, 1 − a₁ + a₂ > 0 ve |a₂| < 1; bu da |a₁| < 1 + a₂ koşuluna indirgenir.',
    },
  ],
};
