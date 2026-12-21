export default {
  id: 8,
  number: '08',
  label: 'KODLAMA & ÇERÇEVE',
  title: 'Kanal Kodlama ve Çerçeveleme',
  subtitle: 'Gürültünün açtığı yaraları sarmak: FEC, serpilme, CRC ve eksiksiz bir çerçevenin anatomisi.',
  accent: '#58d8f8',
  accent2: '#9d8cff',
  lab: null,
  scenes: [
    {
      id: 'ch08-s1',
      title: 'FEC ve Kodlama Kazancı',
      narration: `Gürültülü bir kanalda tek bir bit bile yanlış okunabilir; yeter ki hata oranı düzeltme kapasitesinin altında kalsın. İleri hata düzeltme, veriye hesaplanmış yedeklilik ekler. Kod oranı, bilgi bitlerinin toplam iletilen bitlere oranıdır; yarı oranlı bir kod her bilgi bitine bir denetim biti ekler. Hamming kodu tek bit hatalarını düzeltir; evrişimli kodlar ve Viterbi çözücüsü ardışık hatayı düzeltir; LDPC, Turbo ve Polar kodları ise Shannon sınırına birkaç onda bir desibel yaklaşır ve bugünün beşinci nesil, Wi-Fi ve uydu sistemlerini mümkün kılar. Kodlama kazancı, aynı hata oranını daha düşük sinyal gürültü oranıyla elde etmeyi sağlar. Bedeli ise daha yüksek hız ve gecikmedir.`,
    },
    {
      id: 'ch08-s2',
      title: 'Serpilme (Interleaving) ve Sönümleme',
      narration: `Kablosuz kanallarda hatalar çoğu zaman tek tek değil, sönümleme ya da darbe biçiminde topak topak gelir. Bir sönümleme aralığı art arda gelen yüz biti silebilir; oysa hata düzeltme kodları genellikle az sayıda ardışık hatayı düzeltmekte ustadır. Serpilme, yani interleaving, bu topakları kırmak için bitlerin sırasını bir matrise yazıp farklı bir sırayla okumaktır. Vericide art arda gelen bitler, alıcıda çözüldüğünde birbirinden uzak konumlara dağılır; böylece bir sönümleme patlaması koda tek tük hatalar bırakır. Matris ne kadar derin olursa koruma o kadar iyi olur, ama gecikme de o kadar artar. İnterleaving hata düzeltmez; yalnızca hataların dağılımını kodun sevdiği biçime çevirir.`,
    },
    {
      id: 'ch08-s3',
      title: 'CRC: Döngüsel Artıklık Denetimi',
      narration: `Bir çerçevenin bozulup bozulmadığını anlamanın en hızlı yolu döngüsel artıklık denetimidir. CRC'de gönderilecek bit dizisi bir üretici polinomla ikili alan üzerinde bölünür; kalan, yani artık, çerçevenin sonuna eklenir. Alıcı aynı bölmeyi tüm çerçeve üzerinde yapıp kalanın sıfır olup olmadığına bakar. Toplama ve çıkarma aynı olduğu için bu işlem kaydırma ve XOR kapılarıyla, hatta tek bir yazmaçla yapılabilir. CRC, yapılandırılmış hataları ve çoğu rastgele hatayı güvenilir biçimde yakalar; ancak düzeltme yapmaz, yalnızca haberdar eder. Havacılıkta Mode S mesajlarının yirmi dört bitlik CRC'si, çerçevenin adresini ve bütünlüğünü birlikte koruyan zarif bir tasarımdır. Bir CRC’nin gücü, seçilen polinomun uzunluğuna ve algılamak istediği hata desenlerine bağlıdır.`,
    },
    {
      id: 'ch08-s4',
      title: 'Bir Çerçevenin Anatomisi',
      narration: `Bir sayısal yayın, pek çok katmanın üst üste bindiği bir yapıdır. En başta alıcının saati ve kazancının oturmasını sağlayan bir başlangıç deseni, ardından çerçevenin başladığını bildiren eşsiz bir sözcük gelir. Sonra başlık, uzunluk, adres ya da kimlik, yük verisi, hata düzeltme bitleri ve en sonda sağlama bulunur. Alıcı önce eşsiz sözcüğü arayarak çerçeveyi bulur, sonra uzunluğu okuyup tam olarak o kadar sembol toplar, hataları düzeltir ve CRC'yi sınar. Havacılıkta ADS-B'nin yüz on iki bitlik genişletilmiş mesajı bu yapının güzel bir örneğidir: sekiz mikrosaniyelik bir başlangıç, takım kimliği, konum ya da hız alanları ve yirmi dört bitlik CRC. Meteoroloji uydularının analog görüntü yayınında ise çerçeve, satır senkron darbeleriyle çizilir.`,
    },
  ],
  quiz: [
    {
      q: 'Kod oranı 1/2 olan bir FEC kodu 1000 bilgi biti için toplam kaç bit iletir?',
      options: ['500 bit', '1000 bit', '1500 bit', '2000 bit'],
      answer: 3,
      explain: 'Kod oranı R = k/n = 1/2 ise her bilgi bitine bir denetim biti eklenir; toplam n = k/R = 1000 × 2 = 2000 bit iletilir.',
    },
    {
      q: 'Interleaving (serpilme) neden kullanılır?',
      options: [
        'Hataları düzeltmek için',
        'Art arda gelen hata topaklarını (burst) zamanda dağıtarak hata düzeltme kodunun işini kolaylaştırmak için',
        'CRC’yi gereksiz kılmak için',
        'Sinyal gücünü artırmak için',
      ],
      answer: 1,
      explain: 'Interleaving hata düzeltmez; vericiden çıkan bitlerin sırasını karıştırır, alıcıda geri çevirir. Böylece kanaldaki bir sönümleme patlaması tek bir blokta yoğunlaşmak yerine birçok koda dağılır.',
    },
  ],
};
