export default {
  id: 1,
  number: '01',
  label: 'MİMARİ',
  title: 'Cortex-M Mimarisi',
  subtitle: 'ARMv7-M çekirdeği, register\'lar, bellek haritası, Thumb-2 ve exception modeli.',
  accent: '#ff8fab',
  accent2: '#ffc56e',
  lab: null,
  scenes: [
    {
      id: 'ch01-s1',
      title: 'ARMv7-M ve Cortex-M Çekirdeği',
      narration: `Cortex-M4, ARMv7-M mimarisini uygulayan otuz iki bitlik bir çekirdektir. Değiştirilmiş Harvard yapısı sayesinde komut ve veri yolları ayrıdır; bu yüzden bir sonraki komut getirilirken veri okunabilir. Boru hattı üç aşamalıdır: getir, çöz ve yürüt. Thumb-2 komut kümesi on altı ve otuz iki bitlik komutları kaynaştırarak hem kod yoğunluğu hem de performans sağlar. Çekirdeğin çevresinde iç içe kesme denetleyicisi NVIC, bellek koruma birimi MPU, hata ayıklama birimi ve SWD arayüzü bulunur. STM32F446RE gibi bir mikrodenetleyicide bu çekirdek, Flash ve zengin çevre birimleriyle aynı silikon üzerinde yaşar. Çekirdeğin bu sade düzeni, aynı komut kümesini farklı üreticilerin yongalarında tutarlı biçimde kullanmayı mümkün kılar. Şimdi bu çekirdeğin içindeki kayıtları tanıyalım.`,
    },
    {
      id: 'ch01-s2',
      title: "Register'lar: R0–R15 ve Özel Kayıtlar",
      narration: `Cortex-M çekirdeğinde on üç genel amaçlı otuz iki bitlik kayıt bulunur: R0'dan R12'ye. R0 ile R3 arası genellikle parametre ve geçici sonuçlar, R4 ile R11 arası kalıcı değişkenler için kullanılır. R13 yığın işaretçisidir; işlem moduna göre ana yığın MSP veya süreç yığını PSP olarak seçilir. R14 bağlantı kaydı, alt rutin çağrıldığında dönüş adresini saklar. R15 program sayacıdır ve Thumb kipinde daima tek sayıdır; en düşük bit bir olduğunda komutlar Thumb olarak yorumlanır. Program durum kaydı xPSR ise sıfır, negatif, elde ve taşma bayraklarını, kesme numarasını ve Thumb bitini taşır. Bu on altı kayıt, C kodunun makine diline nasıl çevrildiğini anlamanın anahtarıdır.`,
    },
    {
      id: 'ch01-s3',
      title: 'Bellek Haritası ve Bus Matrisi',
      narration: `Cortex-M adres uzayı dört gigabayttır ve baştan sona tanımlıdır. Sıfır adresinden başlayan bölge kod içindir; STM32'de Flash yüz seksen milyon adresinden, yani sekiz sıfır sekiz sıfır sıfır sıfır sıfır sıfır adresinden başlar. İki yüz milyon adresinden itibaren SRAM uzanır; STM32F446'da yüz yirmi sekiz kilobaytlık SRAM buradadır. Dört yüz milyon adresinden başlayan bölge çevre birimlerine ayrılmıştır; her yazmaç burada bir adres gibi okunur ve yazılır. Sistem bölgesi ise NVIC, SysTick, hata ayıklama ve MPU gibi çekirdek birimlerini barındırır. Ayrıca tüm bölgeler little-endian düzenindedir. Adres haritasını ezberlemek yerine, bir işaretçiyi o adrese yazdığınızda donanımın nasıl tepki verdiğini düşünmek gerekir.`,
    },
    {
      id: 'ch01-s4',
      title: 'Exception Model, NVIC ve Thumb-2',
      narration: `Cortex-M'de kesmeler ve hatalar tek bir istisna modeli altında birleşir. Bir istisna tetiklendiğinde çekirdek sekiz kaydı otomatik olarak yığına iter: R0, R1, R2, R3, R12, bağlantı kaydı, dönüş adresi ve xPSR. Bu donanım yığınlaması, işleyicinin sade bir C fonksiyonu olarak yazılmasını sağlar. Reset sıfırıncı istisna değil birinci istisnadır; onu NMI ve HardFault izler, harici kesmeler on altıncı vektörden başlar. NVIC her kesme için öncelik, etkinleştirme ve bekleyen bitlerini tutar; daha yüksek öncelikli kesme mevcut işleyiciyi kesebilir. Kuyruk bağlama ve geç varış gibi donanım iyileştirmeleri bağlam değiştirme gecikmesini kısaltır. Thumb-2 komutları ise bu istisna girişini ve C kodunu birkaç çevrimde işler.`,
    },
  ],
  quiz: [
    {
      q: 'Cortex-M mimarisinde R14 (LR) kaydı neyi saklar?',
      options: [
        'Yığın işaretçisini',
        'Alt rutin çağrısındaki dönüş adresini',
        'Yalnızca ADC örnek değerini',
        'Saat çarpanını',
      ],
      answer: 1,
      explain: 'R14 bağlantı kaydı, BL gibi çağrı komutlarında dönüş adresini tutar; kesme girişinde de EXC_RETURN özel değeri saklanır.',
    },
    {
      q: 'Bir istisna girişinde Cortex-M çekirdeği hangi kayıtları otomatik olarak yığına iter?',
      options: [
        'Yalnızca R0 ve R1',
        'Tüm 32 bitlik kayıtların tamamını',
        'R0, R1, R2, R3, R12, LR, PC ve xPSR',
        'Sadece program sayacını',
      ],
      answer: 2,
      explain: 'Donanım, kesme işleyicisinin C fonksiyonu olarak yazılabilmesi için 8 kaydı 8 kelimelik çerçeve hâlinde aktif yığına iter.',
    },
  ],
};
