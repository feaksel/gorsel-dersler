export default {
  id: 5,
  number: '05',
  label: 'ZAMANLAYICILAR',
  title: 'Zamanlayıcılar: PWM, Capture, Encoder',
  subtitle: 'Sayacın anatomisinden motor kontrolüne: donanım zamanlayıcıları.',
  accent: '#ffb347',
  accent2: '#ff7d9c',
  lab: 'timer',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Donanım Zamanlayıcı: Sayacın Anatomisi',
      narration: `Donanım zamanlayıcı, giriş saatini bölen bir ön ölçekleyici PSC, sayan bir CNT ve sayacın üst sınırını belirleyen otomatik yeniden yükleme kaydı ARR'den oluşur. PSC ve ARR sıfır tabanlıdır; yani bölme değeri PSC artı bir, periyot sayısı ARR artı bir olur. Sayaç ARR'ye ulaştığında sıfırlanır ve güncelleme olayı UEV ile SR kaydındaki UIF bayrağı yükselir. STM32F446'da APB2 hattındaki zamanlayıcılar yüz seksen megahertz, APB1 hattındakiler doksan megahertz saat alır. PWM frekansı, zamanlayıcı saatinin PSC artı bir ile ARR artı bir çarpımına bölümüdür. Örneğin yüz seksen megahertz saatle PSC sekiz ve ARR dokuz yüz doksan dokuz seçilirse yirmi kilohertzlik bir PWM elde edilir. Bu sayı, motor sürücülerinin ses ve verim dengesi için yaygın bir seçimdir.`,
    },
    {
      id: 'ch05-s2',
      title: 'PWM: Ortalama Gerilimle Güç Kontrolü',
      narration: `Darbe genişlikli modülasyonda çıkış belirli bir frekansta sürekli açılıp kapanır; görev döngüsü yani duty, yüksek sürenin periyoda oranıdır. Karşılaştırma kaydı CCR, sayacın hangi değerinde çıkışın düşeceğini belirler; görev döngüsü CCR bölü ARR artı bir olarak hesaplanır. CCMR kaydı kanalı PWM kipine alır, CCER çıkışı etkinleştirir. Bir LED'in parlaklığı ya da motorun hızı, anahtarlama frekansının üzerindeki atalet sayesinde ortalama gerilimle değişir. Örneğin üç virgül üç voltluk sistemde yüzde otuz görev döngüsü yaklaşık sıfır virgül dokuz dokuz volt ortalama verir. Yarım köprü sürücülerde üst ve alt anahtarların aynı anda iletime girmesini engellemek için ölü zaman, yani dead-time, BDTR kaydındaki DTG alanıyla donanımda eklenir.`,
    },
    {
      id: 'ch05-s3',
      title: 'Input Capture: Darbe Genişliği ve Frekans Ölçümü',
      narration: `Zamanlayıcı yalnızca çıkış üretmez; giriş darbelerini de damgalayabilir. Input capture kipinde bir kanal girişindeki seçilen kenar geldiğinde sayacın o anki değeri CCR kaydına kopyalanır. Yükselen kenarı artan kenar olarak ayarlayıp sayacı bu olayda sıfırlarsak ardışık iki okuma arasındaki fark doğrudan periyodu verir. Aynı anda düşen kenarı da yakalayarak darbe genişliğini ölçebiliriz. Yüz seksen megahertzlik sayaçla çözünürlük yaklaşık beş virgül elli altı nanosaniyedir. Hobi servo sinyalleri genellikle elli hertzlik bir periyot içinde bir ile iki milisaniye arasında darbe genişliği kullanır; bu sinyalin ölçümü tipik bir input capture uygulamasıdır. Girdi süzgeci ICF bitleri kısa parazitleri eler. Böylece darbe ölçümü CPU yükü olmadan donanımda tamamlanır.`,
    },
    {
      id: 'ch05-s4',
      title: 'Encoder Modu: Çeyrek Faz Çözümleme',
      narration: `Artımlı enkoderler iki kanal, A ve B üretir; bu iki kare dalga arasında çeyrek faz farkı vardır. Hangi kanalın önce geldiği dönüş yönünü belirler. Zamanlayıcının encoder arayüzünü kullanmak için SMCR kaydındaki SMS bitleri üçe ayarlanır; donanım A ve B kenarlarını çözerek CNT sayacını ileri veya geri sayar. Her iki kanalın yükselen ve düşen kenarlarını saydığımızda çeyrek faz çözümlemesiyle çözünürlük dört katına çıkar. Örneğin tur başına beş yüz darbe üreten bir enkoder, dört kat sayımla tur başına iki bin sayı verir. Hız, belirli bir zaman aralığındaki sayı değişiminin dört çarpı darbe sayısı ve süreye bölünmesiyle bulunur. Yön ve konum bilgisi CPU'nun hiçbir kesme yükü olmadan donanımda birikir. Bu, kapalı çevrim motor kontrolünün temelidir.`,
    },
    {
      id: 'ch05-s5',
      title: 'Watchdog: Sistemin Bekçisi',
      narration: `Gömülü bir cihaz yıllarca kimsenin müdahalesi olmadan çalışmalıdır; peki bir yazılım hatası sistemi kilitlerse ne olur? Bağımsız watchdog IWDG, kendi düşük hızlı osilatörüyle sayan bir zamanlayıcıdır ve yazılım onu düzenli aralıklarla beslemezse çekirdeği resetler. IWDG_KR kaydına sırasıyla 0xCCCC yazarak başlatır, 0xAAAA yazarak sayacı yeniden yükleriz. Ön bölücü IWDG_PR, yeniden yükleme değeri on iki bitlik IWDG_RLR kaydındadır. Örneğin otuz iki kilohertzlik LSI ile altmış dört ön bölücü ve iki bin dört yüz doksan dokuz yükleme değeri yaklaşık beş saniyelik bir zaman aşımı verir. Pencere watchdog WWDG ise beslemeyi çok erken veya çok geç yapmayı da hata sayar; böylece başıboş döngüleri yakalar. Watchdog, ürün yazılımının son güvenlik ağıdır.`,
    },
  ],
  quiz: [
    {
      q: '180 MHz zamanlayıcı saatiyle PSC=8 ve ARR=999 için PWM frekansı kaç kHz olur?',
      options: ['18 kHz', '20 kHz', '25 kHz', '200 kHz'],
      answer: 1,
      explain: 'f = 180 MHz / ((8+1)(999+1)) = 180 000 000 / 9000 = 20 000 Hz = 20 kHz.',
    },
    {
      q: '500 darbe/tur üreten bir artımlı enkoderi dört kat çeyrek faz çözümlemesiyle sayarsak tur başına kaç sayı elde ederiz?',
      options: ['500', '1000', '2000', '4000'],
      answer: 2,
      explain: 'Her kanalın iki kenarı toplamda 4 kenar/tur yapar: 500 × 4 = 2000 sayı/tur.',
    },
  ],
};
