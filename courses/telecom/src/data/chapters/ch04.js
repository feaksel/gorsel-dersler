export default {
  id: 4,
  number: '04',
  label: 'DİJİTALLEŞME',
  title: 'Dijitalleşme',
  subtitle: 'Kesintisiz bir dünyayı örnekleyip basamaklara bölmek, bitlere yazmak ve T1 omurgasına taşımak.',
  accent: '#6ee7a8',
  accent2: '#5ad7e8',
  lab: 'sampling',
  labLabel: 'Örnekleme & PCM',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Örnekleme & Nyquist',
      narration: `Analog bir dalga zamanda kesintisizdir; peki onu bitlere nasıl indirgeriz? İlk adım örnekleme: Sinyalin değerini eşit aralıklarla, belirli anlarda okumak. Nyquist-Shannon örnekleme teoremi der ki, en yüksek frekansı f_m olan bir sinyali kayıpsız temsil etmek için saniyede en az iki f_m kez örneklemelisiniz. Daha seyrek örnek alırsanız, yüksek frekanslı bileşenler düşük frekanslı sahte bir hayalete dönüşür: buna aliasing, yani katlanma denir. Sesin en yüksek frekansı üç bin dört yüz hertz olduğuna göre, saniyede sekiz bin örnek yeterlidir. Pratikte örneklemeden önce bir analog alçak geçiren filtre kullanılır; böylece bant dışındaki istenmeyen yüksek frekanslar bu hayalete dönüşemeden temizlenir.`,
    },
    {
      id: 'ch04-s2',
      title: 'Kuantizasyon: Basamakların Bedeli',
      narration: `Örnekleme zamanı dijitalleştirdi; sıra genlikte. Her örneği sonlu sayıda basamağa yuvarlarız. B bitlik bir kuantizör iki üzeri B farklı seviye tanır. Gerçek değerle en yakın basamak arasındaki fark, kuantizasyon gürültüsü olarak karşımıza çıkar. Tam ölçekli bir sinüs için sinyal-kuantizasyon gürültü oranı yaklaşık altı nokta sıfır iki çarpı B artı bir nokta yetmiş altı desibeldir. Yani her ek bit, bize yaklaşık altı desibel daha fazla dinamik aralık kazandırır. Sekiz bitlik bir ses, elli desibele yakın bir oran sunar; on altı bitlik bir kayıt ise doksan sekiz desibele yaklaşır. Ne kadar çok bit, o kadar az gürültü, ama o kadar çok veri demektir.`,
    },
    {
      id: 'ch04-s3',
      title: 'PCM & Companding',
      narration: `Örnekleme, kuantizasyon ve ikili kodlama bir araya geldiğinde artık gerçek bir dijital sinyalimiz var: darbe kod modülasyonu, kısaca PCM. Telefon şebekesinde her örnek sekiz bin hertzde alınır ve sekiz bitlik bir koda yazılır; bu da kanal başına saniyede altmış dört kilobit eder. Ama bir sorun vardır: İnsan kulağı sessiz seslere karşı çok hassas, yüksek seslere karşı ise duyarsızdır. Düz kuantizasyon, küçük sesleri kaba basamaklarla bozar. Çözüm sıkıştırma-genişletme, yani companding'dir. Avrupa'da A-law, Kuzey Amerika'da mü-law eğrisi, küçük genliklere daha çok basamak ayırır; böylece sekiz bitlik bir kod, on iki, on üç bitlik bir dinamik aralığı andırır.`,
    },
    {
      id: 'ch04-s4',
      title: 'T1, TDM & Dijital Omurga',
      narration: `Altmış dört kilobitlik bu kanalları bir kabloda birleştirmenin yolu zaman bölmeli çoklamadır. Her kanal kısa bir zaman diliminde konuşur, sonra sıra bir sonrakine geçer. Kuzey Amerika'da T1 sistemi, yirmi dört ses kanalını saniyede sekiz bin çerçevede, yani yüz yirmi beş mikrosaniyede bir birleştirir. Her çerçevede yüz doksan iki veri biti ve bir çerçeveleme biti vardır; toplam hız saniyede bin beş yüz kırk dört megabittir. Avrupa ve Türkiye'de kullanılan E1 ise otuz iki zaman dilimiyle saniyede iki nokta sıfır kırk sekiz megabit taşır. Bu sistemler PDH'dan SDH ve SONET'e, ardından optik taşıyıcılara uzanarak telefon şebekesinin tamamen dijital omurgasını kurdu. Dijital çağ artık gerçekten başlamıştı.`,
    },
  ],
  quiz: [
    {
      q: '8 kHz’de örneklenen, 300–3400 Hz bandıyla sınırlı bir ses sinyali için hangisi doğrudur?',
      options: [
        'Nyquist sınırı 8 kHz olduğundan örnekleme yetersizdir, aliasing kaçınılmazdır.',
        'Nyquist sınırı 4 kHz’tir; 8 kHz örnekleme 3,4 kHz’lik bant için 600 Hz’lik koruma payı bırakır.',
        'Örnekleme teoremi gereği en az 3,4 kHz ile örneklemek yeterlidir.',
        'Aliasing’i önlemek için örnekleme hızı sinyal frekansının altında olmalıdır.',
      ],
      answer: 1,
      explain: 'f_s > 2f_max = 6,8 kHz gerekir; 8 kHz bunu sağlar ve 4 kHz’e kadar 600 Hz’lik geçiş/koruma bandı bırakır. Pratikte öncesinde analog anti-aliasing filtresi kullanılır.',
    },
    {
      q: '8 bitlik kuantizörle tam ölçekli sinüzoidin SQNR’ı yaklaşık 49,9 dB’dir. Bit derinliği 12’ye çıkarılırsa SQNR yaklaşık ne olur?',
      options: ['55,9 dB', '61,9 dB', '74,0 dB', '99,8 dB'],
      answer: 2,
      explain: 'SQNR ≈ 6,02·B + 1,76 dB. Her ek bit +6,02 dB kazandırır: 49,9 + 4×6,02 ≈ 74,0 dB.',
    },
  ],
};
