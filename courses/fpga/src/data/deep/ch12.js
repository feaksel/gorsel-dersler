export default String.raw`
<h3>RTL'den bit akışına: derleme hattı</h3>
<p>Bir FPGA projesi birkaç zorunlu adımdan geçer. <strong>Elaborasyon</strong> modülleri açar, parametreleri çözer ve tasarımı genel bir netlist'e dönüştürür. <strong>Sentez</strong> bu netlist'i hedef ailenin ilkellerine (LUT6, FDRE, RAMB36E1, DSP48E1) eşler, sabitleri yayar, mantığı optimize eder. <strong>Yerleştirme</strong> her hücreyi çipteki fiziksel bir konuma koyar. <strong>Yönlendirme</strong> bağlantıları programlanabilir anahtarlar üzerinden kurar. Son olarak <strong>bit akışı üretimi</strong> yapılandırma SRAM hücrelerine yazılacak bitleri paketler.</p>
<table>
  <thead><tr><th>Aşama</th><th>Girdi</th><th>Çıktı</th><th>Ana ölçüt</th></tr></thead>
  <tbody>
    <tr><td>Elaborasyon</td><td>HDL kaynak + parametreler</td><td>Genel netlist</td><td>Hiyerarşi, genişlik uyarıları</td></tr>
    <tr><td>Sentez</td><td>Netlist + hedef parça</td><td>Teknolojiye eşlenmiş netlist</td><td>LUT/FF/BRAM/DSP sayısı</td></tr>
    <tr><td>Yerleştirme</td><td>Netlist + kısıtlar</td><td>Fiziksel konumlar</td><td>Yoğunluk, kablolama tıkanıklığı</td></tr>
    <tr><td>Yönlendirme</td><td>Yerleşim + bağlantılar</td><td>Anahtarları açık yollar</td><td>Gecikme, DRC</td></tr>
    <tr><td>STA</td><td>Yönlendirilmiş tasarım + kısıt</td><td>Zamanlama raporu</td><td>WNS/TNS, hold</td></tr>
    <tr><td>Bit akışı</td><td>Yönlendirilmiş tasarım</td><td>.bit dosyası</td><td>—</td></tr>
  </tbody>
</table>

<h3>Statik zamanlama analizi (STA)</h3>
<p>STA, bütün yazmaçtan yazmaca yolları (ve giriş/çıkış yollarını) kısıt altında hesaplar. Kurulum denetiminde veri, bir saat kenarında fırlatılır ve <em>bir sonraki</em> kenarda yakalanır; tutma denetiminde ise veri aynı kenarda güvenle yakalanmalıdır.</p>
<div class="fcard"><span class="flabel">KURULUM VE TUTMA SLACK</span>
  <div class="fmath">$$\text{slack}_{su} = T_{clk} - (t_{cq} + t_{comb,max} + t_{setup} + t_{skew}), \qquad \text{slack}_{h} = t_{cq,min} + t_{comb,min} - t_{hold} - t_{skew}$$</div>
  <p>Bütün yolların en küçük kurulum slack'ine WNS (Worst Negative Slack) denir. WNS ≥ 0 ise kısıt sağlanır; negatifse en kötü yolun adı, başlangıç/bitiş noktaları ve ara gecikmeler raporlanır.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1: WNS'ten Fmax'e ve düzeltmeye</h4>
  <ol>
    <li>100 MHz kısıtında (T = 10 ns) yolun varışı 10,312 ns, gerekli süre 10 ns → slack = $10 - 10{,}312 = -0{,}312\ \text{ns}$ (WNS = −0,312 ns).</li>
    <li>Bu yolun gerçekleşebileceği en yüksek frekans: $F_{max} = 1/(10 + 0{,}312)\ \text{ns} = 96{,}98\ \text{MHz}$. Yani 100 MHz kısıtı bu haliyle kapanmaz.</li>
    <li>Kritik yoldaki bir LUT seviyesi sadeleştirilip 0,5 ns kazanılırsa varış 9,812 ns olur; slack = $+0{,}188\ \text{ns}$, WNS pozitife döner.</li>
    <li>Alternatif: o yolun ortasına bir yazmaç eklemek (pipeline). Mantık ikiye bölünürse varış ~5,5 ns + yazmaç gecikmesi 0,4 ns ≈ 5,9 ns; slack +4,1 ns; ancak bu yol bir çevrim ek gecikme kazanır.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: hold ihlali ve düzeltme</h4>
  <ol>
    <li>Kısa yol: $t_{cq,min}=0{,}6$ ns, $t_{comb,min}=0{,}1$ ns, $t_{hold}=0{,}5$ ns, skew $=+0{,}25$ ns (hedef saat geç).</li>
    <li>Varış $= 0{,}6+0{,}1 = 0{,}7$ ns; gereken $= 0{,}5+0{,}25 = 0{,}75$ ns → hold slack $= 0{,}7 - 0{,}75 = -0{,}05$ ns (ihlal).</li>
    <li>Çözüm: hızlı yola 0,25 ns'lik yapay gecikme (iki tampon/LUT) eklenir; varış 0,95 ns, slack $= +0{,}20$ ns. Tutma ihlali saat periyodunu düşürerek düzelmez!</li>
    <li>Alternatif: yerleştirmeyi değiştirip kaynak ve hedef yazmacı yakınlaştırmak ya da saat ağacını dengelemek (skew'u azaltmak).</li>
  </ol>
</div>

<h3>Çözümlü örnek 3: Basys 3'te LED kalp atışı</h3>
<div class="worked">
  <h4>100 MHz osilatörden 1,49 Hz kare dalga</h4>
  <ol>
    <li>Osilatör $f = 100\ \text{MHz}$ → çevrim $T = 10\ \text{ns}$.</li>
    <li>$q[25]$ biti her $2^{25} = 33\,554\,432$ çevrimde bir çevrilir: süre $= 33\,554\,432 \times 10\ \text{ns} = 0{,}33554\ \text{s}$.</li>
    <li>Tam periyot $= 2 \times 0{,}33554 = 0{,}67109\ \text{s}$ → frekans $= 1/0{,}67109 = 1{,}4901\ \text{Hz}$.</li>
    <li>26 bitlik sayaç 0'dan $2^{26}-1 = 67\,108\,863$'e kadar sayar; $2^{26}$ durumun hepsi kullanılır. $q[25]$ çıkışı doğrudan bir LED pinine (seri dirençle) sürülür.</li>
    <li>Kısıt dosyasında saat portu 100 MHz periyotla (10 ns) ve LED pininin fiziksel konumuyla bağlanır; kısıt yoksa araç saati bilinmeyen varsayılan hızda analiz eder ve pin ataması rastgele olur.</li>
  </ol>
</div>

<h3>Kaynak kullanımı ve kısıtlar</h3>
<p>Artix-7 XC7A35T'nin kullanılabilir kaynakları ve örnek bir LED-sayaç tasarımının tipik doluluğu:</p>
<table>
  <thead><tr><th>Kaynak</th><th>XC7A35T toplam</th><th>LED sayacı (26 FF)</th><th>Doluluk</th></tr></thead>
  <tbody>
    <tr><td>LUT6</td><td>20.800</td><td>~30 LUT</td><td>%0,14</td></tr>
    <tr><td>Flip-flop</td><td>41.600</td><td>26 FF (+ senkron yazmaçlar)</td><td>%0,08</td></tr>
    <tr><td>DSP48E1</td><td>90</td><td>0</td><td>%0</td></tr>
    <tr><td>36 Kb BRAM</td><td>50</td><td>0</td><td>%0</td></tr>
    <tr><td>I/O pin</td><td>~106 kullanıcı</td><td>1 saat + 1 LED</td><td>~%2</td></tr>
  </tbody>
</table>
<p>Daha büyük bir tasarımda (ör. UART + FIFO + soft-core) LUT ve BRAM kullanımı belirgin şekilde artar. Kısıt dosyası (XDC) en az üç şeyi tanımlar: saat periyodu (<code>create_clock</code>), giriş/çıkış gecikmeleri (<code>set_input_delay</code>/<code>set_output_delay</code>) ve pin konumları (<code>PACKAGE_PIN</code>, <code>IOSTANDARD</code>). Saat kısıtı olmadan araç yalnızca alanı en aza indirmeye çalışır; zamanlama raporu anlamsız olur.</p>

<h3>ILA: çipin içine osilaskop koymak</h3>
<p>Entegre mantık analizörü (ILA), tasarımın iç sinyallerini gerçek saat hızında örnekleyip blok RAM'de saklayan bir hata ayıklama çekirdeğidir. Tipik bir ILA yapılandırması: 1024 örnek derinliği, 8–16 prob, 1–3 tetikleme koşulu. Örneğin <code>state == 2'd3 && valid && ready</code> koşulu sağlandığında tampon dolar; öncesi ve sonrasıyla birlikte JTAG üzerinden bilgisayara aktarılır. ILA'nın maliyeti: 1024 × 16 bit ≈ 16 Kb (bir BRAM'in yarısı) + karşılaştırıcı mantık. Bu yüzden yalnızca şüpheli sinyalleri ve gereken derinliği seçin.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: "Sentez geçti, simülasyon geçti, kartta da çalışır" ya da "WNS pozitif, iş bitti".</strong> Sentez ve simülasyon yalnızca RTL'in doğruluğunu ve kısmi kısıtları gösterir; pin ataması, I/O standardı, saat kaynağı, reset'in fiziksel davranışı ve dış cihaz zamanlaması kartta ortaya çıkar. WNS pozitif olsa bile giriş/çıkış gecikme kısıtları eksikse dış dünyayla zamanlama garanti edilmez; hold denetimi yapılmamışsa veya saat çok kayıyorsa kart sıcaklıkla birlikte kararsızlaşabilir. Kısıt dosyasındaki her satırın bir gerekçesi olmalı ve sentez/yerleştirme uyarıları okunmalıdır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Kart bring-up kontrol listesi: (1) güç rayı ve akım makul mü, (2) osilatör çıkışı osiloskopta var mı, (3) JTAG ile cihaz kimliği okunuyor mu, (4) bit akışı yüklendi mi (DONE LED'i), (5) bir kalp atışı LED'i yanıp sönüyor mu, (6) buton/anahtar girişleri okunuyor mu? Bu beş adım tamamlanmadan karmaşık tasarımla uğraşmayın. ILA eklerken prob sinyallerine <code>mark_debug</code> koyun ve sentez sonrası netlist adının korunduğundan emin olun; adlar optimizasyonda değişirse ILA boş sinyal görür.
</div>
`;
