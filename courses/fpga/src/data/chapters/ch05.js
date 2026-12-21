export default {
  id: 5,
  number: '05',
  label: 'FPGA MİMARİSİ',
  title: 'FPGA Mimarisi',
  subtitle: 'LUT, flip-flop, blok RAM, DSP48 ve yönlendirme ağı: boş bir çip nasıl her devreye dönüşür?',
  accent: '#8f8cff',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch05-s1',
      title: 'Ada Denizi: LUT ve FF',
      narration: `Bir FPGA, boş bir çip değil, üzerinde yüz binlerce küçük ve özdeş adanın dizildiği programlanabilir bir kumaştır. Her yapılandırılabilir mantık bloğunun içinde bir ya da birkaç arama tablosu ve flip-flop bulunur. Blokların arasındaki yatay ve dikey kanallar, anahtarlama kutularıyla istenen yönde bağlanır. Hangi bağlantının kurulacağı ve LUT'ların hangi doğruluk tablosunu tutacağı, SRAM hücrelerine yüklenen yapılandırma bitleriyle belirlenir. Güç açıldığında bit akışı bu hücrelere yüklenir ve çip, sizin çizdiğiniz devreye dönüşür. Aynı silikon, yeni bir bit akışıyla tamamen başka bir sistem olabilir. Bu nedenle tasarımın her satırı, sonunda bir ada ve birkaç anahtar kutusuna dönüşür.`,
    },
    {
      id: 'ch05-s2',
      title: 'LUT: Altmış Dört Bitlik Doğruluk Tablosu',
      narration: `Arama tablosu, yani LUT, aslında küçük bir bellek parçasıdır. Altı girişli bir LUT'un içinde altmış dört SRAM hücresi ve bir seçici ağacı vardır. Altı giriş, sıfırdan altmış üçe kadar bir adres oluşturur; bu adresteki bit çıkışa iletilir. Girişlere bir mantıksal fonksiyonun doğruluk tablosunu yazdığınızda, LUT o fonksiyonu hesaplar. Altı değişkenli kaç farklı fonksiyon tanımlanabileceğini düşünün: iki üzeri altmış dört, yani on dokuz basamaklı bir sayı. Sentez aracı, yazdığınız Verilog mantığını bu LUT'ları en verimli dolduracak biçimde eşler. Aynı anda iki işlev isteniyorsa dilim içindeki iki beş girişli LUT paylaştırılabilir; böylece kaynak ile gecikme arasında ince bir denge kurulur.`,
    },
    {
      id: 'ch05-s3',
      title: 'Blok RAM ve DSP48',
      narration: `Büyük bellek dizilerini ve çarpma işlemlerini LUT'larla kurmak alanı boşa harcar. Bu yüzden modern FPGA'lar silikona hazır bloklar gömer. Blok RAM, tipik olarak otuz altı kilobitlik çift kapılı bir bellektir; genişliği ve derinliği yapılandırılabilir, iki farklı port eşzamanlı okuyup yazabilir. DSP dilimi ise yirmi beş çarpı on sekiz bitlik bir çarpıcı, ön toplayıcı ve kırk sekiz bitlik bir akümülatör içerir. Böylece her saat çevriminde bir çarp-topla işlemi yapar. Filtreler, Fourier dönüşümleri ve yapay zekâ katmanları bu bloklar üzerinde çok daha hızlı ve düşük güçle çalışır. Kaynak kullanımı raporunda bu blokların kaç tanesinin dolduğu ayrı satırlarda görünür.`,
    },
    {
      id: 'ch05-s4',
      title: 'Yönlendirme, Saat Ağacı ve Aileler',
      narration: `FPGA'da gecikmenin büyük bölümü kapılardan değil, yönlendirmeden gelir. Bu yüzden her mantık bloğunun yanında hızlı elde zincirleri ve özel giriş çıkış hücreleri vardır. Saat sinyali ise sıradan yönlendirme yerine dengeli, düşük kaymalı özel bir ağaç ve faz kilitli döngülerle dağıtılır. Üreticiler maliyet ve performansa göre aileler sunar: Spartan ve Artix düşük maliyetli, Kintex orta segment, Virtex üst performans, Zynq ise kol üzerinde kendi ARM işlemcisini taşır. Basys 3 kartındaki Artix-7 otuz beş, beş bin iki yüz dilimde yirmi bin sekiz yüz LUT, kırk bir bin altı yüz flip-flop, doksan DSP ve elli blok RAM barındırır. Örneğin bir toplayıcının kritik yolu çoğunlukla LUT gecikmesinden değil, iki blok arasındaki yönlendirme yolundan gelir.`,
    },
  ],
  quiz: [
    {
      q: '6 girişli bir LUT kaç yapılandırma biti (SRAM hücresi) içerir?',
      options: ['6', '16', '64', '128'],
      answer: 2,
      explain: 'n girişli bir LUT, 2^n bitlik doğruluk tablosunu saklar. 2^6 = 64 bit.',
    },
    {
      q: 'Artix-7 XC7A35T’nin kaynakları için hangi eşleştirme doğrudur?',
      options: [
        '20.800 LUT, 41.600 flip-flop, 90 DSP dilimi, 50 adet 36 Kb blok RAM',
        '33.280 LUT, 5.200 flip-flop, 90 DSP dilimi, 100 adet 36 Kb blok RAM',
        '20.800 LUT, 41.600 flip-flop, 240 DSP dilimi, 50 adet 18 Kb blok RAM',
        '33.280 LUT, 41.600 flip-flop, 90 DSP dilimi, 1.800 blok RAM',
      ],
      answer: 0,
      explain: 'XC7A35T: 33.280 mantık hücresi = 5.200 dilim; her dilimde 4 LUT6 + 8 FF → 20.800 LUT, 41.600 FF; 90 DSP48E1; 100 adet 18 Kb = 50 adet 36 Kb BRAM (1.800 Kb).',
    },
  ],
};
