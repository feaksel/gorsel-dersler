# Araştırma Notu 01 — Boolean Cebri, Kapılar, CMOS ve Birleşimsel Devreler

> **Kapsam:** Bölüm 00 (Dijital Dünyaya Giriş), 01 (Boolean Cebri ve Kapılar), 02 (Birleşimsel Devreler) · **Derleme:** 21 Aralık 2026
> **Yöntem:** Birincil ders kitapları, üretici veri sayfaları ve standart tanımları karşılaştırıldı; her sayısal iddia `scripts/verify-numbers.mjs` içindeki kontrollerle çaprazlandı.

## 1. Doğrulanmış Bilgi Paketi

### 1.1 Analog-dijital sınırı ve lojik seviyeler
- Gerçek dünya büyüklükleri (ses basıncı, sıcaklık, gerilim) süreklidir; sayısal sistem bunları örnekleyip nicemler. $n$ bitlik bir ADC'de kuantizasyon basamağı $\Delta = V_{FS}/2^n$, ideal SNR (tam ölçekli sinüs) $\text{SQNR} = 6{,}02n + 1{,}76\ \text{dB}$'dir. 12 bit için 74,0 dB, 16 bit için 98,1 dB.
- 3,3 V tam ölçekli 12 bit ADC'de 1 LSB = 3,3/4096 = 0,8057 mV, yarım LSB = 0,4028 mV'dir.
- Lojik aile eşikleri: TTL (74LS) giriş eşiği tipik 1,3 V (VIH ≥ 2,0 V, VIL ≤ 0,8 V); 3,3 V LVCMOS (JESD8C) VIH ≈ 0,7·VDD, VIL ≈ 0,3·VDD. Gürültü payı (noise margin) $NM_H = V_{OH} - V_{IH}$, $NM_L = V_{IL} - V_{OL}$ ile hesaplanır.
- CD kalitesi (44,1 kHz, 16 bit, stereo) bit hızı $44100 \times 16 \times 2 = 1{,}4112$ Mbit/s; 3 dakikalık ham ses $1{,}4112\times10^6 \times 180 / 8 = 31{,}752{,}000$ bayttır.

### 1.2 Boolean cebri ve kapılar
- Boole cebri (Boole 1854; Shannon 1938'in röle devrelerine uygulaması) iki değer, üç işlem: AND ($\cdot$), OR ($+$), NOT ($'$). Temel özdeşlikler: değişme/birleşme/dağılma, $A + A'B = A + B$, $A + AB = A$, $A\cdot A' = 0$, $A + A' = 1$.
- De Morgan: $(AB)' = A' + B'$ ve $(A+B)' = A'B'$. "Kabarcık taşıma": bir kapının giriş ve çıkışındaki terslemeler AND ↔ OR dönüşümüyle yeniden yazılabilir.
- **NAND evrenselliği:** $\text{NOT}(A) = \text{NAND}(A,A)$; $\text{AND}(A,B) = \text{NOT}(\text{NAND}(A,B))$; $\text{OR}(A,B) = \text{NAND}(A',B')$. Böylece her Boolean fonksiyonu yalnızca NAND (veya yalnız NOR) ile kurulabilir. 7400 TTL yongası dört adet 2 girişli NAND kapısı içerir.
- Doğruluk tablosu $n$ değişken için $2^n$ satır; her satır bir minterimdir. Kanonik SOP: $F = \sum m_i$.

