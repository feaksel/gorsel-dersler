# 13 · Sıfırdan PCB'ye — Şemadan Üretime

> **Klasör / id:** `courses/pcb` · **Sıra:** 13 · **İz:** `donanim` · **İkon:** `board`
> **Renkler:** accent `#a3e635`, accent2 `#5ad7e8`, grad `["#d7f59b", "#7fc41f"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `PCB'YE` · `name`: `Sıfırdan PCB'ye` · `short`: `PCB'ye`
- `fullTitle`: `Sıfırdan PCB'ye — Şemadan Üretime` · `category`: `PCB & Donanım Tasarımı`
- `kicker`: `ŞEMADAN ÜRETİME · PCB VE SİNYAL BÜTÜNLÜĞÜ`
- `desc`: "Bir şemadan fabrikadan çıkmış karta giden yol: katman yığını, empedans kontrollü yollar, dönüş akımları, PDN, diferansiyel çiftler, DFM ve bring-up. Kartı çizerken elektronun nereye gittiğini görerek tasarla."
- `blurb`: "Şemadan üretime: stackup, 50 Ω yollar, dönüş akımları, PDN, diferansiyel çiftler, DFM ve bring-up."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "pcb kart tasarimi stackup empedans mikroserit stripline donus yolu pdn decoupling diferansiyel dfm gerber bring-up sinyal butunlugu"

## Bölüm Haritası (13 bölüm · 54 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Kartın Anatomisi | 3 | — | Substrat, bakır, lehim maskesi, silkscreen, via, pad |
| 01 | Şemadan Netlist'e | 4 | — | Sembol, hiyerarşi, net, ERC, BOM |
| 02 | Katman Yığını ve Malzemeler | 5 | Stackup Kurucu | FR-4, prepreg/core, 2/4/6 katman, dielektrik, kalınlık |
| 03 | Empedans Kontrollü Yollar | 5 | 50 Ω Mikroşerit & Diferansiyel | Mikroşerit, stripline, 50 Ω, diferansiyel 90/100 Ω, Dk |
| 04 | Dönüş Yolları ve Toprak | 4 | Dönüş Yolu & Via | Dönüş akımı, split plane, via, stitching, ground loop |
| 05 | Güç Bütünlüğü | 4 | Decoupling & PDN | PDN, decoupling, ferrit, LDO, hedef empedans |
| 06 | Diferansiyel Çiftler ve Yüksek Hız | 5 | — | Uzunluk eşleme, skew, via stub, sonlandırma, eye |
| 07 | Yerleşim ve Yönlendirme | 4 | — | Placement, katman ataması, kural, length tuning |
| 08 | Isı ve Güç Elektroniği Yerleşimi | 4 | — | Termal via, bakır alan, creepage, izolasyon, snubber |
| 09 | DFM, DFA ve Üretim Çıktıları | 4 | DRC/DFM Kural Denetçisi | DRC, Gerber/ODB++, BOM, CPL, panel, fiducial |
| 10 | EMC ve Sinyal Temizliği | 4 | — | Kenar yayılımı, filtre, ekranlama, ESD, koruma |
| 11 | Bring-up ve Test | 4 | Bring-up Test Sırası | İlk enerji, smoke test, osiloskop, test noktaları, arıza |
| 12 | Vaka: Bir Kartın Doğuşu | 4 | — | Şemadan üretime uçtan uca örnek kart |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 54 sahne.

## 6 Laboratuvar
1. **Stackup Kurucu** — katman sayısı, bakır kalınlığı, prepreg/core; toplam kalınlık, 50 Ω için iz genişliği, empedans tablosu.
2. **50 Ω Mikroşerit & Diferansiyel Hesap** — h, t, εr, w, s; Z0, Zdiff, etki grafikleri.
3. **Decoupling & PDN Seçici** — yük akımı, izin verilen ripple, kapasitör değerleri; hedef empedans, frekans aralığı, yerleşim önerisi.
4. **Dönüş Yolu & Via Görselleştirici** — katman geçişi, dönüş akımı yolu, split plane üzerinden geçen iz; alan döngüsü ve gürültü.
5. **DRC/DFM Kural Denetleyicisi** — clearance, annular ring, min trace/via, silkscreen üstü pad; hataları bul ve düzelt.
6. **Bring-up Test Sırası** — güç rayları kısa devre kontrolü, akım sınırlı ilk enerji, saat/rail ölçümü, test noktası seçimi.

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları: Paul Eisler (PCB mucidi), ilk PCB'li radyo (1940'lar), tarihi devre kartı, breadboard devresi, PCB fabrikası/imalat hattı, çok katmanlı kart kesiti, Gerber/EDA ekranı (uygun lisanslı), lehim istasyonu, SMD bilezikleri, BGA topu, test probu, osiloskop, güç elektroniği kartı, RF kartı, bilgisayar anakartı, eski arcade kartı.
- Tarihçe 16 durak: nokta-nokta lehimleme → Eisler PCB (1943) → tek taraflı kartlar → çift taraflı/through-hole → SMD (1980'ler) → çok katmanlı → HDI/HDI mikro via → esnek/rigid-flex.
- Sahnelerde fotoğraf: 00, 02, 04, 08, 11, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (mikroşerit empedansı, diferansiyel çift, PDN hedef empedansı, termal via).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 16 durak.
- **Ek sekme önerisi:** "PCB Tasarım Kontrol Listesi" (şema, yerleşim, üretim, bring-up).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Katman yığını ve malzeme seçimini empedans ve üretim gereksinimlerine göre yapmak"
  2. "Mikroşerit/stripline ve diferansiyel çift empedanslarını hesaplamak"
  3. "Dönüş akımı yolları, split plane ve via geçişlerinin gürültü etkisini görmek"
  4. "PDN ve decoupling tasarımıyla güç bütünlüğünü sağlamak"
  5. "DFM kuralları, üretim çıktıları ve güvenli bring-up sırasını uygulamak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~45 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 54, "audioSec": 2700, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Kart kesitleri (stackup) katmanlı perspektifle, malzeme etiketleriyle çizilmeli; akım yolları ok animasyonuyla akmalı.
- Empedans hesapları gerçek formüllerle (Hammerstad/Wadell vb. yaklaşımlar) yapılmalı; verify ile doğrulanmalı.
- "Telden Göreve" dersiyle bağlantı kurulabilir (kart seviyesi vs sistem seviyesi kablaj) ama içerik kopyalanmamalı.
