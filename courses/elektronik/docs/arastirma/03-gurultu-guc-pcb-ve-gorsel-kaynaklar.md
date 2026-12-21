# Araştırma Notu 03 — Gürültü, Güç Kaynağı, PCB ve Görsel Kaynaklar (Bölüm 10–12)

> **Kapsam:** Termal gürültü, SNR, bozulma, CMRR/PSRR, toprak döngüsü, doğrusal ve anahtarlamalı güç kaynakları, breadboard/lehim/PCB/termal/ölçüm ve Wikimedia Commons fotoğraf arşivi.
> **Yöntem:** Fiziksel bağıntılar ve sayısal örnekler `scripts/verify-numbers.mjs` içindeki kontrollerle, fotoğraf lisansları Commons API meta verisiyle (`public/img/history/_downloads.json`) doğrulandı.

## 1. Doğrulanmış Bilgi Paketi

### 1.1 Gürültü
- Termal (Johnson–Nyquist) gürültü: $v_n=\sqrt{4kTRB}$ (k = 1,380649×10⁻²³ J/K). 10 kΩ, 20 kHz bant, 300 K → yaklaşık **1,82 µV rms**; 1 kΩ aynı bantta ≈0,576 µV. Gürültü bant genişliğinin kareköküyle artar; kaynak direnciyle doğru orantılıdır.
- Shot gürültüsü: $i_n=\sqrt{2qI B}$ (DC akım taşıyan eklemlerde); 1/f (flicker) gürültüsü düşük frekansta baskındır ve köşe frekansı cihaza göre değişir.
- SNR: $SNR_{dB}=20\log_{10}(V_{sinyal,rms}/V_{gürültü,rms})$. 1 V rms sinyal, 1 mV rms gürültü → 60 dB. Ortalama: $N$ bağımsız ölçümün ortalaması gürültüyü $\sqrt N$ kat azaltır (4 ölçüm → 6 dB kazanç).
- Gürültü bütçesi: kaynak direnci, direnç gürültüsü, yükselteç giriş gerilim/akım gürültüsü ve ADC gürültüsü karelerinin toplamının karekökü (RSS) alınır. Bant genişliğini gereksiz açmak gürültüyü doğrudan artırır.
- Bozulma: harmonikler $THD=\sqrt{\sum_{n\ge2}V_n^2}/V_1$; THD+N toplam harmonik + gürültü oranıdır. İdeal N-bit ADC: $SQNR\approx6{,}02N+1{,}76\ \text{dB}$; 12 bit → 74 dB, 16 bit → 98 dB. 60 dB SNR ≈ 9,67 ENOB (efektif bit sayısı) — sahne ch10-s3'teki 9,67 bit değeri buradan gelir.
- CMRR: $CMRR=20\log_{10}(A_d/A_{cm})$; PSRR besleme dalgalanmasının çıkışa sızmasını ölçer (dB, genellikle frekansla düşer).
- Toprak döngüsü: 1 A, 50 Hz dönüş akımı 0,1 Ω ortak toprak yolundan geçerse 100 mV hum oluşur. Çözüm: yıldız topraklama, tek nokta referansı, diferansiyel ölçüm, izolasyon (optokuplör/dijital izolatör).

