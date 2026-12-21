export default String.raw`
<h3>Hukuk, etik ve gelecek</h3>
<p>Elektromanyetik spektrum yalnızca bir mühendislik kaynağı değil, aynı zamanda hukuki ve etik bir alandır. Aynı spektrumu sivil havacılık, denizcilik, hastaneler, acil servisler, bilimsel araştırma ve savunma paylaşır. Bu bölümde uluslararası hukuk çerçevesini, sorumlu mühendislik ilkelerini ve geleceğin bilişsel elektronik harp tartışmalarını özetliyoruz.</p>

<div class="callout">
  <strong>Kapsam ve hukuki uyarı.</strong> Bu ders yalnızca açık literatür, eğitim ve farkındalık içindir. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi içermez. Aşağıdaki hukuki özet hukuki tavsiye değildir; uluslararası metinlerin yorumu bağlama ve yargı düzenine göre değişir.
</div>

<h3>Hukuki çerçevenin katmanları</h3>
<ul>
  <li><strong>Çatışma hukuku (LOAC):</strong> Ayırt etme (sivilleri ve sivil nesneleri koruma), orantılılık (sivil zarar askeri avantajla orantılı olmalı) ve saldırı öncesi önlemler ilkeleri. Bu ilkeler elektronik harp eylemleri dâhil tüm askeri faaliyetleri kapsar.</li>
  <li><strong>ITU Radyo Düzenlemeleri:</strong> Spektrumun tahsisi, kullanımı ve zararlı girişimin yasaklanması. Sivil havacılık, denizcilik ve acil hizmetlerin korunması özel önem taşır.</li>
  <li><strong>Ulusal mevzuat:</strong> İzinsiz yayın, girişim ve karıştırmaya ilişkin yasaklar ile idari/cezai yaptırımlar. Barış zamanında GNSS karıştırmak birçok ülkede suçtur.</li>
  <li><strong>Uzay ve hava sahası:</strong> Dış Uzay Antlaşması (1967) uzayın barışçıl kullanımına ve kitle imha silahlarının yasaklanmasına ilişkin ilkeler içerir; Chicago Sözleşmesi sivil havacılık güvenliğini düzenler.</li>
</ul>

<div class="worked">
  <h4>Çözümlü örnek 1: Orantılılık değerlendirmesi (kavramsal)</h4>
  <ol>
    <li>Senaryo: Bir yayının acil servis telsizlerini de etkileyeceği bekleniyor; askeri hedef ise bir radar ağı.</li>
    <li>Sivil etki bekleniyor ve önceden biliniyorsa, önlem ilkesi gereği alternatif zamanlama/frekans/yöntem değerlendirilir.</li>
    <li>Beklenen sivil zarar askeri avantajla orantılı değilse eylem hukuken sorunlu hale gelir; bu değerlendirme operasyonel bir tarif değil, hukuki ilkelerin kavramsal uygulamasıdır.</li>
  </ol>
</div>

<h3>Etik ve sorumluluk</h3>
<p>Elektronik harp çift kullanımlı bir teknolojidir: aynı anten, alıcı ve yazılım eğitimde, savunmada veya saldırıda kullanılabilir. Sorumluluk yalnızca cihazın değil, kullanım bağlamının ve tasarım tercihlerinin sorumluluğudur. Mühendislik açısından dikkat edilmesi gereken noktalar:</p>
<ul>
  <li><strong>Sivil zarar farkındalığı:</strong> Yanlış hedeflenmiş bir girişim hastane çağrılarını, uçak seyrüseferini veya acil yardım iletişimini kesebilir.</li>
  <li><strong>Eğitim–operasyon sınırı:</strong> Açık kaynak öğrenme ve simülasyon teşvik edilmeli; gerçek parametreler ve operasyonel tarifler paylaşılmamalıdır.</li>
  <li><strong>Sorumlu paylaşım:</strong> Güvenlik açıkları ve girişim riskleri konusunda şeffaflık ve yetkili mercilere bildirim esastır.</li>
  <li><strong>İnsan denetimi:</strong> Otonom kararlarda hesap verebilirlik zinciri ve manuel devralma korunmalıdır.</li>
</ul>

<h3>Otonomi, bilişsel EH ve gelecek</h3>
<p>Yazılım tanımlı radyolar, hızlı ADC/DAC'lar ve makine öğrenmesi, sensörden karara giden döngüyü hızlandırıyor. Bilişsel sistemler ortamı gözleyip stratejisini güncelleyebilir; ancak bu hız beraberinde doğrulama, açıklanabilirlik ve hesap verebilirlik sorularını getirir. Bir algoritmanın kararını açıklayamıyorsak sonuçlarından kim sorumludur? Bu yüzden insan gözetimi, test edilebilirlik, belirsizlikte ret ve güvenli geri çekilme mekanizmaları tasarımın parçası olmalıdır.</p>
<p>Gelecekte öne çıkan başlıklar: geniş bantlı sayısal RF, çoklu sensör işbirliği, dinamik spektrum paylaşımı, dayanıklı PNT (çoklu GNSS + yerel zaman + bütünlük denetimi) ve sivil-askeri spektrum koordinasyonudur.</p>

<div class="worked">
  <h4>Çözümlü örnek 2: Spektrum paylaşımında güvenlik payı</h4>
  <ol>
    <li>Bir bantta iki sistem çalışıyor; toplam girişim bütçesi ve her birinin güç spektral yoğunluğu biliniyor.</li>
    <li>Güvenlik payı $M = 10\log_{10}(I_{izin}/I_{gerçek})$ dB olarak tanımlanır; $M < 0$ ise girişim eşiği aşılmıştır.</li>
    <li>Örnek: izin verilen girişim yoğunluğu $1\ \mu\text{W/Hz}$, gerçek $4\ \mu\text{W/Hz}$ ise $M = 10\log_{10}(1/4) \approx -6\ \text{dB}$; sistem koruma bandı veya güç azaltma ile 6 dB pay eklemelidir.</li>
  </ol>
</div>

<div class="worked">
  <h4>Çözümlü örnek 3: Çoklu GNSS ve zaman bütünlüğü</h4>
  <ol>
    <li>Bir alıcı tek GNSS takımyıldızı yerine iki bağımsız takımyıldız ve yerel bir atomik saat kullanıyorsa, tek kaynaklı girişimde zaman bilgisi tamamen kesilmez.</li>
    <li>Bütünlük denetimi, ölçümler arasındaki tutarsızlığı (ör. ani sıçrama) algılayıp alarm üretir.</li>
    <li>Kritik altyapıda hedef, hatasız çalışmaktan çok hatayı zamanında ve güvenle tespit etmektir (fail-safe / fail-aware tasarım).</li>
  </ol>
</div>

<h3>Sık yapılan hata</h3>
<p><strong>“Eğitim amaçlı” içeriği operasyonel tarife dönüştürmek.</strong> Açık kaynaklı bir simülasyonu gerçek sistemlere uyarlamak, eşik ve parametreleri gerçek hedeflere göre kalibre etmek hem etik hem hukuki sınırı aşar. Dersin kapsam uyarısı dekoratif değildir: laboratuvarlardaki tüm modeller kurgusaldır ve gerçek tehdit kütüphanesi yerine geçmez.</p>

<div class="callout field">
  <strong>Sahadan not.</strong> Spektrumu korumak, onu kimin ne zaman kullanacağını düşünmekle başlar. Bir mühendis için doğru soru “bu sinyali nasıl daha güçlü yaparım?” kadar “bu yayın kimin hizmetini keser, bunu nasıl önlerim?” sorusudur. Teknik bilgi, hukuki çerçeve ve etik sorumluluk birlikte taşındığında elektronik harp bilgisi savunma ve farkındalık için gerçek bir değer üretir.
</div>
`;
