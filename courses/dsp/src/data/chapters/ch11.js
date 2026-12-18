export default {
  id: 11,
  number: '11',
  label: 'HABERLEŞME KÖPRÜSÜ',
  title: "Haberleşme DSP'sine Köprü",
  subtitle: 'Karma sinyaller, IQ, dijital aşağı çevirme, eşleşen filtre ve yazılım tanımlı radyonun kapısı.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'iq',
  labLabel: 'IQ & Dijital Aşağı Çevirme',
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Karma Sinyal ve IQ',
      narration: `Gerçek bir sinüzoidi A kosinüs omega t artı fi diye yazarız. Euler özdeşliğiyle bu ifade, karmaşık bir düzlemin gerçek kısmı olarak da görülebilir: reel kısım eşittir I, sanal kısım eşittir Q. Karmaşık gösterimde pozitif ve negatif frekanslar birbirinden ayırt edilebilir; oysa gerçek bir sinyalde spektrum her zaman sıfır etrafında simetriktir. Bu yüzden band geçiren bir sinyalin tüm bilgisini tek bir karmaşık zarf, yani I ve Q çifti taşır. I/Q düzleminde genlik ve faz bir vektörün uzunluğu ve açısı olur; dijital modülasyonların takımyıldızları tam olarak bu düzlemde çizilir. Karmaşık sinyalleri örneklemek için iki gerçek çevirici kanalı kullanılır; kablolu ve kablosuz alıcılarda I ve Q ayrı ayrı sayısallaştırılır.`,
    },
    {
      id: 'ch11-s2',
      title: 'Dijital Aşağı Çevirme (DDC)',
      narration: `Bir radyo sinyalini taşıyıcı frekansından taban banda indirmenin yolu, onu karmaşık bir üstel ile çarpmaktır. Sayısal kontrollü osilatör kosinüs ve eksi sinüs üretir; girişle çarpım sonucu karmaşık taban bant sinyali elde edilir. Gerçek bir kosinüsle çarpmak iki kopya oluşturur ve bunlardan biri filtreyle zorlukla ayrılır; karmaşık karıştırma ise negatif frekansları doğrudan taşıyarak bu sorunu ortadan kaldırır. Daha sonra alçak geçiren filtre yan bantları temizler ve ondalık indirici örnekleme hızını düşürür. Kaskad yapı, geniş bantlı bir veri akışını işlemeye uygun dar bir banda indirger. Sayısal osilatörün frekansı her an değiştirilebildiği için aynı DDC zinciri farklı kanallara yazılımla yönlendirilebilir.`,
    },
    {
      id: 'ch11-s3',
      title: 'Eşleşen Filtre ve Darbe Şekillendirme',
      narration: `Beyaz Gauss gürültüsü içinde bilinen bir darbeyi algılamanın en iyi yolu eşleşen filtredir. Dürtü yanıtı, beklenen darbenin ters zamanlı kopyasıdır; çıkış ise darbenin otokorelasyonudur ve tam örnekleme anında en yüksek tepe değerini verir. Böylece işaret-gürültü oranı teorik olarak en büyüklenir. Vericide ise semboller arası girişimi sınırlamak için karekök yükseltilmiş kosinüs gibi darbe şekillendirme filtreleri kullanılır. Alıcıdaki eşleşen filtre ile birlikte toplam yükseltilmiş kosinüs yanıtı oluşur ve göz diyagramı temiz bir açıklık gösterir. Yuvarlanma faktörü bant genişliği ile zaman alanı kuyruğu arasında denge kurar. Göz diyagramı, birçok sembol periyodunun üst üste bindirilmesiyle çizilir; açıklığın genişliği gürültü payının bir göstergesidir.`,
    },
    {
      id: 'ch11-s4',
      title: 'Sembol Zamanlama ve SDR Zinciri',
      narration: `Alıcı, göndericinin sembol anlarını bilmez; zamanlama kayması göz diyagramını kapatır. Gardner veya erken-geç zamanlama dedektörleri örnekleri doğru anlara kaydırmak için geri beslemeli bir döngü kullanır. Taşıyıcı frekans ve faz kayması da Costas döngüsü gibi yapılarla düzeltilir. Bütün bu zincir yazılım tanımlı radyoda esnek biçimde birleşir: anten, düşük gürültülü yükselteç ve çevirici sonrası ADC, ardından DDC, filtreleme, demodülasyon ve bit kararı. Aynı donanım farklı yazılımlarla FM dinleyebilir, uydu görüntüsü çözebilir ya da bir sayısal standardı demodüle edebilir. RTL-SDR gibi ucuz alıcılar bu devrimin günlük örneğidir. Bu esneklik sayesinde aynı SDR donanımı yeni bir modülasyon standardına yalnızca yazılım güncellemesiyle uyum sağlayabilir.`,
    },
  ],
  quiz: [
    {
      q: 'Karmaşık taban bant gösteriminin gerçek sinyale göre temel avantajı nedir?',
      options: [
        'Daha az bellek kullanır.',
        'Pozitif ve negatif frekansları ayırt edebilir ve bir gerçek band geçiren sinyalin tüm bilgisini tek karmaşık zarfta taşır.',
        'Örnekleme gerektirmez.',
        'Gürültüyü kendiliğinden yok eder.',
      ],
      answer: 1,
      explain: 'Gerçek sinyalin spektrumu simetriktir; karmaşık sinyalde ise pozitif ve negatif frekanslar bağımsızdır. Böylece I/Q çifti genlik ve fazı birlikte taşır ve DDC tek kopya üretir.',
    },
    {
      q: 'AWGN kanalında bilinen bir darbe için eşleşen filtrenin dürtü yanıtı nasıl seçilir?',
      options: [
        'Darbenin aynısı: h[n] = s[n]',
        'Darbenin ters zamanlı kopyası: h[n] = s[N−1−n]',
        'Birim dürtü: h[n] = δ[n]',
        'Sabit katsayılı pencere: h[n] = 1/N',
      ],
      answer: 1,
      explain: 'Eşleşen filtre çıkışı s[n]’in otokorelasyonunu verir; h[n] = s[N−1−n] seçimi örnekleme anında çıkış SNR’ını en büyükler.',
    },
  ],
};
