export default {
  id: 8,
  number: '08',
  label: 'KUTUPLAŞMA',
  title: 'Polar Kodlar',
  subtitle: 'Erdal Arıkan’ın 2009’daki buluşu: kanalı kendi lehine kutuplaştırarak kapasiteye ulaşan ilk açık yapıdaki kod.',
  accent: '#5ad7e8',
  accent2: '#a78bfa',
  lab: 'polar',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Kanal Birleştirmenin Büyüsü',
      narration: `Polar kodların arkasındaki fikir, kanalın kendisini bir kaynak gibi kullanmaktır. Aynı gürültülü kanalın iki bağımsız kopyasını tek bir birleşik kanala dönüştürüp sonra iki farklı koordinata ayırırsak ilginç bir şey olur: bir koordinat kanaldan daha kötü, diğeri ise daha iyi hâle gelir. Örneğin yarı yarıya silinen bir kanalda iki kopyayı birleştirmek, bir kanalın silinme olasılığını yüzde yetmiş beşe çıkarırken diğerini yüzde yirmi beşe indirir. Bu kutuplaşma işlemini art arda tekrarladığımızda kanal, bir uçta neredeyse kusursuz, öbür uçta tamamen kullanışsız kanallara ayrılır. Erdal Arıkan 2009'da bu gözlemi kodlamaya çevirdi: bilgiyi iyi kanallara koy, kötü kanalları ise bilinen sabit bitlerle dondur.`,
    },
    {
      id: 'ch08-s2',
      title: "Arıkan'ın Polar Dönüşümü",
      narration: `Arıkan'ın kodunu kurmak şaşırtıcı derecede basittir. İki çarpı iki çekirdek matris, üst üste bindirilmiş bir üçgen matristir; bunun N'inci kuvveti olan Kronecker çarpımı, N çarpı N boyutunda bir dönüşüm verir. Girdi vektöründe iyi kanallara karşılık gelen konumlara bilgi bitlerini, geri kalan konumlara ise sıfır dondurulmuş bitleri koyarız. Ardından bu vektörü çekirdek matrisin özyineli kopyalarından geçiririz; işlem kelebek yapısında yalnızca N log N XOR işlemi ister. Kanal güvenilirliğini ölçmek için Bhattacharyya parametresi kullanılır: silinmeli kanalda bu parametre tam olarak iki çarpı Z eksi Z kare ve Z kare diye ilerler. En güvenilir K konum bilgiye ayrılır, gerisi dondurulur.`,
    },
    {
      id: 'ch08-s3',
      title: 'SC ve SCL: Ardışık İptal ve Liste',
      narration: `İyi kanallara bilgi koymak yetmez; alıcının da bu bilgiyi çözmesi gerekir. Arıkan'ın ilk çözücüsü ardışık iptal, yani SC algoritmasıdır: bitleri sırayla tahmin eder, bir bit için karar verince onu bilinen kabul edip sonrakine geçer. Hızlıdır ama erken bir yanlış karar bütün kuyruğu sürükleyebilir; özellikle kısa bloklarda kayıp büyüktür. Ido Tal ve Alexander Vardy'nin 2011'de önerdiği liste çözümleme, her adımda tek bir karar yerine L farklı yolu birlikte yaşatır ve blok sonunda en iyi yolu seçer. Listeye bir de döngüsel artıklık denetimi eklenirse, yani CRC yardımlı liste çözümleme kullanılırsa, kısa bloklarda performans en iyi olası çözüme çok yaklaşır. 5G NR kontrol kanalları bu yüzden CRC yardımlı listeyi, tipik olarak sekiz yol ile kullanır.`,
    },
    {
      id: 'ch08-s4',
      title: 'Kısa Blokların Kralı: 5G NR Polar',
      narration: `5G NR'nin ilk sürümü belirlenirken kodlama yarışı kızıştı. Veri kanallarında yüksek hız ve esneklik arayan operatörler LDPC'de karar kıldı; kontrol kanallarında ise kısa bloklardaki üstünlüğü sayesinde liste çözümlemeli Polar kod kabul edildi. Bugün 5G NR'de yayın kanalı PBCH, indirme kontrol kanalı PDCCH ve on iki bitten uzun kontrol bilgileri Polar ile korunur; üç ile on bir bit arasındaki küçük kontrol mesajları ise Reed-Muller ve simpleks kodlarıyla taşınır. Dondurulmuş bit kümeleri, standartta sabit bir güvenilirlik sırasıyla belirlenir. Bu karar, Erdal Arıkan'ın 2009'daki çalışmasının yalnızca teoride kalmayıp dünya çapında milyarlarca cihazın hava arayüzüne girdiği anlamına gelir: Türkiye'de doğmuş bir fikir, küresel bir standardın kalbine oturdu.`,
    },
    {
      id: 'ch08-s5',
      title: "Polar'ın Bedeli ve Geleceği",
      narration: `Polar kodlar kısa ve orta bloklarda mükemmel olsa da her kod gibi onların da ödünleri vardır. Liste çözümlemede her ek yol, hesap yükünü ve gecikmeyi artırır; ayrıca CRC bitleri gerçek bilgi taşımadığı için küçük bloklarda oran kaybı yaratır. Uzun bloklarda ise aynı eşiğe ulaşmak için LDPC genellikle daha düşük karmaşıklık sunar; bu yüzden 5G NR'de iş bölümü veri kanalları LDPC'ye, kontrol kanalları Polar'a verilmiştir. Araştırmacılar bugün polar kodların kısa blok performansını daha da iyileştirmek için özyineli kuyruk bitleri, CRC dağıtımı ve polar ayarlamalı evrişimli kodlar üzerinde çalışıyor. 6G tartışmalarında da polar kodların ve yeni evrişimli akrabalarının önemli bir yer tutacağı açık.`,
    },
  ],
  quiz: [
    {
      q: 'Silinmeli kanalda ε = 0,5 ile iki kanal kopyası birleştirilip ayrıldığında Z parametreleri ne olur?',
      options: [
        'Z⁻ = 0,75 (kötü kanal), Z⁺ = 0,25 (iyi kanal)',
        'Z⁻ = 0,25 (kötü kanal), Z⁺ = 0,75 (iyi kanal)',
        'Z⁻ = 0,50, Z⁺ = 0,50 (değişmez)',
        'Z⁻ = 1,00, Z⁺ = 0,00',
      ],
      answer: 0,
      explain: 'BEC için Z⁻ = 2Z − Z² = 2(0,5) − 0,25 = 0,75 (daha yüksek Z = daha kötü kanal, kapasite 0,25); Z⁺ = Z² = 0,25 (daha iyi kanal, kapasite 0,75). Kapasitelerin toplamı 1 korunur.',
    },
    {
      q: '5G NR’de Polar kodlar hangi kanallarda kullanılır?',
      options: [
        'Yalnızca PDSCH ve PUSCH veri kanallarında',
        'PBCH, PDCCH ve 12 bitten uzun kontrol bilgisi (UCI) taşıyan kontrol kanallarında',
        'Yalnızca sesli çağrı trafiğinde',
        'Yalnızca rastgele erişim önsözünde (preamble)',
      ],
      answer: 1,
      explain: '5G NR’de kontrol kanalları Polar ile korunur: PBCH, PDCCH (DCI) ve 12 bit ve üzeri UCI. 3–11 bitlik küçük UCI blokları Reed-Muller/simpleks kodlarıyla taşınır. Veri kanalları (PDSCH/PUSCH) LDPC kullanır.',
    },
  ],
};
