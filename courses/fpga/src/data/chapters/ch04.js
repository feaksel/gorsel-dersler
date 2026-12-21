export default {
  id: 4,
  number: '04',
  label: 'ZAMANLAMA & CDC',
  title: 'Zamanlama, Metastabilite ve CDC',
  subtitle: 'Kurulum-tutma bütçesi, saat kayması, metastabilitenin fiziği ve saat alanları arası güvenli geçiş.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'timing',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Kurulum-Tutma Bütçesi',
      narration: `Bir yazmaçtan diğerine giden veri yolunu düşünün. Başlatan flip-flop saat kenarından sonra veriyi çıkışa ancak saatten çıkışa gecikme kadar sürede verir. Ardından aradaki birleşimsel mantık ve yönlendirme gecikmesi gelir. Hedef flip-flop, verinin kenardan önce kurulum zamanı kadar erken kararlı olmasını ister. Saat iki yazmaca tam aynı anda ulaşmıyorsa aradaki fark, yani saat kayması da bütçeye eklenir. Dolayısıyla saat periyodu bu dört terimin toplamından küçük olamaz. Örneğin yüz megahertzde on nanosaniyelik periyotta bir virgül iki artı altı virgül beş artı sıfır virgül sekiz artı sıfır virgül dört, toplam sekiz virgül dokuz nanosaniye eder; geriye bir virgül bir nanosaniye artı zaman kalır. Kurulum denetimi bu tek eşitsizlikle bütün yolları aynı anda tarar; en küçük artı zaman en yavaş yolu gösterir.`,
    },
    {
      id: 'ch04-s2',
      title: 'Kritik Yol ve Saat Kayması',
      narration: `Bir devredeki en yavaş yazmaçtan yazmaca yol kritik yoldur ve ulaşılabilir en yüksek saati belirler. En yüksek frekans, kritik yol gecikmesinin tersine eşittir. Saat kayması yalnızca kurulumu bozmaz; tam tersi yönde olursa tutma ihlaline de yol açabilir. Çok hızlı bir yoldan gelen veri, hedef yazmacın tutma penceresini ihlal edebilir. Bu yüzden hızlı yollara yapay gecikme eklemek gerekebilir. Pozitif kayma kurulumu zorlaştırırken tutmayı kolaylaştırır; negatif kayma ise tersini yapar. Dengeli bir saat ağacı, her iki denetimi de güvenli tutmanın temelidir. Bu yüzden sentez sonrası raporlarda hem kurulum hem de tutma özeti ayrı ayrı incelenir.`,
    },
    {
      id: 'ch04-s3',
      title: 'Metastabilite: İki Dünya Arasında',
      narration: `Kurulum ya da tutma penceresi ihlal edildiğinde flip-flopun ne olacağını düşünelim. Giriş gerilimi tam karar eşiğindeyken yazmaç, sıfır ile bir arasındaki kararsız bir denge noktasında asılı kalabilir. Bu duruma metastabilite denir. Çıkış belirsiz bir gerilimde durur ve rastgele bir süre sonra bir tarafa düşer. Bu yavaş süreç üstel bir dağılım izler; belirli bir süre içinde çözülmeme olasılığı, çözülmeye ayrılan süre arttıkça üstel olarak azalır. Çözüm için yeterli süre vermek gerekir. İki olası ihlal arasındaki ortalama süreye MTBF denir ve çözüm süresi arttıkça hızla büyür. Bu yüzden iki ayrı saat alanından gelen sinyal asla doğrudan bir karşılaştırma kapısına girmemelidir.`,
    },
    {
      id: 'ch04-s4',
      title: 'İki FF Senkronizasyonu',
      narration: `Dış dünyadan gelen, saatimizle ilgisiz bir sinyali doğrudan mantığa sokmak yasaktır. Önce birinci flip-flop örnekler; çıkışı metastabil kalabilir. Hemen ardından ikinci bir flip-flop gelir: birinci flopun bir tam saat periyodu boyunca kararlı hâle gelmesini bekler. Bu iki floplu senkronizatör, pratikte en yaygın CDC devresidir. Yeterli süre verilemezse zincire üçüncü bir flop eklenir. Çok bitli bir sayaç veya adres verisini her biti ayrı ayrı senkronize etmek yanlıştır; bitler arasındaki gecikme farkı yanlış kodlar üretir. Bunun yerine Gray kodlu sayaç, el sıkışma veya asenkron FIFO kullanılır. Pratikte iki flop genellikle yeterlidir; ancak çok yüksek saat hızlarında üçüncü flop hesaba katılmalıdır.`,
    },
    {
      id: 'ch04-s5',
      title: 'CDC Desenleri: Handshake ve Async FIFO',
      narration: `İki ayrı saat alanı arasında veri geçirirken sorun yalnızca tek bir bit değildir; verinin bütün olarak doğru yakalanması gerekir. Hızlı saatten yavaş saate veri gönderirken dört fazlı el sıkışma kullanılır: gönderici istek sinyalini seviye olarak kaldırır, alıcı kendi saatinde senkronize edip veriyi alır ve onay üretir. Yavaştan hızlıya tek bir darbe gönderilecekse, darbe seviye değişimiyle yakalanıp alıcı tarafta kenar algılanır. Yüksek hızlı sürekli akış için asenkron FIFO kurulur; yazma ve okuma işaretçileri Gray koduyla karşı alana geçirilir. Bu yapılarda senkronizatör flopları arasına mantık koyulmaz ve tasarım kısıtlarıyla saat alanları ayrılır. Kısıt dosyasındaki sahte yol ve asenkron kayıtçı tanımları bu geçişlerin doğru denetlenmesini sağlar.`,
    },
  ],
  quiz: [
    {
      q: '100 MHz saatte (T = 10 ns) t_cq = 1,2 ns, t_comb = 6,5 ns, t_setup = 0,8 ns ve saat kayması 0,4 ns ise kurulum zaman payı (slack) kaç nanosaniyedir?',
      options: ['0,9 ns', '1,1 ns', '1,5 ns', '2,0 ns'],
      answer: 1,
      explain: 'Gereken süre = 1,2 + 6,5 + 0,8 + 0,4 = 8,9 ns; slack = 10 − 8,9 = +1,1 ns.',
    },
    {
      q: 'Neden çok bitli bir veri yolunu her bit için ayrı 2-FF senkronizatörle başka saat alanına aktarmak güvenli değildir?',
      options: [
        'Senkronizatörler yalnızca tek yönlü çalışır.',
        'Bitlerin farklı zamanlarda yakalanması, aynı anda geçerli olmayan yanlış bir kod üretebilir.',
        'İki flop veri yolunu otomatik olarak Gray koduna çevirir.',
        'Saat alanları arasında yalnızca bir bit taşınabilir; bu bir fizik yasasıdır.',
      ],
      answer: 1,
      explain: 'Bitler arasındaki skew ve metastabil çözülme süreleri farklı olunca alıcı, göndericinin hiç üretmediği bir değeri yakalayabilir. Çözüm Gray kod, handshake veya async FIFO’dur.',
    },
  ],
};
