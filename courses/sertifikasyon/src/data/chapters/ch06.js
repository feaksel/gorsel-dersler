export default {
  id: 6,
  number: '06',
  label: 'DONANIM GÜVENCESİ',
  title: 'DO-254 Donanım',
  subtitle: 'FPGA, ASIC ve hava aracı elektronik donanımı için tasarım güvencesi yaşam döngüsü ve doğrulama.',
  accent: '#7ee0b8',
  accent2: '#f6b64e',
  lab: 'do254',
  scenes: [
    {
      id: 'ch06-s1',
      title: 'DO-254 Kimin İçin?',
      narration: `Havacılıkta yazılımın kardeşi olan DO-254, hava aracı elektronik donanımı için tasarım güvencesi rehberidir ve Avrupa’da ED-80 adıyla yayımlanır. Nisan iki bin tarihli bu belge; hat değiştirilebilir birimler, devre kartı montajları, FPGA, PLD ve ASIC gibi özel mikro kodlanmış bileşenler ile hibrit devreleri kapsar. Donanım basit veya karmaşık olarak sınıflandırılabilir: kapsamlı belirlenimci test ve analizlerle davranışı tüm öngörülebilir koşullarda kanıtlanabiliyorsa basit, aksi halde karmaşıktır. Karmaşık donanımda tasarım sürecinin kendisi kanıtın parçası olur. FAA bunu AC 20-152A, EASA ise AMC 20-152A ile tanır. Yeni bir DO-254A sürümü üzerindeki çalışmalar sürse de yayımlanmış güncel sürüm hâlâ iki bin tarihli DO-254’tür.`,
    },
    {
      id: 'ch06-s2',
      title: 'Seviyeler ve Yaşam Döngüsü',
      narration: `DO-254 de A’dan E’ye beş tasarım güvencesi seviyesi kullanır; seviye yine arızanın uçak üzerindeki etkisiyle belirlenir. Yaşam döngüsü planlama ile başlar: donanım yönleri sertifikasyon planı, yani PHAC, otoriteyle uzlaşılan yaklaşımı tanımlar. Ardından gereksinim yakalama, kavramsal tasarım, ayrıntılı tasarım, gerçekleştirme ve üretime geçiş gelir. Her aşamanın çıktıları konfigürasyon yönetimi altında tutulur ve süreç güvencesi tarafından denetlenir. Doğrulama planı, gereksinimlerin inceleme, analiz, simülasyon ve test ile nasıl doğrulanacağını belirler. Üst düzey çizim, donanım konfigürasyon indeksi ve donanım uygunluk özeti, sertifikasyon dosyasının temel taşlarıdır. Seviye düştükçe hedefler azalır, ancak gereksinimlerin izlenebilirliği her seviyede önemini korur. Basit donanımda bile kapsamlı belirlenimci test ve analizle doğrulama gerekçesi ayrıca belgelenir; sadece “küçük bir devre” demek yeterli değildir.`,
    },
    {
      id: 'ch06-s3',
      title: 'Doğrulama: Simülasyon, Analiz, Test',
      narration: `Donanım doğrulaması yalnızca laboratuvarda kartı çalıştırmak değildir. Gereksinimlerin her biri için uygun yöntem seçilir: gözden geçirme, matematiksel analiz, fonksiyonel simülasyon, zamanlama analizi, statik analiz ve hedef donanım üzerinde test. Seviye A ve B’de doğrulamanın geliştirmeden bağımsız yapılması ve daha derin kapsam kanıtı aranır. Tasarımın sentez sonrası ağ listesi ile simülasyon modeli arasındaki eşdeğerlik, kapı seviyesi simülasyonu ve kapsama analizi bu kanıtın parçalarıdır. Yapılandırılmış doğrulama, tasarımın beklenmeyen davranışlarını ve yedekli kanallardaki ortak hataları yakalamayı hedefler. Üretim testi ise sahaya çıkan her birimin aynı fonksiyonu yerine getirdiğini gösterir. Simülasyon tek başına yeterli değildir; analiz ve test birbirini tamamlar.`,
    },
    {
      id: 'ch06-s4',
      title: 'IP, COTS ve Araçlar',
      narration: `Modern bir FPGA veya ASIC genellikle hazır IP çekirdekleri, ticari hazır bileşenler ve önceki projelerden kalan donanım blokları içerir. DO-254 bunların sıfırdan geliştirilmesini şart koşmaz; ancak kullanılan her bloğun bu seviyeye ve kullanım amacına uygunluğu gerekçelendirilmelidir. Sahadan gelen servis deneyimi, tedarikçi kanıtları ve bağımsız doğrulama bu gerekçenin parçaları olabilir. Araçlar konusunda DO-254 daha farklı düşünür: sentez veya yerleştirme aracının çıktısı bağımsız olarak değerlendirilmiyorsa araç nitelendirmesi gerekir; doğrulama araçları ise seviye A ve B’de değerlendirmeye tabidir. Bu değerlendirmelerde DO-330’un araç nitelendirme seviyeleri yol gösterebilir. Kullanılan IP’nin hangi sürüm ve konfigürasyonla üretildiği de konfigürasyon yönetimi altında tutulmalıdır. Laboratuvarda donanım akışını ve araç nitelendirme kararını birlikte modelleyeceksiniz.`,
    },
  ],
  quiz: [
    {
      q: 'DO-254 kapsamında bir donanım kalemi hangi durumda “karmaşık” (complex) kabul edilir?',
      options: [
        'Her zaman, çünkü tüm elektronik donanım karmaşıktır.',
        'Davranışının tüm öngörülebilir koşullarda kapsamlı belirlenimci test ve analizlerle kanıtlanamaması durumunda; örneğin FPGA ve ASIC gibi özel mikro kodlanmış bileşenlerde olduğu gibi.',
        'Yalnızca birden fazla baskılı devre kartı içerdiğinde.',
        'Yalnızca ticari hazır (COTS) parça kullanıldığında.',
      ],
      answer: 1,
      explain: 'Basit donanım, kapsamlı belirlenimci test ve analizlerle tüm öngörülebilir koşullarda doğrulanabilen donanımdır. FPGA, PLD ve ASIC gibi özel mikro kodlanmış bileşenler tipik olarak karmaşık kabul edilir ve tam tasarım güvencesi sürecine tabidir.',
    },
    {
      q: 'DO-254’te sentez aracının ürettiği kapı seviyesi ağ listesi bağımsız olarak doğrulanmıyorsa araç için ne söylenebilir?',
      options: [
        'Hiçbir işlem gerekmez, çünkü sentez araçları hiç hata yapmaz.',
        'Araç nitelendirmesi gerekir; seviye A, B ve C’de çıktının bağımsız değerlendirilmemesi durumunda bu gereklidir.',
        'Yalnızca ticari bir lisans satın almak yeterlidir.',
        'Araç yerine mutlaka elle kapı tasarımı yapılmalıdır.',
      ],
      answer: 1,
      explain: 'DO-254, aracın çıktısı bağımsız olarak değerlendirilmiyorsa (ör. simülasyon ve testle doğrulanmıyorsa) seviye A, B ve C için araç nitelendirmesi ister. Değerlendirme bağımsız yapılıyorsa nitelendirme gerekmez.',
    },
  ],
};
