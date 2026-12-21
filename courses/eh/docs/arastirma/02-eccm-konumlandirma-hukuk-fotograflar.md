# Araştırma Notu 02 — ECCM, Konumlandırma, Tanıma, Simülasyon, Hukuk ve Fotoğraflar

**Kapsam:** Bölüm 06–12 · **Son güncelleme:** Aralık 2026 · **Kapsam sınırı:** Yalnızca açık literatür, eğitim ve farkındalık. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi yoktur; tüm sayısal örnekler ve RWR yayıcıları kurgusaldır.

## 1. ECCM — Frekans ve Zaman

- **Frekans atlama:** Kanaldan kalma süresi $T_d = 1/R_h$. Takip edici karıştırıcının algılama+yerleşme süresi $t_{acq}$ ise karıştırılan zaman oranı $f_{jam} = \max(0, 1 - t_{acq}/T_d)$. Örnek: 500 hop/s ($T_d=2$ ms) ve $t_{acq}=0{,}4$ ms → %80; 2500 hop/s’de $T_d=t_{acq}$ → %0. Kritik hop hızı $1/t_{acq}=2500$ hop/s.
- **Baraj cezası:** Anlık sinyal bandı $B_s$ (BPSK’da ≈ sembol hızı), atlama bandı $B_H$; tam barajda ceza $10\log_{10}(B_s/B_H)$. 20 kHz / 100 MHz → −36,99 dB. Kısmi bantta hem isabet olasılığı hem kanal içi güç yoğunluğu ödünleşir.
- **Darbe sıkıştırma:** LFM/chirp veya Barker faz kodu; sıkıştırma oranı $B\tau$, kazanç $10\log_{10}(B\tau)$. 40 µs × 5 MHz = 200 → 23,01 dB; menzil çözünürlüğü $\Delta R = c/(2B)$ (5 MHz → 29,98 m). Barker(13) düşük otokorelasyon yan loblarına sahip klasik ikili dizidir.
- **PRF ajilitesi:** Sabit PRI öğrenilebilir; kademeleme (stagger) ve jitter aldatıcı tekrarlayıcının gelecek darbeyi tahminini zorlaştırır. Öncü kenar takibi ve PRF sınırlaması RGPO’ya karşı kullanılır.
- **LPI:** Düşük tepe gücü, geniş bant, yüksek görev çevrimi (FMCW, kodlu sürekli dalga). Enerji geniş zaman-frekans alanına yayıldığı için pasif alıcının gürültü tabanına yaklaşır; radar kendi işleme kazancıyla kazandığı için LPI avantajı alıcı tarafında uzun gözlem ve uyumlu işlemeyle azaltılabilir.
- **EMCON:** Yayın disiplini; gereksiz yayın yapmamak pasif tespit riskini azaltır.

**BPSK + karıştırma modeli (lab 03):** Etkin $E_b/(N_0+J_0) = 1/[1/(E_b/N_0)+J/S]$, $P_b=\frac{1}{2}\operatorname{erfc}\sqrt{E_b/(N_0+J_0)}$. Kısmen karıştırılan periyotta ortalama BER, temiz ve karışmış BER’in zaman oranıyla ağırlıklı ortalamasıdır. 10 dB temiz $E_b/N_0$ için $P_b\approx3{,}87\times10^{-6}$ (Abramowitz–Stegun erfc yaklaşımıyla doğrulandı).

## 2. ECCM — Uzay ve Polarizasyon

- **Dizi faktörü:** $N$ eşit aralıklı eleman, aralık $d$, geliş açısı $\theta$, yönlendirme $\theta_0$ için normalize $AF(\theta)$. Geniş kenarda yarım güç hüzme genişliği yaklaşık $50{,}8°/N$ (16 eleman → ≈3,2°, 32 → ≈1,6°).
- **SLB (Sidelobe Blanking):** Ana kanal $\Sigma$ ve düşük kazançlı yardımcı anten karşılaştırılır; yardımcı kanal ana kanaldan güçlüyse sinyal yan hüzmedendir ve işleme alınmaz.
- **SLC (Sidelobe Canceller):** Yardımcı anten sinyalleri uyarlanabilir ağırlıklarla çıkarılır; ideal iptal avantajı $10\log_{10}(1/(1-\rho^2))$ ($\rho=0{,}99$ → ≈17 dB; $\rho=0{,}999$ → ≈27 dB).
- **Adaptif hüzmeleme / null:** Karıştırıcı yönünde desen çukuru; LCMV/SMI $w = R^{-1}a(\theta_0)/[a^H(\theta_0)R^{-1}a(\theta_0)]$. Sınırlar: kestirim gecikmesi, kalibrasyon hataları, hızlı hareket eden kaynaklar, hedefe çok yakın karıştırıcı.
- **Monopulse:** Toplam ($\Sigma$) ve fark ($\Delta$) kanalları tek darbede karşılaştırılır; açı hatası $\Delta/\Sigma$, sıfır geçişi hedef merkezi. Aldatma direnci yüksektir; çoklu darbe tutarlılığı ve polarizasyon çeşitlemesi ek koruma sağlar.
- **Polarizasyon:** Doğrusal, dairesel, eliptik; faz farkı $\Delta\varphi = 2\pi(d/\lambda)\sin\theta$ interferometride olduğu gibi dizi/polarizasyon analizinde de kullanılır. Chaff dipollerinin ortalama RCS’i doğrusal polarizasyonda ≈0,17λ², daireselde ≈0,11λ² (≈1,9 dB fark). Çapraz polarizasyon ayrımı (XPI) 25 dB ise sızan ortogonal güç −25 dB’dir.

