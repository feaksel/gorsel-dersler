export default String.raw`
<h3>Seyrek matris, yoğun güç</h3>
<p>Robert G. Gallager 1960’taki MIT doktora tezinde ve 1962’deki IRE Transactions on Information Theory makalesinde bugün <strong>LDPC (Low-Density Parity-Check)</strong> denen kodları tanıttı: parite denetim matrisi <span class="inline-math">$H$</span> neredeyse tamamen sıfırdan oluşur. <span class="inline-math">$H$</span>’nin her sütununda <span class="inline-math">$d_v$</span> (değişken düğüm derecesi), her satırında <span class="inline-math">$d_c$</span> (denetim düğümü derecesi) tane 1 varsa koda <strong>düzenli <span class="inline-math">$(d_v,d_c)$</span> LDPC</strong> denir. Toplam kenar sayısı iki türlü sayılırsa <span class="inline-math">$n d_v = m d_c$</span> ve tasarım oranı <span class="inline-math">$R \ge 1 - d_v/d_c$</span> çıkar. Örneğin (3,6) kodlar yarım orana yaklaşır; bizim laboratuvar kodumuz (20,8) düzenli (3,5) koddur: <span class="inline-math">$20\cdot3=12\cdot5=60$</span> kenar, <span class="inline-math">$R=1-3/5=0{,}4$</span>.</p>
<div class="fcard">
  <span class="flabel">TANNER ÇİZGESİ VE İNANÇ YAYILIMI (SUM-PRODUCT)</span>
  <div class="fmath">$$L_{v\to c} = L_{\text{ch}} + \sum_{c'\in N(v)\setminus c} L_{c'\to v},\qquad L_{c\to v} = 2\operatorname{atanh}\!\left(\prod_{v'\in N(c)\setminus v}\tanh\!\frac{L_{v'\to c}}{2}\right)$$</div>
  <p>Değişken düğümler kod bitlerini, denetim düğümleri <span class="inline-math">$cH^T=0$</span> denklemlerini temsil eder. Her yinelemede düğümler komşularına <em>kendi bilgileri dışındaki</em> mesajları iletir; yani dışsal kural burada da geçerlidir. Karar: <span class="inline-math">$\hat c_v = \operatorname{sign}(L_{\text{ch}}+\sum L_{c\to v})$</span>.</p>
</div>
<p><strong>Min-sum</strong> yaklaşımı, tanh çarpımı yerine işaret çarpımı ve en küçük mutlak değeri kullanır: <span class="inline-math">$L_{c\to v}\approx \alpha\left(\prod \operatorname{sign} L_{v'\to c}\right)\min |L_{v'\to c}|$</span>. <span class="inline-math">$\alpha\approx0{,}75$</span> ölçeklemesiyle kayıp 0,2 dB’nin altına iner; donanımda topla-karşılaştır-seç kadar basittir. Tanner çizgesindeki 4-döngüler mesajların döngüde dolaşmasına yol açtığından iyi kodlarda <strong>girth ≥ 6</strong> hedeflenir.</p>

<h3>Çözümlü Örnek 1 — (3,5) parametreleri ve oran</h3>
<div class="worked">
  <h4>20 değişkenli, 8 bilgi bitli laboratuvar kodu</h4>
  <ol>
    <li>Değişken düğüm sayısı <span class="inline-math">$n=20$</span>, derece <span class="inline-math">$d_v=3$</span> → toplam kenar <span class="inline-math">$60$</span>.</li>
    <li>Denetim düğümü sayısı <span class="inline-math">$m=60/5=12$</span> → <span class="inline-math">$k=n-m=8$</span> (sıralar bağımsızsa) ve <span class="inline-math">$R=8/20=0{,}4=1-3/5$</span>.</li>
    <li>Kodun minimum mesafesi <span class="inline-math">$d_{\min}=4$</span>; girth 6’dır, yani 4-döngü yoktur. <span class="inline-math">$d_{\min}=4$</span> olduğundan en fazla 1 hata kesin düzeltilir; fakat BP ile çok daha yüksek hata oranlarında hızla yakınsar.</li>
    <li>3,5 dB SNR’de bu küçük kod 14 yinelemede tek bit hatasını düzeltir; 2 dB’den 6 dB’ye çıkıldıkça çerçeve hata oranı %29’lardan sıfıra iner (laboratuvar gözlemi).</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — Denetim düğümü güncellemesi</h3>
<div class="worked">
  <h4>Gelen üç LLR: <span class="inline-math">$L_1=+1{,}2,\ L_2=+0{,}8,\ L_3=-0{,}5$</span>; 1. değişkene dönecek mesaj?</h4>
  <ol>
    <li><strong>Sum-product:</strong> diğer ikisinin <span class="inline-math">$\tanh(L/2)$</span>’i: <span class="inline-math">$\tanh(0{,}4)=0{,}3799$</span>, <span class="inline-math">$\tanh(-0{,}25)=-0{,}2449$</span>; çarpım <span class="inline-math">$-0{,}09305$</span>.</li>
    <li><span class="inline-math">$L_{c\to 1}=2\operatorname{atanh}(-0{,}09305)=2(-0{,}09332)=-0{,}1866$</span>. İşaret negatif (tek negatif giriş <span class="inline-math">$L_3$</span>), büyüklük ikisinin en küçüğünden küçük.</li>
    <li><strong>Min-sum:</strong> işaret <span class="inline-math">$\operatorname{sign}(L_2)\operatorname{sign}(L_3)=-1$</span>; büyüklük <span class="inline-math">$\min(0{,}8;0{,}5)=0{,}5$</span> → <span class="inline-math">$-0{,}5$</span>; <span class="inline-math">$\alpha=0{,}75$</span> ile <span class="inline-math">$-0{,}375$</span>.</li>
    <li><strong>Yorum:</strong> Sum-product “en zayıf + diğerlerinin güveni”ni ölçer; min-sum en zayıfı alır ve ölçekleme kaybı azaltır. 3. değişkenin güncellemesinde kendi mesajı dışarıda bırakılır; döngü varsa bu dıştalama gecikmeli de olsa bilgiyi geri taşır.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Değişken düğümü ve sert karar</h3>
<div class="worked">
  <h4>Kanal LLR’si <span class="inline-math">$L_{\text{ch}}=+2{,}0$</span>, iki komşudan gelen <span class="inline-math">$L_{c_1}=+0{,}6$</span>, <span class="inline-math">$L_{c_2}=-0{,}2$</span></h4>
  <ol>
    <li>Toplam: <span class="inline-math">$L_{\text{top}}=2{,}0+0{,}6-0{,}2=+2{,}4$</span> → sert karar bit <strong>0</strong> (LLR pozitifse 0 kabul edilir).</li>
    <li><span class="inline-math">$c_1$</span>’e gidecek dışsal mesaj: <span class="inline-math">$L_{v\to c_1}=L_{\text{ch}}+L_{c_2}=2{,}0-0{,}2=+1{,}8$</span>.</li>
    <li><span class="inline-math">$c_2$</span>’ye gidecek mesaj: <span class="inline-math">$L_{v\to c_2}=L_{\text{ch}}+L_{c_1}=2{,}0+0{,}6=+2{,}6$</span>.</li>
    <li><strong>Durdurma:</strong> <span class="inline-math">$\hat c$</span> bütün denklemleri sağlıyorsa (<span class="inline-math">$\hat c H^T=0$</span>) çözücü erken durur; sağlamıyorsa en fazla <span class="inline-math">$I_{\max}$</span> yineleme (5G NR’de tipik 10–25) sonunda en iyi karar bildirilir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> LDPC’yi “rastgele uzun bir H matrisi” sanmak: seyreklik olmadan BP’nin grafik yapısı kaybolur; rastgele yoğun H ile çözümleme NP-zorlaşır. İkincisi, <span class="inline-math">$R=1-m/n$</span>’i her zaman doğru sanmak: bu yalnız <span class="inline-math">$H</span> satırları bağımsızsa geçerlidir; 5G NR’de olduğu gibi bazı sütunlar delinse/kısaltılsa etkin oran ve tasarım farklıdır. Üçüncüsü, yineleme sayısını artırmayı “her zaman daha iyi” sanmak: yanlış bir tuzak kümesine (trapping set) yakalanan çözücüde daha çok yineleme sadece hatayı pekiştirir; hata tabanı tam da bu yüzden vardır.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> LDPC, Gallager’ın ölümünden çok sonra 1990’larda MacKay–Neal ve Sipser–Spielman tarafından yeniden keşfedildi; Richardson–Urbanke’ın yoğunluk evrimi (2001) düzensiz tasarımla kapasiteye 1 dB’in altında yaklaştı. Bugün DVB-S2 (64800/16200 bit), Wi-Fi 6/6E/7 (648, 1296, 1944 bit), 10GBASE-T (2048,1723; IEEE 802.3an), 5G NR veri kanalları (TS 38.212 BG1 46×68, BG2 42×52; Z = 2…384) ve SSD denetleyicileri LDPC kullanır. 5G NR’de QC-LDPC yapısı sayesinde tek çekirdek, Z yükseltmesiyle 8448 bitlik bloktan küçük bloklara ölçeklenir.
</div>

<p><strong>Kaynaklar:</strong> R. G. Gallager, <em>Low-Density Parity-Check Codes</em>, IRE Trans. IT 8 (1962) 21–28 (ve MIT doktora tezi, 1960); D. J. C. MacKay &amp; R. M. Neal, <em>Near Shannon Limit Performance of Low Density Parity Check Codes</em>, Electron. Lett. 32 (1996) 1645–1646; T. J. Richardson &amp; R. L. Urbanke, <em>The Capacity of Low-Density Parity-Check Codes Under Message-Passing Decoding</em>, IEEE Trans. IT 47 (2001) 599–618; 3GPP TS 38.212; ETSI EN 302 307 (DVB-S2); IEEE 802.11 / 802.3an.</p>
`;