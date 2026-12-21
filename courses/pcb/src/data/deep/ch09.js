export default String.raw`
<h3>DFM: fabrikanın gözünden tasarım</h3>
<p>Bilgisayar ekranında kusursuz görünen bir kart, üreticinin kimyasal banyolarından, matkaplarından ve preslerinden geçerken bambaşka kurallara tabidir. <strong>Üretilebilirlik için tasarım</strong> (DFM — Design for Manufacturability), tasarımın bu fiziksel süreçlerde sorunsuz hayatta kalmasını sağlar. Üreticinin “yetenek dosyası” (capability sheet) minimum iz genişliği, minimum bakır–bakır boşluğu, minimum delik çapı, halka genişliği, delik oranı (aspect ratio), lehim maskesi şerit genişliği ve silkscreen kurallarını listeler. Bu sayılar üreticiden üreticiye ve fiyat sınıfına göre değişir; tasarım başlamadan önce seçilen üreticinin sınırları kural tabanına işlenmelidir.</p>

<div class="fcard">
  <span class="flabel">HALKA GENİŞLİĞİ VE DELİK ORANI</span>
  <div class="fmath">$$\text{Annular ring} = \frac{D_{\text{pad}} - D_{\text{drill}}}{2},\qquad \text{Aspect ratio} = \frac{H_{\text{kart}}}{D_{\text{drill,min}}}$$</div>
  <p>Halka genişliği, matkap kaymasına karşı bakır halkada kalan emniyet payıdır. 0,60 mm pad ve 0,30 mm matkap için <span class="inline-math">$(0{,}60-0{,}30)/2 = 0{,}15\;\text{mm}$</span>’dir; 0,10 mm’ye düşerse kayma ve kaplama kusuru delik–katman bağlantısını koparabilir. Delik oranı ise 1,6 mm kartta 0,20 mm delik için <span class="inline-math">$1{,}6/0{,}20 = 8{:}1$</span>’dir; kaplama kimyasallarının derin deliğe düzgün ulaşması için üreticiler genellikle 8:1–10:1 sınırı koyar.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Yığın temizliği ve DRC’den DFM’e geçiş</h4>
  <ol>
    <li>Bir tasarımda minimum iz 0,10 mm, boşluk 0,10 mm, halka 0,08 mm ve ≥3 delik <span class="inline-math">$0{,}20\;\text{mm}$</span> çapında; ayrıca iki ped arasında 0,06 mm’lik maske şeridi ile bir pedin üzerine taşan “R12” ipek yazısı bulunuyor.</li>
    <li>DRC (geometrik kural denetimi) iz/boşluk/halka ihlallerini yakalar; ancak maske şeridi ve ipek–ped çakışması çoğu zaman ancak ayrı DFM/üretim denetimiyle ya da CAM mühendisinin incelemesiyle fark edilir. Bunlar “DRC temiz” raporuna rağmen üretimde lehim köprüsü veya kirli pede yol açabilir.</li>
    <li>Düzeltmeler: iz 0,15 mm’ye, boşluk 0,15 mm’ye, halka 0,15 mm’ye çıkarılır; 0,20 mm delikler 0,30 mm’ye büyütülür; maske açıklığı pedden 0,05 mm taşırılarak şerit kaldırılır; R12 ipek yazısı pedin dışına kaydırılır; yüzen bakır (dead copper) ve akut açılı asit tuzakları temizlenir.</li>
    <li>Ders: DRC “tasarladığım geometri kendi kurallarıma uyuyor mu?” sorusuna, DFM ise “bu geometriyi seçtiğim fabrika güvenle üretebilir mi?” sorusuna cevap verir. İkisi birlikte çalıştırılmalıdır.</li>
  </ol>
</div>

<h3>DFA: montaj hattı için tasarım</h3>
<p><strong>Monte edilebilirlik için tasarım</strong> (DFA), kartın dizgi (pick-and-place) ve lehimleme hattında hatasız işlenmesini sağlar. Dizgi makinesi kartı tanımak için <strong>fiducial</strong> işaretleri kullanır: bakır üzerinde açılmış düzenli bir daire ve çevresinde maske açıklığından oluşan optik hedef. Genellikle panel veya kartın en az iki zıt köşesine global fiducial konur; ince aralıklı BGA/QFN kılıfların yakınına ise yerel fiducial’lar eklenir. Bileşenler arası boşluk, şablonun pasta bırakabilmesi ve sıcak hava ile onarım yapılabilmesi için yeterli olmalıdır. Polarite işaretleri (pin 1 noktası, diyot katodu, kondansatör polaritesi) ipek baskıda net görünmelidir.</p>

<p>Kartlar tek tek değil, <strong>panel</strong> hâlinde üretilir ve dizilir. Panelizasyon V-score (yüzeyden V biçimli oluk açma) veya kırılabilir bağlantı köprüleri (tab-routing) ile yapılır; panelin kenarlarında taşıma rayları, tooling delikleri ve her kartta tekrarlanan fiducial’lar bulunur. Panel tasarımında kenar boşluğu (rails) ve kartlar arası mesafe, kesim toleransı ve taşıma sistemi göz önünde tutulur.</p>

<div class="fcard">
  <span class="flabel">ŞABLON AÇIKLIK ORANI (AREA RATIO)</span>
  <div class="fmath">$$\text{Area ratio} = \frac{w_a\cdot l_a}{2\,t_s\,(w_a+l_a)} \ge 0{,}66$$</div>
  <p>Lehim pastası şablonunda küçük açıklıklardan pastanın pede temiz aktarılması için açıklık alanının yan duvar alanına oranı (area ratio) tipik olarak 0,66’nın üzerinde olmalıdır. Burada <span class="inline-math">$w_a, l_a$</span> açıklık boyutları, <span class="inline-math">$t_s$</span> şablon kalınlığıdır. Oran düşerse pasta açıklığa yapışır, eksik lehim (open) veya zayıf birleşim oluşur.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Şablon açıklığı ve panel verimliliği</h4>
  <ol>
    <li>0,12 mm kalınlıklı şablonda 0,40×0,40 mm kare açıklık: alan <span class="inline-math">$0{,}16\;\text{mm}^2$</span>, yan duvar alanı <span class="inline-math">$2\times0{,}12\times(0{,}4+0{,}4) = 0{,}192\;\text{mm}^2$</span>, oran <span class="inline-math">$0{,}16/0{,}192 = 0{,}83 &gt; 0{,}66$</span> — güvenli.</li>
    <li>Aynı şablonda 0,25×0,25 mm açıklık: <span class="inline-math">$0{,}0625/(2\times0{,}12\times0{,}5) = 0{,}0625/0{,}12 = 0{,}52 &lt; 0{,}66$</span> — pasta aktarımı riskli. Çözüm: daha ince şablon (0,10 mm), kare yerine yuvarlatılmış/köşeleri kırpılmış açıklık veya küçük kılıflar için step-stencil.</li>
    <li>Panel verimliliği: 40×30 mm’lik dört kart 100×70 mm’lik bir panelde (kenar rayları ve kart arası paylar hariç) toplam kart alanı <span class="inline-math">$4\times1200 = 4800\;\text{mm}^2$</span>; panel alanı <span class="inline-math">$7000\;\text{mm}^2$</span>; kaba alan kullanımı <span class="inline-math">$4800/7000 = 68{,}6\%$</span>. Kenar rayları (ör. 2×5 mm) ve V-score payları eklendiğinde kullanılabilir kart oranı biraz düşer.</li>
  </ol>
</div>

<h3>Gerber, Excellon, ODB++ ve CAM</h3>
<p>Fabrika sizin EDA projenizi değil, üretim dosyalarınızı görür. <strong>Gerber</strong> (RS-274X) her katmanın vektör görüntüsünü ayrı dosyada taşır: üst/alt/iç bakır katmanları, lehim maskesi, silkscreen, lehim pastası, kart kenarı. <strong>Excellon</strong> dosyası matkap çaplarını (takımları) ve her deliğin X-Y koordinatlarını listeler. Modern akışta <strong>Gerber X2</strong> katman işlevi, net öznitelikleri ve stackup bilgisini ekler; <strong>ODB++</strong> veya <strong>IPC-2581</strong> ise katmanlar, netler, bileşenler, stackup ve test bilgisini tek akıllı paket içinde taşır.</p>

<table>
  <thead><tr><th>Dosya</th><th>İçerik</th><th>Sık yapılan hata</th></tr></thead>
  <tbody>
    <tr><td>F_Cu / B_Cu .gbr</td><td>Dış bakır izleri, pedler, yazılar</td><td>Ayna görüntüsü (alt katman ters çevrilmemiş)</td></tr>
    <tr><td>In*_Cu .gbr</td><td>İç düzlem ve sinyal katmanları</td><td>Yanlış katman sırası / eksik anti-pad</td></tr>
    <tr><td>F_Mask / B_Mask</td><td>Lehim maskesi açıklıkları</td><td>Ped açıklığı unutulmuş veya çok büyük</td></tr>
    <tr><td>F_SilkS / B_SilkS</td><td>İpek baskı yazı ve çerçeveleri</td><td>Ped üzerine taşan referans yazısı</td></tr>
    <tr><td>F_Paste / B_Paste</td><td>Lehim pastası açıklıkları</td><td>THT pedlere pasta eklenmesi veya eksik açıklık</td></tr>
    <tr><td>Edge_Cuts .gbr</td><td>Kart dış sınırı ve kesim profili</td><td>Kapalı olmayan kontur, eksik köşe</td></tr>
    <tr><td>drill.drl (Excellon)</td><td>PTH/NPTH delik çapları ve koordinatları</td><td>Kaplı/kaplamasız delik ayrımı yapılmamış</td></tr>
  </tbody>
</table>

<div class="worked">
  <h4>Çözümlü örnek 3: Empedans kuplonu ve üretim notu</h4>
  <ol>
    <li>4 katmanlı 1,6 mm kartta 50 Ω mikroşerit hedefi için stackup notunda <span class="inline-math">$h = 0{,}20\;\text{mm}$</span> prepreg, 1 oz bakır, <span class="inline-math">$D_k = 4{,}3$</span> ve hedef iz genişliği 0,335 mm yazılır; tolerans ±%10 istenir.</li>
    <li>Kuplon için panel kenarına en az bir 50 Ω tek uçlu hat ve varsa diferansiyel çift için 90 Ω hat eklenir; kuplon hattı en az 50 mm düz ve referans düzlemi kesintisiz olacak şekilde çizilir, uçları TDR probu için GSG (ground-signal-ground) pad ile sonlanır.</li>
    <li>Sipariş notunda “kuplon TDR raporu kartlarla aynı lot ve panelden ölçülecek; ölçüm sonucu ±%10 dışındaysa lot onaya sunulmadan sevk edilmeyecek” ifadesi yer alır. Bu tek cümle, üretim sonrası sürprizlerin önünü keser.</li>
    <li>Kuplon ölçümünde maske kaplaması ve prob temas direnci ölçüme etki edebileceğinden raporun ölçüm koşullarını (yükselme süresi, referans düzlemi, ortalama penceresi) içermesi istenir.</li>
  </ol>
</div>

<h3>BOM, CPL ve sipariş paketi</h3>
<p>Profesyonel üretim siparişi birkaç dosyanın senkronudur. <strong>BOM</strong> her referans için değer, kılıf, üretici parça numarası, adet, DNP (montaj edilmeyecek) ve varsa alternatif parçaları listeler. <strong>CPL</strong> (Component Placement List, pick-and-place) her bileşenin X-Y konumunu, dönüş açısını (rotation) ve üst/alt yüzey bilgisini verir. Dizgi makinesinin kütüphanesindeki “0°” tanımı ile EDA’daki 0° tanımı farklı olabilir; bu yüzden ilk üretimde birkaç bileşenin dönüşü ters çıkabilir. CPL dosyasında kılıf adı ve referans eşleşmesi BOM ile birebir tutmalı, pin 1 yönü ipekte işaretlenmelidir.</p>

<p>Ayrıca stackup dosyası, delik toleransları, yüzey kaplama tercihi (HASL, ENIG, OSP vb.), empedans raporu ve <strong>IPC kalite sınıfı</strong> sipariş paketine eklenir. IPC Sınıf 2 genel endüstriyel elektroniği, Sınıf 3 ise yüksek güvenilirlikli (havacılık, tıbbi, askeri) ürünleri tanımlar; Sınıf 3 lehim dolgusu, delik kaplama ve kabul kriterlerini belirgin biçimde sıkılaştırır. Paket sürüm numarasıyla dondurulmadan üretim onayı verilmemelidir.</p>

<div class="callout warn">
  <strong>Sık yapılan hata: Gerber’i bağımsız görüntüleyicide açmamak.</strong> EDA’nın “üretim dosyalarını dışa aktar” düğmesi eksiksiz bir set ürettiğini garanti etmez: silkscreen katmanı unutulabilir, matkap dosyasında kaplı/kaplamasız delikler karışabilir, alt maske katmanı ters çevrilmemiş olabilir, kart kenarı kapalı bir kontur olmayabilir. Gönderimden önce Gerber/ODB++ dosyalarını bağımsız bir görüntüleyicide açıp katman katman kontrol edin; fabrikanın CAM ekibi sizin tasarımınızı tamir etmez, yalnızca dosyaları yorumlar.
</div>

<div class="callout field">
  <strong>Sahadan not.</strong> İlk üretim (first article) onayında yalnızca “çalışıyor mu?” sorusuna bakmak yetmez. İlk kartta ölçü (kart boyu, delik çapları, ped hizası), montaj (tüm referanslar BOM ile uyumlu mu, DNP’ler boş mu, polariteler doğru mu), lehim kalitesi (köprü, soğuk lehim, eksik dolgu), kuplon empedansı ve işlev testleri birlikte kontrol edilmelidir. Bu kontroller için kısa bir ilk ürün formu hazırlayın; imzalanmadan seri üretime geçmeyin.
</div>
`;
