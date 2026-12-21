export default {
  id: 12,
  number: '12',
  label: 'DERİN UZAY',
  title: 'Derin Uzay ve Gelecek',
  subtitle: 'Işık hızı bile bekler: Mars’a mektup, lazerle veri, yerçekimi desteği ve mega takımyıldızlar.',
  accent: '#c084fc',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Işık Hızı ve Mars: Derin Uzay Gecikmesi',
      narration: `Derin uzay haberleşmesinin en acımasız sınırı ışık hızıdır. Dünya ile Mars arasındaki uzaklık, iki gezegenin eliptik yörüngelerindeki konumlarına göre yaklaşık 55 milyon ile 400 milyon kilometre arasında değişir. Bu yüzden bir sinyalin Mars’a tek yönlü yolculuğu üç ile yirmi iki dakika, gidiş-dönüş ise altı ile kırk dört dakika sürer. Mars’a iniş yapan bir aracı gerçek zamanlı joystick ile yönlendirmek imkânsızdır; komutlar önceden gönderilir, araç kendi kararlarını yerinde verir. NASA’nın Derin Uzay Ağı, üç kıtaya dağılmış büyük çanaklarla bu çok zayıf sinyalleri toplar ve görevlere kesintisiz bağlantı sağlar. Bu gecikme yüzünden derin uzay araçları otonom çalışacak biçimde tasarlanır; Dünya’daki ekipler ise telemetriyi dakikalar sonra görüp sonraki komutları buna göre planlar.`,
    },
    {
      id: 'ch12-s2',
      title: 'Lazer Haberleşme: Işıkla Veri Taşımak',
      narration: `Radyo dalgaları derin uzaya ulaşabilir ama veri hızları sınırlıdır. Lazer haberleşme, çok daha kısa dalga boylu ışıkla çalışır; aynı çanak çapında hüzme binlerce kat daha dardır ve bu sayede enerji çok daha verimli toplanır. NASA’nın DSOC deneyi, 2023’te 31 milyon kilometre uzaklıktan saniyede 267 megabite ulaşan bir optik bağlantı gösterdi. Bunun bedeli hassasiyettir: lazer hüzmesini yönlendirmek için son derece kararlı optik sistemler, foton dedektörleri ve bulutları aşabilen yer istasyonları gerekir. Gelecekte radyo ve optik bağlantıların birlikte kullanılması, Mars görevlerine yüksek çözünürlüklü video ve veri taşıyabilir. Optik terminal küçük bir teleskop, lazer verici ve hassas yönlendirme aynalarından oluşur; alıcı tarafta ise tek fotonları sayabilen dedektör dizileri kullanılır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Gezegenler Arası Yörünge ve Yerçekimi Desteği',
      narration: `Gezegenler arası bir aracı Mars’a yalnızca doğrudan roketle fırlatmak çok pahalıdır. Bunun yerine Dünya’nın kendi yörüngesel hızından yararlanılır; Hohmann benzeri bir transfer yörüngesiyle Dünya’dan Mars’a yolculuk yaklaşık iki yüz altmış günde tamamlanır ve doğru fırlatma pencereleri yaklaşık her yirmi altı ayda bir açılır. Daha uzak hedeflere giden araçlar, gezegenlerin çekim alanını kullanarak yörünge değiştirir: buna yerçekimi desteği denir. Araç, gezegenin arkasından geçerken gezegenin yörünge enerjisinden bir miktar ödünç alır ve Güneş etrafındaki hızı artar. Voyager ve Cassini gibi misyonlar bu manevralarla onlarca yıllık yolculuklara çıkabildi. Bu pencereler kaçırılırsa bir sonraki fırsat için iki yıldan fazla beklemek gerekir; bu yüzden fırlatma takvimi gök mekaniğinin ritmine göre kurgulanır.`,
    },
    {
      id: 'ch12-s4',
      title: 'Mega Takımyıldızlar ve Geleceğin Uyduları',
      narration: `Son yıllarda alçak yörünge, tek tek büyük uyduların değil binlerce küçük uydudan oluşan takımyıldızların yörüngesi haline geldi. Starlink ve OneWeb gibi sistemler, birbirine lazer bağlantılarla örülmüş uydularla dünyanın her noktasına internet götürmeyi hedefliyor. 5G’nin uydu entegrasyonu, doğrudan telefona uydu servisi ve optik bağlantılar bu ağların bir sonraki adımı. Öte yandan yörünge enkazı, astronomi için ışık kirliliği ve frekans koordinasyonu yeni yönetişim soruları doğuruyor. Bir sonraki on yılda uzay haberleşmesi, yörüngedeki ağların yer altyapısını tamamladığı melez bir mimariye doğru ilerliyor. Uydular arası lazer bağlantılar, yer istasyonu olmadan veriyi yörüngede yönlendirmeyi mümkün kılar; böylece okyanusların ve kutupların üzerinde de kesintisiz bir ağ omurgası kurulabilir.`,
    },
  ],
  quiz: [
    {
      q: 'Dünya ile Mars arasındaki uzaklık 100 milyon km iken tek yönlü ışık yolculuğu süresi yaklaşık ne kadardır? (c ≈ 3×10⁵ km/s)',
      options: [
        'Yaklaşık 33 saniye',
        'Yaklaşık 5,6 dakika',
        'Yaklaşık 56 dakika',
        'Yaklaşık 3 saat',
      ],
      answer: 1,
      explain: 't = d/c = 100×10⁶ km / (3×10⁵ km/s) = 333 s ≈ 5,6 dakika. Uzaklık 55–400 milyon km arasında değiştiğinden tek yönlü gecikme yaklaşık 3–22 dakika aralığına yayılır.',
    },
    {
      q: 'Bir uzay aracının yerçekimi desteği manevrasıyla hız kazanmasının kaynağı nedir?',
      options: [
        'Gezegenin manyetik alanı araca enerji verir.',
        'Araç, hareket eden gezegenin çekim alanında yön değiştirirken gezegenin yörünge enerjisinden bir miktarını ödünç alır; Güneş merkezli hızı artar.',
        'Aracın yakıtı yerçekimiyle çoğalır.',
        'Gezegenin atmosferi aracı hızlandırır.',
      ],
      answer: 1,
      explain: 'Gezegen çekim alanına göre enerji korunur; ancak Güneş merkezli çerçevede gezegen hareket halindedir. Araç gezegenin arkasından geçerken gezegenin yörüngesel momentumundan pay alır (gezegen biraz yavaşlar); bu, yakıt harcamadan hız ve yön değişimi sağlar.',
    },
  ],
};