## 3. Pasif Konumlandırma — AOA, TDOA, FDOA

- **AOA / interferometri:** $\Delta\varphi = 2\pi(d/\lambda)\sin\theta$. $d$ büyüdükçe çözünürlük artar; $d>\lambda/2$ olduğunda faz sarımı nedeniyle gratür lobları (çoklu çözüm) doğar. Çoklu taban (kısa + uzun anten çifti) belirsizliği çözer.
- **TDOA:** Yol farkı $\Delta d = c\Delta t$; sabit fark eğrisi hiperbol ($a=|\Delta d|/2$, $b=\sqrt{c_0^2-a^2}$). 2B konum için en az 3 sensör (iki bağımsız hiperbol) gerekir. $1\ \text{ns}$ saat hatası ≈ 30 cm yol farkı; 100 ns → 29,98 m. 15 km yol farkı → 50.034,6 µs (≈50,0 ms).
- **FDOA:** $\Delta f = f_{d,i}-f_{d,0}$; pasif gözlemde $f_d=-v_r/\lambda$. 10 GHz’de 10 m/s radyal hız farkı ≈333,56 Hz. Yayıcı ve sensörler durgunsa FDOA sıfırdır.
- **Birleşik kestirim ve hata elipsi:** Ölçüm vektörü $h(x,y)$, Jacobian $J$, ağırlık $W$; Fisher bilgi $F=J^TWJ$, kovaryans $\Sigma=F^{-1}$. Özdeğerlerden yarı eksenler; %95 güven için 2 serbestlik dereceli $\chi^2_{0.95}=5{,}991$ → ölçek $\sqrt{5{,}991}=2{,}4477$. Kötü geometri (sensörler tek hat) GDOP’u büyütür. Lab 04’te 4 sensörlü dörtgen varsayılanıyla 100 ns σ_t’de %95 elips ≈57 m; FDOA eklenince elips belirgin biçimde küçülür; sensörler sürüklenebilir.

## 4. Tanıma, Öğrenme ve Simülasyon

- **PDW ve deinterleaving:** TOA, RF, PW, PRI/PRF, AOA, genlik alanları; kaynak gruplama PRI/RF/yön tutarlılığıyla yapılır.
- **Kural tabanlı vs öğrenen modeller:** Kurallar şeffaf ama ölçüm kaymasına kırılgan; ML esnek ama veri kalitesine bağlı. Aşırı öğrenme, dağılım dışı (OOD) örnekler, güven kalibrasyonu ve insan denetimi kritik başlıklardır.
- **Değerlendirme:** Karışıklık matrisi (örnek 3 sınıf, 300 test: doğruluk %81,3; B sınıfı geri çağırma %74); güven kalibrasyonu; entropi $H(p)=-\sum p_i\log_2 p_i$ ile belirsizlik/ret.
- **Monte Carlo:** Standart hata $s/\sqrt{n}$; %95 GA $\bar X \pm 1{,}96 s/\sqrt{n}$. 1000 koşu, $s=4$ km → yarı genişlik 0,248 km; aynı hassasiyet için 4× koşu gerekir. Yüzdelik dilimler kuyruk riskini gösterir.
- **Doğrulama (verification) / geçerlik (validation):** Birim testleri, korunum ve sınır kontrolleri; açık veriyle karşılaştırma, geçersizlik aralıklarının yazılması. Tornado duyarlılık grafiği parametre etkilerini sıralar.
- **Kampanya analizi:** Zaman çizelgesi üzerinde sorti, spektrum yönetimi, lojistik ve tehdit yeniden konuşlanması; görev başarısı, hayatta kalma, spektrum erişimi, maliyet/yan etki gibi çoklu MOE. Ders içindeki tüm kampanya eğrileri sentetik öğretim verisidir.

## 5. Platformlar ve Sivil Dayanıklılık

