export default {
  id: 8,
  number: '08',
  label: 'DMA & BELLEK',
  title: 'DMA, Bellek ve Hata Ayıklama',
  subtitle: "CPU'dan bağımsız veri taşıma, ring buffer, CRC ve SWD/RTT ile gerçek hata ayıklama.",
  accent: '#a78bfa',
  accent2: '#ff7d9c',
  lab: 'ringcrc',
  scenes: [
    {
      id: 'ch08-s1',
      title: "DMA: CPU'ya El Sıkışmadan Veri Taşımak",
      narration: `ADC saniyede yüz binlerce örnek üretirken her örneği kesmeyle CPU'ya kopyalamak işlemcinin neredeyse tamamını tüketir. Doğrudan bellek erişimi, yani DMA, veriyi çevre birimi ile SRAM arasında CPU'nun omzundan taşır. STM32F446'da DMA1 ve DMA2 denetleyicileri, her biri sekiz kanaldan oluşan akışlarla çalışır. Akış yapılandırmasında kaynak adres PAR, hedef adres M0AR, aktarım sayısı NDTR ve kontrol kaydı CR bulunur. CR içindeki MINC hedef adresi artırır, PINC kaynak adresi artırır, CIRC ise tamponu dairesel yapar. Aktarım tamamlandığında veya yarısında kesme üretilebilir. Böylece CPU, ham veri taşımak yerine gelen örnekler üzerinde filtre ve kontrol hesabı yapmaya zaman bulur. DMA tamamlandığında ya da yarım tamponda kesme üretmek, veri kaybı olmadan düşük CPU yüküyle çalışmanın anahtarıdır.`,
    },
    {
      id: 'ch08-s2',
      title: 'Ring Buffer: Kesme ile Ana Döngü Arasında',
      narration: `Kesme işleyicisi ile ana döngü arasında veri aktarmanın en sağlam yolu dairesel tampon, yani ring buffer'dır. Sabit boyutlu bir dizide üretici bir yazma konumuna, tüketici bir okuma konumuna sahiptir; ikisi de modülo kapasiteyle ilerler. Kesme üretici, ana döngü tüketicidir. Tek üretici tek tüketici düzeninde, kapasiteye eşit bir sayaç veya bir boş yuva bırakma kuralıyla kilit gerekmeden güvenli çalışma sağlanır. Örneğin yüz on beş bin iki yüz baud hızda her bayt yaklaşık seksen altı virgül sekiz mikrosaniyede gelir; altmış dört baytlık tampon tam yükte ancak beş virgül elli altı milisaniyelik bir pay sunar. Tüketici bu süreden uzun sürerse tampon taşar. Taşma sayacını izlemek ve gerekirse akış kontrolü ya da daha büyük tampon kullanmak gerekir. Dairesel tampon, gerçek zamanlı yazılımın en temel veri yapısıdır.`,
    },
    {
      id: 'ch08-s3',
      title: 'CRC ve Bütünlük: Hataları Yakalamak',
      narration: `Haberleşme hattındaki bir bit gürültüyle bozulduğunda alıcı bunu nasıl anlar? Basit toplam kontrolü birbirini götüren iki hatayı kaçırabilir; döngüsel artıklık denetimi yani CRC ise polinom bölmesinin kalanını kullanır ve çok daha güçlü bir sezgi sunar. Veri bitleri bir polinomun katsayıları gibi işlenir; ikili alanda toplama ve çıkarma aynı özel veya işlemidir. CRC-8, CRC-16 ve CRC-32 farklı polinomlar ve başlangıç değerleri kullanır. Standart test dizgisi olan dokuz rakam için doğrulanmış sonuçlar: 0x07 polinomuyla CRC-8 0xF4, başlangıç değeri 0xFFFF olan CRC-16-CCITT 0x29B1, CRC-32 ise 0xCBF43926 değerini verir. Donanım CRC birimi ya da tablo tabanlı yazılım uygulaması aynı sonucu üretmelidir. Alıcı kendi hesapladığı değeri çerçevedekiyle karşılaştırır; uyuşmazsa paketi reddeder.`,
    },
    {
      id: 'ch08-s4',
      title: 'Hata Ayıklama: SWD, RTT ve İzleyici',
      narration: `Gömülü yazılımda hatayı geç fark etmek pahalıdır; bu yüzden printf çağrılarıyla seri porta yazmak yerine gerçek hata ayıklama araçları kullanmak gerekir. Cortex-M'de SWD yalnızca iki pin kullanır: SWDIO ve SWCLK. Hata ayıklayıcı bu hat üzerinden belleği okuyabilir, yazabilir, çekirdeği durdurabilir, kırılma noktaları koyabilir ve izleme noktalarıyla bir değişken değiştiğinde durabilir. DWT sayaçları çevrim sayısı ve olay sayımı yapar; ITM ve SWO hattı ya da RTT kanalları kesme uğramadan gerçek zamanlı günlük akışı sağlar. HardFault oluştuğunda yığındaki program sayacı, bağlantı kaydı ve durum kaydı okunarak hatanın hangi komuttan geldiği bulunur. Mantık analizörü ve osiloskop ise pin düzeyindeki zamanlamayı gözle görülür kılar. İyi mühendis, hatayı tahmin etmez; ölçer ve izler.`,
    },
  ],
  quiz: [
    {
      q: '64 baytlık bir ring buffer 115200 baud (8N1, saniyede 11520 bayt) hızında tam doluyken kaç milisaniyelik tampon payı sağlar?',
      options: ['0,56 ms', '5,56 ms', '55,6 ms', '86,8 ms'],
      answer: 1,
      explain: 'Baytlar arası süre 1/11520 ≈ 86,8 µs. 64 × 86,8 µs ≈ 5,56 ms eder.',
    },
    {
      q: 'CRC hesaplarında ikili alanda toplama ve çıkarma işlemi hangi mantık işlemine karşılık gelir?',
      options: ['AND', 'OR', 'XOR (özel veya)', 'Aritmetik binlik kaydırma'],
      answer: 2,
      explain: 'GF(2) üzerinde toplama ve çıkarma aynı işlemdir: XOR. Bu yüzden CRC donanımda basit kaydırmalı yazmaçlarla hesaplanır.',
    },
  ],
};
