# Araştırma Notu 04 — Sentez, STA, Kart Üzerinde, Araç Zinciri ve Fotoğraf/Lisans İncelemesi

> **Kapsam:** Bölüm 12 (Sentez, STA ve Kart Üzerinde), tarihçe durakları, Wikimedia Commons fotoğraf seçimi · **Derleme:** 21 Aralık 2026
> **Yöntem:** AMD/Xilinx 7 serisi kılavuzları (UG901, UG906, UG908, UG949, DS181), Digilent Basys 3 referans kılavuzu ve Wikimedia Commons API lisans üst verisi incelendi. Sayısal örnekler `scripts/verify-numbers.mjs` ile doğrulandı.

## 1. Doğrulanmış Bilgi Paketi

### 1.1 RTL'den bit akışına derleme hattı

| Aşama | Girdi | Çıktı | Ana ölçüt |
|---|---|---|---|
| Elaborasyon | HDL kaynak + parametreler | Genel netlist | Hiyerarşi, genişlik uyarıları |
| Sentez | Netlist + hedef parça | Teknolojiye eşlenmiş netlist (LUT6, FDRE, RAMB36E1, DSP48E1) | LUT/FF/BRAM/DSP sayısı |
| Yerleştirme | Netlist + kısıtlar | Fiziksel konumlar | Yoğunluk, kablolama tıkanıklığı |
| Yönlendirme | Yerleşim + bağlantılar | Açılan anahtarlar, yollar | Gecikme, DRC |
| STA | Yönlendirilmiş tasarım + kısıt | Zamanlama raporu | WNS/TNS, hold |
| Bit akışı | Yönlendirilmiş tasarım | `.bit` | — |

- Sentez sabitleri yayar, mantığı sadeleştirir ve kaynakları eşler; ancak sentez sonucu fiziksel gecikmeyi bilmez. Yerleştirme-yönlendirme sonrası gerçek yönlendirme gecikmeleriyle STAT yapılır.
- Kısıt dosyası (XDC): `create_clock` (saat periyodu), `set_input_delay` / `set_output_delay` (giriş/çıkış gecikmeleri), `PACKAGE_PIN` ve `IOSTANDARD` (pin konumu ve elektriksel standart). Kısıt yoksa araç yalnızca alanı en aza indirir; zamanlama raporu ve pin ataması anlamsız olur.

### 1.2 Statik zamanlama analizi (STA)
- Kurulum: $\text{slack}_{su} = T_{clk} - (t_{cq} + t_{comb,max} + t_{setup} + t_{skew})$; tutma: $\text{slack}_{h} = t_{cq,min} + t_{comb,min} - t_{hold} - t_{skew}$.
- **WNS** (Worst Negative Slack): tüm kurulum yollarının en küçük slack'i. WNS ≥ 0 ise kısıt sağlanır. **TNS** (Total Negative Slack): negatif slack'lerin toplamı. Hold için WHS/THS.
- Çözümlü örnek 1: 100 MHz kısıtta ($T=10$ ns) varış 10,312 ns → WNS = −0,312 ns, $F_{max}=1/10{,}312\ \text{ns}=96{,}98$ MHz. Bir LUT seviyesi sadeleşip 0,5 ns kazanılırsa varış 9,812 ns, slack $+0{,}188$ ns, $F_{max}=1/(10-0{,}188)\ \text{ns}=101{,}9$ MHz. Alternatif: yolu ikiye bölüp araya yazmaç koymak (varış ~5,5 ns + 0,4 ns yazmaç ≈ 5,9 ns, slack ~+4,1 ns, +1 çevrim gecikme).
- Çözümlü örnek 2 (hold): $t_{cq,min}=0{,}6$, $t_{comb,min}=0{,}1$, $t_{hold}=0{,}5$, skew $=+0{,}25$ ns → varış 0,7 ns, gereken 0,75 ns, slack −0,05 ns. Çözüm: hızlı yola 0,25 ns yapay tampon gecikmesi → slack +0,20 ns. **Tutma ihlali saat periyodu düşürülerek düzeltilemez.**
- Çoklu saat alanları: `set_clock_groups -asynchronous` veya `set_max_delay -datapath_only`; senkron olmayan yollar STA'da yanlış kapatılabilir ya da yanlışlıkla kısıtlanır. CDC senkronizatörü (2-FF) RTL'de doğru kurulmalı, kısıt bunu telafi etmez.
- Örnek tasarım: 100 MHz osilatörden 1,49 Hz LED kalp atışı. $q[25]$ her $2^{25}=33\,554\,432$ çevrimde bir çevrilir: yarım periyot $33\,554\,432\times10\ \text{ns}=0{,}33554$ s, tam periyot 0,67109 s, $f=1{,}4901$ Hz. 26 bit sayaç 0…67 108 863 arasında sayar ($2^{26}$ durum).

