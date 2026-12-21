export default {
  id: 7,
  number: '07',
  label: 'ANTEN AİLELERİ',
  title: 'Anten Aileleri',
  subtitle: "Monopolden AESA'ya: hangi uygulama, hangi anten geometrisi ve neden?",
  accent: '#f472b6',
  accent2: '#38bdf8',
  lab: 'array',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Monopol, Dipol ve Yagi-Uda',
      narration: `Monopol anten, sonsuz iletken bir düzlem üzerine dikilmiş çeyrek dalga tel olarak düşünülebilir; görüntü yöntemiyle bu, yarım dalga dipolün yarısına eşdeğerdir. Işıma direnci yaklaşık otuz altı buçuk ohm'dur ve üst yarı kürede dipolün desenini verir. Katlanmış dipol ise üç yüz ohm civarında empedans sağlayarak besleme hattıyla daha kolay eşleşir. Yagi-Uda anteni bir tahrikli eleman, bir yansıtıcı ve birkaç yönlendiriciden oluşur; yönlendiriciler dalgayı ileri doğru odaklar ve tipik kazanç altı ile yirmi dBi arasındadır. Bant genişliği genellikle yüzde on-yirmidir ve yapısı basit olduğu için televizyon alıcılarında ve amatör telsizcilikte yaygın kullanılır.`,
    },
    {
      id: 'ch07-s2',
      title: 'Yama (Patch) ve Mikroşerit Antenler',
      narration: `Yama antenler, dielektrik tabakanın üzerine baskı devre yöntemiyle çizilmiş iletken yamalardır. Uzunlukları yaklaşık yarım dalga boyunun dielektrik içindeki değerinin sıfır virgül kırk dokuz katıdır; kenar alanları etkin boyutu biraz uzatır. Düşük profilli, hafif ve üretimi ucuz oldukları için GPS alıcılarından cep telefonlarına ve uçaklara kadar her yerde bulunurlar. Tipik kazançları beş ile sekiz dBi, hüzme genişlikleri altmış ile yüz derece arasındadır; bant genişlikleri ise yüzde iki ile beş arasında dar kalır. Kazancı artırmak için yamalar dizilere dönüştürülür. Köşeleri kesmek veya iki noktadan beslemek gibi yöntemlerle dairesel polarizasyon elde edilebilir; bu, uydu ve GNSS alıcılarında gerekli olur.`,
    },
    {
      id: 'ch07-s3',
      title: 'Horn, Reflektör ve Lens Antenler',
      narration: `Geniş bantlı yüksek kazanç gerektiğinde horn ve reflektör antenler devreye girer. Horn, dalga kılavuzunun ağız kısmını açarak elektromanyetik alanı serbest uzaya yumuşakça uyumlar. Parabolik reflektör ise besleme hornundan gelen küresel dalgayı düzlemsel bir dalga cephesine dönüştürür. Kazanç yaklaşık verim çarpı pi D bölü lambda'nın karesidir. Örneğin on iki gigahertzde, dalga boyu iki buçuk santimetreyken bir virgül iki metrelik çanak, yüzde altmış beş verimle yaklaşık kırk bir virgül yedi dBi kazanç verir. Odak uzaklığının çap oranı, besleme tarafından aydınlatılma düzenini belirler; taşma ve kenar zayıflaması arasında denge kurulur. Cassegrain ve ofset çanaklar beslemeyi gölgelemeden daha temiz desen elde eder.`,
    },
    {
      id: 'ch07-s4',
      title: 'Helisel, Spiral ve Geniş Bant Antenler',
      narration: `Helisel anten, silindir etrafına sarılmış iletken bir sarmaldan oluşur. Eksenel modda çevre uzunluğu yaklaşık bir dalga boyu, sarım adımı çeyrek dalga boyu seçilir; bu modda anten dairesel polarizasyonlu, geniş bantlı ve on ile on beş dBi kazançlı olur. Uydu ve telemetri bağlantılarında yönelim ve dairesel polarizasyon avantajı nedeniyle sıkça tercih edilir. Log-periyodik antenler ise farklı uzunluklardaki dipol elemanlarını bir omurga üzerinde birleştirerek çok oktavlık bant genişliği sağlar. Spiral ve Vivaldi antenler geniş bantlı, düzlemsel yapılarıyla radar ve elektronik harp uygulamalarında görülür. Bu antenlerin ortak özelliği, geometrik ölçekleme sayesinde frekans değişimine dayanıklı olmalarıdır.`,
    },
    {
      id: 'ch07-s5',
      title: 'Fazlı Diziler ve AESA',
      narration: `Fazlı dizi antenler, çok sayıda küçük ışıma elemanını tek bir anten gibi birleştirir. Pasif dizilerde tek bir verici güç yükselteci ortak bir dağıtım ağıyla elemanlara dağıtılır ve her elemanda yalnızca faz kaydırıcı bulunur. Aktif elektronik taramalı dizi, kısaca AESA, bunun ötesine geçer: her elemanın kendi verici-alıcı modülü vardır. Böylece hüzme mekanik hareket olmadan mikrosaniyeler içinde taranır, aynı anda birden çok hüzme oluşturulabilir ve istenmeyen yönlere sıfırlar yerleştirilebilir. Galyum nitrür gibi geniş bant aralıklı yarı iletkenler yüksek güç ve verim sağlar. Bedeli ise eleman başına maliyet, ısı yönetimi ve karmaşık kalibrasyondur. AESA'lar modern radarların, uydu terminallerinin ve beşinci nesil baz istasyonlarının omurgasıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Yagi-Uda anteninde yönlendirici (director) elemanların işlevi nedir?',
      options: [
        'Besleme empedansını düşürmek',
        'Işımayı ileri yönde odaklayarak kazancı artırmak',
        'Dairesel polarizasyon üretmek',
        'Alıcı gürültüsünü azaltmak',
      ],
      answer: 1,
      explain: 'Yagi-Uda’da tahrikli elemanın arkasındaki yansıtıcı (reflector) geri ışımayı bastırır, önündeki yönlendiriciler ise dalgayı ileri doğru odaklar. Eleman sayısı ve aralıkları arttıkça kazanç yükselir, bant genişliği daralır.',
    },
    {
      q: 'Parabolik çanağın çapı iki katına çıkarılırsa, aynı frekansta kazancı yaklaşık kaç dB artar?',
      options: ['3 dB', '6 dB', '10 dB', '12 dB'],
      answer: 1,
      explain: 'Kazanç G = η(πD/λ)² olduğundan D iki katına çıkınca G dört katına çıkar; 10 log₁₀(4) ≈ 6,02 dB artış olur. Hüzme genişliği de yaklaşık yarıya iner.',
    },
  ],
};
