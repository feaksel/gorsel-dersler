export default {
  id: 3,
  number: '03',
  label: '2B/3B KOVARYANS & CEP',
  title: '2B ve 3B Saçılma — Kovaryans Elipsi, CEP ve DRMS',
  subtitle: '1B’den 2B’ye olasılık tuzağı, kovaryans matrisi P, özdeğer geometrisi ve CEP–R95–DRMS sözlüğü.',
  accent: '#818cf8',
  accent2: '#38bdf8',
  lab: 'covariance',
  labLabel: '2B Kovaryans & CEP',
  scenes: [
    {
      id: 'ch03-s1',
      title: '1B’den 2B’ye Geçiş Tuzağı',
      narration: `Belirsizlik mühendisliğindeki en şaşırtıcı gerçeklerden biri boyut arttıkça olasılıkların hızla düşmesidir. Bir boyutta üç sigma yüzde doksan dokuz virgül yetmiş üç kapsama verir. Peki yatay ve dikey eksenlerde eşit standart sapmalı iki boyutlu dairesel bir dağılımda bir sigma yarıçaplı dairenin içine noktaların yüzde kaçı düşer? Altmış sekiz değil, yalnızca yüzde otuz dokuz virgül otuz beş! İki sigma dairesi yüzde seksen altı virgül kırk yedi, üç sigma dairesi ise yüzde doksan sekiz virgül seksen dokuz kapsar. Çünkü iki eksenin kareleri toplamı iki serbestlik dereceli ki-kare dağılımına uyar ve dairesel sınır kare kutunun köşelerini keser. İki boyutta yüzde doksan dokuz virgül yetmiş üç kapsama elde etmek için yarıçap üç değil yaklaşık üç virgül kırk dört sigma gerekir.`,
    },
    {
      id: 'ch03-s2',
      title: 'Kovaryans Matrisi ve Elipsin Dönmesi',
      narration: `Gerçek dünyada hatalar nadiren kusursuz bir daire oluşturur. Örneğin bir radarın menzil hatası on metre iken çapraz menzil hatası yüz metre olabilir. Bu anizotropik belirsizliği ikiye iki kovaryans matrisi P ile temsil ederiz. Köşegen elemanlar x ve y eksenlerindeki varyanslardır: sigma x kare ve sigma y kare. Köşegen dışı elemanlar ise iki eksen arasındaki korelasyonu, yani ro çarpı sigma x çarpı sigma y terimini taşır. Korelasyon sıfırsa elips koordinat eksenlerine paralel oturur. Korelasyon sıfırdan farklıysa elips döner; yani bir eksende pozitif hata gördüğünüzde diğer eksende de belirli bir yöne kayma beklersiniz. Köşegen dışı terimleri ihmal edip elipsi daire sanmak, hem gerçek en uzun belirsizlik eksenini hem de güvenli koridor açısını yanlış hesaplamanıza yol açar.`,
    },
    {
      id: 'ch03-s3',
      title: 'Özdeğerler, Özvektörler ve 3B Elipsoid',
      narration: `Eğik bir kovaryans elipsini anlamanın en temiz yolu, onun doğal eksenlerine bakmaktır. Kovaryans matrisi simetrik ve pozitif yarı tanımlı olduğu için her zaman birbirine dik özvektörlere sahiptir. Bu özvektörler elipsin büyük ve küçük eksenlerinin doğrultusunu gösterir. Karşılık gelen özdeğerlerin karekökleri ise bu doğal eksenler boyunca bir sigma yarı uzunluklarını verir. Üç boyuta çıktığımızda üçe üç kovaryans matrisi uzayda yönlenmiş bir hata elipsoidi tanımlar. Dikkat: üç boyutlu bir kürede bir sigma yarıçapı yalnızca yüzde on dokuz virgül dokuz, iki sigma yüzde yetmiş üç virgül dokuz, üç sigma ise yüzde doksan yedi virgül bir olasılık kapsar. Üç boyutta yüzde doksan dokuz kapsama için yaklaşık üç virgül otuz yedi sigma ölçeği gerekir.`,
    },
    {
      id: 'ch03-s4',
      title: 'CEP, R95, DRMS ve 2DRMS Sözlüğü',
      narration: `Farklı mühendislik disiplinleri iki boyutlu saçılmayı farklı metriklerle raporlar ve bunları birbirine karıştırmak büyük tasarım hatalarına yol açar. CEP, yani Dairesel Olası Hata, noktaların tam yüzde ellisini içine alan dairenin yarıçapıdır; dairesel Gauss dağılımında bir nokta on yedi yetmiş dört sigmaya eşittir. DRMS, kök ortalama kare uzaklıktır ve dairesel durumda kök iki sigma, yani yaklaşık yüzde altmış üç virgül iki olasılık verir. 2DRMS yaklaşık yüzde doksan sekiz virgül iki, R95 ise yüzde doksan beş kapsama yarıçapıdır ve iki virgül kırk dört yedi sigmaya denk gelir. R95 değeri aynı sensörde CEP değerinin iki katından büyüktür. Bir şartnamede elli metre yazıyorsa ilk sorunuz şu olmalıdır: bu CEP mi, DRMS mi, yoksa R95 mi?`,
    },
  ],
  quiz: [
    {
      q: 'İki boyutlu izotropik (σ_x = σ_y = σ, ρ = 0) Gauss dağılımında 1σ yarıçaplı dairenin içine düşen olasılık yaklaşık kaçtır?',
      options: ['%68,27', '%50,00', '%39,35', '%19,90'],
      answer: 2,
      explain: '2B dairesel Gauss dağılımında P(r ≤ kσ) = 1 − exp(−k²/2) formülü geçerlidir. k = 1 için 1 − e^(−0,5) ≈ 0,3935 (%39,35) bulunur.',
    },
    {
      q: 'σ_x = σ_y = 20 m (ρ = 0) olan bir 2B konum hatasının CEP (%50) değeri yaklaşık kaç metredir?',
      options: ['10,0 m', '20,0 m', '23,5 m', '49,0 m'],
      answer: 2,
      explain: 'İzotropik 2B Gauss için CEP = √(2 ln 2)·σ ≈ 1,1774·σ olur. 1,1774 × 20 ≈ 23,55 m.',
    },
  ],
};
