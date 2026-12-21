export default {
  id: 8,
  number: '08',
  label: 'BÖLÜTLEME',
  title: 'Segmentasyon',
  subtitle: 'Görüntüyü anlamlı parçalara ayırmak: Otsu, bölge büyütme, watershed ve süperpikseller.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'morfo',
  labLabel: 'Morfoloji & Segmentasyon',
  scenes: [
    {
      id: 'ch08-s1',
      title: 'Eşikleme ve Otsu',
      narration: `Segmentasyonun en basit hali, bir eşik değeri seçip onun altındaki pikselleri arka plan, üstündekileri ön plan saymaktır. Uygun eşiği elle seçmek her görüntüde mümkün olmaz; ışık ve kontrast değişince eşik de kayar. Otsu yöntemi bu sorunu istatistiksel bir ölçütle çözer. Bütün olası eşik değerleri denenir ve her biri için görüntü iki sınıfa ayrılır. Sınıfların ortalamaları arasındaki farkın karesi, sınıf ağırlıklarıyla çarpılarak sınıflar arası varyans hesaplanır. Bu varyansı en büyük yapan eşik otomatik olarak seçilir. Yöntem hızlıdır ve histogram iki belirgin tepe içerdiğinde çok iyi çalışır. Ancak aydınlatma düzensizse ya da nesneler ve arka plan benzer parlaklıktaysa tek bir küresel eşik yetersiz kalır.`,
    },
    {
      id: 'ch08-s2',
      title: 'Bölge Büyütme ve Bağlı Bileşenler',
      narration: `Eşikleme pikselleri tek tek sınıflandırırken bölge büyütme, komşuluğun benzerliğinden yararlanır. Görüntüye birkaç başlangıç noktası, yani tohum yerleştirilir ve her tohum, kendisine komşu olan ve benzerlik ölçütünü sağlayan pikselleri bölgesine katar. Benzerlik ölçütü parlaklık farkı olabilir; renkli görüntülerde ise renk mesafesi ya da doku özellikleri kullanılır. Bu yaklaşım gürültüye karşı daha dayanıklıdır ve nesne sınırlarını daha doğal takip eder. Eşiklenmiş ikili görüntülerde aynı mantık bağlı bileşen etiketleme adını alır: dört ya da sekiz komşulukla birbirine bağlı ön plan pikselleri tek bir nesne olarak etiketlenir. Böylece her nesnenin alanı, çevresi ve merkezi sayılabilir. Tohum seçimi sonucu doğrudan etkiler; fazla tohum bölgeyi parçalarken az tohum birleşmelere yol açar.`,
    },
    {
      id: 'ch08-s3',
      title: 'Watershed ve Mesafe Dönüşümü',
      narration: `Birbirine değen hücreler gibi nesneleri ayırmak, eşiklemenin çözemediği klasik bir problemdir. Watershed yöntemi görüntüyü bir arazi gibi düşünür: parlaklık yüksekliği temsil eder, su alçak bölgelerden başlayarak yükselir ve havzalar birleşmeye başladığında setler inşa edilir. Bu setler nesne sınırlarıdır. Doğrudan gradyan görüntüsü üzerinde uygulandığında aşırı bölütleme eğilimi vardır; bu yüzden pratikte işaretçi tabanlı watershed kullanılır. Önce uzaklık dönüşümü hesaplanır ve her nesnenin merkezi bir işaretçi olarak seçilir; yalnızca bu işaretçilerden başlatılan su yükselir. Böylece değen hücreler veya tanecikler tek tek ayrılabilir. Bu yaklaşım biyomedikal görüntülemede hücre sayımından endüstriyel tanecik analizine kadar yaygın biçimde kullanılır.`,
    },
    {
      id: 'ch08-s4',
      title: 'K-Means ve Süperpikseller',
      narration: `Bazı görüntülerde sınıf sayısını önceden bilmeyiz ya da renk dağılımı birden fazla tepe içerir. K-ortalamalar yani k-means algoritması, pikselleri özellik uzayında k kümeye ayırır. Her küme bir merkezle temsil edilir; her piksel en yakın merkeze atanır, sonra merkezler kümedeki piksellerin ortalaması olarak güncellenir ve yakınsayana kadar bu iki adım yinelenir. Renkli görüntülerde özellik vektörü kırmızı, yeşil ve mavi değerlerdir; Lab uzayı algısal olarak daha uygun olabilir. Süperpikseller ise pikselleri benzer renk ve yakın konumdaki küçük yamalara gruplar. SLIC algoritması k-means'i renk ve konum özellikleri üzerinde çalıştırarak kompakt yamalar üretir. Bu yamalar daha sonra nesne tespiti ve modern segmentasyon modelleri için temel birim olarak kullanılır.`,
    },
  ],
  quiz: [
    {
      q: 'Otsu eşikleme yöntemi hangi eşiği seçer?',
      options: [
        'Histogramın ortalama değerini',
        'Sınıflar arası varyansı en büyük yapan eşiği',
        'Görüntünün en parlak pikselini',
        'Sınıf içi varyansı en büyük yapan eşiği',
      ],
      answer: 1,
      explain: 'Otsu, tüm eşikleri tarar ve ω₀ω₁(μ₀−μ₁)² olarak ifade edilen sınıflar arası varyansı maksimize eden eşiği seçer; bu, toplam varyansın sınıf içi bileşenini en aza indirmeye eşdeğerdir.',
    },
    {
      q: 'Birbirine değen iki hücreyi ayırmak için işaretçi tabanlı watershed kullanılırken işaretçiler genellikle nereden elde edilir?',
      options: [
        'Görüntünün Fourier spektrumundan',
        'Uzaklık dönüşümünün yerel maksimumlarından',
        'Histogramın en düşük değerinden',
        'Renk kanallarının ortalamasından',
      ],
      answer: 1,
      explain: 'İkili maskenin uzaklık dönüşümü her hücrenin merkezinde tepe verir. Bu tepeler işaretçi seçilince watershed taşması yalnızca gerçek nesnelerden başlar ve değen hücreler ayrılır.',
    },
  ],
};
