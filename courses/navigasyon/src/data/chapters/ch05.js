export default {
  id: 5,
  number: '05',
  label: 'YÖNELİM ve ÖLÜ HESAP',
  title: 'Yönelim ve Dead Reckoning',
  subtitle: 'Jiroskoptan tutuma, ölü hesaptan gimbal lock’a, Madgwick ve Mahony’ye: sensörleri yönelime ve harekete çevirmek.',
  accent: '#818cf8',
  accent2: '#f472b6',
  lab: 'compfilter',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Tutum Entegrasyonu: Jiroskoptan Yönelime',
      narration: `Bir aracın yönelimini adım adım güncellemek için jiroskopun ölçtüğü açısal hızı kullanırız. Dönüş matrisinin türevi, matrisin açısal hızın çarpım işlemcisiyle çarpımına eşittir; kuaterniyon dilinde ise türev, kuaterniyonun saf kuaterniyon biçimindeki açısal hızla çarpımının yarısıdır. Sayısal tarafta her örnekte açısal hız, zaman adımının küçük yamuklarıyla birleştirilir; yüksek hızlı dönüşlerde birden fazla alt adım kullanmak doğruluğu artırır. Güncelleme sonunda kuaterniyon birim uzunluğa normalize edilir, çünkü yuvarlama hataları zamanla normu kaydırır. Bu işlem, ivme ve uydu verisi olmadan kısa süre için çok kemerli bir yönelim sağlar; ama başlangıçtaki açı hatası ve sensör biası hemen ilk saniyelerden itibaren birikmeye başlar. Bu nedenle gerçek sistemlerde entegrasyon daima bir düzeltme katmanıyla birlikte çalışır.`,
    },
    {
      id: 'ch05-s2',
      title: 'Dead Reckoning: Ölü Hesap',
      narration: `Ölü hesap, bilinen bir başlangıç noktasından yön ve hız ölçümlerini toplayarak yeni konumu bulmaktır: denizciler yüzyıllarca pusula kerterizi ve hızı zamana çarparak rota çizdi. Ataletsel navigasyonda ise ivmeölçer ölçümünden yerçekimi çıkarılır, kalan ivme bir kez entegre edilerek hız, bir kez daha entegre edilerek konum bulunur. Jiroskop yönelimi sağlar, konumda tutar; ama hatalar büyümeye başlar. Sabit bir ivme biası konum hatasını zamanın karesiyle, yerçekimi yönündeki bir açı hatası ise daha da hızlı büyütür. On miligal, yani saniyede karede yüzde bir metrelik bir bias, altmış saniyede on sekiz metre, bir saatte altmış dört kilometre hata yapar. Bu yüzden ölü hesap kısa süreli bir köprüdür; mutlak bir referans gelinceye kadar güvenilirdir.`,
    },
    {
      id: 'ch05-s3',
      title: 'Gimbal Lock, Euler ve Kuaterniyon',
      narration: `Euler açıları insan için rahattır ama matematiğin bazı köşelerinde tökezler. Yaw, pitch ve roll sırasıyla çarpılan üç dönüşte pitch tam doksan dereceye geldiğinde birinci ve üçüncü eksenler çakışır; yaw ile roll artık aynı düzlemde döndürür ve iki açının değeri tek başına belirlenemez. Buna gimbal lock, yani çerçeve kilitlenmesi denir. Fiziksel bir gimbal sisteminde bu bir serbestlik kaybıdır; yazılımda ise açı hızları sonsuza yaklaşır. Kuaterniyon dört sayıyla dönüşü temsil eder, birim küre üzerinde yaşar ve tekillik taşımaz; her dönüşü iki farklı işaretli kuaterniyon temsil eder. İki yönelim arasında geçiş için küresel doğrusal interpolasyon kullanılır. Bu yüzden uçuş kontrolü, İHA ve uzay araçları içeride kuaterniyon, kullanıcıya ise Euler açıları gösterir.`,
    },
    {
      id: 'ch05-s4',
      title: 'Tamamlayıcı Filtre: Madgwick ve Mahony',
      narration: `Jiroskop kısa vadede hızlı ve gürültüsüz, uzun vadede sürüklenir; ivmeölçer ve manyetometre ise yerçekimi ve kuzey yönüne göre mutlak ama gürültülü ölçüm verir. Tamamlayıcı filtre, bu iki karakteri tek satırda birleştirir: önceki açı jiroskopla ilerletilir, ardından ivmeölçerden hesaplanan açıyla küçük bir ağırlıkla harmanlanır. Ağırlık katsayısı alfa bire yakınsa ve zaman adımı sabitse, filtrenin etkin zaman sabiti alfa çarpı dt bölü bir eksi alfa olur; kesim frekansı bu zaman sabitinin tersinin iki pi katıdır. Alfa 0,98 ve adım 10 milisaniye için zaman sabiti yarım saniye, kesim frekansı yaklaşık 0,32 hertzdir. Mahony ve Madgwick filtreleri bu fikri üç boyuta taşır; hata vektörünü geri besleme terimi olarak jiroskopa uygular. Hesaplama maliyeti çok düşük olduğu için mikrodenetleyicilerde yaygındır.`,
    },
  ],
  quiz: [
    {
      q: 'Tamamlayıcı filtrede α = 0,98 ve Δt = 0,01 s ise zaman sabiti τ yaklaşık kaç saniyedir?',
      options: ['0,01 s', '0,49 s', '1,96 s', '9,8 s'],
      answer: 1,
      explain: 'τ = α·Δt / (1 − α) = 0,98 × 0,01 / 0,02 = 0,49 s. Kesim frekansı f_c = 1/(2πτ) ≈ 0,325 Hz olur; alfa büyüdükçe filtre jiroskopa daha çok güvenir ve zaman sabiti uzar.',
    },
    {
      q: 'Gimbal lock (çerçeve kilitlenmesi) hangi durumda ortaya çıkar?',
      options: [
        'Euler açılarında pitch ±90° olduğunda yaw ve roll eksenlerinin çakışmasıyla',
        'Kuaterniyonun normu sıfır olduğunda',
        'İvmeölçer doyuma ulaştığında',
        'GNSS uyduları azaldığında',
      ],
      answer: 0,
      explain: 'Z-Y-X Euler sırasında pitch ±90°’ye ulaşınca birinci ve üçüncü dönüş eksenleri aynı doğrultuya gelir; yaw ile roll ayrı ayrı belirlenemez. Kuaterniyonlar bu tekilliği taşımaz.',
    },
  ],
};
