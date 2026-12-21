export default {
  id: 10,
  number: '10',
  label: 'KALİBRASYON',
  title: 'Kalibrasyon, İzlenebilirlik, Belirsizlik',
  subtitle: 'ISO/IEC 17025, GUM belirsizlik bütçesi, hata bütçesi ve karar kuralı.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: 'uncertainty',
  labLabel: 'Belirsizlik Bütçesi Kurucu',
  scenes: [
    {
      id: 'ch10-s1',
      title: 'İzlenebilirlik Zinciri',
      narration: `Bir kalibrasyon sertifikasındaki sonuç, tek başına bir sayı değil, kesintisiz bir karşılaştırma zincirinin halkasıdır. En altta çalışma standardı, onun üstünde akredite bir kalibrasyon laboratuvarının referansları, en üstte ise ulusal metroloji enstitüleri ve temel birimlerin tanımı bulunur. Bu zincire izlenebilirlik denir. ISO/IEC 17025:2017 standardı, kalibrasyon ve test laboratuvarlarının yeterliliğini, tarafsızlığını ve sonuçların belirsizlikle raporlanmasını düzenler. Kalibrasyon bir karşılaştırmadır; cihazın ayarlanması ise ayrı bir işlemdir ve her zaman yapılması gerekmez. Sertifikada ölçüm sonucu, düzeltme, genişletilmiş belirsizlik ve kapsam parametresi birlikte bulunur. İzlenebilirlik belgelenmezse ölçümünüzün gerçekliği kanıtlanamaz. Akreditasyon, laboratuvarın teknik yeterliliğini bağımsız bir kuruluşla belgelendirir.`,
    },
    {
      id: 'ch10-s2',
      title: 'Belirsizlik Bütçesi: GUM',
      narration: `Ölçüm belirsizliği, ölçülen büyüklüğe makul olarak atfedilebilecek değerlerin dağılımını tanımlar. GUM yaklaşımında belirsizlik kaynakları iki türe ayrılır: tekrarlı ölçümlerin istatistiğinden çıkan A tipi ve sertifika, çözünürlük, doğrusallık gibi bilgilerden çıkan B tipi katkılar. Dikdörtgen dağılım varsayan bir yarım genişlik a, standart belirsizliğe kök üçe bölünerek; üçgen dağılım ise kök altıya bölünerek aktarılır. Her katkı, duyarlılık katsayısıyla ölçülen büyüklüğe taşınır ve karesel toplamla birleşik standart belirsizlik elde edilir. Genişletilmiş belirsizlik, kapsama katsayısı k ile çarpılarak bulunur; k eşittir iki, yaklaşık yüzde 95 güven düzeyi anlamına gelir. Bütçe, hangi hatanın baskın olduğunu görmenizi ve ölçümü iyileştirmenizi sağlar. Bütçedeki en büyük katkıyı bulmak, ölçümü iyileştirmenin en kısa yoludur.`,
    },
    {
      id: 'ch10-s3',
      title: 'Hata Bütçesi: Çözümlü Örnek',
      narration: `Altı buçuk haneli bir dijital multimetreyle on voltluk bir gerilimi ölçtüğümüzü düşünelim. Bir yıllık doğruluk belirtimi, okumanın yüzde 0,0035’i artı aralığın yüzde 0,0005’idir. On voltta bu, 0,35 milivolt artı 0,05 milivolt, yani toplam 0,40 milivolt yarım genişlik demektir. Dikdörtgen dağılım varsayarsak standart belirsizlik 0,40 bölü kök üç, yani 0,231 milivolt olur. Kalibrasyon sertifikasındaki genişletilmiş belirsizlik 0,05 milivolt ve k eşittir iki ise standart katkı 0,025 milivolt olur. Karesel toplamla birleşik belirsizlik 0,232 milivolt, genişletilmiş belirsizlik ise 0,46 milivolt çıkar. Sonuç on volt artı eksi 0,46 milivolt olarak raporlanır. Sıcaklık katsayısı ve yaşlanma da eklenirse belirsizlik daha da büyür.`,
    },
    {
      id: 'ch10-s4',
      title: 'Kalibrasyon Aralığı ve Karar Kuralı',
      narration: `Bir ölçümün uygun olup olmadığına karar verirken yalnızca hataya bakmak yetmez; belirsizliği de hesaba katmak gerekir. Tolerans artı eksi 1 milivolt olan bir testte ölçülen hata 0,6 milivolt ve genişletilmiş belirsizlik 0,46 milivolt ise basit kabul kuralıyla hata toleransın içinde görünür. Ancak koruma bantlı kabul kuralında hata artı belirsizlik, yani 1,06 milivolt toleransı aştığı için uygunluk iddia edilemez. ILAC G8 bu iki yaklaşımı ve karar kuralının raporda açıkça belirtilmesi gerektiğini anlatır. Kalibrasyon aralığı da rastgele seçilmez: ay başına 0,1 milivolt kayma gösteren bir cihaz 1 milivoltluk toleransı yaklaşık on ayda doldurur. Geçmiş veriler, drift ve kullanım yoğunluğu aralığı belirler. Uygunluk beyanı, ölçüm sonucu ve belirsizlik birlikte değerlendirilerek yapılır.`,
    },
  ],
  quiz: [
    {
      q: 'Yarım genişliği 0,40 mV olan dikdörtgen dağılımlı bir katkının standart belirsizliği ve k=2 için genişletilmiş katkısı yaklaşık nedir?',
      options: ['0,231 mV ve 0,462 mV', '0,400 mV ve 0,800 mV', '0,163 mV ve 0,326 mV', '0,283 mV ve 0,566 mV'],
      answer: 0,
      explain: 'Dikdörtgen dağılımda u = a/√3 = 0,40/1,732 ≈ 0,231 mV. Genişletilmiş belirsizlik U = k·u = 2 × 0,231 ≈ 0,462 mV. Bu katkı tek başına bütçenin tamamı değildir; diğer katkılarla karesel toplanır.',
    },
    {
      q: 'Tolerans ±1,0 mV, ölçülen hata +0,6 mV ve U = 0,46 mV (k=2) iken ILAC G8 koruma bantlı (guard band) ikili kabul kuralına göre hangisi söylenir?',
      options: [
        'Hata toleransın içinde olduğundan kesin uygundur.',
        '|hata| + U = 1,06 mV > 1,0 mV olduğundan uygunluk iddia edilemez (belirsiz sonuç).',
        'Belirsizlik ihmal edilebilir; karar yalnızca hataya bakılarak verilir.',
        'Cihaz kesinlikle uygunsuzdur ve hurdaya ayrılmalıdır.',
      ],
      answer: 1,
      explain: 'Koruma bantlı kabulde kabul bölgesi T − U = 1,0 − 0,46 = 0,54 mV’tur. Ölçülen 0,6 mV bunu aştığı için uygunluk iddia edilemez; sonuç belirsiz bölgededir. Basit kabul kuralında (belirsizlik dikkate alınmadan) ise 0,6 < 1,0 olduğundan uygun görünürdü; bu yüzden karar kuralı raporda açıkça yazılmalıdır.',
    },
  ],
};
