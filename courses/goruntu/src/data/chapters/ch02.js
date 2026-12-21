export default {
  id: 2,
  number: '02',
  label: 'NOKTA İŞLEMLERİ',
  title: 'Noktasal İşlemler ve Histogram',
  subtitle: 'Her pikseli yalnızca kendi değeriyle dönüştürmek: seviye, kontrast, gama ve histogram.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'piksel',
  labLabel: 'Piksel & Histogram Stüdyosu',
  scenes: [
    {
      id: 'ch02-s1',
      title: 'Seviye ve Kontrast',
      narration: `Noktasal işlemlerin en yalın hali, her pikselin yeni değerini yalnızca kendi eski değerinden hesaplar. Doğrusal bir dönüşümde çıkış, girişin bir katsayıyla çarpımı artı bir kaydırmadır. Çarpım kontrastı, kaydırma ise parlaklığı değiştirir. Bu çok basit formül, bir arama tablosuyla yani her giriş değeri için sonucun önceden yazıldığı bir tabloyla da uygulanabilir; böylece görüntü işleme donanımda tek geçişte yapılır. Ancak dikkat: katsayı büyükse parlak pikseller doyuma ulaşıp beyaza kırpılır, koyu pikseller ise siyaha yapışır. Kırpılan bilgi geri getirilemez. Bu yüzden seviye ayarlarını yaparken histogramın iki ucunu da izlemek, sadece görüntünün ortasına bakmamak gerekir.`,
    },
    {
      id: 'ch02-s2',
      title: 'Gama Düzeltme',
      narration: `Gama, basitçe çıkışın girişin bir kuvvetiyle hesaplanmasıdır: değer bölü iki yüz elli beş, gama üssü alınır ve yeniden ölçeklenir. Gama birden küçükse koyu tonlar aydınlanır, gölgelerdeki ayrıntı ortaya çıkar. Gama birden büyükse görüntü koyulaşır ve parlak bölgeler sıkışır. Ekranlarda gama düzeltmesi, hem kodlama hem algılama eğrisini birbirini dengeleyecek biçimde uygulanır. Ancak yanlış gama ile gösterilen bir görüntüde kenarlar yumuşar ya da gölgeler kaba görünür. Bilgisayarlı görüde gama bilinçli bir veri artırma aracıdır: düşük ışıklı güvenlik kameralarında veya tıbbi röntgende koyu bölgeleri görünür kılmak için hafif bir gama düzeltmesi uygulanır. Bu dönüşüm tekildir, yani her piksel bağımsız işlenir ve çok hızlıdır.`,
    },
    {
      id: 'ch02-s3',
      title: 'Histogram Eşitleme',
      narration: `Histogram, bir görüntüde her gri seviyeden kaç piksel bulunduğunu gösteren sayımdır. Bir görüntü düşük kontrastlıysa pikseller histogramın dar bir bölgesine sıkışmıştır. Histogram eşitleme, kümülatif dağılım fonksiyonunu kullanarak her seviyeyi daha geniş bir aralığa yayar. Böylece kullanılan yoğunluk seviyeleri neredeyse tüm aralığa dağılır ve kontrast belirgin biçimde artar. Bu işlem doğrusal değildir; piksellerin sırasını değiştirmez ama aralarındaki farkları yeniden düzenler. Düzgün dağılımlı bir histogram elde etmek her zaman görsel olarak en iyi sonucu vermez: gürültü de güçlenebilir, ten rengi gibi doğal tonlar bozulabilir. Yine de eşitleme, bilimsel görüntülerde ve ön işlemede en sık başvurulan yöntemlerden biridir.`,
    },
    {
      id: 'ch02-s4',
      title: 'CLAHE: Yerel Kontrast',
      narration: `Klasik histogram eşitleme görüntünün tamamını tek bir istatistikle ele alır; oysa bir kumsal fotoğrafında gökyüzü çok parlakken gölgedeki kayalar çok koyu olabilir. Kontrastı sınırlı adaptif histogram eşitleme, kısaca CLAHE, görüntüyü küçük karolara böler ve her karonun histogramını ayrı ayrı eşitler. Gürültünün aşırı güçlenmesini önlemek için histogram tepe noktaları belirlenen bir sınırda kırpılır ve kırpılan kütle tüm seviyelere dağıtılır. Komşu karolar arasındaki geçişlerin görünmemesi için sonuçlar bilineer interpolasyonla birleştirilir. Bu yöntem günümüzde tıbbi görüntülerden termal kameralara, gece görüşünden cilt analizine kadar çok geniş bir uygulama alanında standart haline gelmiştir.`,
    },
  ],
  quiz: [
    {
      q: '8 bitlik bir görüntüye s = 1,5·r + 20 dönüşümü uygulanıyor. Giriş değeri 200 olan bir pikselin çıkışı ne olur?',
      options: ['300', '255 (doyuma kırpılır)', '200', '320'],
      answer: 1,
      explain: '1,5 × 200 + 20 = 320; 8 bit işaretsiz aralığın üst sınırı 255 olduğundan değer 255’e kırpılır. Bu kırpma, parlak bölgelerde ayrıntının kalıcı kaybı demektir.',
    },
    {
      q: 'Histogram eşitlemenin temel amacı ve hesabında kullanılan araç nedir?',
      options: [
        'Görüntüyü bulanıklaştırmak için Gauss çekirdeği',
        'Kontrastı yaymak için kümülatif dağılım fonksiyonunu dönüşüm eğrisi olarak kullanmak',
        'Gürültüyü silmek için medyan filtresi',
        'Renkleri HSV’ye çevirmek için ton formülü',
      ],
      answer: 1,
      explain: 'Eşitleme, normalize kümülatif histogramı (CDF) gri seviye dönüşüm fonksiyonu olarak kullanır; yoğunluklar düzgün dağılıma yaklaşır ve kullanılan seviyeler geniş bir aralığa yayılır.',
    },
  ],
};
