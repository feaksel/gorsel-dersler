export default {
  id: 12,
  number: '12',
  label: 'DONANIM',
  title: 'Donanımda Kodlayıcılar',
  subtitle: 'Kâğıttaki matrislerden saniyede milyarlarca bit işleyen devrelere: LFSR, paralel Viterbi, QC-LDPC ve gerçek sistemler.',
  accent: '#7dd3fc',
  accent2: '#fbbf24',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'LFSR: Kayan Yazmaç Kalbi',
      narration: `Bütün bu kodların donanımdaki ortak kalbi doğrusal geri beslemeli kaydırmalı yazmaçtır. Bir dizi flip-flop ve araya serpiştirilmiş özel veya kapılarından oluşur; her saat vuruşunda bitler bir sağa kayar, boşalan yere seçili çıkışların özel veya işlemi yazılır. Evrişimli kodlayıcı bunun en saf hâlidir. Döngüsel artıklık denetimi, karıştırıcılar ve sözde rastgele dizi üreteçleri de aynı yapıyı kullanır. Örneğin 5G NR'de senkronizasyon ve karıştırma dizileri, otuz bir dereceli iki kaydırmalı yazmacın birleşiminden doğan altın dizilerle üretilir; 5G'nin CRC-24A, CRC-24B ve CRC-24C polinomları da bir LFSR'ye yüklenen sabitlerden başka bir şey değildir. Bu minik devre, gigahertz hızında bitler üretir.`,
    },
    {
      id: 'ch12-s2',
      title: 'Paralel Viterbi ve ACS Dizileri',
      narration: `Viterbi algoritması kâğıt üzerinde sıralı görünür ama donanımda hız ister. Kısıt uzunluğu yedi olan kodda altmış dört durum vardır; paralel bir mimari her durum için bir topla-karşılaştır-seç birimi kullanır. Bu birimler her saat vuruşunda yeni dal ölçütlerini birikimli ölçütlere ekler, iki adayı karşılaştırır ve kazananı geçerli yol olarak saklar. İleri yönlü geçişler için işlem hattı basamakları, geri izleme için ise ya kayıt değiştirme hücreleri ya da bir izleme belleği kullanılır. Bu sayede uydu modemlerinde yüzlerce megabit, hatta gigabit hızlarda bile tek bir kodlayıcı çipi yeterli olur. Paralellik arttıkça alan ve güç tüketimi de artar; tasarım noktası bu iki hedefin dengesidir.`,
    },
    {
      id: 'ch12-s3',
      title: 'QC-LDPC Donanımı',
      narration: `LDPC, doğası gereği paraleldir; hem kodlayıcısı hem çözücüsü donanım tasarımcısının rüyasıdır. 5G NR'de kullanılan yarı döngüsel LDPC, küçük bir taban matrisinin her birinin yerine birim matrisin döngüsel kaydırmaları konarak büyütülmesiyle elde edilir. Yükseltme boyutu Z, taban matrisindeki her bir için Z çarpı Z boyutunda bir dairesel ötelemeli matris açar. Bu yapı sayesinde kodlayıcı yalnızca kaydırıcılar ve XOR ağacıyla gerçeklenir; çözücü ise katmanlı zamanlamayla kontrol düğümü birimlerini çalıştırır. Taban matrisin küçüklüğü, değişken düğüm belleklerinin paralel bankalara bölünmesini kolaylaştırır. Aynı donanım, Z'yi değiştirerek farklı blok boyutlarını ve oranları destekleyebilir; 5G'nin esnekliği buradan gelir.`,
    },
    {
      id: 'ch12-s4',
      title: 'Gerçek Sistemler ve Gelecek',
      narration: `Bu yolculuk tek bir soruyla başladı: gürültünün içinden doğru biti nasıl çıkarırız? Artık cevabın bütün katmanlarını gördük. Uzay sondaları Reed-Solomon ile evrişimli kodu birleştirdi; uydu yayınları BCH ve LDPC'yi, Wi-Fi LDPC'yi, 5G NR ise veride LDPC'yi kontrolde Polar kodu seçti. Katı hal sürücüleri yüzlerce bitlik yumuşak kararları LDPC ile temizledi; QR kodlardan çiziklere dayanıklı optik disklere kadar her yerde Galois cebiri var. Donanımda kaydırmalı yazmaçlar, kafes izleyicileri ve paralel kontrol düğümü dizileri saniyede onlarca gigabit işler. Sıradaki büyük adım, bu kodları daha kısa bloklarda ve daha düşük güçle yeni nesil ağlarda birleştirmek. Şimdi sıra sizde: bir laboratuvar açın ve bitleri kendi ellerinizle kurtarın.`,
    },
  ],
  quiz: [
    {
      q: '5G NR’de kullanılan yarı döngüsel (quasi-cyclic) LDPC için hangisi doğrudur?',
      options: [
        'Taban matristeki her birin yerine Z×Z boyutlu bir döngüsel ötelemeli birim matris konur (lifting).',
        'Parite denetim matrisi tamamen rastgele üretilir ve donanımda saklanamaz.',
        'Yalnızca tek bir blok uzunluğunu destekler.',
        'Kodlayıcı yalnızca analog çarpıcılarla gerçeklenir.',
      ],
      answer: 0,
      explain: 'QC-LDPC’de küçük taban matrisi Z yükseltme boyutuyla büyütülür: her giriş, Z×Z dairesel kaydırmalı birim matrise (ya da sıfır matrise) karşılık gelir. Bu düzenli yapı, kaydırıcılar ve paralel bellek bankalarıyla verimli donanım gerçeklemesi sağlar.',
    },
    {
      q: 'Aşağıdaki eşleştirmelerden hangisi doğrudur?',
      options: [
        'Voyager: Turbo kodlar — Wi-Fi 7: Reed-Solomon — 5G NR veri: Polar',
        'Voyager: Reed-Solomon + evrişimli kod — 5G NR veri: LDPC — 5G NR kontrol: Polar',
        'CD/DVD: LDPC — LTE veri: Polar — 5G NR kontrol: Turbo',
        'Derin uzay: Polar — SSD: Hamming — QR: Turbo',
      ],
      answer: 1,
      explain: 'Voyager içte K=7 evrişimli kodu Viterbi ile, dışta RS(255,223) ile birleştirdi. 5G NR’de veri kanalları LDPC, kontrol kanalları Polar kullanır. CD/DVD Reed-Solomon (CIRC / RS-PC), SSD’ler LDPC, QR kodları ise GF(256) üzerinde Reed-Solomon kullanır.',
    },
  ],
};
