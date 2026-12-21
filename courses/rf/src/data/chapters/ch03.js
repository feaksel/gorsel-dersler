export default {
  id: 3,
  number: '03',
  label: 'EMPEDANS UYUMLAMA',
  title: 'Empedans Uyumlama',
  subtitle: "Yansıyan gücü geri kazanmak ve PA'yı korumak için reaktif devrelerle 50 Ω'a yolculuk.",
  accent: '#60a5fa',
  accent2: '#34d399',
  lab: 'smith',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Neden Uyumlama? Yansıma, Güç ve 50 Ω',
      narration: `Uyumlama neden bu kadar önemli? Çünkü yansıyan her watt, yüke ulaşmayan ve çoğu zaman geri dönüp güç yükseltecinin çıkışını zorlayan enerjidir. Yansıma katsayısı büyüklüğü sıfır virgül üç üç olduğunda yansıyan güç oranı yüzde on bir, uyumsuzluk kaybı yaklaşık sıfır elli bir desibeldir. VSWR üç olduğunda yansıyan güç yüzde yirmi beşe, kayıp bir virgül yirmi beş desibele çıkar. Yüksek güçlü vericilerde bu yansıma yükselteci yakabilir; bu yüzden koruma devreleri ve izolatörler kullanılır. Maksimum güç aktarımı için yük empedansı kaynağın eşleniği olmalıdır. Elli ohm standardı ise koaksiyelin gerilim dayanımı, kaybı ve güç taşıma kapasitesi arasındaki tarihsel bir uzlaşmadır; yayıncılıkta yetmiş beş ohm yaygındır.`,
    },
    {
      id: 'ch03-s2',
      title: 'L-Network: İki Elemanla Dönüştürmek',
      narration: `En basit uyumlama ağı iki reaktif elemandan oluşan L network'tür. Yüksek dirençli tarafa paralel, düşük dirençli tarafa seri bir reaktans koyarak direnç dönüşümü yapılır. Kalite faktörü Q eşittir karekök yüksek direnç bölü düşük direnç eksi bir'dir. Elli ohm ile iki yüz ohm arasında Q karekök üç, yani bir virgül yetmiş üç olur. Seri reaktans Q çarpı düşük dirençten seksen altı virgül altı ohm, paralel reaktans yüksek direnç bölü Q'dan yüz on beş virgül beş ohm çıkar. Yüz megahertzde bu değerler yüz otuz yedi virgül sekiz nanohenri ve on üç virgül sekiz pikofarada karşılık gelir. Fraksiyonel bant genişliği yaklaşık bir bölü Q, yani yüzde elli sekizdir; Q arttıkça bant daralır.`,
    },
    {
      id: 'ch03-s3',
      title: 'Çeyrek Dalga ve Dağıtılmış Trafolar',
      narration: `Çeyrek dalga trafo, direnç dönüşümünü tek bir dağıtılmış hatla yapar. Elli ohm ile yüz ohm arasında çeyrek dalga bölümün karakteristik empedansı elli çarpı yüzün karekökü, yetmiş virgül yedi ohm olmalıdır. Bu yöntem yalnızca tasarım frekansı çevresinde dar bir bantta iyi çalışır; çünkü elektriksel uzunluk frekansla değişir. Bant genişletmek için birden fazla çeyrek dalga bölümü binomial veya Chebyshev dağılımıyla kaskadlanır. Ayrıca iki eşit hatta güç bölmek için çeyrek dalga hat, Wilkinson bölücünün temel yapı taşıdır. Mikroşerit devrelerde çeyrek dalga trafo kolayca desenlenebildiği için yükselteç giriş ve çıkışlarında sıkça kullanılır. Yarım dalga hat ise empedansı tekrar ettiğinden bağlantı noktalarını fiziksel olarak uzaklaştırmaya yarar.`,
    },
    {
      id: 'ch03-s4',
      title: 'Tek ve Çift Stub Eşleme',
      narration: `Dağıtılmış uyumlama, seri veya paralel stub adı verilen kısa devre ya da açık devre hat parçalarıyla yapılır. Tek stub yönteminde yük noktasından jeneratöre doğru, normalize iletkenliğin bir olduğu çembere gelene kadar hareket edilir; ardından stub'ın ekleyeceği süseptans hesaplanır. Genellikle iki farklı çözüm çıkar ve pratik olan seçilir. Stub uzunluğu açık veya kısa devre oluşuna göre çeyrek dalganın altında ya da üzerinde olabilir. Çift stub yönteminde iki stub sabit bir aralıkla, örneğin sekizde üç dalga boyuyla yerleştirilir; böylece yükün hattaki konumundan bağımsız olarak eşleme sağlanabilir. Mikroşeritte radyal stub'lar ve açık uçlu kısa çizgiler yaygındır. Stub'lar aynı zamanda harmonik bastırma ve filtreleme için de kullanılır.`,
    },
    {
      id: 'ch03-s5',
      title: 'Geniş Bant Uyumlama, Tolerans ve Bode–Fano',
      narration: `Her uyumlama ağı bir ödünleşmedir: bant genişliği arttıkça yansımanın küçük tutulması zorlaşır. Bode-Fano sınırı, belirli bir kayıplı yük için ulaşılabilecek en iyi yansıma-bant genişliği çarpımını matematiksel olarak koyar. Geniş bant isteyen tasarımcı çok kademeli trafolar, üstel veya Klopfenstein taper hatlar ya da çok elemanlı filtre yapılarına başvurur. Anten tuner'ları ise değişken kondansatör ve bobin banklarıyla farklı bantlarda çalışan amatör telsizcilerin klasik aracıdır. Gerçek elemanların sınırlı Q değeri, toleransları ve parazitik kapasiteleri ideal hesabı bozar; bu yüzden tasarım mutlaka ölçümle ve Monte Carlo analiziyle doğrulanır. İyi bir uyumlama yalnızca merkezde değil, sıcaklık ve frekans değişimlerinde de kararlı kalmalıdır.`,
    },
  ],
  quiz: [
    {
      q: '50 Ω kaynağı 200 Ω yüke L-network ile uyumlarken devrenin Q değeri nedir?',
      options: ['1', '1,73', '2', '4'],
      answer: 1,
      explain: 'Q = √(R_yüksek / R_düşük − 1) = √(200/50 − 1) = √3 ≈ 1,73. Bu Q için seri reaktans X_s = Q·R_düşük = 86,6 Ω, paralel reaktans X_p = R_yüksek/Q = 115,5 Ω olur.',
    },
    {
      q: '50 Ω ile 100 Ω arasında empedans dönüştüren çeyrek dalga trafonun karakteristik empedansı ne olmalıdır?',
      options: ['50 Ω', '70,7 Ω', '100 Ω', '141,4 Ω'],
      answer: 1,
      explain: 'Çeyrek dalga trafo Z0′ = √(Z0·ZL) = √(50 × 100) = √5000 ≈ 70,71 Ω kullanır. Bu bölüm yalnızca tasarım frekansı çevresinde dar bantta iyi uyumlama verir.',
    },
  ],
};
