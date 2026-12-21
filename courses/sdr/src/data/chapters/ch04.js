export default {
  id: 4,
  number: '04',
  label: 'SPEKTRUM',
  title: 'Spektrum ve Waterfall',
  subtitle: 'FFT’nin gerçek hesabıyla sinyali görmek, pencereyi seçmek, ortalamayla gürültüyü yumuşatmak.',
  accent: '#4cc9f0',
  accent2: '#b48cff',
  lab: 'spectrum',
  labLabel: 'Spektrum İzleyici & Waterfall',
  scenes: [
    {
      id: 'ch04-s1',
      title: 'FFT: Zamanı Frekansa Katlamak',
      narration: `Spektrum, bir sinyalin içinde hangi frekanslardan ne kadar bulunduğunu gösterir. Ayrık Fourier dönüşümü bunu N örneği N frekans kutusuna ayırarak hesaplar. Doğrudan hesap N kare işlem isterken, hızlı Fourier dönüşümü olan FFT, böl ve yönet yöntemiyle bunu N çarpı logaritma N'e indirir; bin yirmi dört noktada fark yüz kattan fazladır. Her kutunun frekans aralığı örnekleme hızının N'e bölümüdür. Örneğin iki buçuk megaörnek ve iki bin elli altı noktalık FFT, yaklaşık bin iki yüz yirmi hertzlik bir çözünürlük verir. Spektrum ekranında gördüğümüz parlak çizgiler, aslında bu kutu enerjileridir. FFT uzunluğu arttıkça çözünürlük iyileşir, ama pencere süresi uzadığı için zaman çözünürlüğü kötüleşir.`,
    },
    {
      id: 'ch04-s2',
      title: 'Pencere Fonksiyonları ve Sızıntı',
      narration: `FFT'yi her zaman sonlu bir zaman penceresi içinde alırız ve pencerenin kenarlarındaki ani kesilmeler spektrumda yan loblar, yani sızıntı yaratır. Dikdörtgen pencere en dar ana lobu verir ama yan lobları yüksektir; güçlü bir taşıyıcının yanındaki zayıf sinyalleri gizleyebilir. Hann penceresi yan lobları hızla düşürür, ana lobu biraz genişletir. Blackman-Harris ise çok daha derin bastırma sağlar ama çözünürlüğü daha da azaltır. Ayrıca bir sinyal iki kutu arasına düştüğünde okunan tepe değeri düşer; buna çit etkisi kaybı denir. Pencere seçimi, çözünürlük ile dinamik aralık arasında bir denge kurmaktır. Spektrum izlerken pencerenin yalnızca bir yazılım parametresi değil, ölçümün doğruluğunu belirleyen bir seçim olduğunu unutmayın.`,
    },
    {
      id: 'ch04-s3',
      title: 'Güç, Desibel ve Ortalama',
      narration: `Spektrum analizörleri gücü logaritmik ölçekte, desibel cinsinden gösterir; böylece çok zayıf ve çok güçlü sinyaller aynı ekranda görünür. Bir kutunun gürültüsü, çözünürlük bandı genişliğiyle doğru orantılıdır; bant on kat genişlerse gürültü tabanı on desibel yükselir. Oda sıcaklığında her hertz için ısıl gürültü eksi yüz yetmiş dört dBm'dir; ön uç gürültü figürü ve bant genişliği eklenince gerçek taban ortaya çıkar. Tek bir FFT karesi tırtıklıdır. Üstel ortalama, yeni kareyi ağırlıklı olarak önceki ortalamaya karıştırarak gürültüyü yumuşatır ve tabanı düşürür; ama ortalama süresi uzadıkça kısa süreli sinyalleri kaçırma riski artar. Ölçüm yaparken RBW’yi ve ortalama sayısını ekranda okumak, gürültü tabanı karşılaştırmalarını anlamlı kılar.`,
    },
    {
      id: 'ch04-s4',
      title: 'Waterfall ve Sinyal Tespiti',
      narration: `Spektrum anlık bir fotoğraftır; waterfall ise zamanın filmi. Her FFT karesinin gücü bir renk satırına çevrilir ve yeni satır yukarıdan aşağıya doğru kaydırılır. Yatay eksen frekans, dikey eksen zamandır; renk ise gücü temsil eder. Böylece saniyede yalnızca birkaç milisaniye süren paketler, yavaşça değişen taşıyıcılar ve atlamalı yayınlar tek bakışta görülür. Bir sinyali otomatik bulmak için gürültü tabanının üzerine bir eşik koyarız; eşiği aşan her kutu bir tespit adayıdır. Eşik çok alçak olursa gürültü sahte alarmlar üretir, çok yüksek olursa zayıf sinyaller gözden kaçar. Bu ödünleşim, spektrum izlemenin temel sorusudur. Waterfall’da dikey eksende okunan süre, sinyalin ne kadar sürdüğünü ve ne sıklıkla tekrarlandığını da söyler.`,
    },
  ],
  quiz: [
    {
      q: '2,4 MS/s örnekleme hızıyla 4096 noktalık bir FFT’nin kutu (bin) aralığı kaç Hz’dir?',
      options: ['≈ 293 Hz', '≈ 586 Hz', '≈ 1172 Hz', '≈ 2400 Hz'],
      answer: 1,
      explain: 'Δf = f_s / N = 2,4×10⁶ / 4096 ≈ 585,9 Hz. 2048 noktada bu değer ≈1172 Hz olurdu.',
    },
    {
      q: 'FFT’de Hann penceresi kullanmanın dikdörtgen pencereye göre başlıca etkisi nedir?',
      options: [
        'Frekans çözünürlüğünü keskinleştirir ve ana lobu daraltır',
        'Spektral sızıntıyı (yan lobları) azaltır, karşılığında ana lobu genişletir',
        'Gürültü tabanını tamamen yok eder',
        'Örnekleme hızını iki katına çıkarır',
      ],
      answer: 1,
      explain: 'Kenarları yumuşatan pencereler ani kesilmeyi azaltır; yan loblar bastırılırken ana lob genişler, yani yakın frekansları ayırma gücü bir miktar azalır.',
    },
  ],
};
