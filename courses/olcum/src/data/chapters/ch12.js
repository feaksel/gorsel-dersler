export default {
  id: 12,
  number: '12',
  label: 'SENTEZ',
  title: 'Bir Test Sisteminin Doğuşu',
  subtitle: 'Gereksinimden fixture’a, otomatik test istasyonundan güvenilir rapora giden son adım.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Gereksinimden Test Planına',
      narration: `Her test sistemi bir gereksinimle başlar. Örneğin bir kartın 3,3 voltluk beslemesi yüzde iki toleransla 3,234 ile 3,366 volt arasında kalmalı; 25 megahertzlik saati elli ppm içinde, yani artı eksi 1,25 kilohertz sınırında olmalı; akım tüketimi 1,2 amperi geçmemelidir. Bu sayısal gereksinimler ölçülebilir test maddelerine dönüştürülür: hangi noktada, hangi cihazla, hangi yükleme koşulunda, hangi belirsizlikle ölçülecek? İzlenebilirlik matrisi, her gereksinimi bir test maddesine ve her test maddesini bir gereksinime bağlar. Böylece hiçbir gereksinim test edilmeden, hiçbir test de gereksiz yere yapılmaz. İyi bir test planı, kabul sınırlarını ve ölçüm belirsizliğini baştan tanımlar. Test edilebilirlik, tasarımın ilk gününden itibaren düşünülmesi gereken bir özelliktir.`,
    },
    {
      id: 'ch12-s2',
      title: 'Fixture, Toprak ve Sinyal Bütünlüğü',
      narration: `Test fixture’ı, ölçü aletlerini test edilen karta güvenilir ve tekrarlanabilir biçimde bağlayan mekanik ve elektriksel köprüdür. İyi bir fixture, her ölçüm noktasına kısa ve kontrollü bir yol sunar; röleler ve çoklayıcılar sinyal yollarını paylaşırken kapasite ve sızıntı eklememelidir. Yüksek hızlı hatlarda elli ohm kontrollü empedans ve eşit uzunlukta yollar gerekir. FR4 üzerinde sinyal yaklaşık saniyede 1,4 çarpı on üzeri sekiz metre ilerler; bir nanosaniyelik kenar yaklaşık 140 milimetrede kat edilir, bu yüzden birkaç santimetrelik uzunluk farkı bile zamanlama kayması yaratır. Toprak bağlantıları kısa ve çok noktalı olmalı, prob döngüleri küçültülmelidir. Fixture, sistemin en çok hata üreten parçası olabilir; onu da bir cihaz gibi tasarlamak gerekir. Röle ve çoklayıcı seçimi, ölçülecek sinyalin bant genişliğine uygun olmalıdır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Otomatik Test İstasyonu (ATE)',
      narration: `Otomatik test istasyonu; test edilen birim, fixture, güç kaynağı, dijital multimetre, osiloskop, sinyal üreteci ve hepsini yöneten bir denetleyiciden oluşur. Denetleyici, SCPI komutlarını sahne arkasında çeviren bir Python programı çalıştırır: kaynak gerilimini uygular, röleleri kapatır, ölçümleri tetikler, sonuçları sınırlarla karşılaştırır ve kaydeder. Bir test noktası tipik olarak birkaç milisaniyelik anahtarlama, onlarca milisaniyelik ölçüm ve veri aktarımı içerir; yirmi noktalık bir test yarım saniye civarında tamamlanabilir. İyi bir istasyon, kendi kendini test eden bir altın birimle günlük doğrulama yapar ve her hata durumunda hangi adımda durduğunu kaydeder. Hız kadar güvenilirlik ve izlenebilirlik esastır. Denetleyici yazılım, cihaz hatalarını yakalayıp testi güvenli biçimde durdurmalıdır.`,
    },
    {
      id: 'ch12-s4',
      title: 'Rapor, Karar ve Güven',
      narration: `Bir test raporu, yalnızca geçti ya da kaldı yazısı değildir. Raporda ölçülen değer, birimi, ölçüm belirsizliği, kullanılan cihazların kalibrasyon durumu, uygulanan karar kuralı ve izlenebilirlik bilgisi bulunur. Örneğin on voltluk bir ölçüm 9,99840 volt artı eksi 0,46 milivolt olarak raporlanır; tolerans artı eksi 5 milivolt ise ölçüm geniş bir güvenle uygundur. Bu ders boyunca kurduğumuz zincir tamamlanmıştır: birim ve ölçüm felsefesi, sinyal kaynakları, osiloskop ve problar, spektrum ve ağ analizörleri, güç ve sinyal bütünlüğü, zaman ve frekans, EMC, kalibrasyon ve otomasyon. Artık bir ölçümü yalnızca okumuyor, neden doğru ya da yanlış olabileceğini de biliyorsunuz. Sıradaki laboratuvar sizin. Belirsizliği ve kalibrasyon durumu yazılmayan bir rapor, teknik olarak eksiktir.`,
    },
  ],
  quiz: [
    {
      q: '3,3 V’luk bir besleme yüzde 2 toleransla üretilecekse kabul aralığı ve 25 MHz saat için ±50 ppm sınırı nedir?',
      options: ['3,234–3,366 V; ±1,25 kHz', '3,234–3,366 V; ±1,25 Hz', '3,300–3,366 V; ±50 kHz', '3,168–3,432 V; ±1,25 kHz'],
      answer: 0,
      explain: '3,3 V’un %2’si 0,066 V olduğundan aralık 3,3 ± 0,066 = 3,234–3,366 V olur. 25 MHz × 50×10⁻⁶ = 1,25×10³ Hz = 1,25 kHz. Bu sayısal sınırlar test planındaki kabul ölçütlerine doğrudan yazılır.',
    },
    {
      q: 'FR4 üzerinde sinyal hızı yaklaşık 1,4×10⁸ m/s ise 1 ns’lik bir kenarın kat ettiği mesafe ve 10 cm’lik hattın tek yönlü gecikmesi yaklaşık nedir?',
      options: ['14 mm; 0,71 ns', '140 mm; 0,71 ns', '140 mm; 7,1 ns', '1,4 m; 0,71 ns'],
      answer: 1,
      explain: 'Mesafe = v·t = 1,4×10⁸ × 1×10⁻⁹ = 0,14 m = 140 mm. 0,10 m’lik hattın gecikmesi t = d/v = 0,10 / 1,4×10⁸ ≈ 0,714 ns. Bu yüzden yüksek hızlı fixture’larda hat uzunlukları eşitlenir.',
    },
  ],
};
