// Ansiklopedi > Standartlar Haritası sekmesi için özet kartlar (eğitim amaçlı)
export const standards = [
  {
    code: 'ARP4754A / ARP4754B', org: 'SAE International', year: '2010 / 2023', ch: 2, cat: 'Sistem mühendisliği',
    role: 'Sivil uçak ve sistem geliştirme rehberi; gereksinim validation/verification, mimari tahsis, FDAL/IDAL ve geliştirme güvencesi.',
    status: 'ARP4754B Aralık 2023’te yayımlandı; FAA AC 20-174 hâlâ ARP4754A’yı tanır. Kullanılacak sürüm program bazında otoriteyle netleştirilir.',
    note: 'Sistem seviyesindeki gereksinimleri DO-178C ve DO-254’e bağlar.',
  },
  {
    code: 'ARP4761 / ARP4761A', org: 'SAE International / EUROCAE ED-135', year: '1996 / 2023', ch: 3, cat: 'Güvenlik değerlendirmesi',
    role: 'FHA, PASA, ASA, FTA, FMEA/FMES ve CCA (ZSA, PRA, CMA) yöntemleriyle güvenlik değerlendirmesi rehberi.',
    status: 'ARP4761A Aralık 2023’te yayımlandı; ayrıntılı güvenlik değerlendirme faaliyetleri bu belgede toplandı.',
    note: 'Arıza etkisi sınıflarını DAL ve hedef olasılıklara bağlar.',
  },
  {
    code: 'DO-178C / ED-12C', org: 'RTCA / EUROCAE', year: '2011', ch: 4, cat: 'Yazılım güvencesi',
    role: 'Hava aracı yazılımı için hedef tabanlı geliştirme güvencesi; Seviye A–E, 71/69/62/26/0 hedef, yapısal kapsama, bağımsız doğrulama.',
    status: 'Güncel sürüm. FAA AC 20-115D (2017) ve EASA AMC 20-115D ile tanınır.',
    note: 'Ekleri: DO-330, DO-331, DO-332, DO-333. Destekleyici: DO-248C.',
  },
  {
    code: 'DO-330 / ED-215', org: 'RTCA / EUROCAE', year: '2011', ch: 5, cat: 'Araç nitelendirme',
    role: 'Yazılım araçlarının nitelendirilmesi; Kriter 1/2/3 ve TQL-1…TQL-5 seviyeleri, araç geliştirici/kullanıcı sorumlulukları.',
    status: 'Güncel. DO-178C, DO-278A, DO-254 ve diğer alanlarda araç nitelendirme için kullanılır.',
    note: 'Nitelendirme bir ürün etiketi değil, belirli kullanım ve proje ortamı için kanıttır.',
  },
  {
    code: 'DO-331 / ED-218', org: 'RTCA / EUROCAE', year: '2011', ch: 5, cat: 'Model tabanlı geliştirme',
    role: 'DO-178C ve DO-278A için model tabanlı geliştirme ve doğrulama eki; model-kod izlenebilirliği, model doğrulama, simülasyon kanıtı.',
    status: 'Güncel ek. Kod üretici araçlar DO-330 kapsamında değerlendirilir.',
    note: 'Model, dokümantasyon değil yaşam döngüsü verisidir.',
  },
  {
    code: 'DO-332 / ED-217', org: 'RTCA / EUROCAE', year: '2011', ch: 5, cat: 'Nesne yönelimli teknoloji',
    role: 'Kalıtım, çok biçimlilik, sanal çağrılar ve dinamik bellek gibi nesne yönelimli özelliklerin DO-178C hedefleriyle ele alınışı.',
    status: 'Güncel ek.', note: 'Nesne yönelimli programlama yasak değildir; ek analiz ve kanıt ister.',
  },
  {
    code: 'DO-333 / ED-216', org: 'RTCA / EUROCAE', year: '2011', ch: 5, cat: 'Biçimsel yöntemler',
    role: 'Model denetleme, teorem ispatlama, soyut yorumlama gibi biçimsel yöntemlerle DO-178C hedeflerinin karşılanması/değiştirilmesi.',
    status: 'Güncel ek. Kullanılan biçimsel araçlar DO-330 kapsamında değerlendirilebilir.',
    note: 'Testlerin yerini bütünüyle almaz; kanıt zincirini güçlendirir.',
  },
  {
    code: 'DO-254 / ED-80', org: 'RTCA / EUROCAE', year: '2000', ch: 6, cat: 'Donanım güvencesi',
    role: 'Hava aracı elektronik donanımı (FPGA, ASIC, CBA, LRU) için tasarım güvencesi; basit/karmaşık sınıflandırma, PHAC/HVP/HAS, doğrulama.',
    status: 'Yayımlanmış güncel sürüm. FAA AC 20-152A (2022) ve EASA AMC 20-152A (2020) ile tanınır. DO-254A / ED-80A geliştiriliyor.',
    note: 'Araç nitelendirmesi, çıktının bağımsız değerlendirilip değerlendirilmediğine bağlıdır.',
  },
  {
    code: 'DO-160G / ED-14G', org: 'RTCA / EUROCAE', year: '2010', ch: 7, cat: 'Çevresel testler',
    role: 'Hava aracı ekipmanı için sıcaklık, irtifa, titreşim, güç, EMC, yıldırım, buzlanma ve yangın testleri; Bölüm 4–26 ve kategoriler.',
    status: 'Yayımlanmış güncel sürüm (Change 1: 2014/2015; rehber DO-357). DO-160H hazırlıkları sürüyor. FAA AC 21-16G ile tanınır.',
    note: 'Kategorileri standart değil, uçak tipi ve kurulum bölgesi belirler.',
  },
  {
    code: '14 CFR 25.1701 vd. (EWIS)', org: 'FAA / 14 CFR Part 25 Subpart H', year: '2007', ch: 8, cat: 'Kablaj (EWIS)',
    role: '25.1701 tanımı; 25.1703–25.1733 arası işlev, ayrım, emniyet, tanımlama, yangın koruması, bağlama, devre koruma, erişim ve ICA kuralları.',
    status: 'EAPAS düzenlemesiyle 2007’de yürürlüğe girdi; CS-25’te karşılığı bulunur.',
    note: 'Kablaj tek tek tellerden değil, bütünleşik bir sistemden oluşur.',
  },
  {
    code: '14 CFR Part 21 Subpart O / EASA Part-21 Subpart O', org: 'FAA / EASA', year: 'Yürürlükte', ch: 9, cat: 'Cihaz onayı',
    role: 'TSO yetkilendirmesi (tasarım + üretim onayı), LODA (tasarım onayı), ETSO yetkilendirmesi ve CS-ETSO şartnameleri.',
    status: 'Yürürlükte. Örnekler: TSO-C112/ETSO-C112 (Mode S transponder), TSO-C153a/ETSO-C153a (IMA platform ve modülleri).',
    note: 'TSO/ETSO cihaz performansını onaylar; kurulum ayrıca STC/tip değişikliği gerektirir.',
  },
  {
    code: 'DO-326A / ED-202A ve DO-356A / ED-203A', org: 'RTCA / EUROCAE', year: '2014 / 2018', ch: 11, cat: 'Havacılık siber güvenliği',
    role: 'Uçuşa elverişlilik güvenlik süreci (DO-326A) ve güvenlik riski değerlendirme/azaltma yöntemleri (DO-356A).',
    status: 'Güncel. DO-178C/DO-254’ün yerine geçmez, onları tamamlar.',
    note: 'Yazılım tedarik zinciri ve SBOM yönetimiyle birlikte düşünülür.',
  },
  {
    code: 'DO-278A / ED-109A', org: 'RTCA / EUROCAE', year: '2011', ch: 11, cat: 'CNS/ATM yazılımı',
    role: 'Haberleşme, seyrüsefer, gözetleme ve hava trafik yönetimi (CNS/ATM) sistemleri için yazılım güvence rehberi.',
    status: 'Güncel. DO-330/331/332/333 ekleri DO-278A ile de kullanılabilir.',
    note: 'Uçak dışı yer sistemleri için DO-178C’nin kardeşi.',
  },
  {
    code: 'EASA/FAA Yapay Zekâ Rehberleri', org: 'EASA / FAA', year: 'Gelişiyor', ch: 11, cat: 'Gelecek',
    role: 'Öğrenilmiş modeller, veri kalitesi, çalışma zamanı izleme ve otonomi için güvence çerçeveleri üzerine konsept belgeleri ve yol haritaları.',
    status: 'Olgunlaşma aşamasında; kritik seviyeli uçuş fonksiyonları için genel kabul görmüş yeni bir sertifikasyon standardı henüz yok.',
    note: 'Bu ders eğitim amaçlıdır; güncel resmî rehberlik yerine geçmez.',
  },
];
