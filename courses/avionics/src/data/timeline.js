// Tarihçe — kablaj, konnektör ve aviyonik güvenilirliğin dönüm noktaları (görselsiz tipografik zaman tüneli)
export const timeline = [
  {
    year: '1903', title: 'Wright Flyer ve tel gergi sistemleri', ch: 0, img: null,
    text: 'İlk motorlu uçuşta kanat çarpıklığını yöneten tel gergi ve kumanda bağlantıları, telin uçuş kontrolünün ayrılmaz parçası olduğunu gösterdi.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1930’lar', title: 'Cannon plug ve MIL-C-5015’in ataları', ch: 3, img: null,
    text: 'Dişli kavramalı, geniş gövdeli dairesel konnektörler askeri ve sivil uçaklarda standart hale geldi. Bugünün MIL-DTL-5015 ailesi bu mirasın üzerine kuruludur.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1940’lar', title: 'Radar çağı ve koaksiyel kablolar', ch: 8, img: null,
    text: 'İkinci Dünya Savaşı radar ve telsiz sistemleri, ekranlı koaksiyel kabloların ve empedans kontrollü RF bağlantılarının hızla gelişmesini sağladı.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1967', title: 'Apollo 1 yangını', ch: 9, img: null,
    text: 'Yer testinde çıkan yangın, saf oksijen ortamında elektriksel kıvılcım ve yanıcı malzemelerin ne kadar ölümcül olabileceğini gösterdi. Kapsül içi kablaj, malzeme ve güvenlik yaklaşımı kökten değişti.',
    credit: 'Kamuya açık soruşturma kayıtları',
  },
  {
    year: '1973', title: 'MIL-STD-1553 veri yolu', ch: 8, img: null,
    text: 'ABD Hava Kuvvetleri tarafından yayımlanan 1553, çift yedekli komut-yanıt veri yoluyla askeri aviyonik entegrasyonunu standartlaştırdı; 1553B bugün hâlâ yaygındır.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1978', title: 'ARINC 429 ve 38999 ailesinin yükselişi', ch: 3, img: null,
    text: 'ARINC 429 ticari aviyonikte basit, güvenilir bir dijital veri yolu haline geldi. Aynı dönemde geliştirilen MIL-C/DTL-38999 ailesi, yüksek titreşimli ortamların standardı oldu.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '1980’lar', title: 'Kapton dersi: ark izi uyarıları', ch: 2, img: null,
    text: 'Hafif poliimid yalıtım 1970’lerde geniş kullanım buldu; 1980’lerden itibaren nem ve mekanik hasarın yol açtığı ark izi (arc tracking) sorunları bildirilmeye başlandı. Malzeme seçimi yangın güvenliğiyle doğrudan bağlantılıdır.',
    credit: 'Kamuya açık araştırma ve kaza raporları',
  },
  {
    year: '1996', title: 'TWA Flight 800', ch: 9, img: null,
    text: 'Merkez kanat yakıt tankındaki buhar patlaması sonrası NTSB, kısa devre kaynaklı arkı olası ateşleme kaynağı olarak değerlendirdi. Yakıt tankı kablajı, ayrım ve yaşlanan kablaj muayenesi öne çıktı.',
    credit: 'NTSB soruşturması (kamuya açık)',
  },
  {
    year: '1998', title: 'Swissair Flight 111', ch: 9, img: null,
    text: 'MD-11’in Atlantik üzerindeki düşüşüne giden yangında eğlence sistemi kablosunda ark izi bulundu; yanıcı yalıtım, sertifikasyon ve değişiklik yönetimi tartışmaya açıldı.',
    credit: 'TSB Canada soruşturması (kamuya açık)',
  },
  {
    year: '2005', title: 'A380 ile AFDX / ARINC 664 Part 7', ch: 8, img: null,
    text: 'Airbus A380, belirlenimci tam çift yönlü anahtarlamalı Ethernet ağı AFDX’i ana aviyonik omurga olarak kullanan ilk uçak oldu. 100 Ω quadrax kablolar ve çift yedekli ağlar öne çıktı.',
    credit: 'Tarihsel dönüm noktası',
  },
  {
    year: '2007', title: 'FAA EWIS düzenlemesi', ch: 9, img: null,
    text: '14 CFR 25.1701 ve devamı maddeleriyle EWIS ayrı bir hava elverişliliği konusu oldu; tasarım, bakım, muayene ve değişiklik süreçleri kapsamlı biçimde yenilendi.',
    credit: 'Federal Register / FAA',
  },
  {
    year: '2010', title: 'RTCA DO-160G', ch: 7, img: null,
    text: 'DO-160G, havacılık ekipmanlarının sıcaklık, titreşim, yükseklik, nem, EMC, yıldırım ve alev nitelik testlerinin referans revizyonu oldu.',
    credit: 'RTCA',
  },
  {
    year: '2018', title: 'SAE AS22759D', ch: 2, img: null,
    text: 'Floropolimer yalıtımlı havacılık kabloları standardının D revizyonu; florür outgassing testi ve UV lazer işaretleme gibi yeni gereksinimlerle yayımlandı.',
    credit: 'SAE International',
  },
  {
    year: '2023', title: 'SAE AS50881H ve AIR6808A', ch: 6, img: null,
    text: 'Hava aracı kablajı standardının H revizyonu ve “Lessons Learned” rehberi, EWIS seçimi/kurulumu ile sahadan öğrenilen dersleri güncelledi.',
    credit: 'SAE International',
  },
  {
    year: '2025', title: 'IPC/WHMA-A-620F', ch: 4, img: null,
    text: 'Kablo ve harness montajı kabul kriterlerinin F revizyonu (Ekim 2025) yayımlandı; süreç kontrolü, krimp/lehim, koruma ve test bölümleri güncellendi.',
    credit: 'IPC / WHMA',
  },
  {
    year: '2026', title: 'Telden Göreve', ch: 12, img: null,
    text: 'Bu eğitim, kamuya açık standartlar ve mühendislik literatürünü Türkçe, animasyonlu ve uygulamalı tek bir öğrenme yolculuğunda birleştirir.',
    credit: 'Bu proje',
  },
];
