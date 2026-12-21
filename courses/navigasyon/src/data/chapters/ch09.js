export default {
  id: 9,
  number: '09',
  label: 'KALMAN FİLTRESİ',
  title: 'Kalman Filtresi',
  subtitle: 'Tahmin et, düzelt: iki Gauss’un çarpımından yenilik ve kazanca, Q/R ayarına kadar Kalman filtresinin bütün sezgisi.',
  accent: '#c084fc',
  accent2: '#5ad7e8',
  lab: 'kalman1d',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Tahmin + Düzeltme Sezgisi',
      narration: `Kalman filtresi sihirli bir formül değil, iki basit adımın döngüsüdür: tahmin et ve düzelt. Elinizde bir konum tahmini ve onun belirsizliğini gösteren bir Gauss çan eğrisi olduğunu düşünün. Önce hareket modeliyle bu tahmini ileri taşırsınız; belirsizlik biraz büyür. Sonra sensörden gelen ölçümü, kendi belirsizliğiyle birlikte ikinci bir çan eğrisi olarak çizersiniz. Kalman'ın yaptığı tek şey bu iki Gauss'u çarpmaktır: kesişen bölge, yani sonsal tahmin, her ikisinden de daha kesin ve ortalamaları arasında, daha güvenilir olana daha yakın bir yerde durur. Kazanç denilen sayı, tam olarak ölçüme ne kadar kayacağınızı söyler. Bir saat sallandığında veya bir uydu gürültülü geldiğinde bu ağırlık otomatik değişir. Rudolf Kalman'ın 1960'taki bu fikri, bugün navigasyondan finanstan robotiğe kadar her yerde çalışır.`,
    },
    {
      id: 'ch09-s2',
      title: 'Tahmin Adımı: Belirsizliği Taşımak',
      narration: `Tahmin adımı, elimizdeki bilgiyi geleceğe taşır. Durum vektörü geçiş modeliyle ilerletilir: konum, hız çarpı zaman adımı kadar artar; hız sabit kalır. Aynı geçiş kovaryans matrisine de uygulanır: P eksi eşittir F çarpı P çarpı F transpoze. Bu dönüşüm belirsizliği yalnızca taşımaz, aynı zamanda eğer ve gerer; örneğin hızdaki belirsizlik, zaman geçtikçe konumdaki belirsizliğe karışır ve elipsi hareket yönünde uzatır. Ardından modelin kusurlarını temsil eden süreç gürültüsü Q eklenir; bu yüzden tahmin belirsizliği her adımda biraz büyür. Bu büyüme bir hata değil, dürüstlüktür: sensör gelmeden önce zamanın belirsizliği artırdığını kabul ederiz. Eğer hareket modeli bir araç için sabit hız değil de ivme içeriyorsa F matrisi ve Q bu modele göre yazılır. Kalman filtresinin gücü, herhangi bir doğrusal modelle aynı iki denklemle çalışabilmesinden gelir.`,
    },
    {
      id: 'ch09-s3',
      title: 'Düzeltme Adımı: Yenilik ve Kazanç',
      narration: `Düzeltme adımı, tahminin ölçümle buluştuğu yerdir. Önce ölçüm tahmini hesaplanır: H çarpı x eksi. Sensörden gelen z ölçümünden bu tahmin çıkarılır; aradaki farka yenilik, yani innovation denir. Yenilik, ölçümün bize getirdiği yeni bilgidir. Yeniliğin beklenen belirsizliği S eşittir H çarpı P eksi çarpı H transpoze artı R; burada P eksi tahmin kovaryansı, R ise ölçüm gürültüsüdür. Kalman kazancı K eşittir P eksi çarpı H transpoze çarpı S'nin tersi, tahmin ile ölçüm arasındaki dengeyi kurar. Eğer ölçüm çok gürültülüyse S büyür, K küçülür ve tahmine sadık kalınır; tahmin belirsizliği büyükse veya ölçüm temizse K bire yaklaşır ve ölçüm daha çok dinlenir. Son adımda durum, K çarpı yenilik kadar düzeltilir ve kovaryans P eşittir I eksi K H çarpı P eksi ile güncellenir. Bu beş denklem, Kalman filtresinin tamamıdır.`,
    },
    {
      id: 'ch09-s4',
      title: '1B Örnek: Sabit Konum Kestirimi',
      narration: `Somut bir sayıyla görelim. Bir hedefin sabit olduğunu, önsel konum kestirimimizin sıfır metre ve standart sapmasının on metre olduğunu varsayalım; yani P yüz metrekaredir. Sensör on metre ölçüyor ve ölçümünün standart sapması iki metre, yani R dört metrekaredir. Yenilik on metre, yenilik varyansı S yüz dört olur. Kazanç yüz bölü yüz dört, yani yaklaşık 0,962 çıkar: ölçüm çok daha kesin olduğu için neredeyse tamamen ona güveniriz. Yeni konum 9,615 metre, yeni varyans 3,846 metrekare, yani yaklaşık 1,96 metrelik bir standart sapma olur. Dikkat edin, bu tek adımda belirsizlik beş kat azaldı. Bir sonraki ölçümde kazanç daha da küçülür ve kestirim ölçüm gürültüsünün izin verdiği sınıra oturur. Bu küçük örnek, Kalman filtresinin bütün sezgisini tek satırda gösterir.`,
    },
    {
      id: 'ch09-s5',
      title: 'Q ve R Ayarı: Filtreye Güven',
      narration: `Kalman filtresini iyi çalıştırmak, Q ve R matrislerini doğru seçmekle başlar. R, sensörün gerçek gürültüsüdür; veri sayfasından veya durgun ölçümlerden kestirilir. Q ise modelin ne kadar kusurlu olduğunu anlatır: gerçek sistem ivmeleniyorsa ama model sabit hız varsayıyorsa Q büyük tutulmalıdır. Q büyürse filtre ölçüme daha çok güvenir ve modele olan bağlılığı azalır; kazanç yükselir, takip hızlanır ama gürültü de içeri sızar. R'yi olduğundan küçük seçmek de kazancı yükseltir ve aynı sonucu doğurur; R'yi büyütmek filtrenin ölçümü daha az dinlemesine, yavaşlamasına ve gerçeği geride bırakmasına yol açar. İyi bir ayar, yenilik dizisinin istatistiklerini izlemekle bulunur: yenilikler ortalaması sıfır ve beklenen kovaryansı S kadar olmalıdır. Tutarlılık testleri, filtrenin ne kadar özgüvenli olduğunu değil, özgüveninin haklı olup olmadığını ölçer.`,
    },
  ],
  quiz: [
    {
      q: '1B Kalman örneğinde önsel P = 100 m², ölçüm R = 4 m² ve z − x̂⁻ = 10 m ise Kalman kazancı K kaçtır?',
      options: ['0,038', '0,500', '0,962', '0,999'],
      answer: 2,
      explain: 'S = P + R = 104 m²; K = P/S = 100/104 = 0,96154. Kazanç, ölçüme verilen ağırlıktır; ölçüm çok daha kesin olduğundan kazanca yakın bir değer çıkar.',
    },
    {
      q: 'Sabit hızlı bir modelde araç aniden manevra yapmaya başladığında filtre gerçeği geriden takip ediyorsa hangi ayar en uygundur?',
      options: [
        'Q süreç gürültüsünü artırmak (ölçüme daha çok güvenmek)',
        'R ölçüm gürültüsünü artırmak (ölçümü daha az dinlemek)',
        'Kazancı sıfıra zorlamak',
        'Ölçüm güncellemesini tamamen kapatmak',
      ],
      answer: 0,
      explain: 'Geride kalma (lag), modele aşırı güvenildiğini gösterir. Q büyütülünce tahmin kovaryansı ve kazanç artar, filtre ölçümleri daha hızlı takip eder. Bedeli daha gürültülü bir kestirimdir.',
    },
  ],
};
