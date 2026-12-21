export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Neden Kodluyoruz?',
  subtitle: 'Her kanal kusurludur; güvenilir iletişim, gürültünün içinden doğru biti yeniden inşa etme sanatıdır.',
  accent: '#6ee7b7',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Sinyalin İçindeki Hata',
      narration: `Telefonunuzla çektiğiniz bir fotoğrafı düşünün: milyonlarca bit, bir radyo dalgasına, bir bakır kabloya ya da cam fibere biner. Yol boyunca gürültü, girişim, sönümleme ve donanım kusurları her biti tehdit eder. Bir bitin sıfırdan bire dönmesi, küçücük bir kıvılcım, arkadaki bütün mesajı anlamsız bir gürültüye çevirebilir. Yine de banka havaleleri, uzay sondası fotoğrafları ve yapay zekâ modelleri güvenle hedefe ulaşır. Bunun sırrı şans değil, matematiktir: veriye bilinçli olarak eklenen artıklık ve onu geri kazanmanın kesin kuralları. Bu derse kanal kodlama denir. Şimdi gürültünün içinden doğru biti çıkarmayı öğreneceğiz.`,
    },
    {
      id: 'ch00-s2',
      title: 'Artıklık ve Kod Kazancı',
      narration: `Kodlamanın tek cümlesi şudur: değerli veriyi korunmasız göndermek yerine, ona akıllıca eklenmiş artıklıkla birlikte gönder. Bir kargo paketini korumak için nasıl koruma köpüğü kullanıyorsak, kanal kodlayıcı da veriye denetim bitleri ekler. Bedeli açıktır: gönderilen bit sayısı artar, yani kod oranı birden küçülür. Ödülü ise kod kazancıdır: aynı hata oranına çok daha düşük güçle ulaşmak ya da aynı güçle neredeyse hatasız iletişim kurmak. Claude Shannon 1948'de bu değiş tokuşun evrensel sınırını çizdi. Hamming'den LDPC'ye bütün kodlar, bu sınıra yaklaşma yarışının farklı stratejileridir.`,
    },
    {
      id: 'ch00-s3',
      title: "Hamming'den LDPC'ye Harita",
      narration: `Önümüzdeki yolculuk beş büyük fikirden geçiyor. Önce bilginin ve gürültünün ölçüsünü, entropiyi ve kanal kapasitesini kuracağız. Sonra doğrusal blok kodlarla tanışacak, Hamming kodunun sendromla tek hatayı nasıl bulduğunu göreceğiz. Ardından Galois cisimleri üzerinde çalışan Reed-Solomon kodlarıyla patlama hatalarına, evrişimli kodlar ve Viterbi çözücüyle zaman içinde akan belleğe ineceğiz. Turbo, LDPC ve Polar kodlarla kapasiteye yaklaşan yinelemeli ve kutuplaştırıcı yöntemleri, sonunda da 5G NR, Wi-Fi ve derin uzay gibi gerçek sistemlerde bu kodların nasıl birleştiğini göreceğiz.`,
    },
  ],
  quiz: [
    {
      q: 'Kanal kodlamada veriye eklenen “artıklık” (redundancy) ne sağlar?',
      options: [
        'Gönderilen bit sayısını azaltarak hızı artırır.',
        'Alıcının gürültünün bozduğu bitleri sezmesi ve düzeltmesi için ek bilgi sağlar.',
        'Kanalın gürültüsünü fiziksel olarak yok eder.',
        'Şifreleme anahtarı üreterek veriyi gizler.',
      ],
      answer: 1,
      explain: 'Artıklık, denetim bitleri biçiminde eklenen kontrollü fazlalıktır. Hızı düşürür ama alıcıya tutarlılık denetimi ve hata düzeltme imkânı verir; gürültüyü fiziksel olarak ortadan kaldırmaz.',
    },
    {
      q: 'Kod oranı R = k/n küçüldükçe (daha düşük oranlı kod seçildikçe) tipik olarak ne olur?',
      options: [
        'Düzeltme yeteneği artar, ancak aynı bilgi için daha çok kanal biti harcanır.',
        'Düzeltme yeteneği azalır, kanal biti tüketimi de azalır.',
        'Kod oranı hata düzeltme gücünü hiç etkilemez.',
        'Gönderilen toplam bit sayısı k değerinden bağımsız kalır.',
      ],
      answer: 0,
      explain: 'R = k/n; n kanal biti içinde k bilgi biti taşınır. Oran düştükçe her bilgi biti için daha fazla denetim biti harcanır, bu da genellikle daha güçlü düzeltme demektir.',
    },
  ],
};