### 1.2 Güç kaynağı ve regülasyon
- Hat trafosu: $V_{rms,sek}=V_{primer}\cdot N_2/N_1$; köprü doğrultucu tepe çıkışı $V_p=\sqrt2V_{rms}-2V_D$. 12 Vrms sekonder → $V_p=16{,}97-1{,}4=15{,}57\ \text{V}$; tam dalga dalgalanma frekansı 100 Hz.
- Kondansatör filtresi (ders örneği): 2200 µF, $R_L=100\ \Omega$, 100 Hz, $V_p=15{,}57\ \text{V}$ → $V_{dc}\approx V_p/(1+1/(2R_Lf_rC))\approx15{,}22\ \text{V}$; tepe-tepe dalgalanma $V_r\approx V_{dc}/(R_Lf_rC)\approx\mathbf{0{,}692\ \text{V}_{pp}}$. (Dikkat: 0,346 V yarım dalgalanmadır; tepe-tepe değer 0,692 V'dur. Bu düzeltme ch11 veri, anlatı, derinleşme, lab ve doğrulama betiğine işlenmiştir.)
- Lineer regülatör (7805): $P_{kayıp}=(V_{in}-V_{out})I_{out}+V_{in}I_Q$. 12 V → 5 V, 0,5 A → 3,5 W; $\theta_{JA}=50\ ^\circ\text{C/W}$ ile sıcaklık artışı 175 °C (soğutucu zorunlu). 7,5 V → 5 V, 0,5 A → 1,25 W, 62,5 °C artış (uygun bakır alanla mümkün). Verim $V_{out}/V_{in}$: 5/12 ≈ %42, 5/7,5 ≈ %67.
- LDO: düşük drop-out (ör. 0,3–1,2 V), düşük çıkış gürültüsü; giriş–çıkış farkı küçükken verim yüksektir (3,3 V → 3,0 V'ta %91). Anahtarlamalı dönüştürücüler (buck/boost) %85–95 verim sunar ama anahtarlama gürültüsü ve EMI üretir.
- Buck: $D=V_{out}/V_{in}$ (sürekli iletim, ideal); 12 V → 5 V için D=0,417. Boost: $D=1-V_{in}/V_{out}$; 5 V → 12 V için D=0,583. Kayıplar: iletim $I^2R_{DS(on)}$, anahtarlama (gerilim×akım geçişi), bobin çekirdek kaybı; 200–600 kHz tipik denge.
- Güvenlik: şebekeye doğrudan bağlı devrelerde yalıtım, kaçak akım, creepage/clearance IEC 60950-1 / IEC 62368-1 kapsamındadır; harmonik akım IEC 61000-3-2, EMC emisyonu EN 55032 / IEC 61000-6-3. Ders içeriği teoriktir; yüksek gerilim özel yetki ve ekipman gerektirir.

### 1.3 Breadboard'dan PCB'ye
- Breadboard: 2,54 mm (0,1 inç) adım; şeritler 5 delikli, orta oluk DIP entegreleri içindir. Yüksek frekans ve yüksek akımda parazitik kapasite/indüktans ve gevşek temas sorun olur; 20 MHz üstü sinyaller ve anahtarlamalı güç katları için PCB tercih edilir.
- Lehimleme: Sn63Pb37 ötektik erime 183 °C; kurşunsuz SAC305 (Sn96,5Ag3Cu0,5) ≈217–220 °C. İyi lehim parlak/konik menisküs, ıslanma ve 2–4 s ısıtma gerektirir; soğuk lehim mat, topaklı ve güvenilmezdir. Flux temizliği ve ESD önlemleri (bileklik, topraklı havya) standarttır.
- Decoupling: her IC'nin besleme pininin yanına 100 nF seramik + toplu (bulk) 10–100 µF elektrolitik; hedef besleme empedansı geniş bantta düşük tutmak. Kondansatörün ESL/ESR'si ve via endüktansı yüksek frekansta baskındır.
- PCB: katman yığını, 50 Ω kontrollü empedans, diferansiyel çiftler, dönüş yolu (ground plane) kesintisizliği, yıldız topraklama, iz kalınlığı/akım taşıma (IPC-2221), creepage/clearance. Kelvin (4 telli) ölçüm: 10 mΩ shunt üzerinde 1 A → 10 mV; güç yolu ve duyum yolu ayrıdır.
- Termal: $T_j=T_a+P_D\theta_{JA}$. 2 W kayıp, $\theta_{JA}$ 50 → 25 °C/W iyileştirmesi sıcaklık artışını 100 °C'den 50 °C'ye indirir. Bakır alan, termal via ve hava akışı $\theta_{JA}$'yı düşürür.
- Ölçüm: multimetre DC/direnç için; osiloskop dalga şekli/kenar için. 10× prob ≈10 MΩ ∥ ~12 pF; 1× prob daha yüksek kapasite ve daha düşük bant genişliği. En kısa kenar süresi $t_r\approx0{,}35/BW$; 100 MHz → 3,5 ns. Toprak krokodili uzun olursa halka endüktansı ringing üretir; yaylı toprak ucu kullanılır.
- Hata avı sistematik: besleme gerilimleri → DC önyargı → süreklilik/kısa devre → sinyal yolu → termal/EMC. Sık nedenler: ters bağlı diyot/elektrolitik, eksik ortak toprak, yüksüz/yanlış referans, doyum, osilasyon (decoupling/prob), soğuk lehim.

## 2. Fotoğraf Arşivi ve Lisans Notları
- 21 Wikimedia Commons fotoğrafı `public/img/history/` altında WebP olarak (tümü ≤180 KB) indirildi; metadata `_downloads.json` içinde, tam tablo `docs/KAYNAKCA.md`'de.
- Lisans dağılımı: Public Domain (9), CC0 (2), CC BY 2.0/3.0 (4), CC BY-SA 2.0/3.0/4.0 (6). NC veya ND lisanslı dosya kullanılmadı.
- Sahnelerde kullanılanlar: Volta yığını (ch00), elektrolitik kondansatörler (ch02), Fleming valfi (ch03), Bardeen–Brattain–Shockley ve ilk transistör replikası (ch04), Tektronix 465 (ch06), μA741 (ch08), tezgâh güç kaynağı (ch11), breadboard + havya + PCB (ch12). Tarihçe 16 durağın 14'ünde fotoğraf, 2'sinde özgün teknik illüstrasyon vardır.
- Tarihçe sırası: Volta (1800) → Ohm (1827) → Faraday (1831) → Kirchhoff (1845) → Edison (1883) → Fleming (1904) → De Forest Audion (1906) → Bardeen & Brattain (1947) → Shockley (1948) → Kilby (1958) → Noyce (1959) → μA741 (1968) → Tektronix 465 (1972) → 7805 lineer regülatör (1970'ler) → MOSFET/CMOS ölçeklenmesi → modern SMD/PCB pratiği.
- CC BY ve CC BY-SA görsellerinde yazar ve lisans atfı sahne köşesinde/tarihçe kartında korunur; türev kullanımda aynı lisans ve atıf zinciri sürdürülür.

## 3. Kaynaklar
- H. Ott, *Electromagnetic Compatibility Engineering* — toprak, kablolama, gürültü.
- TI SLVA477, SLVA057 (buck/boost), SLOA082 (gürültü), SBOA092; Analog Devices MT-048, MT-049 (op-amp gürültüsü).
- IEC 61000-6-3, EN 55032/55035, IEC 61000-3-2 (EMC/emisyon); IEC 60950-1 / IEC 62368-1 (güvenlik); IPC-2221 (PCB tasarımı).
- Tektronix, *XYZs of Oscilloscopes*; probe yükleme ve bant genişliği notları.
- Wikimedia Commons API (`action=query&prop=imageinfo&iiprop=url|extmetadata`) — indirme tarihi ve lisans doğrulaması `_downloads.json` içinde.
