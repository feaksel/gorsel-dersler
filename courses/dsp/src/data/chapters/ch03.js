export default {
  id: 3,
  number: '03',
  label: 'Z-DÖNÜŞÜMÜ',
  title: 'Z-Dönüşümü ve Transfer Fonksiyonu',
  subtitle: 'Fark denklemlerini cebirsel denklemlere çeviren z-düzlemi; kutupların yeri sistemin kaderini belirler.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: 'biquad',
  labLabel: 'IIR Biquad & Kararlılık',
  scenes: [
    {
      id: 'ch03-s1',
      title: 'z-Düzlemine Geçiş',
      narration: `Sürekli zamanda Laplace dönüşümü nasıl türevleri cebire çeviriyorsa, ayrık zamanda z-dönüşümü de gecikmeleri z üzeri eksi bir ile çarpmaya çevirir. X(z) eşittir x[n] çarpı z üzeri eksi n'nin tüm n üzerinden toplamı. z karmaşık düzlemde bir noktadır; birim çember üzerindeki z eşittir e üzeri jω noktaları frekans eksenine karşılık gelir. z düzlemi, Laplace düzleminin z eşittir e üzeri sT eşlemesiyle katlanmış hâlidir. Örneğin a üzeri n çarpı birim basamak dizisinin z-dönüşümü bir bölü bir eksi a z üzeri eksi bir olur; yakınsama bölgesi ise yarıçapı a olan çemberin dışıdır. Yakınsama bölgesi, aynı cebirsel ifadenin farklı zaman dizilerine karşılık gelebilmesini engelleyen kritik bilgidir.`,
    },
    {
      id: 'ch03-s2',
      title: 'Kutuplar, Sıfırlar, ROC',
      narration: `Bir sistemin transfer fonksiyonu H(z), çıkışın girişe oranıdır ve genellikle iki polinomun oranı biçiminde yazılır. Payın kökleri sıfırları, paydanın kökleri kutuplarıdır. Yakınsama bölgesi, H(z)'nin sonlu kaldığı z bölgesidir ve nedensel bir sistem için en dıştaki kutbun dışıdır. Birim çember üzerinde herhangi bir frekanstaki kazancın büyüklüğü, o noktanın sıfırlara uzaklıklarının çarpımının kutuplara uzaklıklarının çarpımına oranıdır. Örneğin H(z) eşittir bir eksi sıfır virgül beş z üzeri eksi bir bölü bir eksi sıfır virgül sekiz z üzeri eksi bir olsun. Sıfır frekansta kazanç iki nokta beş, Nyquist frekansında ise yaklaşık sıfır virgül seksen üçtür. Kutup ve sıfırların konumu değiştikçe kazanç eğrisinin tepe ve çukurları da doğrudan bu geometriyle birlikte kayar.`,
    },
    {
      id: 'ch03-s3',
      title: 'Kararlılık ve Ters z-Dönüşümü',
      narration: `Nedensel bir ayrık zaman sistemi kararlıdır, ancak ve ancak tüm kutupları birim çemberin içindeyse. Bir kutup çemberin tam üzerindeyse sistem sınırlı kararlılıkta kalır; örneğin birim çember üzerindeki eşlenik kutup çifti sönmeyen bir sinüzoid üretir. Kutup çemberin dışına çıkarsa dürtü yanıtı üstel olarak büyür ve sistem taşar. Ters z-dönüşümü kısmi kesirlere ayırma veya bilinen çiftler tablosuyla yapılır. Örneğin bir bölü bir eksi sıfır virgül sekiz z üzeri eksi bir ifadesi, sıfır virgül sekiz üzeri n çarpı birim basamağa karşılık gelir. Bu dizinin toplamı beş olduğundan sistem kararlıdır. Kararlılık analizi yalnızca katsayılara bakarak yapılabilir; kutupları hesaplamak için kök bulmaya bile gerek yoktur.`,
    },
    {
      id: 'ch03-s4',
      title: 'Transfer Fonksiyonundan Filtreye',
      narration: `H(z) ifadesinde z yerine e üzeri jω koyduğumuzda frekans yanıtını elde ederiz. Diferansiyel denklemin aksine, ayrık zamanlı bir filtrenin tamamı sonlu sayıda katsayıyla tanımlanır. Birinci dereceden basit bir alçak geçiren filtre, çıkışın bir önceki çıkışla girişin ağırlıklı toplamıdır; geri besleme katsayısı sıfır virgül dokuz olduğunda kutup sıfır virgül dokuzda oturur. Sekiz kilohertz örneklemede bu filtrenin kesim frekansı yaklaşık yüz otuz dört hertzdir. İkinci dereceden bölümler, yani biquad yapıları, yüksek dereceli filtreleri kararlı parçalara ayırmanın standart yoludur. Şimdi laboratuvarda kutupları kendimiz sürükleyeceğiz. Aynı yapı farklı katsayılarla alçak, yüksek veya bant geçiren karakter kazanabilir; belirleyici olan kutupların ve sıfırların yeridir.`,
    },
  ],
  quiz: [
    {
      q: 'Nedensel bir ayrık zaman sisteminin kararlı olması için kutupları nerede bulunmalıdır?',
      options: [
        'Birim çemberin dışında',
        'Birim çemberin tam üzerinde',
        'Birim çemberin kesinlikle içinde',
        'Sıfır noktasında',
      ],
      answer: 2,
      explain: 'Nedensel sistemde yakınsama bölgesi en dıştaki kutbun dışıdır; birim çemberin bu bölgeye dâhil olması için tüm kutuplar |z| < 1 olmalıdır.',
    },
    {
      q: 'H(z) = (1 − 0,5z⁻¹)/(1 − 0,8z⁻¹) sisteminin ω = 0’daki kazancı kaçtır?',
      options: ['0,625', '1,5', '2,5', '0,3'],
      answer: 2,
      explain: 'z = e^{j0} = 1 koyulur: H(1) = (1 − 0,5)/(1 − 0,8) = 0,5/0,2 = 2,5. Aynı sistemin π’deki kazancı (1+0,5)/(1+0,8) ≈ 0,833’tür.',
    },
  ],
};
