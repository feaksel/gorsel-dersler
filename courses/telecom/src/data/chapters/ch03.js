export default {
  id: 3,
  number: '03',
  label: 'ANALOG ÇAĞ',
  title: 'Analog Çağ',
  subtitle: 'Telgraf tellerinden telefona ve taşıyıcı dalgalara: sesi ve mesajı elektriğe, sonra havaya bindirmek.',
  accent: '#e9a76b',
  accent2: '#f5d59a',
  lab: 'modulation',
  labLabel: 'Modülasyon Osiloskobu',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Telgraf: İlk Kıvılcım',
      narration: `Modern haberleşmenin ilk büyük adımı 1837'de atıldı: Elektrik akımı, uzun bir telin ötesine anında bir işaret taşıyabildi. Samuel Morse, mesajları kısa ve uzun darbelere, yani nokta ve çizgilere çevirdi. 1844'te Washington ile Baltimore arasındaki hat üzerinden gönderilen ilk resmi mesaj, "Tanrı ne yarattıysa onu" diyordu. Bir operatör anahtarı basıyor, devre kapanıyor, telin ucundaki elektromıknatıs kağıt şeride noktalar ve çizgiler basıyordu. Saniyede yalnızca birkaç işaret taşınabilse de, bilgi ilk kez insan hızından çok daha hızlı, kıtalar arası yol alabiliyordu. Bu, bitlerin değil ama elektriksel işaretlerin doğuşuydu.`,
    },
    {
      id: 'ch03-s2',
      title: 'Telefon: Sesi Elektriğe Çevirmek',
      narration: `Telgraf yalnızca aç-kapa işaretleri taşıyabiliyordu. Peki ya insan sesi? 1876'da Alexander Graham Bell, ses basıncını değişken bir elektrik akımına çeviren telefonu geliştirdi. Kısa süre sonra karbon mikrofon, içindeki tanecikler ses dalgasıyla sıkışıp gevşedikçe direnci değiştirerek bu ilkeyi olgunlaştırdı; telin öbür ucunda elektromıknatıs, demir diyaframı titretiyor ve sesi yeniden havaya veriyordu. İnsan sesini anlaşılır kılmak için üç yüz ile üç bin dört yüz hertz arasındaki bant yeterliydi; sonraki dijital sistemler bu bandı saniyede sekiz bin örnekle örnekleyecekti. Bu mütevazı bant, telefon şebekesinin yüz yıl boyunca temel taşı olacaktı.`,
    },
    {
      id: 'ch03-s3',
      title: "Taşıyıcı ve AM: Sesi Havaya Bindirmek",
      narration: `Ses dalgasını doğrudan antenle yaymak neredeyse imkânsızdır; çünkü ses frekansları çok düşüktür ve verimli bir anten için dalga boyu kilometrelerce olur. Çözüm, düşük frekanslı mesajı yüksek frekanslı bir taşıyıcı dalganın sırtına bindirmektir: modülasyon. Genlik modülasyonunda, kısaca AM'de, taşıyıcının genliği mesajla birlikte değişir. Modülasyon indeksi birden küçükse zarf bozulmadan kalır; birden büyükse aşırı modülasyon olur ve ses bozulur. AM'in spektrumunda taşıyıcı ve onun iki yanında iki yan bant bulunur; bant genişliği, mesajın en yüksek frekansının iki katıdır. Ne yazık ki gücün büyük kısmı bilgi taşımayan taşıyıcıya gider; bu yüzden AM, güç verimliliği düşük ama alıcısı son derece basit bir yöntemdir.`,
    },
    {
      id: 'ch03-s4',
      title: 'FM, Gürültü ve Süperheterodin',
      narration: `Frekans modülasyonunda, kısaca FM'de, taşıyıcının genliği sabit kalır; mesaj taşıyıcının anlık frekansını değiştirir. Genlik sabit olduğu için alıcı, gürültünün genliğe eklediği bozulmayı bir sınırlayıcıyla kırpıp atabilir. Bu yüzden FM, AM'e göre gürültüye çok daha dayanıklıdır; karşılığında daha geniş bant kullanır. Carson kuralı, bant genişliğinin sapma ve mesaj frekansının toplamının iki katı civarında olduğunu söyler. Peki radyo alıcısı binlerce frekans arasından istediğimiz istasyonu nasıl seçer? Süperheterodin mimaride antene gelen sinyal, yerel bir osilatörle karıştırılarak sabit bir ara frekansa indirilir. Böylece filtreleme ve kuvvetlendirme tek bir frekansta, çok daha kolay ve seçici biçimde yapılır.`,
    },
    {
      id: 'ch03-s5',
      title: 'FDM: Kabloyu Paylaşmak',
      narration: `Tek bir bakır çift, binlerce hertzlik bir frekans aralığını taşıyabilir. Öyleyse neden her konuşma için ayrı bir tel döşeyelim? Frekans bölmeli çoklama, kısaca FDM, tam bunu yapar: Her ses kanalını farklı bir taşıyıcıya bindirir, yan yana dizerek aynı kablodan aynı anda gönderir. Aralarında kanalların birbirine karışmasını önleyen küçük koruma boşlukları bırakılır. Analog telefon şebekesinde on iki konuşma kanalı bir grup oluşturur; gruplar üst gruplara, üst gruplar ana gruplara dönüşür. Radyo ve televizyon yayıncılığı da aynı ilkeyle çalışır. FDM'in zaman eksenindeki kardeşi ise TDM, yani zaman bölmeli çoklama olacak; dijital çağın kapısını birazdan o açacak.`,
    },
  ],
  quiz: [
    {
      q: 'Tam sinüzoidal bir mesajla %100 genlik modülasyonunda (m=1) taşıyıcı gücünün toplam güce oranı ve yan bantların taşıdığı bilgi gücü payı nedir?',
      options: ['Taşıyıcı %33,3; yan bantlar %66,7', 'Taşıyıcı %50; yan bantlar %50', 'Taşıyıcı %66,7; yan bantlar %33,3', 'Taşıyıcı %25; yan bantlar %75'],
      answer: 2,
      explain: 'DSB-LC AM’de toplam güç P_toplam = P_c(1 + m²/2). m=1 için P_yanbant = P_c/2, P_toplam = 1,5 P_c; taşıyıcı payı 1/1,5 = %66,7, yan bant payı %33,3’tür.',
    },
    {
      q: 'Bir FM yayınında mesaj frekansı 15 kHz, tepe frekans sapması 75 kHz ise Carson kuralına göre yaklaşık bant genişliği nedir?',
      options: ['15 kHz', '30 kHz', '180 kHz', '75 kHz'],
      answer: 2,
      explain: 'Carson: B ≈ 2(Δf + f_m) = 2(75 + 15) = 180 kHz. Ticari FM yayınlarında 200 kHz kanal aralığı bu yüzden kullanılır.',
    },
  ],
};
