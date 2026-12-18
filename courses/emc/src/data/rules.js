// EMC Tasarım Kuralları — 20 kural + topraklama & ekranlama kontrol listeleri
export const rulesLead = 'Bu yirmi kural, dersin 13 bölümündeki tasarım mantığını tek sayfada toplar. Her tasarım gözden geçirmesinde (şema, PCB, kablaj, prototip) ilgili maddeleri işaretleyin; EMC sonradan eklenen bir katman değil, baştan kurulan bir disiplindir.';

export const rules = [
  { n: 1, g: 'Planlama', t: 'EMC’yi mimari aşamasında planla', d: 'Uygulanacak standartları, limitleri, bağışıklık seviyelerini ve test planını şema çizilmeden önce belirle. Sonradan eklenen filtre ve ekran pahalıdır.' },
  { n: 2, g: 'Planlama', t: 'Her akımın dönüş yolunu bil', d: 'Sinyal ve güç akımlarının hangi iletkenden veya düzlemden döneceğini şema ve yerleşim üzerinde işaretle. Dönüş yolu çizilmemişse tasarım tamamlanmamıştır.' },
  { n: 3, g: 'Topraklama', t: 'Döngü alanını küçült', d: 'Gidiş ve dönüş iletkenini yan yana tut; hızlı sinyali düzlemine yakın yürüt; kablo demetlerinde dönüşü sinyalin yanından geçir. Halka alanı yarıya inerse ışıma 6 dB azalır.' },
  { n: 4, g: 'Topraklama', t: 'Referans düzlemini kesintisiz tut', d: 'Yüksek hızlı izlerin altındaki toprak düzleminde yarık bırakma; zorunlu katman geçişlerinde sinyal viasının yanına toprak viası koy.' },
  { n: 5, g: 'Topraklama', t: 'Şasiyi geniş ve kısa şeritlerle bağla (bonding)', d: 'İnce uzun tel yerine kısa, geniş örgülü şerit veya doğrudan metal temas kullan; boyalı yüzeyleri kazı, bağlantıyı korozyona karşı koru.' },
  { n: 6, g: 'Topraklama', t: 'Düşük frekansta yıldız, yüksek frekansta çok nokta', d: 'Duyarlı analog devrelerin dönüşlerini tek referans noktasında topla; RF ve anahtarlama akımlarını şasiye en yakın noktadan, kısa yoldan döndür.' },
  { n: 7, g: 'PCB', t: 'Katman yığınını dönüş yolu için seç', d: 'Her sinyal katmanını bir toprak veya güç düzlemine komşu yap (SIG–GND–PWR–SIG). Maliyet elveriyorsa dört katman, iki katmana göre EMC’de büyük sıçramadır.' },
  { n: 8, g: 'PCB', t: 'Hızlı izleri kısa, düz ve düzlem üzerinde yürüt', d: 'Saat ve yüksek hızlı hatlarda gereksiz via, stub ve katman değişimi bırakma; izleri kart kenarından ve konnektör bölgesinden uzak tut.' },
  { n: 9, g: 'PCB', t: '3W kuralını uygula', d: 'Komşu izler arasındaki merkezden merkeze mesafeyi iz genişliğinin en az üç katı yap; kritik saat hatlarında 10W’a kadar çık. Karışmayı yerleşimle azalt.' },
  { n: 10, g: 'PCB', t: 'Decoupling halkasını küçük tut', d: 'Kapasitörü pine mümkün olduğunca yakın koy, viası doğrudan pede indir, toprak dönüşünü kısa tut. Gereksiz iz kapasitörün yüksek frekans performansını siler.' },
  { n: 11, g: 'PCB', t: 'Saatleri ve kristali koru', d: 'Saat izini kısa tut, kenarları seri sonlandırmayla yavaşlat, kristal çevresini koruma toprağıyla çerçevele ve altına başka iz geçirme. Yayılı spektrumu ancak komşu bantları kontrol ederek kullan.' },
  { n: 12, g: 'Kablaj', t: 'Çift burgu ve dengeli hat kullan', d: 'Gürültülü ortamlarda gidiş-dönüş halkasını burguyla küçült; alıcı girişleri dengeli tasarla ve direnç toleranslarını eşleştir.' },
  { n: 13, g: 'Kablaj', t: 'Kabloları ayır, dik kesiştir', d: 'Güç, motor ve anahtarlama kablolarını duyarlı sinyal kablolarından uzak tut. Zorunlu kesişmeleri 90° yap; kabloyu şasi üzerindeki yarıklardan uzak ve iletken yüzeye yakın yürüt.' },
  { n: 14, g: 'Ekranlama', t: 'Ekranı 360° sonlandır', d: 'Kablo ekranını konnektörün metal arka kabuğuna 360° saran kelepçeyle bağla. Damlama teli (pigtail) yüksek frekansta ekranı etkisiz bırakır; ekranı sinyal dönüşü olarak kullanma.' },
  { n: 15, g: 'Ekranlama', t: 'Kutunun bütünlüğünü koru', d: 'Kapak dikişlerini iletken conta ile kapat, havalandırma açıklıklarını küçük tut veya petek dalga kılavuzu kullan. Açıklığın en uzun boyutu yarım dalga boyuna yaklaşmasın.' },
  { n: 16, g: 'Filtreleme', t: 'Filtreyi kutu girişine koy', d: 'Filtreyi konektörün hemen yanına, metal gövdesini şasiye geniş yüzeyle bağlayarak yerleştir. Filtre girişi ile çıkışı arasındaki kabloları birbirinden ayır.' },
  { n: 17, g: 'Filtreleme', t: 'Gürültünün moduna göre filtre seç', d: 'Ortak mod için ortak mod şok bobini ve Y kapasiteleri, diferansiyel mod için X kapasiteleri ve seri endüktans kullan. Y kapasitesi değerini kaçak akım ve güvenlik sınırlarına göre belirle.' },
  { n: 18, g: 'Filtreleme', t: 'Ferriti hedef frekansa göre seç', d: 'Ferrit boncuğun hedef gürültü frekansındaki dirençli empedansına, anma akımına ve sıcaklığa bak. Doğru akım doyuma yaklaştırırsa empedans düşer; ferrit ekran değildir.' },
  { n: 19, g: 'Bağışıklık', t: 'ESD ve surge korumasını konektöre yakın kur', d: 'TVS diyodunu ve seri elemanı konektörün hemen arkasına koy; toprak dönüşünü kısa ve geniş yap. Kaba (GDT/varistör), orta ve hassas (TVS) koruma elemanlarını koordine et.' },
  { n: 20, g: 'Doğrulama', t: '6 dB marjla ön uyumluluk ölç ve kaydet', d: 'Her önemli prototipte iletim ve ışıma ön ölçümü yap; düzenek, kablaj ve ayarları kaydet. Limitin hemen altı yeterli değildir; üretim toleransı için emniyet payı bırak.' },
];

