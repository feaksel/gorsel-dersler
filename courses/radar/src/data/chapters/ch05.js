export default {
  id: 5,
  number: '05',
  label: 'FAZ DİZİLERİ',
  title: 'Hüzmenin Elektronik Dansı',
  subtitle: 'Tek bir antenle başlayıp yüzlerce elemanın fazını mikrosaniyeler içinde oynatan bir orkestraya dönüşmek.',
  accent: '#f472b6',
  accent2: '#fdba74',
  lab: 'phased',
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Elemanlardan Diziye',
      narration: `Tek bir anten elemanının hüzmesi genellikle geniştir. Yan yana dizdiğimiz N elemana aynı sinyali verirsek, hepsi aynı yöne ışıma yapar ve hüzme daralır; dizi kazancı N ile büyür. Şimdi her elemana bir faz kaydırıcı koyup komşu elemanlara artan bir faz gecikmesi verirsek, dalga cepheleri eğilir ve hüzme elektronik olarak döner. Yönlendirme açısı, faz farkının dalga sayısı ve eleman aralığıyla ilişkisiyle belirlenir. Eleman aralığı yarım dalga boyunu aşarsa, istenmeyen ikinci bir hüzme, yani grating lob ortaya çıkar. Bu yüzden çoğu faz dizili radar elemanlarını yarım dalga boyu aralıkla dizer. Dizi büyüdükçe hüzme daralır, ama eleman sayısı ve maliyet de artar.`,
    },
    {
      id: 'ch05-s2',
      title: 'Yan Loblar ve Ağırlıklar',
      narration: `Bir dizinin hüzmesi yalnızca ana hüzmeden ibaret değildir; yanlarda da daha küçük yan loblar vardır. Eşit ağırlıklı bir dizide ilk yan lob, ana hüzmeden yalnızca on üç desibel aşağıdadır. Bu, güçlü bir gürültü kaynağının yan lobdan içeri sızmasına ve zayıf bir hedefi maskelemesine yol açar. Ağırlıklandırma, yani kenarlardaki elemanların katkısını azaltma, yan lobları otuz desibelin altına indirebilir. Bedeli, ana hüzmenin biraz genişlemesi ve kazancın bir miktar düşmesidir. Hangi ağırlık seçilirse seçilsin, bir ödünleşme vardır: dar hüzme mi, temiz yan loblar mı? Adaptif dizilerde ise ağırlıklar anlık değiştirilerek karıştırıcı yönünde sıfır, yani boşluk oluşturulur.`,
    },
    {
      id: 'ch05-s3',
      title: 'Monopulse: Tek Darbede Açı',
      narration: `Hedefin açısını tek bir darbeyle, miliradyan hassasiyetinde nasıl buluruz? Cevap monopulse, yani tek darbe yön bulmadır. Anten iki hafif farklı yöne bakan huzme ile beslenir; bunların toplamı ve farkı alınır. Toplam hüzme hedefi görür; fark hüzmesinin işareti hedefin merkezin hangi tarafında olduğunu, büyüklüğü ise sapma açısını verir. Fark bölü toplam oranı, hedef genliğinden bağımsız bir açı hatası sinyali üretir. Bu yüzden atış kontrol radarları ve güdüm sistemleri monopulse kullanır. Tek darbede ölçüm, hedefin gürültüsünden ve genlik dalgalanmasından daha az etkilenir; ama anten besleme ağı ve faz kalibrasyonu çok daha hassas olmak zorundadır.`,
    },
    {
      id: 'ch05-s4',
      title: 'Mekanik, PESA ve AESA',
      narration: `Tarama üç büyük aileye ayrılır. Mekanik radarlarda büyük bir anten motorla döner; basit ve olgundur ama hüzme saniyede ancak birkaç kez aynı yöne uğrar. Pasif faz dizili, yani PESA radarlarda tek güçlü verici vardır; hüzme her elemandaki faz kaydırıcıyla elektronik olarak yönlendirilir. Ama tüm güç ortak bir kaynaktan gelir; verici arızalanırsa radar kör olur ve aynı anda birden çok bağımsız hüzme üretmek zordur. Aktif faz dizili, yani AESA radarlarda ise her elemanın kendi gönderme-alma modülü vardır. Her eleman kendi sinyalini üretir ve yükseltir; birkaç modül bozulsa bile dizi çalışmaya devam eder. Bu, hüzme çevikliği, çoklu görev ve elektronik harbe dayanıklılık demektir.`,
    },
  ],
  quiz: [
    {
      q: 'Faz dizili bir antende elemanlar arası mesafe yarım dalga boyunu belirgin biçimde aşarsa ne olur?',
      options: [
        'Ana hüzme genişler, yan loblar kaybolur',
        'Grating lob adı verilen istenmeyen ikinci bir ana hüzme oluşur',
        'Dizi kazancı eleman sayısından bağımsız hale gelir',
        'Polarizasyon dairesel olur',
      ],
      answer: 1,
      explain: 'd > λ/2 olduğunda uzayda birden fazla yönde yapıcı girişim oluşur; grating loblar gerçek hedefle karışacak sahte yönler yaratır. Bu yüzden tarama açıklığına göre genellikle d ≤ λ/2 seçilir.',
    },
    {
      q: 'Monopulse yön bulmada fark hüzmesi (Δ) ne sağlar?',
      options: [
        'Hedefin hızını doğrudan ölçer',
        'Hedefin anten merkezine göre hangi tarafta ve ne kadar saptığını gösteren işaretli açı hatası üretir',
        'Gürültü tabanını yok eder',
        'Yalnızca menzil ölçümünü iyileştirir',
      ],
      answer: 1,
      explain: 'Δ/T oranı hedef genliğinden bağımsız bir açı hatası verir: işareti sapma yönünü, büyüklüğü sapma açısını gösterir. Bu yüzden tek darbede yüksek doğrulukla açı ölçülebilir.',
    },
  ],
};
