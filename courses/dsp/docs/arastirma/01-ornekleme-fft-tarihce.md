# Araştırma Notu 01 — Örnekleme, Fourier ve FFT’nin tarihsel-kavramsal temeli

## Fourier’den ayrık zamana
- Joseph Fourier, ısı denklemini çözmek için sıcaklık dağılımlarını sinüzoidal (trigonometrik) serilere açtı. 1807 tarihli ilk mémoire ve 1822’de yayımlanan *Théorie analytique de la chaleur*, “her yeterince düzenli fonksiyon sinüs ve kosinüslerin toplamıdır” fikrini matematiksel fiziğe yerleştirdi. Bugünkü Fourier dönüşümü, bu fikrin kompleks üstel tabanlı genellemesidir.
- Ayrık zamanlı sinyal işlemede karşılık gelen araç DTFT’dir: $X(e^{j\omega})=\sum_n x[n]e^{-j\omega n}$. Bilgisayarda sonsuz ve sürekli $\omega$ yerine sonlu $N$ örnek ve $N$ frekans kutusu kullanılır: DFT.

## Örnekleme teoreminin üç ayağı
1. **Nyquist (1928):** Bell Labs’te telgraf hatlarının saniyede taşıyabileceği bağımsız işaret sayısını inceledi. “Certain Topics in Telegraph Transmission Theory” (Trans. AIEE, 47) çalışması, bant sınırlı bir kanalda sembol hızının iki kat bant genişliğiyle sınırlı olduğunu gösterdi. Sık kullanılan $f_s>2f_m$ örnekleme ölçütü literatürde Nyquist ölçütü olarak anılır.
2. **Hartley (1928):** “Transmission of Information” (BSTJ 7) makalesinde bilgi miktarını logaritmayla ölçmeyi önerdi ve sınırlı zaman–bant çarpımının taşınabilecek sembol sayısını sınırladığını gösterdi. Shannon entropisi bu ölçüyü olasılık dağılımına genelleştirdi.
3. **Shannon (1948/1949):** “A Mathematical Theory of Communication” bilgiyi olasılıksal bir ölçüye kavuşturdu; “Communication in the Presence of Noise” (Proc. IRE, 1949) ise bant sınırlı sinyallerin örneklerden yeniden kurulmasını sinc enterpolasyonuyla kanıtladı. Whittaker (1915) ve Kotelnikov (1933) benzer sonuçları bağımsız olarak farklı bağlamlarda elde etmiştir.

## Örnekleme neden katlanma üretir?
İdeal örnekleme, sinyali dürtü treniyle çarpmaktır. Frekansta bu, spektrumun $f_s$ aralıklarla kopyalanmasına karşılık gelir: $X_s(f)=f_s\sum_k X(f-kf_s)$. Taban bant $[-f_s/2,f_s/2]$ dışına taşan her bileşen komşu kopyayla çakışır ve $f_{\text{alias}}=|f-kf_s|_{\min}$ frekansında görünür. Bu katlanma geri dönüşsüzdür; çözüm örneklemeden önce analog alçak geçiren filtre (anti-alias) ve yeterli örnekleme payıdır. Telefon sesi (300–3400 Hz) için 8 kHz seçilmesi, 4 kHz Nyquist sınırıyla 600 Hz geçiş payı bırakır (ITU-T G.711).

## DFT’den FFT’ye
- Doğrudan DFT hesabı $N^2$ karmaşık çarpma gerektirir. Cooley ve Tukey’in 1965 tarihli makalesi (“An Algorithm for the Machine Calculation of Complex Fourier Series”, Math. Comp. 19), $N$’i 2’nin kuvveti seçtiğimizde $\log_2 N$ aşamada her aşamada $N/2$ kelebekle $O(N\log_2 N)$ işlem yapan radix-2 algoritmayı popülerleştirdi. Benzer bir algoritmanın Gauss tarafından 1805’te kullanıldığı da bilinir.
- $N=1024$ için doğrudan DFT $1\,048\,576$ karmaşık çarpma; FFT $512$ kelebek × $10$ aşama = $5120$ kelebek (kelebek başına 1 karmaşık çarpma) → $204{,}8\times$ kazanç. Bu sıçrama sayısal spektrum analizini, OFDM’yi ve gerçek zamanlı radar işlemeyi mümkün kıldı.

## Pencereleme ve çözünürlük
- Sonlu kayıt, sonsuz sinyali dikdörtgen pencereyle çarpmaktır. Frekansta bu pencere spektrumuyla konvolüsyon demektir; ton kutuya (bin) tam oturmuyorsa sinc kuyrukları komşu kutulara sızar.
- Harris (1978, Proc. IEEE 66(1)) pencere özelliklerini sistematik karşılaştırdı: dikdörtgen ana lob 2 kutu / yan lob −13,3 dB; Hann 4 / −31,5 dB; Hamming 4 / −42,8 dB; Blackman 6 / −58,1 dB.
- Kutu aralığı $\Delta f=f_s/N=1/T$ pencere türünden bağımsızdır. Zero padding aynı DTFT’yi daha sık örnekler; tepe enterpolasyonunu iyileştirir ama gerçek çözünürlüğü artırmaz. İki yakın tonu ayırmak için kayıt süresini uzatmak gerekir.

## Kaynaklar
- Fourier (1822); Nyquist (1928), Trans. AIEE 47; Hartley (1928), BSTJ 7; Shannon (1948), BSTJ 27; Shannon (1949), Proc. IRE 37; Cooley & Tukey (1965), Math. Comp. 19; Harris (1978), Proc. IEEE 66(1); Oppenheim & Schafer (2010), Bölüm 4, 8–10; ITU-T G.711.
