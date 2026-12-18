export default {
  id: 10,
  number: '10',
  label: 'TEMELDEN PRATİĞE',
  title: 'Radar Tasarımı: Sıfırdan Sahaya',
  subtitle: 'Gereksinimden anten boyutuna, güç bütçesinden ısıya, laboratuvar testinden gemi güvertesine giden mühendislik yolu.',
  accent: '#eab308',
  accent2: '#22d3ee',
  lab: null,
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Gereksinimden Tasarıma',
      narration: `Bir radar tasarlamak, bir hedef listesiyle başlar. Hangi hedefleri, hangi yükseklikte, hangi mesafeden ve ne kadar sürede görmelisiniz? Bir deniz platformunda alçaktan gelen bir seyir füzesi için ufuk ve clutter, uzun menzilli bir uçak için güç ve anten açıklığı, balistik bir hedef için ise çok yüksek hız ve geniş bant öne çıkar. Gereksinimler belirlendikten sonra bant seçilir; bant, anten boyutunu ve yağmur kaybını belirler. Ardından dalga biçimi, PRF, darbe genişliği ve bant genişliği seçilir. Radar denklemiyle istenen menzilde gereken sinyal gürültü oranı hesaplanır; güç, kazanç, gürültü figürü ve kayıplar bütçeye dizilir. Son aşamada bu sayılar donanıma dönüşür: anten, T/R modülleri, soğutma, işlemci ve yazılım. Tasarım, bu sayıların birbirini kilitlediği bir denge oyunudur.`,
    },
    {
      id: 'ch10-s2',
      title: 'Sayısal Bütçe: Bir Radarı Kağıt Üzerinde Doğurmak',
      narration: `Bir örneği birlikte hesaplayalım. Dokuz buçuk gigahertzlik X-bandı bir radar, yüz kilovat tepe güçle çalışsın; dalga boyu yaklaşık üç santimetredir. Verici ve alıcı anten kazancı kırk dBi, hedefin radar kesit alanı beş metrekare, menzil elli kilometre, alıcı bant genişliği on megahertz, gürültü figürü üç desibel ve toplam kayıp sekiz desibel olsun. Önce ışıma yoğunluğunu buluruz: verici gücü ve iki yönlü kazanç, kayıp ve ışıma geometrisiyle birleşir. Alınan yankı gücü yaklaşık eksi seksen dört dBm çıkar. On megahertz bantta termal gürültü eksi yüz yetmiş dört artı yetmiş, yani eksi yüz dört dBm'dir; gürültü figürüyle birlikte eksi yüz bir dBm olur. Kayıplı yankı gücü eksi doksan iki dBm kaldığından sinyal gürültü oranı yaklaşık dokuz desibeldir. Eşik on üç desibel olsaydı menzili elli kilometre yerine kırk kilometre civarında bulurduk.`,
    },
    {
      id: 'ch10-s3',
      title: 'Dalga Biçimi Seçmek: Darbe mi, Chirp mi?',
      narration: `Dalga biçimi, radarın karakterini belirler. Basit darbeli radar düşük PRF ile çalışır; menzili belirsizsiz ölçer ama Doppler çözünürlüğü zayıftır. Yüksek PRF, hızlı ve alçak hedefleri Doppler'le ayırmak için idealdir; ancak menzil belirsizliği doğar ve radarın kendi darbesi bazı menzilleri kör eder. Orta PRF ikisini dengeler. Uzun darbe enerji taşır, LFM chirp ise onu sıkıştırarak çözünürlük kazandırır. FMCW radarlar ise çok düşük tepe gücüyle sürekli yayın yapıp frekans farkından hem menzil hem hız çıkarır; bu yüzden LPI ve kısa menzilli deniz radarlarında parlaktır. Seçim tek başına yapılmaz: hedef tipi, clutter, elektronik harp tehdidi ve işlemci gücü birlikte düşünülür. İyi dalga biçimi, en karmaşık olan değil, göreve en uygun olandır.`,
    },
    {
      id: 'ch10-s4',
      title: 'AESA Boyutlandırma: Hüzme, Güç, Isı',
      narration: `AESA boyutlandırırken üç sayı birbirini kilitler: eleman sayısı, eleman başına güç ve ısı. Dizin açıklığı hüzme genişliğini belirler; örneğin S-bandında üç gigahertzde bir metre karelik bir yüzey, on santimetre dalga boyuyla yaklaşık beş derecelik hüzme verir. Eleman aralığı yarım dalga boyu olduğunda bu yüzeye yaklaşık yirmi çarpı yirmi, yani dört yüz eleman yerleşir. Her modül on vat gönderirse toplam tepe gücü dört kilovat olur. Yüzde on görev döngüsüyle ortalama güç dört yüz vat, verim yüzde otuz beşse ısı yükü yüzlerce vat mertebesindedir. Modül sayısının yüzde beşi kaybolduğunda kazanç kaybı yalnızca yaklaşık çeyrek desibeldir. Hüzme tarama açısı büyüdükçe antenin etkin izdüşümü küçülür ve kazanç düşer; buna tarama kaybı denir. Soğutma ve güç bütçesi bu tabloyu tamamlar.`,
    },
    {
      id: 'ch10-s5',
      title: 'Test, Kalibrasyon ve Sahaya İniş',
      narration: `Bir radar laboratuvarda doğar, sahada olgunlaşır. İlk testler yankısız odada veya yakın alan ölçüm düzeneğinde anten desenini ve faz kalibrasyonunu doğrular. Her T/R modülünün genlik ve fazı ölçülüp tabloya işlenir; sıcaklıkla değişen bu değerler radarın kendi kendini test etme ve kalibre etme yazılımıyla canlı tutulur. Ardından çevresel testler gelir: titreşim, tuzlu sis, sıcaklık, nem, elektromanyetik uyumluluk. Gerçek hedeflere karşı menzil, açı doğruluğu, yan lob seviyesi, yanlış alarm oranı ve iz sürekliliği ölçülür. Deniz kabul testlerinde gemi hareket ederken stabilize hüzme, seyir füzesi taklidi hedefler, elektronik karıştırma senaryoları ve silah entegrasyonu sınanır. MTBF ve MTTR gibi güvenilirlik sayıları, sahada kaç saat kesintisiz çalışacağını ve arıza sonrası ne kadar hızlı onarılacağını söyler. Mükemmel broşür değil, tekrarlanabilir saha performansı kazanır.`,
    },
  ],
  quiz: [
    {
      q: 'X-bandında (9,5 GHz) 2 m çapında bir antenin uzak alan (Fraunhofer) mesafesi 2D²/λ yaklaşık ne kadardır?',
      options: ['16 m', '63 m', '253 m', '630 m'],
      answer: 2,
      explain: 'λ = c/f ≈ 0,0316 m; 2D²/λ = 2·4 / 0,0316 ≈ 253 m. Bu yüzden büyük X-bandı antenlerin testleri genellikle yakın alan düzeneğinde yapılır.',
    },
    {
      q: '50 km’de SNR’si 9 dB olan bir radar, aynı hedefi 40 km’de yaklaşık kaç dB SNR ile alır?',
      options: ['Yaklaşık 5 dB', 'Yaklaşık 9 dB (değişmez)', 'Yaklaşık 13 dB', 'Yaklaşık 25 dB'],
      answer: 2,
      explain: 'SNR, R⁻⁴ ile ölçeklenir: 40·log₁₀(50/40) = 40·log₁₀(1,25) ≈ 3,9 dB kazanç. 9 + 3,9 ≈ 12,9 dB; böylece 13 dB’lik eşiğe ulaşılır.',
    },
  ],
};
