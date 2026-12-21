export default String.raw`
<h3>Şema: fiziksel dünyanın bağlantı haritası</h3>
<p>PCB tasarımı bir çizim işi değil, bir <strong>model dönüşümü</strong> zinciridir. Kafanızdaki işlev önce şema sembollerine, oradan netlere ve netlist’e, oradan kılıf ve ped geometrisine, en sonunda Gerber katmanlarına dönüşür. Bu zincirin her halkası bir sonraki için <em>tek doğruluk kaynağıdır</em> (single source of truth). Şemadaki bir pin yanlış nete bağlıysa, PCB’de ne kadar güzel yönlendirme yaparsanız yapın kart yanlış çalışır.</p>

<p>Şemayı okumanın üç ekseni vardır: <strong>işlev</strong> (blok ne yapıyor?), <strong>bağlantı</strong> (hangi pin hangi nette?) ve <strong>elektriksel tür</strong> (giriş, çıkış, güç, pasif). İyi bir şema bu üç ekseni aynı anda okutur: güç akışı yukarıdan aşağıya, sinyal akışı soldan sağa dizilir; toprak sembolleri aşağı bakar; aynı net etiketi taşıyan pinler uzun tellerle birbirine bağlanmaz.</p>

<div class="fcard">
  <span class="flabel">NETLIST’İN MATEMATİKSEL TANIMI</span>
  <div class="fmath">$$\mathcal{N} = \{\,n_1, n_2, \dots, n_k\,\},\qquad n_i = \{\,p_{i,1}, p_{i,2}, \dots, p_{i,m}\,\}$$</div>
  <p>Burada her <span class="inline-math">$n_i$</span> bir neti, her <span class="inline-math">$p_{i,j}$</span> ise <span class="inline-math">$(ref, pin)$</span> ikilisini temsil eder. Netlist, aynı pinin birden fazla nette görünmemesini ve her netin en az iki pin içermesini garanti eden bir bağlantı listesidir. Fiziksel tasarım bu soyut kümeleri bakırla gerçekleştirir.</p>
</div>

<h3>ERC: şemadaki sessiz hataları yakalamak</h3>
<p>Elektriksel kural denetimi (ERC), devreyi çalıştırmadan önce şemanın <em>kendi kendisiyle tutarlı</em> olup olmadığına bakar. En sık karşılaşılan ERC bulguları şunlardır: sürücüsü olmayan güç girişi pinleri (PWR_FLAG eksikliği), bağlanmamış giriş pinleri, iki çıkışın doğrudan birbirine bağlanması, aynı referansın iki kez kullanılması, yanlış yöne bağlanmış diyot veya polar kapasitör, farklı sayfalar arasında uyuşmayan hiyerarşik pin adları. ERC uyarıları “programın şikâyeti” değil, tasarım niyetinizin bir dökümüdür; her uyarıyı ya düzeltin ya da gerekçeli biçimde bastırın.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: LED gösterge direnci ve BOM satırı</h4>
  <ol>
    <li>3,3 V rayından beslenen yeşil bir LED’in ileri gerilimi <span class="inline-math">$V_F \approx 2{,}0\;\text{V}$</span>, hedef akım <span class="inline-math">$I_F = 5\;\text{mA}$</span> olsun.</li>
    <li>Seri direnç: <span class="inline-math">$R = (3{,}3 - 2{,}0)/0{,}005 = 260\;\Omega$</span>. E24 serisinden 270 Ω seçilir; gerçek akım <span class="inline-math">$(3{,}3-2{,}0)/270 = 4{,}81\;\text{mA}$</span> olur.</li>
    <li>Direnç gücü: <span class="inline-math">$P = I^2R = (4{,}81\times10^{-3})^2\times270 = 6{,}25\;\text{mW}$</span>; 0402 kılıf (tipik 62,5 mW) fazlasıyla yeterlidir.</li>
    <li>BOM satırı: <code>R3 | 270 Ω | 0402 | 1% | 1 adet</code>. Değer, tolerans ve kılıf aynı satırda belirtilir; aksi hâlde satın alma farklı parça getirebilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Net sayısı ve pin sayımı</h4>
  <ol>
    <li>4 direnç (R1–R4), 3 kondansatör (C1–C3), 2 entegre (U1: 16 pin, U2: 5 pin) ve 1 konnektörden (J1: 4 pin) oluşan bir devrede toplam pin: <span class="inline-math">$4\times2 + 3\times2 + 16 + 5 + 4 = 39$</span>.</li>
    <li>Her direnç ve kondansatörün birer ucu GND’ye, bir kısmı da aynı 3V3 rayına bağlıysa netlist’te aynı net altında birden çok pin listelenir. Örneğin GND neti: <span class="inline-math">$\{R1.1, R2.1, C1.2, C2.2, C3.2, U1.8, U2.2, J1.4\}$</span> gibi 8 pin içerir.</li>
    <li>PCB yerleşiminde yönlendirme yükü net sayısıyla değil, <em>bağlantı sayısı</em> (toplam pin − net sayısı) ile ölçülür: bağlantı sayısı <span class="inline-math">$39 - N_{\text{net}}$</span> kadardır. Net sayısı arttıkça aynı pin için daha az bağlantı çizilir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: I2C pull-up direnci ve ERC</h4>
  <ol>
    <li>3,3 V’luk I2C veri yolunda toplam hat kapasitansı <span class="inline-math">$C_b = 100\;\text{pF}$</span> ve hedef yükselme süresi <span class="inline-math">$t_r \le 300\;\text{ns}$</span> (Fast-mode 400 kHz) olsun. Yaklaşık yükselme bağıntısı <span class="inline-math">$t_r \approx 0{,}8473\,R_p\,C_b$</span>’dir.</li>
    <li>İzin verilen en büyük pull-up direnci: <span class="inline-math">$R_{p,\max} = 300\times10^{-9}/(0{,}8473\times100\times10^{-12}) \approx 3540\;\Omega$</span>.</li>
    <li>En küçük direnci ise düşük seviyede hat sürücüsünün çekebileceği akım belirler: <span class="inline-math">$I_{OL} = 3{,}3/R_p \le 3\;\text{mA} \Rightarrow R_p \ge 1{,}1\;\text{k}\Omega$</span>. Bu aralıkta standart 2,2 kΩ veya 4,7 kΩ’dan 2,2 kΩ seçilirse <span class="inline-math">$t_r \approx 0{,}8473\times2200\times100\;\text{pF} \approx 186\;\text{ns}$</span> — rahatça sınırın altındadır.</li>
    <li>Şemada R1 (SDA) ve R2 (SCL) 3V3 netine bağlanır. ERC, 3V3 netini yalnızca pull-up’lar “yukarı çekiyor” ve onu süren bir güç kaynağı/regülatör çıkışı yoksa “sürücüsüz güç girişi” uyarısı verir; bu uyarı gerçek bir hata değil, güç kaynağının bu sayfada tanımlanmadığını gösterir. Sayfaya PWR_FLAG eklenir veya güç çıkışı olan regülatör sayfasıyla hiyerarşik bağ kurulur.</li>
  </ol>
</div>

<h3>Hiyerarşi ve BOM disiplini</h3>
<p>Büyük tasarımlarda hiyerarşik şema yalnızca düzen değil, bir <strong>sözleşme yönetimi</strong> aracıdır. “Güç”, “USB-C”, “MCU” ve “Sensör” blokları ayrı sayfalarda tanımlanır; üst sayfada yalnızca hiyerarşik pinler görünür. Böylece aynı güç filtresi birden çok projede kopyala-yapıştır yapılmadan yeniden kullanılır ve bir bloktaki değişiklik diğer sayfaları sessizce bozmaz. BOM tarafında ise referans, değer, kılıf, üretici parça numarası, adet, DNP (montaj edilmeyecek) ve alternatif parça sütunları standarttır. Değer ile kılıfın ayrı tutulması hayat kurtarır: aynı 100 nF kapasitör 0402 de olabilir 0603 de; dizgi makinesi kılıfı, elektrik ise değeri umursar.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: “aynı ada” tuzakları.</strong> Hiyerarşik şemada bir blok iki kez örneklendiğinde (sheet instance) aynı yerel net adı iki farklı fiziksel bağlantıya karşılık gelebilir. Üst seviyede hiyerarşik pinleri bağlamadan bırakmak ya da güç netini yerel tanımlamak, ERC’de görünmeyebilecek “yüzen” bloklara yol açar. Her örneğin güç ve referans bağlantılarını açıkça bağlayın; net adlarında blok önekleri kullanın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Gerçek bir üretim hatasının en sık nedeni şemadaki elektriksel hata değil, <em>şema ile BOM arasındaki sürüm kaymasıdır</em>: mühendis şemada R3’ü 270 Ω yapar, BOM eski 1 kΩ değeriyle kalır. Bu yüzden BOM’u şemadan otomatik üretin, her üretim paketinde şema revizyon numarası ile BOM revizyonunu eşleştirin ve DNP bileşenleri hem şemada hem BOM’da işaretleyin.
</div>
`;
