export default {
  id: 2,
  number: '02',
  label: 'GÖRÜNMEYEN KUVVET',
  title: 'Görünmeyen Kuvvet',
  subtitle: 'Elektrik yüklerinden Maxwell denklemlerine, ışık hızında yayılan dalgalara ve antenlere.',
  accent: '#ffb454',
  accent2: '#ff6ac1',
  lab: 'linkbudget',
  labLabel: 'Kablosuz Link Bütçesi',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Yükler ve Alanlar',
      narration: `Bir yük, çevresindeki boşluğa görünmez bir etki alanı yaratır: elektrik alanı. İki yük arasındaki kuvvet, Coulomb yasasına göre yüklerin çarpımıyla doğru, aralarındaki mesafenin karesiyle ters orantılıdır. Ama alan fikri bundan çok daha güçlüdür: Yük, kuvveti doğrudan karşısındakine değil, içinde bulunduğu uzaya yazar; diğer yük de bu alanla etkileşir. Yükler hareket ettiğinde, yani bir akım aktığında, manyetik alan da belirir. Mıknatısların ve elektromıknatısların arkasındaki şey budur. Elektrik ve manyetik alanlar ayrı ayrı gibi görünse de aslında aynı madalyonun iki yüzüdür; hareket eden bir yük, yanında her ikisini birden taşır.`,
    },
    {
      id: 'ch02-s2',
      title: "Maxwell'in Dört Denklemi",
      narration: `On dokuzuncu yüzyılın ortasında James Clerk Maxwell, elektrik ve manyetizma yasalarını dört zarif denklemde topladı. Birincisi, elektrik alanın yüklerden doğup yüklerde bittiğini söyler. İkincisi, doğada manyetik yük, yani tek kutuplu mıknatıs bulunmadığını; manyetik alan çizgilerinin kapalı halkalar olduğunu söyler. Üçüncüsü, değişen manyetik alanın etrafında elektrik alan doğurduğunu anlatır; jeneratörlerin ve transformatörlerin temelidir. Dördüncüsü ise akımın ve değişen elektrik alanın manyetik alan oluşturduğunu söyler. Maxwell'in eklediği o son terim, yani yer değiştirme akımı, elektrik ve manyetik alanların birbirini boşlukta bile besleyerek ilerleyebileceğini gösterdi.`,
    },
    {
      id: 'ch02-s3',
      title: 'Işık Hızında Bir Dalga',
      narration: `Bu karşılıklı besleme bir dalga doğurur: elektrik alan, manyetik alan ve yayılma yönü birbirine diktir. Denklemlerin içinden çıkan hız şaşırtıcıdır: ışık hızı, yani saniyede yaklaşık üç yüz bin kilometre. Maxwell, ışığın da bir elektromanyetik dalga olduğunu böylece anladı; Hertz ise bunu laboratuvarda kıvılcımlarla kanıtladı. Bir dalganın taşıdığı güç, Poynting vektörüyle, elektrik ve manyetik alanın çapraz çarpımıyla verilir. Alanın yönü ve zamanla nasıl döndüğü ise polarizasyondur: doğrusal, dairesel ya da eliptik. Radyo dalgaları, mikrodalga, kızılötesi, görünür ışık, morötesi ve X ışınları; hepsi aynı fiziğin, farklı frekanslardaki farklı yüzleridir.`,
    },
    {
      id: 'ch02-s4',
      title: 'Anten, Friis ve Yol Kaybı',
      narration: `Hızlanan bir yük, etrafındaki alanı sallar ve bu sarsıntı uzaya kopup giden bir dalgaya dönüşür. Anten tam olarak bunu yapar. Yarım dalga boyunda bir dipol, üzerindeki akım duran bir dalga oluşturur ve en güçlü ışımayı dipol eksenine dik yönlerde, halka biçimli bir desenle yapar. Alıcıda ise tersi olur: gelen dalga antende küçük bir akım indükler. Friis denklemi, verici gücünü, anten kazançlarını, dalga boyunu ve mesafeyi birleştirerek alınan gücü hesaplar. Mesafe iki katına çıkarsa alınan güç dörtte bire, yani altı desibel düşer. Frekans iki katına çıktığında ise aynı mesafede kayıp yine altı desibel artar; çünkü daha küçük dalga boyu, aynı kazanç için daha küçük bir yakalama alanı demektir.`,
    },
    {
      id: 'ch02-s5',
      title: 'Kablonun Gizli Hayatı',
      narration: `Peki dalgayı havaya göndermek yerine iki iletkenin arasına hapsedersek ne olur? Koaksiyel kabloda iç iletken, dielektrik ve dış iletken boyunca bir kılavuzlu dalga ilerler. Her kablo parçası küçük bir seri endüktans ve paralel kapasite gibi davranır; bunların oranı karakteristik empedansı belirler: elli, yetmiş beş ya da yüz ohm. Verici, yükü bu empedansla eşleşmezse enerjinin bir kısmı geri yansır. Yansıma katsayısı yükün empedansına bağlıdır; hat üzerinde ileri ve geri giden dalgalar üst üste binerek duran dalga oluşturur. Smith diyagramı, reaktif elemanlarla bu yansımayı sıfıra, yani merkeze taşımanın yol haritasıdır. Empedans uyumu, telsizden fibere kadar her yüksek hızlı sistemin görünmeyen temelidir.`,
    },
  ],
  quiz: [
    {
      q: 'Boşlukta ilerleyen bir düzlem elektromanyetik dalga için hangisi doğrudur?',
      options: [
        'Elektrik alan, manyetik alan ve yayılma yönü birbirine paraleldir.',
        'E ve B birbirine ve yayılma yönüne diktir; E × B yönü enerji akışını (Poynting vektörü) verir.',
        'Dalga yalnızca elektrik alandan oluşur, manyetik alan iletken gerektirir.',
        'E ve B aynı fazda değil, aralarında 180° faz farkı vardır.',
      ],
      answer: 1,
      explain: 'Elektromanyetik dalgada E ⊥ B ⊥ k’dır. Poynting vektörü S = (E × B)/μ₀ enerji akışının yönünü ve yoğunluğunu verir.',
    },
    {
      q: '2,4 GHz’de 100 m uzaklıktaki bir alıcıya giden serbest uzay yol kaybı kabaca kaç dB’dir? (FSPL = 32,44 + 20log₁₀ d_km + 20log₁₀ f_MHz)',
      options: ['Yaklaşık 40 dB', 'Yaklaşık 80 dB', 'Yaklaşık 120 dB', 'Yaklaşık 160 dB'],
      answer: 1,
      explain: 'd = 0,1 km → 20log₁₀(0,1) = −20; f = 2400 MHz → 20log₁₀(2400) ≈ 67,6. FSPL ≈ 32,44 − 20 + 67,6 ≈ 80 dB. Mesafe 10 katına çıkarsa +20 dB eklenir.',
    },
  ],
};
