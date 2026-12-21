export default {
  id: 11,
  number: '11',
  label: 'RF ÖLÇÜMÜ',
  title: 'RF Ölçümü: VNA, Spektrum, Saha',
  subtitle: 'Ölçemediğinizi tasarlayamazsınız: kalibrasyonlu ölçüm, gürültü ve saha gerçekleri.',
  accent: '#2dd4bf',
  accent2: '#fbbf24',
  lab: 'vna',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'VNA ile Ölçüm: S11, S21 ve Smith İzi',
      narration: `Vektör ağ analizörü, iki kapılı bir devrenin S parametrelerini frekansa göre ölçen en temel RF cihazıdır. Ekranında logaritmik büyüklük, faz, Smith chart ve VSWR gibi farklı gösterimler arasında geçiş yapılabilir. Örneğin eksi on altı desibel S on bir, yansıma katsayısı sıfır virgül yüz elli sekiz, VSWR bir virgül otuz sekiz ve dönüş kaybı on altı desibel demektir. S yirmi bir eğrisi ise eksi bir virgül iki desibel ekleme kaybını gösterir. Doğru ölçüm için ölçüm düzlemine kadar kalibrasyon yapılmalı, kablolar sabit tutulmalı, ara bant genişliği ve ortalama doğru seçilmelidir. Zaman alanı geçitleme, bir konektördeki yansımayı devreninkinden ayırmak için kullanılabilir. Ölçüm sonrası verinin referans empedansı ve koşulları kaydedilmelidir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Spektrum Analizörü ve Sinyal İzleme',
      narration: `Spektrum analizörü, sinyalin genliğini frekansın fonksiyonu olarak gösteren süpürücü bir alıcıdır. Yerel osilatör bir bant filtresini frekans boyunca kaydırır ve her noktada gücü algılar. Çözünürlük bant genişliği RBW ne kadar küçükse gürültü tabanı o kadar düşer: gürültü tabanı yaklaşık eksi yüz yetmiş dört artı on log RBW artı gürültü sayısıdır. On kilohertz RBW ve yirmi desibel gürültü sayısıyla bu değer eksi yüz on dört dBm olur. Giriş zayıflatıcısı büyük sinyalleri bastırır ama gürültü tabanını yükseltir. Spektrum analizörüyle taşıyıcı gücü, harmonikler, istenmeyen yayınlar, bant dışı emisyon, komşu kanal gücü ve faz gürültüsü ölçülür. Su düşümü kaydı ise zamanla değişen sinyalleri izlemek için kullanılır.`,
    },
    {
      id: 'ch11-s3',
      title: 'SDR, Sinyal Jeneratörü ve Dijital Ölçüm',
      narration: `Yazılım tanımlı radyo, anten sinyalini bir tuner ve yükselteçten geçirip analog-dijital çeviriciyle örnekledikten sonra bütün demodülasyon ve filtrelemeyi sayısal işaretçide yapan esnek bir alıcı mimarisidir. Dinamik aralık, IIP3, görüntü bastırma ve saat jitteri başarımı belirleyen temel parametrelerdir. Laboratuvarda sinyal jeneratörü bilinen bir test sinyali üretmek için kullanılır: sürekli dalga, süpürme, iki tonlu sinyal veya gürültü ekleyebilir. Güç ölçer ve frekans sayacı ise seviye ve frekansı bağımsız olarak doğrular. Örneğin jeneratörle eksi yirmi dBm giriş verip çıkışta sıfır dBm ölçmek yirmi desibel kazanç demektir. Ölçüm belirsizliği kablolar, adaptörler ve cihaz kalibrasyonu ile birlikte raporlanmalı; ölçüm sistemi doğrulanmadan yeni tasarım değerlendirilmemelidir.`,
    },
    {
      id: 'ch11-s4',
      title: 'Saha Ölçümü, EMC Ön Uyum ve Standartlar',
      narration: `Sahada RF ölçümü, laboratuvar koşullarının dışında anten, kablo, güç kaynağı ve çevresel girişimle birlikte çalışmayı gerektirir. Yakın alan probları bir kartın hangi bölgesinden ışıma yaptığını bulmak için taranır; LISN ise güç hattındaki iletken emisyonları ölçer. Yasal uyumluluk testleri CISPR 32 sınır çizgilerine göre yarı yankısız odada veya açık saha test sahasında yapılır. Ön uyumluluk için spektrum analizörü, anten faktörü ve yakın alan problarıyla erken ölçüm geliştirme maliyetini düşürür. Bağışıklık testlerinde IEC 61000-4-2 elektrostatik deşarj, IEC 61000-4-3 ışıyan alan ve IEC 61000-4-4 hızlı geçici darbe standartları devreye girer. Ekranlama, ferrit boncuklar, toprak düzeni ve filtreleme tipik düzeltme araçlarıdır. Ölçümü tekrarlanabilir yapan belirsizlik bütçesi ve standart prosedürdür.`,
    },
  ],
  quiz: [
    {
      q: 'Spektrum analizöründe RBW (çözünürlük bant genişliği) 10 kat azaltılırsa görüntülenen ortalama gürültü tabanı yaklaşık nasıl değişir?',
      options: ['10 dB yükselir', '10 dB düşer', '3 dB düşer', 'Değişmez'],
      answer: 1,
      explain: 'Gürültü tabanı ≈ −174 + 10 log₁₀(RBW) + NF dBm ifadesiyle değişir. RBW on kat azalınca 10 log₁₀(0,1) = −10 dB olur; ancak bu, süpürme süresini uzatır çünkü her noktada daha dar bir filtre taranır.',
    },
    {
      q: 'IEC 61000-4-2 standardı hangi bağışıklık testini tanımlar?',
      options: [
        'Işıyan RF alan bağışıklığı',
        'Elektrostatik deşarj (ESD) bağışıklığı',
        'Hızlı geçici darbe (EFT) bağışıklığı',
        'Gerilim düşmesi ve kesintisi',
      ],
      answer: 1,
      explain: 'IEC 61000-4-2 elektrostatik deşarj bağışıklık testini tanımlar; tipik seviyeler temas deşarjı 4–8 kV ve hava deşarjı 8–15 kV’tur. Işıyan RF alan 61000-4-3, EFT ise 61000-4-4 standardındadır.',
    },
  ],
};
