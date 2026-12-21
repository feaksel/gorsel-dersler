export default {
  id: 7,
  number: '07',
  label: 'ÇİZGELER',
  title: 'LDPC Kodları',
  subtitle: 'Seyrek bir H matrisi ve iki parçalı bir çizge: inançlar kenarlarda dolaşıp hataları eritirken.',
  accent: '#34d399',
  accent2: '#38bdf8',
  lab: 'ldpc',
  scenes: [
    {
      id: 'ch07-s1',
      title: "Gallager'ın Otuz Yıl Bekleyen Fikri",
      narration: `1960 yılında MIT'de doktora öğrencisi olan Robert Gallager, düşük yoğunluklu parite denetim kodlarını önerdi. Fikir, parite denetim matrisinin neredeyse tamamen sıfırlardan oluşmasıydı: her sütunda yalnızca üç, her satırda yalnızca altı tane bir bulunan düzenli bir tasarımda kod oranı yarım civarında olur. Gallager yalnızca kodu değil, bu seyrek çizge üzerinde mesajları tekrar tekrar güncelleyen olasılıksal bir çözücüyü de tanımladı. Fakat 1960'ların bilgisayarları bu yinelemeli hesabı taşıyamayacak kadar zayıftı; fikir otuz yıl boyunca karanlıkta kaldı. 1996'da David MacKay ve Radford Neal, turbo kodların başarısının bu eski fikri aydınlattığını fark etti. LDPC, yinelemeli çözümlemeyle Shannon sınırına en çok yaklaşan kod ailesi olarak yeniden doğdu.`,
    },
    {
      id: 'ch07-s2',
      title: 'H Matrisi ve Tanner Çizgesi',
      narration: `LDPC kodunu okumak için iki arkadaşımız var: seyrek parite denetim matrisi ve onun çizgesi. Matrisin n sütunu değişken düğümlerine, yani kod bitlerine; m satırı ise denetim düğümlerine, yani parite denklemlerine karşılık gelir. Matristeki her bir, çizgede bir değişken ile bir denetim düğümünü birleştiren bir kenar açar. Bir değişken düğümünün derecesi kaç denkleme katıldığını, bir denetim düğümünün derecesi kaç biti denetlediğini söyler. Düzenli bir kodda bütün değişkenler aynı dereceye, bütün denetimler aynı dereceye sahiptir ve tasarım oranı bir eksi değişken derecesi bölü denetim derecesidir. Örneğin her değişkenin üç denetime, her denetimin altı değişkene bağlandığı düzenli bir tasarımda oran, bir eksi üç bölü altı, yani ikide birdir. Çizgedeki kısa döngüler, özellikle dörtgenler, inanç yayılımını yanıltabilir; iyi kodlar en küçük döngüyü olabildiğince uzun tutar.`,
    },
    {
      id: 'ch07-s3',
      title: 'İnanç Yayılımı (Sum-Product)',
      narration: `LDPC çözücü, çizgenin kenarlarında logaritmik olabilirlik oranları taşır. Başlangıçta her değişken düğümü kanaldan gelen kendi LLR'sini bilir. Değişken düğüm, bir denetime gönderirken kendi kanal bilgisiyle diğer bütün denetimlerden aldığı mesajları toplar. Denetim düğümü ise gelen mesajların yarısının hiperbolik tanjantını alıp çarpar, sonra sonucun iki katının ters tanjantını hesaplayarak her komşuya geri yollar; bu kural, denetim düğümünün çiftlik kısıtını sağlaması gerektiği fikrinden doğar. Birkaç tur sonunda her değişkenin toplam LLR'sinin işareti kararı verir ve sendrom sıfırlanırsa durulur. Hesaplama dostu türevi, tanjant çarpımı yerine en küçük mutlak değeri alan küçültmeli toplam algoritmasıdır.`,
    },
    {
      id: 'ch07-s4',
      title: 'Derece Dağılımı ve Kapasiteye Yolculuk',
      narration: `Gallager'ın düzenli kodları iyiydi, ama düzensiz kodlar daha da iyi çıktı. 2001'de Richardson, Shokrollahi ve Urbanke, değişken ve denetim düğümlerinin farklı derecelerde karıştığı düzensiz tasarımların eşiklerini yoğunluk evrimiyle hesapladı. Biraz yüksek dereceli değişken düğümleri tüm çizgeyi hızla toparlarken, bol sayıda düşük dereceli düğümler de zayıf bitleri tek tek kurtarır; ikisinin karışımı, en iyi düzenli koddan çok daha düşük bir gürültü eşiği verir. EXIT çizgileri bu iyileşmeyi görsel olarak okumayı sağlar: iki çözücünün bilgi eğrileri arasındaki boşluk, yinelemeler ilerledikçe kapanır. Uzun bloklu, iyi tasarlanmış düzensiz LDPC kodları yarım oranda Shannon sınırına onda bir desibelin altında yaklaşan eşikler verir. Ama çok düşük hata oranlarında kısa döngülerden ve tuzak kümelerinden doğan hata tabanlarıyla uğraşmak gerekir.`,
    },
    {
      id: 'ch07-s5',
      title: 'LDPC Nerede Çalışıyor?',
      narration: `Bugün LDPC, iletişim altyapısının görünmez işçisidir. DVB-S2 uydu standardı 2003'ten beri on altı bin iki yüz ya da altmış dört bin sekiz yüz bitlik bloklarla LDPC'yi dışta BCH koduyla birlikte kullanır. Wi-Fi 6 ve Wi-Fi 7, altı yüz kırk sekiz ile bin dokuz yüz kırk dört bit arasında değişen kısa bloklarla aynı aileyi taşır. 5G NR veri kanalları iki temel çizge olan BG1 ve BG2 üzerine kurulu yarı döngüsel LDPC kullanır; esnek yükseltme boyutu sayesinde birkaç yüz bitten on binlerce bite kadar tek mimariyle çalışılır. Katı hal sürücülerinde LDPC, hücrelerin analog seviyelerini yumuşak bilgiye çevirip yüzlerce kez yineleyerek veri ömrünü uzatır. Seyrek bir matris ve inatçı bir inanç yayılımı, modern dünyayı ayakta tutan sessiz bir kalkandır.`,
    },
  ],
  quiz: [
    {
      q: 'LDPC kodunun inanç yayılımı çözücüsünde bir denetim düğümü, komşularına göndereceği mesajı nasıl hesaplar?',
      options: [
        'Gelen bütün mesajları toplar ve ikiye böler.',
        'Gelen mesajların yarısının tanjantlarının çarpımını alır, sonucun iki katının ters tanjantını hesaplar (küçültmeli toplamda en küçük mutlak değer yaklaşımı kullanılır).',
        'Yalnızca en büyük mesajı seçip diğerlerini atar.',
        'Kanal LLR’sini doğrudan kopyalar.',
      ],
      answer: 1,
      explain: 'Çiftlik (XOR) kısıtı altında sum-product güncellemesi tanh çarpımı ve 2·atanh içerir: L_c→v = 2 atanh Π tanh(L_v′→c/2). Donanımda daha ucuz olan küçültmeli toplam, bu ifadeyi en küçük mutlak değere indirger.',
    },
    {
      q: '5G NR’de LDPC ve Polar kodların kullanım yerleri için hangisi doğrudur?',
      options: [
        'LDPC kontrol kanallarında (PDCCH/PBCH), Polar veri kanallarında (PDSCH/PUSCH) kullanılır.',
        'LDPC veri kanallarında (PDSCH/PUSCH), Polar ise kontrol kanallarında (PBCH, PDCCH, uzun UCI) kullanılır.',
        'Her ikisi de yalnızca rastgele erişim kanalında kullanılır.',
        '5G NR yalnızca Turbo kod kullanır.',
      ],
      answer: 1,
      explain: '3GPP TS 38.212’ye göre 5G NR veri taşıma kanalları LDPC (BG1/BG2), kontrol kanalları ise Polar kodlarla korunur (küçük UCI blokları için Reed-Muller/simpleks ayrıdır).',
    },
  ],
};