export const checklists = [
  {
    title: 'Topraklama ve Bonding Kontrol Listesi',
    sub: 'Şema, PCB ve kasa montajı gözden geçirilirken işaretleyin.',
    items: [
      'Her güç ve sinyal girişinin dönüş yolu şema üzerinde çizildi mi?',
      'Koruma toprağı (PE), sinyal referansı ve şasi toprağı ayrı ayrı tanımlandı mı?',
      'Duyarlı analog devreler tek noktadan mı referans alıyor; dönüşleri paylaşılmıyor mu?',
      'Yüksek frekanslı dönüşler şasiye en yakın noktadan, geniş ve kısa bağlantıyla mı akıyor?',
      'Bağlantı noktalarındaki boya, oksit ve korozyon temizlendi mi; cıvatalar torklandı mı?',
      'Kablo ekranları 360° kelepçeyle mi sonlandırıldı; damlama teli kullanılmadı mı?',
      'Toprak döngüsü oluşturabilecek iki noktalı bağlantılar gözden geçirildi mi?',
      'Şasi üzerindeki yarık ve açıklıkların altından sinyal kablosu geçirilmedi mi?',
    ],
  },
  {
    title: 'Ekranlama ve Filtreleme Kontrol Listesi',
    sub: 'Kutu, konnektör ve filtre seçimi tamamlanmadan önce işaretleyin.',
    items: [
      'Kutunun tüm dikişleri ve kapak teması iletken mi; conta veya sık dişli bağlantı gerekli mi?',
      'Havalandırma açıklıklarının en uzun boyutu en yüksek çalışma frekansının λ/2’sinden çok küçük mü?',
      'Kutuyu delip geçen her kablo için filtre veya feedthrough kapasite düşünüldü mü?',
      'Filtreler kutunun girişinde mi; gövdesi şasiye kısa ve geniş bir yüzeyle bağlı mı?',
      'Filtre giriş ve çıkış kabloları birbirinden ayrıldı, paralel koşmuyor mu?',
      'Ortak mod ve diferansiyel mod bastırması ayrı ayrı değerlendirildi mi?',
      'Y kapasitelerinin kaçak akım ve gerilim dayanımı güvenlik standardına uygun mu?',
      'Ferrit boncuk/klips hedef frekans ve akım için seçildi mi; doyum riski kontrol edildi mi?',
      'Ekranlı kabloda ekran her iki uçta mı yoksa hangi frekans aralığı için tek uçta mı bağlanacak, karar verildi mi?',
      'Tüm koruma elemanları konektöre yakın ve kısa toprak dönüşüyle mi yerleştirildi?',
    ],
  },
];