### 1.3 CMOS kapıları ve güç
- CMOS evirici: yukarıda PMOS (kapı 0 iken iletir, çıkışı VDD'ye çeker), aşağıda NMOS (kapı 1 iken iletir, çıkışı GND'ye çeker). Kararlı durumda iki yol birlikte açık olmadığından statik güç yalnızca sızıntıdır.
- NAND: PMOS'lar paralel, NMOS'lar seri. NOR: PMOS'lar seri, NMOS'lar paralel. Giriş sayısı arttıkça seri NMOS yığını yavaşlar; bu yüzden yüksek hızlı kütüphanelerde 2–4 girişli kapılar tercih edilir; FPGA'da bu sınır LUT giriş sayısıdır (6-LUT).
- Dinamik güç: $P_{dyn} = \alpha C V^2 f$. Örnek: $C = 15$ pF, $V = 3{,}3$ V, $f = 100$ MHz, $\alpha = 0{,}2$ → $0{,}2 \times 15\times10^{-12} \times 10{,}89 \times 10^8 = 3{,}27$ mW. 3,3 V'tan 1,8 V'a iniş gücü $(1{,}8/3{,}3)^2 = 0{,}2975$ katsayısına düşürür (~%70 azalma).
- Kısa devre (crowbar) akımı: giriş eşik bölgesinden geçerken iki transistör kısa süre birlikte iletir; toplam dinamik gücün küçük bir bileşenidir.

### 1.4 Sadeleştirme: Karnaugh ve Quine–McCluskey
- Karnaugh haritası (Karnaugh 1953) değişkenleri Gray kodlu sırayla dizer (00, 01, 11, 10); komşu hücreler tek bitte farklıdır. $2^k$ hücreli grup $k$ değişkeni eler: $X + X' = 1$.
- 3 değişkenli çoğunluk fonksiyonu $F = \sum m(3,5,6,7)$: gruplar {3,7}→BC, {5,7}→AC, {6,7}→AB → $F = AB + AC + BC$ (3 terim, 6 literal).
- Eşlik (XOR) fonksiyonu $F = \sum m(1,2,4,7)$: sadeleşmez, 4 terim / 12 literal kalır — XOR'un AND-OR düzleminde pahalı olmasının nedeni.
- Quine–McCluskey (Quine 1952; McCluskey 1956) asal içleyicileri (prime implicant) sistematik üretir, asal içleyici tablosuyla en az kapsamayı seçer. Uygulamadaki `minimize()` fonksiyonu bu algoritmayı 3 değişkende uygular; testler: çoğunluk `BC + AC + AB`, $F=C$ için `C`, $A\cdot B$ için `AB`, sabit 0 → `0`, sabit 1 → `1`.

