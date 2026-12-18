export default {
  id: 12,
  number: '12',
  label: 'DONANIM & GERÇEK ZAMAN',
  title: 'Donanımda DSP ve Gerçek Zaman',
  subtitle: 'Sayıların bit genişliği, MAC birimleri, gecikme bütçesi ve sinyal zincirinden yazılım tanımlı radyoya.',
  accent: '#3fe0c5',
  accent2: '#7cc4ff',
  lab: null,
  scenes: [
    {
      id: 'ch12-s1',
      title: 'Kayan Nokta ve Sabit Nokta',
      narration: `DSP kodu yazarken sayıları nasıl sakladığımız sonucu doğrudan etkiler. Kayan noktalı gösterim geniş dinamik aralık ve büyük kolaylık sunar; otuz iki bitlik float yaklaşık yedi anlamlı ondalık basamak taşır. Sabit noktalı gösterim ise daha az güç ve daha ucuz donanım karşılığında aralığı kullanıcının seçmesini ister. Q1.15 formatında sayılar eksi bir ile bir eksi iki üzeri eksi on beş arasındadır; en küçük adım yaklaşık otuz mikrobirdir. Çarpma sonucu Q2.30 genişler, toplama ise taşmayı önlemek için koruma bitleri ister. Taşma durumunda sarmalama yerine doyuma alma ve uygun ölçekleme, sağlam sabit noktalı tasarımın anahtarıdır. Katsayı ve çarpım ölçeklemesini baştan doğru planlamak, sonradan ortaya çıkan sessiz taşmaların önüne geçer.`,
    },
    {
      id: 'ch12-s2',
      title: 'DSP Çekirdekleri ve Ölçekleme',
      narration: `DSP işlemcilerinin kalbi, tek çevrimde çarpıp akümülatöre ekleyen MAC birimidir. Filtre denklemleri ve FFT kelebekleri bu birimi arka arkaya çalıştırır; bu yüzden DSP mimarileri geniş akümülatör, koruma bitleri ve sıfır ek yükümlü döngüler sunar. Değiştirilmiş Harvard mimarisi, komut ve veriyi aynı çevrimde okuyarak MAC'i besler. Dairesel adresleme, kayan pencere erişimini ek maliyet olmadan sağlar. 1983'te tanıtılan TMS32010, 16 bit sabit noktalı DSP ailesinin öncüsüydü; bugün FPGA'lerdeki DSP dilimleri de aynı MAC fikrini 25 çarpı 18 bit çarpıcı ve 48 bit akümülatörle sürdürür. Çok çekirdekli ve vektörel DSP’ler birden fazla MAC birimini aynı anda çalıştırarak saniyede milyarlarca çarpma toplama işlemi gerçekleştirir.`,
    },
    {
      id: 'ch12-s3',
      title: 'Gerçek Zaman, Gecikme ve Bütçe',
      narration: `Gerçek zamanlı işleme, her örneğin veya bloğun bir sonraki veri gelmeden işlenmesi demektir. Örnek başına çalışmak en düşük gecikmeyi verir ama kesinti yükü getirir; blok işleme ise verimlidir ve blok boyu bölü örnekleme hızı kadar gecikme ekler. Örneğin kırk sekiz kilohertzde altmış dört örnekli blok bir nokta otuz üç milisaniye beklemek anlamına gelir. Buna ADC, hesaplama, DMA ve DAC gecikmeleri eklenir. Gerçek zamanlılık garantisi için en kötü durum çalışma süresi ölçülmeli ve çift tamponlama gibi tekniklerle veri kaybı önlenmelidir. Bütçe aşılırsa ses kesilir veya kontrol döngüsü kararsızlaşır. Bu yüzden gerçek zamanlı bir tasarımda yalnızca ortalama işlem yüküne değil, en kötü durumdaki örnekleme süresine de bakmak gerekir.`,
    },
    {
      id: 'ch12-s4',
      title: 'Sinyal Zincirinden SDR’ye',
      narration: `Artık baştan sona tüm zinciri kurabiliriz: sensör veya anten, analog koşullandırma ve anti-alias filtre, örnekleme ve çevirme, sayısal filtreleme, olası hız değiştirme, modülasyon ya da demodülasyon ve sonunda DAC veya bit kararı. Bu zincirin her halkasında bu derste öğrendiğimiz kavramlar devreye girer: alias, konvolüsyon, kutuplar, spektrum, süzgeçler ve uyarlanabilirlik. Yazılım tanımlı radyo, bu işlemlerin mümkün olduğunca çoğunu yazılıma taşıyarak radyoyu güncellenebilir bir platforma dönüştürür. İşitme cihazlarından tıbbi ultrasona, radardan 5G modemlere kadar aynı dil konuşulur. Sıradaki adım, bir laboratuvarı kendi probleminizle denemeye başlamaktır. Bu dersi bitirdiğinizde bir sinyali örnekleyip spektrumuna bakabilir, filtresini tasarlayabilir ve kararlılığını test edebilirsiniz.`,
    },
  ],
  quiz: [
    {
      q: 'Q1.15 sabit noktalı formatta en küçük temsil edilebilir adım (LSB) kaçtır?',
      options: ['2⁻⁸ ≈ 0,0039', '2⁻¹² ≈ 0,00024', '2⁻¹⁵ ≈ 0,0000305', '2⁻³² ≈ 1,2×10⁻¹⁰'],
      answer: 2,
      explain: 'Q1.15’te işaret için 1, kesir için 15 bit ayrılır; adım 2⁻¹⁵ ≈ 3,05×10⁻⁵, aralık [−1, 1 − 2⁻¹⁵]’tir.',
    },
    {
      q: '48 kHz örneklemede 64 örnekli bloklarla çalışan bir sistemde yalnızca blok toplama gecikmesi ne kadardır?',
      options: ['0,33 ms', '1,33 ms', '3,2 ms', '13,3 ms'],
      answer: 1,
      explain: 'Blok süresi = 64 / 48000 = 1,333 ms. Bu, hesaplama ve çevirici gecikmelerine eklenecek alt sınırdır.',
    },
  ],
};
