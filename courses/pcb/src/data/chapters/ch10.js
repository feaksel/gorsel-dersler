export default {
  id: 10,
  number: '10',
  label: 'EMC',
  title: 'EMC ve Sinyal Temizliği',
  subtitle: 'Kartınız hem dinlemeli hem de sessiz kalmalı. Kenar yayılımından filtreye, ekranlamaya ve ESD korumasına kadar elektromanyetik uyumluluk.',
  accent: '#f472b6',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch10-s1',
      title: 'Yayılan Emisyon: İz Anten Olur',
      narration: `Her akım taşıyan iletken biraz da anten gibi davranır. Yayılan emisyonun büyüklüğü, akımın taşındığı çevrimin alanı, akım şiddeti ve frekansın karesiyle büyür. Bu yüzden küçük çevrim alanı, yani izin hemen altından dönen dönüş akımı, EMC'nin en güçlü tek kuralıdır. Yüksek hızlı sinyallerin referans düzlemleri kesintisiz olmalı, katman değişimlerinde dönüş viası bulunmalıdır. Kart kenarına çok yaklaşan bakır ise kenar yayılımına neden olur; bu yüzden güç ve toprak düzlemleri kart kenarından bir miktar içeri çekilir. Düzlemler arasındaki boşluğu dikiş via'larıyla, yani toprak via'larıyla dikmek, düzlemlerin aynı potansiyelde kalmasını sağlar ve istenmeyen kavite modlarını bastırır. Düzlemlerin bütünlüğü ve dikiş via'ları, bu sessiz antenleri etkisiz kılar.`,
    },
    {
      id: 'ch10-s2',
      title: 'Filtre ve Ferrit: Gürültüyü Kapatmak',
      narration: `Gürültüyü kaynağında kesmek her zaman en ucuzudur; ama bazen kartın girişine filtre koymak gerekir. Filtreler frekansa göre seçici davranır: seri bir ferrit boncuk yüksek frekansı geçirmezken DC akımı neredeyse kayıpsız geçirir; paralel bir kondansatör yüksek frekansı toprağa yönlendirir. İkisini birleştiren pi filtre, hem giriş hem çıkış kapasitörüyle daha dik bir zayıflama eğrisi verir. Diferansiyel sinyal taşıyan hatlarda ise ortak mod gürültüsünü hedefleyen ortak mod şok bobini kullanılır; istenen diferansiyel akım bir yönde, istenmeyen ortak mod ise çekirdekte manyetik akı oluşturup zayıflatılır. Filtre yerleşimi de en az devre kadar önemlidir: kondansatör toprağı kısa ve düşük endüktanslı olmalı, aksi hâlde filtre kendi rezonansında gürültüyü yükseltir.`,
    },
    {
      id: 'ch10-s3',
      title: 'Ekranlama ve Topraklama',
      narration: `Ekranlama, elektromanyetik alanı iletken bir kafesin içinde hapsetmek veya dışarıdan gelen alanı yansıtmaktır. Metal bir kutu, delikler ve yarıklarla doludur; oysa her açıklık, özellikle dalga boyunun yirmide birine yaklaşan yarıklar, ekranın etkinliğini ciddi biçimde düşürür. Uzun ve ince yarıklar anten gibi davranır; bu yüzden havalandırma delikleri küçük ve çok sayıda yuvarlak delik olarak tasarlanır. Ekranın karta doğru topraklanması gerekir: toprak dikişleri, ekranın kenarında sık aralıklarla temas ederek akımı düzgün bir dönüş yolu bulmaya zorlar. Kart üzerinde ise hassas devrelerin çevresini saran toprak koruma halkası, yani guard ring, yüzey kaçaklarını ve yakın alan kuplajını azaltır. Ekranlama son çare değil, iyi dönüş yollarının tamamlayıcısıdır.`,
    },
    {
      id: 'ch10-s4',
      title: 'ESD ve Koruma',
      narration: `Bir kullanıcının parmağında biriken statik yük, bir konnektöre dokunduğunda nanosaatler içinde boşalır: temasla sekiz kilovolta kadar çıkabilen bir darbe, otuz amper mertebesinde tepe akımı ve bir nanosaniden kısa yükselme süresi üretir. Bu enerjiyi yonganın içine ulaşmadan durdurmak gerekir. En yaygın koruma, konnektörün hemen girişine yerleştirilen TVS diyotudur; normal gerilimde yüksek empedanslıdır, darbe anında hızla iletime geçerek akımı toprağa boşaltır ve hattı güvenli bir gerilimde kıstırır. TVS'nin toprağa bağlantısı kısa ve geniş olmalıdır; aksi hâlde parazitik endüktans kıstırma gerilimini yükseltir. Seri direnç veya ferrit boncuk akımı sınırlar, yonga içindeki koruma diyotları ikinci savunma hattı olur. Koruma elemanları her zaman konnektöre en yakın yere konur.`,
    },
  ],
  quiz: [
    {
      q: 'Yayılan emisyonu azaltmak için en etkili temel PCB tasarım kuralı hangisidir?',
      options: [
        'Tüm izleri daha yavaş sürüklemek',
        'Sinyal izinin hemen altında kesintisiz bir dönüş yolu tutarak çevrim alanını küçültmek',
        'Kartın tüm bakırını kaldırmak',
        'Konnektörleri kartın ortasına taşımak',
      ],
      answer: 1,
      explain: 'Işıma çevrim alanıyla doğru orantılıdır. Kesintisiz referans düzlemi ve yanında dönüş viası, akım çevrimini en aza indirir.',
    },
    {
      q: 'Bir ESD koruma TVS diyotunun konnektöre mümkün olduğunca yakın yerleştirilmesinin nedeni nedir?',
      options: [
        'Estetik görünüm ve kart alanı tasarrufu',
        'Darbe akımının korunacak devreye ulaşmadan önce toprağa boşaltılması ve bağlantı endüktansının düşük tutulması',
        'TVS’nin yalnızca konnektör yanında çalışabilmesi',
        'Darbenin frekansını düşürmek',
      ],
      answer: 1,
      explain: 'ESD darbesi çok hızlıdır. TVS konnektörden uzakta olursa darbe önce yongaya ulaşır; ayrıca uzun toprak bağlantısı endüktans ekleyerek kıstırma gerilimini yükseltir.',
    },
  ],
};
