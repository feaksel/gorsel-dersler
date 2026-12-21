export default {
  id: 3,
  number: '03',
  label: 'UZAY ORTAMI',
  title: 'Uzay Ortamı',
  subtitle: 'Vakum, gölgede eksi yüz elli, güneşte artı yüz yirmi derece, radyasyon kuşakları ve yörünge çöpü: uydu burada hayatta kalır.',
  accent: '#a78bfa',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch03-s1',
      title: 'Vakum ve Işımayla Isı Dengesi',
      narration: `Uzayda hava yoktur; bu yüzden ısı iletim ve taşıma ile atılamaz, yalnızca ışıma ile yayılır. Güneşe bakan bir yüzey metrekare başına bin üç yüz altmış bir vatlık akıya maruz kalırken, gölgede kalan yüzey eksi yüz elli santigrat dereceye kadar soğuyabilir. Stefan-Boltzmann yasasına göre bir yüzeyin yaydığı güç, sıcaklığının dördüncü kuvvetiyle artar: P eşittir epsilon çarpı sigma çarpı A çarpı T dördüncü kuvvet. Bu nedenle uydu tasarımcıları yüzey kaplamalarının emisivite ve soğurganlık oranlarını seçer, radyatörler ve ısıtıcılarla sıcaklığı dar bir bantta tutar. Uzayda sıcaklık yönetimi, güç yönetimi kadar hayatidir. Güneşte ve gölgede geçen bu döngü, malzemelerin genleşip büzülmesine ve eklemlerin yorulmasına da yol açar.`,
    },
    {
      id: 'ch03-s2',
      title: 'Radyasyon Kuşakları ve Tek Olaylar',
      narration: `Dünya’nın manyetik alanı, güneş rüzgârından ve kozmik ışınlardan gelen yüklü parçacıkların bir kısmını yakalayarak Van Allen kuşaklarını oluşturur. Alçak yörüngedeki uydular bu kuşakların alt kenarını, özellikle Güney Atlantik Anomalisi üzerinden geçerken yüksek doz alır. Radyasyon, güneş hücrelerini karartır, elektronikte toplam iyonlaştırıcı doz birikir ve tek bir parçacık bir bellekte bit çevirerek tek olay bozulmasına yol açabilir. Daha ağır iyonlar ise kalıcı latch-up veya yanma yaratabilir. Mühendisler radyasyona dayanıklı bileşenler, koruyucu zırh, hata düzelten bellek kodları ve denetim devreleriyle bu etkileri sınırlar. Radyasyon dozu, görev ömrünü belirleyen sessiz bir saat gibidir. Bu yüzden bazı görevlerde ikinci bir yedek işlemci ve periyodik bellek tazeleme rutini standart hâle gelir.`,
    },
    {
      id: 'ch03-s3',
      title: 'Atomik Oksijen ve Yörünge Çöpü',
      narration: `Yüz elli ile sekiz yüz kilometre arasındaki alçak yörüngede atmosfer tamamen bitmez; kalan oksijen molekülleri morötesi ışıkla parçalanıp yüksek hızlı atomik oksijene dönüşür. Uydu saniyede sekiz kilometreyle bu seyrek gazın içinden geçerken atomik oksijen, özellikle polimer yüzeyleri aşındırır ve kapton gibi malzemeleri pırıltılı bir toza çevirir. Aynı yörünge bölgesinde insan yapımı çöp de dolaşır: kullanılmış roket kademeleri, kopan parçalar ve küçük enkaz. Saatte yirmi sekiz bin kilometreyi aşan çarpışma hızlarında bir gramlık bir parça bile bir uyduyu yok edebilir. Bu yüzden görev sonunda uydular yörüngeden çıkarılmalı veya pasif olarak yanacakları irtifalara indirilmelidir. Sürükleme etkisi ise alçak yörüngedeki uyduların zamanla yavaşça alçalmasına neden olur.`,
    },
    {
      id: 'ch03-s4',
      title: 'Tutulma: Güneşsiz Kalan Yörünge',
      narration: `Her uydu sürekli güneş görmez. Alçak yörüngede uydu her turda Dünya’nın gölgesine girer; tipik olarak yörüngenin yüzde otuz beşi karanlıkta geçer ve güneş panelleri enerji üretemez. Bu sırada tüm yükler bataryadan beslenir ve sıcaklık hızla düşer. Güneş ışınlarının yörünge düzlemiyle yaptığı beta açısı büyüdükçe tutulma süresi kısalır; belirli bir açının üzerinde uydu hiç gölgeye girmez ve sürekli gün ışığı görür. Tasarımcılar batarya kapasitesini ve güneş panellerini en kötü tutulma senaryosuna göre boyutlandırır. Tutulma takvimi, uydunun enerji ve termal dengesinin kalbidir. Güneş panelleri sadece ışıkta çalıştığı için batarya, uydunun gölgeden çıktığı anda yeniden şarj edilmeye başlanır; bu ritim tüm güç tasarımının belkemiğidir.`,
    },
  ],
  quiz: [
    {
      q: 'Uzayda bir uydunun ısısını atmasının temel yolu neden yalnızca ışımadır?',
      options: [
        'Uzayda sıcaklık çok düşük olduğu için ısı hiç yayılmaz.',
        'Vakumda iletim ve taşıma için ortam olmadığından enerji yalnızca elektromanyetik ışıma ile uzaklaştırılabilir.',
        'Güneş panelleri ısıyı elektriğe çevirir.',
        'Uydu yüzeyi tamamen yansıtıcı olduğu için hiç ısınmaz.',
      ],
      answer: 1,
      explain: 'Isı iletimi ve taşıma (konveksiyon) bir ortam gerektirir; uzay vakumunda yalnızca ışıma vardır. Radyatör yüzeyler Stefan-Boltzmann yasasına göre P = εσAT⁴ gücünde ışıma yapar.',
    },
    {
      q: 'Bir uydunun yörüngesinde güneş görmediği süre (tutulma) hangi koşulda kısalır veya sıfırlanır?',
      options: [
        'Yörünge irtifası azaldıkça tutulma tamamen kaybolur.',
        'Güneş ışınları ile yörünge düzlemi arasındaki beta açısı büyüdükçe; belirli bir açının üzerinde uydu hiç gölgeye girmez.',
        'Uydunun güneş panelleri büyüdükçe gölge kısalır.',
        'Dünya’nın dönüşü yavaşladıkça tutulma artar.',
      ],
      answer: 1,
      explain: 'Yörünge düzleminin güneş ışınlarına göre açısı (beta) büyüdükçe uydu Dünya’nın silindirik gölgesinden kaçar. LEO’da tam tutulma yörüngenin yaklaşık %35–38’i kadardır; yeterli beta açısında tutulma hiç olmaz.',
    },
  ],
};
