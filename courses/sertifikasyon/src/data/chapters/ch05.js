export default {
  id: 5,
  number: '05',
  label: 'EKLER VE TEKNOLOJİLER',
  title: 'DO-178C Ekleri',
  subtitle: 'Araç nitelendirme, model tabanlı geliştirme, nesne yönelimli teknoloji ve biçimsel yöntemler.',
  accent: '#b8a5ff',
  accent2: '#6fd6ff',
  lab: null,
  scenes: [
    {
      id: 'ch05-s1',
      title: 'DO-330: Araç Nitelendirme',
      narration: `Bir araç, sertifikasyon sürecinin bir adımını otomatikleştirdiğinde veya ortadan kaldırdığında ve çıktısı başka bir yolla doğrulanmadığında güvenilirliğini kanıtlamak zorundadır; buna araç nitelendirme denir. DO-178C yalnızca nitelendirme gerekip gerekmediğini söyler, ayrıntıyı DO-330 belirler. Üç kriter vardır: Çıktısı uçuş yazılımının parçası olan araç birinci, başka doğrulama faaliyetlerini azaltmak için kullanılan doğrulama aracı ikinci, yalnızca hatayı kaçırabilen doğrulama aracı üçüncü kriterdedir. Seviye ve kritere göre TQL bir ile beş arasında araç nitelendirme seviyesi belirlenir. Derleyici genellikle nitelendirilmez, çünkü nesne kodu gereksinim tabanlı testlerle doğrulanır; ancak kapsama analiz aracı doğrulama kanıtı üretiyorsa genellikle üçüncü kriterde, TQL beş olur. Nitelendirme bir ürün etiketi değil, belirli bir kullanım, seviye ve proje ortamı için yapılan bir kanıtlamadır.`,
    },
    {
      id: 'ch05-s2',
      title: 'DO-331 ve DO-332: Model ve Nesne',
      narration: `DO-331 model tabanlı geliştirme ve doğrulama eki, modelleri gereksinim veya tasarım ifadesi olarak ciddiye alır. Modelden koda izlenebilirlik, modelin doğrulanması ve simülasyon sonuçlarının kanıt olarak nasıl kullanılabileceği açıklanır; model yalnızca çizim değil, yaşam döngüsü verisidir. DO-332 ise nesne yönelimli teknoloji ekiyle kalıtım, çok biçimlilik, sanal çağrılar ve dinamik bellek yönetimi gibi yapıların doğrulama üzerindeki etkisini ele alır. Bu yapılar yasak değildir; ancak davranışlarının izlenebilir, analiz edilebilir ve test edilebilir olması için ek kanıt istenir. Ezberlenmiş bir kodlama kuralı listesi yerine, hangi dil özelliğinin hangi doğrulama zorluğunu doğurduğunu anlamak gerekir. Her iki ek de DO-178C’nin hedeflerini değiştirmez, onları bu teknolojilere uyarlar.`,
    },
    {
      id: 'ch05-s3',
      title: 'DO-333: Biçimsel Yöntemler',
      narration: `DO-333 biçimsel yöntemler eki, matematiksel özellik belirtimi, model denetleme, teorem ispatlama ve soyut yorumlama gibi tekniklerle DO-178C’nin bazı hedeflerinin nasıl karşılanabileceğini veya değiştirilebileceğini tanımlar. Amaç testleri tamamen kaldırmak değil; özellikle karmaşık mantık ve eşzamanlılık hatalarında insan gözünün kaçıracağı durumları sistematik olarak ele almaktır. Biçimsel kanıtın güvenilirliği, kullanılan aracın sesliği ve varsayımların doğruluğu kadar iyidir. Bu nedenle DO-333 çoğu zaman DO-330 ile birlikte düşünülür. Görselde bir özellik belirtiminin model denetleyicisi tarafından nasıl taranıp karşı örnek ürettiğini izleyeceksiniz. Biçimsel yöntem, kanıt zincirinin bir halkasını güçlendirir; tek başına sertifikasyonun tamamı değildir.`,
    },
    {
      id: 'ch05-s4',
      title: 'Ekleri Birlikte Kullanmak',
      narration: `Gerçek bir projede ekler genellikle tek başına değil, birlikte devreye girer. Bir ekip uçuş kontrol yasasını model tabanlı geliştirirken DO-331’i, kod üretim aracı için DO-330’u, kritik bellek güvenliği özelliklerini kanıtlamak için DO-333’ü ve nesne yönelimli kütüphaneler için DO-332’yi aynı anda kullanabilir. Bu durumda her ekin getirdiği ek hedefler ile DO-178C’nin temel hedefleri birleştirilir; araç nitelendirme planı tüm araçları kapsar. Ekler birer kısayol değil, yeni teknolojilerin güvence diline çevirisidir. Hangi ekin hangi hedefi değiştirdiğini bilmek, planlama aşamasında kritik önem taşır. Görselde dört ekin bir yaşam döngüsü üzerindeki etkileşimini izleyeceksiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Seviye A yazılım için üretilen kodu doğrudan uçuş yazılımına yazan ve çıktısı başka yolla doğrulanmayan bir kod üretici hangi kritere ve hangi araç nitelendirme seviyesine girer?',
      options: [
        'Kriter 3, TQL-5',
        'Kriter 2, TQL-4',
        'Kriter 1, TQL-1',
        'Nitelendirme gerekmez, çünkü derleyici sayılır',
      ],
      answer: 2,
      explain: 'Çıktısı uçuş yazılımının parçası olan ve hata ekleyebilecek araç birinci kriterdir. Seviye A yazılımda bu araç TQL-1 seviyesinde nitelendirme gerektirir; kodun tamamı ayrıca incelenip test edilirse nitelendirme gerekmez.',
    },
    {
      q: 'DO-332 nesne yönelimli teknoloji eki aşağıdakilerden hangisini amaçlar?',
      options: [
        'Nesne yönelimli programlamayı tüm havacılık yazılımlarında zorunlu kılmak',
        'Kalıtım, çok biçimlilik ve dinamik bellek gibi özelliklerin DO-178C hedefleriyle nasıl ele alınacağını ve ek doğrulama ihtiyaçlarını açıklamak',
        'Yalnızca C++ dilinin sözdizimini tanımlamak',
        'Yazılım testlerini tamamen ortadan kaldırmak',
      ],
      answer: 1,
      explain: 'DO-332, nesne yönelimli yapıların yarattığı doğrulama zorluklarını (ör. dinamik bağlama, sanal çağrılar, dinamik bellek) ele alır ve bu özelliklerin kullanılması hâlinde gereken ek analiz ve kanıtları açıklar.',
    },
  ],
};
