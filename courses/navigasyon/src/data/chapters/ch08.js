export default {
  id: 8,
  number: '08',
  label: 'OLASILIK ve KESTİRİM',
  title: 'Olasılık ve Durum Kestirimi',
  subtitle: 'Gauss dağılımından Bayes kuralına, kovaryans elipslerinden MAP ve MMSE’ye: Kalman filtresinin olasılıksal ön hazırlığı.',
  accent: '#a78bfa',
  accent2: '#fbbf24',
  lab: 'kalman1d',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Belirsizliği Sayıyla Konuşmak',
      narration: `Navigasyon yalnızca tek bir doğru sayı üretmez; her kestirimin yanında ne kadar emin olduğunu da söyler. Rastgele bir büyüklük, olası değerlerin üzerinde bir olasılık dağılımıyla tanımlanır; en yaygın model ortalaması mu ve varyansı sigma kare olan Gauss çan eğrisidir. Bu eğrinin altındaki alanın yüzde 68'i ortalamanın bir standart sapma çevresinde, yüzde 95'i iki standart sapma çevresinde toplanır. İki boyutlu bir konumda belirsizlik bir elipsle gösterilir; elipsin yönü ve uzunluğu kovaryans matrisinin öz değerlerinden gelir. Dikkat edilmesi gereken ince nokta şudur: iki boyutlu bir sigma elipsi, olasılığın yalnızca yüzde 39'unu içerir; yüzde 95 güven elipsi için ölçek yaklaşık 2,45 olur. Kalman filtresi dediğimiz şey de aslında bu Gauss dağılımlarının dilbilgisiyle konuşur.`,
    },
    {
      id: 'ch08-s2',
      title: 'Bayes: Kanıtla İnancı Güncellemek',
      narration: `Bayes teoremi, bir ölçüm geldiğinde inancımızı nasıl güncelleyeceğimizi söyler. Ölçümden önceki bilgimize önsel, ölçümün bize ne kadar olası göründüğüne olabilirlik, ölçümden sonraki güncellenmiş inancımıza ise sonsal dağılım denir. Sonsal, önsel ile olabilirliğin çarpımıyla orantılıdır. Gauss dünyasında bu çarpımın sihirli bir yanı vardır: iki Gauss dağılımının çarpımı yine bir Gauss dağılımdır. Yeni ortalama, önsel ortalama ile ölçümün, belirsizliklerinin tersine göre ağırlıklandırılmış ortalamasıdır; daha kesin olan kaynağa daha çok güvenilir. Yeni varyans ise iki bilgi kaynağının birleşmesiyle her ikisinden de küçük olur. Kalman filtresinin düzeltme adımı, tam olarak bu Gauss çarpımının dinamik sistemler için yazılmış hâlidir. Bu yüzden Kalman'ı anlamak için önce iki çan eğrisinin çarpımını anlamak gerekir.`,
    },
    {
      id: 'ch08-s3',
      title: 'Kovaryans, Korelasyon ve Elipsler',
      narration: `İki boyutlu bir kestirimde belirsizlik yalnızca x ve y'nin ayrı ayrı varyanslarıyla tarif edilemez; aralarındaki korelasyon da önemlidir. Kovaryans matrisinin köşegeni varyansları, köşegen dışı elemanı ise iki eksenin birlikte nasıl değiştiğini taşır. Korelasyon katsayısı eksi bir ile artı bir arasındadır; sıfırdan farklı olduğunda güven elipsi eksenlere göre yatık durur. Matrisin öz vektörleri elipsin uzun ve kısa eksenlerinin yönünü, öz değerleri ise bu eksenlerdeki varyansları verir. Örneğin x ve y standart sapması on metre iken korelasyon 0,8 ise elips yaklaşık 45 derece eğik ve uzundur; korelasyon sıfırlanınca elips eksenlere paralel bir daireye döner. Ölçüm güncellemeleri genellikle elipsi küçültür, hareket tahmini ise onu büyütür ve döndürür. Bu geometriyi gözle görmek, Kalman filtresinin ne yaptığını anlamanın en kısa yoludur.`,
    },
    {
      id: 'ch08-s4',
      title: 'MAP, MMSE ve En Küçük Kareler',
      narration: `Bir kestirici seçmek, hangi hatayı nasıl cezalandıracağımıza karar vermektir. En küçük kareler, ölçüm uydurma hatasının kareler toplamını en aza indirir ve ölçümler Gauss gürültülü olduğunda en çok olabilirlik kestiricisiyle çakışır. En çok olabilirlik, verilen ölçüm altında en olası parametreyi arar; maksimum sonrasal olasılık, yani MAP ise önsel bilgiyi de hesaba katar. Minimum ortalama kare hata kestiricisi, sonsal dağılımın ortalamasını alır ve Gauss dağılımında MAP ile aynı sonucu verir. Doğrusal Gauss sistemlerinde bu dört yaklaşım tek bir ortak cevaba yakınsar: önsel ve ölçümün belirsizlikleriyle ağırlıklandırılmış ortalama. Kalman filtresi bu ortak cevabı her adımda yeniden hesaplar. Farklı yaklaşımlar, doğrusal olmayan veya Gauss olmayan problemlerde ayrışmaya başlar; o zaman hangi kaybı önemsediğinizi bilmek kritik olur.`,
    },
    {
      id: 'ch08-s5',
      title: 'Dinamik Sistemler ve Durum Uzayı',
      narration: `Gerçek navigasyon problemlerinde bilinmeyen büyüklük zamanla değişir; bu yüzden durum vektörünü bir geçiş modeliyle ilerletiriz. Durum denklemi, bir sonraki durumun mevcut durumun doğrusal bir dönüşümü artı kontrol girişi artı süreç gürültüsü olduğunu söyler. Ölçüm denklemi ise sensörün gördüğünün durumun bir izdüşümü artı ölçüm gürültüsü olduğunu tanımlar. Konum ve hızı içeren sabit hızlı bir modelde geçiş matrisi, konuma hız çarpı zaman adımını ekler; süreç gürültüsü Q ise modelin ihmal ettiği ivmelerin belirsizliğini taşır. Kovaryans da bu geçişle birlikte taşınır: P eksi eşittir F çarpı P çarpı F transpoze artı Q. Ölçüm gürültüsü R ise sensörün güvenilirliğini söyler. Kalman filtresinin bütün ayarı, bu iki gürültü matrisi Q ve R'nin gerçek dünyayı ne kadar iyi temsil ettiğine bağlıdır.`,
    },
  ],
  quiz: [
    {
      q: 'İki boyutlu bir Gauss kovaryans elipsinde “1σ” (Mahalanobis yarıçapı 1) konturu konum olasılığının yaklaşık yüzde kaçını içerir?',
      options: ['%39,3', '%68,3', '%86,5', '%95,4'],
      answer: 0,
      explain: '1B’de ±1σ %68,3 içerir; ama 2B’de exp(−r²/2) yoğunluğunun r≤1 bölgesindeki integrali 1 − e^(−1/2) ≈ %39,3’tür. %95 güven elipsi için ölçek √5,991 ≈ 2,447 olmalıdır.',
    },
    {
      q: 'Önsel N(0, 100 m²) ile ölçüm N(10 m, 4 m²) Gauss çarpımında sonsal ortalama ve varyans nedir?',
      options: [
        'Ortalama 5,00 m, varyans 50 m²',
        'Ortalama 9,62 m, varyans 3,85 m²',
        'Ortalama 10,00 m, varyans 4,00 m²',
        'Ortalama 0,00 m, varyans 100 m²',
      ],
      answer: 1,
      explain: 'K = 100/(100+4) = 0,9615; sonsal ortalama = 0 + 0,9615 × (10 − 0) = 9,615 m; sonsal varyans = (1 − K)·100 = 3,846 m². Bu, Kalman düzeltme adımının tek boyutlu hâlidir.',
    },
  ],
};
