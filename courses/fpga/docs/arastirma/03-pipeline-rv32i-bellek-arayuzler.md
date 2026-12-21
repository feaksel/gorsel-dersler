# Araştırma Notu 03 — Pipeline, Bellek ve Arayüzler, RV32I İşlemci, Tehlikeler ve SoC

> **Kapsam:** Bölüm 08 (Pipeline ve Performans), 09 (Bellek ve Arayüzler), 10 (İşlemci Tasarımı: RV32I), 11 (Riskler, Önbellek ve SoC) · **Derleme:** 21 Aralık 2026
> **Yöntem:** RISC-V Unprivileged ISA spesifikasyonu, Patterson & Hennessy, Cummings'in FIFO makalesi, ARM AMBA AXI ve TI UART veri sayfası esas alındı; tüm kodlamalar ve simülasyon sonuçları `src/data/rv32i.js` ve `scripts/verify-numbers.mjs` ile doğrulandı.

## 1. Doğrulanmış Bilgi Paketi

### 1.1 Pipeline performansı
- Pipeline gecikmeyi (latency) azaltmaz, tersine artırır; kazandırdığı şey **verim** (throughput) ve dolayısıyla $F_{max}$'tır.
- Register gecikmesi $t_{reg} = t_{cq} + t_{setup}$; $k$ aşamalı pipeline'da mantık $k$ parçaya bölünürse $T(k) = t_{comb}/k + t_{reg}$. $t_{comb}=8{,}0$ ns, $t_{reg}=0{,}4$ ns için $T(k)=8/k+0{,}4$ ns:

| k | T (ns) | Fmax (MHz) | Gecikme k·T (ns) | İdeal kazanç |
|--:|--:|--:|--:|--:|
| 1 | 8,4 | 119,0 | 8,4 | 1,00× |
| 2 | 4,4 | 227,3 | 8,8 | 1,91× |
| 4 | 2,4 | 416,7 | 9,6 | 3,50× |
| 8 | 1,4 | 714,3 | 11,2 | 6,00× |
| 16 | 0,9 | 1111,1 | 14,4 | 9,33× |

- 16 aşamada ideal hızdan %42 kayıp vardır; her iki kat aşama yalnızca ~1,55× kazandırır. Pratik tatlı nokta 4–8 aşamadır; ayrıca tehlikeler, bayraklar ve durdurmalar kontrol karmaşıklığını artırır.
- $n$ komut, $k$ aşama için hızlanma $S(n,k) = \dfrac{nk}{n+k-1}$: $S(100,5)=4{,}8077\times$, $S(10,5)=3{,}5714\times$. $n\to\infty$ için $S\to k$.
- Gerçek örnek (lab `cpu`, `sum10`): tek döngüde 35 komut × 12,5 ns = 437,5 ns; 5 aşamalı pipeline'da 57 çevrim × 2,9 ns = 165,3 ns → 2,65× hızlanma (kontrol akışı ve dolum/boşaltma nedeniyle ideal 5×'in altında).

### 1.2 RV32I komut kümesi ve kodlama
- RV32I: 32 genel amaçlı yazmaç (x0 sabit 0), 32 bit komut, yükleme/saklama (lb/lh/lw/lbu/lhu/sb/sh/sw), ALU (add/sub/sll/slt/sltu/xor/srl/sra/or/and ve immediate biçimleri), dallar (beq/bne/blt/bge/bltu/bgeu), jal/jalr, lui/auipc, fence/ecall/ebreak. Küçük, düzenli, genişletilebilir; 2011'de Berkeley'de doğdu (Asanović & Patterson 2014).
- 6 temel format — opcode her zaman bit [6:0]:

| Format | Alanlar (bit aralıkları) | Örnek kodlama |
|---|---|---|
| R | funct7[31:25] rs2[24:20] rs1[19:15] funct3[14:12] rd[11:7] opcode | `add x2,x1,x3` = `0x00308133` |
| I | imm[11:0][31:20] rs1[19:15] funct3 rd opcode | `addi x1,x0,5` = `0x00500093`; `lw x2,8(x1)` = `0x0080a103` |
| S | imm[11:5] rs2 rs1 funct3 imm[4:0] opcode | `sw x2,8(x1)` = `0x0020a423` |
| B | imm[12\|10:5] rs2 rs1 funct3 imm[4:1\|11] opcode | `beq x1,x2,+16` = `0x00208863` |
| U | imm[31:12] rd opcode | `lui x5,0x12345` = `0x123452b7` |
| J | imm[20\|10:1\|11\|19:12] rd opcode | `jal x1,+8` = `0x008000ef`; `jal x0,0` = `0x0000006f` |

