export default {
  id: 6,
  number: '06',
  label: 'ANALOG',
  title: 'ADC/DAC ve Analog Arayüz',
  subtitle: "SAR ADC'den DAC'a, örnekleme zamanından filtreye analog dünyanın kapısı.",
  accent: '#f472b6',
  accent2: '#fbbf24',
  lab: null,
  scenes: [
    {
      id: 'ch06-s1',
      title: 'ADC: Analogu Sayıya Çevirmek',
      narration: `Gerçek dünya gerilimleri süreklidir; sayısal dünya ise sonlu sayıda basamak tanır. STM32F446'nın ardışık yaklaşımlı ADC'si on iki bitliktir ve üç virgül üç volt referansla çalıştığında dört bin doksan altı basamak sunar. Bir basamağın karşılığı yaklaşık sekiz yüz beş virgül yedi mikrovolttur. Dönüşüm sırasında giriş önce bir kondansatöre örneklenir, ardından ikili arama mantığıyla en yüksek bitten başlanarak her bit denenir. Kod, giriş geriliminin referansa oranının dört bin doksan beşle çarpımına yaklaşık eşittir; örneğin bir virgül altmış beş volt yaklaşık iki bin kırk sekiz kodu verir. Dönüşüm süresi örnekleme çevrimleriyle on iki çevrimin toplamının ADC saatine bölümüdür. ADC_CR2, SQR1, SMPR1 ve DR kayıtları bu süreci yönetir.`,
    },
    {
      id: 'ch06-s2',
      title: 'Örnekleme, Tarama ve DMA ile ADC',
      narration: `Birden çok sensörü tek ADC ile okumak için tarama kipi kullanılır. SQR1, SQR2 ve SQR3 kayıtları sırayla hangi kanalın dönüştürüleceğini belirler; her kanalın örnekleme süresi SMPR kayıtlarıyla ayrı ayrı seçilir. Kaynak empedansı yüksekse örnekleme kondansatörünün dolması daha uzun sürer; bu yüzden örnekleme süresini kısa tutmak ölçüm hatasına yol açar. Dönüşümler tamamlandıkça veri kaydı DR yeni değerle güncellenir; ancak sürekli okuma CPU'yu meşgul eder. Burada DMA devreye girer: her dönüşüm sonunda veri, CPU'ya hiç uğramadan SRAM'deki dairesel bir tampona yazılır. Örnekleme anlarını zamanlayıcının TRGO tetiklemesiyle üretmek, sabit frekanslı ve düşük titremli bir örnekleme sağlar. Örneğin on kilohertz örnekleme, yüz milisaniyede bin nokta demektir.`,
    },
    {
      id: 'ch06-s3',
      title: 'DAC ve Analog Çıkış',
      narration: `Sayısal değerleri tekrar analoğa çevirmek için iki kanallı on iki bitlik DAC kullanılır. Çıkış gerilimi, yazılan kodun dört bin doksan beşe bölümünün referans gerilimiyle çarpımıdır. DAC_DHR12R1 kaydına yazılan değer tampon üzerinden DOR çıkış kaydına aktarılır ve tamponlu kip düşük empedanslı bir çıkış sunar. Tek başına DAC çıkışı basamaklı bir merdiven dalgadır; yumuşak bir sinüs elde etmek için zamanlayıcı tetiklemesiyle DMA, önceden hesaplanmış bir sinüs tablosunu DAC'ya akıtır ve ardından alçak geçiren bir RC süzgeç yüksek harmonikleri temizler. Dört yüz kırk hertzlik bir la notası için saniyede kırk dört bin yüz örnek yeterlidir. Böylece bir mikrodenetleyici basit bir sinyal üreteci gibi davranır.`,
    },
    {
      id: 'ch06-s4',
      title: 'Sinyal Zinciri: Filtre, Offset ve Gerçek Sensör',
      narration: `ADC'ye bağlanan gerçek bir sensör nadiren doğrudan ideal bir gerilim verir. Önce seviye uyarlama ve tamponlama, ardından aliasing'i önleyen bir RC alçak geçiren süzgeç gelir. Kesim frekansı iki pi çarpı direnç çarpı kondansatör ile bulunur; örneğin bir kiloohm ve yüz nanofarad yaklaşık bin beş yüz doksan hertz kesim frekansı verir. Yazılım tarafında hareketli ortalama veya tek kutuplu IIR süzgeci yüksek frekanslı gürültüyü bastırır. Aşırı örnekleme ve ardından seyreltme, çözünürlüğü birkaç bit daha artırabilir. Sıfır noktası kayması ve kazanç hatası kalibrasyonla düzeltilir. Sıcaklık, nem ve besleme değişimleri de ölçüme yavaşça sızar; bu yüzden iyi bir sürücü katmanı ham kodu fiziksel birime çevirirken filtreyi ve kalibrasyonu birlikte uygular.`,
    },
  ],
  quiz: [
    {
      q: '12 bitlik ADC, 3,3 V referansla çalışırken 1,65 V giriş için yaklaşık hangi kodu üretir?',
      options: ['1024', '2048', '3072', '4095'],
      answer: 1,
      explain: 'Kod ≈ Vin/Vref × 4095 = (1,65/3,3) × 4095 ≈ 2047,5; tam orta ölçek 2048 olarak okunur.',
    },
    {
      q: 'R = 1 kΩ ve C = 100 nF ile kurulan birinci derece RC alçak geçiren süzgecin kesim frekansı yaklaşık kaçtır?',
      options: ['159 Hz', '1,59 kHz', '15,9 kHz', '159 kHz'],
      answer: 1,
      explain: 'f_c = 1/(2πRC) = 1/(2π × 1000 × 100×10⁻⁹) ≈ 1591,5 Hz ≈ 1,59 kHz.',
    },
  ],
};
