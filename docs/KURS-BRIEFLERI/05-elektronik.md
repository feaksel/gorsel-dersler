# 05 · Sıfırdan Elektroniğe — Dirençten Yükseltece

> **Klasör / id:** `courses/elektronik` · **Sıra:** 5 · **İz:** `temel` · **İkon:** `opamp`
> **Renkler:** accent `#ff8f6b`, accent2 `#ffd166`, grad `["#ffc2a8", "#ff7a52"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `ELEKTRONİĞE` · `name`: `Sıfırdan Elektroniğe` · `short`: `Elektroniğe`
- `fullTitle`: `Sıfırdan Elektroniğe — Dirençten Yükseltece` · `category`: `Analog Elektronik`
- `kicker`: `DİRENÇTEN YÜKSELTECE · ANALOG TEMELLER`
- `desc`: "Gerilim, akım ve dirençten başlayıp diyot, transistör, op-amp ve filtrelere uzanan analog elektroniğin tamamı: sesli anlatım, özel çizilmiş devre sahneleri ve 6 interaktif laboratuvarla devreleri görerek anla."
- `blurb`: "Dirençten yükseltece: devre yasaları, diyot, BJT/MOSFET, op-amp, filtreler ve gürültü — devreleri görerek öğren."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: `elektronik analog devre direnc ohm kirchhoff thevenin kapasitor induktor diyot bjt mosfet transistor opamp filtre osilator gurultu"`

## Bölüm Haritası (13 bölüm · 54 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Elektriğin ABC'si | 3 | — | Yük, gerilim, akım, direnç, Ohm ve güç; ölçü birimleri |
| 01 | Devre Yasaları ve Ağ Teoremleri | 4 | Devre Çözücü & Thevenin | KCL/KVL, seri-paralel, gerilim bölücü, Thevenin/Norton, süperpozisyon |
| 02 | Kapasitör ve İndüktör: Enerjinin Geçici Hâli | 4 | RC Zaman Sabiti Osiloskobu | Kondansatör/bobin enerjisi, RC/RL, zaman sabiti, empedans |
| 03 | Yarı İletkenin Doğuşu: Diyot | 4 | Diyot Doğrultucu Tezgâhı | PN eklem, band diyagramı, doğrultma, zener, LED |
| 04 | BJT: Akımla Kontrol | 4 | Transistör Karakteristik & Q Noktası | Yapı, β, aktif/doyum/kesim, Q noktası, ortak emetör |
| 05 | MOSFET: Gerilimle Kontrol | 4 | Transistör Karakteristik & Q Noktası | NMOS/PMOS, eşik, kanal, doyum, anahtar olarak MOSFET |
| 06 | Küçük Sinyal ve Yükselteçler | 4 | — | Hibrit model, kazanç, ortak emetör/kaynak, kaskat, sınıf A/AB/D |
| 07 | Geri Besleme ve Kararlılık | 4 | Op-Amp Laboratuvarı | Negatif geri besleme, bant genişliği, empedanslar, Barkhausen, osilatör |
| 08 | Op-Amp: Analogun İsviçre Çakısı | 5 | Op-Amp Laboratuvarı | İdeal op-amp, eviren/evirmeyen, toplayıcı, integral/türev, karşılaştırıcı |
| 09 | Filtreler ve Frekans Dünyası | 4 | Aktif Filtre Tasarımcısı | RC/LC, aktif filtreler, Bode, Butterworth/Chebyshev, Q |
| 10 | Gürültü, Bozulma ve Gerçek Dünya | 4 | — | Termal gürültü, SNR, THD, CMRR/PSRR, toprak döngüsü |
| 11 | Güç Kaynağı ve Regülasyon | 4 | — | Trafo, doğrultucu + kapasitör, lineer regülatör, LDO, buck'a köprü |
| 12 | PCB'ye Doğru: Breadboard'dan Ürüne | 4 | — | Breadboard, lehim, decoupling, toprak, ölçüm, hata avı |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 54 sahne.

