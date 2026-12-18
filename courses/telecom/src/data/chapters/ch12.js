export default {
  id: 12,
  number: '12',
  label: 'YARININ AĞI',
  title: 'Yarının Ağı',
  subtitle: '800G ve 1,6T Ethernet’ten 6G’ye, kuantum iletişiminden bütün yolculuğun on ilkesine ve öğrenme haritasına.',
  accent: '#8fd3ff',
  accent2: '#c4a1ff',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Bugünün Ölçeği: 800G ve Coherent Işığın Çağı',
      narration: `Bugün geldiğimiz noktayı tek bir sayıyla anlatmak gerekirse: sekiz yüz gigabit. IEEE 802.3df, 2024'te 800 gigabitlik Ethernet'i standartlaştırdı; 2026'nın sonunda onaylanan 802.3dj ise şerit başına iki yüz gigabit ile 800 gigabit ve 1,6 terabit Ethernet'in kapısını açtı. Bu hızların arkasında dört seviyeli PAM-4 modülasyonu, iki yüz gigabiti aşan SerDes devreleri, güçlü Reed-Solomon ileri hata düzeltmesi ve giderek yaygınlaşan eş-paketli optikler var. Uzun mesafede ise 400ZR ve ZR+ gibi takılabilir eşevreli modüller, çift polarizasyonlu QAM ve DSP ile tek dalga boyunda yüzlerce gigabiti taşıyor. C ve L bantlarında seksenin üzerinde dalga boyuyla tek bir fiber çifti onlarca terabit kapasiteye ulaşıyor. Veri merkezleri artık dev bir optik ağ olarak tasarlanıyor; çünkü yapay zekâ çağında hesaplama kadar, hesaplamanın çevresindeki veri hareketi de belirleyici.`,
    },
    {
      id: 'ch12-s2',
      title: '5G-Advanced & 6G: Hava Arayüzü Yeniden Düşünülürken',
      narration: `Beşinci nesil henüz olgunlaşırken, 3GPP Release 18 ile 5G-Advanced dönemi başladı: Yapay zekâ destekli radyo yönetimi, düşük karmaşıklıklı RedCap cihazları, uydu bağlantısı ve enerji tasarrufu. Bir sonraki sıçrama ise 6G. ITU-R'in 2030 ve sonrası için çerçevesini çizdiği 6G'de aday teknolojiler arasında yüz ile üç yüz gigahertz arasındaki terahertz ve alt-terahertz bantlar, yansıtıcı akıllı yüzeyler, haberleşme ve algılamanın aynı dalgayla yapıldığı ortak algılama-iletişim, yapay zekâ ile uçtan uca tasarlanmış hava arayüzü ve yerel olmayan uydu-yüksek platform ağları var. Ama fizik acımasızdır: Terahertz dalgalar bir yaprak kadar kolay engellenir, enerji verimliliği ve maliyet ciddi sınavdır. 6G bir hız yarışından çok, fiziksel dünya ile dijital dünyayı, algılama, hesaplama ve iletişimi tek bir sistemde birleştirme arayışıdır.`,
    },
    {
      id: 'ch12-s3',
      title: 'Kuantum: Bitin En Derin Sırrı',
      narration: `Klasik bir bit ya sıfırdır ya bir. Kuantum biti, yani kübit ise sıfır ve birin karmaşık katsayılı üst üste binmesi olabilir; ölçtüğünüzde tek bir sonuca çöker. İki kübit dolanık hale getirildiğinde, tek tek ölçüm sonuçları rastgele görünse bile aralarında kusursuz korelasyonlar vardır. Kuantum anahtar dağıtımı, bu fikri güvenli anahtar üretmek için kullanır. BB84 protokolünde Alice, tek fotonları farklı kutuplama tabanlarında gönderir; Bob ölçer ve bazı tabanları açık kanaldan karşılaştırırlar. Bir dinleyici Eve fotonları ölçerse kuantum durumlarını bozar; bu da hata oranını yükseltir ve yakalanır. Ancak fotonlar kaybolur, yükseltilemez; uzun mesafe için güvenilir düğümler veya henüz olgunlaşmamış kuantum tekrarlayıcılar gerekir. Bu yüzden QKD bugün niş bir teknolojidir; kuantum sonrası kriptografi ise çoktan standartlaştı.`,
    },
    {
      id: 'ch12-s4',
      title: 'Büyük Sentez: On İlke ve Yolun Devamı',
      narration: `Şimdi başladığımız yere dönelim: ekrana değen bir parmağa. Gördük ki bilgi fiziksel bir temsil ister: yük, akım, elektromanyetik alan, foton. Gürültü ve bant genişliği her kanalın iki temel kısıtıdır. Fourier ve doğrusal sistemler, sinyalleri anlamanın ortak dilidir. Modülasyon ve kodlama, güç, bant ve karmaşıklık arasında bilinçli bir ödünleşimdir. Shannon sınırı pazarlık kabul etmez; iyi kodlar ona yaklaşır. Her dijital sistemin altında analog bir fizik yatar. Katmanlar karmaşıklığı yönetir, kaynak paylaşımı ölçek yaratır. Standartlar ve ölçüm olmadan güvenilir ağ olmaz. Ve her yeni nesil, fizik, matematik ve sistem mühendisliğinin yeni bir sentezidir. Öğrenmeye devam edin; bağlanmak, doğayı anlamanın başka bir adıdır.`,
    },
  ],
  quiz: [
    {
      q: '5G NR’de alt taşıyıcı aralığı 120 kHz seçildiğinde bir slot süresi ve bu seçimin temel gerekçesi nedir?',
      options: [
        '0,125 ms; yüksek Doppler ve düşük gecikmeli mmWave (FR2) senaryolarına uyum',
        '1 ms; yalnızca kırsal kapsama için',
        '0,5 ms; yalnızca NB-IoT için',
        '120 ms; uydu gecikmesini telafi etmek için',
      ],
      answer: 0,
      explain: 'T_slot = 1 ms / 2^μ; Δf = 120 kHz = 2³·15 kHz → μ=3 → 0,125 ms. Geniş alt taşıyıcı aralığı sembol süresini kısaltır, yüksek Doppler’e ve hızlı hüzme/geri besleme gerektiren FR2’ye uygundur; bedeli daha kısa CP süresi ve daha düşük spektral verimdir.',
    },
    {
      q: 'BB84 QKD’de Eve’in fotonları ölçmesi neden yakalanır ve QKD ile PQC arasındaki temel fark nedir?',
      options: [
        'Eve’in ölçümü kuantum durumlarını bozarak QBER’i yükseltir; QKD fiziksel fotonlarla anahtar dağıtır, PQC ise klasik bilgisayarlarda çalışan kuantum sonrası matematiksel algoritmalardır.',
        'Eve’in ölçümü fotonları güçlendirir; QKD yazılımla çalışır, PQC ise kuantum donanımı ister.',
        'BB84’te dinleme hiç fark edilmez; ikisi de aynı algoritmadır.',
        'QKD RSA’nın yerine geçer; PQC yalnızca kuantum bilgisayarlarda çalışır.',
      ],
      answer: 0,
      explain: 'Kuantum mekaniğinde bilinmeyen bir kuantum durumunu ölçmek onu bozar (no-cloning’in sonucu). Eve’in yanlış taban ölçümleri Bob’un bitlerinde ~%25’e varan hata üretir; taraflar örnekledikleri QBER ~%11’i aşarsa anahtarı iptal eder. QKD fiziksel bir anahtar dağıtım teknolojisidir; PQC ise klasik makinelerde çalışan kafes/özet tabanlı kriptografidir.',
    },
  ],
};
