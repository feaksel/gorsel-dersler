export default {
  id: 1,
  number: '01',
  label: 'TEMELLER',
  title: 'Bilgi, Entropi ve Kapasite',
  subtitle: 'Belirsizliği bitlerle ölçmek, gürültünün izin verdiği en yüksek hızın sınırını çizmek.',
  accent: '#5ad7e8',
  accent2: '#6ee7b7',
  lab: 'ber',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Sürpriz Ölçüsü: Entropi',
      narration: `Bir mesajın ne kadar bilgi taşıdığını nasıl ölçeriz? Shannon'ın 1948'deki cesur cevabı: bilgi, belirsizliğin azalmasıdır. Az olası bir olayın gerçekleşmesi çok sürpriz yaratır; sürprizin ölçüsü eksi logaritma iki tabanında olasılıktır. Yazı tura atışı bir bit, dört eşit olasılıklı sembolden biri iki bit taşır. Olasılıklarla ağırlıklandırılmış ortalama sürprize entropi denir: H eşittir eksi toplam p çarpı logaritma iki tabanında p. Entropi, kaynağın sıkıştırılamaz çekirdeğidir; ortalama olarak bundan daha az bitle onu kayıpsız temsil edemezsiniz. Verimli kodlamanın ilk dersi, önce kaynağı tanımaktır.`,
    },
    {
      id: 'ch01-s2',
      title: 'Gürültü ve Çapraz Olasılık',
      narration: `Şimdi işin içine gürültü giriyor. En temel kanal modeli ikili simetrik kanaldır: gönderilen her bit, p olasılıkla ters döner, diğerlerine dokunulmaz. Bu kanalın kapasitesi, bir kullanımda taşınabilecek en yüksek güvenilir bilgi miktarıdır: C eşittir bir eksi H(p). Hata olasılığı yüzde bir ise H(p) yaklaşık 0,08 bit çıkar ve kapasite 0,92 bitten biraz düşüktür. Hata oranı yüzde on bire tırmandığında kapasite yarıya iner; yüzde ellide ise sıfırdır, çünkü çıktı girişten tamamen bağımsızdır. Gürültü arttıkça kanalın bilgi taşıma yeteneği azalır, ama sıfır olmadan önce hâlâ kullanılabilir bir alan kalır.`,
    },
    {
      id: 'ch01-s3',
      title: 'Shannon Sınırı: AWGN ve Kapasite',
      narration: `İkinci büyük sınır, bant sınırlı gauss gürültülü kanal içindir. Shannon-Hartley teoremi der ki: kapasite, bant genişliği B çarpı logaritma iki tabanında bir artı SNR'dır. Burada SNR doğrusal orandır. Yirmi desibelde SNR yüz olur; logaritma iki tabanında yüz bir yaklaşık altı virgül yedi verir, yani her hertz saniyede altı virgül yedi bit taşır. Peki enerji sınırı nerede? Bit başına harcanan enerjiyi gürültü yoğunluğuna bölüp Eb bölü N sıfır dersek, bant genişliği sonsuza giderken bile hatasız iletişim için bu oranın ln 2, yani yaklaşık eksi bir virgül elli dokuz desibelin altına inemeyeceği ortaya çıkar. Bu sayı, bütün kodların yarıştığı mutlak tabandır.`,
    },
    {
      id: 'ch01-s4',
      title: 'Kod Oranı ve Sınırın Anlamı',
      narration: `Kapasite bir varış noktası değil, bir vaattir: bit oranı kapasiteden küçükse, blok uzunluğunu büyüterek hata olasılığını istenildiği kadar küçülten bir kod vardır. Ama teorem kodun nasıl kurulacağını söylemez. Kod oranı R eşittir k bölü n, yani n kanal bitinde kaç bilgi biti taşındığını verir. Yarım oranlı bir kod, her bilgi biti için iki kanal biti harcar. Bunun karşılığında aynı hata oranına daha düşük Eb bölü N sıfır ile ulaşır; bu farka kod kazancı denir. Shannon'dan sonra araştırmacılar kırk yılı aşkın süre bu sınıra yaklaşan pratik kodlar aradı. Şimdi bu arayışın duraklarına inmeye başlıyoruz.`,
    },
  ],
  quiz: [
    {
      q: 'İkili simetrik kanalda bit hata olasılığı p = 0,11 ise kanal kapasitesi C = 1 − H(p) yaklaşık kaçtır? (H(0,11) ≈ 0,5)',
      options: ['0,11 bit/kanal kullanımı', '0,50 bit/kanal kullanımı', '0,89 bit/kanal kullanımı', '1,00 bit/kanal kullanımı'],
      answer: 1,
      explain: 'H(0,11) ≈ 0,50 bit olduğundan C = 1 − 0,50 = 0,50 bit/kanal kullanımıdır. Hata oranı yükseldikçe kapasite düşer; p = 0,5’te sıfır olur.',
    },
    {
      q: 'Bant genişliği 20 MHz ve SNR = 20 dB olan bir kanalın Shannon-Hartley kapasitesi yaklaşık nedir? (log₂(101) ≈ 6,66)',
      options: ['Yaklaşık 66,6 Mbit/s', 'Yaklaşık 133 Mbit/s', 'Yaklaşık 266 Mbit/s', 'Yaklaşık 2 Gbit/s'],
      answer: 1,
      explain: 'SNR_dB = 20 → doğrusal SNR = 100. C = 20×10⁶ × log₂(1+100) = 20×10⁶ × 6,66 ≈ 133 Mbit/s. Spektral verim η ≈ 6,66 bit/s/Hz olur.',
    },
  ],
};
