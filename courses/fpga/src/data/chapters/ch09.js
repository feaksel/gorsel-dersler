export default {
  id: 9,
  number: '09',
  label: 'BELLEK & ARAYÜZLER',
  title: 'Bellek ve Arayüzler',
  subtitle: 'BRAM, FIFO, UART, SPI ve AXI-Lite: çekirdeğin dış dünyayla güvenli konuşması.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'fifo',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Bellek Hiyerarşisi ve BRAM',
      narration: `Dijital bir sistemde bellek tek parça değil, hız ve kapasiteye göre katmanlıdır. Yazmaçlar en hızlıdır ama yalnızca birkaç on bit tutar. LUT'ların içindeki küçük dağınık RAM'ler birkaç yüz bitlik küçük tamponlar sunar. Blok RAM ise otuz altı kilobitlik gerçek çift kapılı bellek bloklarıdır; bir tarafta veri yazılırken diğer taraftan bağımsız okuma yapılabilir. Dışarıdaki DDR bellek veya flash ise gigabaytlarca kapasite sunar, ancak erişim gecikmesi yüzlerce çevrimdir. İyi tasarım, sık kullanılan veriyi hızlı katmana koyar, geri kalanı yavaş ama geniş katmanda tutar. Artix-7 otuz beşte elli adet otuz altı kilobitlik blok RAM, toplam bin sekiz yüz kilobit eder. Blok RAM okuması bir saat çevrimi gecikmelidir; çıkış kayıtçılıdır ve ardışık adreslerde güvenle boru hattına sokulabilir.`,
    },
    {
      id: 'ch09-s2',
      title: 'FIFO: Yuvarlak Tampon',
      narration: `FIFO, ilk giren ilk çıkar anlamına gelen bir tampon kuyruğudur. Fiziksel olarak bir bellek dizisi ve iki işaretçiyle kurulur: yazma işaretçisi bir sonraki boş gözü, okuma işaretçisi bir sonraki dolu gözü gösterir. İşaretçiler dizinin sonuna gelince başa sarar; bu yüzden tampon yuvarlak halka gibi çalışır. İşaretçilerin bir fazla biti, yani sarma biti doluluk ve boşluk ayrımını yapar. Neredeyse dolu bayrağı, göndericiye önceden geri basınç uygulamak için kullanılır. Aynı saat çevriminde hem okuma hem yazma yapılabilir. Farklı saat alanları arasında kullanılacaksa işaretçiler Gray koduna çevrilip iki floplu senkronizatörle karşı tarafa geçirilir. Doluluk sayacı yerine yalnızca işaretçi karşılaştırması kullanmak donanımı küçültür ve karşılaştırmayı hızlandırır.`,
    },
    {
      id: 'ch09-s3',
      title: 'UART ve SPI',
      narration: `UART, iki cihazın ayrı saatlerle ve yalnızca iki tel üzerinden konuştuğu asenkron seri protokoldür. Hat boştayken yüksektir; bir başlangıç biti düşüşüyle çerçeve başlar, ardından genellikle sekiz veri biti en az anlamlı bitten başlayarak gelir ve bir durdurma bitiyle biter. Sekiz-N-bir çerçevesi on bittir; yüz on beş bin iki yüz baudda her bit sekiz virgül altmış sekiz mikrosaniye sürer. Alıcı on altı kat hızlı bir saatle bitin ortasını örnekler. SPI ise saat, iki veri ve seçim teliyle tam çift yönlü, çok daha hızlı bir protokoldür. Saatin boş seviyesi ve örnekleme kenarı dört ayrı mod tanımlar; sıfırıncı modda veri yükselen kenarda örneklenir. Her iki protokolde de veri hattı ile saat hattının doğru anda örneklenmesi güvenilir haberleşmenin temelini oluşturur.`,
    },
    {
      id: 'ch09-s4',
      title: 'AXI-Lite ve El Sıkışma',
      narration: `Çekirdek içindeki birimler birbirleriyle ve işlemciyle ortak bir veri yolu protokolüyle konuşur. AXI-Lite, bellek eşlemeli kayıtlara basit okuma yazma için beş bağımsız kanal kullanır: yazma adresi, yazma verisi, yazma cevabı, okuma adresi ve okuma verisi. Her kanal iki sinyalle el sıkışır: gönderici geçerli sinyalini kaldırır ve alıcı hazır sinyalini verene kadar adres ile veriyi sabit tutar. Transfer yalnızca iki sinyal aynı anda bir olduğunda gerçekleşir. Alıcı meşgulse hazır sinyalini düşük tutarak göndericiye geri basınç uygular. Bu kural sayesinde farklı hızlarda çalışan birimler veri kaybetmeden konuşur; geçerli sinyalinin kabul edilmeden geri çekilmesi ise protokol ihlalidir. Okuma ve yazma kanalları ayrı olduğu için işlemci aynı anda hem yeni bir okuma başlatabilir hem de önceki yazmanın cevabını alabilir.`,
    },
  ],
  quiz: [
    {
      q: '115200 baud ve 8N1 ayarlarında tek bir UART çerçevesi kaç bit sürer ve bit süresi yaklaşık nedir?',
      options: [
        '8 bit; 8,68 µs',
        '10 bit; 8,68 µs',
        '10 bit; 86,8 µs',
        '11 bit; 9,6 µs',
      ],
      answer: 1,
      explain: '8N1 = 1 başlangıç + 8 veri + 1 durdurma = 10 bit. Bit süresi 1 / 115200 ≈ 8,68 µs, çerçeve süresi ≈ 86,8 µs.',
    },
    {
      q: 'AXI-Lite’ta bir yazma işlemi hangi koşulda gerçekleşir?',
      options: [
        'Gönderici VALID sinyalini bir saat çevrimi yükselttiğinde',
        'Saat kenarı geldiğinde her zaman',
        'Alıcı yalnızca READY sinyalini yükselttiğinde',
        'Hem VALID hem READY aynı saat kenarında 1 olduğunda',
      ],
      answer: 3,
      explain: 'El sıkışma kuralı gereği transfer, VALID ve READY’nin aynı anda 1 olduğu saat kenarında tamamlanır; gönderici kabul gelene kadar sinyalleri sabit tutar.',
    },
  ],
};
