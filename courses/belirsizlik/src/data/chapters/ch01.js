export default {
  id: 1,
  number: '01',
  label: 'GAUSS VE 1σ–3σ',
  title: 'Ortalama, Varyans ve 1σ–2σ–3σ Kuralı',
  subtitle: 'Sistematik sapma ile rastgele gürültüyü ayırmak ve 68–95–99,7 kuralını tasarım sınırına dönüştürmek.',
  accent: '#38bdf8',
  accent2: '#f59e0b',
  lab: 'bell',
  labLabel: 'Çan Eğrisi & 1σ–3σ',
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Bias ve Sigma: Hedef Tahtası Ayrımı',
      narration: `Bir okçu tahtaya yirmi atış yapıyor ve okların hepsi merkezin on santimetre sağ üstünde, küçücük bir daire içinde toplanıyor. Bu atıcı son derece hassas ama doğru değil. İşte mühendislikteki en kritik ayrım budur: sistematik sapma, yani bias, ölçümlerin ortalamasının gerçek değerden ne kadar kaydığını gösterir; rastgele gürültü, yani sigma ise ölçümlerin kendi ortalaması etrafında ne kadar saçıldığını anlatır. Toplam karesel ortalama hata, yani RMS, biasın karesi ile sigmanın karesinin toplamının kareköküdür. Sabit bir bias, saha kalibrasyonu ve hizalama ile büyük ölçüde ölçülüp çıkarılabilir. Buna karşılık termal gürültüden doğan rastgele sigma, tek bir kalibrasyon katsayısıyla silinemez; ancak daha iyi donanım, yüksek sinyal-gürültü oranı veya zaman içinde filtreleme ile küçültülebilir.`,
    },
    {
      id: 'ch01-s2',
      title: 'Gauss Çan Eğrisi: Ortalama ve Varyans',
      narration: `Çok sayıda küçük ve bağımsız bozucu etkinin toplamı, Merkezi Limit Teoremi gereği neredeyse her zaman Gauss çan eğrisine yakınsar. Bu zarif eğriyi yalnızca iki parametre tamamen tanımlar: çanın tepe noktasını belirleyen ortalama mü ve eğrinin ne kadar yayvan olduğunu ölçen standart sapma sigma. Varyans ise standart sapmanın karesidir, yani sigma karedir. Fiziksel olarak sigma küçükse çan sivri ve dardır; sensör kararlı okur. Sigma büyüdükçe çan basıklaşır ve etekleri genişler. Eğrinin kıvrım yönünün değiştiği büküm noktaları tam olarak artı eksi bir sigma konumundadır. Varyans doğrudan uzunluk birimi değil metrekare gibi karesel bir büyüklük taşır, fakat bağımsız hata kaynakları birleştirilirken toplanan gerçek nicelik her zaman varyanstır.`,
    },
    {
      id: 'ch01-s3',
      title: '68–95–99,7 Kuralı ve 3σ Sınırı',
      narration: `Gauss eğrisinin altındaki alan olasılığı verir ve bu alan mühendislere ezberlenecek üç sihirli sayı sunar. Bir boyutlu normal dağılımda ölçümlerin yüzde altmış sekiz virgül yirmi yedisi artı eksi bir sigma içinde kalır. Aralığı iki sigmaya genişletirseniz kapsam yüzde doksan beş virgül kırk beşe çıkar. Üç sigmaya ulaştığınızda ise ölçümlerin yüzde doksan dokuz virgül yetmiş üçü içeridedir; yani yaklaşık üç yüz yetmiş ölçümden yalnızca biri dışarı taşar. Eğer kalibre edilmemiş bir bias çanı kenara iterse, bu güvenli üç sigma kuyruğu bir anda çökerek kaçırma oranını onlarca kat büyütebilir. İşte bu yüzden havacılık, radar ve güdüm tasarımında çalışma zarfı bir sigmaya değil üç sigmaya göre kurulur: bir sigmaya tasarlanan pencere neredeyse her üç denemenin birinde hedefi kaçırır.`,
    },
    {
      id: 'ch01-s4',
      title: '1σ Şartnamesinin Arkasındaki 3σ Gerçeği',
      narration: `Mühendislik toplantılarında en sık düşülen tuzaklardan biri şudur: teknik şartnamede konum hatası bir sigma otuz metre yazar, dinleyici ise hatanın hiçbir zaman otuz metreyi aşmayacağını sanır. Oysa sıfır ortalamalı bir Gauss hatasında ortalama hata sıfırdır, mutlak hatanın ortalaması yaklaşık sıfır virgül sekiz sigma yani yirmi dört metredir, medyan hata yirmi metredir, ama asıl tasarım sınırı olan üç sigma tam doksan metredir! Üstelik ölçümlerin yaklaşık yüzde otuz ikisi zaten otuz metrenin dışına çıkar. Bin bağımsız görevde ortalama iki ila üç kez doksan metrenin bile aşılması istatistiksel olarak beklenir. Bu nedenle bir alt sistemle arayüz konuşurken yalnızca sayıyı değil, o sayının ortalama mı, RMS mi, bir sigma mı, yoksa üç sigma sınırı mı olduğunu mutlaka netleştirmelisiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Sıfır biaslı bir sensörün 1B konum hatası 1σ = 30 m olarak verilmiştir. Ölçümlerin yaklaşık %99,73’ünün içinde kalacağı sınır nedir?',
      options: ['±30 m', '±60 m', '±90 m', '±45 m'],
      answer: 2,
      explain: '1 boyutlu Gauss dağılımında %99,73 olasılık ±3σ aralığına karşılık gelir. 1σ = 30 m ise 3σ = 3 × 30 = 90 m olur.',
    },
    {
      q: 'Bir sensörde tüm ölçümler gerçek değerin sürekli 12 m üstünde, ancak kendi aralarında yalnızca ±1 m saçılım gösteriyor. Bu durum nasıl tanımlanır?',
      options: [
        'Düşük bias, yüksek rastgele gürültü',
        'Yüksek sistematik sapma (bias), düşük rastgele gürültü (yüksek hassasiyet)',
        'Hem doğruluk hem hassasiyet yüksek',
        'Sıfır varyans ve sıfır ortalama',
      ],
      answer: 1,
      explain: 'Sürekli +12 m kayma yüksek sistematik sapma (bias / düşük doğruluk), ±1 m küçük saçılım ise düşük standart sapma (yüksek hassasiyet) anlamına gelir; bias kalibrasyonla giderilebilir.',
    },
  ],
};
