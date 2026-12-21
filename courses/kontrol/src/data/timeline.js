// Tarihçe — 15 durak; gerçek fotoğraflar Wikimedia Commons'tan (lisans/atıf bilgileriyle)
export const timeline = [
  {
    year: '1788', title: 'Watt’ın santrifüj governoru', ch: 0, img: 'img/history/watt-governor.webp',
    text: 'James Watt, buhar makinesinin devrini yükten bağımsız tutmak için dönen bilyeli santrifüj governoru kullandı. Devir artınca bilyeler açılır, buhar vanası kısılır: geri beslemenin ilk endüstriyel zaferi.',
    credit: 'Boulton & Watt santrifüj governor (Science Museum, Londra) · Dr. Mirko Junge, CC BY 3.0, Wikimedia Commons',
  },
  {
    year: '1868', title: 'Maxwell: “On Governors”', ch: 1, img: 'img/history/maxwell.webp',
    text: 'James Clerk Maxwell, governorların kararlılığını diferansiyel denklemlerle inceledi. Karakteristik denklemin köklerinin sol yarı düzlemde olması gerektiğini göstererek kontrol teorisinin matematik temelini attı.',
    credit: 'James Clerk Maxwell gravürü (G. J. Stodart) · Public domain, Wikimedia Commons',
  },
  {
    year: '1892', title: 'Lyapunov ve kararlılık', ch: 3, img: 'img/history/lyapunov.webp',
    text: 'Aleksandr Lyapunov, “The General Problem of the Stability of Motion” doktora tezinde hareketin kararlılığını özdeğerler ve enerji benzeri fonksiyonlarla (Lyapunov fonksiyonu) inceleyen genel yöntemi kurdu.',
    credit: 'Aleksandr Lyapunov portresi · Public domain, Wikimedia Commons',
  },
  {
    year: '1908', title: 'Sperry’nin jiroskopik pusulası', ch: 12, img: 'img/history/sperry-gyrocompass.webp',
    text: 'Elmer Sperry, dönen jiroskopların uzayda yönünü korumasını kullanarak gemi ve uçaklar için güvenilir jiroskopik pusulalar geliştirdi. Jiroskop, kontrol döngülerinin vazgeçilmez ölçüm elemanı oldu.',
    credit: 'Sperry uçuş jiroskop pusulası · Hannes Grobe, CC BY 3.0, Wikimedia Commons',
  },
  {
    year: '1914', title: 'Sperry otopilotu: ilk uçuş kontrolü', ch: 12, img: 'img/history/sperry-gyroscope.webp',
    text: 'Sperry Gyroscope Company, jiroskopik ufuk ve yön jiroskobuyla çalışan otomatik pilot sistemini geliştirdi. 1914’te Paris’te düzenlenen yarışmada Lawrence Sperry, ellerini kaldırarak uçağın otopilotla dengede kaldığını gösterdi.',
    credit: 'Sperry yön jiroskobu · Hannes Grobe, CC BY-SA 2.5, Wikimedia Commons',
  },
  {
    year: '1922', title: 'Minorsky ve PID dümeni', ch: 6, img: null,
    text: 'Nicolas Minorsky, gemi dümeni için hata, hatanın integrali ve türevine dayanan üç terimli denetimi önerdi. Bugün PID adıyla anılan yapının ilk sistematik mühendislik uygulaması buydu.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1927', title: 'Black ve negatif geri besleme', ch: 0, img: 'img/history/harold-black.webp',
    text: 'Bell Labs’ta Harold Stephen Black, 4 Ağustos 1927’de negatif geri besleme kuvvetlendiricisinin fikrini not defterine yazdı. Yıllar sonra patent aldı: kazançtan feragat ederek doğrusallık, bant genişliği ve kararlılık kazandıran amplifikatörler doğdu.',
    credit: 'Harold Stephen Black (Worcester Polytechnic Institute yıllığı, 1921) · Public domain, Wikimedia Commons',
  },
  {
    year: '1932', title: 'Nyquist kararlılık ölçütü', ch: 5, img: null,
    text: 'Harry Nyquist, Bell Labs’taki geri beslemeli kuvvetlendiricilerin kararlılığını açık çevrim frekans yanıtının karmaşık düzlemdeki eğrisinin −1 noktasını sarmasıyla karar veren ölçütü yayımladı. Gecikmeli sistemlerde de işe yarayan bu geometrik bakış bugün hâlâ standarttır.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1940', title: 'Bode diyagramları', ch: 5, img: 'img/history/bode.webp',
    text: 'Hendrik Wade Bode, Bell Labs’ta geri beslemeli kuvvetlendiriciler için genlik ve fazın logaritmik frekans karşısındaki grafiklerini (Bode diyagramları) ve kazanç–faz ilişkisini geliştirdi. Frekans tasarımı mühendislerin günlük dili oldu.',
    credit: 'Hendrik Wade Bode · Public domain, Wikimedia Commons',
  },
  {
    year: '1942', title: 'Ziegler–Nichols ayar kuralları', ch: 6, img: null,
    text: 'John G. Ziegler ve Nathaniel B. Nichols, Taylor Instruments’ta PID denetleyici katsayılarını sürecin basamak yanıtından ya da salınım deneyinden hesaplayan pratik kuralları yayımladı. Modern otomatik ayarın (relay tuning, AMIGO) atası bu kurallardır.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1948', title: 'Wiener ve sibernetik', ch: 9, img: 'img/history/norbert-wiener.webp',
    text: 'Norbert Wiener’ın “Cybernetics” kitabı, canlılarda ve makinelerde kontrol ve haberleşmeyi geri besleme, gürültü ve istatistiksel kestirim kavramlarıyla tek bir çatı altında inceledi. Savaş yıllarındaki uçaksavar nişancılığı çalışmaları Wiener filtresine yol açtı.',
    credit: 'Norbert Wiener · Garry Olsh, CC0, Wikimedia Commons',
  },
  {
    year: '1960', title: 'Kalman filtresi', ch: 9, img: 'img/history/kalman.webp',
    text: 'Rudolf E. Kalman, “A New Approach to Linear Filtering and Prediction Problems” makalesiyle doğrusal sistemler ve Gauss gürültüsü için özyinelemeli, en iyi doğrusal durum kestiricisini (Kalman filtresi) yayımladı. Aynı yıl durum uzayında LQR ve gözlenebilirlik kuramı da şekillendi.',
    credit: 'Rudolf E. Kalman · Gert-Martin Greuel, CC BY-SA 2.0 DE, Wikimedia Commons',
  },
  {
    year: '1969', title: 'Apollo Guidance Computer', ch: 8, img: 'img/history/agc.webp',
    text: 'MIT Instrumentation Laboratory’nin geliştirdiği Apollo Guidance Computer, Ay Modülü ve Komuta Modülünde iniş, yörünge ve tutuş kontrolünü yönetti. Durum uzayı, Kalman filtresi ve dijital kontrolün ilk büyük gerçek zamanlı uygulamasıydı.',
    credit: 'Apollo Guidance Computer (AGC) · Steve Jurvetson, CC BY 2.0, Wikimedia Commons',
  },
  {
    year: '2010’lar', title: 'MEMS, quadrotor ve gimbal çağı', ch: 12, img: 'img/history/dji-phantom.webp',
    text: 'Mikroelektromekanik (MEMS) jiroskop ve ivmeölçerlerin ucuzlaması, küçük İHA’larda yüksek hızlı kaskad kontrolü ve Kalman filtresini standart hâle getirdi. Üç eksenli fırçasız gimbal motorları, kameraların sarsıntısız görüntü almasını kitleselleştirdi.',
    credit: 'DJI Phantom 3 Advanced · Jacek Halicki, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    year: '2020’ler', title: 'Otonom İHA ve yazılım tanımlı kontrol', ch: 12, img: 'img/history/bayraktar-tb2.webp',
    text: 'Bayraktar TB2 gibi uzun dayanıklı İHA’lar, yer istasyonundan bağımsız seyir, otonom kalkış-iniş ve güdümlü görevleri PID, kaskad kontrol, kazanç zamanlama ve kestiricilerle birleştirir. Kontrol artık giderek yazılım tanımlı ve veriyle ayarlanan bir disiplindir.',
    credit: 'Bayraktar TB2 · Bayhaluk, CC BY-SA 4.0, Wikimedia Commons',
  },
];
