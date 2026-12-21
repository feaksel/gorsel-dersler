export default {
  id: 10,
  number: '10',
  label: 'KONFİGÜRASYON',
  title: 'Konfigürasyon ve Veri Yönetimi',
  subtitle: 'Baseline, değişiklik kontrolü, problem raporları ve izlenebilirlik matrisiyle kanıtı yönetmek.',
  accent: '#d6c7a1',
  accent2: '#8ab4ff',
  lab: 'traceability',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Baseline ve Konfigürasyon Kimliği',
      narration: `Sertifikasyonun en sık hafife alınan sorusu şudur: Hangi sürümden bahsediyoruz? Bir gereksinim, bir tasarım çizimi, bir kaynak dosyası, bir test prosedürü ve onların sonuçları birbirine karışmadan yönetilmelidir. Konfigürasyon yönetimi bu verileri kimliklendirir, sürümler ve değişiklikler arasındaki farkı kaydeder. Fonksiyonel, tahsis edilmiş ve ürün baseline’ları bir projenin olgunlaşma basamaklarıdır. Bir değişiklik geldiğinde etkisi analiz edilir, onaylanır ve ilgili tüm veriler güncellenir. DO-178C’de yazılım konfigürasyon yönetimi planı, DO-254’te donanım konfigürasyon indeksi bu disiplinin çerçevesini çizer. Konfigürasyon yönetimi yalnızca kaynak kodu değil; gereksinimler, planlar, test prosedürleri, araç ayarları ve üretim verilerini de kapsar. Denetimde “bu kanıt hangi sürüme ait?” sorusuna net cevap veremezseniz, kanıt zinciri daha ilk halkada kopar.`,
    },
    {
      id: 'ch10-s2',
      title: 'İzlenebilirlik Matrisi',
      narration: `İzlenebilirlik matrisi, gereksinimden koda ve testten sonuca uzanan bağlantıların görünür haritasıdır. İleriye doğru izleme her gereksinimin tasarımda, kodda ve testte karşılığını bulduğunu; geriye doğru izleme ise her kod satırının ve her testin bir gereksinime dayandığını gösterir. Ortada bir boşluk varsa üç tür sorun ortaya çıkar: kaynağı olmayan yetim kod, test edilmeyen gereksinim veya başarısız bir testin kapatılmamış sonucu. DO-178C A, B ve C seviyelerinde iki yönlü izlenebilirlik ister; D seviyesinde kapsam daha sınırlıdır. Matris yalnızca denetim için değil, bir gereksinim değiştiğinde hangi testlerin yeniden çalışacağını bulmak için de kullanılır. Laboratuvarda bir matrisin bağlantılarını koparacak ve kopuk halkaları kendiniz onaracaksınız.`,
    },
    {
      id: 'ch10-s3',
      title: 'Problem Raporları ve Değişiklik',
      narration: `Her ciddi projede hata bulunur; önemli olan hatanın nasıl kayıt altına alındığı ve kapatıldığıdır. Bir problem raporu açıldığında etkisi, kök nedeni, düzeltme planı ve doğrulama yöntemi tanımlanır. Düzeltme yapıldıktan sonra yalnızca o hata değil, değişikliğin etkilediği diğer gereksinim ve testler de regresyon testinden geçirilir. Değişiklik etki analizi; yazılım, donanım, veri, arayüz ve sertifikasyon belgeleri üzerindeki sonuçları görünür kılar. Sürüm kayması sinsi bir tehlikedir: derleyici, kütüphane veya IP çekirdeği güncellendiğinde eski test sonuçları artık aynı ürünü temsil etmeyebilir. Bu yüzden araç sürümleri ve ayarları da konfigürasyon kaydına girer. Değişiklik kontrolü, hızı engellemek için değil, hangi kanıtın geçerli kaldığını bilmek içindir.`,
    },
    {
      id: 'ch10-s4',
      title: 'Yeniden Üretilebilirlik ve Kanıt',
      narration: `İyi bir sertifikasyon dosyası, yıllar sonra başka bir mühendislik ekibi tarafından açıldığında anlaşılabilir olmalıdır. Bunun için ürün baseline’ından yeni bir yapı oluşturulabilmeli, kullanılan tüm araçlar ve sürümleri kayıtlı olmalı, testler aynı koşullarla tekrarlanabilmelidir. Yaşam döngüsü verileri; planlar, gereksinimler, tasarım, kod, test sonuçları, problem raporları, uygunluk özetleri ve konfigürasyon indekslerini içerir. Uçuş sonrası bir arıza incelenirken de aynı kayıtlar kullanılır: hangi donanım ve yazılım sürümü uçuyordu, hangi testler yapılmıştı? Dijital iplik olarak adlandırılan uçtan uca izleme, bu soruların cevabını saniyeler içinde bulmayı hedefler. Kanıt, bir klasörde duran kâğıt değil, yaşayan ve izlenebilir bir kayıttır. Görselde bir baseline’ın üretim hattından sahaya kadar izini süreceksiniz.`,
    },
  ],
  quiz: [
    {
      q: 'İzlenebilirlik matrisinde “yetim kod” (orphan code) ne anlama gelir?',
      options: [
        'Test edilmiş ancak henüz belgelenmemiş kod',
        'Hiçbir gereksinime kadar izlenemeyen, yani neden var olduğu gösterilemeyen kod',
        'Başka bir projeden kopyalanmış kod',
        'Yalnızca derleyicinin ürettiği nesne kodu',
      ],
      answer: 1,
      explain: 'Geriye doğru izleme, her kod parçasının en az bir gereksinime bağlanmasını ister. Bir gereksinime kadar izlenemeyen kod “yetim kod”dur; istenmeyen işlevsellik veya doğrulanmamış davranış riski taşır.',
    },
    {
      q: 'Bir yazılım düzeltmesinden sonra yalnızca değişen satırın test edilmesi neden genellikle yeterli değildir?',
      options: [
        'Çünkü testler her zaman rastgele seçilir.',
        'Çünkü değişiklik, ilgili gereksinimleri, arayüzleri ve başka davranışları etkileyebilir; etki analizine dayalı regresyon testleri gerekir.',
        'Çünkü sertifikasyon otoritesi tüm testleri her seferinde baştan yazmayı zorunlu kılar.',
        'Çünkü derleyici eski testleri silebilir.',
      ],
      answer: 1,
      explain: 'Değişiklik etki analizi, düzeltmenin dokunduğu gereksinim ve arayüzlerle birlikte dolaylı etkileri de belirler. Regresyon testleri bu etkilenen kapsamı doğrular; aksi hâlde düzeltme yeni bir gerileme yaratabilir.',
    },
  ],
};
