export default {
  id: 10,
  number: '10',
  label: 'MODELLEME & ANALİZ',
  title: 'EH Simülasyonu',
  subtitle: 'Senaryodan modele, Monte Carlo belirsizliğinden kampanya analizine ve model doğrulamaya.',
  accent: '#ff8f6b',
  accent2: '#c4a1ff',
  lab: 'freqhop',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Senaryodan Modele: EH Simülasyonu',
      narration: `Elektronik harp bir satranç oyunu gibidir: tek bir güç oranı değil, zamanlama, geometri ve belirsizlik de sonucu belirler. Simülasyon, gerçek donanımı riske atmadan senaryoyu parçalara ayırıp her parçayı matematiksel modele bağlamaktır. Önce senaryo tanımlanır: kim nerede, hangi sistem hangi frekansta, ne kadar güçle çalışıyor? Sonra her varlığın davranışı, yayılma kaybı, anten deseni ve karar kuralları modellenir. Çıktı olarak J/S, tespit olasılığı, iz kalitesi gibi ölçütler elde edilir. Model ne kadar ayrıntılıysa hesaplama o kadar pahalıdır; amaç gerçeğin kopyası değil, doğru soruları sorabilen kullanışlı bir soyutlamadır. İyi bir model, hangi ayrıntıyı dışarıda bıraktığını da açıkça söyler. Her katmanın hatası ayrı ayrı test edilebilir olmalıdır.`,
    },
    {
      id: 'ch10-s2',
      title: 'Monte Carlo ve Belirsizlik',
      narration: `Simülasyonda bazı şeyler rastgeledir: gürültü örnekleri, hedef manevraları, karıştırıcının tepki süresi, sensör hataları. Tek bir deterministik çalıştırma yanıltıcı olabilir. Monte Carlo yöntemi aynı senaryoyu farklı rastgele tohumlarla binlerce kez koşturur ve sonuçların dağılımına bakar. Ortalama kadar standart sapma, yüzdelik dilimler ve güven aralıkları da raporlanır. Örneğin ortalama tespit menzili kırk kilometre olsa bile, onuncu yüzdelik dilim otuz kilometre olabilir; bu farkı görmek planlamada hayatidir. Yeterli deneme sayısı, istenen güven aralığı genişliğine ve sonucun değişkenliğine bağlıdır. Monte Carlo, belirsizliği gizlemek yerine görünür kılar. Ayrıca duyarlılık analiziyle hangi rastgele girdinin sonucu en çok oynattığı bulunur. Böylece hesaplama bütçesi en kritik belirsizliğe ayrılır.`,
    },
    {
      id: 'ch10-s3',
      title: 'Kampanya Düzeyi Analiz',
      narration: `Tek bir karşılaşmanın ötesinde, görev ve kampanya düzeyinde de sorular sorulur: Bir görev gücü kaç sortide hedefine ulaşır? Spektrum kaynakları nasıl paylaşılır? Hangi yatırım en çok etki yaratır? Kampanya simülasyonları, tek tek angajmanları bir zaman çizelgesi üzerinde birleştirir; tedarik, bakım, kayıp ve yeniden konuşlanma gibi etkenleri hesaba katar. Göstergeler sayısaldır ama tek bir sayıya indirgenmemelidir: hayatta kalma, görev başarısı, yan etki ve maliyet birlikte değerlendirilir. Modelin sonucu, varsayımların ve senaryo kurgusunun gölgesini taşır. Bu yüzden kampanya analizinde duyarlılık ve senaryo karşılaştırması zorunludur; tek bir koşunun sonucu asla tek başına kanıt sayılmaz. Ayrıca lojistik ve iletişim darboğazları kampanya sonucunu değiştirebilir. Bu yüzden model dikkatle yorumlanmalıdır.`,
    },
    {
      id: 'ch10-s4',
      title: 'Doğrulama, Geçerlik ve Sınırlar',
      narration: `Bir simülasyon ne kadar güzel görünürse görünsün, doğrulanmadan karar vermek için kullanılamaz. Doğrulama, modelin yazılım ve matematiğinin doğru uygulandığını; geçerlik ise modelin gerçek dünyadaki soruyu makul doğrulukla temsil ettiğini kontrol eder. Bunun için birim testleri, korunum kontrolleri, sınır durumları ve mümkün olan yerlerde açık kaynak ölçümlerle karşılaştırma yapılır. Duyarlılık analizi, hangi parametrenin sonucu en çok oynattığını gösterir; Tornado grafiği bu etkiyi büyüklüğe göre sıralar. Modelin hangi durumlarda geçersiz olduğunu yazmak, en az sonuçları yazmak kadar önemlidir. Şimdi bu disiplinleri laboratuvar defterimize bağlayalım. Birim testleri her formülün ve birim dönüşümünün doğruluğunu sürekli denetler. Kod ile dokümantasyon arasındaki tutarsızlık da hata kaynağıdır. Açık kaynak verilerle karşılaştırma, modelin güvenilirliğini artırır.`,
    },
  ],
  quiz: [
    {
      q: 'Monte Carlo simülasyonunun elektronik harp analizindeki temel amacı nedir?',
      options: [
        'Tek bir deterministik sonucu daha hızlı hesaplamak',
        'Rastgele belirsizliklerin (gürültü, gecikme, manevra) sonuç dağılımına etkisini görmek; ortalama, varyans ve güven aralıklarını değerlendirmek',
        'Modeldeki bütün rastgeleliği kaldırmak',
        'Gerçek donanım parametrelerini gizli tutmak',
      ],
      answer: 1,
      explain: 'Monte Carlo, aynı senaryoyu farklı rastgele çekilişlerle çok kez koşarak sonucun olasılık dağılımını elde eder. Böylece ortalama kadar kötü senaryolar ve belirsizlik aralıkları da görünür olur.',
    },
    {
      q: 'Duyarlılık analizi (ör. Tornado grafiği) neyi ortaya koyar?',
      options: [
        'Hangi girdi parametresinin çıktı üzerinde en büyük etkiye sahip olduğunu',
        'Hangi sensörün en pahalı olduğunu',
        'Radarın çalışma frekansını',
        'Karıştırıcının fiziksel ağırlığını',
      ],
      answer: 0,
      explain: 'Tornado grafiği her parametreyi belirsizlik aralığında değiştirip sonuçtaki değişimi karşılaştırır. En uzun çubuk en etkili parametreyi gösterir; bu da modelleme ve ölçüm çabasının nereye yoğunlaştırılacağına işaret eder.',
    },
  ],
};
