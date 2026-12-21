export default {
  id: 11,
  number: '11',
  label: 'DERİN ÖĞRENME',
  title: 'Derin Öğrenme Çağı',
  subtitle: 'Piksellerden öğrenilen temsiller: CNN, sınıflandırma, tespit, bölütleme ve temel modeller.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Evrişimli Sinir Ağları',
      narration: `Klasik görüntü işlemede filtreleri biz tasarlarız; derin öğrenmede ise filtreler veriden öğrenilir. Evrişimli sinir ağı, görüntünün üzerinden küçük öğrenilebilir çekirdekler kaydırarak özellik haritaları üretir. İlk katmanlar kenarları ve renk geçişlerini, orta katmanlar dokuları ve parçaları, derin katmanlar ise nesne bütünlerini temsil eder. Havuzlama katmanları çözünürlüğü düşürerek hesabı hafifletir ve kaymalara karşı bir miktar değişmezlik kazandırır. Her nöronun gördüğü bölge alıcı alan olarak büyür; derin ağlarda bu alan tüm görüntüyü kapsayabilir. Evrişimin ağırlık paylaşımı sayesinde parametre sayısı makul kalır. Geriye yayılım algoritması, çıkıştaki hatayı katman katman geriye taşıyarak tüm çekirdekleri en iyi yönde günceller; böylece özellik çıkarımı ve sınıflandırma uçtan uca birlikte öğrenilir.`,
    },
    {
      id: 'ch11-s2',
      title: 'Sınıflandırma: AlexNet’ten ResNet’e',
      narration: `Bin dokuz yüz doksanlarda el yazısı rakamları tanıyan LeNet gibi küçük ağlar vardı; ama gerçek fotoğraflarda başarı sınırlıydı. Dönüm noktası, grafik işlemci birimlerinin gücüyle eğitilen büyük veri kümeleri ve derin ağların birleşmesi oldu. Bin dokuz yüz doksan sekizde başlatılan ImageNet yarışmasında, iki bin on ikide AlexNet sekiz katmanı ve büyük veri artırmasıyla en iyi beş hata oranını yüzde on beşe indirdi. Ardından VGG, GoogLeNet ve toplu normalleştirme geldi. İki bin on beşte ResNet, artık bağlantılar sayesinde yüz elli iki katmana kadar derinleşerek hatayı yüzde üç virgül altıya düşürdü. Bu, insan düzeyi performansın aşıldığı kabul edilen eşiğin ötesidir. Artık sınıflandırma omurgaları tıptan uydu analizine tüm alanlara transfer ediliyor.`,
    },
    {
      id: 'ch11-s3',
      title: 'Tespit ve Bölütleme',
      narration: `Bir görüntüde yalnızca ne olduğunu değil, nerede olduğunu da bilmek isteriz. Nesne tespiti, her nesne için bir sınırlayıcı kutu ve sınıf etiketi üretir. İki kutunun örtüşmesini ölçmek için kesişim bölü toplam birim kullanılır; aynı nesne için üretilen fazla kutular maksimum olmayan bastırma ile elenir. İki aşamalı yöntemler önce bölge önerileri üretip sonra sınıflandırırken, YOLO gibi tek aşamalı modeller tespiti tek geçişte yapar ve gerçek zamanlı hıza ulaşır. Bölütleme ise sınırları piksel düzeyine indirir. U-Net, daraltan ve genişleten yolları atlama bağlantılarıyla birleştirerek tıbbi görüntülerde bile az veriyle son derece isabetli maskeler üretir. Mask R-CNN ise tespit ve örnek bölütlemeyi aynı çatıda birleştirir.`,
    },
    {
      id: 'ch11-s4',
      title: 'Veri, Önyargı ve Temel Modeller',
      narration: `Derin öğrenmenin yakıtı etiketli veridir; ancak veri kümeleri masum değildir. Hangi görüntülerin seçildiği, kimlerin etiketlediği ve etiketlerin hangi dağılımı temsil ettiği modelin davranışını doğrudan şekillendirir. Yetersiz çeşitlilik, kısa yollar öğrenmeye ve bazı gruplarda düşük performansa yol açar; bu yüzden veri artırma, dış değerlendirme ve hata analizi hayati önemdedir. İki bin yirmide Vision Transformer, görüntüyü küçük parçalara bölerek dikkat mekanizmasıyla işledi ve ölçekle çok iyi performans verdi. CLIP gibi görüntü-metin modelleri sıfır atışla sınıflandırmayı mümkün kıldı; Segment Anything ise çok çeşitli nesneler için etkileşimli, genel amaçlı maske üretimini getirdi. Bugün temel modeller, klasik görüntü işleme bilgisini tamamen değil, tamamlayıcı bir araç olarak kullanıyor.`,
    },
  ],
  quiz: [
    {
      q: 'İki sınırlayıcı kutu arasındaki örtüşmeyi ölçmek için kullanılan IoU (kesişim bölü toplam birim) değeri neyi ifade eder?',
      options: [
        'Kutuların alanları toplamının görüntü alanına oranını',
        'Kesişim alanının birleşim alanına oranını',
        'Doğru sınıflandırılan piksellerin toplam piksele oranını',
        'Modelin çalışma süresinin hedefe oranını',
      ],
      answer: 1,
      explain: 'IoU = alan(A∩B) / alan(A∪B). 1’e yaklaştıkça kutular örtüşür; tespit değerlendirmesinde pozitif/negatif eşiği olarak kullanılır ve NMS’te düşük IoU’lu kutular elenir.',
    },
    {
      q: 'ResNet mimarisini önceki derin ağlardan ayıran ve yüz elli katmanı eğitilebilir kılan temel fikir nedir?',
      options: [
        'Havuzlama katmanlarını tamamen kaldırması',
        'Artık (residual) bağlantılar sayesinde ağın kimlik eşlemesini kolayca öğrenmesi ve gradyanların geriye akmasının sağlanması',
        'Yalnızca tek bir evrişim katmanı kullanması',
        'Etiketli veriye hiç ihtiyaç duymaması',
      ],
      answer: 1,
      explain: 'ResNet blokları F(x)+x biçimindedir; katmanlar kalan F(x)’i öğrenir. Bu kısayol bağlantıları kaybolan gradyanı azaltır ve çok derin ağların optimizasyonunu kolaylaştırır.',
    },
  ],
};
