export default {
  id: 3,
  number: '03',
  label: 'GÜVENLİK DEĞERLENDİRMESİ',
  title: 'Güvenlik Değerlendirmesi ve ARP4761',
  subtitle: 'FHA, FTA, FMEA ve ortak neden analiziyle tehlikeleri ölçmek ve güvenlik hedeflerine bağlamak.',
  accent: '#f6b64e',
  accent2: '#ff8f6b',
  lab: 'dal',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Güvenlik Değerlendirme Süreci',
      narration: `Güvenlik, sonradan eklenen bir test değil, tasarımın başından itibaren yürütülen bir değerlendirme sürecidir. ARP4761 ve yirmi üçte yayımlanan güncellemesi ARP4761A, bu sürecin yöntemlerini tanımlar. İlk adım fonksiyonel tehlike değerlendirmesidir: her fonksiyonun hangi arıza durumlarında nasıl bir etki yaratacağı sistematik olarak incelenir. Etkiler felaket, tehlikeli, büyük, küçük ve güvenlik etkisi yok şeklinde sınıflandırılır. Bu sınıflar, uçuş saati başına hedef olasılıklarla ilişkilendirilir: örneğin felaket etkiler için ekstrem derecede uzak, yani yaklaşık on üzeri eksi dokuz mertebesi hedeflenir. Bu sayılar bir garanti değil, güvenlik hedefidir; mimari ve kanıt bu hedefe ulaşmayı göstermelidir. Değerlendirme uçak seviyesinden başlar, sistem ve ekipman seviyesine iner ve tasarım olgunlaştıkça tekrar tekrar güncellenir. Yani güvenlik değerlendirmesi tek seferlik bir belge değil, tasarımla birlikte yaşayan bir süreçtir.`,
    },
    {
      id: 'ch03-s2',
      title: 'FHA ve FTA: Tehlikeden Ağaca',
      narration: `Fonksiyonel tehlike değerlendirmesi, neyin yanlış gidebileceğini ve bunun etkisini tanımlar. Ardından hata ağacı analizi devreye girer ve istenmeyen tepe olayını mantık kapılarıyla daha küçük olaylara ayırır. Bir VE kapısında tüm alt olayların birlikte gerçekleşmesi gerekir; bağımsız olasılıklar çarpılır. Örneğin her biri yüz binde bir arızalanan iki bağımsız kanalın birlikte arızalanma olasılığı on üzeri eksi on olur ve felaket hedefinin altında kalır. Bir VEYA kapısında ise olasılıklar toplanır. Ancak denklem yalnızca bağımsızlık varsayımı doğruysa anlamlıdır. Ortak bir sebep, iki kanalı aynı anda devre dışı bırakırsa güzel görünen çarpım çöker. Bu yüzden hata ağacı tek başına bir inanç belgesi değil, her kapının altında yatan varsayımları görünür kılan bir sorgulama aracıdır.`,
    },
    {
      id: 'ch03-s3',
      title: 'FMEA, FMES ve CCA',
      narration: `Hata ağacı tepe olaydan aşağı inerken, hata modu ve etki analizi parçadan yukarı doğru ilerler. Her bileşenin olası arıza modları, bunların yerel ve sistem seviyesindeki etkileri ve tespit yöntemleri tablo halinde toplanır; özeti hata modu etki özeti olarak kullanılır. Ortak neden analizi ise yedekliliğin gerçekten bağımsız olup olmadığını sorgular. Bölgesel güvenlik analizi aynı bölgedeki tehlikeleri, özel risk analizi yıldırım, kuş çarpması, lastik patlaması gibi dış etkenleri, ortak mod analizi ise aynı hatayı paylaşan tasarım veya üretim özelliklerini inceler. DO-160G kalifikasyonu da bu bağımsızlık iddiasının çevresel kanıtlarından biridir; iki yedek kanal aynı sıcaklık veya titreşim sınırının ötesine geçerse ikisi birden arızalanabilir. Bu nedenle ortak neden analizi, tablolardan çok mimariyi ve sahayı düşünmeyi gerektirir.`,
    },
    {
      id: 'ch03-s4',
      title: 'Güvenlik Hedefinden DAL’a',
      narration: `Güvenlik değerlendirmesinin çıktısı bir rapor olmaktan öte geliştirme ekibinin çalışma sözleşmesidir. Hata ağacındaki kesim kümeleri, hangi tek arızaların ve hangi birleşimlerin kabul edilemez olduğunu gösterir. Buradan sistem güvenlik gereksinimleri, tasarım kısıtları ve bağımsızlık gereksinimleri doğar. ARP4754A süreci bu hedefleri FDAL ve IDAL seviyelerine dönüştürür; DO-178C yazılım, DO-254 donanım için gerekli kanıtın derinliğini belirler. İyi bir güvenlik mühendisi yalnızca olasılık hesaplamaz; bir arızanın gerçekten bağımsız mı yoksa ortak bir kaynağa mı bağlı olduğunu sürekli sorgular. Güvenlik hedefleri tamamlandığında bunların tasarım gereksinimlerine, testlere ve bakım talimatlarına kadar izlenmesi gerekir. Laboratuvarda arıza etkisi ve olasılık sınıfını seçerek DAL ve kanıt düzeyini kendiniz belirleyeceksiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Bir hata ağacında VE kapısıyla birleştirilen, birbirinden bağımsız iki kanalın arıza olasılığı her biri 10⁻⁵ / uçuş saati ise tepe olay olasılığı nedir?',
      options: ['2 × 10⁻⁵', '10⁻¹⁰', '10⁻⁵', '10⁻²⁵'],
      answer: 1,
      explain: 'VE kapısında bağımsız olayların olasılıkları çarpılır: 10⁻⁵ × 10⁻⁵ = 10⁻¹⁰ / uçuş saati. Bu, felaket etki için 10⁻⁹ hedefinin altındadır; ancak bağımsızlık varsayımı ortak neden analiziyle doğrulanmalıdır.',
    },
    {
      q: 'Ortak neden analizinde (CCA) “bölgesel güvenlik analizi” (ZSA) neyi inceler?',
      options: [
        'Yalnızca yazılım kaynak kodundaki kalıtım hatalarını',
        'Aynı uçak bölgesinde bulunan sistem ve bileşenler arasındaki fiziksel etkileşimleri, çevre koşullarını ve olası ortak tehlikeleri',
        'Tedarikçi şirketlerin mali durumunu',
        'Pilotların eğitim kayıtlarını',
      ],
      answer: 1,
      explain: 'ZSA, aynı bölgede yer alan ekipmanların sıcaklık, titreşim, yangın, sıvı sızıntısı, kablaj hasarı gibi ortak tehditlerini değerlendirir. Böylece yedekli kanalların aynı olaydan birlikte etkilenmesi önlenir.',
    },
  ],
};
