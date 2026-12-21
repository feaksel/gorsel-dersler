export default {
  id: 1,
  number: '01',
  label: 'KAYNAK VE YÜK',
  title: 'Sinyal Kaynakları ve Yük',
  subtitle: 'Dalga üreteci, 50 ohm dünyası, yükleme etkisi ve empedans uyumu.',
  accent: '#ffd166',
  accent2: '#5ad7e8',
  lab: null,
  scenes: [
    {
      id: 'ch01-s1',
      title: 'Dalga Üreteci: VG ve AWG',
      narration: `Hemen hemen her ölçüm bir sinyalle başlar. Fonksiyon üreteci; sinüs, kare, üçgen ve darbe gibi standart dalga şekillerini seçtiğiniz frekans, genlik ve ofsetle üretir. Arbitrer dalga üreteci ise istenen dalga şeklini bellekteki örneklerden bir dijital analog çevirici ve yeniden yapılandırma süzgeciyle oluşturur. Örneğin saniyede bir milyar örnekle çalışan bir üreteç, on megahertzlik bir sinüsü her çevrimde yüz örnekle temsil eder. Çıkışta 50 ohm kaynak empedansı bulunur; bu yüzden yüke giden genlik yükle birlikte değişir. Üreteci ayarlarken ekrandaki değerin hangi yüke göre tanımlandığını bilmek şarttır. Yeniden yapılandırma süzgeci, örnekleme adımlarını yumuşak bir dalgaya dönüştürür.`,
    },
    {
      id: 'ch01-s2',
      title: '50 Ohm Dünyası',
      narration: `Ölçüm laboratuvarlarının ortak dili elli ohmdur. Kaynağın seri direnci de yük de dir elli ohm olduğunda gerilim tam ikiye bölünür: açık devrede iki volt tepe-tepe olan bir kaynak, uyumlu yükte bir volt tepe-tepe verir. Yük değeri yetmiş beş ohm olursa yükte 1,2 volt görülür ve yansıma katsayısı 0,2 olur; bu da 1,5 duran dalga oranı ve yaklaşık 14 desibel geri dönüş kaybı demektir. Güç hesabında da elli ohm sihirli bir kolaylık sağlar: sıfır dBm, elli ohm üzerinde 0,2236 volt etkin gerilime karşılık gelir. Bir volt etkin gerilim ise 20 miliwatt, yani artı 13 dBm eder. Ölçüm kabloları ve cihaz girişleri de bu standardı paylaşır.`,
    },
    {
      id: 'ch01-s3',
      title: 'Yükleme Etkisi ve Tampon',
      narration: `Ölçmeye çalıştığınız devre, ölçü aletinin kendisinden etkilenebilir. Açık devre gerilimi beş volt olan, çıkış direnci on kilohm olan bir kaynağa doğrudan on kilohmluk bir yük bağlarsanız, gerilim yarıya düşer ve iki buçuk volt olur. Bu yüzde ellilik hata, ölçümün değil yüklemenin sonucudur. Çözüm, giriş direnci çok yüksek ve çıkış direnci çok düşük bir tampon katı kullanmaktır. Örneğin giriş direnci bir megaohm, çıkış direnci on ohm olan bir tampon, kaynaktan yalnızca yüzde bir çeker; on kilohmluk yükte ise hata binde bire iner. İyi bir ölçüm, devreye mümkün olduğunca az dokunmaktır. Aynı mantık, ölçüm problarının devreye yükleme etkisinde de karşımıza çıkar.`,
    },
    {
      id: 'ch01-s4',
      title: 'Yansıma ve Sonlandırma',
      narration: `Yüksek frekansta kablo artık yalnızca bir tel değil, sonlu hızla ilerleyen bir iletim hattıdır. Kaynaktan çıkan darbe yüke ulaştığında empedans uyuşmuyorsa enerjisinin bir kısmı geri yansır. Yansıma katsayısı, yük empedansı eksi elli ohm bölü yük empedansı artı elli ohm ile hesaplanır. Açık devrede artı bir, kısa devrede eksi bir, uyumlu yükte sıfırdır. Yetmiş beş ohm yükte 0,2 çıkar. Osiloskopta bu yansıma, ilk darbenin ardından gelen basamak ya da zil sesi olarak görünür. Ölçüm kablolarını elli ohm ile sonlandırmak ve kaynak çıkışını doğru ayarlamak, temiz bir ölçümün ilk şartıdır. Yansımanın gecikmesi, kablo uzunluğu ve yayılma hızıyla doğrudan ilişkilidir.`,
    },
  ],
  quiz: [
    {
      q: 'Açık devre çıkışı 2,0 V tepe-tepe olan, kaynak direnci 50 Ω bir üreteç 50 Ω yüke bağlanırsa yükte ölçülen gerilim yaklaşık kaçtır?',
      options: ['2,0 Vpp', '1,0 Vpp', '0,5 Vpp', '4,0 Vpp'],
      answer: 1,
      explain: 'Kaynak direnci ve yük eşit olduğunda gerilim gerilim bölücüyle yarıya iner: V_L = 2,0 × 50 / (50 + 50) = 1,0 Vpp. Bu yüzden üreteçlerin genlik ayarı sıklıkla 50 Ω yüke göre belirtilir.',
    },
    {
      q: '50 Ω referans empedansında 0 dBm güce karşılık gelen etkin gerilim hangisidir?',
      options: ['0,2236 V', '0,707 V', '1,000 V', '2,236 V'],
      answer: 0,
      explain: '0 dBm = 1 mW = 0,001 W. P = V_rms² / R olduğundan V_rms = √(P × R) = √(0,001 × 50) = 0,2236 V. Aynı şekilde 1 V_rms, 50 Ω üzerinde 20 mW yani +13 dBm yapar.',
    },
  ],
};
