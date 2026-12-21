export default {
  id: 8,
  number: '08',
  label: 'TT&C & YAZILIM',
  title: 'TT&C ve Uçuş Yazılımı',
  subtitle: 'Uydu bir cihaz değil, uzaktan komut alan bir bilgisayardır: telemetri, komut, FDIR ve uçuş yazılımı.',
  accent: '#f6b64e',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Telemetri: Uydunun Nabzı',
      narration: `Telemetri, uydunun yer istasyonuna düzenli aralıklarla gönderdiği sağlık raporudur. Sıcaklıklar, batarya gerilimi ve akımı, güneş paneli üretimi, tutum açıları, mod bilgisi, bellek kullanımı ve arıza sayaçları gibi yüzlerce ölçüm kısa paketlere paketlenir. Uydular yaygın olarak CCSDS uzay paketi standardını kullanır: her paketin başında cihaz kimliği, sıra numarası ve uzunluk alanı bulunan sabit bir başlık yer alır. Paketler yer istasyonunda ayrıştırılır, zaman damgalarıyla birlikte arşive yazılır ve mühendislerin ekranlarındaki canlı grafiklere akar. Bir telemetri eğrisindeki beklenmedik sıçrama, henüz arıza büyümeden önce haber veren ilk işarettir. Arşivdeki uzun dönemli eğilimler, güneş panelinin yaşlanması veya batarya kapasitesinin azalması gibi yavaş değişimleri de erkenden görünür kılar.`,
    },
    {
      id: 'ch08-s2',
      title: 'Telekomut: Doğru İşaret, Doğru Yetki',
      narration: `Telekomut, yerden uyduya gönderilen ve uydunun bir eylemini başlatan komuttur: bir ısıtıcıyı açmak, bir yükü devreye almak, bir yazılım parametresini değiştirmek veya güvenli moda geçmek. Bu komutlar yanlışlıkla veya kötü niyetle uygulanırsa görev kaybedilebilir; bu yüzden her komut paketi sıkı denetimlerden geçer. Alıcı uydu önce çerçeve yapısını ve hata denetim kodunu doğrular, ardından komutun yetkili kaynaktan gelip gelmediğini kontrol eder. Bazı sistemler kimlik doğrulama ve şifreleme kullanır, bazıları ise kritik komutları iki adımlı onayla veya ikili komutla gönderir. Geçersiz komutlar reddedilir ve olay günlüğüne yazılır. Uydu, sadece beklediği ve izin verdiği komutları çalıştırır. Bazı görevlerde komut dizileri önceden yüklenir ve uydu bunları zamanı gelince sırayla uygular.`,
    },
    {
      id: 'ch08-s3',
      title: 'FDIR: Arızayı Fark Et, Güvenli Moda Geç',
      narration: `Uzayda bir sensör bozulabilir, bir bellek biti ters dönebilir ya da bir güç hattı kısa devre yapabilir. FDIR, yani arıza algılama, yalıtma ve kurtarma, uydunun kendi kendini tedavi etme mekanizmasıdır. Uçuş yazılımı telemetriyi sürekli izler; bir değer eşiği aştığında veya bir görev zamanında gelmediğinde arızayı algılar. Ardından şüpheli cihazı kapatıp yedek hattı devreye alır ya da tüm yükleri kapatıp güvenli moda geçer. Güvenli modda güneş panelleri güneşe döner, batarya korunur ve yer istasyonuyla temas beklenir. Deneyimli ekipler her olası arıza için önceden yazılmış kurtarma senaryolarını test eder. Güvenli moddan çıkış genellikle yer ekibinin komutuyla ve dikkatli bir adım adım doğrulamayla yapılır.`,
    },
    {
      id: 'ch08-s4',
      title: 'Uçuş Yazılımı: Zamanlayıcı, Watchdog, Yedeklilik',
      narration: `Uçuş yazılımı, uydunun gerçek zamanlı işletim sistemi üzerinde çalışan ve zamanı milisaniyelerle yöneten katmandır. Sensör okuma, kontrol hesabı, telemetri paketleme ve komut işleme görevleri belirli periyotlarla çalışan görevler olarak zamanlanır. Bir watchdog zamanlayıcısı, ana döngü zamanında beslenmezse sistemi otomatik olarak yeniden başlatır. Kritik işlevler için yedekli bellek, hata düzelten kodlar ve iki bağımsız işlemci kullanılabilir. Yazılım yörüngede güncellenebilir; ancak güncelleme paketi imzalıdır ve iki yedek kopyadan birine yazılır. Uçuş yazılımı hatası, donanım arızasından daha sinsi olabilir; bu yüzden testleri yer benzeri donanımlarda yapılır. Yer benzeri test düzenekleri, sensörleri ve arızaları gerçek zamanlı taklit ederek yazılımın her dalını yörüngeye çıkmadan önce sınar.`,
    },
  ],
  quiz: [
    {
      q: 'CCSDS uzay paketi gibi telemetri paketlerinde başlıkta hangi alanların bulunması beklenir?',
      options: [
        'Yalnızca ses ve görüntü sıkıştırma parametreleri.',
        'Cihaz/uygulama kimliği (APID), sıra numarası ve paket uzunluğu gibi alanlar.',
        'Uydunun fırlatma ruhsat numarası ve sigorta bilgisi.',
        'Yalnızca tarih ve saat; başka alan gerekmez.',
      ],
      answer: 1,
      explain: 'CCSDS uzay paketi başlığı paketi tanımlayan kimlik (APID), sıra sayacı ve veri alanı uzunluğu gibi alanlar içerir. Böylece yer istasyonu farklı alt sistemlerden gelen paketleri ayırıp sıraya koyabilir ve kayıp paketleri fark edebilir.',
    },
    {
      q: 'Bir uydunun FDIR sistemi ani bir arıza algıladığında tipik olarak ilk yaptığı güvenli davranış hangisidir?',
      options: [
        'Tüm gücü kesip uyduyu kalıcı olarak kapatmak.',
        'Şüpheli cihazı yalıtıp yedek hattı denemek veya yükleri kapatarak güneşe yönelip bataryayı koruyacağı güvenli moda geçmek.',
        'Yer istasyonuna haber vermeden tüm yazılımı silmek.',
        'Antenleri kapatıp uydunun dönüşünü tamamen durdurmak.',
      ],
      answer: 1,
      explain: 'FDIR önce arızayı algılar ve yalıtır; mümkünse yedek bileşene geçer, değilse uyduyu güvenli moda alır. Güvenli modda güneş panelleri güneşe yönelir, yükler kapatılır ve yer istasyonuyla iletişim kurulana kadar temel sistemler korunur.',
    },
  ],
};
