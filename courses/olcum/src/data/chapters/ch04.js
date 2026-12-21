export default {
  id: 4,
  number: '04',
  label: 'SPEKTRUM',
  title: 'Spektrum Analizörü',
  subtitle: 'Sinyalin frekans alanındaki haritası: RBW, DANL, ortalama ve faz gürültüsü.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: 'spectrum',
  labLabel: 'Spektrum Analizörü',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Frekans Alanına Bakmak',
      narration: `Osiloskop sinyali zamana karşı çizerken, spektrum analizörü genliği frekansa karşı çizer. Klasik bir süpürücü analizör, giriş sinyalini yerel osilatörle karıştırıp ara frekansta dar bir süzgeçten geçirir ve bu süzgeci merkez frekans etrafındaki bant genişliği boyunca tarar. Ekranda gördüğünüz her nokta, o frekanstaki gücün logaritmik ölçeğidir. Merkez frekans, bant genişliği, referans seviye ve çözünürlük bant genişliği okumanın anahtarıdır. Bir gigahertz merkezde on megahertzlik bir aralığa baktığınızda iki yakın tonu, gürültü tabanını ve harmonikleri aynı ekranda görebilirsiniz. Spektrum, osiloskobun göremediği frekans içeriğini ortaya serer. Osiloskop ile spektrum analizörü aynı sinyalin iki farklı yüzünü gösterir.`,
    },
    {
      id: 'ch04-s2',
      title: 'RBW, VBW ve Tarama Süresi',
      narration: `İki yakın tonu ayırt edebilmek çözünürlük bant genişliğine, yani RBW’ye bağlıdır. RBW, ara frekans süzgecinin genişliğidir; birbirine 25 kilohertz uzaklıktaki iki ton, 10 kilohertzlik RBW ile ayrı iki tepe olarak görünürken 50 kilohertzlik RBW ile tek bir tepeye birleşir. RBW küçüldükçe gürültü tabanı düşer ama tarama süresi uzar. Tarama süresi yaklaşık olarak span bölü RBW karesi çarpı 2,5 gibi bir sabitle hesaplanır; bu sabitle on megahertzlik span ve 10 kilohertzlik RBW 0,25 saniyede taranırken 1 kilohertzlik RBW 25 saniye sürer. Video bant genişliği VBW ise ekrandaki gürültünün ne kadar dalgalanacağını belirler, frekans çözünürlüğünü değiştirmez. Ölçüm süresini kısaltmak için spanı daraltmak da etkili bir yoldur.`,
    },
    {
      id: 'ch04-s3',
      title: 'DANL ve Gürültü Tabanı',
      narration: `Spektrum analizörünün en önemli sınırı kendi gürültüsüdür. Görüntülenen ortalama gürültü seviyesi, yani DANL, eksi 174 dBm bölü hertz termal gürültü yoğunluğuna gürültü figürü ve 10 log RBW eklenerek bulunur. Gürültü figürü 10 desibel olan bir analizörde 10 kilohertzlik RBW için taban eksi 124 dBm’dir; RBW 1 kilohertze inince taban 10 desibel daha aşağı, eksi 134 dBm’ye düşer. Giriş zayıflandırıcının her desibeli ekrandaki gürültüyü yukarı kaldırır. Ön yükselteç küçük sinyalleri gürültünün içinden çıkarır ama büyük sinyalde bozulmayı artırır. Bu nedenle zayıflandırıcı, ön yükselteç ve RBW dengesi doğru kurulmalıdır. Düşük gürültülü ön yükselteç, zayıf sinyallerin görünmesini sağlar.`,
    },
    {
      id: 'ch04-s4',
      title: 'Ortalama ve Gürültüyü Evcilleştirmek',
      narration: `Gürültü rastgele olduğu için tek bir taramada tırtıklı bir iz görürsünüz. İz ortalaması, art arda gelen taramaların gücünü ortalayarak bu tırtıkları azaltır. Yüz taramalık ortalama, gürültü dalgalanmasının standart sapmasını karekök yüz, yani on kat düşürür; logaritmik görüntüde bu belirgin biçimde daha pürüzsüz bir çizgi demektir. Ancak dikkat: ortalama gürültü tabanının ortalama seviyesini aşağı çekmez; yalnızca görünen dalgalanmayı azaltır. Dedektör seçimi de sonucu değiştirir: örnekleme dedektörü anlık değeri alır, tepe dedektörü kısa süreli sivri tepeleri yakalar, RMS dedektörü gücü doğru ortalama için en uygun seçenektir. Ortalama süresini ölçümün ihtiyacına göre seçmek gerekir. Hızlı değişen sinyallerde ortalama süresini kısa tutmak gerekir.`,
    },
    {
      id: 'ch04-s5',
      title: 'Harmonikler ve Faz Gürültüsü',
      narration: `Bir sinyal üretecinin veya yükseltecin kalitesi yalnızca taşıyıcı gücüyle ölçülmez. Taşıyıcı bir gigahertzte sıfır dBm ise ikinci harmonik iki gigahertzte eksi 40 dBm, yani eksi 40 dBc olabilir; üçüncü harmonik ise eksi 50 dBc’de kalır. Harmoniklerin taşıyıcıya göre toplam bozulması, yani THD, yaklaşık yüzde 1,05 eder. En büyük istenmeyen tepe ile taşıyıcı arasındaki fark spur-free dinamik aralığı verir; burada 40 desibel. Taşıyıcının iki yanında ise faz gürültüsü görülür: 10 kilohertz ofsette eksi 100 dBc bölü hertz gibi bir değer, osilatörün kısa vadeli kararlılığını ve komşu kanallara sızabilecek gürültüyü anlatır. Spektrumun etekleri, bir sistemin gerçek kalitesini ele verir. Faz gürültüsü eğrisi, osilatörün kalitesini frekans ofsetine göre anlatır.`,
    },
  ],
  quiz: [
    {
      q: 'Gürültü figürü 10 dB olan bir spektrum analizöründe 1 kHz RBW ile görüntülenen ortalama gürültü tabanı (DANL) yaklaşık kaç dBm’dir?',
      options: ['−104 dBm', '−124 dBm', '−134 dBm', '−144 dBm'],
      answer: 2,
      explain: 'DANL ≈ −174 dBm/Hz + NF + 10·log10(RBW). 1 kHz için 10·log10(1000) = 30 dB; −174 + 10 + 30 = −134 dBm. 10 kHz RBW’de ise 40 dB eklenir ve −124 dBm bulunur.',
    },
    {
      q: '10 MHz spanı 1 kHz RBW ile taramak, 10 kHz RBW ile taramaya kıyasla tarama süresini kaç kat uzatır? (ST ≈ k·span/RBW²)',
      options: ['10 kat', '100 kat', '2 kat', '1000 kat'],
      answer: 1,
      explain: 'Tarama süresi RBW’nin karesiyle ters orantılıdır. RBW 10 kHz’den 1 kHz’e, yani 1/10’una indiğinde süre 10² = 100 kat artar: 10 MHz span için 10 kHz RBW’de ≈ 0,25 s iken 1 kHz RBW’de ≈ 25 s olur.',
    },
  ],
};
