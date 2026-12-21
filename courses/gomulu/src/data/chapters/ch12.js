export default {
  id: 12,
  number: '12',
  label: 'SAHA',
  title: 'Saha: Motor, Sensör, Kontrol',
  subtitle: "Kapalı çevrim PID'den insansız hava aracı uçuş kontrolcüsüne gerçek proje.",
  accent: '#ff7d9c',
  accent2: '#ffb347',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Kapalı Çevrim: Sensörden PWM\'e',
      narration: `Bir motorun hızını sabit tutmak için hedef hız ile ölçülen hız arasındaki farkı sürekli azaltan kapalı çevrim bir denetleyici kurarız. Referans hız ile enkoderden okunan gerçek hız çıkarılır ve hata hesaplanır. Denetleyici bu hataya göre bir PWM görev döngüsü üretir; H köprüsü motoru besler. Motor döndükçe enkoder darbeleri geri besleme olarak döner ve çevrim kapanır. Döngü ne kadar hızlı koşarsa gecikme o kadar azalır; ancak ölçüm gürültüsü türeve yansıyabilir. Akım sensörü aşırı yükü, sıcaklık sensörü ise motor ısınmasını izler. Endüstride bu yapı fırçasız doğru akım motorlarında alan yönlendirmeli kontrolle daha da inceltilir. Kapalı çevrim, belirsiz yük ve sürtünme koşullarında bile hedefe sadık kalmayı sağlar.`,
    },
    {
      id: 'ch12-s2',
      title: 'PID Ayrık Zamanlı: P, I, D ve Anti-Windup',
      narration: `PID denetleyicinin çıkışı üç terimin toplamıdır: hata ile orantılı oransal terim, hatanın zaman içindeki birikimiyle ilgili integral terimi ve hatanın değişim hızına bakan türev terimi. Sayısal sistemde bu ifade ayrık zamanda yazılır; integral toplamla, türev ardışık iki hata farkının örnekleme süresine bölümüyle yaklaşık hesaplanır. Oransal terim yanıtı hızlandırır ama tek başına kalıcı hata bırakır; integral bu hatayı sıfırlar; türev ise aşmayı azaltır ve sönümleme ekler. Çıkış sınırına ulaşıldığında integral teriminin körü körüne büyümesini engellemek için anti-windup uygulanır. Örnekleme süresi bir milisaniye olan bir hız döngüsünde katsayılar deneme ve Ziegler-Nichols gibi yöntemlerle ayarlanabilir. Kazançlar yükseldikçe salınım riski artar; iyi ayar, hızlı ama kararlı bir yanıt bulmaktır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Sensör Füzyonu ve Kalibrasyon',
      narration: `İvmeölçer yerçekimi yönünü uzun vadede doğru ölçer ama titreşimden çok etkilenir; jiroskop ise açısal hızı temiz ölçer fakat zamanla sürüklenir. Tamamlayıcı süzgeç, jiroskobun kısa vadeli hassasiyetiyle ivmeölçerin uzun vadeli kararlılığını tek bir açı tahmininde birleştirir. Her örneklemede önce jiroskop hızıyla açı ilerletilir, ardından ivmeölçerden hesaplanan açıyla küçük bir düzeltme yapılır; tipik olarak ağırlık yüzde doksan sekiz jiroskoba, yüzde iki ivmeölçere verilir. Sensörlerin sıfır kayması ve ölçek hataları üretimde veya açılışta kalibre edilir. Barometre basıncından yükseklik hesaplanmak istendiğinde deniz seviyesi basıncına göre standart atmosfer formülü kullanılır. Kalibrasyon ve füzyon olmadan ham sensör verisi gürültülü ve yanıltıcıdır; doğru tahmin, iyi modelle başlar.`,
    },
    {
      id: 'ch12-s4',
      title: 'Gerçek Proje: İnsansız Hava Aracı Uçuş Kontrolcüsü',
      narration: `Şimdi öğrendiğimiz parçaları bir uçuş kontrolcüsünde birleştirelim. STM32F4 sınıfı bir mikrodenetleyici, SPI üzerinden yüksek hızda okuyan bir atalet ölçüm birimi, dört motor sürücüsüne PWM veya DShot sinyali üreten zamanlayıcılar, telemetri için UART ve kayıt için Flash bellek barındırır. Açı kontrol döngüsü tipik olarak birkaç yüz hertzden birkaç kilohertz'e kadar koşar; her turda jiroskop okunur, füzyon güncellenir, PID hesaplanır ve motor çıkışları güncellenir. Döngü bütçesi aşılırsa araç titreşir ya da kararlılığını yitirir. Watchdog, düşük pil alarmı ve motor kesme güvenlik katmanları hayati önemdedir. Bu proje; saat ağacı, kesme, zamanlayıcı, ADC, DMA, protokol ve gerçek zamanlı yazılımı tek bir kartta birleştirir. Artık sıra sizde.`,
    },
  ],
  quiz: [
    {
      q: 'Ayrık zamanlı PID\'de türev terimi hangi ifadeyle yaklaşık hesaplanır?',
      options: [
        'Kd × e[k]',
        'Kd × (e[k] − e[k−1]) / Δt',
        'Ki × Σ e[k] × Δt',
        'Kp × Δt',
      ],
      answer: 1,
      explain: 'Türev, hatanın bir örnekteki değişiminin örnekleme süresine bölümüyle yaklaşık alınır: (e[k] − e[k−1])/Δt.',
    },
    {
      q: 'Tamamlayıcı süzgeçte jiroskop ve ivmeölçer neden birlikte kullanılır?',
      options: [
        'Jiroskop uzun vadede kararlıdır, ivmeölçer kısa vadede gürültüsüzdür',
        'Jiroskop kısa vadede hassastır ama sürüklenir; ivmeölçer uzun vadede kararlıdır ama titreşimden etkilenir',
        'İkisi de aynı fiziksel büyüklüğü ölçer ve birbirinin yedeğidir',
        'Sadece maliyeti düşürmek için kullanılır',
      ],
      answer: 1,
      explain: 'Tamamlayıcı süzgeç, jiroskobun yüksek frekanslı hassasiyeti ile ivmeölçerin yerçekimi referanslı düşük frekanslı kararlılığını birleştirir.',
    },
  ],
};
