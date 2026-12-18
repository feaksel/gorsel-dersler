export default {
  id: 6,
  number: '06',
  label: 'MODÜLASYONUN SANATI',
  title: 'Modülasyonun Sanatı',
  subtitle: 'Bitleri I/Q düzlemine, takımyıldızlara, binlerce ortogonal alt taşıyıcıya ve mekânın kendisine yazmak.',
  accent: '#ff7a6b',
  accent2: '#55d6e8',
  lab: 'qam',
  labLabel: 'QAM Takımyıldızı',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'I/Q ve Temel Modülasyonlar',
      narration: `Bir taşıyıcı dalgaya yazabileceğiniz üç şey vardır: genliği, frekansı ve fazı. Bu üçlü, I/Q düzleminde tek bir bakışla birleşir. Aynı frekansta iki dik taşıyıcı, kosinüs ve sinüs, bir koordinat sistemi kurar. Herhangi bir sinyal bu iki eksenin katsayılarıyla, yani I ve Q bileşenleriyle temsil edilir; genlik vektörün uzunluğu, faz ise açısıdır. Genliği değiştirmek ASK, frekansı kaydırmak FSK, fazı seçmek PSK'dır. BPSK'da iki zıt nokta vardır ve her sembol bir bit taşır; QPSK'da dört nokta, sembol başına iki bit demektir. Sembol süresi kısaldıkça saniyede daha çok sembol, dolayısıyla daha yüksek bit hızı elde ederiz.`,
    },
    {
      id: 'ch06-s2',
      title: 'QAM: Genlik ve Fazın Dansı',
      narration: `Peki neden her seferinde yalnızca bir parametreyi değiştirelim? Karesel genlik modülasyonu, yani QAM, genliği ve fazı birlikte kullanarak I/Q düzlemine bir ızgara yerleştirir. On altı noktalı 16-QAM sembol başına dört bit, 64-QAM altı bit, 256-QAM sekiz bit, 1024-QAM on bit, 4096-QAM ise on iki bit taşır. Ama bu yoğunluk bedavadır değildir: Noktalar birbirine yaklaştıkça aynı gürültü bulutu karar sınırlarını aşmaya başlar. Bu yüzden yüksek kademeli QAM, çok daha yüksek sinyal-gürültü oranı ister. Gray eşlemesiyle komşu noktalar arasında yalnızca bir bit farklılaştırılır; böylece sembol hatası çoğu zaman tek bit hatasına dönüşür. Ölçülen bozulma ise EVM, yani hata vektörü büyüklüğüyle ifade edilir.`,
    },
    {
      id: 'ch06-s3',
      title: 'Pulse Shaping, Göz Diyagramı ve BER',
      narration: `Sembolleri art arda dizdiğimizde her darbe, komşularının üzerine taşar. Eğer darbeleri öyle şekillendirirsek ki her örnekleme anında diğer bütün darbeler tam sıfır olsun, komşu sembol karışması olmadan alıcı karar verebilir. Buna Nyquist darbesi denir; yükseltilmiş kosinüs filtresi ve kök-yükseltilmiş kosinüs eşleşen filtre çifti bunu pratikte gerçekleştirir. Osiloskopta sembolleri üst üste bindirdiğimizde açılan göz diyagramı, gürültü ve bozulmanın ne kadar yer kaldığını gösterir. Kanalda yansımalar birden çok kopya üretiyorsa alıcı bir eşitleyiciyle bu bozulmayı tersine çevirir. Bit hata oranı eğrileri ise farklı modülasyonların belirli bir SNR'de ne kadar hata yaptığını gösterir.`,
    },
    {
      id: 'ch06-s4',
      title: 'OFDM: Binlerce Küçük Taşıyıcı',
      narration: `Geniş bantlı bir kablosuz kanal, frekansa göre farklı davranır: Bazı bölgelerde sinyal güçlü, bazı bölgelerde sönümlenmiş, bazı bölgelerde ise girişim altındadır. Tek bir geniş taşıyıcı kullanırsanız bütün bilgi bu zorlu araziden geçmek zorunda kalır. Dikgen frekans bölmeli çoklama, kısaca OFDM, bandı binlerce dar ve birbirine dik alt taşıyıcıya böler. Her alt taşıyıcı kendi küçük, düz kanalını görür ve taşıdığı bit sayısı kanal kalitesine göre ayarlanabilir. Verici, paralel sembolleri ters hızlı Fourier dönüşümüyle tek bir zaman işaretine çevirir; alıcı ileri FFT ile tekrar alt taşıyıcılara ayırır. Sembolün başına eklenen döngüsel önek, çok yollu gecikmelerin yarattığı kuyrukları emerek basit bir eşitleyiciye izin verir.`,
    },
    {
      id: 'ch06-s5',
      title: 'Spread Spectrum & CDMA',
      narration: `Peki ya sinyalimizi gürültünün altına gizleyerek veya bir saldırganın bozamayacağı biçimde yayarak göndermek istersek? Doğrudan dizili yayılı spektrumda her veri biti, çok daha hızlı bir çip dizisiyle çarpılır. Sinyal geniş bir banda yayılır, güç yoğunluğu düşer; alıcı aynı çip dizisiyle korelasyona soktuğunda enerjiyi yeniden dar bir tepe halinde toplar. Kazanılan bu işleme kazancı, girişime ve dinlemeye karşı direnç sağlar. Atlamalı spektrumda ise taşıyıcı, önceden belirlenmiş bir desenle farklı frekanslara atlar. Kod bölmeli çoklama, kısaca CDMA, dik kodlarla birden çok kullanıcının aynı bandı aynı anda paylaşmasına izin verir; üçüncü nesil UMTS bu ilkeye dayanır. Bugün GPS, Bluetooth, LoRa ve UWB gibi sistemlerde de yayılı spektrum fikirlerini görürüz.`,
    },
    {
      id: 'ch06-s6',
      title: 'MIMO ve Hüzmeleme: Mekânı Da Kullanmak',
      narration: `Şimdiye kadar kaynaklarımız zaman, frekans ve koddu. Bir kaynağımız daha var: mekân. Çok yollu zengin bir ortamda sinyal alıcıya farklı yollardan, farklı gecikmelerle ulaşır. Çoklu antenler, kısaca MIMO, bu dağınıklığı bir lanet olmaktan çıkarıp avantaja çevirir. Birden çok verici ve alıcı antenle aynı frekans ve zamanda paralel veri akışları gönderilebilir; kapasite, anten sayısıyla yaklaşık doğrusal büyür. Diğer bir kullanım ise çeşitlemedir: Aynı veri farklı yollardan gönderilerek sönümlenmeye karşı güvenilirlik artırılır. Hüzmelemede ise anten dizisindeki her elemanın sinyali bilinçli olarak faz kaydırılır; dalgalar hedef yönde yapıcı, diğer yönlerde yıkıcı girişim yapar. Devasa MIMO, onlarca hüzmele aynı anda birden çok kullanıcıya hizmet verir. Bedeli ise kanal kestirme, pilotlar ve donanım karmaşıklığıdır.`,
    },
  ],
  quiz: [
    {
      q: '256-QAM’de bir sembol kaç bit taşır ve 20 MBd sembol hızında ham bit hızı nedir?',
      options: ['6 bit; 120 Mbit/s', '8 bit; 160 Mbit/s', '10 bit; 200 Mbit/s', '8 bit; 80 Mbit/s'],
      answer: 1,
      explain: 'M = 2^b → 256 = 2^8, yani 8 bit/sembol. 20 MBd = 20×10⁶ sembol/s → 160 Mbit/s (hat kodlaması ve pilotlar hariç).',
    },
    {
      q: 'OFDM’de döngüsel önek (cyclic prefix) neden eklenir?',
      options: [
        'Alt taşıyıcıların gücünü eşitlemek için.',
        'Sembolün son kısmını başa kopyalayarak çok yollu gecikmenin semboller arası karışmasını önlemek ve dairesel konvolüsyonu korumak için.',
        'Taşıyıcı frekansını düşürmek için.',
        'FFT boyutunu küçültmek için.',
      ],
      answer: 1,
      explain: 'Döngüsel önek, kanalın gecikme yayılımı CP süresinden kısaysa ISI’yi (semboller arası karışma) engeller ve alt taşıyıcılar arası dikliği korur; bedeli verimlilik kaybıdır (CP yeni bilgi taşımaz).',
    },
  ],
};
