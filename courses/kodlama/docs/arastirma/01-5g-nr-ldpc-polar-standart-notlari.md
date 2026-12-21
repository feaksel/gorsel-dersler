# Araştırma Notu 1 — 5G NR'de LDPC ve Polar: Standart Doğrulaması

**Tarih:** 18 Aralık 2026 · **Kapsam:** Bölüm 07, 08 ve 09'un 5G NR iddiaları + Arıkan/Polar künyesi.

## 1. Kaynaklar

- 3GPP TS 38.212, *Multiplexing and channel coding* (NR; Release 15 ve sonrası) — §5.1 CRC, §5.2.2 LDPC taban matrisleri, §5.3 Polar kodlama, §5.4 oran uydurma, §7.3 PBCH.
- 3GPP TS 38.211, *Physical channels and modulation* — §5.2.1 Gold dizisi, §7.4.1.1.1 PBCH.
- 3GPP TS 38.213 / TS 38.214, *Physical layer procedures* (kontrol / veri).
- 3GPP TS 38.321, *MAC protocol specification* — HARQ ve RV.
- IEEE Xplore: E. Arıkan, *Channel Polarization…*, IEEE Trans. Inf. Theory 55(7):3051–3073, 2009.
- IEEE IT Society / IEEE ödül duyuruları (2010 Paper Award, 2018 Hamming Medal, 2019 Shannon Award).

## 2. Doğrulanan sayısal gerçekler

### 5G NR LDPC (TS 38.212 §5.2.2, §5.4.2)
| Özellik | BG1 | BG2 |
|---|---|---|
| Taban matris boyutu | 46 satır × 68 sütun | 42 satır × 52 sütun |
| Sistemli sütun sayısı `k_b` | 22 | 10 |
| Bilgi boyu `K` | `22Z` (Z=384'te 8448) | `10Z` (Z=384'te 3840) |
| Delinen ilk sistemli sütunlar | `2Z` | `2Z` |
| Dairesel tampon `N` | `66Z` = 68Z − 2Z (Z=384'te 25344) | `50Z` = 52Z − 2Z (Z=384'te 19200) |
| Yükseltme kümeleri | 8 küme: `Z = a·2^j`, `a ∈ {2,3,5,7,9,11,13,15}`, `Z ≤ 384` | aynı |
| Maks. bilgi bloğu `K_cb` | 8448 | 3840 |

- BG1/BG2 seçimi taşıma bloğu boyu `B` ve kod oranına göre yapılır (TS 38.212 §7.2.2: küçük blok/düşük oranda BG2). Bölüm 07'de "BG seçimi" anlatılırken bu kurala atıf verilir.
- RV başlangıçları (TS 38.212 Tablo 5.4.2.1-2, tam tampon `N_cb = N` ile): BG1 → `k0 = 0, 17Z, 33Z, 56Z`; BG2 → `k0 = 0, 13Z, 25Z, 43Z`. Bölüm 09'daki RV anlatımı bu değerlerle uyumludur.
- **Doğrulama:** `scripts/verify-numbers.mjs` içinde "5G NR BG1", "5G NR BG2", "yükseltme kümeleri" ve "LDPC throughput" kontrolleri bu aritmetiği test eder (68Z−2Z=66Z vb.).

### 5G NR CRC polinomları (TS 38.212 §5.1)
| CRC | Hex | Kullanım |
|---|---|---|
| CRC-24A | `0x1864CFB` | Taşıma bloğu (TB) |
| CRC-24B | `0x1800063` | Kod bloğu (CB), segmentasyon sonrası |
| CRC-24C | `0x1B2B117` | BCH (PBCH), DCI/PDCCH, Polar kontrolleri |
| CRC-16 | `0x11021` | Küçük BCH / yardımcı |
| CRC-11 | `0xE21` | UCI (Polar) |
| CRC-6 | `0x61` | UCI (kısa Polar blokları) |

Hex genişlikleri: 24 bitlik CRC'ler `2^24 ≤ p < 2^25` aralığındadır (en soldaki 1, `x^24` katsayısıdır). Doğrulama: `verify-numbers.mjs` → "CRC-24A/B/C ve CRC-16/11/6" + "CRC-3 elde bölme örneği".

