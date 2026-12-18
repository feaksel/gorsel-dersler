# 14 · Sıfırdan Kodlamaya — Hamming'den LDPC'ye

> **Klasör / id:** `courses/kodlama` · **Sıra:** 14 · **İz:** `haberlesme` · **İkon:** `binary`
> **Renkler:** accent `#6ee7b7`, accent2 `#5ad7e8`, grad `["#b3f5da", "#3ecf96"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 56 sahne · ~47 dk anlatım · 6 lab · 26 soru · ~150 terim · 15 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `KODLAMAYA` · `name`: `Sıfırdan Kodlamaya` · `short`: `Kodlamaya`
- `fullTitle`: `Sıfırdan Kodlamaya — Hamming'den LDPC'ye` · `category`: `Kanal Kodlama`
- `kicker`: `HAMMING'DEN LDPC'YE · HATA DÜZELTEN KODLAR`
- `desc`: "Gürültülü bir kanaldan neredeyse hatasız veri çıkarmanın matematiği: Hamming'den Reed-Solomon'a, Viterbi'den Turbo ve LDPC'ye, Polar kodlardan 5G NR'ye. Kod kazancını BER eğrileriyle canlı izleyerek öğren."
- `blurb`: "Hamming'den LDPC'ye: doğrusal kodlar, Reed-Solomon, Viterbi, Turbo, LDPC, Polar ve 5G NR."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "kodlama kanal kodlama hata duzelten kodlar hamming reed solomon viterbi turbo ldpc polar 5g nr ber kod kazanci harq fec"

## Bölüm Haritası (13 bölüm · 56 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Neden Kodluyoruz? | 3 | — | Hata, kod kazancı, kablosuz/uydu/disk uygulamaları |
| 01 | Bilgi, Entropi ve Kapasite | 4 | BER & AWGN Kanalı | Entropi, kanal kapasitesi, Shannon limiti, kod oranı |
| 02 | Doğrusal Blok Kodlar | 5 | Hamming Kodlayıcı | GF(2), üretici/parite matrisi, sendrom, min mesafe |
| 03 | Hamming ve Sendrom Çözme | 4 | Hamming Kodlayıcı | Hamming(7,4), SECDED, sendrom tablosu |
| 04 | Galois Cisimleri ve Reed-Solomon | 5 | Reed-Solomon & GF(2⁸) | GF(2^m), polinomlar, RS kodlama, Berlekamp-Massey, CD/QR |
| 05 | Evrişimli Kodlar ve Viterbi | 5 | Evrişimli Kod & Viterbi | Bellek, trellis, Viterbi, serbest mesafe, sert/yumuşak karar |
| 06 | Turbo Kodlar | 4 | — | Paralel birleştirme, BCJR, iteratif çözüm, extrinsic |
| 07 | LDPC Kodları | 5 | LDPC İnanç Yayılımı | Tanner grafiği, H matrisi, inanç yayılımı, derece dağılımı |
| 08 | Polar Kodlar | 5 | Polar Kod & SC/SCL | Kanal kutuplaşması, Arıkan, SC/SCL, CRC, 5G NR |
| 09 | HARQ, Interleaving ve Rate Matching | 4 | — | ARQ, HARQ, chase/IR, interleaving, delme |
| 10 | Modülasyon ve Kodlama Birlikte | 4 | QPSK/QAM Takımyıldızı | BICM, LLR, yumuşak karar, yüksek mertebe |
| 11 | Kod Kazancı ve BER Analizi | 4 | BER & AWGN Kanalı | Waterfall, karşılaştırma, sınırlar, simülasyon |
| 12 | Donanımda Kodlayıcılar | 4 | — | LFSR, paralel mimari, throughput, DSP/FPGA |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 56 sahne.

## 6 Laboratuvar
1. **Hamming Kodlayıcı & Sendrom Düzeltici** — 4 bit veri → 7 bit kod; 1 bit hata enjekte et, sendromla bul ve düzelt.
2. **BER & AWGN Kanalı** — kod oranı, Eb/N0; kodlamasız vs Hamming vs konvolüsyonel karşılaştırmalı BER eğrisi.
3. **Evrişimli Kod & Viterbi Çözücü** — K, polinomlar; trellis üzerinde adım adım Viterbi, sert/yumuşak karar farkı.
4. **Reed-Solomon & GF(2⁸)** — GF(256) toplama/çarpma, RS(255,223) mantığı, hata/erasure düzeltme gösterimi.
5. **LDPC İnanç Yayılımı** — küçük Tanner grafiği; mesaj geçişi adımları, yakınsama, iterasyon sayısı.
6. **Polar Kod & SC/SCL** — kanal kutuplaşması, güvenilir bit kanalları, SC çözüm, liste çözüm (SCL) karşılaştırması.

## Gerçek Fotoğraflar ve Tarihçe (≥ 15)
Wikimedia Commons adayları: Claude Shannon, Richard Hamming, Irving Reed, Gustave Solomon, Andrew Viterbi, Claude Berrou, Robert Gallager, Erdal Arıkan (varsa lisanslı fotoğraf), Mariner/Voyager uzay aracı, CD/DVD, 5G baz istasyonu, uydu çanağı, modem, derin uzay ağı anteni (Goldstone), fiber optik kablo.
- Tarihçe 15 durak: Shannon (1948) → Hamming (1950) → Reed-Solomon (1960) → Viterbi (1967) → Berlekamp-Massey → Voyager ve RS → Turbo kodlar (1993) → LDPC'nin yeniden keşfi (1990'lar) → Polar kodlar (2009) → 5G NR (2018).
- Sahnelerde fotoğraf: 00, 04, 05, 08, 12 bölümlerinde (≥ 6 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (Hamming sendromu, RS GF aritmetiği, Viterbi metrik, LDPC mesaj güncellemesi, polar kutuplaşma).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 15 durak.
- **Ek sekme önerisi:** "Kod Karşılaştırma Tablosu" (kod, oran, kazanç, kullanım: Wi-Fi, 5G, DVB-S2, SSD).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Entropi, kapasite ve kod oranı arasındaki ilişkiyi kurmak"
  2. "Doğrusal blok kodları, sendrom çözmeyi ve Hamming/Reed-Solomon'u uygulamak"
  3. "Evrişimli kodları, trellis yapısını ve Viterbi çözümünü kavramak"
  4. "Turbo, LDPC ve Polar kodların iteratif çözüm mantığını anlamak"
  5. "HARQ, BICM, LLR gibi pratik zincirleri ve donanım kodlayıcılarını tanımak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (15 duraklı, görselli) · Anlatım (~47 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 56, "audioSec": 2820, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Tüm kodlama/çözme adımları gerçek bit dizileriyle çalışan lablarda yapılmalı; grafikler (BER, trellis, Tanner) canlı animasyonlu olmalı.
- Erdal Arıkan'ın Polar kod katkısı doğru ve saygılı biçimde vurgulanmalı; fotoğraf yoksa özgün illüstrasyon kullanılmalı.
- 5G NR Polar/LDPC kullanım yerleri (kontrol kanalı vs veri kanalı) güncel standartla doğrulanmalı.
