export default {
  id: 9,
  number: '09',
  label: 'ÇOK BANTLI GÖRÜNTÜLEME',
  title: 'Renk ve Çok Bantlı Görüntüler',
  subtitle: 'Renk uzayları, çok spektral ve hiperspektral küpler, termal kameralar ve NDVI.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Renk Uzayları: RGB, YCbCr, Lab',
      narration: `Renk, ışığın dalga boyu dağılımının gözde bıraktığı algıdır; sayısal olarak temsil etmenin ise tek bir doğru yolu yoktur. RGB, ekranların ve sensörlerin doğal uzayıdır ama kanallar arasında güçlü korelasyon vardır ve algısal olarak düzgün değildir. YCbCr, parlaklığı renk farkı kanallarından ayırır; JPEG ve video sıkıştırmada renk bilgisini alt örnekleyerek gözün daha az seçtiği ayrıntıları atmamızı sağlar. CIE Lab ise insan algısına yaklaşmak üzere tasarlanmıştır: L açıklığı, a kırmızı-yeşil eksenini, b sarı-mavi eksenini temsil eder. Lab’de iki renk arasındaki Öklid uzaklığı yaklaşık algısal bir fark ölçüsü verir. Bu yüzden renk karşılaştırma, kumaş ve baskı kalite kontrolü gibi işlerde Lab uzayı tercih edilir. Renk uzayı seçimi, hangi soruyu sorduğunuza bağlıdır.`,
    },
    {
      id: 'ch09-s2',
      title: 'Çok Spektral ve Hiperspektral',
      narration: `Renkli fotoğraf bize kırmızı, yeşil ve mavi olmak üzere üç geniş bant verir. Çok spektral uydular ise görünür ışığın ötesine geçerek yakın kızılötesi, kısa dalga kızılötesi ve termal bantları da kaydeder. Örneğin Landsat sekiz optik ve iki termal bant kullanırken, Sentinel iki on üç bantla on, yirmi ve altmış metre çözünürlük sunar. Hiperspektral sensörler ise yüzlerce dar banda ayırır; ortaya çıkan veri, iki uzay boyutu ve bir dalga boyu boyutundan oluşan bir küptür. Bu küpün her pikselinde bir yansıma spektrumu vardır ve bu parmak izi sayesinde mineraller, bitki türleri, su kalitesi ve kimyasal maddeler ayırt edilebilir. Ancak bant sayısı arttıkça veri hacmi ve boyut laneti problemi de büyür; temel bileşenler analizi gibi indirgeme yöntemleri devreye girer.`,
    },
    {
      id: 'ch09-s3',
      title: 'Termal Kamera',
      narration: `Her cisim sıcaklığına bağlı olarak elektromanyetik ışıma yapar. Wien yasasına göre cismin sıcaklığı arttıkça ışımanın tepe yaptığı dalga boyu kısalır; oda sıcaklığındaki bir cisim için bu tepe yaklaşık on mikrometredir, yani kızılötesi bölgede. Stefan-Boltzmann yasası ise toplam ışıma gücünün sıcaklığın dördüncü kuvvetiyle arttığını söyler. Termal kameralar genellikle sekiz ile on dört mikrometre arasındaki uzun dalga kızılötesi ışımayı ölçer ve bunu yanlış renklerle görünür bir görüntüye çevirir. Ölçülen parlaklık yalnızca sıcaklığa değil, yüzeyin yayma katsayısına ve yansıttığı çevre ışığına da bağlıdır; bu yüzden termal ölçüm kalibrasyon ister. Buna rağmen termal görüntüleme bina yalıtımından elektronik arıza tespitine ve tıbbi taramaya kadar geniş bir alanda kullanılır.`,
    },
    {
      id: 'ch09-s4',
      title: 'NDVI ve Uydu İndeksleri',
      narration: `Uydu görüntülerinin en güçlü yanı, bant kombinasyonlarından anlamlı indeksler üretmektir. Bunların en ünlüsü Normalleştirilmiş Fark Bitki Örtüsü İndeksi, kısaca NDVI'dır. Sağlıklı bitkiler kırmızı ışığı fotosentez için soğurur, yakın kızılötesi ışığı ise yaprak hücreleri nedeniyle güçlü biçimde yansıtır. NDVI, yakın kızılötesi eksi kırmızı bölü yakın kızılötesi artı kırmızı olarak tanımlanır. Değer eksi bir ile artı bir arasında değişir; su ve bulut negatif, çıplak toprak sıfıra yakın, sağlıklı bitki örtüsü ise sıfır virgül üç ile sıfır virgül sekiz arasında değerler alır. İndeksin normalize edilmiş olması ışık ve gölge farklarının etkisini kısmen azaltır. Benzer mantıkla su indeksleri, yanmış alan indeksleri ve kentsel alan indeksleri de üretilir; NDVI tarımdan kuraklık takibine kadar geniş bir alanda kullanılır.`,
    },
  ],
  quiz: [
    {
      q: 'NDVI = (NIR − Kırmızı) / (NIR + Kırmızı) indeksinde sağlıklı bitki örtüsü neden yüksek değer verir?',
      options: [
        'Kırmızı ışığı güçlü yansıtıp yakın kızılötesini soğurduğu için',
        'Kırmızı ışığı soğurup yakın kızılötesini güçlü yansıttığı için',
        'Her iki bandı eşit oranda yansıttığı için',
        'Yalnızca termal bantta ışıma yaptığı için',
      ],
      answer: 1,
      explain: 'Klorofil kırmızıyı soğurur; yaprak iç yapısı yakın kızılötesini yansıtır. Bu nedenle NIR − Kırmızı pozitif, payda pozitif olur ve NDVI 0,3–0,8 aralığına çıkar.',
    },
    {
      q: 'Oda sıcaklığındaki (≈300 K) bir cismin termal ışıma tepe dalga boyu Wien yasasıyla yaklaşık kaçtır?',
      options: ['0,5 µm (görünür)', '2 µm (kısa dalga kızılötesi)', '10 µm (uzun dalga kızılötesi)', '100 µm'],
      answer: 2,
      explain: 'λ_maks = b/T = 2,898×10⁻³ / 300 ≈ 9,66×10⁻⁶ m ≈ 9,7 µm. Bu yüzden termal kameralar 8–14 µm bandında çalışır.',
    },
  ],
};
