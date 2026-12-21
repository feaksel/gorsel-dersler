// Ölçüm Kontrol Listesi — güç açmadan önce, probe seçimi, kalibrasyon, ölçüm ve raporlama
export const checklist = [
  {
    title: 'Güç açmadan önce',
    items: [
      { id: 'pre-1', text: 'Ölçülecek büyüklüğün beklenen aralığını ve birimini yazdım.' },
      { id: 'pre-2', text: 'Cihazın giriş empedansını (1 MΩ / 50 Ω), maksimum gerilimini ve CAT sınıfını kontrol ettim.' },
      { id: 'pre-3', text: 'Probe ve kablo bağlantılarında toprak referansının nerede olduğunu doğruladım; yüzen devrede izolasyon kullandım.' },
      { id: 'pre-4', text: 'Güç kaynağının akım sınırını ve çıkış gerilimini sıfırdan başlatarak ayarladım.' },
      { id: 'pre-5', text: 'Çalışma tezgâhında ESD önlemleri, yeterli havalandırma ve kısa devre koruması var.' },
    ],
  },
  {
    title: 'Probe ve bağlantı seçimi',
    items: [
      { id: 'probe-1', text: 'Sinyalin bant genişliğine göre osiloskop ve prob bant genişliğini seçtim (tr ≈ 0,35 / BW).' },
      { id: 'probe-2', text: 'Probu 10x konumunda kullandım ve osiloskoba zayıflama oranını tanıttım.' },
      { id: 'probe-3', text: 'Probe telafisini kare dalgayla kontrol ettim; köşelerde taşma veya yuvarlanma yok.' },
      { id: 'probe-4', text: 'Toprak bağlantısını mümkün olduğunca kısa tuttum (yaylı uç veya kısa toprak yayı).' },
      { id: 'probe-5', text: 'Yüksek frekansta 50 Ω hat sonlandırmasını ve prob yüklemesini hesaba kattım.' },
    ],
  },
  {
    title: 'Kalibrasyon ve belirsizlik',
    items: [
      { id: 'cal-1', text: 'Kullanılan cihazın kalibrasyon sertifikasının geçerlilik tarihini ve kapsamını kontrol ettim.' },
      { id: 'cal-2', text: 'Cihazın ölçüm belirsizliğini bütçeye ekledim ve genişletilmiş belirsizliği (k=2) raporlayacağım.' },
      { id: 'cal-3', text: 'Referans düzlemi, kablo kaybı, sıcaklık ve çözünürlük gibi sistematik katkıları listeledim.' },
      { id: 'cal-4', text: 'Kabul sınırlarını ve karar kuralını (basit kabul / koruma bantlı) önceden belirledim.' },
      { id: 'cal-5', text: 'Gerekirse sıfırlama ve offset düzeltmesini belgeledim; düzeltmeyi rapora yazdım.' },
    ],
  },
  {
    title: 'Ölçüm sırasında',
    items: [
      { id: 'meas-1', text: 'Örnekleme hızı en yüksek sinyal frekansının en az 2, pratikte 5–10 katı.' },
      { id: 'meas-2', text: 'Trigger kaynağı, seviyesi ve kenarı kararlı bir görüntü verecek şekilde ayarlandı.' },
      { id: 'meas-3', text: 'Spektrum analizöründe RBW, VBW, span ve referans seviye ölçüme uygun; doygunluk yok.' },
      { id: 'meas-4', text: 'VNA’da kalibrasyon referans düzlemi DUT’a taşındı; port uzatma ve de-embed uygulandı.' },
      { id: 'meas-5', text: 'Ölçüm tekrarlandı; en az üç okumanın ortalaması ve saçılımı kaydedildi.' },
    ],
  },
  {
    title: 'Rapor ve kayıt',
    items: [
      { id: 'rep-1', text: 'Sonuç; sayı, birim, belirsizlik ve ölçüm koşullarıyla birlikte kaydedildi.' },
      { id: 'rep-2', text: 'Kullanılan cihazların modeli, seri numarası ve kalibrasyon tarihleri rapora eklendi.' },
      { id: 'rep-3', text: 'Test dizisi sonuçları zaman damgalı dosyaya yazıldı ve yedeklendi.' },
      { id: 'rep-4', text: 'Karar kuralı, sınırlar ve varsa ret nedeni açıkça belirtildi.' },
    ],
  },
];
