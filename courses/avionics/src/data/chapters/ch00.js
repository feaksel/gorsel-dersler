export default {
  id: 0,
  number: '00',
  label: 'AÇILIŞ',
  title: 'Telden Göreve',
  subtitle: 'Bir uçağın ve füzenin sinir sistemi tek bir telin ucundan başlar; kablaj, konnektör ve harness mühendisliğine temelden pratiğe bir yolculuk.',
  accent: '#f6b64e',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch00-s1',
      title: 'Görevin Sinir Sistemi',
      narration: `Gözlerinizi kapatın ve bir uçağın gövdesinin içinden geçtiğinizi hayal edin. Kanat köklerinden aviyonik raflara, kokpitten motor kontrol ünitesine, iniş takımından yakıt tankı sensörlerine kadar yüzlerce kilometre kablo uzanır. Bir füzede bu süre daha kısadır; ama bahis daha yüksektir: bir konnektördeki tek gevşek kontak, bir uçuş kontrol bilgisayarını sessiz bırakabilir. Kablaj, elektronik sistemin sinir sistemidir. Bu ders boyunca her telin neden seçildiğini, her kontağın nasıl krimplendiğini, her demetin nasıl yönlendirildiğini ve göreve nasıl hazırlandığını adım adım öğreneceğiz.`,
    },
    {
      id: 'ch00-s2',
      title: 'Bir Telin Anatomisi',
      narration: `Her şey tek bir iletkenle başlar. İçeride bakır ya da yüksek mukavemetli bakır alaşımı teller, onun çevresinde elektriksel yalıtım, gerektiğinde örgü veya folyo ekran, en dışta ise aşınmaya, aleve ve kimyasallara dayanıklı bir kılıf bulunur. Uçta ise iletkeni kabloya değil, kontağa mekanik ve elektriksel olarak kilitleyen krimp bağlantısı, kontağı yuvasında tutan tırnak, conta ve arka kapak yer alır. Bu katmanlardan biri yanlış seçildiğinde ya da yanlış işlendiğinde, sistem bir anda değil; titreşim, ısı ve nemin etkisiyle zamanla arızalanır. Bu yüzden güvenilirlik, en görünmeyen ayrıntıda saklıdır.`,
    },
    {
      id: 'ch00-s3',
      title: 'Yolculuk Haritası',
      narration: `Önümüzde on iki durak var. Önce elektriğin ve iletim hattının dilini, sonra iletken ve yalıtım malzemelerini öğreneceğiz. Konnektörün anatomisinden krimp laboratuvarına, ekran sonlandırmasından harness güzergâhına ineceğiz. Titreşim, yükseklik, yıldırım ve elektromanyetik alanların kabloya ne yaptığını göreceğiz. Aviyonik veri yollarını, havacılıkta EWIS kurallarını, füze ve uzay sistemlerindeki yüksek riskli uygulamaları ve sonunda test, kalite ve uçuşa hazırlık kapısını inceleyeceğiz. Altı interaktif laboratuvar, yüz elli terimlik sözlük ve uygulamalı kontrol listeleriyle öğrendiklerinizi sahada kullanılabilir hale getireceksiniz. Hazırsanız ilk telin ucundan başlayalım.`,
    },
  ],
  quiz: [
    {
      q: 'Kablaj neden "sistemin sinir sistemi" olarak adlandırılır?',
      options: [
        'Yalnızca elektrik ürettiği için',
        'Elektriksel gücü, sinyalleri ve komutları sistemler arasında iletip arıza güvenliğini belirlediği için',
        'Sadece estetik bir düzen sağladığı için',
        'Kablolar olmadan elektronik üniteler daha hafif olduğu için',
      ],
      answer: 1,
      explain: 'Kablaj; güç, veri, sensör ve komut sinyallerini taşır. Tek bir bağlantı arızası bile kritik bir işlevi devre dışı bırakabildiği için güvenilirliğin merkezindedir.',
    },
    {
      q: 'Bir kabloda güvenilirliği belirleyen temel yaklaşım hangisidir?',
      options: [
        'En ucuz malzemeyi seçip montajı hızlı yapmak',
        'Yalnızca süreklilik testi yapmak',
        'Malzeme seçimi, doğru işleme ve doğrulanmış bağlantının birlikte doğru olması',
        'Kablo kesitini her zaman en kalın seçmek',
      ],
      answer: 2,
      explain: 'Doğru malzeme, doğru proses (krimp, ekran, yönlendirme) ve doğrulanmış test/kayıt birlikte çalışmadıkça güvenilirlik sağlanamaz. Aşırı kalın kablo ise ağırlık ve esneklik sorunları yaratır.',
    },
  ],
};
