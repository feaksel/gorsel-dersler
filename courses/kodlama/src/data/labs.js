// Laboratuvar meta verileri (kenar çubuğu / laboratuvar başlığı için)
export const labList = [
  {
    id: 'hamming', no: '01', title: 'Hamming Kodlayıcı & Sendrom Düzeltici', short: 'Hamming', chapter: 3, tag: 'BLOK KOD & SENDROM',
    blurb: 'Gerçek veri bitlerini Hamming(7,4) ve genişletilmiş SECDED (8,4) kodlarıyla kodlayın; bit hatalarını sendromla bulun, düzeltin ve çift hataların nasıl yakalandığını izleyin.',
    prompt: 'Veri bitlerini değiştirip P1, P2, P4 denetim bitlerinin nasıl anında güncellendiğini izleyin. Ardından hata konumunu 1–7 arasında kaydırıp sendromun bozuk bitin adresini nasıl verdiğini görün. Genişletilmiş (8,4) moduna geçip iki ayrı hata enjekte edin: kod bunları düzeltemez ama genel çiftlik biti sayesinde kesinlikle yakalar.',
  },
  {
    id: 'ber', no: '02', title: 'BER & AWGN Kanalı', short: 'BER', chapter: 1, tag: 'KOD KAZANCI & EŞİK',
    blurb: 'Gerçek bit dizilerini AWGN gürültüsüne sokup kodlayıp çözerek BER eğrilerini canlı üretin: kodlanmamış BPSK, Hamming(7,4), evrişimli (7,5) sert ve yumuşak Viterbi ile Shannon sınırını karşılaştırın.',
    prompt: 'Benzetim bütçesini artırıp eğrilerin tamamlanmasını bekleyin. Yatay eksende sağa gidince (daha yüksek Eb/N₀) eğrilerin şelale gibi düştüğünü göreceksiniz. 10⁻⁵ hata oranında kodlanmamış BPSK ile yumuşak Viterbi arasındaki yatay mesafe kod kazancıdır. Hamming(7,4)’ün neden yalnızca mütevazı bir kazanç verdiğini ve yumuşak kararın sert karardan neredeyse 2 dB iyi olduğunu karşılaştırın.',
  },
  {
    id: 'conv', no: '03', title: 'Evrişimli Kod & Viterbi Çözücü', short: 'Viterbi', chapter: 5, tag: 'KAFES & YUMUŞAK KARAR',
    blurb: 'Kısıt uzunluğu K ve üretici polinomları seçin; gerçek girdi bitleriyle kafes diyagramını açın. Hatalı alınan çerçeveyi Viterbi algoritmasının katman katman nasıl çözdüğünü ve yumuşak kararın kazancını izleyin.',
    prompt: 'Girdi bitlerini ve üretici polinomları değiştirip kodlanmış çıktının bellekten nasıl beslendiğini izleyin. Gürültü gücünü artırın (SNR düşsün); kafes üzerindeki birikimli ölçütlerin ve hayatta kalan yolların nasıl değiştiğini görün. Sert karar ile yumuşak kararı aynı hata deseninde karşılaştırın: yumuşak metrik güven bilgisini koruduğu için daha az hata yapar.',
  },
  {
    id: 'rs', no: '04', title: 'Reed-Solomon & GF(2⁸)', short: 'Reed-Solomon', chapter: 4, tag: 'GALOIS CİSMİ & SİLİNME',
    blurb: 'GF(256) üzerinde toplama, çarpma, üs alma ve ters almayı canlı çalıştırın; RS(255,223) kodunu gerçek baytlarla kodlayıp rastgele hataları Berlekamp-Massey, Chien ve Forney adımlarıyla düzeltin.',
    prompt: 'Önce cisim hesap makinesinde iki bayt seçip çarpım ve terslerini görün: toplama XOR, çarpma ise 0x11D polinomuna göre indirgemedir. Sonra “Hatalar” modunda 1–16 baytlık hata ekleyin ve sendrom → Berlekamp-Massey → Chien → Forney akışını adım adım izleyin. 17 hata eklediğinizde kodun neden bozulduğunu (kapasite sınırı), “Silinmeler” modunda 32 silinmeye kadar onarımı karşılaştırın.',
  },
  {
    id: 'ldpc', no: '05', title: 'LDPC İnanç Yayılımı', short: 'LDPC', chapter: 7, tag: 'TANNER ÇİZGESİ & BP',
    blurb: '20 değişken ve 12 denetim düğümlü, çevresi 6 olan (20,8) LDPC kodunu gerçek bitlerle kodlayın. Tanner çizgesi üzerinde inanç yayılımının her yinelemesini izleyin; mesajlar kenarlarda dolaşırken hataların nasıl eridiğini görün.',
    prompt: 'Mesajı ve gürültüyü değiştirip “Çöz” düğmesine basın; inanç yayılımı yinelemelerini adım adım izleyin: ilk turda sendrom sıfırlanmıyorsa kenarlardaki LLR mesajları güncellenir. Yüksek SNR’da 1–2 yinelemede yakınsar; gürültü artınca yineleme sayısı büyür. Sum-product ile küçültmeli toplamı ve düzenli H matrisi ile Tanner çizgesini karşılaştırın.',
  },
  {
    id: 'polar', no: '06', title: 'Polar Kod & SC/SCL', short: 'Polar', chapter: 8, tag: 'KUTUPLAŞMA & LİSTE',
    blurb: 'Kanal kutuplaşmasını izleyin: N kopya BEC/BSC kanalı iyi ve kötü kanallara ayrışır. Güvenilir konumlara bilgi bitlerini koyup gerçek çerçeveleri ardışık iptal (SC), liste (SCL) ve CRC yardımlı liste (CA-SCL) çözücülerle deneyin.',
    prompt: 'Önce kanal parametresini değiştirip Z çubuklarının nasıl kutuplaştığını izleyin: büyük Z kötü (dondurulmuş), küçük Z iyi (bilgi) kanallardır. Sonra list boyutunu 4 veya 8’e çıkarıp CRC yardımını açın; özellikle BSC kanalında CA-SCL’nin SC’ye göre daha az çerçeve hatası yaptığını göreceksiniz. N = 32’ye çıkınca kutuplaşmanın keskinleştiğini gözleyin.',
  },
];

export const labById = Object.fromEntries(labList.map((l) => [l.id, l]));
