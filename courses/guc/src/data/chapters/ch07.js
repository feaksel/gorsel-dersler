export default {
  id: 7,
  number: '07',
  label: 'ÇOK SEVİYELİ',
  title: 'Harmonikler ve Çok Seviyeli İnverterler',
  subtitle: 'Kare dalgadan sinüzoidin basamaklarına: harmonikleri bastırmak ve CHB sentezi.',
  accent: '#ffd166',
  accent2: '#c084fc',
  lab: 'chb',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'Tam Köprü ve SPWM',
      narration: 'Tek fazlı bir tam köprü inverter, dört anahtarı iki kolda düzenler ve yüke artı bara, eksi bara ya da sıfır gerilim uygulayabilir. Bipolar anahtarlamada çıkış iki seviyeli bir kare dalgadır; kare dalganın harmoniklerinin genliği harmonik mertebesiyle ters orantılıdır ve toplam harmonik bozulması yüzde kırk sekiz virgül üçtür. Unipolar darbe genişliği modülasyonu ise kolları faz kaydırarak çıkışta üç seviye oluşturur ve harmonikleri taşıyıcı frekansı çevresine taşır. Modülasyon indeksi arttıkça temel bileşen doğrusal olarak büyür; birden sonra aşırı modülasyona geçilir ve harmonikler hızla yükselir. Sinüzoidal PWM, filtre boyutunu küçültür; ama anahtarlama kaybı ve ölü zaman bozulması gibi bedelleri vardır. Filtre boyutu ve anahtarlama kaybı arasındaki denge, modülasyon seçimini belirler.',
    },
    {
      id: 'ch07-s2',
      title: 'Üç Fazlı İnverter ve Harmonikler',
      narration: 'Üç fazlı bir köprü inverter, yüksek güçlü motor ve şebeke uygulamalarının belkemiğidir. Altı anahtar üç kolda düzenlenir; her kolda üst ve alt anahtar birbirinin tersine sürülür. Yüz seksen derece iletimde her anahtar bir periyodun yarısı boyunca iletir ve faz gerilimleri basamaklı bir dalga oluşturur; hat geriliminin toplam harmonik bozulması yaklaşık yüzde otuz birdir. Üç telli bir yükte üçün katı harmonikler toplamda sıfıra gider; çünkü üç fazda aynı fazda olan bu bileşenler yıldız noktasında birbirini dengeler. Uzay vektörü PWM, referansı altı aktif vektör ve sıfır vektörlerin birleşiminden kurar; DC barayı sinüzoidal PWM’den daha iyi kullanır. Ölü zaman ise düşük hızlarda gerilim bozulmasına yol açar. Ölü zaman telafisi, düşük hızda tork dalgalanmasını azaltmak için önemlidir.',
    },
    {
      id: 'ch07-s3',
      title: 'NPC: Üç Seviyeli Nötr Kenetlemeli İnverter',
      narration: 'Çok seviyeli inverterlerin ilk yaygın örneği olan nötr kenetlemeli NPC topolojide her faz kolu dört anahtar ve iki kenetleme diyodundan oluşur. Kenetleme diyotları, çıkışı nötr noktasına bağlayarak anahtarların yalnızca DC baranın yarısı kadar gerilim görmesini sağlar; böylece daha yüksek gerilimli sistemlerde düşük gerilimli anahtarlar kullanılabilir. Çıkış gerilimi artı yarım bara, sıfır ve eksi yarım bara olmak üzere üç seviyelidir; dalga forma merdiven basamakları eklenir ve harmonikler azalır. Bedeli: on iki anahtar, ek diyotlar ve nötr noktası gerilimini dengelemek için aktif kontrol gereksinimidir. Orta gerilimli motor sürücüleri, rüzgâr türbinleri ve şebekeye bağlı büyük güneş santralleri bu topolojiyi yaygın kullanır. Nötr noktası dengesi, NPC’nin pratikteki en önemli kontrol problemidir.',
    },
    {
      id: 'ch07-s4',
      title: 'CHB: Hücreleri Basamağa Dizmek',
      narration: 'Kaskad H-köprü, kısaca CHB, çok seviyeli inverterin en modüler mimarisidir. Her fazda birbirine seri bağlı birden fazla H-köprü hücresi bulunur; her hücrenin kendi izole DC kaynağı vardır: güneş paneli, batarya ya da izole doğrultucu. Tek hücre üç seviye üretir: artı, sıfır, eksi. N hücre seri bağlandığında iki N artı bir seviye elde edilir. Örneğin iki hücreli bir faz beş seviyeli dalga üretir: iki, bir, sıfır, eksi bir, eksi iki. Hücrelerin taşıyıcıları faz kaydırılarak sürüldüğünde basamaklar sinüzoidi giderek daha iyi izler; düşük mertebeli harmonikler birbirini söndürür ve toplam harmonik bozulma, aynı anahtarlama frekansındaki iki seviyeli köprüye göre belirgin biçimde düşer. Hücre eklemek hem daha yüksek gerilim hem daha temiz dalga demektir. Hücre sayısı arttıkça çıkış sinüzoidi daha da pürüzsüzleşir.',
    },
    {
      id: 'ch07-s5',
      title: 'MMC ve Çok Seviyeli Aile',
      narration: 'Modüler çok seviyeli dönüştürücü, kısaca MMC, onlarca hatta yüzlerce yarım köprü alt modülünü faz kollarında seri biriktirir. Alt modüllerin kondansatörleri sırayla devreye alınıp çıkarılır; böylece çok yüksek gerilimlerde bile küçük adımlı, düşük harmonikli bir dalga elde edilir. Kol endüktörleri dolaşan akımı sınırlar; referans gerilimi izlenerek kondansatör gerilimleri dengede tutulur. MMC, HVDC bağlantılarında, büyük trafolarda ve yüksek gerilimli reaktif güç kompanzasyonunda tercih edilir. Karşılaştırma yaparsak: NPC daha az elemanla üç seviye verir, CHB izole DC kaynakla en modüler yapıdır, MMC ise en yüksek gerilim ve seviye sayısına ölçeklenir. Seçim; gerilim, güç, yedeklilik ve maliyet dengesidir. Her topolojinin seçimi, güvenilirlik ve maliyet hedefleriyle birlikte yapılır.',
    },
  ],
  quiz: [
    {
      q: 'Faz başına 3 H-köprü hücresi seri bağlanan bir CHB inverterde faz gerilimi kaç seviyeli olur?',
      options: [
        '5 seviye',
        '6 seviye',
        '7 seviye',
        '9 seviye',
      ],
      answer: 2,
      explain: 'Her H-köprü hücresi +V_dc, 0 ve −V_dc olmak üzere 3 seviye üretir. N hücre seri bağlandığında toplam seviye sayısı 2N + 1 olur: 2×3 + 1 = 7 seviye. Faz başına anahtar sayısı ise 4N = 12’dir.',
    },
    {
      q: 'Tek fazlı bipolar tam köprü kare dalganın toplam harmonik bozulması (THD) yaklaşık yüzde kaçtır?',
      options: [
        'Yaklaşık %5',
        'Yaklaşık %31',
        'Yaklaşık %48,3',
        'Yaklaşık %100',
      ],
      answer: 2,
      explain: 'Yarım dalga simetrili kare dalgada yalnızca tek harmonikler vardır ve genlikleri temel bileşenin 1/n katıdır. THD = √(Σ_{n=3,5,7…} 1/n²) = √(π²/8 − 1) ≈ 0,483, yani yaklaşık %48,3’tür. Çok seviyeli sentez ve filtreleme bu değeri düşürür.',
    },
  ],
};
