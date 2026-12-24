export default {
  id: 2,
  number: '02',
  label: '1B HATA & MENZİL KAPISI',
  title: '1 Boyutlu Hatalar ve Menzil Kapısı',
  subtitle: 'Radyal menzil hatası, darbe bant genişliği, arama penceresi genişliği ve yanlış alarm ödünleşimi.',
  accent: '#22d3ee',
  accent2: '#f59e0b',
  lab: 'bell',
  labLabel: 'Çan Eğrisi & 1σ–3σ',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Radyal Menzil Hatası ve Görüş Hattı',
      narration: `Bir radarın en temel ölçümü, elektromanyetik darbenin hedefe gidip dönme süresidir. Bu süreyi ışık hızıyla çarpıp ikiye böldüğünüzde radyal menzili bulursunuz. Gidiş-dönüş süresi ölçümündeki her nano saniyelik zamanlama gürültüsü, görüş hattı boyunca on beş santimetrelik bir ileri-geri kaymaya dönüşür. Dikkat edin: bu kayma şimdilik yalnızca tek bir eksen üzerindedir, yani bir boyutludur. Hedef sağa sola değil, sadece radara doğru yaklaşmış veya uzaklaşmış gibi görünür. Çift yönlü saat kayması, kablo gecikmesi veya atmosferik yavaşlama ise bu eksende sabit bir menzil biası yaratır. Bir boyutlu hata modeli, menzil kapılarının, altimetrelerin ve lazer mesafe ölçerlerin belirsizlik analizinde en temiz başlangıç noktasıdır.`,
    },
    {
      id: 'ch02-s2',
      title: 'Bant Genişliği, Çözünürlük ve SNR Etkisi',
      narration: `Bir radarın menzil çözünürlüğü ışık hızı bölü iki bant genişliği formülüyle belirlenir. Örneğin on megahertz bant genişliği on beş metrelik bir menzil hücresi üretir. Peki bu, menzil hatasının on beş metre olduğu anlamına mı gelir? Hayır! Çözünürlük iki yakın hedefi ayırma yeteneğidir; tek bir hedefin menzil doğruluğu, yani sigma r ise sinyal-gürültü oranıyla çok daha ince hale gelir. Yüksek SNR altında menzil standart sapması, menzil çözünürlüğünün karekök iki SNR'a bölünmesiyle küçülür. Yirmi desibel SNR'da, yani yüz doğrusal oranda, on beş metrelik hücre içinde yaklaşık bir metre mertebesinde menzil doğruluğu yakalanabilir. Ancak sinyal zayıflayıp SNR düştüğünde menzil sigması hızla büyür; buna bir de donanımın sabit kalibrasyon tabanı eklenir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Menzil Kapısı Tasarımı: ±1σ, ±2σ, ±3σ',
      narration: `Bir arayıcı veya iz takip radarı hedefi beklerken bütün menzil eksenini değil, tahmin edilen konumun etrafında bir menzil kapısı açar. Bu pencerenin yarı genişliği doğrudan hedefi yakalama olasılığını belirler. Kapıyı yalnızca artı eksi bir sigma genişliğinde tutarsanız, gerçek hedef yüzde otuz bir virgül yedi olasılıkla kapının dışında kalır ve takip kopar. Artı eksi iki sigmada kaçırma olasılığı yüzde dört buçuğa iner. Artı eksi üç sigma kapısı ise hedefi yüzde doksan dokuz virgül yetmiş üç olasılıkla içeride yakalar. Kapı içinde kaç menzil çözünürlük hücresi tarandığı, doğrudan pencere genişliğinin hücre boyutuna bölünmesiyle bulunur. Kapının genişliği belirsizlik tahmininiz kadar doğru olmak zorundadır; olduğundan küçük sigma tahmini kapıyı fazla dar açar.`,
    },
    {
      id: 'ch02-s4',
      title: 'Kaçırma ile Yanlış Alarm Ödünleşimi',
      narration: `Öyleyse menzil kapısını neden dev gibi, örneğin artı eksi on sigma açmıyoruz? Çünkü kapıyı her genişlettiğinizde içeri yalnızca hedefi değil, daha fazla gürültü, deniz kargaşası, kara yansıması ve yakındaki başka nesneleri de davet edersiniz. Dar bir kapı hedefi kaçırma riskini büyütür; aşırı geniş bir kapı ise yanlış hedefe veya gürültü tepesine kilitlenme olasılığını artırır. Üstelik tarama süresi de pencere genişliğiyle uzar ve yoğun trafikte iki yakın hedefin izleri birbirine karışabilir. İşte mühendislik tam bu noktada başlar: kabul edilebilir kaçırma olasılığı ile yanlış alarm bütçesi arasında denge kurmak. Uyarlamalı takip sistemlerinde üç sigma kapısı çoğu senaryoda bu ödünleşimin tatlı noktasıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Bant genişliği B = 15 MHz olan bir radarın temel menzil çözünürlüğü ΔR = c / (2B) kaç metredir?',
      options: ['5 m', '10 m', '15 m', '30 m'],
      answer: 1,
      explain: 'ΔR = c / (2B) = (3 × 10⁸ m/s) / (2 × 15 × 10⁶ Hz) = 10 m olur.',
    },
    {
      q: '1 boyutlu bir menzil kapısı yalnızca ±1σ genişliğinde açılırsa, sıfır biaslı Gauss menzil hatası altında hedefin kapı dışında kalma olasılığı yaklaşık kaçtır?',
      options: ['%0,27', '%4,55', '%31,73', '%50,0'],
      answer: 2,
      explain: '±1σ içinde kalma olasılığı %68,27 olduğundan, kapı dışında kalma (miss) olasılığı 100 − 68,27 = %31,73 olur.',
    },
  ],
};
