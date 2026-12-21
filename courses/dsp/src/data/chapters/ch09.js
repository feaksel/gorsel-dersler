export default {
  id: 9,
  number: '09',
  label: 'ADAPTİF FİLTRELER',
  title: 'Adaptif Filtreler ve LMS',
  subtitle: 'Katsayıları veriden öğrenen filtreler: Wiener çözümünden LMS ve NLMS’e, gürültü gidermeden eko iptaline.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'lms',
  labLabel: 'LMS Gürültü Temizleyici',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Bilinmeyen Sistemi Öğrenmek',
      narration: `Şimdiye kadar filtre katsayılarını biz tasarladık. Peki ya ortam bilinmiyorsa veya zamanla değişiyorsa? Adaptif filtre, katsayılarını gelen veriye bakarak adım adım günceller. Amaç, istenen yanıt ile filtrenin çıktısı arasındaki ortalama kare hatayı en aza indirmektir. Bu maliyet fonksiyonu katsayı uzayında bir kase biçimindedir; en iyi çözüm Wiener-Hopf denklemiyle verilir ve otokorelasyon matrisi ile çapraz korelasyon vektörüne bağlıdır. Pratikte matris tersi almak yerine eğimin tersi yönünde küçük adımlarla inilir. Eko iptali, gürültü giderme, kanal eşitleme ve sistem tanıma bu fikrin başlıca uygulamalarıdır. Wiener çözümü durağan ortamlar için en iyi teorik sınırdır; pratikteki tüm adaptif algoritmalar bu sınıra yaklaşmaya çalışır.`,
    },
    {
      id: 'ch09-s2',
      title: 'LMS Algoritması',
      narration: `En yaygın adaptif algoritma, en küçük ortalama kareler yani LMS algoritmasıdır. Her örnekte filtre çıkışı hesaplanır, istenen sinyalden çıkarılıp hata bulunur ve katsayılar hatanın giriş vektörüyle çarpımı yönünde güncellenir: w artı bir eşittir w artı iki mü e x. Buradaki mü adım boyu parametresidir. Küçük adım yavaş ama düşük artık hatayla yakınsar; büyük adım hızlıdır ama kararlılık sınırına yaklaşır ve gürültüyü daha çok büyütür. Yakınsama için adım boyu otokorelasyon matrisinin en büyük öz değerinin tersinden küçük seçilmelidir. Algoritma yalnızca toplama ve çarpma kullandığı için donanımda son derece ucuzdır. Katsayı vektörü her örnekte güncellendiği için algoritma ortam değişimlerini izleyebilir; bu da onu gerçek zamanlı gürültü gideriminin bel kemiği yapar.`,
    },
    {
      id: 'ch09-s3',
      title: 'NLMS ve Yakınsama',
      narration: `Standart LMS'nin zayıf noktası, giriş sinyalinin gücüne aşırı duyarlı olmasıdır. Giriş sessizken adım küçük kalır, güçlüyken aynı mü değeri kararsızlığa yol açabilir. Normalize LMS bu sorunu, adımı giriş vektörünün enerjisiyle bölerek çözer: güncelleme mü çarpı hata çarpı x bölü epsilon artı x'in karesel normu kadardır. Böylece yakınsama hızı giriş seviyesinden büyük ölçüde bağımsız hale gelir ve mü birden küçük seçilerek kararlılık korunur. Öğrenme eğrisi, birçok bağımsız denemenin ortalama kare hatasının iterasyon sayısına göre çizimidir; tipik olarak başlangıçta hızla düşer, sonra artık hata tabanına oturur. Hız ile artık hata arasındaki bu denge her adaptif tasarımın merkezindedir. Karmaşık filtrelerde aynı mantık karmaşık eşlenikle genişletilir ve buna karmaşık NLMS denir.`,
    },
    {
      id: 'ch09-s4',
      title: 'Gürültü Giderme ve Eko İptali',
      narration: `Adaptif gürültü gidericinin en güzel uygulaması iki sensörlü kurulumdur. Birincil sensör yararlı sinyal ile gürültünün karışımını alır; referans sensör ise yalnızca gürültüyle ilişkili bir kopyayı görür. Adaptif filtre referansı birincil gürültüye benzeyecek biçimde ayarlanır ve çıkarıldığında geriye temiz sinyal kalır. Aynı ilkeyle hoparlörden mikrofona sızan akustik yankı ya da telefondaki hat yankısı modellenip iptal edilir. Sistem tanıma kipinde ise bilinmeyen bir odanın veya kanalın dürtü yanıtı öğrenilir. Çift konuşma algılandığında uyarlamayı yavaşlatmak, yankı iptalinde kararlılık için kritik bir ayrıntıdır. Referans sensörün yalnızca gürültüyü görmesi, yani yararlı sinyalle ilişkisiz olması bu yöntemin en önemli varsayımıdır.`,
    },
  ],
  quiz: [
    {
      q: 'LMS güncelleme kuralı aşağıdakilerden hangisidir?',
      options: [
        'w[n+1] = w[n] − 2μ·e[n]·x[n]',
        'w[n+1] = w[n] + 2μ·e[n]·x[n]',
        'w[n+1] = w[n] + μ·y[n]·d[n]',
        'w[n+1] = w[n] · e[n]',
      ],
      answer: 1,
      explain: 'LMS, maliyet fonksiyonunun anlık eğim tahmini −2e[n]x[n]’in tersi yönünde günceller: w[n+1] = w[n] + 2μ e[n] x[n], burada e[n] = d[n] − wᵀx[n].',
    },
    {
      q: 'NLMS’in standart LMS’ye göre temel üstünlüğü nedir?',
      options: [
        'Karmaşık sayılarla çalışabilmesi',
        'Adım boyunu giriş vektörünün enerjisine bölerek giriş seviyesine duyarlılığı azaltması',
        'Her zaman sıfır artık hata vermesi',
        'Filtre derecesini otomatik düşürmesi',
      ],
      answer: 1,
      explain: 'NLMS güncellemesi μ/(ε + ‖x‖²) çarpanıyla normalize edilir; böylece giriş gücü değişse de etkin adım boyu denetim altında kalır ve kararlılık sınırı 0 < μ < 2 olur.',
    },
  ],
};
