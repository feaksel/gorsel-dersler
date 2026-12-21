export default {
  id: 9,
  number: '09',
  label: 'SİSTEM',
  title: 'HARQ, Interleaving ve Rate Matching',
  subtitle: 'Kod tek başına yetmez: hataları yaymak, oranı kanala uydurmak ve yanlış giden paketi akıllıca yeniden istemek.',
  accent: '#f472b6',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch09-s1',
      title: "ARQ'dan HARQ'a",
      narration: `Kodlar güçlüdür ama hiçbir kod her gürültüyü tek başına yenemez. Klasik çözüm otomatik tekrar isteğidir: alıcı döngüsel artıklık denetimiyle paketi doğrular, hatalıysa bozuk paketi atar ve vericiden yeniden göndermesini ister. HARQ bu fikri bir adım ileri taşır: hatalı paketi çöpe atmaz, saklar. Kovalama birleştirmede verici aynı bitleri tekrar gönderir, alıcı iki kopyayı en yüksek oranlı birleştirir; iki eşit güçlü kopya yaklaşık üç desibel kazanç demektir. Artımlı artıklık yöntemindeyse her tekrarda yeni denetim bitleri gönderilir ve etkin kod oranı düşer. 5G NR veri kanalı LDPC bloklarını bu esnek HARQ döngüsüyle korur; ilk gönderimde yüzde on civarı blok hata oranı hedeflenir, tekrarlarla bu oran milyonda birlere iner.`,
    },
    {
      id: 'ch09-s2',
      title: 'Serpiştirme: Patlamayı Dağıtmak',
      narration: `Gürültü çoğu zaman bitleri arka arkaya vurur; ama iyi bir kod, hatalarının blok içinde dağılmasından hoşlanır. Serpiştirici tam olarak bunu yapar: verici bitleri matrise satır satır yazar, sütun sütun okur; alıcı aynı işlemin tersini uygulayarak sırayı geri kurar. Kanalda art arda on iki bit yansa bile, alıcıdaki matriste bu bitler farklı satırlara, yani farklı kod kelimelerine dağılmış olur. Böylece düzeltilebilir birkaç ayrık hata kalır. Bu işlem artıklık eklemez; yalnızca hataların yerini değiştirir. Bedeli gecikmedir, çünkü blok dolmadan gönderim başlayamaz. Turbo kodlarda serpiştirici rastgele ya da cebirsel bir karıştırıcıdır; 5G NR'de ise modülasyon mertebesine göre bit serpiştirme ve kanal serpiştirme katmanları yer alır.`,
    },
    {
      id: 'ch09-s3',
      title: 'Rate Matching: Delme, Kısaltma, Tekrar',
      narration: `Kanal kodu sabit bir oranla doğar ama kanal her an farklı hız isteyebilir. İşte bu yüzden oran uydurma katmanı vardır. Ana kod bloğunda istenenden fazla bit varsa bazı bitler delinir, yani hiç gönderilmez; istenenden azsa bitler tekrarlanır. Bilinen sıfırlarla dondurulmuş bitlerin gönderilmediği kısaltma da ayrı bir araçtır. 5G NR'de LDPC kodlayıcıdan çıkan bitler dairesel bir tampona yazılır ve dört farklı artıklık sürümü farklı başlangıç noktalarından okunur; böylece HARQ tekrarları hep yeni denetim bitleri getirir. Bu mekanizma sayesinde tek bir ana kod, en düşük oranlardan en yüksek oranlara kadar aynı donanım üzerinde esnekçe kullanılabilir.`,
    },
    {
      id: 'ch09-s4',
      title: 'Gerçek Zincir: Kod + HARQ + 5G',
      narration: `Şimdi bütün parçaları bir 5G verici zincirinde birleştirelim. Gelen taşıma bloğu gerekirse parçalara bölünür; her parça LDPC ile kodlanır, oran uydurma ve serpiştirme katmanından geçer, QAM takımyıldızına eşlenir ve gönderilir. Alıcı paketi çözemezse yalnızca bütün bloğu değil, istenirse kod bloğu grupları bazında da yeniden isteyebilir. Verici artıklık sürümünü değiştirerek yeni bitler gönderir; alıcı eski yumuşak bilgilerle yenileri birleştirir. Bu zincirde kod oranı, modülasyon mertebesi ve HARQ denemesi sayısı birlikte ayarlanır. Kanal iyiyse yüksek oran ve yüksek QAM seçilir; kötüleşince güvenlik ağı devreye girer. Modern kablosuz bağlantının dayanıklılığı bu uyumdan gelir.`,
    },
  ],
  quiz: [
    {
      q: 'Kovalama birleştirmede (Chase combining) aynı paket iki kez gönderilip alıcıda birleştirilirse SNR kazancı yaklaşık ne olur?',
      options: ['0,5 dB', '1 dB', '3 dB', '10 dB'],
      answer: 2,
      explain: 'Eşit güçlü iki bağımsız kopyanın maksimum oranlı birleştirilmesi SNR’yi iki katına çıkarır: 10·log₁₀(2) ≈ 3 dB. Artımlı artıklıkta ise kazanç yeni parite bitlerinin getirdiği efektif oran düşüşünden gelir.',
    },
    {
      q: 'Rate matching’te bilinen sıfır bitlerin hiç gönderilmediği işleme ne ad verilir?',
      options: ['Puncturing (delme)', 'Shortening (kısaltma)', 'Repetition (tekrar)', 'Scrambling (karıştırma)'],
      answer: 1,
      explain: 'Kısaltmada (shortening) kodlayıcıya bilinen sıfır bitler girilir ama bunlar kanala gönderilmez; alıcı bu bitleri bilinen kabul eder. Delmede (puncturing) ise gerçek kod bitleri seçilerek atlanır.',
    },
  ],
};
