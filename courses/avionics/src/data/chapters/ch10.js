export default {
  id: 10,
  number: '10',
  label: 'GÖREV & FÜZE',
  title: 'Füze ve Uzay: Yüksek Riskli Kablaj',
  subtitle: 'Fırlatma zincirinin ortamları, MIL-STD-1760 arayüzü, ayrılma konnektörleri, piroteknik hat güvenliği ve uzayın vakumlu gerçekliği.',
  accent: '#f97316',
  accent2: '#c084fc',
  lab: null,
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Fırlatma Zinciri',
      narration: `Bir füzeyi ya da fırlatma aracını, uçaktan farklı kılan şey uçuş süresi değil, çevrenin sertliği ve hata toleransının düşüklüğüdür. Yerdeyken kablo demeti umbilical bağlantılarla yer istasyonuna bağlıdır; fırlatmadan hemen önce ayrılır. Kalkışta motor titreşimi, akustik yük ve ani ısı artışı en yüksektir. Atmosferden çıkarken basınç hızla düşer, yapı gerilmeleri ve aerodinamik ısınma artar. Kademe ayrılmasında bir konnektör ya da kablo demeti, ayrılan kademeyle birlikte kopmadan ayrılmak zorundadır. Üst kademede ise vakum, radyasyon ve aşırı sıcaklık farkları devreye girer. Bu nedenle kablaj; aviyonik bölme, itki kontrol aktüatörleri, telemetri, uçuş sonlandırma sistemi ve faydalı yük gibi her bölge için ayrı ayrı titreşim, ısı ve gerilme analizleriyle tasarlanır. Tek bir konnektörün gevşemesi ya da yalıtımın çatlaması, görevin tamamını kaybettirebilir.`,
    },
    {
      id: 'ch10-s2',
      title: 'MIL-STD-1760 ve Ayrılma Konnektörleri',
      narration: `Bir uçağın kanadına ya da gövdesine takılan harp malzemeleri ve pods gibi yükler, uçakla standart bir elektriksel arayüz üzerinden konuşur. MIL-STD-1760 bu arayüzü tanımlar: iki yedekli MIL-STD-1553 veri yolu, yüksek bant genişlikli koaksiyel hatlar, düşük bant genişlikli twinax, diskret komutlar, yirmi sekiz volt DC, yüz on beş volt dört yüz hertz AC, iki yüz yetmiş volt DC güç hatları ve yapı toprağı. Arayüz sınıfları, kullanılan yükün ihtiyacına göre bu sinyallerin bir alt kümesini içerir. Elle takılan tip birincil konnektör, MIL-DTL-38999 Seri üç, kabuk boyu yirmi beş, N kutuplamalı ve yirmi beş yirmi insert düzenine sahip özel bir konfigürasyondur. Uçaktan ayrılan tipte ise bir lanyard, yük ayrılırken konnektörü tek hareketle ayırır. Raylı fırlatıcılarda kullanılan kör eşleşmeli tip ise MIL-DTL-83538 adaptörlü bir tampon konnektör kullanır. Bu arayüzlerin ortak özelliği, ayrılma kuvvetinin ve kontak sırasının son derece titiz biçimde tanımlanmış olmasıdır.`,
    },
    {
      id: 'ch10-s3',
      title: 'Piroteknik Hatlar ve Emniyet',
      narration: `Füze ve fırlatma araçlarında kademe ayırma, motor ateşleme, paraşüt açma ve uçuş sonlandırma gibi işler, elektrikle ateşlenen piroteknik cihazlarla yapılabilir. Bu cihazlar çok küçük bir enerjiyle tetiklenebildiği için, onlara giden her tesisat bir güvenlik sistemidir. Tasarımın altın kuralı, normal çalışma koşullarında cihaza asla ateşleme enerjisine yaklaşacak kadar akım veya gerilim gitmemesidir. Bu nedenle emniyet ve kurma anahtarları, iki bağımsız kesme, kısa devre tapaları, elektromanyetik kalkanlı kapaklar, ESD kontrollü çalışma ve topraklama bütünlüğü zorunludur. Test ekipmanının bile cihazın no-fire akımının çok altında sınırlı bir akımla çalışması gerekir; birçok standart bu sınırı no-fire değerinin onda biri ya da elli miliamper gibi değerlerle sınırlar. Radyo frekans alanlarına karşı ise belirli bir güvenlik marjı, örneğin on altı buçuk desibel, korunur. Bu ders yalnızca farkındalık içindir; piroteknik sistemlerde fiili çalışma yalnızca sertifikalı personel ve onaylı prosedürlerle yapılır.`,
    },
    {
      id: 'ch10-s4',
      title: 'Uzayda: Vakum, Oksijen, Radyasyon',
      narration: `Uzay, kablaj için başka bir gezegen gibidir. Atmosfer yoktur; bu yüzden plastiklerden, yapıştırıcılardan ve etiketlerden çıkan gazlar çevreye yayılır ve soğuk yüzeylerde yoğuşarak mercekleri, sensörleri ve güneş panellerini kirletebilir. ASTM E595 testi bu nedenle toplam kütle kaybını ve yoğuşabilen uçucu maddeleri ölçer; NASA-STD-6016 ise uzay aracı malzemeleri için kabul kriterlerini tanımlar. Vakumda ısı iletimi azalır, bu yüzden aynı akım telde daha fazla sıcaklık artışı yaratabilir. Atomik oksijen ve morötesi ışınlar yüzeyleri aşındırır; iyonlaştırıcı radyasyon yalıtımların ve bazı malzemelerin özelliklerini değiştirebilir. Bu yüzden uzay kablajında düşük gaz çıkışlı floropolimerler, poliimid filmler, özel etiketler ve test edilmiş lehim ile krimp işlemleri kullanılır. Temizlik, ESD ve izlenebilirlik de en az elektriksel tasarım kadar önemlidir.`,
    },
  ],
  quiz: [
    {
      q: 'MIL-STD-1760 elle takılan Tip 1 birincil konnektörü hangi konfigürasyonu kullanır?',
      options: [
        'MIL-DTL-5015, 24 numara kabuk, süngü kilit',
        'MIL-DTL-38999 Seri III, kabuk boyu 25, N kutuplama ve 25-20 insert düzeni',
        'D-sub 25 pin, plastik gövde',
        'MIL-DTL-83513 Micro-D, 100 kontak',
      ],
      answer: 1,
      explain: 'MIL-STD-1760’da elle takılan tip, MIL-DTL-38999/31 tarzı, Seri III, kabuk 25, N kutuplamalı ve 25-20 hibrit insert düzenine sahip lanyard bırakmalı bir konnektördür. Kör eşleşmeli Tip 2 ise MIL-DTL-83538’dir.',
    },
    {
      q: 'Piroteknik (EED) hatlarında güvenlik açısından aşağıdakilerden hangisi doğrudur?',
      options: [
        'Normal testlerde cihazın no-fire akımına yakın akımlar uygulanarak sağlamlık kontrol edilir',
        'Kalkanlı kapak ve kısa devre koruması kaldırılarak direnç ölçümü yapılır',
        'Normal çalışma ve testte cihaza no-fire değerinin çok altında akım uygulanır; iki bağımsız kesme, kalkanlama ve yetkili prosedürler zorunludur',
        'RF alanları piroteknik cihazları etkilemediği için ekranlama gerekmez',
      ],
      answer: 2,
      explain: 'Piroteknik cihazlar düşük enerjiyle tetiklenebilir. Tipik olarak test akımı no-fire akımının %10’u veya 50 mA gibi sıkı sınırlarla kısıtlanır; ESD/RF kalkanlama, kısa devre ve iki bağımsız kesme gerekir. Fiili işlemler yalnızca yetkili personel tarafından onaylı prosedürlerle yapılır.',
    },
  ],
};
