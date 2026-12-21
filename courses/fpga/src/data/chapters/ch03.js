export default {
  id: 3,
  number: '03',
  label: 'ARDİŞIL DEVRELER',
  title: 'Ardışıl Devreler ve FSM',
  subtitle: 'Hafızanın doğuşu: latch, flip-flop, sonlu durum makineleri, vardiya yazmacı ve sayaç.',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: 'fsm',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Latch’ten Flip-Flop’a',
      narration: `Şimdiye kadarki devrelerin hafızası yoktu; çıktı yalnızca o anki girdiye bağlıydı. Çapraz bağlanmış iki NAND kapısıyla kurulan SR mandalı bu kuralı ilk kez bozar: girişler çekildikten sonra bile çıkış son durumunu korur. Ancak mandal, kapı açıkken girişteki her değişikliği çıkışa geçirir. Bunu önlemek için iki mandal art arda bağlanır ve kenar tetiklemeli D flip-flopu elde edilir. Flip-flop, veriyi yalnızca saat kenarının geldiği anda örnekler; diğer zamanlarda çıkış değişmez. Böylece eşzamanlı dijital sistemin temel hücresi doğar. Saat kenarı geldiğinde girişteki değer Q çıkışına taşınır. Bir flip-flop aynı zamanda bir bitlik hafıza ve saatli bir kapıdır.`,
    },
    {
      id: 'ch03-s2',
      title: 'Kurulum ve Tutma Sözleşmesi',
      narration: `Bir flip-flopun girişine veri, saat kenarı gelmeden belirli bir süre önce kararlı olmalıdır. Bu süreye kurulum zamanı, yani setup time denir. Veri, kenardan sonra da bir süre daha değişmemelidir; buna da tutma zamanı, yani hold time denir. Bu pencere bir sözleşmedir: veri pencerenin içinde değişirse flip-flop kararsız kalabilir, çıkışı sıfır ile bir arasında asılı kalır. Verinin kenardan sonra çıkışa ulaşması ise saatten çıkışa gecikme, yani clock-to-Q olarak ölçülür. Aşağıdaki dalga formunda saat kenarları, veri geçişleri ve gölgeli kurulum-tutma pencereleri gerçek zaman ekseninde görülüyor. Kararlı bir devrede bütün yollar bu sözleşmeye uymak zorundadır.`,
    },
    {
      id: 'ch03-s3',
      title: 'Sonlu Durum Makinesi',
      narration: `Sonlu durum makinesi, sistemin geçmişini sonlu sayıda durumda özetler. Üç parçadan oluşur: durumu saklayan yazmaç, bir sonraki durumu hesaplayan birleşimsel mantık ve çıkışı üreten mantık. Saatin her kenarında makine, girişlere ve o anki durumuna bakarak yeni bir duruma geçer. Otomat örneğinde beş lira, on lira ve on beş lira atımlarını durumlar olarak tutarız; toplam on beş liraya ulaşınca kahve çıkar ve makine başa döner. Dört durum iki bit ile kodlanır. Durum diyagramı, durum tablosu ve dalga formu aynı hikâyenin üç farklı anlatımıdır. Kodlama seçimi, kullanılan flip-flop sayısını ve çıkış mantığının sadeliğini doğrudan etkiler.`,
    },
    {
      id: 'ch03-s4',
      title: 'Moore mu, Mealy mi?',
      narration: `Sonlu durum makineleri çıkışı nasıl ürettiğine göre ikiye ayrılır. Moore makinesinde çıkış yalnızca mevcut duruma bağlıdır; bu yüzden çıkış yazmaçla saklanabilir ve girişteki anlık değişikliklerden etkilenmez, ancak girişe bir saat gecikmeyle tepki verir. Mealy makinesinde çıkış hem duruma hem de girişe bağlıdır; aynı çevrimde tepki verir ve daha az durumla çözülebilir, fakat girişteki bir sıçrama çıkışta parazit üretebilir. Bir bire bir sıfır bir dizisini tanıyan dedektörde Moore beş, Mealy dört durum kullanır. Doğru seçim, gecikme, durum sayısı ve çıkışın temizliği arasındaki dengeye bağlıdır. Çıkışı yazmaçtan geçirmek ise Mealy hız avantajını azaltıp glitch sorununu çözer.`,
    },
    {
      id: 'ch03-s5',
      title: 'Vardiya Yazmacı ve Sayaç',
      narration: `Art arda bağlanmış flip-floplardan oluşan vardiya yazmacı, içindeki bitleri her saat kenarında bir sağa kaydırır. Seri giren bit, n kenar sonra seri çıkışta görünür; böylece yazmaç aynı zamanda n saatlik bir gecikme hattıdır. Çıkışlardan geri besleme alıp XOR ile birleştirirseniz doğrusal geri beslemeli vardiya yazmacı, yani LFSR elde edilir; n bit ile iki üzeri n eksi bir uzunlukta yalancı rastgele dizi üretir. Sayıcı ise her kenarda bir artar; n bitlik ikili sayıcı iki üzeri n durumu dolaşır. Yüz megahertzlik bir saatten yavaş bir kalp atışı üretmek için yirmi altı bitlik sayacın uygun bitini çıkışa bağlamak yeterlidir. Sayaçlar adres üreteçleri, zamanlayıcılar, frekans bölücüler ve durum makinelerinin kalbi için vazgeçilmezdir.`,
    },
  ],
  quiz: [
    {
      q: 'Kenar tetiklemeli bir D flip-flopunda veri hangi anda örneklenir?',
      options: [
        'Saat seviyesi yüksek kaldığı sürece sürekli',
        'Yalnızca saat kenarı geldiği anda (örneğin yükselen kenarda)',
        'Saat düştüğü anda her zaman',
        'Yalnızca sıfırlama girişi aktifken',
      ],
      answer: 1,
      explain: 'Kenar tetiklemeli flip-flop, girişini yalnızca saat kenarında örnekler; kenarlar arasındaki değişiklikler çıkışı etkilemez. Mandal (latch) ise seviye duyarlıdır.',
    },
    {
      q: 'Moore ve Mealy makinelerinin çıkışı arasındaki temel fark nedir?',
      options: [
        'Moore çıkışı yalnızca duruma bağlıdır; Mealy çıkışı duruma ve girişe bağlıdır.',
        'Moore makinesi saat kullanmaz, Mealy kullanır.',
        'Mealy makinesinin daha çok duruma ihtiyacı vardır.',
        'Moore çıkışı her zaman girişe anında tepki verir.',
      ],
      answer: 0,
      explain: 'Moore’da çıkış = f(durum), Mealy’de çıkış = f(durum, giriş). Bu nedenle Mealy girişe aynı çevrimde tepki verebilirken glitch’e daha açıktır.',
    },
  ],
};