- Opcode tablosu: `0110111` LUI, `0010111` AUIPC, `1101111` JAL, `1100111` JALR, `1100011` BRANCH, `0000011` LOAD, `0100011` STORE, `0010011` OP-IMM, `0110011` OP, `0001111` MISC-MEM/FENCE, `1110011` SYSTEM.
- `srai x1,x2,3` = imm[11:5]=0100000, shamt=3 → `0x40315093`. `addi x3,x0,-1` = `0xfff00193`. `bne x2,x0,-16` = `0xfe0118e3`.
- `x0` donanımsal olarak 0'dır; yazmaç dosyası yazma hedefi x0 ise yazma yok sayılır.

### 1.3 Beş aşamalı pipeline ve tehlikeler
- Aşamalar: IF (komut getir), ID (kontrol çözme + yazmaç okuma + immediate), EX (ALU + dal hedefi), MEM (veri belleği), WB (yazmaç yazma). Pipeline yazmaçları: IF/ID, ID/EX, EX/MEM, MEM/WB.
- **Veri tehlikesi (RAW):** bir komut, önceki komutun henüz yazmadığı yazmacı okur. Çözümler: (1) **ileri besleme (forwarding)** EX/MEM ve MEM/WB sonuçlarını EX girişine mux'lar; (2) **load-use durdurma**: lw sonucu MEM sonunda hazır olduğundan hemen sonraki komut EX'te veri bulamaz → 1 çevrim kabarcık (stall) + forwarding.
- **Kontrol tehlikesi:** dal/jump hedefi EX'te (veya ID'de) çözülür; bu sırada getirilen komutlar temizlenir (flush). Tahmin edici (predictor): 2 bit doyum sayacı; BTB (branch target buffer) hedef adresi önbellekler; yanlış tahminde flush + ceza.
- **Yapısal tehlike:** aynı kaynağın (bellek portu, yazmaç dosyası portu) iki aşamada çakışması; ayrı komut/veri belleği (Harvard) veya çok portlu yazmaç dosyasıyla çözülür.
- 5 aşamalı RV32I'de forwarding ile yalnızca load-use 1 çevrim durdurma kalır; derleyici zamanlaması (komut sırası) bu kabarcığı gizleyebilir.

### 1.4 Pipeline CPU simülatörü (lab `cpu`)
- `src/data/rv32i.js`: gerçek RV32I kodlayıcı/kod çözücü, mini assembler (etiketler, `li/addi/add/sub/lw/sw/beq/bne/blt/bge/j/jal/jalr/lui/auipc/slli/srai/...`), yazmaç dosyası + bellek, beş aşamalı pipeline modeli (forwarding, load-use stall, dal flush, `retired`, `stalls`, `forwards`, `flushes`).
- Doğrulanmış program sonuçları:

| Program | Sonuç | Emekli komut | Çevrim | Stall | Not |
|---|---|---:|---:|---:|---|
| `sum10` | x1 = 55; MEM[0x100] = 55 | 35 | 57 | 0 | 1..10 toplamı, saklama |
| `loaduse` | x3 = 80; x4 = 85; MEM[0x100] = 85 | — | — | 1 | lw→add arası tek kabarcık |
| `arraysum` | x3 = 55; x1 = 52; MEM[0x100] = 55 | — | — | 5 | dizi toplamı döngüsü, lw→add bağımlılığı |
| `fib` | x5 = 89 (F11); MEM[0x100] = 89 | — | — | — | Fibonacci |

- Lab etkileşimi: program seçimi (`seg-prog`), Tek adım, Çalıştır, Sıfırla; çevrim, PC, durum, son komut, x1..x5, MEM[0x100], stall/fwd/flush sayaçları.

