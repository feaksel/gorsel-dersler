export default {
  id: 12,
  number: '12',
  label: 'SENTEZ & KART',
  title: 'Sentez, STA ve Kart Üzerinde',
  subtitle: 'RTL’den bit akışına: sentez, yerleştirme-yönlendirme, zamanlama raporu, ILA ve Basys3.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'uart',
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Sentez ve Yerleştirme-Yönlendirme',
      narration: `Yazdığınız Verilog, çipe yüklenen bit akışına birkaç aşamada dönüşür. Önce elaborasyon modülleri açar, parametreleri çözer ve genel bir mantık ağı üretir. Sentez bu ağı hedef aileye özgü LUT, flip-flop, blok RAM ve DSP bloklarına eşler. Ardından yerleştirme, her hücreyi çipteki fiziksel bir konuma atar; yönlendirme ise aralarındaki telleri yönlendirme kanallarından geçirir. Son olarak yapılandırma bitleri bit akışı dosyasına yazılır. Saat kısıtı, pin konumları ve zamanlama öncelikli yerleştirme bu aşamaların sonucunu doğrudan etkiler. Raporlardaki kaynak kullanımı ve zamanlama özeti, tasarımın hedefe uygun olup olmadığını söyler. Her aşama bir rapor üretir; kaynak kullanımı ve zamanlama özeti bir sonraki denemenin başlangıç noktasıdır.`,
    },
    {
      id: 'ch12-s2',
      title: 'Statik Zamanlama Analizi (STA)',
      narration: `Statik zamanlama analizi, bütün yazmaçtan yazmaca yolları tek tek benzetim yapmadan tarar. Her yol için başlama anına gecikmeler eklenir ve gerekli varış zamanıyla karşılaştırılır. Kurulum denetiminde fark, gereken süreden varış süresi çıkarılarak bulunur; negatif değer ihlal demektir. Örneğin on nanosaniyelik periyotta varış on virgül üç yüz on iki nanosaniye ise en kötü negatif zaman payı eksi sıfır virgül üç yüz on iki nanosaniyedir. Tutma denetimi ise aynı kenarda verinin çok erken gelmesini engeller. Rapor, kritik yolu ve ara gecikmeleri gösterir; çözüm için mantığı sadeleştirmek, aşama eklemek ya da yerleştirmeyi sıkılaştırmak gerekir. Zamanlama kısıtı olmadan sentez aracı hızı değil yalnızca alanı en aza indirmeye çalışır; bu yüzden kısıt dosyası zorunludur.`,
    },
    {
      id: 'ch12-s3',
      title: 'ILA: Çipin İçine Osilaskop',
      narration: `Simülasyonda mükemmel çalışan bir tasarım, gerçek kartta beklenmedik davranabilir. Böyle anlarda çipin içine bir osilaskop koymak gerekir. Tümleşik mantık analizörü, yani ILA, seçtiğiniz iç sinyalleri gerçek saat hızında örnekleyip blok RAM'de saklayan bir çekirdektir. Bir tetikleme koşulu yazarsınız: örneğin geçerli sinyali bir iken durum üçe eşit olsun. Koşul sağlandığında ILA, öncesi ve sonrası ile birlikte belirli sayıda örneği yakalar ve JTAG üzerinden bilgisayara gönderir. Artık gerçek donanımın dalga formunu inceleyebilirsiniz. ILA blok RAM ve mantık kaynağı harcar; bu yüzden ölçülü kullanılmalıdır. Ölçüm penceresi ve tetik koşulu doğru seçilmezse değerli bir hata yakalanmadan kaçıp gidebilir.`,
    },
    {
      id: 'ch12-s4',
      title: 'Basys3’te İlk Işık',
      narration: `Son durağımız gerçek bir geliştirme kartı: Basys 3. Üzerinde Artix-7 ailesinden otuz beş bin mantık hücreli bir FPGA, yüz megahertzlik bir osilatör, on altı anahtar, on altı LED, beş düğme ve dört haneli yedi parçalı gösterge bulunur. İlk deneyimiz kalp atışı: yirmi altı bitlik bir sayacı her yüz megahertzlik kenarda artırırız. Sayaç yirmi beşinci bitine ulaştığında LED'in durumunu değiştiririz. Otuz üç milyon beş yüz elli dört bin dört yüz otuz iki çevrimlik bu yarım periyot, saniyenin yaklaşık üç yüz otuz beş milisaniyesidir; yani LED yaklaşık bir virgül kırk dokuz hertzle yanıp söner. RTL, kısıt dosyası, sentez, bit akışı ve yükleme: artık siz de bir FPGA tasarımcısısınız. Bu noktadan sonra yapılacaklar bitmez: PWM ile LED parlaklığı, yedi parçalı gösterge sürücüsü, UART terminali ve kendi işlemciniz.`,
    },
  ],
  quiz: [
    {
      q: '100 MHz’lik bir osilatörle 2^25 = 33.554.432 çevrimde bir çevrilen bir LED’in yanıp sönme frekansı yaklaşık nedir?',
      options: ['0,75 Hz', '1,49 Hz', '3,13 Hz', '14,9 Hz'],
      answer: 1,
      explain: 'Tam bir yanıp sönme periyodu 2^26 = 67.108.864 çevrimdir: 100 MHz / 2^26 ≈ 1,49 Hz (her 0,335 s’de bir durum değişir).',
    },
    {
      q: 'Statik zamanlama analizinde kurulum zaman payı (setup slack) nasıl hesaplanır?',
      options: [
        'Varış zamanı − gerekli zaman',
        'Gerekli zaman − varış zamanı',
        'Saat periyodu × mantık derinliği',
        'Kaynak kullanımı / hedef kullanım',
      ],
      answer: 1,
      explain: 'Setup slack = gerekli varış zamanı − gerçek varış zamanı. Negatif slack, yolun saat periyoduna yetişmediğini (ihlal) gösterir.',
    },
  ],
};