### 1.5 Birleşimsel yapı taşları
- **MUX** ($2^n$:1): $n$ seçme hattı; seçme girişleri adres gibi davranır. 4:1 MUX 3 adet 2:1 MUX ile kurulabilir; Shannon açılımı $F(A,B,C) = A'F_0(B,C) + A F_1(B,C)$ aynı zamanda LUT tabanlı sentezin temelidir.
- **Decoder** ($n$: $2^n$): her giriş birleşimi için bir çıkış; minterim üreteci olarak PLA/ROM gibi yapıların temelidir. 3:8 decoder 74LS138'in işlevi.
- **Yarım toplayıcı:** $S = A \oplus B$, $C_{out} = AB$. **Tam toplayıcı:** $S = A \oplus B \oplus C_{in}$, $C_{out} = AB + C_{in}(A \oplus B)$; iki yarım toplayıcı + 1 OR ile kurulur.
- **Ripple-carry** $n$ bitlik toplayıcıda en kötü gecikme $n$ kez taşıma zinciri kadardır; **carry-lookahead** (CLA) taşımayı önceden üretir: $G_i = A_iB_i$, $P_i = A_i \oplus B_i$, $C_{i+1} = G_i + P_iC_i$. 4 bitlik CLA grubu 2 seviye AND-OR ile taşıma üretir; 16/32 bitlik toplayıcılar 4 bitlik CLA bloklarının ikinci seviye lookahead'iyle kurulur. Gecikme $O(\log n)$ seviyeye iner, alan ve fan-out artar.
- **ALU:** seçme koduna göre toplama/çıkarma (ikiye tümler: $A - B = A + B' + 1$), AND, OR, XOR, kaydırma; Z (sıfır), N (negatif), C (taşma/elde), V (işaretli taşma) bayrakları üretir. 74181, 4 bitlik klasik MSI ALU'dur.
- **PLA:** programlanabilir AND düzlemi + programlanabilir OR düzlemi; her çıkış minterimlerin OR'u olarak yazılır. PAL'de OR düzlemi sabittir, GAL'de yapılandırılabilir makro hücreler bulunur (bkz. tarihçe: GAL16V8).

## 2. Sahne ve Laboratuvar Kurgusu
- **ch00:** analog→örnekleme→nicemleme→bit akışı; lojik seviyeler ve gürültü payı; FPGA'nın ASIC/CPU'ya göre yeniden yapılandırılabilirlik konumu.
- **ch01:** üç temel kapı + doğruluk tablosu; De Morgan/NAND evrenselliği; CMOS evirici ve NAND'ın transistör şeması; Karnaugh grupları ve Gray kodlu eksen.
- **ch02:** MUX/decoder; yarım/tam toplayıcı; ripple-carry → CLA karşılaştırması; ALU dilim ve PLA AND-OR düzlemi.
- **Lab `gates`:** 3 değişkenli doğruluk tablosu düzenlenir → minterimler, Karnaugh grupları, Quine–McCluskey SOP'u, kapı devresi ve zaman dalgası canlı güncellenir; "Yalnızca NAND" anahtarı devreyi NAND tabanlı gösterir. Varsayılan "Çoğunluk" (majority) fonksiyonu `BC + AC + AB` verir.
- **Fotoğraf entegrasyonu:** ch00'da röle/vakum tüpü/transistör tarihsel çerçevesi, ch01'de 74LS00 (TTL NAND) ve GAL16V8.

## 3. Kaynakça
1. C. E. Shannon, *A Symbolic Analysis of Relay and Switching Circuits*, MIT, 1937/1938. <https://dspace.mit.edu/handle/1721.1/11173>
2. G. Boole, *An Investigation of the Laws of Thought*, 1854. <https://www.gutenberg.org/ebooks/15114>
3. M. Karnaugh, *The Map Method for Synthesis of Combinational Logic Circuits*, BSTJ 32(5), 1953. <https://doi.org/10.1002/j.1538-7305.1953.tb01455.x>
4. W. V. Quine, *The Problem of Simplifying Truth Functions*, Amer. Math. Monthly 59(8), 1952. <https://doi.org/10.1080/00029890.1952.11988220>
5. E. J. McCluskey, *Minimization of Boolean Functions*, BSTJ 35(6), 1956. <https://doi.org/10.1002/j.1538-7305.1956.tb03851.x>
6. N. Weste & D. Harris, *CMOS VLSI Design*, 4. baskı — güç, gecikme, kapı topolojileri.
7. J. M. Rabaey vd., *Digital Integrated Circuits*, 2. baskı — CMOS evirici, kısa devre akımı.
8. TI, *SN74LS00* datasheet. <https://www.ti.com/lit/ds/symlink/sn74ls00.pdf>
9. JEDEC JESD8 ailesi (LVCMOS seviyeleri). <https://www.jedec.org/standards-documents/docs/jesd8-5a>
10. C. E. Shannon, *A Mathematical Theory of Communication*, BSTJ 27, 1948 (örnekleme/entropi bağlamı). <https://ieeexplore.ieee.org/document/6773024>

## 4. Derinleşme Paneli Notları
- `deep/ch00`: analog-dijital dönüşüm, SQNR 6,02n+1,76 türetimi, CD bit hızı ve depolama hesabı, gürültü payı.
- `deep/ch01`: Boolean aksiyomları, De Morgan'ın doğruluk tablosuyla kanıtı, NAND-only dönüşümleri, CMOS güç örneği (3,27 mW; 1,8 V'a iniş), 4-LUT fonksiyon sayısı $2^{16}=65.536$.
- `deep/ch02`: MUX ile fonksiyon gerçekleme, yarım/tam toplayıcı türetimi, CLA denklemleri, 74LS181/ALU bayrakları, PLA alan hesabı.
