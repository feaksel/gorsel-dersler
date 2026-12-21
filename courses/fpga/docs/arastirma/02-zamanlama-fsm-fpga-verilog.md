# Araştırma Notu 02 — Zamanlama, FSM, FPGA Mimarisi, Verilog ve Doğrulama

> **Kapsam:** Bölüm 03 (Ardışıl Devreler ve FSM), 04 (Zamanlama, Metastabilite ve CDC), 05 (FPGA Mimarisi), 06 (HDL: Sentezlenebilir Verilog), 07 (Simülasyon ve Doğrulama) · **Derleme:** 21 Aralık 2026
> **Yöntem:** Xilinx 7 serisi kullanıcı kılavuzları, IEEE 1800-2017, Cummings'in CDC/FIFO makaleleri ve Ginosar'ın metastabilite tutorial'ı karşılaştırıldı; tüm sayısal örnekler `scripts/verify-numbers.mjs` ile doğrulandı.

## 1. Doğrulanmış Bilgi Paketi

### 1.1 Latch, flip-flop ve kurulum-tutma
- Latch seviye duyarlıdır (şeffaf); flip-flop kenar tetiklemelidir (D FF: yükselen kenarda D'yi yakalar). CMOS D FF iki ardışık latch'in (master-slave) zıt fazlarda saatlenmesiyle kurulur.
- Zamanlama parametreleri: saat→Q gecikmesi $t_{cq}$, kurulum süresi $t_{setup}$ (verinin kenardan önce kararlı olması gereken süre), tutma süresi $t_{hold}$ (kenardan sonra kararlı kalması gereken süre). İhlalde çıkış ya eski ya yeni değeri alır ya da **metastabil** ara seviyede salınır.
- Kurulum eşitsizliği (tek saat alanı): $T_{clk} \ge t_{cq} + t_{comb}^{max} + t_{setup} + t_{skew}$; tutma: $t_{cq} + t_{comb}^{min} \ge t_{hold} + t_{skew}$. Örnek: $t_{cq}=1{,}2$, $t_{comb}=6{,}5$, $t_{setup}=0{,}8$, $t_{skew}=0{,}4$ ns → toplam 8,9 ns; 100 MHz'de (10 ns) slack $+1{,}1$ ns, $F_{max} = 1/8{,}9\ \text{ns} = 112{,}4$ MHz.
- Tutma ihlali örneği: $t_{cq}+t_{comb}^{min}=0{,}7$ ns < $t_{hold}+t_{skew}=0{,}75$ ns → slack −0,05 ns; 0,25 ns tampon eklemek slack'i +0,2 ns yapar. Tutma ihlali saat hızı düşürülerek düzeltilemez; veri yolu yavaşlatılır/tampon eklenir.

### 1.2 Metastabilite ve MTBF
- Metastabilite, iki kararlı durum arasındaki enerji bariyerinin aşılamadığı durumdur; çözülme süresi rastgele dağılımlıdır, pratikte üstel model kullanılır: $P(\text{çözülmemiş}) = e^{-t_r/\tau}$.
- Tek flop için $MTBF = \dfrac{e^{t_r/\tau}}{T_0\, f_{clk}\, f_{data}}$ (Ginosar). Tipik $\tau = 35$ ps, $T_0 = 15$ ps, $f_{clk}=100$ MHz, $f_{data}=1$ MHz alındığında payda $T_0 f_{clk} f_{data} = 15\times10^{-12}\times10^8\times10^6 = 1500$ olur (birimsiz; saniye cinsinden MTBF için payda budur).
- $t_r = 0{,}5$ ns → $e^{0{,}5/0{,}035}/1500 = e^{14{,}29}/1500 \approx 1{,}6\times10^6/1500 \approx 1066{,}9$ s ($\approx 17{,}8$ dk). $t_r = 0{,}2$ ns → $e^{5{,}71}/1500 \approx 303/1500 \approx 0{,}202$ s. $t_r = 8{,}0$ ns (100 MHz'de tam saat periyodundan $t_{setup}+t_{cq}$ düşülmüş) → $e^{228{,}6}/1500 \approx 1{,}23\times10^{96}$ s $\approx 3{,}9\times10^{88}$ yıl.
- **2-FF senkronizatörü:** ilk flop metastabilite riskini üstlenir, ikinci flop bir tam periyot ($T_{clk}$) çözülme süresi tanır. 3. FF eklemek $t_r$'yi bir periyot daha uzatır, MTBF $e^{T_{clk}/\tau}$ çarpanıyla büyür (100 MHz'de $\tau=35$ ps için $e^{285{,}7}\approx10^{124}$). Bu yüzden yüksek hızlı tasarımlarda 3-FF tercih edilir.
- CDC kuralları: tek bit kontrol sinyalleri 2-FF ile senkronlanır; çok bitli veri için handshake, async FIFO (Gray kodlu işaretçi) veya MCP (multi-cycle path) formu kullanılır; senkronlanmış sinyalin fan-out'u tek kaynak flop'tan çıkmalıdır.

### 1.3 Sonlu durum makineleri (FSM)
- Moore: çıkış yalnızca duruma bağlıdır (çıkış bir durum gecikmesi getirir, giriş değişimi anında çıkışı değiştirmez). Mealy: çıkış durum + girişe bağlıdır (daha az durum, giriş kaynaklı glitch riski).
- 1011 dizi dedektörü: Mealy 4 durumla (S0, S1 "1", S2 "10", S3 "101") aynı çevrimde çıkış verir; Moore 5 durum (S4 "1011") ile bir çevrim gecikmeli yanıtlar. Otomat (5 lira biriktirme) örneği 4 durumludur (S0…S3; 15 lira → kahve + S0).
- Güvenli FSM yazımı: `localparam` durum kodları, `case` içinde `default` ile güvenli duruma dönüş, tüm durumların atanması, ayrı `next_state` (comb) ve `state` (seq) blokları. One-hot kodlama FPGA'da hızlıdır, ikili kodlama az FF kullanır.
- Vardiya yazmacı (shift register): N bit için N FF; seri→paralel dönüştürücü ve CRC/LFSR yapılarında kullanılır. Sayaç: $n$ bit ikili sayaç $2^n$ durum; mod-N sayaç `if (cnt == N-1) cnt <= 0`.
- LFSR: $n$ bit maksimal uzunluk $2^n - 1$; geri besleme polinomuyla (ör. 8 bit: $x^8+x^6+x^5+x^4+1$) üretilir; 0 durumu kilitlenme durumudur.

### 1.4 FPGA mimarisi (Xilinx 7 serisi referansıyla)
- **CLB/LUT:** 6 girişli LUT herhangi bir 6 değişkenli Boolean fonksiyonu (64 bit yapılandırma) gerçekleştirir; 6-LUT hücre sayısı 64, olası fonksiyon sayısı $2^{64} \approx 1{,}845\times10^{19}$. 7 serisi bir CLB iki SLICE (SLICEL/SLICEM) içerir; her SLICE 4 LUT, 8 FF, carry zinciri (CARRY4) ve geniş MUX'lar barındırır. Dağıtık RAM (distributed RAM) ve 32 bitlik kaydırma yazmacı olarak da kullanılabilir.
- **FF:** her LUT çıkışının yanında bir FF; saat enable, reset (senkron/asenkron), set desteği. Aynı SLICE içindeki FF'ler ortak kontrol setini paylaşır.
- **BRAM:** 36 Kb blok (32K×1, 16K×2, 8K×4, 4K×9, 2K×18, 1K×36); 18 Kb modunda da kullanılabilir; iki bağımsız port (TDP/SP), senkron okuma, isteğe bağlı çıkış kaydı. 50 blok × 36 Kb = 1800 Kb = 1,8 Mb. Dağıtık RAM LUT içinde küçük tamponlar içindir.
- **DSP48E1:** 25×18 bit işaretli çarpıcı + 48 bit akümülatör + ön toplayıcı; 100 MHz'de 90 DSP dilimi 9 GMAC/s (saniyede 9 milyar çarp-topla) sağlar.
- **Yönlendirme ve saat:** ada denizi (island-style) yönlendirme, ana yönlendirme kanalları; saat ağı CM T/global saat tamponları, MMCM/PLL ile frekans sentezi (çarpma/bölme, faz kaydırma). Saat sinyali mantık kaynağından (LUT/FF) değil yalnızca saat yetenekli pin/buffer'dan dağıtılmalıdır.
- Aileler: Spartan-7 (maliyet), Artix-7 (güç/hız dengesi; Basys 3'te XC7A35T), Kintex-7 (DSP/serdes), Virtex-7 (yüksek kapasite), Zynq-7000 (ARM + FPGA). Kaynak: DS180, DS181, DS190.

### 1.5 Sentezlenebilir Verilog
- Modül: `module ad(input logic a, output logic y); ... endmodule`. `always_ff @(posedge clk)` yalnızca FF'ler için, `always_comb` birleşimsel mantık için; her ikisinde de bloklama dışı `<=` (FF) ve bloklama `=` (comb) ayrımına dikkat edilir.
- Sentezlenebilir alt küme: `initial`, `#gecikme`, `$display`, `fork/join`, `real` gibi testbench yapıları sentezlenmez. `case` içinde `default`, `if` zincirlerinde eksik dal → latch istenmeyen çıkarım; `always_comb` tüm çıkışlara varsayılan atama bu yüzden önemlidir.
- Parametre ve generate: `parameter int W = 8`, `generate for (genvar i=0; i<W; i++) ... endgenerate`; tekrarlı yapılar (N bit toplayıcı, vardiya yazmacı, FIFO bellek dizisi) parametrik yazılır.
- Reset: asenkron `always_ff @(posedge clk or negedge rst_n)` veya senkron `always_ff @(posedge clk) if (!rst_n)`; FPGA'larda senkron reset global reset ağından kurtarır, FF başlangıç değeri alabilir. Cummings'in reset notu: karışık reset kullanımı beklenmedik sentez sonuçları doğurur.
- Testbench: DUT örneği, saat üretimi (`always #5 clk = ~clk;`), uyaranlar, `$dumpfile/$dumpvars` veya VCD/FST dalga çıktısı, `$finish`.
- Kaynaklar: IEEE 1364-2005, IEEE 1800-2017, Vivado UG901.

### 1.6 Simülasyon ve doğrulama
- Dalga okuma: setup/hold penceresi, clock-to-Q, glitch, X (bilinmeyen) yayılımı; testbench'te gecikmeler `#` ile modellenir; kodun kendisi gecikmesiz (RTL) yazılır.
- Self-checking testbench: altın model (golden model) çıktısı ile DUT karşılaştırılır; `assert`/hata sayacı; kapsam (coverage): satır, dal, koşul, FSM durum/geçiş kapsamı.
- Formal doğrulama: özellikler (SVA `assert property`) ve eşdeğerlik/sıralı eşdeğerlik kontrolleri; simülasyonun ulaşamadığı köşe durumlarını tüm girdi uzayında tarar.
- Araçlar: Icarus Verilog, Verilator (hızlı C++ modeli, lint), cocotb (Python testbench), Vivado Simulator; açık kaynak sentez: Yosys (+nextpnr), ticari: Vivado/Quartus.

## 2. Sahne ve Laboratuvar Kurgusu
- **ch03:** 5 sahne — latch→FF, kurulum/tutma penceresi, FSM diyagramı, Moore/Mealy karşılaştırması, vardiya yazmacı/sayaç. **Lab `fsm`:** otomat/trafik lambası/1011 dedektörü makineleri; Moore/Mealy anahtarı; giriş uygulama, tek adım, otomatik dizi; durum tablosu ve çıkış dalgası.
- **ch04:** kurulum-tutma bütçesi (8,9 ns, slack +1,1 ns), kritik yol ve skew, metastabilite (çözülme eğrisi), 2-FF senkronizatör, CDC desenleri (handshake, async FIFO). **Lab `timing`:** 5 kaydırıcı (f_clk, t_cq, t_comb, t_setup, skew), 2/3-FF senkronizatör seçimi; slack işareti, durum (ZAMANLAMA TAMAM / SETUP İHLALİ), çözülme süresi ve MTBF çıktısı. Varsayılan 100 MHz'de slack +1,10 ns, T_min 8,90 ns, Fmax 112,4 MHz; 130 MHz'de setup ihlali.
- **ch05:** LUT/FF adası, 6-LUT doğruluk tablosu (64 bit), BRAM/DSP48, yönlendirme/saat ağacı/aileler; XC2064'ten Artix-7'ye tarihçe bağlantısı.
- **ch06:** modül, `always_ff/comb`, sentezlenebilir alt küme, parametre/generate, testbench. **ch07:** testbench, dalga okuma, self-checking/golden model, kapsam ve formal.

## 3. Kaynakça
1. AMD/Xilinx, *UG474: 7 Series FPGAs Configurable Logic Block User Guide*. <https://docs.amd.com/v/u/en-US/ug474_7Series_CLB>
2. AMD/Xilinx, *UG473: 7 Series FPGAs Memory Resources User Guide*. <https://docs.amd.com/v/u/en-US/ug473_7Series_Memory_Resources>
3. AMD/Xilinx, *UG479: 7 Series DSP48E1 Slice User Guide*. <https://docs.amd.com/v/u/en-US/ug479_7Series_DSP48E1>
4. AMD/Xilinx, *UG472: 7 Series FPGAs Clocking Resources User Guide*. <https://docs.amd.com/v/u/en-US/ug472_7Series_Clocking>
5. AMD/Xilinx, *DS180 / DS181 / DS190*. <https://docs.amd.com/v/u/en-US/ds180_7Series_Overview>
6. R. Ginosar, *Metastability and Synchronizers: A Tutorial*, IEEE D&T 28(5), 2011. <https://doi.org/10.1109/MDT.2011.113>
7. C. E. Cummings, *Clock Domain Crossing (CDC) Design & Verification Techniques Using SystemVerilog*, SNUG 2008. <http://www.sunburst-design.com/papers/CummingsSNUG2008Boston_CDC.pdf>
8. C. E. Cummings, *Simulation and Synthesis Techniques for Asynchronous FIFO Design*, SNUG 2002. <http://www.sunburst-design.com/papers/CummingsSNUG2002SJ_FIFO1.pdf>
9. C. E. Cummings, *Synchronous Resets? Asynchronous Resets?*, SNUG 2002. <http://www.sunburst-design.com/papers/CummingsSNUG2002SJ_Resets.pdf>
10. IEEE Std 1800-2017 *SystemVerilog*; IEEE Std 1364-2005 *Verilog*.
11. AMD/Xilinx, *UG901: Vivado Design Suite User Guide: Synthesis*. <https://docs.amd.com/v/u/en-US/ug901-vivado-synthesis>
12. S. Palnitkar, *Verilog HDL*, 2. baskı, 2003; S. Sutherland vd., *SystemVerilog for Design*, 2. baskı, 2006.

## 4. Derinleşme Paneli Notları
- `deep/ch03`: kurulum-tutma türetimi, FSM durum kodlama karşılaştırması, Moore/Mealy 1011 örneği, sayaç/LFSR.
- `deep/ch04`: bütçe örneği, metastabilite olasılığı, MTBF hesabı (payda 1500; 0,5 ns → 1066,9 s; 0,2 ns → 0,202 s; 8 ns → 3,9×10^88 yıl), 3-FF kazancı.
- `deep/ch05`: LUT fonksiyon sayısı, BRAM kapasite hesabı, DSP GMAC/s, saat ağı.
- `deep/ch06`–`ch07`: sentezlenebilir/olmayan yapılar, latch çıkarımı, testbench iskeleti, kapsam metrikleri.
