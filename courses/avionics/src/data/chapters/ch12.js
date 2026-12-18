export default {
  id: 12,
  number: '12',
  label: 'FİNAL',
  title: 'Sahadan Dersler, Kontrol Listeleri, Ustalık',
  subtitle: 'On altın kural, kazalardan öğrenilenler, uygulamalı saha kontrol listeleri ve kablaj mühendisliğinde ustalık yolu.',
  accent: '#facc15',
  accent2: '#38bdf8',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'On Altın Kural',
      narration: `Uzun yolculuğun sonunda, tüm bildiklerimizi on altın kurala indirebiliriz. Bir: konnektörü ve arka kapağı ortama göre seç; en küçük olan değil, doğrulanmış olan kazanır. İki: krimpi yalnızca kalibre edilmiş alet ve doğru pozisyonerle yap. Üç: çekme testi ve görsel denetimi atlama; krimpin görünmeyen kısmı kanıt ister. Dört: ekranı pime değil, üç yüz altmış derece arka kapağa bağla. Beş: bükülme yarıçapını, demet çapını ve kenet aralığını hesaba kat. Altı: güç, sinyal, RF ve piroteknik hatları ayır. Yedi: gerilim düşümünü, yükseklik ve demet deratingini unutma. Sekiz: her tel ve konnektör okunabilir, kalıcı ve doğru etiketlensin. Dokuz: testi ve kaydı üretimin parçası say. On: değişikliği belgele; kayıt dışı onarım güvenilirliğin sonudur. Bu on kural, bir telin ucundan görevin başarısına uzanan yolun özetidir.`,
    },
    {
      id: 'ch12-s2',
      title: 'Kazadan Öğrenmek',
      narration: `Havacılık, hatalarını çoğu zaman ağır bedellerle öğrenmiş bir sektördür. Bin dokuz yüz altmış yedide Apollo bir kapsülünde çıkan yangın, saf oksijen ortamında elektriksel bir kıvılcımın kablaj ve yanıcı malzemelerle nasıl hızla büyüdüğünü gösterdi; sonrasında kablo güzergâhları, malzeme seçimi ve kapsül tasarımı kökten değişti. Bin dokuz yüz doksan altıda TWA sekiz yüz uçağının yakıt tankındaki patlamada, NTSB soruşturması patlamanın kaynağı olarak tank içindeki buharı işaret etti ve elektriksel bir kıvılcımın yakıt göstergesi kablajından kaynaklanabileceğini değerlendirdi; kablo ayrımı, yakıt tankı güvenliği ve arızaların yayılmasını önleme kuralları yenilendi. Bin dokuz yüz doksan sekizde Swissair yüz on birin Atlantik'e düşmesine yol açan yangında, kokpit üstü alandaki eğlence sistemi kablolarında ark izleri bulundu; tesisatın onaysız değişiklikleri, yanıcı yalıtım malzemeleri ve sertifikasyon boşlukları gündeme geldi. Bu üç vaka, kablajın görünmeyen bir ayrıntı değil, güvenliğin merkezi olduğunu gösterir. Ders aynıdır: malzeme, güzergâh, montaj, test ve konfigürasyon bir bütündür.`,
    },
    {
      id: 'ch12-s3',
      title: 'Saha Kontrol Listeleri',
      narration: `Teoriyi sahada işe yarar hale getiren şey, tekrarlanabilir kontrol listeleridir. Tasarım kapısında sinyal türlerini, akım ve gerilim düşümünü, ortam sıcaklığını, titreşim bölgesini, konnektör ve arka kapak seçimini, ayırma ve bükülme yarıçapını gözden geçiririz. Gelen malzeme kapısında lot numarası, sertifika, yalıtım malzemesi, sıcaklık sınıfı ve depolama koşullarını kontrol ederiz. Montaj kapısında soyulma boyu, krimp ayarı, tel telleri, ekran bağlantısı, tork, etiket ve takım sayımına bakarız. Test kapısında süreklilik, izolasyon, dielektrik dayanım, ekran direnci, TDR ve varsa sinyal kalitesi ölçümlerini doğrularız. Uçuş öncesi kapıda ise konfigürasyon, FOD, ağırlık, emniyet kilidi, belge ve fiziksel hasar kontrolü yapılır. Ansiklopedi içindeki Saha Rehberi sekmesinde bu listeleri işaretleyerek ilerleyebilir ve kişisel kontrol listenizi tarayıcınızda saklayabilirsiniz.`,
    },
    {
      id: 'ch12-s4',
      title: 'Ustalık Yolu',
      narration: `Kablaj ve konnektör mühendisliği, tek bir meslek değil, birbirine bağlı uzmanlıklardan oluşan bir kariyer alanıdır. Harness tasarım mühendisi şemayı ve güzergâhı tasarlar; üretim mühendisi formboard, takım ve prosesi kurar; kalite mühendisi krimp, lehim ve denetim süreçlerini yönetir; sertifikasyon ve hava elverişliliği uzmanı düzenlemelere uyumu kanıtlar; uzay projelerinde ürün güvencesi ve malzeme mühendisliği devreye girer. IPC/WHMA-A-620 eğitimleri, NASA işçilik standartları, AS9100 ve AS9102 bilgisi, ESD ve lehim krimp sertifikaları bu yolda değerli adımlardır. Ama en önemli nitelik, ayrıntıya duyulan saygıdır: kimsenin görmediği bir krimp, bir etiket ya da bir kayıt, görevin kaderini belirleyebilir. Unutmayın: güvenilirlik telde değil, o teli doğru yapan ellerde ve doğru kılan kayıtlarda başlar. Şimdi laboratuvarlara geçin, ölçün, deneyin ve kendi kontrol listenizi oluşturun.`,
    },
  ],
  quiz: [
    {
      q: 'Aşağıdakilerden hangisi "on altın kural" arasında yer almaz?',
      options: [
        'Ekranı 360° arka kapağa bağlamak',
        'Krimpi kalibre edilmiş alet ve doğru pozisyonerle yapmak',
        'Gerilim düşümünü ve demet/irtifa deratingini hesaplamak',
        'Titreşimli bir bölgede demeti mümkün olduğunca gevşek ve seyrek kenetlemek',
      ],
      answer: 3,
      explain: 'Titreşimli bölgelerde demet yeterli sıklıkta ve doğru kenetlerle desteklenmelidir; seyrek/gevşek kenetleme chafing ve yorulmayı artırır.',
    },
    {
      q: 'TWA 800 ve Swissair 111 vakalarından çıkarılacak ortak kablaj dersi hangisidir?',
      options: [
        'Kablaj yalnızca bakımın değil, tasarım, güzergâh, malzeme, sertifikasyon ve konfigürasyonun bütünsel bir parçasıdır',
        'Yalıtım malzemesi seçimi önemsizdir',
        'Yangın riski yalnızca motor bölgesindedir',
        'Eğlence sistemleri her zaman uçuş kritiktir',
      ],
      answer: 0,
      explain: 'Her iki soruşturma da elektriksel arkların, tesisat güzergâhı ve malzeme seçiminin, onay/sertifikasyon süreçlerinin ve bakım kayıtlarının güvenlik açısından ne kadar kritik olduğunu gösterdi.',
    },
  ],
};
