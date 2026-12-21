export default String.raw`
<h3>EMC: uyumluluk bir tasarım hedefidir</h3>
<p>Elektromanyetik uyumluluk (EMC), bir elektronik ürünün hem kendi istemsiz emisyonlarını standart sınırların altında tutması hem de çevredeki elektromanyetik ortamda düzgün çalışabilmesidir. Akredite laboratuvar testi ürün olgunlaştıktan sonra yapılır; ancak sorunları erken yakalamak için geliştirme sürecinde ön uygunluk ölçümleri yapılır. Bu bölümde iletken ve yayılan emisyonların temel ölçüm düzeneklerini, limitleri ve belirsizliğin karara etkisini inceliyoruz.</p>

<div class="fcard">
  <span class="flabel">İLETKEN EMİSYONLAR VE LISN</span>
  <div class="fmath">$$V_{\text{dB}\mu\text{V}} = 20\log_{10}\!\left(\frac{V}{1\ \mu\text{V}}\right), \qquad P_{\text{dBm}} = 10\log_{10}\!\left(\frac{V^2/R}{1\ \text{mW}}\right)$$</div>
  <p>CISPR 32 Sınıf B şebeke terminali emisyon sınırları (QP): 0,15–0,5 MHz arasında 66→56 dBµV logaritmik doğrusal, 0,5–5 MHz arasında 56 dBµV, 5–30 MHz arasında 60 dBµV. AVG limitleri 10 dB daha düşüktür. 56 dBµV = 631 µV; 50 Ω üzerinde $P=(631\times10^{-6})^2/50 = 7{,}96\times10^{-9}\ \text{W} = -51{,}0\ \text{dBm}$.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 1: Limit çizgisi ve dBm karşılığı</h4>
  <ol>
    <li>0,15 MHz’te sınır 66 dBµV. Gerilim: $10^{66/20}\ \mu\text{V} = 1995\ \mu\text{V} \approx 2{,}00\ \text{mV}$.</li>
    <li>0,5 MHz’te sınır 56 dBµV → 631 µV. 0,15–0,5 MHz arasında limit logaritmik ölçekte doğrusal azalır: ondalık frekans oranı başına $10/\log_{10}(0{,}5/0{,}15) = 10/0{,}5229 = 19{,}1\ \text{dB/decade}$ eğim.</li>
    <li>56 dBµV’nin 50 Ω üzerindeki gücü $-51{,}0\ \text{dBm}$’dir; bu, spektrum analizöründe güç ölçeğiyle karşılaştırma yaparken kullanılır.</li>
    <li>LISN’in 50 µH ve 50 Ω elemanları, 150 kHz–30 MHz bandında cihazın gördüğü şebeke empedansını standart hale getirir ve gürültüyü alıcıya aktarır.</li>
  </ol>
</div>

<h3>Yayılan emisyonlar ve alan şiddeti</h3>
<p>30 MHz–1 GHz aralığında emisyonlar antenle havadaki elektrik alanı ölçülerek değerlendirilir. Uzak alanda izotropik bir kaynağın elektrik alan şiddeti, güç ve mesafeyle şu şekilde ilişkilidir:</p>

<div class="fcard">
  <span class="flabel">UZAK ALAN VE ANTEN FAKTÖRÜ</span>
  <div class="fmath">$$E = \frac{\sqrt{30\,P\,G}}{d}\ \left[\frac{\text{V}}{\text{m}}\right], \qquad E_{\text{dB}\mu\text{V/m}} = V_{\text{dB}\mu\text{V}} + \text{AF}_{\text{dB/m}} + \text{CL}_{\text{dB}}$$</div>
  <p>$P$ watt, $d$ metre, $G$ doğrusal kazançtır. 10 mW ($P=0{,}01\ \text{W}$), $G=1$ için $E=0{,}5477/d$: 3 m’de $0{,}183\ \text{V/m}=105{,}2\ \text{dB}\mu\text{V/m}$; 10 m’de $0{,}0548\ \text{V/m}=94{,}8\ \text{dB}\mu\text{V/m}$. Mesafe 3,33 katına çıkınca alan $20\log_{10}(3{,}33)=10{,}5\ \text{dB}$ azalır.</p>
</div>

<div class="worked">
  <h4>Çözümlü örnek 2: Anten faktörü ve ön uygunluk marjı</h4>
  <ol>
    <li>Alıcı 20,0 dBµV gösteriyor; anten faktörü 15,0 dB/m, kablo kaybı 2,0 dB.</li>
    <li>Elektrik alan şiddeti: $E = 20 + 15 + 2 = 37{,}0\ \text{dB}\mu\text{V/m}$.</li>
    <li>3 m ölçümünde Sınıf B sınırı (10 m’de 30/37 dBµV/m’den 3 m’ye +10,5 dB): 40,5 dBµV/m (30–230 MHz) veya 47,5 dBµV/m (230 MHz–1 GHz).</li>
    <li>40,5 dBµV/m sınırına marj: $40{,}5 - 37{,}0 = 3{,}5\ \text{dB}$. En az 6 dB ön uygunluk marjı hedefleniyorsa emisyonun 2,5 dB daha düşürülmesi gerekir ($37{,}0 + 6 = 43{,}0 > 40{,}5$).</li>
  </ol>
</div>

<h3>Saha testi ve ölçüm belirsizliği</h3>
<p>Saha ölçümlerinde izotropik alan probları farklı yönlerden gelen alanları toplar. Teslim seviyeleri ve insan maruziyeti değerlendirmelerinde tek nokta yerine birden çok noktada mekânsal ortalama veya RMS hesaplanır. Ölçüm sonucu; prob kalibrasyonu, alıcı belirsizliği, konumlandırma ve kablo kaybı gibi katkıları içeren genişletilmiş belirsizlikle birlikte raporlanır.</p>

<div class="worked">
  <h4>Çözümlü örnek 3: Mekânsal ortalama ve RMS</h4>
  <p>Beş noktada alan şiddeti ölçülüyor: 2,1 · 2,4 · 2,0 · 2,6 · 2,4 V/m.</p>
  <ol>
    <li>Aritmetik ortalama: $(2{,}1+2{,}4+2{,}0+2{,}6+2{,}4)/5 = 11{,}5/5 = 2{,}30\ \text{V/m}$.</li>
    <li>Kareler: $4{,}41 + 5{,}76 + 4{,}00 + 6{,}76 + 5{,}76 = 26{,}69$.</li>
    <li>Ortalama kare: $26{,}69/5 = 5{,}338$; RMS = $\sqrt{5{,}338} = 2{,}310\ \text{V/m}$.</li>
    <li>RMS, ortalamadan her zaman büyük veya eşittir (varyans nedeniyle). Genişletilmiş belirsizlik $U=1{,}4\ \text{dB}$ ($k=2$) ise karar verirken koruma bandı bırakılmalı; sınırın çok yakınındaki sonuçlar için ek ölçüm veya daha iyi prob gerekir.</li>
  </ol>
</div>

<div class="callout warn">
  <strong>Sık yapılan hata:</strong> Ön uygunluk ölçümünde tek bir tepe noktasına bakıp “limitin altında, sorun yok” demek. Gerçek akredite testte tarama hızı, bekleme süresi (dwell), dedektör tipi (QP/AVG), LISN’in konumu, kablo düzeni ve çevresel gürültü farklı olabilir. Ayrıca ölçülen değer limitin 3 dB altındaysa belirsizlik ve üretim dağılımı nedeniyle seri üretimde bazı birimler sınırı aşabilir; 6 dB marj hedefi bu riski azaltır.
</div>

<div class="callout field">
  <strong>Sahadan not:</strong> Bir güç kartının 30 MHz civarındaki yayılan emisyonu, DC-DC dönüştürücünün anahtarlama döngüsündeki toprak düzlemi yarığından kaynaklanıyordu. Yakın alan probuyla yapılan haritalamada en yüksek H-alanı tam bu yarıkta görüldü. Yarık köprülendi ve dönüştürücünün giriş/çıkış süzgeçleri yeniden yerleştirildi; 30 MHz tepesi 11 dB düştü. Pahalı bir odaya girmeden önce PCB üzerinde doğru yeri bulmak süreci kısaltır.
</div>

<div class="key-grid">
  <div><strong>LISN</strong><span>150 kHz–30 MHz iletken emisyon; 50 µH ∥ 50 Ω ile standart empedans.</span></div>
  <div><strong>Sınıf B</strong><span>QP: 66→56, 56, 60 dBµV; 56 dBµV = 631 µV = −51,0 dBm.</span></div>
  <div><strong>Alan</strong><span>E = √(30PG)/d; 10 mW · 3 m → 0,183 V/m = 105,2 dBµV/m.</span></div>
  <div><strong>Anten faktörü</strong><span>E = V + AF + CL; 20 + 15 + 2 = 37 dBµV/m, marj 3,5 dB.</span></div>
</div>
`;
