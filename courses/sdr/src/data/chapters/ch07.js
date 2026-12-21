export default {
  id: 7,
  number: '07',
  label: 'SENKRONİZASYON',
  title: 'Senkronizasyon',
  subtitle: 'Kazanç, frekans, zamanlama ve faz: alıcının vericiyle aynı nabızda buluşması.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: 'constellation',
  labLabel: 'Takımyıldız & Sembol Senkronu',
  scenes: [
    {
      id: 'ch07-s1',
      title: 'AGC ve Sinyal Seviyesi',
      narration: `Alıcıya gelen sinyalin gücü, antenin konumundan hava durumuna kadar pek çok etkene bağlı olarak onlarca desibel değişebilir. Çok zayıf sinyal sayısal gürültünün içinde kaybolur; çok güçlü sinyal ise ön ucu doyurur ve bozulma üretir. Otomatik kazanç kontrolü, çıkış seviyesini ölçüp kazancı geri beslemeyle ayarlayan bir döngüdür. Hızlı atak, ani güçlü bir sinyalde kazancı hemen düşürür; yavaş bırakma ise sinyal kaybolduktan sonra kazancı yavaşça yükseltir. Kazanç dağılımı da önemlidir: gürültü figürünü ilk kademe belirlediği için ön uç kazancı yeterli olmalı, ama ADC'yi doyurmamalıdır. RTL-SDR gibi kartlarda kazanç adımlarını elle seçmek, otomatik kipten çoğu zaman daha iyi sonuç verir. İyi bir AGC, sinyali ne bağırmadan ne fısıldamadan taşır.`,
    },
    {
      id: 'ch07-s2',
      title: 'Taşıyıcı Frekans Ofseti (CFO)',
      narration: `Verici ve alıcının osilatörleri hiçbir zaman tam aynı frekansta değildir. Kristal toleransı milyonda birkaç parça olduğunda bile, bir gigahertzde bu birkaç kilohertzlik bir kayma demektir. Buna taşıyıcı frekans ofseti denir ve takımyıldızın zamanla dönmesine yol açar. Kabaca düzeltme iki aşamada yapılır: önce spektrumda güçlü bir taşıyıcı ya da pilot aranarak kaba ofset bulunur ve çıkarılır; ardından faz ve frekansı birlikte izleyen bir döngü ince kalıntıyı sıfıra çeker. Ucuz kartlarda saat toleransı elli ppm'e kadar çıkabilir; bu yüzden yazılım kalibrasyonu ve iyi bir referans osilatör çok değerlidir. CFO düzeltilmeden PSK'ta karar sınırları sürekli döner ve hiçbir sembol güvenilir biçimde okunamaz.`,
    },
    {
      id: 'ch07-s3',
      title: 'Zamanlama ve Sembol Senkronu',
      narration: `Alıcı, sembolleri tam doğru anlarda örneklemek zorundadır; bir çanın ucunu kaçırırsanız göz diyagramı kapanır. Vericide darbeler yükseltilmiş kosinüs filtresiyle şekillendirilir; böylece komşu semboller arasındaki girişim sıfırlanır ve bant genişliği sınırlanır. Alıcıda eşleşen filtre sinyal gürültü oranını en iyiler. Göz diyagramı birçok sembolün üst üste çizilmiş halidir; gözün en açık olduğu yerde örneklemek gerekir. Fakat saat kayması bu en iyi anı sürekli kaydırır. Zamanlama hatası dedektörü, erken ve geç örneklerin farkından bir hata işareti üretir; bu işaretle sürülen bir döngü, kesirli gecikmeli bir interpolatörü yönlendirerek örnekleme anını sembol merkezine kilitler. Göz diyagramının açıklığı, hem gürültü seviyesinin hem de zamanlama hatasının doğrudan göstergesidir.`,
    },
    {
      id: 'ch07-s4',
      title: 'Costas Döngüsü ve Faz Kilidi',
      narration: `Taşıyıcı fazını ve frekansını veri sembollerinden bağımsız olarak kurtarmak için Costas döngüsü kullanılır. Gelen karma örnek bir NCO'nun karma üstel kopyasıyla çarpılarak tabana döndürülür; faz hatası bir dedektörle ölçülür, oransal integral bir döngü filtresinden geçirilip NCO'nun frekansı ve fazı düzeltilir. BPSK için hata işareti I çarpı Q'nun işaretli halidir; QPSK'ta I ve Q eksenlerinden benzer bir karar yönlü hata çıkarılır. Döngü kazancı ve bant genişliği, gürültüyü bastırmak ile hızlı kilitlenmek arasında bir dengedir; sönüm oranı genellikle kök iki bölü iki seçilir. Döngü kilitlendiğinde takımyıldız sabitlenir; kalan doksan ya da yüz seksen derecelik belirsizliği eşsiz sözcük çözer.`,
    },
  ],
  quiz: [
    {
      q: '10 ppm frekans toleransına sahip bir osilatör 1 GHz’de kaç Hz ofset üretir?',
      options: ['1 Hz', '100 Hz', '10 kHz', '1 MHz'],
      answer: 2,
      explain: '10 ppm = 10×10⁻⁶; 1×10⁹ Hz × 10⁻⁵ = 10 kHz. Bu, dar bantlı PSK’ta takımyıldızın saniyede binlerce tur dönmesine yol açar.',
    },
    {
      q: 'Costas döngüsü neyi kurtarır?',
      options: [
        'Yalnızca sembol zamanlamasını',
        'Taşıyıcı fazını ve frekansını (ve modülasyon kipine göre belirsizlik çözülünce veriyi)',
        'Yalnızca sinyal genliğini',
        'CRC hatalarını',
      ],
      answer: 1,
      explain: 'Costas döngüsü, modülasyona bağlı karar yönlü bir faz dedektörüyle taşıyıcı faz/frekans hatasını kestirip NCO’yu süren bir faz kilitli döngüdür; zamanlama ayrı bir döngüyle, 90°/180° belirsizlik ise çerçeve sözcüğüyle çözülür.',
    },
  ],
};
