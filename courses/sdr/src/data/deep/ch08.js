export default String.raw`
<h3>Neden hata düzeltme?</h3>
<p>Her gerçek kanal gürültü, sönümleme ve girişim içerir. Belirli bir $E_b/N_0$ değerinde hatalı bitler kaçınılmazdır; ama uygulama belirli bir hata oranının altında çalışmak zorundadır. <strong>İleri hata düzeltme (FEC)</strong> veriye hesaplanmış yedeklilik ekleyerek alıcının hataları bulup düzeltmesine imkân tanır. $k$ bilgi biti $n$ bitlik kod sözcüğüne eşlenirse kod oranı $R=k/n$’dir. Aynı hata oranını daha düşük $E_b/N_0$ ile elde etme kazancına <strong>kodlama kazancı</strong> denir.</p>

<h3>Hamming(7,4): en küçük örnek</h3>
<p>Hamming(7,4) kodunda 4 veri biti $(d_1,d_2,d_3,d_4)$ 7 bite kodlanır; denetim bitleri 1, 2 ve 4. konumlara yerleştirilir:</p>
<div class="callout">
  $p_1 = d_1\oplus d_2\oplus d_4,\quad p_2 = d_1\oplus d_3\oplus d_4,\quad p_4 = d_2\oplus d_3\oplus d_4$
</div>
<p>Kod sözcüğü $(p_1,p_2,d_1,p_4,d_2,d_3,d_4)$ sırasındadır. Alıcı sendromu hesaplar: $s_1=r_1\oplus r_3\oplus r_5\oplus r_7$, $s_2=r_2\oplus r_3\oplus r_6\oplus r_7$, $s_4=r_4\oplus r_5\oplus r_6\oplus r_7$. Sendromun ikili değeri $s_1+2s_2+4s_4$ hatalı bitin konumunu (1–7) verir; 0 ise hata yoktur. Hamming(7,4) tek bit hatasını düzeltir, çift bit hatasını yanlış düzeltir (sendrom başka bir konumu gösterir).</p>

<div class="worked">
  <h4>Çözümlü örnek 1: Hamming(7,4) ile hata düzeltme</h4>
  <ol>
    <li>Veri $d=(1,0,1,1)$ olsun. $p_1=1\oplus0\oplus1=0$, $p_2=1\oplus1\oplus1=1$, $p_4=0\oplus1\oplus1=0$.</li>
    <li>Kod sözcüğü: $(0,1,1,0,0,1,1)$.</li>
    <li>İletimde 5. bit bozulsun: $r=(0,1,1,0,1,1,1)$.</li>
    <li>$s_1=0\oplus1\oplus1\oplus1=1$, $s_2=1\oplus1\oplus1\oplus1=0$, $s_4=0\oplus1\oplus1\oplus1=1$ → sendrom $1+0+4=5$. 5. bit ters çevrilir, veri $(1,0,1,1)$ kurtarılır.</li>
  </ol>
</div>

<h3>Daha güçlü kodlar</h3>
<p><strong>Evrişimli kodlar</strong> giriş bitlerini bellekli bir kaydırma yazmacından geçirerek ardışık çıktılar üretir; alıcıda Viterbi algoritması en olası yol olarak çözer. <strong>LDPC</strong> (Low-Density Parity-Check) seyrek bir çizge üzerinde yinelemeli inanç yayılımı kullanır ve 5G veri kanalı, Wi-Fi (802.11n/ac/ax) ve uydu yayınlarında (DVB-S2) kullanılır. <strong>Turbo kodlar</strong> (LTE) ve <strong>Polar kodlar</strong> (5G kontrol kanalı) Shannon sınırına birkaç onda bir desibel yaklaşan kapasiteye ulaşan kodlardır.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: kod oranı, ek yük ve hız</h4>
  <ol>
    <li>Kod oranı $R=1/2$ olan bir FEC ile 100 Mbit/s bilgi hızı için toplam 200 Mbit/s sembol/bit akışı gerekir; ek yük %100’dür.</li>
    <li>$R=3/4$ oranlı bir kodda 100 Mbit/s bilgi için toplam $100 \times 4/3 = 133{,}3$ Mbit/s gerekir; ek yük %33,3.</li>
    <li>Aynı 20 MHz bantta çalışan bir sistemde düşük kod oranı daha güvenilir ama daha yavaştır; AMC mekanizması kanal iyi iken yüksek orana (3/4, 5/6), kötü iken düşük orana (1/2) geçer.</li>
  </ol>
</div>

<h3>Serpilme ve topak hatalar</h3>
<p>Sönümleme veya darbe girişimi hataları ardışık bitlerde topaklar (burst) oluşturur. FEC kodları genellikle blok başına sınırlı sayıda rastgele hatayı düzeltmekte iyidir. Serpilme (interleaving) verici tarafında bitleri $R \times C$ matrisine satır satır yazıp sütun sütun okur; alıcı tersini yapar. Böylece $L$ ardışık iletim bitini vuran bir topak, matriste farklı satırlara dağılır. Bedeli bellek ve $R \times C$ sembol kadar gecikmedir. Serpilme hata düzeltmez, yalnızca hataların dağılımını değiştirir.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: serpilme derinliği</h4>
  <ol>
    <li>Her satır bir FEC bloğu (ör. 8 bit) olacak şekilde $8 \times 12$ matris kullanılsın. Toplam gecikme 96 bit.</li>
    <li>Kanaldaki 6 bitlik bir topak, sütun sırasına göre iletimde art arda gelen 6 bite düşerse, alıcıda açıldığında 6 farklı satıra birer hata olarak dağılır.</li>
    <li>Her satırdaki Hamming kod tek hatayı düzeltebildiği için 6 hatanın tamamı düzeltilir.</li>
    <li>Aynı topak serpilmeden gelseydi tek bir 8 bitlik bloğa 6 hata düşer ve blok kurtarılamazdı.</li>
  </ol>
</div>

<h3>CRC: hata yakalama polinomu</h3>
<p>CRC, $k$ bitlik mesajı $x^r M(x)$ olarak kaydırıp $r$ dereceli üretici polinom $G(x)$’e böler; kalan $R(x)$ mesajın sonuna eklenir. Alıcı tüm $(k+r)$ bitlik çerçeveyi aynı $G(x)$’e böler; kalan sıfır değilse çerçeve bozulmuştur. İkili alanda çıkarma XOR olduğundan bölme, kaydırma ve XOR kapılarıyla tek yazmaçta yapılır.</p>
<p>Mode S genişletilmiş squitter’da 112 bitlik çerçevenin son 24 biti CRC’dir. Üretici polinom $G(x)=x^{24}+x^{23}+\dots+x^{12}+x^{10}+x^3+1$, 25 bitlik değeri 0x1FFF409 (alt 24 biti 0xFFF409). İlk 88 bit üzerinden hesaplanan kalan, son 24 bitteki eşlik (parity) ile aynı olmalıdır; tüm 112 bit üzerinden hesaplandığında sonuç 0x000000 çıkar.</p>

<div class="worked">
  <h4>Çözümlü örnek 4: Mode S CRC kontrolü</h4>
  <ol>
    <li>Örnek çerçeve: 8D4840D6202CC371C32CE0576098 (KLM1023 tanımlama mesajı).</li>
    <li>İlk 88 bit üzerinden CRC-24 hesaplanır: 0x576098. Çerçevenin son 6 hex hanesi de 576098’dir → eşleşme.</li>
    <li>Aynı 112 bitin tamamı yazmaçtan geçirilir: kalan 0x000000 → CRC DOĞRU.</li>
    <li>Herhangi bir bit ters çevrilirse (ör. son hex haneyi 98 yerine 99 yapmak) kalan sıfırdan farklı çıkar ve çerçeve atılır.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata.</strong> CRC’yi “hata düzeltir” sanmak ya da iki CRC’nin farklı polinomlarıyla karıştırmak. CRC yalnızca hata yakalar; düzeltme FEC veya yeniden gönderim (ARQ) işidir. Ayrıca Hamming(7,4)’te iki bit hatasının sendromu geçerli bir konum gösterdiği için yanlış düzeltme yapar; çift hatalar için ek parity (SECDED) gerekir.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> “CRC doğru” demek çerçevenin %100 doğru olduğunun matematiksel kanıtı değildir; belirli hata desenleri CRC’den kaçabilir. Ancak 24 bitlik CRC’de rastgele bir hatanın yakalanmadan kalma olasılığı $2^{-24}$ mertebesindedir. ADS-B’de birçok çerçevenin CRC’si hatalı görünebiliyor ve konum çözümü yapılamıyorsa sorun genelde gürültü değil, örnekleme kalitesi / PPM dilimleme eşiği veya yanlış bit hizalamadır.
</div>
`;
