export default String.raw`
<h3>Hamming(7,4): tek sendromla tek bit</h3>
<p>Richard Hamming, 1950’de Bell System Technical Journal’da yayımladığı makaleyle bugün adını taşıyan kodu tanıttı. Fikir şaşırtıcı derecede basittir: kod kelimesinin 1, 2 ve 4 numaralı konumlarına <strong>parite bitleri</strong>, 3, 5, 6, 7 konumlarına bilgi bitleri yerleştirilir. Her parite biti, ikili konum numarasında ilgili bitin 1 olduğu bütün konumların XOR’unu tutar; böylece bozulan bitin konum numarası doğrudan sendromdan okunur.</p>
<div class="fcard">
  <span class="flabel">HAMMING(7,4) SİSTEMLİ KODLAYICI</span>
  <div class="fmath">$$c=(p_1,p_2,d_1,p_4,d_2,d_3,d_4)$$
  $$p_1=d_1\oplus d_2\oplus d_4,\quad p_2=d_1\oplus d_3\oplus d_4,\quad p_4=d_2\oplus d_3\oplus d_4$$</div>
  <p>Denetim denklemleri: <span class="inline-math">$s_1=c_1\oplus c_3\oplus c_5\oplus c_7$</span>, <span class="inline-math">$s_2=c_2\oplus c_3\oplus c_6\oplus c_7$</span>, <span class="inline-math">$s_4=c_4\oplus c_5\oplus c_6\oplus c_7$</span>. Sendrom sayısı <span class="inline-math">$s_4s_2s_1$</span> doğrudan hatalı bitin ikili konumudur; 000 ise hata yoktur.</p>
</div>

<h3>Çözümlü Örnek 1 — 1011 mesajını kodla</h3>
<div class="worked">
  <h4>Mesaj <span class="inline-math">$d_1d_2d_3d_4=1011$</span></h4>
  <ol>
    <li><span class="inline-math">$p_1=d_1\oplus d_2\oplus d_4=1\oplus0\oplus1=0$</span>.</li>
    <li><span class="inline-math">$p_2=d_1\oplus d_3\oplus d_4=1\oplus1\oplus1=1$</span>.</li>
    <li><span class="inline-math">$p_4=d_2\oplus d_3\oplus d_4=0\oplus1\oplus1=0$</span>.</li>
    <li>Kod kelimesi: <span class="inline-math">$(p_1,p_2,d_1,p_4,d_2,d_3,d_4)=(0,1,1,0,0,1,1)$</span> = <strong>0110011</strong>.</li>
    <li>Kontrol: tek konumlar <span class="inline-math">$1,3,5,7\to0\oplus1\oplus0\oplus1=0$</span>; <span class="inline-math">$2,3,6,7\to1\oplus1\oplus1\oplus1=0$</span>; <span class="inline-math">$4,5,6,7\to0\oplus0\oplus1\oplus1=0$</span> ✓.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 2 — 5. bit bozulursa</h3>
<div class="worked">
  <h4>Alınan <span class="inline-math">$r=0110111$</span></h4>
  <ol>
    <li><span class="inline-math">$s_1=r_1\oplus r_3\oplus r_5\oplus r_7 = 0\oplus1\oplus1\oplus1=1$</span>.</li>
    <li><span class="inline-math">$s_2=r_2\oplus r_3\oplus r_6\oplus r_7 = 1\oplus1\oplus1\oplus1=0$</span>.</li>
    <li><span class="inline-math">$s_4=r_4\oplus r_5\oplus r_6\oplus r_7 = 0\oplus1\oplus1\oplus1=1$</span>.</li>
    <li>Sendrom <span class="inline-math">$s_4s_2s_1 = 101_2 = 5$</span> → 5. bit hatalı. Çevir: <span class="inline-math">$0110011$</span> ✓; bilgi bitleri 3,5,6,7 → 1011.</li>
  </ol>
</div>

<h3>Çözümlü Örnek 3 — Genişletilmiş Hamming(8,4) / SECDED</h3>
<div class="worked">
  <h4>Çift hatayı sezmek için genel çiftlik biti</h4>
  <ol>
    <li>Hamming(7,4) kelimesine bütün bitlerin XOR’u olan bir <span class="inline-math">$p_0$</span> eklenir: <span class="inline-math">$p_0=p_1\oplus p_2\oplus d_1\oplus p_4\oplus d_2\oplus d_3\oplus d_4$</span>.</li>
    <li>1011 için 0110011’in XOR’u <span class="inline-math">$0\oplus1\oplus1\oplus0\oplus0\oplus1\oplus1=0$</span>; kod kelimesi <strong>01100110</strong> olur (8 bit, ağırlık 4).</li>
    <li><span class="inline-math">$d_{\min}$</span> 3’ten 4’e çıkar: tek hata artık ağırlığı tek yapar; çift hata ağırlığı çift bırakır.</li>
    <li>Çözüm kuralı: sendrom 0 ve genel parite 0 → hata yok; sendrom 0 ve parite 1 → <span class="inline-math">$p_0$</span> hatalı; sendrom <span class="inline-math">$\ne0$</span> ve parite 1 → tek hata, sendromun gösterdiği biti düzelt; sendrom <span class="inline-math">$\ne0$</span> ve parite 0 → <strong>çift hata</strong>, düzeltme yapma, bildir.</li>
    <li>Örnek: 5. ve 6. bit bozulsa sendrom <span class="inline-math">$s = h_5\oplus h_6 = 101\oplus 011 = 110$</span>, genel parite 0 → çift hata sezilir, yanlış “düzeltme” yapılmaz.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> Hamming(7,4)’te <em>çift</em> hatayı da “düzeltmeye” kalkmak: 2 bit bozulduğunda sendrom sıfırdan farklı üçüncü bir konumu gösterir ve kod yanlışlıkla başka bir geçerli kod kelimesine dönüşür (hata yayılması). Hamming(7,4) yalnızca <span class="inline-math">$t=1$</span>’dir; çift hata sezme iddiası için genel çiftlik biti (SECDED) eklenmelidir. İkinci sık hata, bit sıralamasını karıştırmaktır: bazı kaynaklar bilgi bitlerini başa koyar, bazıları konum numarasına göre dizer; bir problemde hangi düzenin kullanıldığına bakmadan formül uygulamayın.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> Hamming kodunun pratikteki en yaygın izi ECC bellektir: her 64 bitlik sözcüğe 8 denetim biti eklenir; Hamming(72,64) tek biti düzeltip iki biti sezer. Uydu telemetrisinde ise (7,4) Hamming yerini daha güçlü kodlara (RS, evrişimli, LDPC) bırakmıştır; ancak Hamming’in “sendrom = konum” fikri, LDPC ve Polar çözücülerdeki yinelemeli denetim mesajlarının atasıdır. Hamming’in 1950 makalesi aynı zamanda ilk <em>kusursuz</em> koddur: 8 sendromun 8’i de (0 + 7 konum) boşta kalmaz.
</div>

<p><strong>Kaynaklar:</strong> R. W. Hamming (1950); Lin &amp; Costello, <em>Error Control Coding</em> Bölüm 3; Intel/JEDEC DDR4 ECC bellek uygulama notları (SEC-DED); 3GPP TS 38.212 (modern denetim kodlarıyla karşılaştırma için).</p>
`;