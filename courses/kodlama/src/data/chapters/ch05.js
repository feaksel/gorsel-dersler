export default {
  id: 5,
  number: '05',
  label: 'HAFIZA',
  title: 'Evrişimli Kodlar ve Viterbi',
  subtitle: 'Blok blok değil, sürekli akan bir hafıza: kafes diyagramı, Viterbi algoritması ve yumuşak kararın iki desibellik hediyesi.',
  accent: '#38bdf8',
  accent2: '#a78bfa',
  lab: 'conv',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Hafızalı Kodlayıcı',
      narration: `1955'te Peter Elias, kodlamayı bloklar hâlinde değil zaman içinde akan bir süzgeç gibi düşünmeyi önerdi. Evrişimli kodlayıcı, içine gelen bitleri k kaydırmalı bir yazmaçta, yani son birkaç bitin hafızasında tutar. Her gelen bit, yazmaçtaki önceki bitlerle birlikte birkaç modulo iki toplayıcıdan geçirilir ve her giriş bitine karşılık n çıkış biti üretilir. Örneğin iki bellek elemanı olan, yani kısıt uzunluğu üç olan yarım oranlı bir kodlayıcıda sekizlik yedi ve beş üretici polinomları kullanılır. Girdi bir, sıfır, bir, bir dizisi için çıkış, hafızanın durumuna göre birkaç adımda hesaplanır. Artık kod kelimesi yalnızca bugünkü bite değil, geçmişin izine de bağlıdır.`,
    },
    {
      id: 'ch05-s2',
      title: 'Kafes (Trellis) Diyagramı',
      narration: `Hafızalı bir kodlayıcıyı zaman içinde açtığımızda karşımıza kafes diyagramı çıkar. Dikey eksende kodlayıcının olası bellek durumları, yatay eksende zaman adımları vardır. Kısıt uzunluğu k olan bir kodlayıcıda iki üzeri k eksi bir durum bulunur; iki bellek biti için dört, altı bellek biti için altmış dört durum. Her durumdan her gelen bit için iki dal çıkar ve dalın üzerinde o geçişin ürettiği çıkış bitleri yazar. Kafesin güzelliği, farklı girdi dizilerinin yollarının zamanla birleşip ayrılmasıdır. İki yolun ilk kez ayrılıp yeniden birleştiği döngüde oluşan kod kelimelerinin en küçük ağırlığına serbest mesafe denir. Üç, yedi ve beş kodunda bu değer beştir. Altı bellekli, sekizlik yüz yetmiş bir ve yüz otuz üç kodunda ise on olur.`,
    },
    {
      id: 'ch05-s3',
      title: 'Viterbi Algoritması (1967)',
      narration: `Kafes üzerinde en iyi yolu bulmak görünüşte üstel bir arama problemidir: uzunluk L için iki üzeri L olası girdi dizisi vardır. Andrew Viterbi'nin 1967'de önerdiği algoritma, bu aramayı durum sayısıyla doğrusal hale getirir. Fikir basittir: her katmanda her duruma ulaşan yollar arasından yalnızca birikimli ölçütü en iyi olanı sakla, diğerlerini sonsuza dek at. Çünkü gelecekteki ölçüt geçmişe yalnızca o anki durum üzerinden bağlıdır. Her düğümde topla, karşılaştır, seç adımları çalışır; sonunda en iyi son durumdan geriye izlenerek en olası girdi dizisi bulunur. Viterbi çözücü bugün hâlâ uydu modemlerinde, manyetik kayıtlarda ve bazı kontrol kanallarında yaşamaya devam ediyor.`,
    },
    {
      id: 'ch05-s4',
      title: 'Sert Karar, Yumuşak Karar',
      narration: `Viterbi algoritmasının ölçütü, hangi karar türünü kullandığınıza göre değişir. Sert kararda demodülatör her bit için yalnızca sıfır ya da bir der; dal ölçütü alınan kelimeyle beklenen çıkış arasındaki Hamming uzaklığıdır. Yumuşak kararda ise demodülatör her bit için bir güven değeri verir; örneğin alınan işaretin artı bire yakınlığı. Bu durumda dal ölçütü beklenen çıkışla alınan yumuşak değerlerin iç çarpımıdır. Yumuşak karar, güvensiz bitlerin kararını son ana bırakarak tipik olarak yaklaşık iki desibel kazanç sağlar. Yani aynı hata oranı için verici gücünü neredeyse yarıya indirebilirsiniz. Bu kazanç, uydu alıcılarının ve hücresel terminallerin sessiz kahramanıdır.`,
    },
    {
      id: 'ch05-s5',
      title: 'Voyager Mirası: K=7, (171,133)',
      narration: `Evrişimli kodların yıldızı, kısıt uzunluğu yedi olan yarım oranlı koddur. Sekizlik yüz yetmiş bir ve yüz otuz üç üretici polinomlarıyla altmış dört durumlu bu kodun serbest mesafesi ondur. NASA, 1970'lerin sonunda Voyager sondaları için içte bu evrişimli kod ile Viterbi çözücüyü, dışta ise Reed-Solomon kodunu birleştirdi. Dış kod az sayıdaki kalan hatayı temizliyor, iç kod ise gürültünün çoğunu yumuşak kararla süzüyordu. Derin uzay araçları bu sayede Jüpiter'in ve Satürn'ün fotoğraflarını dünyaya sıkıştırmadan gönderebildi. Aynı yedi, yüz yetmiş bir, yüz otuz üç kod; oranı yükseltmek için delme kalıplarıyla iki bölü üç, üç bölü dört ve yedi bölü sekize kadar kullanıldı. Kuyruk bitli evrişimli kodlar ise LTE'nin küçük kontrol bloklarında görev aldı.`,
    },
  ],
  quiz: [
    {
      q: 'Kısıt uzunluğu K = 3 ve üretici polinomları (7, 5)₈ olan yarım oranlı evrişimli kodun serbest mesafesi kaçtır?',
      options: ['3', '4', '5', '10'],
      answer: 2,
      explain: '(7,5)₈ kodu dört durumlu kafeste en küçük sıfırdan farklı döngü ağırlığı 5 verir. K = 7 olan (171,133)₈ kodunda serbest mesafe 10’dur.',
    },
    {
      q: 'Viterbi çözücüde sert karar yerine yumuşak karar kullanmanın tipik kazancı nedir?',
      options: [
        'Yaklaşık 0,2 dB kazanç; karmaşıklık aynı kalır.',
        'Yaklaşık 2 dB kazanç; demodülatör güven bilgisi sağlar.',
        'Yaklaşık 10 dB kazanç; kod oranı iki katına çıkar.',
        'Kazanç yoktur; yalnızca gecikme azalır.',
      ],
      answer: 1,
      explain: 'Yumuşak karar, güvenilirlik bilgisini koruyarak dal ölçütlerini daha bilgilendirici yapar ve tipik olarak ~2 dB kodlama kazancı sağlar (K=7, R=1/2 için yaygın değer).',
    },
  ],
};
