export default String.raw`
<h3>1. Krimp neden standarttır?</h3>
<p>Krimp, kontak gövdesini (wire barrel) iletkenin üzerine kontrollü bir kalıpla plastik deformasyona uğratarak sıkıştırır. Amaç yalnızca “sıkı tutmak” değil; telleri birbirine ve kontak cidarına yaklaştırarak oksijensiz, <strong>gaz geçirmez (gas-tight)</strong> bir metal-metal teması oluşturmaktır. Doğru yapılmış bir krimp:</p>
<ul>
  <li>düşük ve kararlı elektriksel direnç sağlar,</li>
  <li>çekme ve titreşim yüklerini kontak gövdesine aktarır,</li>
  <li>kalibre edilmiş alet ve sabit ayarla tekrarlanabilir,</li>
  <li>kesit ve çekme testiyle nesnel olarak denetlenebilir.</li>
</ul>
<p>Lehim ise eski konnektörlerde, hermetik geçişlerde, ekran kovanlarında ve bazı özel bağlantılarda kullanılır. Elle lehimde ısı yalıtımı geriye doğru büzebilir, iletken sertleşip titreşim altında kırılabilir, kalıntı temizlenmezse korozyon başlayabilir. Bu yüzden lehim, ayrı bir işlem standardı (ECSS-Q-ST-70-08, IPC J-STD-001) ve operatör sertifikasyonu gerektirir.</p>

<h3>2. Krimp aleti ve parametreleri</h3>
<p>Havacılıkta kullanılan krimp aletleri çoğunlukla <strong>MIL-DTL-22520 / SAE AS22520</strong> kapsamındadır. Alet seçimi üç parçadan oluşur:</p>
<ul>
  <li><strong>Alet gövdesi (frame):</strong> mandal (ratchet) mekanizması tam çevrim tamamlanmadan açılmaz; ör. M22520/1-01 (AF8, 12–26 AWG, 8 oyuklu), M22520/2-01 (AFM8, 32–20 AWG, 4 oyuklu).</li>
  <li><strong>Pozisyoner / turret:</strong> kontak tipine ve boyuna özgüdür; kontağı doğru derinlikte tutar, krimp bölgesinin ortalanmasını sağlar.</li>
  <li><strong>Seçici ayar:</strong> tel kesiti + kontak krimp yuvası çapına göre kalıbın kapanma derinliğini belirler. Pozisyoner üzerindeki plakada hangi tel için hangi ayarın kullanılacağı yazar.</li>
</ul>
<div class="fcard"><span class="flabel">ALET DOĞRULAMA</span><div class="fmath">$$\text{Go/No-Go mastar}:\quad \text{seçici ayar } n \rightarrow \text{indenter açıklığı } \text{öngörülen toleransta mı?}$$</div><p>Aletler düzenli olarak mastarla kontrol edilir, kalibrasyon kaydı tutulur ve yalnızca eğitimli operatörlerce kullanılır. Aletin mandalı atlanmış, zorlanmış ya da hasarlı ise o krimp kabul edilmez.</p></div>

<h3>3. İyi krimpin anatomisi</h3>
<table>
  <thead><tr><th>Bölge</th><th>Kabul edilebilir görünüm</th><th>Kusur örneği</th></tr></thead>
  <tbody>
    <tr><td>İletken uçları</td><td>Kontak dilinin/jakının dışına hafifçe görünür; teller yuvadan dışarı taşmaz</td><td>Dışarıda kalan tel (fray), yuvaya girmeyen tel, kesilmiş/kıvrılmış tel</td></tr>
    <tr><td>Krimp yuvası</td><td>Simetrik oyuklar/altıgen, çatlak yok, aşırı ezilme yok</td><td>Eksik oyuk, çatlak, aşırı krimpten incelmiş kesit</td></tr>
    <tr><td>Bellmouth</td><td>Yuvanın girişinde hafif çan ağzı; tellerin zedelenmeden girmesini gösterir</td><td>Ani keskin giriş, tellerin ezilmesi</td></tr>
    <tr><td>Yalıtım boşluğu</td><td>Yalıtım krimp yuvasının hemen gerisinde; küçük, kontrol edilebilir boşluk</td><td>Yalıtımın yuvaya girmesi; aşırı uzun çıplak iletken</td></tr>
    <tr><td>Kontak yuvası</td><td>Kontak tam oturmuş, tırnak kilitlemiş; geri çekme testinde hareket yok</td><td>Yarım oturmuş kontak, ezilmiş tırnak, yanlış yuvaya takılmış kontak</td></tr>
  </tbody>
</table>

<h3>4. Çekme testi: sayısal sınırlar</h3>
<p>NASA-STD-8739.4A (Change 4) Tablo 12-1, bakır ve yüksek mukavemetli bakır alaşımı çok telli iletkenler için minimum çekme dayanımlarını verir:</p>
<table>
  <thead><tr><th>AWG</th><th>Minimum çekme (N)</th><th>Minimum çekme (lbf, yaklaşık)</th></tr></thead>
  <tbody>
    <tr><td>28</td><td>22</td><td>5</td></tr>
    <tr><td>26–24</td><td>36</td><td>8</td></tr>
    <tr><td>22</td><td>57</td><td>13</td></tr>
    <tr><td>20</td><td>92</td><td>21</td></tr>
    <tr><td>18</td><td>142</td><td>32</td></tr>
    <tr><td>16</td><td>183</td><td>41</td></tr>
    <tr><td>14</td><td>290</td><td>65</td></tr>
    <tr><td>12</td><td>459</td><td>103</td></tr>
    <tr><td>10</td><td>707</td><td>159</td></tr>
    <tr><td>8</td><td>1281</td><td>288</td></tr>
  </tbody>
</table>
<ul>
  <li>Tabloda olmayan kontak-iletken eşleşmeleri için minimum, ilgili iletkenin kopma dayanımının en az <strong>%60</strong>’ıdır.</li>
  <li>Test başlığı ilerleme hızı <span class="inline-math">$25{,}4\pm6{,}3\ \text{mm/dak}$</span>’dır.</li>
  <li>Kopma, iletkenin kendisinden veya krimp dışından olmalıdır; tel, kontak yuvasından sıyrılıp çıkıyorsa (pull-out) bağ zayıftır.</li>
  <li>Çekme testi genellikle üretim örnekleri üzerinde yıkıcı olarak yapılır; proses kontrolü ve periyodik doğrulama bu sonuçlara dayanır.</li>
</ul>

<h3>5. Kontak yerleştirme ve çıkarma</h3>
<p>Arka taraftan çıkarılabilir kontaklar, renk kodlu <strong>insertion/extraction tool</strong> (ör. AS81969/M81969 serisi) ile takılır ve çıkarılır. Plastik uçlu yerleştirme aleti kontağı yuvasına iter, metal tırnak (retention clip) kontak omzuna oturur. Çıkarma aleti tırnağı kontak gövdesinden ayırır; yanlış boy alet tırnağı kalıcı olarak deforme eder. Kontak yuvaya girdikten sonra hafif çekme ile oturduğu doğrulanmalı; gerekli durumlarda kontak tutma (push/pull retention) testi uygulanır.</p>

<h3>6. Standartlar ve sınıflar</h3>
<p><strong>IPC/WHMA-A-620</strong> (2025’te Revizyon F) kablo ve harness montajı için kabul kriterlerini üç sınıfa ayırır. <strong>Sınıf 3</strong> yüksek performans / sert ortam ürünleri içindir ve havacılık/savunma için tipik seçimdir. Standart, kusurları sınıfa göre “kabul / proses göstergesi / kusur” olarak değerlendirir. <strong>NASA-STD-8739.4A</strong> uzay ve kritik donanım için krimp, çekme, kontak tutma, bükülme yarıçapı ve izlenebilirlik gibi ek gereksinimler getirir. ESA tarafında <strong>ECSS-Q-ST-70-26C Rev.1</strong> yüksek güvenilirlikli krimp bağlantılarını düzenler.</p>

<div class="callout warn">
  <strong>Kusur avı.</strong> Görsel olarak “fena değil” görünen bir krimpte bile tel dışarıda kalmış, yalıtım yuvaya girmiş veya yanlış seçici ayarı kullanılmış olabilir. Krimpin kabulü; doğru alet, doğru ayar, doğru pozisyoner, görsel denetim ve proses doğrulamasının birlikte kayıt altına alınmasıyla yapılır.
</div>
`;