## 6 Laboratuvar
1. **Devre Çözücü & Thevenin** — direnç ağı çizer; düğüm gerilimleri, eşdeğer Thevenin direnci/gerilimi ve yük akımını canlı hesaplar.
2. **RC Zaman Sabiti Osiloskopu** — R ve C'yi değiştir; şarj/deşarj eğrisi, %63/%99 süreleri, osiloskop imleçleri.
3. **Diyot Doğrultucu Tezgâhı** — yarım dalga / köprü + kapasitör filtresi; çıkış gerilimi, ripple, diyot akımı, zener regülasyonu.
4. **Transistör Karakteristik & Q Noktası** — çıkış karakteristik eğrileri, yük doğrusu, β ve sıcaklıkla Q kayması; ortak emetör kazancı.
5. **Op-Amp Laboratuvarı** — eviren/evirmeyen/toplayıcı/integral devreleri; kazanç, bant genişliği, doyum ve CMRR göstergesi.
6. **Aktif Filtre Tasarımcısı** — alçak/yüksek geçiren Butterworth/Chebyshev; R-C seçimi, kesim frekansı, Q ve Bode eğrisi.

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları (PD/CC lisansını indirirken doğrula, `docs/KAYNAKCA.md`'ye işle):
Volta pili, Georg Simon Ohm portresi, Gustav Kirchhoff, Lee de Forest triyot, John Bardeen & Walter Brattain, ilk transistör replikası, William Shockley, Jack Kilby, Robert Noyce, μA741 / Fairchild entegresi, Tektronix 465 osiloskop, breadboard devresi, havya/lehim istasyonu, tarihi direnç/kondansatör, elektrik devresi laboratuvarı, güç kaynağı/eğitim seti.
- Tarihçe 16 durak: Volta (1800) → Ohm (1827) → Kirchhoff (1845) → Fleming/De Forest diyot-triyot → Bardeen & Brattain (1947) → Shockley → Kilby/Noyce (1958-59) → μA741 (1968) → sayısal çağ öncesi analog yükselteçler.
- Sahnelerde fotoğraf: 00, 03, 04, 06, 08, 11, 12 bölümlerinde en az birer gerçek fotoğraf (toplam ≥ 8 sahnede).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; toplam ≥ 65 bin karakter (her bölümde ≥ 3 çözümlü örnek: Thevenin, RC, Q noktası, op-amp kazancı, filtre).
- **Mini test:** 26 soru (bölüm başına 2, açıklamalı).
- **Sözlük:** ~150 terim (Türkçe + İngilizce + kategori + bölüm).
- **Tarihçe:** 16 durak (yukarıdaki adaylar).
- **Ek sekme önerisi:** "Formül Föyü" (Ohm, RC, kazanç, filtre kesim frekansı, gürültü).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Devre yasaları ve ağ teoremleriyle her DC devresini sistematik çözmek"
  2. "Kapasitör ve indüktörün geçici davranışı, RC/RL zaman sabitleri ve empedans"
  3. "Diyot, BJT ve MOSFET'in fiziksel çalışması; doğrultucular ve anahtarlama"
  4. "Küçük sinyal yükselteçleri, geri besleme, op-amp devreleri ve aktif filtreler"
  5. "Gürültü, bozulma, regüleli güç kaynakları ve breadboard'dan PCB'ye geçiş"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~45 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 54, "audioSec": 2700, "labs": 6, "questions": 26, "terms": 150 }`.
- `cardStats`: 13 bölüm · 54 sahne · ~45:00 sesli anlatım · 6 lab. `modalStats`: + 26 soru · 150 terim.

## Özel Notlar
- Devre şemaları net, etiketli ve ölçekli çizilmeli; akım yolları animasyonla akmalı (yük taşıyıcı noktalar).
- Op-amp bölümünde sanal toprak ve geri besleme kavramı görsel olarak ispatlanmalı.
- Güvenlik: yüksek gerilim / şebeke uyarıları derinleşme notlarında belirtilmeli (teorik eğitim).
