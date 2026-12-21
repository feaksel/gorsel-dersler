export default {
  id: 4,
  number: '04',
  label: 'CİSİMLER',
  title: 'Galois Cisimleri ve Reed-Solomon',
  subtitle: 'Bitler yerine baytlar, XOR’un ötesinde cisim aritmetiği: patlama hatalarına karşı cebirsel kalkan.',
  accent: '#fbbf24',
  accent2: '#6ee7b7',
  lab: 'rs',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'Baytlar ve Patlama Hataları',
      narration: `Hamming kodu tek bit hatalarında harikadır ama gerçek dünya tokat atmaz, patlama yapar. Bir CD çiziği, bir flaş bellekte bozulan hücre, bir kablosuz sönümleme aralığı art arda onlarca bitin birlikte bozulmasına yol açar. Tek bitlik kodu bu felaketten korumak zor ve verimsizdir. Reed ve Solomon'un 1960'taki dehası, bitleri gruplayıp birer sembole dönüştürmekti: sekiz bitlik baytlar alalım ve onları ikili cismin sekiz katlı genişlemesi olan iki yüz elli altı elemanlı bir cisimde sayalım. Artık bir sembolün bozulması, aynı yerde sekiz bitin birlikte bozulması demektir. Kod yalnızca bozulan sembollerin sayısını önemser; böylece en kötü durumdaki bir baytlık hata bile tek bir hata sayılır ve patlama hatalarına karşı doğal bir kalkan doğar.`,
    },
    {
      id: 'ch04-s2',
      title: 'GF(256) Aritmetiği',
      narration: `İki yüz elli altı elemanlı cisim, katsayıları sıfır ve bir olan yedi dereceye kadar polinomlardan oluşur ve sekiz bitlik baytlar bu polinomları temsil eder. Toplama yine özel veya işlemidir, yani bit düzeyinde XOR. Çarpma ise polinomların çarpılıp belirlenen ilkel, yani asal bir polinoma göre bölünmesidir. Reed-Solomon ve QR kodlarında kullanılan polinom, on altılık tabanda bir yüz on dokuz, yani x üzeri sekiz artı x üzeri dört artı x üzeri üç artı x kare artı bir polinomudur. Bu polinom sayesinde iki, çarpma altında cismin bütün sıfırdan farklı elemanlarını gezer: iki üzeri iki yüz elli beş bir eder. Böylece çarpma bölme yerine tabloda üs toplamaya indirgenir. Dikkat: AES şifrelemesindeki polinom farklıdır ve ilkel değildir.`,
    },
    {
      id: 'ch04-s3',
      title: 'Reed-Solomon Kodları (1960)',
      narration: `Reed-Solomon kodunun fikri tek cümleyle özetlenir: mesajı bir polinomun katsayıları say ve bu polinomu birden çok noktada değerlendir. Gönderilecek bilgi katsayılı bir polinomdur; verici bu polinomu noktalarda hesaplar ve n tane sembol gönderir. Alıcı elindeki bu değerlerden, bozulmuş olabilecek birkaç nokta varken asıl polinomu benzersiz biçimde geri kurar. Sistemli biçimde ise mesajın katsayıları doğrudan kod kelimesinin başında durur, sonuna bir üretici polinomuyla bölümden kalan denetim sembolleri eklenir. İki yüz elli beş, iki yüz yirmi üç kodunda iki yüz yirmi üç bilgi baytına otuz iki parite baytı eklenir; bu otuz iki bayt on altı baytlık rastgele hatayı düzeltmeye yeter. Kodun asıl gücü, patlama hatalarını sembol hatasına çevirmesindedir.`,
    },
    {
      id: 'ch04-s4',
      title: 'Berlekamp-Massey, Chien, Forney',
      narration: `RS kodunu kurtaran hesap, dedektiflik hikâyesidir. Alıcı önce alınan polinomu üretici polinomun köklerinde değerlendirip sendromları hesaplar. Amaç, hata konumlarını kökleri olarak taşıyan hata bulucu polinomu bulmaktır. Berlekamp ve Massey'in 1968 ve 1969'daki algoritması, sendrom dizisini en kısa doğrusal geri beslemeli kaydıracı üreten bu polinomu adım adım keşfeder. Ardından Chien araması hata bulucu polinomun köklerini bütün cisim elemanları arasında tarayıp hata konumlarını, yani üsleri bulur. Son adımda Forney formülü her konumdaki hatanın büyüklüğünü hesaplar ve semboller ters çevrilerek düzeltilir. Konumu bilinen silinmeler bu cebire ayrıca eklenir. Reed-Solomon, 2t denetim sembolü karşılığında t hata veya 2t silinme onarır.`,
    },
    {
      id: 'ch04-s5',
      title: 'RS(255,223): Derin Uzayın Kalkanı',
      narration: `Reed-Solomon'un en ünlü mensubu, iki yüz elli beş baytlık blokta iki yüz yirmi üç bilgi baytı taşıyan iki yüz yirmi üç, iki yüz elli beş kodudur. Otuz iki parite baytı en küçük mesafeyi otuz üçe çıkarır ve her blokta on altı baytlık rastgele hatayı düzeltir; oran yaklaşık yüzde seksen yedi buçuktur. Üstelik otuz iki sembole kadar silinme de onarılabilir. Bu yüzden kod, 1980'lerden itibaren derin uzay sondalarının telemetrisinde, sayısal uydu yayıncılığında, CD ve DVD'lerin çapraz geçmeli katmanlarında ve depolama sistemlerinde standart hâle geldi. Voyager'dan günümüze uzanan çizgide RS, evrişimli kodların ve LDPC'nin yanında dış kod olarak hep görevde kaldı. Cebir, mühendisliğin en sağlam aletlerinden biri oldu.`,
    },
  ],
  quiz: [
    {
      q: 'GF(2⁸) içinde Reed-Solomon ve QR kodlarında kullanılan asal polinom hangisidir?',
      options: [
        'x⁸ + x⁴ + x³ + x² + 1 (0x11D)',
        'x⁸ + x⁴ + x³ + x + 1 (0x11B, AES polinomu)',
        'x⁸ + x⁷ + x² + x + 1 (0x187)',
        'x⁸ + x⁵ + x³ + x + 1 (0x12B)',
      ],
      answer: 0,
      explain: 'Reed-Solomon ve QR kodları 0x11D = x⁸+x⁴+x³+x²+1 polinomunu kullanır; bu polinom asaldır ve 2 elemanını ilkel yapar. 0x11B AES’in indirgenemez polinomudur ama asal (ilkel) değildir; karıştırılmamalıdır.',
    },
    {
      q: 'RS(255,223) kodu tek bir blokta en fazla kaç rastgele bayt hatasını kesin olarak düzeltir?',
      options: ['8 bayt', '16 bayt', '32 bayt', '64 bayt'],
      answer: 1,
      explain: 'n − k = 255 − 223 = 32 denetim sembolü vardır. t = (n−k)/2 = 16 bayt rastgele hata düzeltilir; ayrıca en fazla 32 bilinen silinme (erasure) onarılabilir.',
    },
  ],
};