### 1.5 Bellek hiyerarşisi, BRAM, FIFO
- Hiyerarşi: yazmaç → L1 (komut/veri) → L2 → DRAM/BRAM. Yerellik ilkesi (zamansal + uzamsal).
- Doğrudan eşlemeli önbellek: 32 bit adres, 6 bit blok ofseti (64 B blok), 5 bit indeks (32 satır) → 21 bit etiket. 2 yollu set-associative'de indeks 4 bit olur.
- $AMAT = 1 + \text{ıskalama oranı} \times \text{ıskalama cezası}$: %5 ıskalama, 50 çevrim → 3,5 çevrim; 2 yollu ile %2 → 2,0. L2 (10 çevrim + %20 × 100 ceza = 30) devreye girince AMAT = 1 + 0,05×30 = 2,5.
- CPI katkıları: bellek 1,4 erişim × %5 × 50 = 3,5 → toplam 4,5; load-use %20×%50×1 = 0,10; dal %15×%10×2 = 0,03 → ideal 1 ile 1,13 (bellek hariç). Bu, mimari iyileştirmenin (forwarding, önbellek) CPI'yi doğrudan düşürdüğünü gösterir.
- **BRAM:** senkron okuma (1 çevrim gecikme), yazma önce/okuma önce modları; 36 Kb blok 1K×36, 2K×18, 4K×9 vb. yapılandırılır. %50'den fazla dolulukta blok seçimi ve çoklu blok birleştirme (derinlik/genişlik) gerekir; çıktı kaydı (output register) Fmax'ı artırır.
- **Senkron FIFO:** yuvarlak tampon; yazmaç işaretçileri `wptr`, `rptr` (adres + wrap bit); `full = (wptr[MSB] != rptr[MSB]) && (wptr[alt] == rptr[alt])`, `empty = (wptr == rptr)`. 8 gözlü FIFO'da 3 bit adres + 1 wrap bit. `almost_full` eşiği (varsayılan 6, ayarlanabilir) geri basınç (backpressure) için erken uyarı verir. Gray kodlu işaretçiler asenkron FIFO'da tek bit değişimiyle güvenli CDC sağlar: $g(n)=n\oplus(n\gg1)$; 3→2, 5→7, 7→4; ardışık her değerde tam 1 bit değişir. `valid/ready` el sıkışması: transfer `valid && ready` iken gerçekleşir.
- **UART 8N1:** boşta yüksek, 1 başlangıç (0), 8 veri (LSB önce), 1 dur biti (1) = 10 bit. Bölücü $N = \text{round}(f_{sysclk}/(16\times baud))$ (16× örnekleme) veya doğrudan $f_{sysclk}/baud$: 50 MHz/115200 → 434, gerçek 115207,37 baud, hata %0,0064; bit süresi 8,68 µs, çerçeve 86,8 µs. 16× tamsayı bölücü 434/16 = 27,125 → 27 → 115740,74 baud, hata %0,469. 100 MHz → 868. Alıcı her bitin ortasını (8. tik) örnekler; 2-FF senkronizasyon + çoğunluk oylaması gürültüye dayanıklılık sağlar.
- **SPI:** 4 tel (SCLK, MOSI, MISO, SS); CPOL/CPHA modları (mod 0: saat boşta 0, yükselen kenarda örnekle). 12,5 MHz'de 8 bit = 640 ns. Full-duplex kaydırmalı yazmaç yapısı.
- **AXI4-Lite:** 5 bağımsız kanal (AW, W, B, AR, R), `valid/ready` el sıkışması, adres/veri ayrı; yazma işlemi AW + W + B (B yanıtı) → 2+1+1 = 4 çevrim örneklemesi, 100 MHz'de 40 ns. Wishbone daha basit, tek adres/veri veri yolu; AXI yüksek performanslı sistemlerde (DMA, DDR) tercih edilir.

### 1.6 Soft-core SoC, RISC-V ekosistemi ve gerçek kartlar
- Yumuşak çekirdek (soft-core): VexRiscv, PicoRV32, Ibex, Rocket (Chisel ile üretilen); FPGA üzerinde özel çevre birimleri (UART, SPI, PWM, timer, GPIO) AXI/Wishbone ile bağlanır. Bus hattı, bellek haritası (memory map) ve kesme denetleyicisi (PLIC/CLINT) SoC'un omurgasıdır.
- RISC-V tarihçesi: 2011 Berkeley (Krste Asanović, David Patterson); 2015 RISC-V Foundation; 2020 merkezi İsviçre'ye taşındı (RISC-V International); 2016 SiFive HiFive1 (FE310); 2019 GD32VF103 (Sipeed Longan Nano); 2021 Allwinner D1 (LicheeRV Dock, Linux); 2022+ Gowin Tang Nano 9K (~10–20 $ sınıfı FPGA, açık araç zincirleri).
- FPGA ile RV32I: bir BRAM'e program yüklenir, çekirdek komutları getirir; GPIO/LED ve UART çevre birimleri bellek eşlemeli yazmaçlarla kontrol edilir; "Hello RV32I" = yazmaç dosyasına yazıp UART'a bayt göndermek.

