export default String.raw`
<h3>ARQ’dan HARQ’a: hatayı saklamak da kazançtır</h3>
<p><strong>ARQ</strong> (Automatic Repeat Request) en eski çaredir: CRC ile hata sezilir, paket atılır, verici yeniden gönderir. Düz ARQ basittir ama kanalın taşıdığı yumuşak güven bilgisini çöpe atar. <strong>HARQ</strong> (Hybrid ARQ) ise bozuk paketi atmaz: demodülatörün ürettiği LLR’leri saklar, yeniden gönderimle <em>birleştirir</em>. İki temel tür vardır:</p>
<ul>
  <li><strong>Chase birleştirme:</strong> aynı kodlu bitler yeniden gönderilir; alıcı LLR’leri toplar (maksimum oran birleştirme). Eşit güçlü iki kopya SNR’yi ikiye katlar: <span class="inline-math">$+3\ \mathrm{dB}$</span>.</li>
  <li><strong>Artımlı artıklık (IR):</strong> her tekrarda dairesel tampondan farklı parite bitleri (farklı <strong>RV</strong>, redundancy version) gönderilir; etkin kod oranı düşer, kod kazancı büyür.</li>
</ul>
<div class="fcard">
  <span class="flabel">CHASE BİRLEŞTİRME VE ETKİN ORAN</span>
  <div class="fmath">$$L_{\text{birleşik}} = L_1 + L_2 + \cdots,\qquad \mathrm{SNR}_\Sigma = \mathrm{SNR}_1 + \mathrm{SNR}_2,\qquad R_{\text{etkin}} = \frac{K}{E_1 + E_2 + \cdots}$$</div>
  <p>LLR toplama, doğrusal AWGN’de log-olabilirlik oranlarının toplanmasıyla aynıdır. 5G NR LDPC’de dört RV vardır: tam tamponla BG1 için başlangıçlar <span class="inline-math">$0,\ 17Z,\ 33Z,\ 56Z$</span>; BG2 için <span class="inline-math">$0,\ 13Z,\ 25Z,\ 43Z$</span> (3GPP TS 38.212 §5.4.2.1).</p>
</div>

<h3>Oran uydurma, delme, kısaltma, tekrar</h3>
<p>Kanal kodları sabit bir <span class="inline-math">$K/E$</span> oranı üretmez; standart, her gönderimde istenen <span class="inline-math">$E$</span> biti ana kod bloğundan <strong>dairesel tampon</strong> okumasıyla çıkarır. Bu sırada üç işlem kullanılır: <strong>delme</strong> (puncturing — kod bitinin hiç gönderilmemesi), <strong>kısaltma</strong> (shortening — bilinen sıfır bilgi bitlerinin kodlanıp gönderilmemesi) ve <strong>tekrar</strong> (repetition — tamponun başa sarması).</p>
<div class="fcard">
  <span class="flabel">5G NR LDPC ORAN UYDURMA PARAMETRELERİ</span>
  <div class="fmath">$$\text{BG1: } K=22Z,\ N=66Z,\ \text{ilk }2Z\text{ sistemli bit delinir};\qquad \text{BG2: } K=10Z,\ N=50Z$$</div>
  <p>BG1 taban matrisi 46×68, BG2 42×52’dir; 68Z (BG2’de 52Z) toplam sütundan ilk 2Z’lik sistemli sütun delinince tampon uzunluğu <span class="inline-math">$N=66Z$</span> (BG2’de <span class="inline-math">$N=50Z$</span>) olur. Yükseltme <span class="inline-math">$Z\le384$</span>, 8 kümeden seçilir. Taşıma bloğu <span class="inline-math">$K_{cb}$</span>’yi aşarsa CRC-24B ile kod bloklarına bölünür; taşıma bloğu CRC-24A ile korunur.</p>
</div>

<h3>Çözümlü Örnek 1 — Oran uydurma ve delme hesabı</h3>
<div class="worked">
  <h4>BG1, <span class="inline-math">$Z=384$</span>, hedef oran 1/2</h4>
  <ol>
    <li>Bilgi boyu <span class="inline-math">$K=22Z=8448$</span> bit. Tampon <span class="inline-math">$N=66Z=25\,344$</span> bit (2Z=768 sistemli bit delinmiş).</li>
    <li>Hedef 1/2 için <span class="inline-math">$E=K/R=16\,896$</span> bit okunur; tamponda yeterli bit olduğundan tekrar yoktur, etkin oran 8448/16896 = 0,5.</li>
    <li>Hedef 0,8 için <span class="inline-math">$E=8448/0{,}8=10\,560$</span> bit okunur → 16 896’ya göre 6 336 parite biti delinmiş olur.</li>
    <li><span class="inline-math">$K_{cb}$</span> sınırı: 5G NR’de 8448 (BG1) / 3840 (BG2) bit; 20 000 bitlik taşıma bloğu BG1 ile <span class="inline-math">$\lceil 20000/8448\rceil=3$</span> kod bloğuna bölünür, her birine CRC-24B eklenir.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — Chase birleştirme kazancı</h3>
<div class="worked">
  <h4>İki kopya ve LLR toplamı</h4>
  <ol>
    <li>İlk gönderimde bir bit için kanal LLR’si <span class="inline-math">$L_1=+2{,}2$</span>; ikinci kopyada <span class="inline-math">$L_2=+1{,}4$</span>.</li>
    <li>Birleşik LLR <span class="inline-math">$L=3{,}6$</span> → güven belirgin arttı; iki kopya zıt işaretli olsaydı (ör. <span class="inline-math">$+2{,}2$</span> ve <span class="inline-math">$-1{,}4$</span>) sonuç <span class="inline-math">$+0{,}8$</span> olur, karar zayıf kalırdı.</li>
    <li>SNR cinsinden: her kopya 3 dB SNR taşıyorsa birleşik 6 dB olur (<span class="inline-math">$10^{0{,}3}+10^{0{,}3}=3{,}98\approx4$</span>) → <strong>+3 dB</strong> kazanç.</li>
    <li>IR ile aynı ek bitler yeni parite taşıdığından kazanç genelde Chase’ten büyüktür; düşük oranlı kodun kendi kazancı eklenir.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Blok serpiştirici patlamayı böler</h3>
<div class="worked">
  <h4>3×4 blok serpiştirici, 3 ardışık hata</h4>
  <ol>
    <li>Veri <span class="inline-math">$d_0\dots d_{11}$</span> satır satır yazılır: [d0 d1 d2 d3; d4 d5 d6 d7; d8 d9 d10 d11].</li>
    <li>Sütun sütun okunur: <span class="inline-math">$d_0,d_4,d_8,d_1,d_5,d_9,d_2,d_6,d_{10},d_3,d_7,d_{11}$</span>.</li>
    <li>Kanaldaki 4., 5. ve 6. bitler (d1, d5, d9) bozulsun: bu üç hata serpiştirme çözüldüğünde farklı satırlarda, aralarında 3’er konum olacak biçimde dağılır.</li>
    <li>Böylece tek bir patlama, RS gibi sembol kodlarında ayrık sembol hatalarına, evrişimli kodlarda ise kafeste dağılmış hatalara dönüşür. Bedeli: <span class="inline-math">$n$</span> bitlik gecikme ve bellek.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> HARQ’ı “aynı paketi tekrar göndermek” sanmak: IR’de farklı RV’ler farklı parite bitleri taşır; aynı bitleri tekrar göndermek (Chase) ile yeni parite göndermek (IR) farklı kazanç eğrileri verir. İkincisi, delme ile kısaltmayı karıştırmak: delmede kod biti hesaplanır ama gönderilmez (alıcı yerine 0 koymaz, LLR=0 alır); kısaltmada bilgi bitinin 0 olduğu bilinir (alıcı için güvenilir 0’dır). Üçüncüsü, RV’yi “yeniden gönderim sayısı” sanmak: RV bir okuma başlangıcıdır, sıra 0→2→3→1 gibi atlanabilir (3GPP TS 38.321).
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> 5G NR’de HARQ-ACK kod bloğu grubu (CBG) bazında da çalışabilir: bir taşıma bloğundaki 2, 4, 6 veya 8 CBG’den yalnızca bozulanlar istenir, gecikme ve kaynak israfı azalır (TS 38.213/38.214). İlk iletimde hedef BLER ≈ %10’dur; bir yeniden gönderimle bu oran pratikte %1’in altına, ikiyle %0,1’e iner (birleştirme sayesinde bağımsız çarpımdan iyi). LTE’de LDPC yoktu; turbo kodun dairesel tamponu ve 4 RV’si benzer mantıkla çalışıyordu (TS 36.212 §5.1.4.1).
</div>

<p><strong>Kaynaklar:</strong> 3GPP TS 38.212 §5.2–5.4 (LDPC segmentasyon, oran uydurma, RV tablosu), TS 38.321 §5.3.2 (HARQ prosedürü), TS 38.213/38.214; 3GPP TS 36.212 §5.1.4; D. Chase, <em>Code Combining</em>, IEEE Trans. Commun. 33 (1985) 385–389; P. Frenger, S. Parkvall, E. Dahlman, <em>Performance Comparison of HARQ with Chase Combining and Incremental Redundancy</em>, IEEE VTC 2001.</p>
`;