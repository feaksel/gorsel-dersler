export default {
  id: 3,
  number: '03',
  label: 'ZAMAN CEVABI',
  title: 'Zaman Cevabı ve Kararlılık',
  subtitle: 'Bir tık, bir salınım, bir oturma: birinci ve ikinci mertebe sistemlerin karakteri ve Routh-Hurwitz testi.',
  accent: '#5ad7e8',
  accent2: '#b48cff',
  lab: 'pid',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Birinci Mertebe: Zaman Sabiti',
      narration: `Birinci mertebe bir sistemin transfer fonksiyonu kazanç bölü zaman sabiti çarpı s artı bir biçimindedir. Girişe basamak uygulandığında çıkış, sıfırdan başlayıp son değere üstel bir eğriyle yaklaşır; eğrinin en dik olduğu yer başlangıçtır. Zaman sabiti bu yükselişin hızını belirler. Değişimin yüzde altmış üç nokta ikisi bir tau’da, yüzde doksan beşi üç tau’da, yüzde doksan dokuz nokta üçü beş tau’da tamamlanır. Aşma yoktur, salınım yoktur; sistem her zaman kararlıdır çünkü tek kutbu eksi bir bölü tau’da, yani sol yarı düzlemdedir. Frekans ekseninde ise aynı zaman sabiti sistemin köşe frekansını belirler; geniş bant demek hızlı zaman cevabı, dar bant demek yavaş ama gürültüye dayanıklı bir sistem demektir.`,
    },
    {
      id: 'ch03-s2',
      title: 'İkinci Mertebe: ζ ve ωn',
      narration: `İkinci mertebe sistemlerin davranışını iki sayı belirler: doğal frekans omega n ve sönüm oranı zeta. Standart transfer fonksiyonu, omega n kare bölü s kare artı iki zeta omega n s artı omega n kare biçimindedir. Kutuplar eksi zeta omega n artı eksi kök içinde omega n kök bir eksi zeta kare olarak yerleşir. Sönüm oranı sıfırsa kutuplar sanal eksendedir ve sistem hiç sönümlenmeden salınır. Sıfır ile bir arasındaysa karmaşık eşlenik kutuplar vardır; çıkış salınarak söner. Tam olarak birde kutuplar çakışır, buna kritik sönüm denir ve sistem salınmadan mümkün olan en hızlı biçimde oturur. Birden büyükse sistem aşırı sönümlüdür, iki ayrı gerçek kutbu vardır ve yavaşlar. Kontrol tasarımında sıkça zeta için sıfır virgül altı ile sıfır virgül sekiz arası hedeflenir.`,
    },
    {
      id: 'ch03-s3',
      title: 'Aşma, Yerleşme, Oturma',
      narration: `Bir basamak cevabını değerlendirmek için birkaç ölçü kullanırız. Yükselme süresi, çıkışın son değerin yüzde onundan yüzde doksanına ulaşma süresidir. Tepe zamanı, ilk en yüksek noktaya ulaşılan süredir ve yaklaşık pi bölü sönümlü doğal frekansa eşittir. Aşma yüzdesi, tepe değerinin son değeri aşan kısmının yüzde oranıdır; sönüm oranı yalnızca bu orana bağlıdır ve zeta yarım olduğunda yaklaşık yüzde on altı nokta üç çıkar. Yerleşme süresi, cevabın son değerin yüzde iki bandına girip bir daha çıkmadığı süredir ve kabaca dört bölü zeta omega n alınır. Kalıcı hata ise son değerle hedef arasındaki farktır. Bu dört ölçü, farklı denetleyicileri aynı dilde karşılaştırmamızı sağlar.`,
    },
    {
      id: 'ch03-s4',
      title: 'Routh-Hurwitz: Kararlılık Testi',
      narration: `Bir sistemin kararlı olup olmadığını anlamak için bütün kutupları tek tek bulmak gerekmez. Routh-Hurwitz ölçütü, yalnızca karakteristik polinomun katsayılarına bakarak sağ yarı düzlemde kaç kutup bulunduğunu söyler. Katsayılar bir tabloya zigzag biçiminde yerleştirilir; ilk sütundaki işaret değişimlerinin sayısı kararsız kutup sayısına eşittir. Örneğin s küp artı altı s kare artı on bir s artı altı polinomunda bütün katsayılar pozitiftir ve tablonun ilk sütunu altı, on, altı olur; hiç işaret değişimi yoktur, üç kutup da sol yarı düzlemdedir. Katsayılardan biri sıfır veya negatifse ya da bir satır sıfır çıkarsa özel kurallar devreye girer. Ölçüt, kazanç değişirken kararlılık sınırını bulmanın da en hızlı yoludur.`,
    },
  ],
  quiz: [
    {
      q: 'Sönüm oranı ζ = 0,5 olan ikinci mertebe bir sistemin basamak cevabındaki aşma yüzdesi yaklaşık kaçtır?',
      options: ['%4,3', '%16,3', '%35,0', '%50,0'],
      answer: 1,
      explain: 'Mp = 100·e^(−πζ/√(1−ζ²)) = 100·e^(−π·0,5/√0,75) ≈ %16,3. ζ = 0,707 için aşma %4,3’e düşer.',
    },
    {
      q: 'Routh-Hurwitz tablosunda ilk sütunda iki kez işaret değişimi görülüyorsa bu ne anlama gelir?',
      options: [
        'Sistemde iki tane sağ yarı düzlem kutbu vardır ve kararsızdır',
        'Sistemde iki tane sıfır vardır',
        'Sistem kritik sönümlüdür',
        'Kazanç iki katına çıkarılmalıdır',
      ],
      answer: 0,
      explain: 'Routh ilk sütunundaki işaret değişimi sayısı, sağ yarı düzlemdeki kök sayısına eşittir. İki değişim, iki kararsız kutup demektir.',
    },
  ],
};