### 1.3 ILA — çipin içine osilaskop
- ILA (Integrated Logic Analyzer), iç sinyalleri gerçek saat hızında örnekleyip blok RAM'de depolayan ve JTAG üzerinden bilgisayara aktaran hata ayıklama çekirdeğidir. Tipik yapılandırma: 1024 örnek derinliği, 8–16 prob, 1–3 tetikleme koşulu.
- Örnek tetikleme: `state == 2'd3 && valid && ready`. Tetik öncesi/sonrası örnekler pencere olarak yakalanır (örnekleme saati tasarımın saati ya da serbest çalışan bir debug saati olabilir).
- Maliyet: 1024 × 16 bit ≈ 16 Kb (bir 36 Kb BRAM'in yarısı) + karşılaştırıcı mantık. Bu yüzden yalnızca şüpheli sinyaller seçilir. ILA, sentez/yerleştirme sonrası netlist'e eklenir; sinyal adları optimizasyonla kaybolabilir (`MARK_DEBUG` veya `(* keep = "true" *)`).

### 1.4 Basys 3 üzerinde ilk ışık
- Basys 3: Artix-7 **XC7A35T-1CPG236C**; 100 MHz osilatör (W5), 16 kaydırma anahtarı, 16 LED, 4 haneli 7-segment, 5 buton, USB-UART (FT2232HQ), VGA, Pmod bağlantıları; programlama USB-JTAG üzerinden.
- XC7A35T kaynakları (DS181): ~33.280 mantık hücresi, 20.800 LUT6, 41.600 FF, 50 adet 36 Kb BRAM (1.800 Kb), 90 DSP48E1, 5 CMT, ~106 kullanıcı I/O.
- İlk proje akışı: (1) LED-sayaç RTL'i yaz; (2) XDC'de `create_clock` 100 MHz ve LED/clock pinlerini ata; (3) sentez + yerleştirme-yönlendirme; (4) STA raporunu oku (WNS ≥ 0); (5) bit akışını üret ve USB-JTAG ile yükle. LED'in 1,49 Hz'de yanıp sönmesi beklenir.
- Sık hata: "Sentez geçti, simülasyon geçti, kartta çalışır" varsayımı. Pin ataması, I/O standardı (3,3 V LVCMOS), saat kaynağı, reset davranışı ve dış cihaz zamanlaması yalnızca kartta görülür. WNS pozitif olsa bile giriş/çıkış gecikmeleri kısıtlanmamışsa dış dünya ile zamanlama garanti edilmez.

### 1.5 Araç zincirleri
- Ticari: AMD/Xilinx **Vivado** (sentez, implementation, STA, ILA, bit akışı), Intel/Altera **Quartus**, Lattice Radiant/Diamond, Gowin EDA.
- Açık kaynak: **Yosys** (sentez, `synth_xilinx`, `synth_gowin`, `synth_ice40`), **nextpnr** (yerleştirme-yönlendirme: ice40, ECP5, Nexus, Gowin, Xilinx 7 denemeleri), **Project IceStorm/Trellis**, **Icarus Verilog** ve **Verilator** (simülasyon), **cocotb** (Python doğrulama), **OpenSTA** (STA), **SkyWater PDK** (açık kaynak ASIC akışı).
- FPGA öğrenme eğrisi için düşük maliyetli kartlar: Tang Nano 9K (Gowin GW1NR-9, ~10–20 $), iCE40 kartları, diğer RISC-V/FPGA geliştirme kartları. Açık araç zinciri + açık komut seti (RISC-V) birlikte öğrenmeyi ücretsiz kılar.

### 1.6 Tarihçe durakları ve fotoğraf/lisans incelemesi
- 16 duraklı zaman çizelgesi: röle → vakum tüpü (1904) → ENIAC (1946) → transistör (1947) → TTL/MSI (1960'lar) → PAL/PLA/GAL (1970'ler) → Intel 4004 (1971, açık kılıf) → 4004 maske düzeni (1971) → Xilinx XC2064 (1985) → Altera ACEX (2000'ler) → Zynq-7000/ZedBoard (2012) → Enclustra ekosistem (2014) → SiFive HiFive1 (2016) → GD32VF103/Longan Nano (2019) → LicheeRV Dock (2021) → Tang Nano 9K (2022–2026).
- Tüm 16 durak gerçek fotoğrafla eşleşir; her fotoğraf Wikimedia Commons API üzerinden indirilmiş, WebP (500–1100 px, ≤ 170 KB) olarak kaydedilmiş ve `_downloads.json` ile `docs/KAYNAKCA.md`'ye lisans/atıf bilgisiyle işlenmiştir.
- Lisans dağılımı: CC0 (7), Public domain (2), CC BY-SA 2.0 fr (1), CC BY-SA 2.0 (1), CC BY-SA 3.0 (1), CC BY-SA 4.0 (3), CC BY 4.0 (1). Ticari kullanıma kapalı NC/ND lisanslı dosya yoktur.
- İnceleme notları: `fpga-module.webp` bir FPGA çipi değil, Enclustra'nın fuar standındaki sistem modülü sergisidir ve "FPGA ekosistemi: modüller ve açık kaynak akışlar" başlığıyla sunulur. `xc2018.webp`, 1985'teki ilk ticari FPGA XC2064'ün aynı aileden (XC2018) temsilcisidir; alt metinde bu belirtilir. `intel4004-layout.webp` 1971 geliştirme maske düzeninin CC0 türevidir. `relay.webp` 1985 üretimi bir AZ7 sinyal rölesidir; telgraf rölelerinin torunu olarak tarihsel anlatıyı doğru temsil eder.
- Fotoğraf denetimi: `scripts/fetch_images.py` yalnızca lisans izin listesine (Public domain, CC0, CC BY, CC BY-SA) kabul eder; her dosyanın `alt`/atıf metni `src/data/timeline.js`'dedir ve sahnelerde/panelde görünür.

## 2. Sahne ve Laboratuvar Kurgusu
- **ch12 s1:** sentez → yerleştirme → yönlendirme → bit akışı hattı. **s2:** STA, WNS/TNS, Fmax düzeltmesi (101,9 MHz). **s3:** ILA tetikleme ve örnek tamponu. **s4:** Basys 3 kartı, LED kalp atışı, XDC kısıtları.
- **Lab `uart`** (ch12): 50 MHz/115200 → bölücü 434, gerçek baud 115207,37 (hata %0,006), 16× tik bölücüsü 27,125 → 27 (%0,469 hata), 100 MHz → 868. Sağ panelde sentez önceliği seçenekleriyle (hız/dengeli/alan) LUT, FF, Fmax, slack (ör. 3400 LUT / 1900 FF / 154 MHz / +3,51 ns) ödünleşimi gösterilir; bu değerler öğretici amaçlı modeldir.

## 3. Kaynakça
1. AMD/Xilinx, *UG901: Vivado Design Suite User Guide: Synthesis*. <https://docs.amd.com/v/u/en-US/ug901-vivado-synthesis>
2. AMD/Xilinx, *UG906: Design Analysis and Timing Closure*. <https://docs.amd.com/r/en-US/ug906-vivado-design-analysis>
3. AMD/Xilinx, *UG908: Programming and Debugging (ILA)*. <https://docs.amd.com/v/u/en-US/ug908-vivado-programming-debugging>
4. AMD/Xilinx, *UG949: UltraFast Design Methodology Guide*. <https://docs.amd.com/v/u/en-US/ug949-vivado-design-methodology>
5. AMD/Xilinx, *DS181: Artix-7 FPGAs Data Sheet*. <https://docs.amd.com/v/u/en-US/ds181_Artix_7_Data_Sheet>
6. Digilent, *Basys 3 Reference Manual*. <https://digilent.com/reference/programmable-logic/basys-3/reference-manual>
7. IEEE Std 1149.1 (JTAG). <https://standards.ieee.org/ieee/1149.1/4484/>
8. Yosys, nextpnr, Icarus Verilog, Verilator, cocotb, OpenSTA, Project IceStorm/Trellis, SkyWater PDK (resmî depo ve siteler).
9. Wikimedia Commons API lisans üst verisi ve 16 dosyanın Commons sayfaları — bkz. `docs/KAYNAKCA.md` §3.
10. S. Trimberger, *Three Ages of FPGAs*, Proc. IEEE 103(3), 2015. <https://doi.org/10.1109/JPROC.2015.2392104>

## 4. Derinleşme Paneli Notları
- `deep/ch12`: derleme hattı tablosu, STA denklemleri, WNS → Fmax → düzeltme (0,312 ns / 0,188 ns / 101,9 MHz), hold ihlali ve tampon çözümü, Basys 3 LED kalp atışı (1,4901 Hz, 26 bit sayaç), XC7A35T kaynak tablosu, XDC kısıtları, ILA maliyeti.
- Tarihçe paneli: 16 duraklı görselli zaman çizelgesi, her kartta yıl, başlık, kısa açıklama, fotoğraf atfı ve lisans.
