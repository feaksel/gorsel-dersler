export default String.raw`
<h3>Yapılandırılabilir kumaş: adalar ve okyanus</h3>
<p>Bir FPGA'in silikonu üç katmandan oluşur: <strong>mantık adaları</strong> (LUT + flip-flop + taşıma zinciri), <strong>yönlendirme kaynakları</strong> (yatay/dikey teller ve anahtarlama kutuları) ve <strong>giriş/çıkış hücreleri</strong>. Bunlara ek olarak sütunlar hâlinde gömülü blok RAM'ler, DSP dilimleri, saat yönetimi birimleri ve yapılandırma SRAM hücreleri bulunur. Çipin işlevi bu SRAM hücrelerine yüklenen bitlere bağlıdır; güç kesilince silinir, bu yüzden her açılışta harici flash'tan bit akışı yüklenir.</p>

<h3>LUT: küçük bir bellekle hesaplama</h3>
<p>n girişli bir LUT, 2<sup>n</sup> bitlik bir SRAM dizisi ve bu diziden bir bit seçen 2<sup>n</sup>:1 MUX'tan ibarettir. Girişlere uygulanan lojik seviyeler ikili bir adres oluşturur; adresin gösterdiği hücredeki bit çıkışa gelir. LUT'a bir fonksiyonun doğruluk tablosunu yazmak, o fonksiyonu "hesaplamak" yerine "hatırlamak"tır. Bu yüzden herhangi bir n girişli Boolean fonksiyon, boyutundan bağımsız olarak tek bir LUT ile aynı gecikmede gerçekleşir.</p>
<div class="fcard"><span class="flabel">LUT KAPASİTESİ</span>
  <div class="fmath">$$n\text{ girişli LUT: } 2^n\ \text{bit},\qquad \text{farklı fonksiyon sayısı: } 2^{\,2^n}$$</div>
  <p>4-LUT: 16 bit, $2^{16} = 65\,536$ fonksiyon. 6-LUT: 64 bit, $2^{64} \approx 1{,}84\times10^{19}$ fonksiyon. Modern Xilinx dilimlerinde iki 6-LUT vardır; 6-LUT bir 5-LUT + ayrı çıkış olarak da kullanılabilir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 1: LUT içeriğini elle yazmak</h4>
  <ol>
    <li>Fonksiyon: $F(A,B,C) = AB + C$. Doğruluk tablosunu 3 bit adresle yazalım; giriş sırası $ABC$ ve adres $4A + 2B + C$ olsun.</li>
    <li>Satırlar (A,B,C → F): 000→0, 001→1, 010→0, 011→1, 100→0, 101→1, 110→1, 111→1.</li>
    <li>LUT içeriği 8 bit olarak: adres 0..7 için bitler 0,1,0,1,0,1,1,1 → yazarken 7. bit başta: 0b01110100 = 0x74 (adres 0 en sağdaki bit).</li>
    <li>Dolayısıyla LUT'a 0x74 yazıldığında girişlere sırasıyla 0..7 uygulandığında çıkışlar doğruluk tablosunu birebir verir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: BRAM yapılandırmaları</h4>
  <ol>
    <li>Bir 36 Kb blok RAM'in toplam bit kapasitesi: $36 \times 1024 = 36\,864$ bit.</li>
    <li>Olası biçimler (genişlik × derinlik): 1×32K, 2×16K, 4×8K, 9×4K, 18×2K, 36×1K. 9 bitlik genişlik bayt + eşlik biti (parity) demektir.</li>
    <li>Artix-7 35T'de 50 adet 36 Kb blok vardır: $50 \times 36 = 1\,800\ \text{Kb}$ (Xilinx veri sayfasındaki "1.800 Kb" değeri budur; 1.843.200 bit).</li>
    <li>Örnek: 16 bit genişliğinde 1024 derinliğinde bir tampon $16 \times 1024 = 16\,384$ bit = 16 Kb'dir; bir adet 36 Kb BRAM ile 18×2K yapılandırmasında rahatça (2K gözün 1K'sı kullanılarak) gerçekleşir.</li>
  </ol>
</div>

<h3>Gömülü bloklar: BRAM ve DSP48E1</h3>
<p>Blok RAM'ler senkron çalışır: saat kenarında adres örneklenir, veri bir çevrim sonra çıkar. Çift kapılı (true dual-port) kullanımda iki bağımsız port eşzamanlı erişebilir. DSP48E1 dilimi ise 25×18 bitlik işaretli çarpıcı, 48 bitlik akümülatör, ön toplayıcı ve desen dedektörü içerir. Bir MAC birimi olarak her saat çevriminde $acc \leftarrow acc + a\cdot b$ yapar.</p>
<div class="fcard"><span class="flabel">DSP VERİMİ</span>
  <div class="fmath">$$90\ \text{DSP} \times 100\ \text{MHz} = 9\ \text{GMAC/s} = 18\ \text{GOP/s}\ (\text{çarpma + toplama})$$</div>
  <p>100 MHz'de 90 dilimle saniyede 9 milyar çarp-topla işlemi yapılır. Aynı işi LUT'larda yapmak yüzlerce LUT ve çok daha yavaş bir yol gerektirir; bu yüzden filtreler, FFT ve matris çarpımı DSP dilimlerine eşlenir.</p></div>

<div class="worked">
  <h4>Çözümlü örnek 3: 8 bitlik toplayıcı kaç LUT?</h4>
  <ol>
    <li>8 bitlik toplayıcının her basamağı için toplam $s_i = a_i \oplus b_i \oplus c_i$ gerekir; bu üç girişli fonksiyon tek bir LUT6'ya sığar → 8 LUT.</li>
    <li>Elde zinciri aynı dilim içinde özel taşıma hattından geçer; ek LUT gerekmez. Elde başlangıcı 0 ise 8 LUT, yeter.</li>
    <li>Toplama işlemine 8 bitlik karşılaştırma ve MUX da eklenirse her bit için ~2 LUT daha: toplam ≈ 24 LUT. Artix-7'de 20.800 LUT'un %0,12'si.</li>
    <li>Karşılaştırma için kaba tahmin: 6 girişli bir LUT, 2–3 basit kapı işlevini birden emebilir; sentez raporundaki gerçek LUT sayısı tahminden genellikle daha düşüktür.</li>
  </ol>
</div>

<h3>Yönlendirme, saat ağacı ve aileler</h3>
<p>FPGA'da gecikmenin çoğu yönlendirmeden gelir: bir LUT'un kendi gecikmesi ~0,1 ns iken iki uzak blok arasındaki yönlendirme kolayca 0,5–1,5 ns'yi bulabilir. Yerleştirme aracı kritik yolu kısaltmak için ilgili LUT'ları birbirine yakın yerlere koyar. Saat sinyali ise özel bir H-ağacı/kolon ağıyla dengeli dağıtılır; PLL/MMCM birimleri frekansı çarpar, böler, faz kaydırır ve jitter'ı temizler.</p>
<table>
  <thead><tr><th>Aile (7 serisi)</th><th>Konum</th><th>Tipik kullanım</th><th>Örnek</th></tr></thead>
  <tbody>
    <tr><td>Spartan-7</td><td>En düşük maliyet</td><td>Devre eğitimi, basit kontrol, köprü</td><td>Spartan-7 XC7S25</td></tr>
    <tr><td>Artix-7</td><td>Düşük maliyet / düşük güç</td><td>Haberleşme, görüntü, eğitim kartları</td><td>XC7A35T (Basys 3)</td></tr>
    <tr><td>Kintex-7</td><td>Orta segment, yüksek fiyat/performans</td><td>DSP yoğun, yüksek hızlı seri arayüzler</td><td>XC7K70T</td></tr>
    <tr><td>Virtex-7</td><td>Üst performans</td><td>Veri merkezi, ASIC prototipleme</td><td>XC7V2000T</td></tr>
    <tr><td>Zynq-7000</td><td>SoC (ARM + FPGA)</td><td>Gömülü Linux, yazılım + hızlandırıcı</td><td>XC7Z020 (ZedBoard)</td></tr>
  </tbody>
</table>

<div class="callout warn">
  <strong>Sık yapılan hata: "36 Kb BRAM = 36 kilobyte" ya da "LUT bir kapıdır, her zaman aynı işi yapar".</strong> BRAM kapasitesi bit cinsindendir: 36 Kb = 4,5 KB (36.864 bit). Ayrıca LUT sabit bir kapı değil, içeriği değiştirilebilen bir doğruluk tablosudur; aynı LUT bir tasarımda XOR, diğerinde çoğunluk kapısı ya da derinlikli bir ROM olabilir. Sentez raporunu okurken "LUT kullanımı" ile "LUTRAM kullanımı"nı karıştırmayın: LUTRAM, LUT'ların dağınık bellek olarak kullanılmasıdır ve normal LUT bütçesinden düşer.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Utilizasyon raporunda %95 LUT dolu bir tasarım "çalışır" görünse de yerleştirme ve yönlendirme çok uzun sürebilir ve zamanlamayı kapatmak zorlaşır; pratikte %80 üzerinde dikkatli olun. BRAM ve DSP gibi sütun kaynakları belirli bölgelerde yoğunlaştığı için LUT kadar homojen değildir. Büyük bir tasarımı ilk kez derlerken önce yalnızca sentez alın, kaynak kullanımına bakın; yerleştirme-yönlendirmeyi kaynakları makul seviyeye indirdikten sonra çalıştırın.
</div>
`;
