export default {
  id: 5,
  number: '05',
  label: 'RESTORASYON',
  title: 'Görüntü Restorasyonu',
  subtitle: 'Bozulmayı modellemek ve geri çevirmek: bulanıklık, gürültü, ters filtre ve Wiener filtresi.',
  accent: '#f472b6',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Bulanıklık Modelleri',
      narration: `Görüntü restorasyonu, bozulmuş bir görüntüyü temizlemekten çok, bozulma sürecini modelleyip onu matematiksel olarak geri çevirmeye çalışır. En yaygın bozulma bulanıklıktır ve doğrusal bir sistemle modellenir: keskin görüntü, sistemin dürtü yanıtıyla konvolüsyona girer. Kamera sarsıntısı hareket bulanıklığı, odak hatası Gauss bulanıklığı, hareketli bir nesne ya da uzun pozlama ise yönlü bulanıklık üretir. Frekans alanında bu konvolüsyon basitçe çarpmaya dönüşür: bulanık spektrum, keskin spektrum ile optik transfer fonksiyonunun çarpımıdır. Dolayısıyla restorasyon, bilinen ya da tahmin edilen bu fonksiyonu tersine çevirme problemidir. Zorluk, fonksiyonun yüksek frekanslarda sıfıra yaklaşması ve oradaki bilginin neredeyse tamamen silinmiş olmasıdır.`,
    },
    {
      id: 'ch05-s2',
      title: 'Gürültü Modelleri',
      narration: `Gerçek görüntülerde bulanıklığa eşlik eden bir de gürültü vardır. Gauss gürültüsü, sensörün elektronik ısıl dalgalanmalarından doğar ve parlaklıktan bağımsızdır. Tuz biber gürültüsü, bozuk piksellerin rastgele en yüksek ya da en düşük değere sıçramasıdır. Poisson gürültüsü ise foton sayımının istatistiğinden gelir; parlak bölgelerde mutlak dalgalanma büyür, bu yüzden düşük ışıkta belirgindir. Radar görüntülerinde ise gürültü toplamsal değil çarpımsaldır: her piksel, dokunun kendi rastgele yansımasıyla çarpılır ve buna benek gürültüsü denir. Doğru restorasyon yöntemini seçmek için gürültünün türünü bilmek şarttır; çünkü bir modele göre en iyi olan filtre başka bir modelde kötü sonuç verebilir. Gürültüyü azaltmak ile ayrıntıyı korumak arasındaki ödünleşim restorasyonun kalbidir.`,
    },
    {
      id: 'ch05-s3',
      title: 'Ters Filtre ve Sınırı',
      narration: `Bulanıklığı geri çevirmenin en doğrudan yolu, frekans alanında optik transfer fonksiyonuna bölmektir: ters filtre. Kuramsal olarak bu, orijinal görüntüyü tam olarak geri getirmelidir. Ancak pratikte işler ters gider. Bozulma fonksiyonu yüksek frekanslarda küçüldükçe ona bölmek o frekanslardaki gürültüyü devasa bir katsayıyla büyütür. Sonuçta görüntü bulanıklıktan kurtulmaz, aksine çizgili ve lekeli bir gürültü denizine dönüşür. Ayrıca sıfıra çok yakın değerlere bölmek sayısal kararsızlığa yol açar. Bu yüzden pratik ters filtrede ya küçük bir sıfır eklenir ya da bölme yalnızca güvenilir frekans bandında yapılır. Ters filtrenin başarısızlığı, restorasyonu bir optimizasyon problemi olarak yeniden düşünmemizi gerektirmiştir: bozulmayı açıklayan ama gürültüyü patlatmayan en iyi kestirim nedir?`,
    },
    {
      id: 'ch05-s4',
      title: 'Wiener Filtresi',
      narration: `Wiener filtresi bu soruyu istatistiksel bir ölçütle yanıtlar: orijinal görüntü ile restorasyon arasındaki ortalama karesel hatayı en aza indirmeye çalışır. Frekans alanındaki formülü zarif bir uzlaşmadır: bulanıklığın eşleniğini, bozulma gücü ile gürültü-görüntü güç oranının toplamına böler. Gürültü yoksa veya gürültü-görüntü oranı sıfırsa filtre ters filtreye dönüşür. Gürültü baskınsa filtre yüksek frekansları otomatik olarak söndürür ve gürültüyü patlatmak yerine görüntüyü yumuşatır. Pratikte güç oranı bilinmediği için tek bir sabit kullanılır; bu düzenlemeli ters filtre, özellikle hareket bulanıklığı ve Gauss bulanıklığında etkileyicidir. Ardından Richardson-Lucy gibi yinelemeli yöntemler ve öğrenilmiş günümüz ağları da aynı dengeyi farklı biçimlerde kurar.`,
    },
  ],
  quiz: [
    {
      q: 'Ters filtre neden yüksek frekanslarda başarısız olur?',
      options: [
        'Yüksek frekanslarda görüntüde hiç ayrıntı yoktur.',
        'Optik transfer fonksiyonu yüksek frekanslarda küçüldüğü için bölme işlemi gürültüyü aşırı büyütür.',
        'FFT yalnızca alçak frekansları hesaplayabilir.',
        'Ters filtre yalnızca renkli görüntülerde çalışır.',
      ],
      answer: 1,
      explain: 'Bulanıklık yüksek frekansları zayıflatır; H(u,v) küçüldükçe G/H oranındaki gürültü bileşeni 1/H ile patlar. Wiener filtresi bu büyümeyi gürültü-görüntü oranıyla dizginler.',
    },
    {
      q: 'Wiener filtresinde gürültü-görüntü güç oranı K → 0 olduğunda filtre hangi sınıra yaklaşır?',
      options: ['Alçak geçiren Gauss filtresine', 'Ters filtreye', 'Medyan filtresine', 'Histogram eşitlemeye'],
      answer: 1,
      explain: 'W = H* / (|H|² + K) ifadesinde K = 0 olursa W = H*/|H|² = 1/H olur; yani gürültüsüz durumda ideal ters filtreye indirgenir.',
    },
  ],
};
