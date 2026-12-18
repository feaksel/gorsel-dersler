export default {
  id: 11,
  number: '11',
  label: 'ÖN UYUMLULUK',
  title: 'Ön Uyumluluk Laboratuvarı',
  subtitle: 'Masa başında spektrum analizörü, LISN, yakın alan probu, akım pensi ve teşhis yöntemi. Ön uyumluluk sertifikasyon değildir; erken ve tekrarlanabilir geri bildirimdir.',
  accent: '#38bdf8',
  accent2: '#ffb347',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Masa Başı Laboratuvar',
      narration: `Akredite bir laboratuvara gitmeden önce kendi masanızda anlamlı ölçümler yapabilirsiniz. Bunun için bir spektrum analizörü ya da EMI alıcısı, bir LISN, yakın alan probları, bir akım pensi ve mümkünse bir ön yükselteç yeterlidir. Spektrum analizöründe başlangıç ve bitiş frekansını, çözünürlük bant genişliğini, referans seviyeyi, giriş zayıflatmasını ve ön yükselteci doğru ayarlamak gerekir. Yanlış ayarlanmış bir ön yükselteç, alıcıyı sıkıştırarak sahte tepe noktaları üretir. LISN iletim bandını, yakın alan probu ise kart ya da kablo üzerindeki sıcak noktaları bulmak içindir. Amaç mutlak uygunluk belgesi değil, bir sorunu erken görmek ve düzeltmeyi doğrulamaktır.`,
    },
    {
      id: 'ch11-s2',
      title: 'Spektrum Okumak: Dar Bant mı, Geniş Bant mı?',
      narration: `Spektrumdaki tepelerin şekli kaynağı hakkında ipucu verir. Keskin, ince ve düzenli aralıklı çizgiler genellikle dar bantlıdır: bir saat osilatörünün temel frekansı ve harmonikleri gibi. Geniş, yuvarlak ve tepe taraması zor olan şişkinlikler ise geniş bantlı gürültüye işaret eder; anahtarlama çınlaması, fırça kıvılcımı veya ESD gibi. Tepe dedektörü en yüksek anlık değeri yakalar; kuazi-tepe dedektörü insan kulağı gibi davranarak darbe tekrarını ağırlıklandırır; ortalama dedektörü ise ortalama gücü verir. Ölçümlerde çözünürlük bant genişliğini daraltmak gürültü tabanını düşürür ama tarama süresini uzatır. Ortam gürültüsünü ölçmeden yorum yapmak en sık yapılan hatadır. Kuazi-tepe ile tepe arasındaki fark, gürültünün ne kadar sık tekrarlandığını gösterir; dar bantlı sürekli bir sinyalde bu fark küçükken, seyrek darbelerde büyüktür.`,
    },
    {
      id: 'ch11-s3',
      title: 'Teşhis: Kaynak, Yol, Kurban',
      narration: `Bir emisyon sorununu çözmek için önce hangi frekansta, sonra hangi yolla ve hangi kaynaktan geldiğini bulmak gerekir. İlk ipucu frekanstır: yüz megahertzdeki bir tepe, yirmi beş megahertzlik bir saatin dördüncü harmoniği olabilir. Kabloyu yarı yoldan ayırmak, kabloya bir ferrit kelepçe takmak ya da akım pensiyle ortak mod akımı ölçmek gürültünün kablodan mı yoksa karttan mı çıktığını gösterir. Yakın alan probuyla kart üzerinde dolaşıp en güçlü tepeyi bulmak gürültülü döngüyü ya da hızlı düğümü işaret eder. Ardından kaynağı yavaşlatmak, halkayı küçültmek veya filtre eklemek gelir. Her düzeltmeden sonra aynı ayarlarla tekrar ölçmek, kazancı desibel cinsinden kanıtlar.`,
    },
    {
      id: 'ch11-s4',
      title: 'Ölçüm Güvenilirliği ve 6 dB Kuralı',
      narration: `Ön uyumluluk ölçümünün değeri, tekrarlanabilirliğine bağlıdır. Kablo düzeni, toprak bağlantısı, cihazın yönü ve ortam gürültüsü sonucu kolayca birkaç desibel değiştirir. Bu yüzden her ölçümde kablajı aynı sabit düzenekte tutmak, sonucu ekran görüntüsüyle ve ayarlarla birlikte kaydetmek gerekir. Limit çizgisine yakın bir sonuç geçmiş sayılmaz; üretim toleransları ve ölçüm belirsizliği için genellikle altı desibel emniyet payı hedeflenir. Anten faktörü, kablo kaybı ve mesafe düzeltmeleri unutulmamalıdır. Ön uyumluluk bir sertifikasyon değildir; akredite laboratuvar ve geçerli standart sürümü olmadan resmi uygunluk iddia edilemez. Yine de erken yapılan iyi bir masa başı ölçüm, pahalı sürprizlerin çoğunu önler.`,
    },
  ],
  quiz: [
    {
      q: 'Spektrumda 100 MHz’de keskin bir tepe görülüyor. Aşağıdaki kaynaklardan hangisi en olası temel nedendir?',
      options: [
        '25 MHz’lik bir anahtarlama saatının 4. harmoniği',
        '50 Hz şebeke akımı',
        'Rastgele termal gürültü',
        '1 kHz’lik ses sinyali',
      ],
      answer: 0,
      explain: 'Dar bantlı, keskin tepeler genellikle periyodik bir sinyalin harmonikleridir. 25 MHz × 4 = 100 MHz bu desene uyar. 50 Hz ve 1 kHz çok düşük frekanslardır; termal gürültü ise geniş bantlı bir taban oluşturur.',
    },
    {
      q: 'Ön uyumluluk ölçümlerinde limitin hemen altında kalmak yerine neden 6 dB emniyet payı hedeflenir?',
      options: [
        'Cihazın sesini 6 dB artırmak için',
        'Üretim toleransı, kablaj farkları ve ölçüm belirsizliği nedeniyle sonucun birkaç desibel kayabilmesi yüzünden',
        'Standartlar 6 dB’yi zorunlu sertifikasyon eşiği yaptığı için',
        'Anten kazancını ikiye katlamak için',
      ],
      answer: 1,
      explain: 'Farklı numuneler, kablo yönlendirmesi, sıcaklık ve ölçüm belirsizliği ölçümü birkaç dB oynatabilir. 6 dB marj, üretim ve test koşullarındaki sapmalara karşı güvenli bir tampon bırakır.',
    },
  ],
};
