export default {
  id: 5,
  number: '05',
  label: 'AĞ ANALİZÖRÜ',
  title: "Ağ Analizörü (VNA)",
  subtitle: 'S-parametreleri, Smith diyagramı, SOLT kalibrasyonu, port uzatma ve de-embed.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: 'vna',
  labLabel: 'VNA Kalibrasyon & S11',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'S-Parametreleri: İki Kapılı Dünya',
      narration: `Yüksek frekanslı bir devre parçasını gerilim ve akımla anlatmak zordur; bunun yerine gelen ve yansıyan dalgalarla anlatırız. Bir ağ analizörü, birinci kapıdan gelen a dalgasını gönderir ve her iki kapıdan çıkan yansıyan ve iletilen dalgaları ölçer. İkinci kapı uyumlu yüklüyken birinci kapıdan yansıyan dalganın gelen dalgaya oranı S on bir, ikinci kapıya iletilenin orana ise S yirmi bir denir. Örneğin büyüklüğü 0,2 olan S on bir, eksi 14 desibel yansıma ve 1,5 duran dalga oranı demektir; 0,95 büyüklüğündeki S yirmi bir ise yalnızca yarım desibel kayıp anlamına gelir. Pasif ve karşılıklı bir devrede S yirmi bir ile S on iki eşittir. Ölçümün temeli gelen, yansıyan ve iletilen dalgaların oranlarını bilmektir.`,
    },
    {
      id: 'ch05-s2',
      title: 'Yansıma ve Smith Diyagramı',
      narration: `Yansıma katsayısı, yük empedansı eksi elli ohm bölü yük empedansı artı elli ohm ile hesaplanır ve karmaşık bir sayıdır. Yetmiş beş ohmluk bir yük için 0,2 çıkar; bu 1,5 duran dalga oranı ve yaklaşık 14 desibel geri dönüş kaybı demektir. Yüz artı elli jay ohm gibi karmaşık bir yükte ise katsayı 0,4 artı 0,2 jay olur; büyüklüğü 0,447, duran dalga oranı 2,62 ve geri dönüş kaybı 7 desibeldir. Smith diyagramı bütün bu karmaşık empedansları tek bir daire içinde gösterir: merkez elli ohmdur, dış çember ise tam yansımadır. Seri bobin, paralel kondansatör gibi elemanlar noktayı merkeze doğru taşır. Empedans eşleme, bu diyagram üzerinde bir yol bulma sanatıdır. Smith diyagramında her nokta bir empedansa, her çizgi ise bir elemana karşılık gelir.`,
    },
    {
      id: 'ch05-s3',
      title: 'SOLT Kalibrasyonu',
      narration: `Bir ağ analizörünün ölçtüğü ham değerler doğrudan cihazın gerçek yansıması ve iletimi değildir; kablolar, konnektörler ve analizörün kendi yönlülük ve uyumsuzluk hataları sonuca karışır. SOLT kalibrasyonu bu hataları çözmek için dört standart kullanır: açık devre, kısa devre, elli ohm yük ve iletim hattı. Açık ve kısa devre mükemmel yansımayı, yük sıfır yansımayı, iletim ise birim iletimi temsil eder. Tek kapılı kalibrasyon üç hata terimini, iki kapılı kalibrasyon on iki terimli hata modelini belirler. Kalibrasyon öncesi yansıması 0,36 görünen yetmiş beş ohmluk bir yük, kalibrasyondan sonra gerçek değeri olan 0,20’ye ve 14 desibel geri dönüş kaybına oturur. Referans düzlemi artık konnektörün tam ucudur. Kalibrasyon standartlarının kalitesi, ölçümün tavan doğruluğunu belirler.`,
    },
    {
      id: 'ch05-s4',
      title: 'Port Uzatma ve Referans Düzlemi',
      narration: `Kalibrasyonu konnektör ucunda yaptıysanız, ölçmek istediğiniz çip bir metre ötedeki kartın üzerinde olabilir. Aradaki kablo sinyale gecikme ve frekansla artan bir faz dönmesi ekler. Dielektrik hız faktörü 0,66 olan bir metrelik koaksiyel kabloda yayılma hızı saniyede 1,98 çarpı on üzeri sekiz metredir; bu da tek yönlü 5,05 nanosaniye, yansımada ise gidiş dönüş 10,1 nanosaniye demektir. Bir gigahertzte S on bir fazı 3600 dereceyi aşan bir dönmeyle eksi 36,4 dereceye kayar. Port uzatma özelliği, bu gecikmeyi hesaba katarak referans düzlemini yazılımla kablonun diğer ucuna taşır. Frekans arttıkça küçük bir kablo uzunluğu bile fazı tamamen değiştirebilir. Port uzatma, koaksiyel kablonun gecikmesini ve kaybını da düzeltebilir.`,
    },
    {
      id: 'ch05-s5',
      title: 'Zaman Alanı ve De-embed',
      narration: `Frekans alanındaki S parametrelerini ters Fourier dönüşümüyle zaman alanına taşıdığınızda ağ analizörü bir yansıma ölçüm cihazına, yani TDR’ye dönüşür. Yansıma geliş zamanı, sinyalin kablodaki gidiş dönüş süresini verir. Hız faktörü 0,66 olan bir metrelik kabloda bu süre 10,1 nanosaniyedir; ekranda işaretçiyi bu noktaya koyduğunuzda 1,00 metre okunur. Konnektör ve kablo yansımaları, zaman kapısıyla ölçümden çıkarılabilir; böylece yalnızca test edilen parça görülür. De-embed ise fixture ve soket gibi ara yapıların S parametrelerini matematiksel olarak sonuçtan soyar. Böylece çipin gerçek performansı, test kartının etkisinden arındırılmış biçimde görünür. Zaman kapısı açıklığı, frekans çözünürlüğüne göre seçilir ve yansımaları ayırır.`,
    },
  ],
  quiz: [
    {
      q: '50 Ω referans empedansta 100 + j50 Ω’luk bir yükün yansıma katsayısı ve geri dönüş kaybı hangisidir?',
      options: ['Γ = 0,20; RL ≈ 14,0 dB', 'Γ = 0,447; RL ≈ 7,0 dB', 'Γ = 0,50; RL ≈ 6,0 dB', 'Γ = 0,333; RL ≈ 9,5 dB'],
      answer: 1,
      explain: 'Γ = (ZL − Z0)/(ZL + Z0) = (50 + j50)/(150 + j50) = 0,4 + j0,2. Büyüklük |Γ| = √(0,16 + 0,04) = 0,4472. RL = −20·log10(0,4472) ≈ 6,99 dB; VSWR = (1 + 0,4472)/(1 − 0,4472) ≈ 2,62.',
    },
    {
      q: 'Hız faktörü 0,66 olan 1 m uzunluğunda bir koaksiyel kablo, VNA kalibrasyon düzlemine bağlandığında yansıma (gidiş-dönüş) gecikmesi yaklaşık ne kadardır?',
      options: ['5,05 ns', '10,1 ns', '3,33 ns', '20,2 ns'],
      answer: 1,
      explain: 'v = 0,66·c ≈ 1,98×10⁸ m/s. Tek yönlü gecikme τ = 1 m / v ≈ 5,05 ns; yansıma iki yönlü yolu kat ettiği için gidiş-dönüş 2τ ≈ 10,1 ns olur. TDR işaretçisi bu süreyi 1,00 m olarak gösterir.',
    },
  ],
};
