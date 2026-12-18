export default String.raw`
<h3>Bu yolculuk nasıl okunmalı?</h3>
<p><strong>Sıfırdan Gigabit'e</strong>, tek bir bitin fiziksel yolculuğunu yedi katmanlı bir mühendislik merceğinden anlatır: önce <em>sinyal ve fizik</em>, sonra <em>analog elektronik</em>, <em>bilgi teorisi</em>, <em>dijital modülasyon</em>, <em>iletim ortamları</em>, <em>ağ protokolleri</em> ve nihayet <em>uçtan uca sistem mühendisliği</em>. Her bölüm bir öncekinin üzerine inşa edilir; hiçbir denklem, nedeni anlatılmadan ekrana gelmez.</p>

<div class="callout">
  <strong>Bir tıkın arkasındaki sayılar.</strong> 12 megapiksel bir fotoğraf sıkıştırıldığında tipik olarak 3–5 MB, yani 24–40 Mbit veri demektir. 1 Gbit/s’lik bir 5G ya da Wi-Fi bağlantısında bu verinin yalnızca radyo arayüzünden geçmesi teorik olarak 24–40 ms sürer. Gerçekte ekran yakalama, sıkıştırma, kuyruklar, protokol başlıkları ve karşı tarafın onayları derken uçtan uca gecikme sıklıkla 50–150 ms olur; insan algısı için “anlık” sayılan eşik yaklaşık 100–200 ms’dir.
</div>

<h3>Hız değil, gecikme: ışık bile bekler</h3>
<p>Fiberde ışığın cam içindeki hızı boşluktaki <span class="inline-math">$c$</span>’nin yaklaşık üçte ikisidir: <span class="inline-math">$v \approx 2\times10^8\ \text{m/s}$</span>. Bu, kilometre başına yaklaşık <strong>5 mikrosaniye</strong> gecikme demektir. İstanbul–Frankfurt arası kuş uçuşu 2.000 km’lik bir fiber yolu, tek yönlü en az 10 ms, gidiş-dönüş ise 20 ms ekler. New York’tan Tokyo’ya giden bir video oyunu paketi, ışık hızından değil, mesafenin kendisinden ve ara cihazlardaki kuyruklardan dolayı gecikir.</p>

<div class="worked">
  <h4>Çözümlü ısınma: “Bir tık” kaç bit?</h4>
  <ol>
    <li>5 MB’lık bir fotoğraf: <span class="inline-math">$5 \times 8 = 40\ \text{Mbit}$</span> (bayt → bit çevrimi 8 ile çarpılır).</li>
    <li>1 Gbit/s hızda saf iletim süresi: <span class="inline-math">$t = 40\ \text{Mbit} / 1000\ \text{Mbit/s} = 0{,}04\ \text{s} = 40\ \text{ms}$</span>.</li>
    <li>1.000 km fiberde tek yönlü yayılma: <span class="inline-math">$1000\ \text{km} \times 5\ \mu\text{s/km} = 5\ \text{ms}$</span>.</li>
    <li>Toplam alt sınır: <span class="inline-math">$40 + 5 = 45\ \text{ms}$</span>; kuyruklar, protokol el sıkışmaları ve işleme ile gerçek süre bunun birkaç katı olabilir.</li>
  </ol>
</div>

<h3>Kara kutuyu açmak: yedi katmanlık mercek</h3>
<p>Bir telefon görüşmesi, bir video akışı ya da bir sensör telemetrisi, aynı temel sorularla karşı karşıyadır: <em>Bilgiyi hangi fiziksel büyüklükle temsil edeceğim? Gürültü ve bant genişliği ne kadar bozacak? Sembolleri alıcıda nasıl güvenle ayıracağım? Birden çok kullanıcı aynı ortamı nasıl paylaşacak? Paketler hedefe nasıl yönlenecek? Ve tüm bunları düşük maliyetle, düşük gecikmeyle, güvenli biçimde nasıl ölçekleyeceğim?</em></p>

<h3>Öğrenme yolculuğu</h3>
<div class="key-grid">
  <div><strong>00–02 · Fizik ve dil</strong><span>Sinyal, Fourier, dB, gürültü, elektromanyetizma, anten, empedans.</span></div>
  <div><strong>03–04 · Analogdan dijitale</strong><span>Telgraf, telefon, AM/FM, FDM; örnekleme, kuantizasyon, PCM, T1.</span></div>
  <div><strong>05–06 · Bilgi ve modülasyon</strong><span>Entropi, kanal kapasitesi, hata düzeltme; QAM, OFDM, MIMO.</span></div>
  <div><strong>07–08 · Fiziksel ortamlar</strong><span>Çift burgu, Ethernet PHY, DSL, DOCSIS, koaksiyel, PoE; fiber ve WDM.</span></div>
  <div><strong>09–10 · Ağlar ve kablosuz</strong><span>Paket anahtarlama, Ethernet, IP, TCP/QUIC, TLS; Wi-Fi, 5G, IoT, uydu.</span></div>
  <div><strong>11–12 · Sistem ve gelecek</strong><span>Link bütçesi, telemetri, güvenlik, standartlar, enerji; 800G, 6G, kuantum.</span></div>
</div>

<div class="callout field">
  <strong>Sahada not.</strong> Gerçek bir ağ sorununu çözerken “hangi katmandayız?” sorusu ilk sorudur: fiber kırık mı (fiziksel), güç bütçesi mi yetmiyor (PHY), paket mi düşüyor (IP/taşıma), yoksa uygulama mı yavaş (uygulama)? Katmanları zihninizde ayırabiliyorsanız, arıza tespiti tahminden mühendisliğe dönüşür.
</div>
`;
