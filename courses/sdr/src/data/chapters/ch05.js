export default {
  id: 5,
  number: '05',
  label: 'ANALOG DEMODÜLASYON',
  title: 'Analog Demodülasyon',
  subtitle: 'AM’de zarfı, FM’de fazın türevini, SSB’de tek yan bandı karma düzlemden geri kazanmak.',
  accent: '#58d8f8',
  accent2: '#9d8cff',
  lab: 'demod',
  labLabel: 'AM/FM Demodülatör Osiloskobu',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'AM: Zarftan Sese',
      narration: `Genlik modülasyonunda taşıyıcının genliği mesajla birlikte değişir. Zaman ifadesi, taşıyıcı genliği çarpı bir artı m çarpı mesaj çarpı kosinüs taşıyıcıdır. Burada m modülasyon indeksidir; birden küçük olduğunda zarf bozulmadan kalır, birden büyük olduğunda zarf kendini keser ve spektrumda istenmeyen yan bantlar doğar. Karma örneklerden demodülasyon çok kolaydır: I karesi artı Q karesinin karekökü zarfı verir. Zarfın üzerindeki sabit taşıyıcı bileşenini bir yüksek geçiren filtreyle kaldırdığınızda mesaj sesi ortaya çıkar. AM'in bant genişliği mesajın en yüksek frekansının iki katıdır; taşıyıcı gücün büyük bölümü bilgi taşımadığı için verim düşüktür. Ayrıca taşıyıcıdan gelen DC bileşeni kaldırılmadan ses çıkışında istenmeyen bir uğultu kalır.`,
    },
    {
      id: 'ch05-s2',
      title: 'FM ve PM: Frekansı Bilgiye Çevirmek',
      narration: `Frekans modülasyonunda taşıyıcının genliği sabit kalır, anlık frekansı mesajla değişir. Mesajın integrali anlık faza eklenir; bu yüzden FM demodülatörü aslında fazın zamana göre türevini alır. Karma düzlemde bunun zarif bir yolu vardır: ardışık iki örneğin çarpma sonucunun sanal kısmı, yani çapraz çarpım, faz farkının sinüsünü verir. Bu farkı örnekleme periyoduna bölmek anlık frekansı, dolayısıyla mesajı geri kazandırır. Faz modülasyonu ise doğrudan fazı değiştirir ve FM'in türevi gibi davranır. Carson kuralına göre bant genişliği yaklaşık olarak iki çarpı sapma artı mesaj frekansıdır. Yayın FM'inde yetmiş beş kilohertz sapma ve on beş kilohertzlik sesle yaklaşık yüz seksen kilohertzlik bir bant doğar.`,
    },
    {
      id: 'ch05-s3',
      title: 'SSB: Tek Yan Bant Yeter',
      narration: `Genlik modülasyonlu bir sinyalin spektrumu taşıyıcı ve onun iki yanında birbirinin aynası olan iki yan banttan oluşur. Hem taşıyıcı hem de yan bantlardan biri bilgiyi tek başına taşıyabildiğine göre, bunları göndermek israftır. Tek yan bant modülasyonu tam olarak bunu yapar: taşıyıcıyı ve bir yan bandı bastırır, yalnızca üst ya da alt yan bandı bırakır. Bant genişliği yarıya iner ve verici gücünün neredeyse tamamı bilgiye gider. Alıcıda ise artık zarf dedektörü işe yaramaz; çünkü zarf mesajı doğrusal olarak taşımaz. Bunun yerine taşıyıcıya senkron bir kopyayla çarpma yapan çarpım dedektörü, yani bir BFO gerekir. Amatör telsizde altı kilohertzlik klasik AM'e karşı üç kilohertzlik SSB tercih edilir.`,
    },
    {
      id: 'ch05-s4',
      title: 'Zarf mı Faz mı? Doğru Dedektörü Seçmek',
      narration: `Bir sinyali demodüle etmek, karma düzlemdeki izi anlamlı bir ses ya da veriye çevirmektir. Zarf dedektörü ucuzdur ve AM yayını için yeterlidir, ancak gürültüye karşı duyarlıdır ve SSB'yi çözemez. Çarpım dedektörü taşıyıcıyı yazılımda yeniden üretir; SSB, CW ve dar bantlı dijital modülasyonlar için idealdir, fakat faz hatasına karşı hassastır. FM diskriminatörü genlik değişimlerini görmezden geldiği için gürültüye karşı daha dayanıklıdır; üstelik capture etkisi sayesinde daha güçlü istasyon zayıfı bastırır. Faz kilitli döngü ise hem FM'i hem de taşıyıcı kurtarmayı tek yapıda birleştirir. Doğru demodülatörü seçmek, sinyalin bilgiyi genlikte, fazda mı yoksa frekansta mı taşıdığına bakmaktır.`,
    },
  ],
  quiz: [
    {
      q: 'Taşıyıcı frekansı 100 MHz, sapması 75 kHz ve en yüksek ses frekansı 15 kHz olan bir FM yayınının Carson kuralına göre bant genişliği nedir?',
      options: ['30 kHz', '90 kHz', '150 kHz', '180 kHz'],
      answer: 3,
      explain: 'Carson kuralı: B ≈ 2(Δf + f_m) = 2(75 + 15) = 180 kHz. Yayın FM kanalı 200 kHz’lik aralığa bu yüzden rahatça sığar.',
    },
    {
      q: 'Bir AM sinyalinde modülasyon indeksi m > 1 olursa ne olur?',
      options: [
        'Zarf bozulmadan kalır, bant genişliği yarıya iner',
        'Zarf kendini keser (aşırı modülasyon) ve fazladan yan bantlar oluşur',
        'Taşıyıcı tamamen kaybolur ve sinyal FM’e dönüşür',
        'Demodülasyon için BFO gerekli hale gelir',
      ],
      answer: 1,
      explain: 'm > 1 olduğunda 1 + m·m(t) ifadesi negatif olabilir; zarf sıfırı geçerken kırpılır, bu da bozulmaya ve komşu kanala taşan ek spektral bileşenlere yol açar.',
    },
  ],
};
