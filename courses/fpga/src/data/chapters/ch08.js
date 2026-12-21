export default {
  id: 8,
  number: '08',
  label: 'PIPELINE & PERFORMANS',
  title: 'Pipeline ve Performans',
  subtitle: 'Kritik yol, iş bölme, gecikme-verim dengesi ve alan-frekans ödünleşimi.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'cpu',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Kritik Yol: Saatin Hızını Belirleyen',
      narration: `Bir senkron devrenin hızı, kristalin frekansıyla değil, en yavaş yazmaçtan yazmaca giden yolun gecikmesiyle belirlenir. Bu yola kritik yol denir. Gecikme üç parçadan oluşur: başlatan flip-flopun saatten çıkışa süresi, aradaki LUT'lar ve yönlendirme telleri, hedef flip-flopun kurulum zamanı. Saat kayması da eklenince en küçük saat periyodu bulunur. Örneğin bir virgül iki, üç virgül dört, sıfır virgül sekiz ve sıfır virgül dört nanosaniyelik parçalar toplam beş virgül sekiz nanosaniye eder; bu da en fazla yüz yetmiş iki virgül dört megahertz demektir. Daha hızlı saat istiyorsanız ya mantığı sadeleştirmeli ya da yolu bölmelisiniz. Bu nedenle bir tasarımın çalıştığı frekans, sentez sonrası statik zamanlama raporundan okunur.`,
    },
    {
      id: 'ch08-s2',
      title: 'Pipeline: İşi Bölmek',
      narration: `Kritik yolu kısaltmanın en güçlü yolu, uzun birleşimsel zincirin ortasına yazmaçlar yerleştirmektir. Böylece iş, ardışık aşamalara bölünür; her aşama bir saat çevriminde tamamlanır ve aynı anda farklı işler farklı aşamalarda ilerler. Buna pipeline, yani boru hattı denir. Tek bir işin ilk aşamadan son aşamaya ulaşması aşama sayısı kadar çevrim sürer; gecikme değişmez. Ancak kararlı durumda her çevrimde bir iş tamamlanır ve verim aşama sayısıyla adeta çarpılır. n iş ve k aşama için hızlanma, n çarpı k bölü n artı k eksi bir ifadesiyle hesaplanır ve n büyüdükçe k'ya yaklaşır. Bedeli ise fazladan yazmaç alanı, güç ve tehlike yönetimidir. Boru hattı doldurulurken ilk çıktı aşama sayısı kadar beklemenin ardından gelir; bu ısınma sürecine dolum denir.`,
    },
    {
      id: 'ch08-s3',
      title: 'Gecikme mi, Verim mi?',
      narration: `Pipeline'ın kazancı sınırsız değildir. Her yeni aşama, yolun gecikmesini kabaca aşama sayısına böler; fakat araya eklenen her yazmaç kendi saatten çıkışa ve kurulum gecikmesini ekler. Sekiz nanosaniyelik bir mantık yığınını iki aşamaya böldüğünüzde dört artı sıfır virgül dört, yani dört virgül dört nanosaniye kalır; dört aşamada iki virgül dört nanosaniye, sekiz aşamada bir virgül dört nanosaniye olur. Kazanç giderek azalır; on altı aşamada sıfır virgül dokuz nanosaniyeye inmek için çok daha fazla yazmaç ve karmaşıklık gerekir. Ayrıca tek bir talimatın gecikmesi aşama sayısı çarpı periyot kadar artar. Doğru derinlik, verim ile gecikme arasındaki dengeyi gözetir. Tasarımcı çoğu zaman dengeli aşamalar kurmaya çalışır; çünkü en yavaş aşama bütün hattın hızını sınırlar.`,
    },
    {
      id: 'ch08-s4',
      title: 'Alan–Frekans Ödünleşimi',
      narration: `FPGA'da her kaynak sınırlıdır: Bin sekiz yüz bin bit blok RAM, doksan DSP dilimi, yirmi bin sekiz yüz LUT ve kırk bir bin altı yüz flip-flop. Bir devreyi hızlandırmanın iki yolu vardır: ya işlemleri paralelleştirip aynı anda çalıştırırsınız, ya da pipeline ile saati hızlandırırsınız. İkisi de daha fazla kaynak ve daha fazla güç tüketir. Buna karşılık kaynak paylaşımı alanı küçültür, ama seçici ekler ve gecikmeyi artırır. Sentez araçlarının alan mı hız mı önceliği seçmesi sonucu değiştirir. Deneyimli tasarımcı, hedef frekansı yüzde yirmi emniyet payıyla belirler ve kaynak kullanımını raporlayarak ödünleşimi bilinçli seçer. Bu yüzden kaynak raporu ile zamanlama raporu her derlemede birlikte yorumlanmalıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Kritik yol gecikmesi t_cq = 1,2 ns, t_comb = 3,4 ns, t_setup = 0,8 ns ve skew = 0,4 ns ise ulaşılabilir en yüksek saat frekansı yaklaşık nedir?',
      options: ['142,9 MHz', '172,4 MHz', '200,0 MHz', '250,0 MHz'],
      answer: 1,
      explain: 'T_min = 1,2 + 3,4 + 0,8 + 0,4 = 5,8 ns → F_max = 1 / 5,8 ns ≈ 172,4 MHz.',
    },
    {
      q: 'Pipeline derinliği artırıldıkça hızlanmanın doyuma ulaşmasının nedeni nedir?',
      options: [
        'Transistörlerin ısınması',
        'Her ek aşamanın getirdiği yazmaç gecikmesi (t_cq + t_setup) ve aşamalar arası dengesizliğin sabit bir taban oluşturması',
        'Bellek kapasitesinin azalması',
        'Saat frekansının kristal tarafından sınırlanması',
      ],
      answer: 1,
      explain: 'Her aşamaya eklenen yazmaç gecikmesi ve en yavaş aşamanın belirlediği taban periyot nedeniyle kazancı artırmak giderek zorlaşır; ayrıca gecikme ve karmaşıklık artar.',
    },
  ],
};
