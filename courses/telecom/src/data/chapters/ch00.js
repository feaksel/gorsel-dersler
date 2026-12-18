export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Bir Tıkın Anatomisi',
  subtitle: 'Parmağınız ekrana değdiğinde, iki asırlık bir bilim ve mühendislik zinciri harekete geçer.',
  accent: '#f6b64e',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Yolculuk Başlıyor',
      narration: `Bir tık. Parmağınız telefon ekranına değdiğinde, çektiğiniz fotoğraf binlerce parçaya bölünür, radyo dalgalarına biner, bir baz istasyonundan fiber optik kabloya atlar, belki okyanusları aşar, bir veri merkezinde işlenir ve arkadaşınızın ekranında yeniden ışığa döner. Bütün bu yolculuk, göz açıp kapayıncaya kadar, çoğu zaman yüz milisaniyeden bile kısa sürede tamamlanır. Peki bu nasıl mümkün oluyor? Bu hikâye elektrikle başlar, ışıkla devam eder ve saniyede terabitlere uzanır.`,
    },
    {
      id: 'ch00-s2',
      title: 'Görünmeyen Katmanlar',
      narration: `Aslında aynı anda pek çok katman birlikte çalışır. En altta bakır teller, cam lifler ve radyo dalgaları vardır. Onların üzerinde bitleri sembollere çeviren modülasyon, hataları düzelten kodlar, paketleri hedefe taşıyan protokoller ve en üstte uygulamamız yer alır. Her katman kendi işini yapar, altındakinin ayrıntısını bizden saklar. Bir mühendis için bu yığını görmek, kara kutuyu şeffaf bir laboratuvara çevirmektir. Şimdi zamanı geri sarıyoruz: önce elektriğin ve dalgaların dilini öğrenecek, sonra telgraftan bugünün veri merkezlerine ineceğiz.`,
    },
    {
      id: 'ch00-s3',
      title: 'İki Asırlık Zincir',
      narration: `Bin sekiz yüz otuz yedide bir telgraf anahtarı ilk elektriksel mesajları taşıdı. Bin sekiz yüz yetmiş altıda telefon sesi kabloya bindirdi. Yirminci yüzyılın başında radyo dalgaları okyanusları aştı. Bin dokuz yüz kırk sekizde Shannon, bilginin evrensel sınırlarını yazdı. Ardından paket ağları, fiber optik, hücresel sistemler, internet, Wi-Fi, dört buçuk ve beşinci nesil mobil şebekeler geldi. Bugün tek bir fiber çifti saniyede onlarca terabit taşıyabiliyor. Her sıçrama, bir öncekinin üzerine tuğla koydu. Bu yolculukta tek bir soru bize eşlik edecek: bilgiyi bozmadan, en hızlı ve en verimli biçimde nasıl taşırız?`,
    },
  ],
  quiz: [
    {
      q: 'Bir fotoğrafı paylaşırken verinin izlediği yol için hangisi tipik olarak doğrudur?',
      options: [
        'Veri yalnızca tek bir kabloda hiç değişmeden ilerler.',
        'Veri radyo, bakır, fiber ve veri merkezi gibi farklı ortamlardan geçer; her katman kendi başlığını ekler.',
        'Fotoğraf önce ses sinyaline çevrilir, sonra ışıkla gönderilir.',
        'Uçtan uca tek bir devre ayrılır ve başka kimse o yolu kullanamaz.',
      ],
      answer: 1,
      explain: 'Modern internet paket anahtarlamalıdır: veri paketlere bölünür, farklı fiziksel ortamlardan geçebilir ve her katman kendi görevini yerine getirir.',
    },
    {
      q: '“Katmanlama” (layering) ağ mühendisliğinde neden bu kadar önemlidir?',
      options: [
        'Her katmanın diğer katmanların iç ayrıntılarını bilmesini zorunlu kılar.',
        'Bant genişliğini otomatik olarak iki katına çıkarır.',
        'Bir katmandaki tasarım değişikliğinin diğer katmanları bozmadan yapılmasına ve karmaşıklığın yönetilmesine olanak tanır.',
        'Gürültüyü fiziksel olarak yok eder.',
      ],
      answer: 2,
      explain: 'Her katman üstteki katmana bir servis sunar, alttaki katmanın ayrıntılarını saklar. Bu soyutlama sayesinde örneğin Ethernet’ten Wi-Fi’a geçerken IP ve TCP değişmeden çalışabilir.',
    },
  ],
};
