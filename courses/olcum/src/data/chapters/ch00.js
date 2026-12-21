export default {
  id: 0,
  number: '00',
  label: 'BAŞLANGIÇ',
  title: 'Ölçmenin Felsefesi',
  subtitle: 'Bir ölçümün neden yanlış olabileceğini bilmek, doğru ölçmekten daha değerlidir.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Ölçmek Nedir?',
      narration: `Bir ölçüm, yalnızca ekranda görünen sayı değildir. Fiziksel bir büyüklük, önce bir sensör ya da dönüştürücüyle elektrik sinyaline çevrilir; bu sinyal yükseltilir, süzülür, örneklenir ve sonunda bir sayıya dönüşür. Zincirin her halkası ölçüme kendi hatasını ekler. Bu yüzden doğru bir ölçümün üç bileşeni vardır: sayı, birim ve belirsizlik. Bir voltun binde biri ile bir volt aynı şey değildir; birimi yazılmayan sayı ölçüm sayılmaz. Kalibrasyonlu bir referansa dayanmayan sonuç da yalnızca tahmindir. Şimdi bu zinciri ve onu güvenilir kılan felsefeyi adım adım kuracağız. Ölçek, çözünürlük ve bant genişliği bu zincirin sınırlarını belirler.`,
    },
    {
      id: 'ch00-s2',
      title: 'Doğruluk mu, Kesinlik mi?',
      narration: `Laboratuvarda sık karıştırılan iki kavram vardır: doğruluk ve kesinlik. Doğruluk, ölçümün gerçek değere ne kadar yakın olduğunu; kesinlik ise aynı koşullarda yapılan ölçümlerin birbirine ne kadar yakın tekrarlandığını anlatır. On voltluk bir referansı ölçen cihaz her seferinde 10,050 volt gösteriyorsa çok kesindir ama doğruluğu düşüktür; çünkü sistematik bir sapma vardır. Başka bir cihaz 10,00 volt civarında rastgele saçılıyorsa doğru olabilir ama kesin değildir. Hata, ölçülen değer eksi gerçek değerdir. Sistematik hata düzeltilebilir; rastgele hata ise ancak istatistik ve tekrarla azaltılır. İyi laboratuvar pratiği ikisini de ayırt edip raporlamayı gerektirir.`,
    },
    {
      id: 'ch00-s3',
      title: 'Hata, Kalibrasyon ve İzlenebilirlik',
      narration: `Ölçüm hatasını görünür kılan şey karşılaştırmadır. Kalibrasyon, bir cihazın gösterdiği değeri daha yüksek doğruluktaki bir referansla karşılaştırıp sapmayı belgelemektir; cihazın ayarını değiştirmek ise ayrı bir işlemdir. Bu referans zinciri, ulusal metroloji enstitüleri üzerinden kilogram, metre, saniye ve amper gibi temel birimlere kadar uzanır. Buna izlenebilirlik denir. Örneğin referans on volt iken 10,120 volt okuyan bir cihazın hatası artı 120 milivolttur; düzeltme eksi 120 milivolt uygulanınca sonuç on volta döner. Ama düzeltilmiş değer yine de mutlak gerçek değildir; yanında bir belirsizlik taşır. Belirsizlik bütçesi, bu güvenin sayısal ifadesidir ve sonraki bölümlerde ayrıntılanır.`,
    },
  ],
  quiz: [
    {
      q: 'Aynı 10,000 V referansını ölçen bir multimetre her seferinde 10,050 V gösteriyor. Bu cihaz için hangisi söylenebilir?',
      options: [
        'Kesinliği yüksek, doğruluğu düşüktür; sistematik bir sapması vardır.',
        'Doğruluğu ve kesinliği yüksektir; rastgele hatası büyüktür.',
        'Doğruluğu yüksek, kesinliği düşüktür; her ölçümde farklı değer verir.',
        'Ölçüm hatası sıfırdır, çünkü sonuçlar birbirinin aynısıdır.',
      ],
      answer: 0,
      explain: 'Sonuçların tekrarlanabilir olması kesinliğin yüksek olduğunu gösterir. Ancak gerçek değerden 50 mV sapma sistematik bir hatadır; bu nedenle doğruluk düşüktür. Kesinlik tekrarlanabilirlik, doğruluk ise gerçeğe yakınlıktır.',
    },
    {
      q: 'Kalibrasyon ile ilgili aşağıdakilerden hangisi doğrudur?',
      options: [
        'Kalibrasyon, cihazın gövde rengini ve ekran parlaklığını standart ayara getirmektir.',
        'Kalibrasyon, cihazın gösterdiği değerleri daha yüksek doğruluktaki referanslarla karşılaştırıp sapmayı ve belirsizliği belgelemektir.',
        'Kalibrasyon yapılan cihaz artık hiç hata yapmaz ve belirsizliği sıfır olur.',
        'İzlenebilirlik, cihazın seri numarasının veri tabanında bulunmasıdır.',
      ],
      answer: 1,
      explain: 'Kalibrasyon bir karşılaştırma ve belgeleme işlemidir; sonucunda düzeltme ve ölçüm belirsizliği raporlanır. Cihazın ayarlanması (adjustment) kalibrasyondan ayrı bir işlemdir ve kalibrasyon sonrası bile sonuç belirsizlik taşır.',
    },
  ],
};
