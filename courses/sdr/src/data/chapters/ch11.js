export default {
  id: 11,
  number: '11',
  label: 'İZLEME & TEST',
  title: 'Spektrum İzleme, Yön Bulma, Test',
  subtitle: 'Eşikten TDOA’ya, anten deseninden loopback ölçümüne: radyoyu bir ölçüm aletine dönüştürmek.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: 'spectrum',
  labLabel: 'Spektrum İzleyici & Waterfall',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Enerji Tespiti ve Eşik',
      narration: `Bir spektrum izleyicinin en temel sorusu şudur: bu frekansta bir sinyal var mı? Enerji dedektörü belirli bir süre boyunca örneklerin karelerini toplar ve çıkan değeri bir eşikle karşılaştırır. Gürültü rastgele olduğu için test istatistiği de rastgeledir; eşik, gürültü tabanının üzerine istatistiksel bir pay eklenerek seçilir. Eşik alçalırsa daha zayıf sinyaller yakalanır ama yanlış alarm olasılığı artar; eşik yükselirse sahte alarmlar azalır ama kaçırma olasılığı büyür. Hücre ortalamalı CFAR gibi yöntemler, komşu kutuların gürültüsünü kestirip eşiği ortama göre uyarlar. Gerçek bir sinyal, bilinen bir modülasyon şablonu ya da döngüsel özellik de taşıyorsa enerji tespitinin ötesine geçen yöntemler gerekir. Yine de enerji dedektörü hızlı ve donanımdan bağımsız olduğu için ilk tercihtir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Spektrum İzleme ve Tarama',
      narration: `Geniş bir bandı izlemek için analizör tüm bandı aynı anda göremez; her an yalnızca örnekleme hızı kadar bir pencereye bakar. Tarama, bu pencereyi bant boyunca adım adım kaydırarak parçaları birleştirir. Her adımda bir miktar bekleme, yani dwell süresi vardır; kısa bekleme hızlı ama düşük duyarlılıklı, uzun bekleme yavaş ama zayıf sinyallere duyarlı sonuç verir. Çözünürlük bandı küçüldükçe tarama süresi uzar; bu yüzden RBW ile tarama hızı arasında bir bütçe vardır. Waterfall geçmişi ve doluluk istatistikleri, hangi kanalların ne sıklıkla kullanıldığını gösterir. Konuşma, paket ve radar darbeleri gibi kısa süreli olaylar için tetiklemeli kayıt son derece değerlidir. İzleme yalnızca ölçmektir; bulunan yayına müdahale etmek kesinlikle yasaktır.`,
    },
    {
      id: 'ch11-s3',
      title: 'Yön Bulma: RSSI ve Anten Deseni',
      narration: `Bir sinyalin hangi yönden geldiğini bulmak için yönlü bir anteni döndürüp alınan gücü açıya göre kaydedebiliriz. Anten kazancı kendi ışıma desenine göre değişir; ana hüzme sinyal kaynağına baktığında güç en yüksektir, sıfır noktaları ise kaynağı susturur. Bu ölçüme genellikle alınan sinyal gücü göstergesi, yani RSSI denir. Basit bir el yön bulucu, kuvvetli sinyal ile zayıf sinyal arasındaki farkı kullanarak yönü kestirir; iki farklı konumdan alınan yön çizgileri bir noktada kesişir. Ancak yansımalar sinyalin birden çok yoldan gelmesine ve yönün şaşmasına neden olabilir. Daha gelişmiş sistemler anten dizileriyle faz farklarını ölçer. Yön bulma, kaçak verici arayan haberleşme kurumları, arama kurtarma ve radyo amatörleri için vazgeçilmez bir araçtır; yasal olarak yalnızca yetkili çalışmalarda kullanılır.`,
    },
    {
      id: 'ch11-s4',
      title: 'TDOA ve İnterferometri',
      narration: `Bir sinyalin iki ayrı alıcıya varış zamanı arasındaki fark, iki alıcının konumunu ve dalganın hızını kullanarak mesafe farkına çevrilebilir. Işık hızında bir nanosaniye yaklaşık otuz santimetreye karşılık gelir; bu yüzden TDOA sistemleri ortak referanslı çok hassas saatler kullanır. İki alıcı için olası konumlar bir hiperbol oluşturur; üç ya da daha fazla alıcıdan gelen hiperbollerin kesişimi vericinin yerini verir. İnterferometri ise çok daha yakın aralıklı antenlerin aldığı örnekler arasındaki faz farkını kullanır. Antenler arasındaki mesafe dalga boyunun yarısından küçükse faz farkı tek anlamlıdır; daha büyük aralıklarda iki pi belirsizliği doğar ve birden çok antenle çözülür. Bu yöntemler pasif oldukları için hedefi rahatsız etmez.`,
    },
    {
      id: 'ch11-s5',
      title: 'Loopback ve Verici Testi',
      narration: `Bir SDR sisteminin doğruluğunu test etmenin en temiz yolu, verici ile alıcıyı havadan değil, bir koaksiyel kablo ve yeterli bir zayıflatıcı üzerinden birbirine bağlamaktır. Böylece dış yayınların karışmadığı, yinelenebilir bir ölçüm ortamı doğar. Gönderilen karma sinyalin alıcıda nasıl göründüğüne bakarak IQ dengesizliğini, görüntü bastırma oranını, frekans hassasiyetini, sembol hata oranını ve spektral maske uyumunu ölçebiliriz. Zayıflatıcı yok edilirse yüksek çıkış gücü alıcının düşük gürültülü yükseltecisini kalıcı olarak bozabilir. Antene bağlayarak yayın yapmak ise yalnızca gerekli lisansa ve doğru frekansa sahipseniz söz konusudur. Loopback testi, her SDR geliştiricisinin masasında bulunması gereken ilk araçtır. Ölçüm sonuçlarını kaydetmek, bir sonraki yazılım sürümüyle karşılaştırma yapmayı da kolaylaştırır.`,
    },
  ],
  quiz: [
    {
      q: 'TDOA’da iki alıcı arasındaki varış zamanı farkı 1 µs ise yol farkı yaklaşık kaç metredir?',
      options: ['3 m', '30 m', '300 m', '3 km'],
      answer: 2,
      explain: 'Δd = c·Δt = 3×10⁸ m/s × 1×10⁻⁶ s = 300 m. Bir nanosaniye ise ≈30 cm’ye karşılık gelir.',
    },
    {
      q: 'Enerji dedektöründe eşiği düşürmek neyi değiştirir?',
      options: [
        'Yanlış alarm olasılığı azalır, kaçırma olasılığı artar',
        'Yanlış alarm olasılığı artar, daha zayıf sinyaller yakalanabilir (kaçırma olasılığı azalır)',
        'Gürültü tabanı yükselir',
        'Örnekleme hızı zorunlu olarak iki katına çıkar',
      ],
      answer: 1,
      explain: 'Eşik gürültü tabanına yaklaştıkça hem gerçek zayıf sinyalleri yakalama şansı hem de gürültünün eşiği aşma olasılığı (yanlış alarm) artar. Bu, ROC ödünleşmesidir.',
    },
  ],
};
