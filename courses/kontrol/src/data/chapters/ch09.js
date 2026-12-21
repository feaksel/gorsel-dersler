export default {
  id: 9,
  number: '09',
  label: 'GÖZLEMCİLER',
  title: 'Gözlemciler ve Kestiriciler',
  subtitle: 'Her durum ölçülemez: Luenberger gözlemcisinden Kalman filtresine, belirsizliği ölçerek kestirmek.',
  accent: '#22d3ee',
  accent2: '#a78bfa',
  lab: 'observer',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Durumun Tamamı Ölçülemez',
      narration: `Durum geri beslemesi bütün durumların bilinmesini ister, ama sahada bu lüks nadiren vardır. Bir motorda açı enkoderle kolayca ölçülür; hız ise genellikle ya pahalı bir takometreyle ya da sayısal türevle bulunur. Türev almak gürültüyü büyütür. Kimyasal reaktörde derişim, uçakta hücum açısı, gimbalde eksen hızı çoğu zaman doğrudan ölçülemez. İşte burada gözlemci devreye girer: sistemin modelini ve elimizdeki giriş-çıkış ölçümlerini kullanarak ölçemediğimiz durumları kestiren bir yazılım filtresi. Gözlemcinin iki büyük ailesi vardır: belirsizliği bilinmeyen ama sınırlı sayan deterministik Luenberger gözlemcisi ve gürültülerin istatistiğini modelleyen Kalman filtresi. Rudolf Kalman’ın 1960’taki bu katkısı, kontrol ile sinyal işlemeyi tek bir olasılıksal çatı altında birleştirdi.`,
    },
    {
      id: 'ch09-s2',
      title: 'Luenberger Gözlemcisi',
      narration: `Luenberger gözlemcisi, sistemin bir kopyasını kendi içinde çalıştırır ve gerçek sistemle arasındaki çıktı farkıyla bu kopyayı düzeltir. Denklem, kestirilen durumun türevinin A çarpı kestirim artı B çarpı giriş artı L çarpı ölçülen çıktı eksi kestirilen çıktıya eşit olduğunu söyler. Buradaki L gözlemci kazancıdır. Kestirim hatasının dinamiği A eksi L C matrisiyle yönetilir; yani gözlemci tasarımı, A eksi L C’nin kutuplarını istediğimiz yere koymaktan ibarettir. Bu, durum geri beslemesiyle tam bir dualite içindedir: A’nın devriği ve C’nin devriği ile aynı kutup atama problemi. Gözlemci kutupları genellikle denetleyici kutuplarından iki ile beş kat daha hızlı seçilir; ancak çok hızlı gözlemci gürültüyü de büyütür. Bu yüzden hız ile gürültüye dayanıklılık arasında dikkatli bir denge kurulur.`,
    },
    {
      id: 'ch09-s3',
      title: 'Ayrık Gözlemci ve Öngörücü',
      narration: `Sayısal denetleyiciler ayrık zamanda çalışır; gözlemci de ayrık zamanda yazılmalıdır. Ayrık sistem modeli, durumun bir sonraki örnekte A d çarpı durum artı B d çarpı giriş olduğunu söyler. Ayrık Luenberger gözlemcisi de aynı mantıkla, bir sonraki kestirimi ölçülen çıktı ile mevcut kestirim arasındaki farkla düzeltir. Burada iki seçenek vardır: mevcut ölçümü güncellemede kullanan güncelleyici gözlemci ve yalnızca bir önceki çıktıyı kullanan öngörücü gözlemci. Güncelleyici gözlemci bir örnek gecikme ekler ama süreç gürültüsüne daha iyi dayanır. Ayrık tasarımda kutuplar z-düzleminde birim çemberin içine yerleştirilir; akıllıca seçilen kutuplarla sonlu adımda sıfır hata veren ölü zaman gözlemcisi bile kurulabilir. Ayrık cebirsel Riccati denklemi, sonraki bölümde göreceğimiz Kalman filtresinin da kalbinde yer alır.`,
    },
    {
      id: 'ch09-s4',
      title: 'Kalman Filtresi: Belirsizliği Tartmak',
      narration: `Gerçek ölçümler rastgele gürültüyle, gerçek süreçler ise modellenemeyen bozucularla doludur. Kalman filtresi bu iki belirsizliği varyanslarla tartar ve her adımda iki işlem yapar: öngörü ve düzeltme. Öngörü adımında model, durumu ve kovaryansı bir sonraki ana taşır; süreç gürültüsü kovaryansı büyütür. Düzeltme adımında ölçüm gelince yenilik, yani ölçülen ile öngörülen çıktı arasındaki fark hesaplanır. Kalman kazancı, kovaryans ile ölçüm gürültüsünün oranına göre bu yeniliğe ne kadar güvenileceğini belirler. Ölçüm gürültüsü büyükse kazanç küçülür, filtre modele güvenir; süreç gürültüsü büyükse kazanç büyür, filtre ölçüme koşar. Böylece kestirim belirsizliği kendiliğinden dengelenir ve kovaryans matrisi gözle görülür biçimde küçülür.`,
    },
  ],
  quiz: [
    {
      q: 'Luenberger gözlemcisinde hata dinamiği A − LC matrisiyle verilir. Gözlemcinin kararlı ve hızlı çalışması için ne gerekir?',
      options: [
        'A − LC’nin bütün özdeğerleri sol yarı düzlemde (ayrıkta birim çember içinde) olmalı',
        'L kazancı sıfır olmalı',
        'C matrisi sıfır olmalı',
        'A’nın bütün özdeğerleri sağ yarı düzlemde olmalı',
      ],
      answer: 0,
      explain: 'Hata e(t) = x − x̂ için ė = (A − LC)e olur. L, A − LC’nin kutuplarını istenen yere taşıyacak biçimde seçilir; hata bu kutuplara göre söner.',
    },
    {
      q: 'Kalman filtresinde ölçüm gürültüsü kovaryansı R büyütülürse Kalman kazancı ve filtre davranışı nasıl değişir?',
      options: [
        'Kazanç büyür, filtre ölçüme daha çok güvenir',
        'Kazanç küçülür, filtre modelin öngörüsüne daha çok güvenir',
        'Kazanç değişmez, kovaryans sonsuza gider',
        'Filtre kararsız hâle gelir',
      ],
      answer: 1,
      explain: 'K = P⁻Cᵀ(CP⁻Cᵀ + R)⁻¹ ifadesinde R büyüdükçe payda büyür ve K küçülür; yenilik daha az düzeltme yapar, model tahmini öne çıkar.',
    },
  ],
};
