export default {
  id: 9,
  number: '09',
  label: 'HAVACILIK & SAVUNMA',
  title: 'Havacılık ve Savunma: DO-160G, MIL-STD-461G',
  subtitle: 'Havacılıkta çevresel ve EMC test haritası: DO-160G bölümleri, emisyon ve bağışıklık kategorileri, yıldırım ve ESD; MIL-STD-461G testleri ve platform matrisi. Eğitim amaçlı özet.',
  accent: '#ff6b6b',
  accent2: '#ffb347',
  lab: 'standards',
  labLabel: 'DO-160G / MIL-STD-461G Profil Seçici',
  scenes: [
    {
      id: 'ch09-s1',
      title: 'Havacılıkta EMC: DO-160G Haritası',
      narration: `Havacılık ekipmanı, yerde ve havada karşılaşacağı tüm çevresel etkenlere birlikte dayanmak zorundadır. RTCA'nın yayımladığı DO-160 standardı bu aileyi tek bir belgede toplar; elimizdeki sürüm G, 2010 yılına aittir. Belgenin otuz civarındaki bölümü arasında sıcaklık, titreşim, nem, tuz sisi gibi klasik çevresel başlıkların yanında elektromanyetik başlıklar da vardır. On beşinci bölüm manyetik etkiyi, on altıncı bölüm güç girişini, on yedinci bölüm gerilim darbelerini, on sekizinci ve on dokuzuncu bölümler ise ses frekansı ve endüklenen sinyal bağışıklığını ele alır. Yirminci bölüm radyo frekansı bağışıklığı, yirmi birinci bölüm radyo frekansı emisyonu, yirmi ikinci bölüm yıldırım endüklenen geçici reaksiyonlar ve yirmi beşinci bölüm elektrostatik deşarjdır.`,
    },
    {
      id: 'ch09-s2',
      title: 'DO-160G Bölüm 21: Emisyon Kategorileri',
      narration: `Yirmi birinci bölüm, ekipmanın yaydığı iletim ve ışıma emisyonlarını sınırlar. İletilen emisyonlar yüz elli kilohertzden başlar; ışınan emisyonlar yüz megahertzden altı gigahertze kadar ölçülür ve uçaklardaki haberleşme, seyrüsefer ve GPS alıcılarını korumak için o frekanslarda çentikler bırakılır. Kategori, ekipmanın uçak içindeki konumuna ve alıcı antenlere uzaklığına göre seçilir: L kategorisi antenlerden uzak elektronik bölmeler için, M kokpit ve kabin gibi antenlerin doğrudan görüşünde olmayan yerler için, H ise dışarıda veya alıcı antenin doğrudan görüşünde olan ekipman içindir. B, P ve Q gibi ek kategoriler de özel yerleşimlere ve antenlere yakınlığa göre uygulanır. Kategori seçimi yalnızca konuma değil, kabloların antenlere yakınlığına ve uçağın tipine de bağlıdır; yanlış kategori seçmek ya gereksiz maliyet ya da sahada girişim demektir.`,
    },
    {
      id: 'ch09-s3',
      title: 'DO-160G Bölüm 20 ve 22: Bağışıklık ve Yıldırım',
      narration: `Yirminci bölüm, ekipmanın dış radyo frekansı alanlarına ve kablolarına iletim yoluyla binen RF akımlarına ne kadar dayandığını ölçer. Kategoriler B, D, F, G, L, R, S, T, W ve Y gibi harflerle tanımlanır ve alan seviyeleri frekansa göre değişir; örneğin B kategorisi yüz ile yedi yüz megahertz arasında yirmi volt bölü metre civarındadır. Yirmi ikinci bölüm yıldırımın endüklediği geçici reaksiyonları ele alır: pin enjeksiyonu ve kablo demeti testleri, A'dan M'ye dalga biçimi setleri ve bir ile beş arasında seviyelerle tanımlanır. Tek darbe, çoklu darbe ve çoklu patlama testleri sistemi hem hasara hem de işlevsel bozulmaya karşı sınar. Yirmi beşinci bölüm ise on beş kilovoltluk hava deşarjıyla ESD dayanımını ölçer.`,
    },
    {
      id: 'ch09-s4',
      title: 'MIL-STD-461G: On Dokuz Test',
      narration: `ABD Savunma Bakanlığı'nın MIL-STD-461 standardı, askeri platformlardaki alt sistemlerin EMI kontrolünü düzenler. G sürümü 2015 yılında yayımlanmıştır ve on dokuz test içerir: üç iletim emisyonu, on iletim bağışıklığı, üç ışıma emisyonu ve üç ışıma bağışıklığı testi. Bunların arasında güç hatlarında alçak frekans iletim emisyonu CE101, on kilohertz ile on megahertz arası CE102, gövde akımı bağışıklığı CS109, kablo demetine toplu enjeksiyon CS114, darbe uyarmalı CS115, sönümlü sinüzoidal geçici CS116, yıldırım için CS117 ve personel kaynaklı ESD için CS118 sayılabilir. Işıma tarafında RE102 elektrik alan emisyonu, RS103 elektrik alan bağışıklığı ve RS105 geçici elektromanyetik alan testi öne çıkar. G sürümü CS106'yı kaldırmış, CS117 ve CS118'i eklemiştir.`,
    },
    {
      id: 'ch09-s5',
      title: 'Test Kurulumu: LISN, Anten, Alan',
      narration: `Bu standartlardaki testler, tanımlı düzenekler olmadan anlamsızdır. İletim emisyonu ölçümünde elli mikrohenrilik bir LISN güç hatlarını alıcıya bağlar ve gövde bağlantısı kısa tutulur. Işıma ölçümünde çubuk, bikonik, log-periyodik ve boynuz antenler frekans bandına göre seçilir; ekipman iletken zemin üzerinde belirli bir yüksekliğe yerleştirilir ve kablolaj standart bir desenle yönlendirilir. RS103 gibi alan bağışıklığı testlerinde ise kablosuz yansımasız odada ekipmanın bulunduğu hacimde düzgün bir elektrik alan kalibre edilir. Hangi testin uygulanacağı, platforma ve tedarik şartnamesine göre değişir. Bu dersteki özetler eğitim ve farkındalık içindir; resmi uygunluk daima geçerli standart ve yetkili laboratuvar tarafından belirlenir. Ölçüm belirsizliğini azaltmak için tüm kabloların uzunluğu, yüksekliği ve yönlendirmesi standart çizimlere göre sabitlenir; aynı düzenek her tekrarda aynen kurulmalıdır.`,
    },
  ],
  quiz: [
    {
      q: 'RTCA DO-160G’de personel kaynaklı elektrostatik deşarjı (ESD) ele alan bölüm ve temel hava deşarjı seviyesi nedir?',
      options: ['Bölüm 21 · 15 kV', 'Bölüm 25 · 15 kV', 'Bölüm 22 · 8 kV', 'Bölüm 20 · 20 V/m'],
      answer: 1,
      explain: 'DO-160G Bölüm 25, ekipmanın yüzeylerine uygulanan 15 kV’luk hava deşarjı ile ESD bağışıklığını test eder. Bölüm 21 emisyon, Bölüm 22 yıldırım endüklenen geçici reaksiyonlar, Bölüm 20 ise RF bağışıklığıdır.',
    },
    {
      q: 'MIL-STD-461G’de 10 kHz – 10 MHz aralığında güç hatlarında iletilen emisyonları sınırlayan test hangisidir?',
      options: ['CE101', 'CE102', 'CS101', 'RE102'],
      answer: 1,
      explain: 'CE102, 10 kHz–10 MHz bandında güç hatlarındaki radyo frekansı potansiyeli emisyonlarını sınırlar. CE101 daha düşük (30 Hz–10 kHz), RE102 ise ışıma elektrik alanı testidir.',
    },
  ],
};
