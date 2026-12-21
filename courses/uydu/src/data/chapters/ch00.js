export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Uydu Neden Düşmez?',
  subtitle: 'Bir uydu düşmez; çünkü yatay hızı o kadar büyüktür ki Dünya’nın kavisli yüzeyi ondan aynı hızda kaçar.',
  accent: '#6c8cff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Düşmeyen Taş',
      narration: `Başınızın üzerinde 400 kilometre yüksekte bir uydu, saniyede yaklaşık sekiz kilometre hızla ilerliyor. Onu yukarıda tutan bir direk ya da destek yoktur; aslında uydu sürekli düşmektedir. Newton’un ünlü top gediğini hatırlayın: çok yüksek bir dağdan yatay olarak fırlatılan bir gülle, hızı arttıkça daha uzağa gider. Yeterince hızlı fırlatılırsa, düşerken Dünya’nın kavisli yüzeyi ondan aynı hızda kaçar ve gülle hiç yere ulaşamaz. Uydu tam olarak bunu yapar: düşer, ama sürekli ıskalar. Bu ders boyunca o düşüşü hesaplayacak, dinleyecek ve yöneteceğiz. Bu yüzden yörünge bir denge değil, kusursuz zamanlanmış bir düşüştür; hızı biraz düşse yere yaklaşır, biraz artsa yükselir.`,
    },
    {
      id: 'ch00-s2',
      title: 'Kütleçekim ve Merkezcil İvme',
      narration: `Bir uydunun neden düştüğünü anlamak için iki kuvveti değil, tek bir kuvveti düşünmek yeterlidir: kütleçekim. Dünya uyduyu kendi merkezine doğru çeker; bu çekim, dairesel yörüngede gereken merkezcil ivmeyi sağlar. Gerekli ivme v kare bölü r’dir ve yerçekimi ivmesi G çarpı M bölü r kareye eşitlenirse hız, karekök içinde μ bölü r çıkar. Burada μ, Dünya’nın kütleçekim parametresidir ve yaklaşık üç yüz doksan sekiz bin altı yüz kilometre küp bölü saniye karedir. 400 kilometre irtifada hız yedi virgül altmış yedi kilometre bölü saniye, periyot ise doksan iki virgül dört dakikadır. Bu iki büyüklük, tüm yörünge hesaplarının başlangıç noktasıdır ve mühendisler önce hızı, sonra periyodu bu tek bağıntıdan türetir.`,
    },
    {
      id: 'ch00-s3',
      title: 'Bir Radyo Bipinden Yörüngeye',
      narration: `Bu düşünce bir anda doğmadı. 1609’da Kepler, gezegenlerin elips çizdiğini ve eşit zamanlarda eşit alan taradığını gösterdi; 1687’de Newton, bu düzenin kütleçekim yasasından çıktığını ortaya koydu. 1957’de Sputnik 1, Dünya yörüngesine yerleşen ilk yapay uydu oldu; yirmi bir megahertz civarında yaydığı bip sinyalleri dünyanın dört bir yanındaki amatör radyo operatörleri tarafından dinlendi. 1958’de Explorer 1, Van Allen radyasyon kuşaklarını keşfetti. 1962’de Telstar 1, Atlantik ötesine canlı televizyon ve telefon taşıdı. Her adımda aynı soru vardı: bir cismi yörüngede tutup onunla nasıl konuşuruz? Bugün binlerce aktif uydu aynı mirasın üzerinde çalışıyor; haberleşmeden konumlamaya, gözlemden bilimsel araştırmaya kadar her şey bu yörünge fikriyle başladı.`,
    },
  ],
  quiz: [
    {
      q: 'Bir uydunun yere düşmemesini en iyi açıklayan ifade hangisidir?',
      options: [
        'Uydunun kütlesi çok küçük olduğu için kütleçekim onu etkilemez.',
        'Uydu yeterli yatay hızla hareket ettiği için düşerken Dünya’nın kavisli yüzeyi de altından kaçar; yüzeye hiç ulaşamaz.',
        'Uzayda hava olmadığı için sürtünme kuvveti uyduyu yukarıda tutar.',
        'Uydunun üzerindeki güneş panelleri kütleçekimi dengeler.',
      ],
      answer: 1,
      explain: 'Kütleçekim her yükseklikte etkindir; uydu serbest düşüştedir. Yeterli yatay hızda düşüş miktarı ile Dünya yüzeyinin kavisi aynı hızda aşağı kaydığı için uydu yüzeye değmeden sürekli yörüngesinde kalır.',
    },
    {
      q: 'Dünya yarıçapı 6371 km alındığında 400 km irtifadaki dairesel bir yörüngenin yaklaşık hızı ve periyodu nedir?',
      options: [
        '7,67 km/s ve 92,4 dakika',
        '11,2 km/s ve 24 saat',
        '3,07 km/s ve 92,4 dakika',
        '7,9 km/s ve 48 dakika',
      ],
      answer: 0,
      explain: 'r = 6371 + 400 = 6771 km alınır. v = √(μ/r) = √(398600/6771) ≈ 7,67 km/s; T = 2π√(r³/μ) ≈ 5545 s ≈ 92,4 dk. 3,07 km/s GEO hızıdır; 11,2 km/s Dünya yüzeyindeki kaçış hızıdır.',
    },
  ],
};