- Hava: kendini koruma (RWR + karıştırıcı + chaff/flare), elektronik taarruz uçağı, AEW&C; kısıtlar güç–ağırlık–ısı–bant dengesi (ör. 400 W RF çıkış, %30 verim → 1333 W DC, 933 W atık ısı).
- Deniz: direkte ESM, faz dizili radar, chaff/decoy lançerleri; güçlü yüzey yankısı ve çok yollu yansıma.
- Kara: tepe radarları, seyyar ESM/karşı önlem araçları, komuta düğümü; ağ bağlantısı ve zaman senkronizasyonu.
- Uzay: geniş görüş alanı, pasif dinleme, GNSS. GNSS sinyali yeryüzüne çok zayıf ulaşır; sivil havacılık, denizcilik, elektrik şebekesi ve finans zaman damgaları için dayanıklı PNT (çoklu uydu, yerel zaman, bütünlük denetimi, yedek sensör) önemlidir.
- Ufuk çizgisi yaklaşımı: $d_{km}\approx4{,}12\sqrt{h}$ (4/3 Dünya kırılma modeli); 10 km → ≈412 km, 10 m → ≈13 km.

## 6. Hukuk ve Etik (Kavramsal Çerçeve, Hukuki Tavsiye Değil)

- **Çatışma hukuku (LOAC):** ayırt etme (siviller/sivil nesneler), orantılılık (sivil zarar askeri avantajla orantılı), önlem ilkeleri.
- **ITU Radyo Düzenlemeleri:** spektrum tahsisi, zararlı girişim yasağı, sivil havacılık/denizcilik/acil hizmetlerin korunması.
- **Ulusal mevzuat:** izinsiz yayın/girişim yaptırımları; barış zamanında GNSS karıştırma birçok ülkede suçtur.
- **Uzay/hava:** Dış Uzay Antlaşması (1967) barışçıl kullanım ilkeleri; Chicago Sözleşmesi (1944) sivil havacılık güvenliği.
- **Etik:** çift kullanım, sivil zarar farkındalığı, eğitim–operasyon sınırı, sorumlu paylaşım, otonom sistemlerde insan denetimi, açıklanabilirlik ve hesap verebilirlik.
- **Kapsam sınırı:** Ders yalnızca açık literatür ve farkındalık sunar; operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi içermez.

## 7. Fotoğraf Araştırması ve Lisans Doğrulaması

Fotoğraflar Wikimedia Commons API üzerinden `scripts/fetch_images.py` ile indirildi; `extmetadata` alanlarından yazar, lisans ve Commons sayfa URL’si çekilerek `public/img/history/_downloads.json` dosyasına kaydedildi. Yalnızca Public Domain, CC0, CC BY ve CC BY-SA lisanslı dosyalar seçildi; NC/ND lisanslılar elendi.

| Grup | Dosya(lar) | Lisans özeti | Kullanım |
|------|------------|--------------|----------|
| Chain Home / Watson-Watt | `chain-home-mast.webp`, `chain-home-rye.webp`, `watson-watt.webp` | CC BY-SA 2.0 (J. Hannan-Briggs, Peter Facey); PD | Bölüm 00, tarihçe 1935 |
| İkinci Dünya Savaşı operasyon/ekran | `waaf-operations-room.webp`, `waaf-plotter.webp`, `lancaster-window.webp` | PD (RAF resmi fotoğrafçıları / IWM CH serisi) | Bölüm 00, 05, tarihçe 1940–45 |
| Window örnekleri | `raf-window.webp` | CC0 (Colonel spomsz) | Tarihçe 1943–45 |
| Soğuk Savaş göstergeleri / radar | `spo15-rwr.webp` (CC0), `apg63-radar.webp` (CC0), `signal-generator.webp` (PD) | CC0 / PD | Bölüm 01, tarihçe 1960–70 |
| Modern sensör/test | `spectrum-analyzer.webp` (CC BY-SA 4.0), `spy1-antenna.webp` (CC BY-SA 4.0), `uttam-aesa.webp` (CC BY-SA 2.0) | CC BY-SA | Bölüm 01, 07, tarihçe |
| Platformlar | `e3-sentry.webp` (PD USAF), `ea6b-prowlers.webp` (PD USN), `ea18g-sunrise.webp` (PD USN), `arleigh-burke.webp` (PD USN), `f16-flares.webp` (PD DoD), `dmsp-satellite.webp` (PD USSF) | PD | Bölüm 03, 05, 11, tarihçe |

Toplam 19 fotoğraf WebP olarak kaydedildi (genişlik ≤1400 px, dosya boyutu ≤180 KB). Ayrıntılı lisans/atıf tablosu `docs/KAYNAKCA.md` §3’tedir. Tarihçe 15 durağının tamamı gerçek fotoğraf kullanır.

## 8. Doğrulama Özeti

`scripts/verify-numbers.mjs` bu iki nottaki tüm örnek sayıları (radar denklemi, J/S, yakma menzili, RCS, chaff, DRFM/SQNR, atlama/BER, ESM/TDOA/FDOA, Monte Carlo, içerik bütünlüğü) otomatik olarak kontrol eder. Ders içeriği ile lab formülleri aynı denklemleri kullanır; anlatım, derinleşme, canvas ve lab değerleri arasında çelişki bulunmamaktadır.
