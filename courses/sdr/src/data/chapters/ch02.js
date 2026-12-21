export default {
  id: 2,
  number: '02',
  label: 'IQ DÜZLEMİ',
  title: 'IQ Örnekleme ve Karma Sinyaller',
  subtitle: 'Pozitif ve negatif frekansı ayırt etmenin anahtarı: iki dik kanal ve dönen bir fazör.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: 'iq',
  labLabel: 'IQ Karıştırıcı & Negatif Frekans',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Neden İki Kanal? I ve Q',
      narration: `Bir sinüsün üç bilinmeyeni vardır: genlik, frekans ve faz. Gerçek bir sensör yalnızca anlık gerilimi ölçtüğü için pozitif ve negatif frekansı ayırt edemez. Bunu çözmek için sinyali iki dik bileşene ayırırız: kosinüsle çarpılan gerçek kısım I, eksi sinüsle çarpılan sanal kısım Q. Artık elimizde karma bir sayı, yani bir fazör vardır. Uzunluğu genliği, açısı fazı, zamana göre dönüş hızı ise frekansı verir. Tek bir karma örnek, bir sinüsün hem genliğini hem fazını taşır. Bu iki kanal, yazılım tanımlı radyonun en temel yapı taşıdır ve bütün demodülasyonlar bir biçimde bu düzlemde olur. Bu yüzden bir SDR kartının en temel çıkışı I ve Q’dan oluşan ikili bir akıştır.`,
    },
    {
      id: 'ch02-s2',
      title: 'Karma Üstel: Dönen Fazör',
      narration: `Euler özdeşliği ile dönen bir fazörü karma üstel olarak yazarız: e üzeri j omega t eşittir kosinüs omega t artı j sinüs omega t. Bu ifade birim çember üzerinde saat yönünün tersine sabit hızla döner. Karmaşık eşleniği ise eksi omega ile saat yönünde döner; yani negatif frekansı temsil eder. Gerçek bir kosinüs aslında iki zıt yönde dönen fazörün toplamıdır, bu yüzden spektrumunda iki simetrik çizgi görünür. Karma sinyalde ise bu simetri kırılır: artık tek bir yön vardır. Bu ayrımı kavradığınızda, negatif frekansların neden yapay bir kurgu değil de tasarımın kalbi olduğunu göreceksiniz. Karma üstel, frekansı tek bir sayıyla ifade etmeyi mümkün kılan en yalın matematiksel nesnedir.`,
    },
    {
      id: 'ch02-s3',
      title: 'Negatif Frekans ve Spektrum Simetrisi',
      narration: `Gerçek bir sinyal örneklediğimizde spektrumu sıfırın etrafında simetrik iki yarım kopyadan oluşur; negatif frekanslar aslında pozitiflerin aynasıdır. Karma bir sinyali örneklediğimizde ise örnekleme bandı eksi f_s bölü iki ile artı f_s bölü iki arasında tek bir penceredir. Bu pencerede frekansı eksi bir megahertz olan bir sinyal, artı tarafa göre ters yönde dönen gerçek bir sinyaldir; fiziksel olarak da anlamlıdır. Karma karıştırma, spektrumu sağa ya da sola, aynasını üretmeden kaydırır. Spektrumu bu eksende doğru okumak, bir sinyalin hangi tarafa düştüğünü ve karmaşık örneklemenin neden bant genişliğini iki katına çıkardığını anlamanın anahtarıdır. Bu sayede karma örnekleme, aynı donanımla iki kat daha geniş bir spektrumu tek seferde görmenizi sağlar.`,
    },
    {
      id: 'ch02-s4',
      title: 'DC Offset, IQ Dengesizliği ve Hayalet',
      narration: `Gerçek IQ zincirlerinde iki kanal hiçbir zaman kusursuz eşleşmez. Yerel osilatör sızıntısı, karma sinyalin sıfır frekansına bir DC lekesi bırakır. I ve Q yollarının kazancı ya da fazı birbirini tutmazsa, istenen tonun aynası olan bir görüntü hayaleti eksi frekansta belirir. Görüntü bastırma oranı, istenen bileşenin görüntüye oranıdır ve desibel cinsinden ölçülür. RTL-SDR gibi düşük maliyetli alıcılarda merkezdeki DC çentiği meşhurdur; kanalı birkaç yüz kilohertz kaydırıp yazılımda geri taşımak bu lekeyi görüş alanının dışına çıkarır. Basit bir IQ dengesizliği düzeltmesi de hayaleti elli desibelin üzerinde bastırabilir. Kalibrasyon rutinleri bu kusurları veriden sildiğinde spektrum olması gerektiği gibi temiz görünür.`,
    },
    {
      id: 'ch02-s5',
      title: 'IQ Düzleminde Modülasyonun Doğuşu',
      narration: `Karma düzlem bir bakıma umumi bir sahne gibidir. Bir sinyalin o andaki genliği başlangıç noktasına olan uzaklık, fazı ise yatay eksenle yaptığı açıdır. Genliği birkaç basamak arasında değiştirirsek genlik kaydırmalı anahtarlama, fazı ayrık noktalara yerleştirirsek faz kaydırmalı anahtarlama elde ederiz. Frekansı değiştirmek ise noktanın çember üzerindeki dönüş hızını değiştirmektir. Analog demodülasyon da aynı düzlemde bir izleme probleminin başka adıdır: AM'de yarıçapı, FM'de açıyı, SSB'de ise vektörün kendisini izleriz. Böylece birbirinden bağımsız görünen bütün modülasyonlar tek bir geometriye indirgenir. Takımyıldız bir modülasyonun kimlik kartı gibidir; noktaların dağılımına bakarak hangi kipte çalıştığını çoğu zaman anlayabilirsiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Karma (complex) bir sinyalin gerçek bir sinyale göre en önemli avantajı nedir?',
      options: [
        'Daha az bellek kullanması',
        'Pozitif ve negatif frekansları ayırt edebilmesi ve örnekleme başına tek taraflı tam bant genişliği sağlaması',
        'Gürültüyü fiziksel olarak yok etmesi',
        'ADC bit sayısını artırması',
      ],
      answer: 1,
      explain: 'Gerçek sinyalin spektrumu simetriktir ve negatif frekanslar pozitiflerin aynasıdır. Karma I/Q temsili iki dik bileşen taşıdığı için f_s örnekleme hızıyla [−f_s/2, +f_s/2] boyunca tek taraflı bir bant verir.',
    },
    {
      q: 'Bir alıcıda I ve Q yolları arasında kazanç/faz dengesizliği varsa spektrumda ne görülür?',
      options: [
        'Yalnızca gürültü tabanı yükselir',
        'İstenen sinyalin aynası olan bir görüntü (image) bileşeni ve merkezde DC ofseti',
        'Örnekleme hızı iki katına çıkar',
        'Sinyalin frekansı sıfıra iner',
      ],
      answer: 1,
      explain: 'Kazanç veya faz uyuşmazlığı, karma karıştırmada istenen frekansın eksi taraftaki aynasını bastırmayı başaramaz; LO sızıntısı da sıfır frekansta DC lekesi oluşturur.',
    },
  ],
};
