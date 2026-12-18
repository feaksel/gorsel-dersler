export default {
  id: 9,
  number: '09',
  label: 'PAKETLERİN YÜKSELİŞİ',
  title: 'Paketlerin Yükselişi',
  subtitle: 'Devre anahtarlamadan İnternet’in katmanlarına: Ethernet çerçevesi, IP, TCP, QUIC, TLS ve veri merkezlerinin omurgası.',
  accent: '#7dd3fc',
  accent2: '#f6c453',
  lab: null,
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Devre mi, Paket mi?',
      narration: `Klasik telefon şebekesinde bir konuşma başladığında, iki taraf arasında uçtan uca özel bir elektriksel yol ayrılır. Devre anahtarlama budur: Yol boyunca bütün hatlar sizin için ayrılmıştır. Konuşma bittiğinde ise bu kaynak boşa gider. Oysa bilgisayar verileri çoğunlukla kesintili ve patlamalıdır: Bir anda yoğun bir istek, sonra uzun bir sessizlik. Paket anahtarlama, veriyi küçük parçalara böler; her parçaya hedef adresi yazılır ve paketler yolları paylaşarak ihtiyaç oldukça ilerler. Aynı hat, farklı kullanıcıların paketlerini sırayla taşıdığı için çok daha verimlidir. Ödenecek bedel ise kuyruklardaki gecikme ve değişken gecikme, yani jitter ile nadiren yaşanan paket kaybıdır. 1969'da ARPANET'e gönderilen ilk mesajda yalnızca iki harf iletilebildi; ama ağın kaderi değişti.`,
    },
    {
      id: 'ch09-s2',
      title: 'Katmanlar & Encapsulation',
      narration: `Bir ağı yönetmenin sırrı, onu katmanlara ayırmaktır. OSI modeli yedi katman tanımlar: fiziksel, veri bağlantısı, ağ, taşıma, oturum, sunum ve uygulama. İnternet ise pratikte beş katmanlı TCP/IP yığınını kullanır. Her katman, üstteki katmandan gelen veriye kendi başlığını ekler. Uygulama verisi önce taşıma katmanında TCP parçasına, orada port numaralarıyla hedeflenir. Ağ katmanında IP paketine dönüşür; kaynak ve hedef IP adresleri eklenir. Veri bağlantısında Ethernet çerçevesine sarılır; MAC adresleri ve hata denetimi eklenir. En altta ise her şey bitlere, elektriksel ya da optik işaretlere dönüşür. Alıcıda bu işlem tersine, dıştaki zarflar sırayla açılarak ilerler. Her katman yalnızca karşı taraftaki aynı katmanla konuşur gibi davranır; bu soyutlama, internetin farklı teknolojiler üzerinde büyümesini sağladı.`,
    },
    {
      id: 'ch09-s3',
      title: 'Ethernet Frame, MAC & Switch',
      narration: `Bir yerel ağda verinin taşındığı asıl zarf Ethernet çerçevesidir. Çerçeve, alıcı ve gönderici MAC adresleriyle başlar; her ağ arayüzünün kırk sekiz bitlik benzersiz bir adresi vardır. Ardından verinin türünü söyleyen iki baytlık EtherType, 46 ile 1500 bayt arasında değişen yük ve sonda hata denetimi için dört baytlık CRC-32 alanı gelir. CRC, bozulmayı yüksek olasılıkla yakalar ama düzeltmez; bozuk çerçeve sessizce atılır. Anahtar, yani switch, gelen çerçevenin kaynak MAC adresine bakarak hangi cihazın hangi portta olduğunu öğrenir ve çerçeveyi yalnızca hedefe giden porta iletir. Böylece her cihaz kendi özel bağlantısına sahip olur; çarpışmalar ortadan kalkar ve tam çift yönlü iletişim başlar.`,
    },
    {
      id: 'ch09-s4',
      title: 'IP, ARP, DNS ve Yönlendirme',
      narration: `Ethernet çerçevesi yalnızca yerel ağda anlamlıdır; ağlar arası yolculuk IP ile başlar. IPv4 adresleri otuz iki, IPv6 adresleri yüz yirmi sekiz bit uzunluğundadır. Her yönlendirici paketi bir sonraki hop'a iletirken çerçeveyi yeniden yazar; kaynak ve hedef IP adresleri ise uçtan uca değişmeden kalır. Aynı yerel ağdaki bir cihazın MAC adresini öğrenmek için ARP, hedefe bir yayın sorusu sorar. İnsanların kullandığı alan adlarını IP adresine çevirmek için DNS devreye girer. Yönlendiriciler kendi içinde OSPF gibi protokollerle en kısa yolları hesaplar; farklı otonom sistemler arasında ise BGP, yalnızca mesafeye değil, ticari politikalara ve anlaşmalara da bakarak rota seçer. İnternet'in haritası, teknik olduğu kadar ekonomik bir anlaşmalar ağıdır.`,
    },
    {
      id: 'ch09-s5',
      title: 'TCP, QUIC, TLS: Güvenilirlik ve Güven',
      narration: `IP paketleri elinden geleni yapar; sırayı, kaybı ya da gecikmeyi garanti etmez. Güvenilir akışı TCP kurar. Üç yönlü el sıkışma ile bağlantı açılır: SYN, SYN-ACK ve ACK. Her bayt numaralanır, alıcı ACK ile neyi aldığını bildirir; kaybolan bir segment zaman aşımıyla yeniden gönderilir. Kayan pencere alıcının ne kadar veri kaldırabileceğini, tıkanıklık penceresi ise ağın ne kadarını kaldırabileceğini yönetir. TLS 1.3 bu akışın üzerine şifreleme, bütünlük ve kimlik doğrulama ekler; sertifika zinciri sunucunun kimliğini kanıtlar. Yeni nesil QUIC ise UDP üzerinde çalışır, bağlantı kurulumunu ve şifrelemeyi birleştirir, birden çok akışı birbirinden bağımsız taşır. Bir paket kaybolduğunda diğer akışlar beklemez. HTTP/3 işte bu QUIC üzerinde çalışır.`,
    },
    {
      id: 'ch09-s6',
      title: "İnternet'in Omurgası & Veri Merkezi",
      narration: `Bu protokollerin üzerinde dev bir altyapı yükselir. Evimizden çıkan trafik erişim sağlayıcımızın ağına, oradan internet servis sağlayıcısına ve bölgesel omurgaya ulaşır. Farklı ağlar, internet değişim noktalarında birbirine bağlanır; birbirleriyle doğrudan eşleşerek (peering) veya transit anlaşmalarıyla trafik değiş tokuş ederler. İçerik dağıtım ağları, popüler verileri kullanıcıya daha yakın önbellek düğümlerine kopyalar. İçerik sağlayıcılarının veri merkezlerinde ise sunucular yaprak-omurga mimarisiyle (leaf-spine, Clos) birbirine bağlanır; doğu-batı trafiği 400 ve 800 gigabitlik optik bağlantılarla taşınır. Yazılım tanımlı ağlar, kontrol düzlemini merkezileştirerek trafiği programlanabilir hale getirir. Bulut, aslında dev ölçekli bir ağ mühendisliği başarısıdır.`,
    },
  ],
  quiz: [
    {
      q: 'Ethernet II çerçevesinde alıcı MAC, kaynak MAC, EtherType, yük ve FCS alanlarının bayt cinsinden uzunlukları hangisidir?',
      options: [
        '4, 4, 2, 64–1518, 2',
        '6, 6, 2, 46–1500, 4',
        '8, 8, 4, 64–1500, 8',
        '6, 6, 4, 46–1500, 2',
      ],
      answer: 1,
      explain: 'Ethernet II: hedef MAC 6 B, kaynak MAC 6 B, EtherType 2 B, yük 46–1500 B (MTU 1500), FCS/CRC-32 4 B. Başlık+sonda 18 B; çerçeve 64–1518 B (802.1Q etiketiyle 1522 B). Preamble/SFD ve IFG hat üzerindeki ek yüklerdir.',
    },
    {
      q: 'TCP’de alıcı 64 KB (65.536 B) pencere ilan ediyor; RTT 40 ms ise alıcının akış kontrolüyle sınırlamadan kabul edebileceği azami ortalama verim yaklaşık nedir?',
      options: ['16 Mbit/s', '1,6 Mbit/s', '13,1 Mbit/s', '131 Mbit/s'],
      answer: 2,
      explain: 'BDP = pencere / RTT = 65.536 B × 8 / 0,04 s ≈ 13,1 Mbit/s. Daha yüksek hız için pencere ölçekleme (window scaling) ile daha büyük pencere gerekir.',
    },
  ],
};
