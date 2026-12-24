// Tarihçe — 16 durak; gerçek arşiv fotoğrafları Wikimedia Commons'tan (lisans/atıf bilgileriyle)
export const timeline = [
  {
    year: '1801', title: 'Gauss ve Ceres’in yörüngesi', ch: 0, img: 'img/history/gauss.webp',
    text: 'Carl Friedrich Gauss, yalnızca 40 gün gözlemlenip Güneş arkasında kaybolan cüce gezegen Ceres’in yerini en küçük kareler yöntemiyle öngördü. Hata kuramı ve normal dağılım mühendisliğe bu başarıyla doğdu.',
    credit: 'Carl Friedrich Gauss portresi (C. A. Jensen, 1840) · Public domain, Wikimedia Commons',
  },
  {
    year: '1801', title: 'Ceres: en küçük karelerin ilk zaferi', ch: 0, img: 'img/history/ceres.webp',
    text: 'Giuseppe Piazzi’nin 1 Ocak 1801’de keşfettiği Ceres, Gauss’un kestirdiği konumun yarım derece içinde yeniden bulundu. Gürültülü gözlemlerden kesin yörünge çıkarma sanatı böylece kanıtlandı.',
    credit: 'Cüce gezegen Ceres (NASA Dawn görevi) · Public domain, Wikimedia Commons',
  },
  {
    year: '1810', title: 'Laplace ve Merkezi Limit Teoremi', ch: 1, img: 'img/history/laplace.webp',
    text: 'Pierre-Simon Laplace, çok sayıda bağımsız rastgele hatanın toplamının neden çan eğrisine yakınsadığını kanıtladı ve olasılık kuramını bilimsel çıkarımın merkezine yerleştirdi.',
    credit: 'Pierre-Simon Laplace (Jean-Baptiste Paulin Guérin) · Public domain, Wikimedia Commons',
  },
  {
    year: '1873', title: 'Galton tahtası ve çan eğrisi', ch: 1, img: 'img/history/galton.webp',
    text: 'Francis Galton, çiviler arasından düşen bilyelerin oluşturduğu fiziksel düzenekle (quincunx) bağımsız küçük sapmaların gözle görülür bir Gauss dağılımı kurduğunu sergiledi.',
    credit: 'Galton tahtası (Quincunx) · Wikimedia Commons, CC BY-SA 4.0',
  },
  {
    year: '1908', title: 'Jiroskoplu seyrüsefer ve sürüklenme', ch: 7, img: 'img/history/gyrocompass.webp',
    text: 'Hermann Anschütz-Kaempfe ve Elmer Sperry’nin jiroskop pusulaları, dış manyetik referans olmadan yön tutmayı sağladı; ancak mekanik sürtünme ve sürüklenme bütçelerini mühendisliğin gündemine taşıdı.',
    credit: 'Jiroskop pusulası (Algonquin) · CC BY-SA 3.0, Wikimedia Commons',
  },
  {
    year: '1933', title: 'Kolmogorov aksiyomları ve modern olasılık', ch: 3, img: null,
    text: 'Andrey Kolmogorov, olasılık kuramını ölçü kuramına dayalı üç temel aksiyomla birleştirdi. Çok boyutlu kovaryans matrisleri, stokastik süreçler ve filtreleme teorisi bu sağlam temele yaslandı.',
    credit: 'Tarihsel dönüm noktası · Grundbegriffe der Wahrscheinlichkeitsrechnung (1933)',
  },
  {
    year: '1946', title: 'ENIAC ve hesaplamalı istatistik', ch: 10, img: 'img/history/eniac.webp',
    text: 'İlk genel amaçlı elektronik bilgisayarlardan ENIAC, analitik çözüme direnen karmaşık olasılık ve yörünge integrallerini sayısal olarak saniyeler içinde hesaplama çağını başlattı.',
    credit: 'ENIAC programcıları (BRL arşivi, ~1947) · Public domain, Wikimedia Commons',
  },
  {
    year: '1946', title: 'Stanislaw Ulam ve Monte Carlo yöntemi', ch: 10, img: 'img/history/ulam.webp',
    text: 'Stanislaw Ulam ve John von Neumann, binlerce rastgele örnekleme koşumuyla karmaşık fiziksel sistemlerin başarı olasılığını kestiren Monte Carlo yöntemini geliştirdi.',
    credit: 'Stanislaw Ulam (Los Alamos kimlik kartı) · Public domain, Wikimedia Commons',
  },
  {
    year: '1960', title: 'Rudolf Kálmán ve optimal iz filtresi', ch: 8, img: 'img/history/kalman.webp',
    text: 'Rudolf E. Kálmán, gürültülü sensör ölçümleriyle dinamik hareket modelini özyinelemeli kovaryans döngüsüyle birleştiren Kalman filtresini yayımladı; radar iz takibi ve uzay seyrüseferi devrim geçirdi.',
    credit: 'Rudolf E. Kálmán · CC BY-SA 2.0 DE, Wikimedia Commons',
  },
  {
    year: '1966', title: 'Apollo ataletsel ölçüm birimi (IMU)', ch: 7, img: 'img/history/apollo-imu.webp',
    text: 'MIT Enstrümantasyon Laboratuvarı’nın geliştirdiği Apollo IMU ve güdüm bilgisayarı, Dünya’dan Ay’a giden yolculukta ataletsel sürüklenme, optik düzeltme ve 3σ hata bütçesini tarihe geçirdi.',
    credit: 'Apollo Ataletsel Ölçüm Birimi (MIT Müzesi) · CC0, Wikimedia Commons',
  },
  {
    year: '1969', title: 'Derin uzay antenleri ve hassas açı ölçümü', ch: 5, img: 'img/history/dsn.webp',
    text: 'Dev parabolik derin uzay antenleri, çok düşük SNR altında dar hüzme ve faz takibiyle miliradyan altı açısal belirsizlik sınırlarını zorladı.',
    credit: 'Goldstone Derin Uzay Haberleşme Kompleksi (NASA) · Public domain, Wikimedia Commons',
  },
  {
    year: '1978', title: 'Faz dizili radarlar ve elektronik tarama', ch: 6, img: 'img/history/phased-array.webp',
    text: 'Elektronik taramalı faz dizili radarlar (PESA/AESA), mekanik dönme olmadan mikro saniyelerde çoklu hedef izlemeye geçti; tarama açısı (cos θ) hata bütçesi tasarımın merkezine oturdu.',
    credit: 'Faz dizili radar istasyonu (Cape Cod, 1986) · Public domain, Wikimedia Commons',
  },
  {
    year: '1993', title: 'Doppler radomları ve ortam modelleme', ch: 6, img: 'img/history/radome.webp',
    text: 'Modern Doppler radar ağları, atmosferik kırılma, kargaşa bastırma ve 4/3 radyo ufku modellerini gerçek zamanlı sinyal işlemeye entegre etti.',
    credit: 'WSR-88D NEXRAD Doppler radar kubbesi · CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '1995', title: 'Küresel uydu seyrüseferi (GPS / GNSS)', ch: 12, img: 'img/history/navstar.webp',
    text: 'Tam operasyonel hâle gelen Navstar GPS takımyıldızı, CEP, R95, DRMS ve DOP metriklerini havacılıktan denizciliğe tüm mühendisliğin günlük diline soktu.',
    credit: 'Navstar GPS Block IIF uydusu (NASA/USAF) · Public domain, Wikimedia Commons',
  },
  {
    year: '2005', title: 'Uçuş testleri ve 3σ kabul mühendisliği', ch: 12, img: 'img/history/flight-test.webp',
    text: 'Yüksek hassasiyetli RTK-GNSS ve optik izleme referanslarıyla yürütülen modern uçuş testleri, sahadaki veriden sistematik sapma (bias) ve rastgele σ ayrıştırmasını standartlaştırdı.',
    credit: 'NASA araştırma uçuş testi (F-15B / F-18B) · Public domain, Wikimedia Commons',
  },
  {
    year: '2020+', title: 'Otonom araçlar ve çoklu sensör 3σ zarfları', ch: 12, img: 'img/history/waymo.webp',
    text: 'LIDAR, radar, kamera ve MEMS IMU füzyonuna dayanan otonom platformlar, her milisaniyede kovaryans elipsleri ve 3σ güvenlik zarflarıyla gerçek zamanlı karar veriyor.',
    credit: 'Otonom araç sensör takımı (LIDAR/kamera/radar) · CC BY-SA 4.0, Wikimedia Commons',
  },
];
