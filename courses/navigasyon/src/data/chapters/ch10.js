export default {
  id: 10,
  number: '10',
  label: 'DOĞRUSAL OLMAYAN FİLTRELER',
  title: 'EKF, UKF ve Hata Durumlu Kalman',
  subtitle: 'Jacobian ile doğrusallaştırmadan sigma noktalarına, 2B EKF’den hata durumlu tutum kestirimine: doğrusal olmayan dünyada Kalman.',
  accent: '#f472b6',
  accent2: '#5ad7e8',
  lab: 'ekf2d',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Doğrusal Olmayan Dünyada Kalman: EKF',
      narration: `Gerçek sensörler çoğunlukla doğrusal değildir: uydudan gelen mesafe, karekök içinde konum farkları; manyetometre açısı ise yay tanjantı içerir. Kalman filtresi doğrusal Gauss sistemleri için türetilmiştir; doğrusal olmayan modeli doğrudan çalıştırmak dağılımı bozar. Genişletilmiş Kalman filtresi, yani EKF, basit ama etkili bir çözüm kullanır: elde edilen kestirim noktasında doğrusal olmayan fonksiyonu birinci dereceden Taylor açılımıyla yakınlar. Durum geçiş fonksiyonunun Jacobian matrisi F, ölçüm fonksiyonunun Jacobian matrisi H, doğrusallaştırılmış sistemin matrisleri olur. Böylece aynı tahmin ve düzeltme denklemleri kullanılabilir; tek fark, her adımda matrislerin çalışma noktasında yeniden hesaplanmasıdır. EKF günlük hayatta en yaygın kullanılan filtre olmuştur; ancak doğrusallaştırma hataları büyük belirsizliklerde veya güçlü eğriliklerde kestirimi yanıltabilir.`,
    },
    {
      id: 'ch10-s2',
      title: 'EKF Örneği: 2B Hareket ve GNSS',
      narration: `İki boyutlu bir hareketi dört durumla modelleyelim: kuzey ve doğu konumu, kuzey ve doğu hızı. Sabit hızlı modelde geçiş matrisi, konuma hız çarpı zaman adımını ekler; süreç gürültüsü küçük bir ivme gürültüsüdür. GNSS yalnızca konumu ölçer, yani ölçüm matrisi H, konum satırlarını seçer. Her saniye tahmin adımında kovaryans elipsi hız yönünde sürüklenir ve biraz büyür; GNSS ölçümü geldiğinde yenilik vektörü elipsin merkezini ölçüme doğru çeker ve elipsi küçültür. Kazanç matrisi dört çarpı iki boyutludur çünkü hız, konum ölçümünden dolaylı olarak etkilenir. GNSS kesildiğinde tahmin adımı tek başına çalışır; elips hızla büyür ve konum belirsizliği artar. Bu sahne ve laboratuvar, matris işlemlerinin adım adım canlı olarak nasıl değiştiğini gösterecek.`,
    },
    {
      id: 'ch10-s3',
      title: 'UKF: Sigma Noktalarıyla Doğrusallaştırma',
      narration: `EKF'nin Jacobian türetme zorluğu ve büyük belirsizliklerde yanlış doğrusallaştırma sorunu, bazı problemlerde can sıkıcı olur. Unscented Kalman filtresi, yani UKF, dağılımı noktalarla temsil etme fikrine dayanır: n boyutlu bir Gauss için ortalamadan simetrik olarak yerleştirilmiş iki n artı bir adet sigma noktası seçilir ve ağırlıkları dağılımın ortalama ve kovaryansını birebir koruyacak biçimde belirlenir. Bu noktalar doğrusal olmayan fonksiyondan geçirilir, ardından dönüşmüş noktaların ağırlıklı ortalaması ve kovaryansı hesaplanır. Böylece türev almadan dağılımın şekli ve eğriliği yakalanır; doğrusal olmayan geçişlerde EKF'ten daha doğru sonuç verir. Bedeli daha fazla fonksiyon değerlendirmesidir, ama boyutlar mütevazıysa maliyet rahatlıkla göze alınır. UKF ayrıca kare kök formuyla sayısal kararlılığı artırılabilir.`,
    },
    {
      id: 'ch10-s4',
      title: 'Hata Durumlu Kalman ve Tutum',
      narration: `Yönelim gibi doğrusal olmayan uzaylarda doğrudan Kalman uygulamak zordur; çünkü üç açıyla temsil edilen bir yönelimde tekillik ve kısıtlar vardır. Hata durumlu Kalman filtresi, problemi ikiye ayırır: nominal bir durum vektörü, örneğin konum, hız, kuaterniyon tutum ve biaslar doğrusal olmayan denklemlerle ilerletilir; küçük hata terimleri ise doğrusal bir Kalman filtresiyle kestirilir. Tutum hatası üç boyutlu bir dönme vektörüyle temsil edilir ve kuaterniyona çarpımsal olarak uygulanır. Ölçüm güncellemesinden sonra hata kestirimi nominal duruma eklenir, yani enjekte edilir ve hata durumu sıfırlanır. Tipik bir ataletsel sistemde on beş boyutlu hata durumu bulunur: üç konum, üç hız, üç tutum, üç ivmeölçer biası ve üç jiroskop biası. Bu yapı, doğrusal Kalman denklemlerinin gücünü doğrusal olmayan yönelim geometrisiyle buluşturur ve modern INS yazılımlarının temelini oluşturur.`,
    },
  ],
  quiz: [
    {
      q: 'EKF’de F ve H matrisleri neyi temsil eder?',
      options: [
        'Sabit gürültü matrislerini',
        'Doğrusal olmayan durum geçişi ve ölçüm fonksiyonlarının çalışma noktasındaki Jacobian (türev) matrislerini',
        'Yalnızca ölçüm gürültüsü R’yi',
        'Başlangıç kovaryansını',
      ],
      answer: 1,
      explain: 'EKF, f ve h fonksiyonlarını mevcut kestirim çevresinde birinci dereceden Taylor ile açar; F = ∂f/∂x ve H = ∂h/∂x Jacobian’ları tahmin ve düzeltme denklemlerinde doğrusal sistem matrisleri gibi kullanılır.',
    },
    {
      q: 'UKF’nin EKF’ye göre temel avantajı nedir?',
      options: [
        'Hiç ölçüm güncellemesi yapmaz',
        'Doğrusal olmayan fonksiyonu sigma noktalarıyla değerlendirip dağılımın ortalama ve kovaryansını yayılım yoluyla kestirir; Jacobian türetmek gerekmez ve yüksek mertebeli doğruluğu daha iyidir',
        'Yalnızca doğrusal sistemlerde çalışır',
        'Kovaryans matrisini hiç taşımaz',
      ],
      answer: 1,
      explain: 'UKF 2n+1 sigma noktasını doğrusal olmayan fonksiyondan geçirir ve ağırlıklı istatistiklerini alır. Türev gerektirmez ve EKF’nin birinci derece doğrusallaştırmasına kıyasla eğrilikleri daha iyi yakalar.',
    },
  ],
};
