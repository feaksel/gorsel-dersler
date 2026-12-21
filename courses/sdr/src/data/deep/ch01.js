export default String.raw`
<h3>RF ön ucun görevi: mikrovoltları güvenli seviyeye taşımak</h3>
<p>Bir antene gelen 100 MHz civarındaki tipik bir yayın, anten çıkışında mikrovolt mertebesinde bir gerilim üretir. Buna karşılık aynı anda havada çok daha güçlü yayınlar, kendi donanımınızın saat harmonikleri ve çevresel gürültü vardır. Analog ön ucun üç temel görevi şudur: (1) istenmeyen frekansları ve görüntü frekanslarını bant geçiren filtreyle bastırmak, (2) sinyali düşük gürültülü yükselteçle (LNA) yükseltmek, (3) sinyali ADC’nin doğrusal giriş aralığına oturtmak.</p>
<p>Her kademenin bir <strong>kazancı</strong> $G_i$ (lineer) ve bir <strong>gürültü figürü</strong> $F_i$ (lineer) vardır. Friis formülü zincirin toplam gürültü figürünü verir:</p>
<div class="callout">
  $F_{\text{toplam}} = F_1 + \dfrac{F_2 - 1}{G_1} + \dfrac{F_3 - 1}{G_1 G_2} + \cdots$
</div>
<p>Bu formülün anlamı çok nettir: İlk kademenin gürültüsü doğrudan toplama eklenir; sonraki kademelerin gürültüsü ise önceki kazançların çarpımına bölünür. Bu yüzden ilk yükselteç hem yeterli kazanca hem de düşük gürültü figürüne sahip olmalıdır. LNA’dan önceki kablo ve filtre kayıpları ise “negatif kazanç” gibi davranarak sonraki kademelerin gürültüsünü büyütür.</p>

<div class="worked">
  <h4>Çözümlü örnek 1: iki kademeli zincirin gürültü figürü</h4>
  <ol>
    <li>Bant filtresi kaybı 1 dB ($G_1 = 10^{-0,1} = 0{,}794$, $F_1 = 10^{0,1} = 1{,}259$).</li>
    <li>LNA: kazanç 20 dB ($G_2 = 100$), gürültü figürü 1 dB ($F_2 = 1{,}259$).</li>
    <li>$F_{\text{toplam}} = 1{,}259 + (1{,}259 - 1)/0{,}794 + \dots = 1{,}259 + 0{,}326 = 1{,}585$.</li>
    <li>$NF_{\text{toplam}} = 10\log_{10}(1{,}585) = 2{,}0\ \text{dB}$. Görüldüğü gibi 1 dB’lik filtre kaybı toplam NF’i 1 dB’ye yakın kötüleştirdi.</li>
  </ol>
</div>

<h3>Karıştırıcı, yerel osilatör ve görüntü frekansı</h3>
<p>Karıştırıcı iki sinüsü çarpar: $\cos(\omega_1 t)\cos(\omega_2 t) = \tfrac12[\cos((\omega_1-\omega_2)t) + \cos((\omega_1+\omega_2)t)]$. İstenen fark frekansı seçilir. Süperheterodin alıcıda LO sabittir ve sinyal bir ara frekansa (IF) iner; sıfır-IF alıcıda ise LO istenen kanalın tam frekansına ayarlanır ve sinyal doğrudan taban banda iner. Sıfır-IF’in avantajı tek bir karma çarpma ve düşük hızlı ADC’dir; bedeli DC ofset ve IQ dengesizliğidir.</p>
<p>Karıştırmada $f_{\text{LO}}$’nun diğer tarafında, $f_{\text{IF}} = |f_{\text{LO}} - f_{\text{istenen}}|$ kadar uzakta bir <strong>görüntü frekansı</strong> vardır: $f_{\text{görüntü}} = f_{\text{LO}} - f_{\text{IF}}$ (aşağı dönüşümde). Örneğin $f_{\text{LO}} = 99$ MHz, istenen sinyal 100 MHz (IF = 1 MHz) ise görüntü 98 MHz’dir ve o da 1 MHz IF’e düşer. Karma (I/Q) karıştırmada ise 100 MHz → +1 MHz, 98 MHz → −1 MHz olur; yani görüntü ayrı bir frekansa düşer ve alçak geçiren filtreyle ayıklanabilir.</p>

<h3>ADC: örnekleme ve kuantizasyon</h3>
<p>ADC saniyede $f_s$ kez örnek alır ve her örneği $2^N$ basamaktan birine yuvarlar. İdeal bir $N$ bit ADC’de tam ölçekli sinüzoid için sinyal-kuantizasyon gürültüsü oranı $\text{SQNR} \approx 6{,}02N + 1{,}76$ dB’dir. Bu, her ek bitin yaklaşık 6 dB dinamik aralık kazandırdığı anlamına gelir. Gerçek ADC’lerde ENOB (efektif bit sayısı), SFDR ve doğrusallık belirleyicidir.</p>
<div class="key-grid">
  <div><strong>RTL-SDR (R820T2)</strong><span>8 bit, ~2,4 MS/s, 24–1766 MHz; düşük maliyet, DC lekesi ve saat kayması belirgin.</span></div>
  <div><strong>HackRF One</strong><span>8 bit, 20 MS/s, 1 MHz–6 GHz, yarı çift yönlü; geniş bant tarama ve eğitim için.</span></div>
  <div><strong>USRP B210</strong><span>12 bit, 61,44 MS/s (56 MHz anlık bant), 70 MHz–6 GHz, 2×2 RX/TX.</span></div>
  <div><strong>ADALM-PLUTO</strong><span>12 bit, 61,44 MS/s, 325–3800 MHz (genişletilebilir), ~20 MHz bant, düşük maliyet.</span></div>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: bit derinliği ve zayıf sinyal</h4>
  <ol>
    <li>8 bit ADC’nin ideal SQNR’ı $6{,}02 \times 8 + 1{,}76 = 49{,}9\ \text{dB}$; 12 bit için $6{,}02\times12+1{,}76 = 74{,}0\ \text{dB}$.</li>
    <li>Arada $\approx 24\ \text{dB}$ fark vardır; bu da 12 bit kartın 8 bit karta göre yaklaşık 16 kat ($10^{24/20}\approx 15{,}8$) daha küçük sinyalleri kuantizasyon gürültüsünün üstünde görebilmesi demektir.</li>
    <li>Ancak gerçek başarımı ön ucun gürültüsü ve kazanç dağılımı sınırlar: ADC’ye giren gürültü zaten baskınsa fazladan bit yalnızca gürültüyü daha doğru sayısallaştırır, SNR’ı iyileştirmez.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: kazanç planı ve ADC doluluğu</h4>
  <ol>
    <li>Anten girişi −85 dBm, zincir kazancı (BPF −1 dB + LNA +20 dB + zayıflatıcı −10 dB) = +9 dB ise ADC girişi −76 dBm olur.</li>
    <li>ADC tam ölçeği (0 dBFS) 50 Ω’da örneğin +2 dBm’ye karşılık geliyorsa sinyal tam ölçeğin 78 dB altındadır.</li>
    <li>8 bit ADC’de bu seviye kuantizasyon tabanına yakın olabilir; kazancı artırıp zayıflatıcıyı kaldırmak (toplam +19 dB) sinyali −66 dBm’ye taşır ve kuantizasyon gürültüsünden uzaklaştırır.</li>
    <li>Öte yandan güçlü bir komşu yayın ADC’yi doyurabilir: bu yüzden kazancı artırırken spektrumu izlemek ve doyum göstergesini kontrol etmek gerekir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> “Kazancı sonuna kadar açmak her zaman iyidir” ya da “Filtreyi atlayabilirim” demek. Aşırı kazanç ADC’yi doyurur, intermodülasyon (IMD) ve hayalet üretir; filtresiz ön uç güçlü komşuları ADC’ye sokar. Ayrıca SDR kartlarının çoğunda RF girişi 50 Ω’dur; 75 Ω TV anteni veya rastgele bir tel ile empedans uyumsuzluğu yansımalara ve kayba yol açar (alıcıda küçük uyumsuzluklar genellikle tolere edilir ama optimal değildir).
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Bir SDR kartında gürültü ve doyma dengesini bulmanın en hızlı yolu: bilinen bir taşıyıcıyı (ör. loopback sinyali veya yayın FM istasyonu) izlerken kazancı kademe kademe artırıp spektrumdaki gürültü tabanını ve tepe seviyeyi kaydetmektir. Taban yükselip sinyal tepe noktası düzleşmeye başladığında doyuma ulaşmışsınızdır; bir-iki adım geri dönün.
</div>
`;