## 2. Sahne ve Laboratuvar Kurgusu
- **ch08:** kritik yol → Fmax; pipeline aşamaları ve hızlanma tablosu; gecikme–verim karşılaştırması; alan–frekans ödünleşimi. **ch09:** bellek hiyerarşisi/BRAM; FIFO yuvarlak tampon; UART/SPI çerçeveleri; AXI-Lite el sıkışma. **ch10:** RISC-V sözleşmesi; tek döngü veri yolu; 6 komut formatı; çok döngülü/pipeline karşılaştırması; Hello RV32I. **ch11:** veri tehlikeleri; ileri besleme/durdurma; dal tehlikesi ve 2 bit tahminci; önbellek; soft-core SoC.
- **Lab `cpu`** (ch08 ve ch10): gerçek RV32I kodlamasıyla 4 program, adım adım pipeline görünümü, yazmaç/bellek okumaları, forwarding/stall/flush sayaçları. **Lab `fifo`** (ch09): 8 gözlü FIFO, yaz/oku/aynı anda/otomatik akış, eşik kaydırıcı, ikili + Gray işaretçi gösterimi, `full/empty/almost_full` bayrakları. Doğrulama: 8 yazma → `8 / 8` + FULL; 9. yazma engellenir (overflow sayacı).
- **Fotoğraf entegrasyonu:** ch08/09/10/11 sahnelerinde ZedBoard, Altera ACEX, HiFive1, Longan Nano, LicheeRV, Tang Nano görselleri tarihçe ve bağlam kartlarında kullanılır.

## 3. Kaynakça
1. A. Waterman, K. Asanović (ed.), *The RISC-V Instruction Set Manual, Volume I: Unprivileged ISA*. <https://riscv.org/technical/specifications/>
2. K. Asanović, D. Patterson, *Instruction Sets Should Be Free: The Case for RISC-V*, EECS-2014-146. <https://www2.eecs.berkeley.edu/Pubs/TechRpts/2014/EECS-2014-146.pdf>
3. D. Patterson & J. Hennessy, *Computer Organization and Design, RISC-V Edition*, 2. baskı, 2020.
4. J. Hennessy & D. Patterson, *Computer Architecture: A Quantitative Approach*, 6. baskı, 2017 — pipeline, önbellek, AMAT, CPI.
5. C. E. Cummings, *Simulation and Synthesis Techniques for Asynchronous FIFO Design*, SNUG 2002. <http://www.sunburst-design.com/papers/CummingsSNUG2002SJ_FIFO1.pdf>
6. RISC-V International, *History*. <https://riscv.org/about/history/>
7. SiFive, *FE310-G000 Manual*. <https://www.sifive.com/documentation>
8. GigaDevice, *GD32VF103 User Manual*. <https://www.gigadevice.com/products/microcontrollers/gd32/risc-v/>
9. ARM, *AMBA AXI and ACE Protocol Specification (IHI 0022)*. <https://developer.arm.com/documentation/ihi0022/latest/>
10. TI, *PC16550D UART datasheet*. <https://www.ti.com/lit/ds/symlink/pc16550d.pdf>
11. Motorola, *SPI Block Guide V03.06*.
12. AMD/Xilinx, *UG473 (Memory Resources)*, *DS190 (Zynq-7000 Overview)*. <https://docs.amd.com/v/u/en-US/ds190-Zynq-7000-Overview>
13. Sipeed, *Tang Nano 9K wiki*. <https://wiki.sipeed.com/hardware/en/tang/Tang-Nano-9K/Nano-9K.html>

## 4. Derinleşme Paneli Notları
- `deep/ch08`: T(k) tablosu (k=1..16), S(n,k) türetimi, tek döngü–pipeline karşılaştırması, alan/frekans ödünleşimi.
- `deep/ch09`: BRAM yapılandırmaları, FIFO işaretçi karşılaştırmaları, Gray kod ispatı, UART baud hatası, SPI modları, AXI-Lite çevrim hesabı.
- `deep/ch10`: RV32I format tabloları, kodlama örnekleri, tek döngü veri yolu, kontrol sinyalleri, `sum10` çevrim sayısı.
- `deep/ch11`: forwarding/stall kuralları, dal tahmincisi doğruluğu, AMAT ve CPI örnekleri, SoC bellek haritası.
