export default {
  id: 10,
  number: '10',
  label: 'SAR GÖRÜNTÜLEME',
  title: 'Radar Görüntüleri ve SAR',
  subtitle: 'Bulutun ve gecenin ötesini görmek: sentetik açıklıklı radar geometrisi, odaklama, benek ve InSAR.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'sar',
  labLabel: 'SAR Odaklama & Speckle',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'RAR’dan SAR’a',
      narration: `Optik kameralar güneş ışığına muhtaçtır; gece, bulut ve yağmur görüntüyü bozar. Radar ise kendi sinyalini gönderip yansımasını dinlediği için hava koşullarından ve gündüz-gece döngüsünden bağımsızdır. Klasik gerçek açıklıklı radarın çözünürlüğü antenin fiziksel boyutuyla sınırlıdır: daha ince ayrıntı için çok büyük bir anten gerekir, bu da uyduda neredeyse imkânsızdır. Sentetik açıklıklı radar bu sınırı zekice aşar. Anten uydu hareket ederken aynı hedeften gelen yankıları uzun bir yol boyunca toplar ve sinyal işleme ile yapay olarak çok uzun bir anten oluşturur. Bin dokuz yüz yetmiş sekizde fırlatılan Seasat, sivil kullanım için bu fikrin ilk büyük kanıtı oldu ve okyanus yüzeyini yirmi beş metre çözünürlükle görüntüledi.`,
    },
    {
      id: 'ch10-s2',
      title: 'SAR Geometrisi: Menzil ve Azimut',
      narration: `SAR görüntüsünde iki eksen vardır: uydunun uçuş yönü boyunca uzanan azimut ve bakış doğrultusu boyunca uzanan menzil. Radar yandan bakar; çünkü dikine bakışta sağ ile sol ayırt edilemez ve menzil çözünürlüğü kaybolur. Bir darbenin menzil çözünürlüğü, yayılma hızı çarpı darbe süresinin ikiye bölünmesiyle verilir. Eğik menzil yer menziline bölündüğünde ise yer üzerindeki çözünürlük bakış açısının sinüsüyle kötüleşir. Çözünürlüğü artırmak için çok kısa darbeler gerekir; ama kısa darbe az enerji taşır. Çözüm, zamanla frekansı değişen uzun bir darbe olan doğrusal frekans modülasyonlu sinyal, yani chirp kullanmak ve alıcıda onu sıkıştırmaktır. Bu sayede hem uzun darbe enerjisi hem de kısa darbe çözünürlüğü elde edilir.`,
    },
    {
      id: 'ch10-s3',
      title: 'Ham Veriden Eşleşen Filtreye',
      narration: `SAR ham verisi doğrudan bir görüntüye benzemez; her satır ve sütunda karmaşık fazlı salınımlar içeren bir veri matrisidir. Menzil yönünde gönderilen chirp yankıları, azimut yönünde ise uydunun hedefe yaklaşıp uzaklaşmasından doğan Doppler faz tarihçesi vardır. Ham veriyi odaklamak için menzil yönünde eşleşen filtre uygulanır: alınan sinyal bilinen chirp şablonuyla korelasyona sokulur ve darbe sıkıştırılır. Azimut yönünde de hedefin faz tarihçesi bir referans fonksiyonla eşleştirilir; bu işleme azimut sıkıştırma denir. İki boyutlu bu işlem, ham veride geniş bir alana yayılmış enerjiyi nokta hedefler üzerinde toplar. Uydu hareketi nedeniyle hedeflerin menzil hücreleri zamanla kayar; buna menzil hücresi göçü denir ve odaklama öncesi düzeltilmesi gerekir.`,
    },
    {
      id: 'ch10-s4',
      title: 'Odaklama ve Çözünürlük',
      narration: `Doğru odaklanmış bir nokta hedef, görüntüde kusursuz bir nokta değil, dikdörtgen spektrumun ters Fourier dönüşümü olan bir sinc desenidir. Bu desenin ana lobu çözünürlüğü, ilk yan lobu ise tepe yan lob oranını belirler; ideal sinc için bu oran eksi on üç virgül iki desibeldir. Menzil çözünürlüğü bant genişliğiyle ters orantılıdır. Azimut çözünürlüğü ise şaşırtıcı biçimde anten boyutunun yarısıdır ve menzilden bağımsızdır; yani daha küçük anten daha ince azimut çözünürlüğü verir. Gerçek sistemlerde sinyal işleme kazancı, kalibrasyon hataları ve hareket ölçümündeki belirsizlikler bu ideal sınırı etkiler. Yine de SAR, tek bir küçük antenle metrenin altında çözünürlüğe ulaşabilen nadir görüntüleme tekniklerinden biridir.`,
    },
    {
      id: 'ch10-s5',
      title: 'Speckle, Çoklu Bakış ve InSAR',
      narration: `SAR görüntülerinin grenli dokusunun adı benek gürültüsüdür. Bir çözünürlük hücresinin içinde çok sayıda küçük saçıcı bulunur; bunların yansımaları rastgele fazlarla toplandığından parlaklık her hücrede rastgele değişir. Benek çarpımsaldır, yani ortalama parlaklıkla birlikte büyür; bu yüzden onu azaltmak için ortalama, Lee, Gamma veya NL-means gibi kenar koruyan filtreler kullanılır. Birden çok bakış açısının ortalaması yani çoklu bakış da varyansı yaklaşık bakış sayısı kadar azaltır. Faz bilgisi ise başka bir hazine saklar: iki farklı zamanda alınan görüntülerin faz farkı, yüzeyin radar doğrultusundaki milimetrik yer değiştirmesini ölçmeye yarar. Bu yönteme girişimsel SAR denir ve deprem, heyelan ve çökme izlemede kullanılır.`,
    },
  ],
  quiz: [
    {
      q: 'Odaklanmış bir SAR nokta hedefinin ideal yanıtı sinc biçimindedir. İdeal sinc deseninin tepe yan lob oranı yaklaşık kaçtır?',
      options: ['−3 dB', '−6 dB', '−13,2 dB', '−40 dB'],
      answer: 2,
      explain: 'Dikdörtgen spektrumun ters Fourier dönüşümü sinc’tir; ilk yan lobun tepeye oranı 20·log₁₀(0,2172) ≈ −13,26 dB’dir. PSLR bu yüzden SAR kalite ölçütüdür.',
    },
    {
      q: 'Odaklanmış SAR’da azimut çözünürlüğü anten uzunluğu D için yaklaşık D/2’dir. Anten boyutu küçültülürse azimut çözünürlüğü nasıl değişir?',
      options: [
        'Kötüleşir, çünkü anten daha az ışık toplar',
        'Değişmez, çünkü yalnızca bant genişliğine bağlıdır',
        'İyileşir (sayısal olarak küçülür), çünkü sentetik açıklık D²/λ kadar büyür',
        'Yalnızca menzile bağlı olarak artar',
      ],
      answer: 2,
      explain: 'Sentetik açıklık L ≈ λR/D olduğundan açısal çözünürlük λ/L = D/R olur; R menzildeki çözünürlük D/2’ye indirgenir. Bu yüzden küçük anten paradoksal biçimde daha ince azimut çözünürlüğü verir.',
    },
  ],
};
