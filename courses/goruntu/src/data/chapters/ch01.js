export default {
  id: 1,
  number: '01',
  label: 'TEMELLER',
  title: 'Piksel, Renk ve Uzay',
  subtitle: 'Sayıların tuvali: bit derinliği, renk uzayları, gama ve uzamsal frekans kavramı.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: 'piksel',
  labLabel: 'Piksel & Histogram Stüdyosu',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Sayıların Tuvali',
      narration: `Bir görüntünün bellekte kapladığı yer, iki sayının çarpımıyla belirlenir: piksel sayısı ve piksel başına bit derinliği. On iki megapiksellik bir fotoğraf, kırmızı, yeşil ve mavi kanalın her biri sekiz bitse toplam otuz altı megabayt ham veri demektir. Bit derinliği düştükçe basamaklar kabalaşır ve yumuşak geçişlerde bantlaşma ortaya çıkar. Tek bitlik bir görüntüde yalnızca siyah ve beyaz vardır; dört bit on altı gri tonu verir; on altı bit ise tıbbi görüntülerde gölgelerin içini görmemizi sağlar. Çözünürlük ise ayrıntı sınırını belirler: aynı sahneyi daha az pikselle kaydettiğinizde ince dokular kaybolur. Görüntü işlemeye başlamadan önce verinizin kaç bit ve kaç piksel olduğunu bilmek zorundasınız.`,
    },
    {
      id: 'ch01-s2',
      title: 'RGB Küpünden HSV’ye',
      narration: `İnsan gözü üç tür koni hücresiyle rengi kırmızı, yeşil ve mavi bileşenlerin karışımı olarak algılar. Bu yüzden ekranlar ve kameralar RGB uzayında çalışır. Üç kanal birer eksen olursa renkler bir küpün içinde yer alır; küpün köşegeni gri tonlarıdır. Ancak bir görüntüdeki nesneyi renkli olarak seçmek istediğinizde RGB elverişsizdir, çünkü ışık değişince üç kanal birden değişir. HSV uzayı rengi ton, doygunluk ve parlaklık olarak ayırır: ton rengin cinsini, doygunluk canlılığını, değer ise aydınlığını söyler. Böylece bir meyvenin ton aralığına göre seçilmesi kolaylaşır. Dönüşüm formülleri tersinirdir; ancak HSV, algısal olarak tam düzgün bir uzay değildir.`,
    },
    {
      id: 'ch01-s3',
      title: 'Gama ve İnsan Gözü',
      narration: `İnsan gözü parlaklıktaki değişimleri doğrusal değil, yaklaşık logaritmik algılar. Karanlık bir odadaki küçük bir ışık çok belirgin gelirken, parlak bir gündüz sahnesinde aynı miktar ışık fark edilmez. Bu yüzden kameralar ve ekranlar ışığı gama adı verilen bir kuvvet yasasıyla kodlar. Standart sRGB gama değeri yaklaşık iki virgül ikidir; yani kodlanmış bir değerin düşük seviyeleri, doğrusal ışığa göre çok daha geniş bir aralığı temsil eder. Görüntü işleme yaparken bulanıklaştırma, filtreleme ve parlaklık ekleme gibi işlemleri doğrusal ışıkta yapmak fiziksel olarak doğrudur. Gama kodlu bir görüntüyü doğrudan ortalamak koyu tonlarda yanlış sonuç verir. Bu ayrımı gözden kaçırmak, yeni başlayanların en sık yaptığı hatalardan biridir.`,
    },
    {
      id: 'ch01-s4',
      title: 'Uzamsal ve Frekans Dünyası',
      narration: `Bir görüntüye iki farklı gözlükle bakabiliriz. Uzamsal alanda pikseller komşularıyla yan yana durur; kenarlar, lekeler ve dokular burada görünür. Frekans alanında ise görüntü, farklı hızlarda salınan iki boyutlu dalgaların toplamı olarak temsil edilir. Alçak frekanslar yavaş değişen genel biçimleri ve aydınlatmayı, yüksek frekanslar ise ince ayrıntıları, kenarları ve gürültüyü taşır. Bu ikili bakış çok güçlüdür: uzamsal alanda karmaşık görünen bir filtreleme işlemi, frekans alanında spektrumu bir maske ile çarpmaya dönüşür. Görüntüyü sıkıştıran JPEG gibi yöntemler de tam olarak bu ilkeyi kullanır; gözün daha az duyarlı olduğu yüksek frekansları atar. Şimdi her iki dünyayı da adım adım kuracağız.`,
    },
  ],
  quiz: [
    {
      q: '4000 × 3000 piksellik, 24 bit (RGB, 8 bit/kanal) sıkıştırılmamış bir görüntü kaç MB yer kaplar?',
      options: ['12 MB', '24 MB', '36 MB', '72 MB'],
      answer: 2,
      explain: '12.000.000 piksel × 3 bayt = 36.000.000 bayt ≈ 36 MB (onluk MB). Bit cinsinden 12 MP × 24 bit = 288 Mbit.',
    },
    {
      q: 'Görüntüdeki aydınlatma değişiminden bağımsız olarak yalnızca rengin cinsine göre seçim yapmak için hangi renk uzayı en uygundur?',
      options: ['RGB', 'HSV (Ton–Doygunluk–Değer)', 'Gri seviye', 'Bit düzlemi'],
      answer: 1,
      explain: 'HSV’de ton (H) rengin cinsini ayrı bir eksende tutar; parlaklık (V) değişse bile ton aralığı görece sabit kalır. RGB’de ise ışık değişince üç kanal birlikte kayar.',
    },
  ],
};
