export default {
  id: 11,
  number: '11',
  label: 'PLATFORMLAR',
  title: 'Platformlar ve Sistemler',
  subtitle: 'Havada, denizde, karada ve uzayda elektronik harp mimarileri; açık kaynak sistem örnekleri.',
  accent: '#ff5d73',
  accent2: '#ffb347',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Havadan EH: Savaş Uçakları ve Destek Uçakları',
      narration: `Elektronik harp havada farklı katmanlarda yaşar. Savaş uçakları kendilerini korumak için radar ikaz alıcısı, karıştırıcı ve chaff ile flare taşır. Özel donanımlı elektronik taarruz uçakları ise daha güçlü karıştırıcılar ve geniş bantlı alıcılarla paketlerin önünü açar. Havadan erken uyarı ve kontrol uçakları geniş bir bölgeyi tarayan radarıyla hava resmini kurar ve komuta kontrol sağlar. Bu platformların hiçbiri tek başına çalışmaz; veri bağlantıları ve ortak spektrum yönetimiyle birbirine bağlanır. Fotoğraflarda gördüğümüz uçaklar, bu görev mimarisinin yalnızca görünen yüzleridir. Görev planlamasında her platformun anten kapsaması ve frekans kullanımı birbirine göre düzenlenir. Veri bağlantıları karıştırılabilir veya kesilebilir; bu yüzden yedeklilik önemlidir. Görev komutanı spektrum resmini bütün olarak görür.`,
    },
    {
      id: 'ch11-s2',
      title: 'Denizde EH: Gemiler ve Kıyı',
      narration: `Bir savaş gemisi yüzen bir sensör ve elektronik harp düğümüdür. Direklerdeki ESM antenleri çevredeki yayınları dinlerken, faz dizili radarlar hava ve deniz yüzeyini tarar; chaff ve decoy lançerleri gelen füzeleri şaşırtmak için hazır bekler. Geminin büyük metal yapısı radar kesitini artırır; bu yüzden gemilerde soğurucu malzeme, şekillendirme ve yayın yönetimi birlikte kullanılır. Kıyı istasyonları ise denizden gelen düşük uçan hedefleri erken görmek için ufuk ötesi ve kıyı radar ağlarından yararlanır. Deniz ortamında çok yollu yansıma ve yüzey yankıları, kara ortamına göre daha karmaşık bir elektromanyetik manzara oluşturur. Bu nedenle denizde yanlış alarm oranını düşürmek ayrı bir mühendislik başlığıdır.`,
    },
    {
      id: 'ch11-s3',
      title: 'Karada EH: Seyyar ve Sabit Sistemler',
      narration: `Karada elektronik harp, sabit radarlar, seyyar karıştırıcılar ve pasif dinleme istasyonları arasında bir ağ olarak kurulur. Yüksek bir tepenin üzerindeki radar ufuk çizgisini genişletir; seyyar bir ESM aracı ise sessizce dinleyerek yayınların haritasını çıkarır. Karıştırma için yüksek güç ve büyük antenler gerekebilir; bu da araç boyutunu ve ısı yönetimini sınırlar. Dağınık, ağ bağlantılı sensörler tek bir güçlü sisteme göre daha dayanıklıdır, çünkü bir düğüm kaybedilse bile resmin bir kısmı ayakta kalır. Ancak koordinasyon ve zaman senkronizasyonu giderek daha kritik hale gelir. Ağın gecikmesi ve veri bağının güvenilirliği, karar kalitesini doğrudan etkiler. Seyyar sistemler hızla konuşlanabilir ama güç ve anten boyutu sınırlıdır.`,
    },
    {
      id: 'ch11-s4',
      title: 'Uzaydan EH: Uydular ve GNSS',
      narration: `Uzay, elektronik harp için geniş bir görüş alanı sunar. Uydular geniş bölgeleri kapsayan haberleşme, seyrüsefer ve istihbarat hizmetleri sağlar; öte yandan uzaydan yapılan dinleme ve yayın da spektrum mücadelesinin parçasıdır. Sivil hayatta en çok hissedilen konu uydu seyrüsefer sistemleridir. GNSS sinyalleri dünya yüzeyine çok zayıf ulaşır ve bu yüzden karıştırmaya veya sahte sinyalle aldatmaya karşı hassastır. Havacılık, denizcilik, elektrik şebekeleri ve bankalar zamanı bu sinyallerden alır. Bu yüzden modern tartışma yalnızca askeri değil, sivil dayanıklılık ve yedek konumlandırma sistemleri etrafında da döner. Alıcı tarafında anten tasarımı, çoklu frekans ve bütünlük denetimi korumanın parçalarıdır. Uzay hava sahası da uluslararası koordinasyon gerektirir. Spektrum paylaşımı burada da temel sorudur.`,
    },
  ],
  quiz: [
    {
      q: 'Havadan erken uyarı ve kontrol (AEW&C) uçaklarının elektronik harp ekosistemindeki temel rolü nedir?',
      options: [
        'Geniş alanı tarayan güçlü radarı ve veri bağlantılarıyla hava resmini kurup komuta kontrol sağlamak',
        'Yalnızca kendi kendini koruyacak kadar küçük bir karıştırıcı taşımak',
        'Uydular arasında lazer haberleşmesi kurmak',
        'Sivil hava trafiğini yönetmek için GNSS sinyali yaymak',
      ],
      answer: 0,
      explain: 'AEW&C uçakları yüksekten geniş bir alanı tarayan radar, geniş bantlı pasif sensörler ve güçlü veri bağlarıyla hava resmini oluşturur; paketlere erken uyarı ve komuta kontrol sağlar.',
    },
    {
      q: 'Sivil GNSS sinyalleri neden karıştırmaya ve aldatmaya karşı özellikle hassastır?',
      options: [
        'Uydular çok yüksek güçle yayın yaptığı için alıcılar doyuma girer',
        'Sinyaller yeryüzüne çok zayıf ulaşır (alıcı gürültü tabanına yakın), bu yüzden düşük güçlü yerel girişim bile alıcıyı etkileyebilir',
        'GNSS sinyalleri yalnızca gece yayınlanır',
        'Alıcılar hiçbir zaman birden fazla uydu göremez',
      ],
      answer: 1,
      explain: 'Uydudan gelen güç, uzun mesafe ve sınırlı uydu gücü nedeniyle yeryüzünde çok düşük seviyededir. Bu nedenle görece düşük güçlü bir yerel karıştırıcı bile alıcının kilitlenmesini engelleyebilir; sahte sinyal (spoofing) da benzer zayıflık nedeniyle mümkündür.',
    },
  ],
};
