export default {
  id: 11,
  number: '11',
  label: 'GÜÇ KAYNAĞI',
  title: 'Güç Kaynağı ve Regülasyon',
  subtitle: 'Trafo, doğrultucu, kapasitör, lineer regülatör, LDO ve buck dönüştürücü: şebekeden temiz DC’ye.',
  accent: '#ff9b5e',
  accent2: '#ffdc8a',
  lab: null,
  scenes: [
    {
      id: 'ch11-s1',
      title: 'Trafo ve Doğrultucu: Şebekeden DC’ye',
      narration: `Bir güç kaynağı önce şebeke gerilimini güvenli ve uygun bir seviyeye indirir. İki yüz otuz voltu on iki volta düşüren bir trafoda sarım oranı yaklaşık on dokuz virgül iki birdir; ideal güç korunumu gereği sekonderden iki amper çekilirse primerden yalnızca yüz dört miliamper çekilir. On iki volt efektif, on altı virgül doksan yedi volt tepe yapar. Köprü doğrultucuda iki diyotluk düşüşü çıkarınca tepe çıkış on beş virgül elli yedi volt kalır. Çıkışa iki bin iki yüz mikrofaradlık bir kondansatör ve yüz ohm luk yük koyarsak dalgalanma yüz hertzde küçülür; ortalama çıkış on beş virgül iki volt, tepe arası dalgalanma ise yaklaşık sıfır virgül altmış dokuz volt olur.`,
    },
    {
      id: 'ch11-s2',
      title: 'Lineer Regülatör: 7805 ve Isı',
      narration: `Doğrultulmuş gerilim hâlâ dalgalıdır ve yükle değişir; regülatör bu farkı soğurur. Klasik 7805 lineer regülatörü girişinden en az iki volt fazla ister ve çıkışı beş voltta tutar. Dokuz volt girişten yarım amper çekiyorsak regülatörün üzerinde dört volt kalır; iki vat ısı üretir. Verim yalnızca beş bölü dokuz, yani yüzde elli beş virgül altıdır. Bu ısıyı atmak için termal direnç hesabı yaparız: ortam sıcaklığı yirmi beş derece ve birleşim-ortam termal direnci elli derece bölü vat ise iki vat yüz derece sıcaklık artışı demektir ve birleşim yüz yirmi beş dereceye çıkar. Soğutucu veya daha verimli bir topoloji gerekir; regülatörün girişine ve çıkışına kondansatör koymak da kararlılık için zorunludur.`,
    },
    {
      id: 'ch11-s3',
      title: 'LDO ve Verimlilik',
      narration: `Düşük düşüşlü regülatör yani LDO, giriş ile çıkış arasındaki farkı yüz milivoltler seviyesine indirir. Böylece aradaki gerilim farkı küçülür, ısı azalır ve verim yükselir. Beş volt çıkış için 7805 en az yedi voltla beslenmek zorundayken verim yüzde yetmiş bir civarındadır; bir amperde düşüşü sıfır virgül iki volt olan LDO beş virgül iki voltla beslenirse verim yüzde doksan altıya çıkar. LDO'nun bedeli, yüksek akımda geçiş elemanının direnci ve kararlılık için gereken uygun çıkış kondansatörüdür. Ayrıca pil gerilimi düştükçe LDO çalışmaya devam eder ama ısısı artar. Düşük gürültülü analog ve RF beslemelerde LDO hâlâ ilk tercihtir. LDO'nun verimlilik avantajı yalnız giriş-çıkış farkı küçükken geçerlidir. Aradaki fark büyüdükçe lineer regülatör de diğerleri gibi ısı üretir; beş volttan on iki volta çıkan farkta verim yüzde kırk bir virgül yediye düşer. Bu yüzden giriş gerilimi çıkışa ne kadar yakın seçilebiliyorsa verim o kadar yüksek olur; ancak düşük düşüş, dalgalanmaya karşı payı da azalttığı için giriş kondansatörü ve regülasyon marjı dikkatle hesaplanır. Ayrıca LDO'nun kendi çalışma akımı, hafif yüklerde verimi belirleyen başka bir etkendir; mikroamper seviyesindeki bu akım, pille çalışan cihazların bekleme süresini uzatır. Doğru topoloji seçimi, giriş gerilimi aralığı, yük akımı ve ısı bütçesinin birlikte değerlendirilmesiyle yapılır.`,
    },
    {
      id: 'ch11-s4',
      title: 'Buck, Boost ve Anahtarlamalı Güç',
      narration: `Verim yüzde doksanın üzerine çıkmak istiyorsak transistörü anahtar gibi kullanmalıyız. Buck yani düşürücü dönüştürücüde anahtar yüksek frekansta açılıp kapanır, bobin akımı darbeleri yumuşatır ve kondansatör çıkışı düzler. İdeal sürekli iletimde görev döngüsü çıkış bölü giriştir; on iki volttan beş volta bu oran sıfır virgül kırk iki olur. Yirmi iki mikrohenri bobin ve beş yüz kilohertz anahtarlama frekansıyla bobin akımı dalgalanması sıfır virgül iki yüz altmış beş amper, kırk yedi mikrofaradlık çıkış kondansatörüyle gerilim dalgalanması yalnızca bir virgül dört milivolt olur. Boost yükselticide çıkış, giriş bölü bir eksi görev döngüsüdür. Anahtarlamalı kaynaklar verimlidir ama anahtarlama gürültüsü ve düzen hassasiyeti ister.`,
    },
  ],
  quiz: [
    {
      q: '7805 lineer regülatörü 9 V girişten 5 V çıkışa 0,5 A akım veriyorsa üzerinde harcanan güç ve verim nedir?',
      options: [
        '2 W ve %55,6',
        '4 W ve %44,4',
        '2,5 W ve %100',
        '0,5 W ve %90',
      ],
      answer: 0,
      explain: 'Regülatör üzerindeki gerilim 9 − 5 = 4 V, akım 0,5 A → P = 4 · 0,5 = 2 W. Çıkış gücü 5 · 0,5 = 2,5 W, giriş gücü 9 · 0,5 = 4,5 W; verim = 2,5/4,5 = %55,6 (ideal kaynak varsayımıyla).',
    },
    {
      q: '12 V girişten 5 V çıkış üreten ideal bir buck dönüştürücünün görev döngüsü D ve L = 22 µH, fsw = 500 kHz için bobin akımı dalgalanması ΔIL nedir?',
      options: [
        'D = 0,42 ve ΔIL ≈ 0,27 A',
        'D = 0,58 ve ΔIL ≈ 0,27 A',
        'D = 0,42 ve ΔIL ≈ 2,65 A',
        'D = 0,42 ve ΔIL ≈ 0,027 A',
      ],
      answer: 0,
      explain: 'D = Vout/Vin = 5/12 ≈ 0,417. ΔIL = (Vin − Vout)·D / (L·fsw) = 7 · 0,4167 / (22×10⁻⁶ · 5×10⁵) = 2,917 / 11 ≈ 0,265 A. Çıkış dalgalanması ΔVout = ΔIL/(8·fsw·C) olur.',
    },
  ],
};