### Polar kodlar (TS 38.212 §5.3, §7.3)
- **PBCH:** 24 bit yük + CRC24C (24 bit) = 48 bit bilgi; Polar çözücü için `N = 512`; oran uydurma çıkışı `E = 864` (tampon başa sararak tekrar).
- **PDCCH:** DCI + CRC24C (RNTI ile maskelenir); Polar, liste boyu `L = 8` CA-SCL. Toplama seviyeleri `AL ∈ {1, 2, 4, 8, 16}` (TS 38.211 §7.3.2.1).
- **UCI:** `A ≥ 12` bit için Polar. `12 ≤ A ≤ 19` → CRC6; `A ≥ 20` → CRC11. `18 ≤ K ≤ 25` olduğunda `n_PC = 3` parite-denetim biti eklenir (K = A + CRC). `A ≤ 11` için Polar değil küçük blok kodları (Reed–Muller/simpleks).
- **Güvenilirlik sırası Q:** TS 38.212 Tablo 5.3.1.2-1, uzunluk 1024; `N ≤ 1024` için ilk `N` girişinin filtre edilmiş hâli kullanılır.
- **5G NR 1024-QAM:** Rel-16/17 çalışmalarıyla 1024-QAM (10 bit/sembol) MCS tablolarına girmiştir (TS 38.214); ders metninde 256-QAM ağırlıklı örnekler kullanılır.

## 3. Erdal Arıkan künyesi (doğrulanmış)

- 1958, Ankara doğumlu; lisans: ODTÜ Elektrik-Elektronik Mühendisliği (1977); yüksek lisans: California Institute of Technology (Caltech); doktora: MIT (Elektrik Mühendisliği ve Bilgisayar Bilimi), danışmanı **Robert G. Gallager**.
- 1987'den beri **Bilkent Üniversitesi** Elektrik-Elektronik Mühendisliği bölümünde öğretim üyesi.
- **2009 makalesi:** *Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels*, IEEE Transactions on Information Theory, cilt 55, sayı 7, s. 3051–3073.
- **Ödüller:** 2010 IEEE Information Theory Society Paper Award; 2018 IEEE Richard W. Hamming Medal ("For the invention of polar codes"); 2019 IEEE Information Theory Society Claude E. Shannon Award.
- **2019 devamı:** *From Sequential Decoding to Channel Polarization and Back Again* (arXiv:1908.09594) — polarizasyon-ayarlı evrişimli (PAC) kodlar; 5G-Advanced/6G araştırmalarında kısa blok odaklı aile.
- Bölüm 06 ve 08'de adı geçen diğer künyeler: Berrou–Glavieux–Thitimajshima (ICC 1993, Cenevre); Tal & Vardy (SCL, ISIT 2011); MacKay & Neal (1996); Gallager (1960/62).

## 4. Ders içi yansıma ve doğrulama

- Bölüm 07 sahne 3–4 (QC-LDPC, 5G NR parametreleri) ve Bölüm 08 sahne 4–5 (5G NR Polar kullanım haritası) bu notlarla birebir uyumludur.
- Bölüm 08 derinleşme notu (`src/data/deep/ch08.js`) Bilkent, 3051, Hamming Madalyası, Shannon Ödülü, PBCH/PDCCH/CA-SCL/CRC24C/N=512/E=864/n_PC ifadelerini içerir ve `verify-numbers.mjs` metin korumalarıyla denetlenir.
- Erdal Arıkan için lisanslı fotoğraf bulunamadığından sahnede ve tarihçede **özgün teknik illüstrasyon** kullanılır; bu tercih `KAYNAKCA.md`'de belgelenmiştir.

## 5. Açık kalan belirsizlikler / notlar

- 5G NR LDPC taban matrislerinin tam içerikleri (CSV/protokol tabloları) bu derste çizilmez; ders yalnızca yapısal parametreleri (boyut, k_b, Z, N) ve labdaki küçük (20,8) örneğini kullanır. Bu yüzden TS 38.212'nin tablo içeriklerinin kopyalanması gerekmez.
- Wi-Fi 7 (802.11be) 4096-QAM ve 802.11ax/be LDPC blok boyları (648/1296/1944) IEEE 802.11-2020 ve 802.11be taslaklarına dayanır; ders metninde "Wi-Fi 6/6E/7" ifadesiyle anılır.
