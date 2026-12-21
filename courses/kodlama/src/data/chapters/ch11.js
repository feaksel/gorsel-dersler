export default {
  id: 11,
  number: '11',
  label: 'ANALİZ',
  title: 'Kod Kazancı ve BER Analizi',
  subtitle: 'Şelale eğrileri, hata tabanı ve aşılmaz sınır: bir kodu yargılamanın sayısal dili.',
  accent: '#6ee7b7',
  accent2: '#fb7185',
  lab: 'ber',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'BER Eğrisini Okumak',
      narration: `Hangi kodun daha iyi olduğunu tartışmak yerine ölçeriz. Yan yana konan iki eksen: yatayda bit başına enerjinin gürültü yoğunluğuna oranı, yani Eb bölü N sıfır desibel cinsinden; dikeyde ise bit hata oranı, yani BER logaritmik ölçekte. Eğriler sağdan sola indikçe gürültü azalır ve hata oranı dik bir uçurum gibi düşer; bu bölgeye şelale bölgesi denir. Kodlanmamış ikili faz kaydırmalı anahtarlamada bit hata olasılığı, karekök iki Eb bölü N sıfırın Q fonksiyonudur. Yüz binde bir hata oranı için yaklaşık dokuz virgül altı desibel gerekir; milyonda bir için on virgül elli üç desibel. Aynı hata oranına bir kodla daha düşük Eb bölü N sıfırda ulaşıyorsak aradaki yatay mesafe bize kod kazancını verir. Bütün karşılaştırmalar aynı bilgi hızı üzerinden yapılmalıdır.`,
    },
    {
      id: 'ch11-s2',
      title: 'Kod Kazancı Nasıl Hesaplanır?',
      narration: `Kod kazancını sağlıklı okumak için üç kuralı akılda tutmak gerekir. Birincisi, karşılaştırma aynı bilgi biti hızında yapılmalıdır; kodlu sistemin her kod biti başına enerjisi, bilgi biti başına enerjinin kod oranıyla çarpımıdır. İkincisi, aynı hata oranı noktasında bakılmalıdır; şelale bölgesinin dik kısmında yarım desibel bile büyük fark yaratır. Üçüncüsü, sert ve yumuşak karar aynı grafikte karıştırılmamalıdır. Analitik tarafta birleşim sınırı, kodun ağırlık sayacıyla hata olasılığının üst sınırını verir: her olası hatalı kod kelimesinin ağırlığı kadar bitin yanlış gideceğini varsayıp Q fonksiyonuyla toplarız. Bu sınır yüksek hata oranlarında gevşek, düşük hata oranlarında ise öğreticidir. Benzetim ise gerçek bitleri gürültüye sokup sayar; ikisi birlikte kullanıldığında güvenilir bir tablo ortaya çıkar.`,
    },
    {
      id: 'ch11-s3',
      title: 'Şelale ve Hata Tabanı',
      narration: `Gerçek kodların eğrileri iki farklı bölgeye ayrılır. Soldaki şelale bölgesinde kod oranı ve minimum mesafe performansı belirler; eğri neredeyse dikey düşer. Çok düşük hata oranlarında ise hata tabanı denen bir düzlük görülebilir; burada Turbo ve LDPC kodların düşük ağırlıklı kod kelimeleri ya da tuzak kümeleri baş roldedir. Hata tabanı, blok hata oranının bit hata oranından daha görünür olduğu uzun bloklu iletişimde özellikle önemlidir; bir blokta yalnızca birkaç bit bozulsa bile blok hatalı sayılır. Benzetimle milyonda bir hata oranını görmek için on milyonlarca bit işlemek gerekir. Bu yüzden mühendisler analitik sınırları ve birleşim sınırını benzetimle birlikte kullanır, imkânsız bölgeleri de dışa vurumla değil ölçüyle tartışır.`,
    },
    {
      id: 'ch11-s4',
      title: 'Karşılaştırma: Hamming, Viterbi, LDPC, Polar',
      narration: `Şimdi bütün parçaları aynı grafikte buluşturabiliriz. Yarım oranlı uzun bloklu bir LDPC kodu, milyonda bir bit hata oranına bir desibel civarında ulaşırken kodlanmamış ikili faz kaydırmalı anahtarlama on virgül elli üç desibel ister; bu neredeyse dokuz buçuk desibellik bir kazançtır. Yedi durumlu, yani kısıt uzunluğu yedi olan evrişimli kod yumuşak Viterbi ile dört desibel civarında, sert kararla ise yaklaşık iki desibel daha kötü sonuç verir. Hamming yedi dört kodu kısa ve basit olduğu için oranı yüksektir ama kazancı mütevazıdır. Polar kodlar kısa bloklarda liste çözümlemeyle LDPC'ye yaklaşır. Unutmayın: bu karşılaştırmalar eşit oran ve eşit hata oranı üzerinden yapılmalıdır; aksi hâlde elmalarla armutları toplamış olursunuz.`,
    },
  ],
  quiz: [
    {
      q: 'İki kod aynı BER değerinde karşılaştırılıyor: kodlanmamış sistem 9,6 dB, kodlu sistem 4,2 dB Eb/N₀ gerektiriyor. Kod kazancı nedir?',
      options: ['Yaklaşık 4,2 dB', 'Yaklaşık 5,4 dB', 'Yaklaşık 13,8 dB', 'Yaklaşık 2,3 dB'],
      answer: 1,
      explain: 'Kod kazancı, aynı BER ve aynı bilgi hızında kodlanmamış ile kodlu sistemin gerektirdiği Eb/N₀ farkıdır: 9,6 − 4,2 = 5,4 dB.',
    },
    {
      q: 'Kodlanmamış BPSK’da BER = 10⁻⁵ için gereken Eb/N₀ yaklaşık kaç dB’dir?',
      options: ['4,2 dB', '7,0 dB', '9,6 dB', '12,6 dB'],
      answer: 2,
      explain: 'BPSK için Pb = Q(√(2Eb/N0)). Q(x)=10⁻⁵ için x≈4,265 → 2Eb/N0 ≈ 18,19 → Eb/N0 ≈ 9,10 (9,59 dB). (10⁻⁶ için 10,53 dB, 10⁻⁹ için 12,55 dB.)',
    },
  ],
};
