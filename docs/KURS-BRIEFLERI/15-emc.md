# 15 · Sıfırdan EMC'ye — Gürültüden Uyuma

> **Klasör / id:** `courses/emc` · **Sıra:** 15 · **İz:** `donanim` · **İkon:** `shield`
> **Renkler:** accent `#ff6b6b`, accent2 `#ffb347`, grad `["#ffaaaa", "#f04c4c"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 55 sahne · ~46 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `EMC'YE` · `name`: `Sıfırdan EMC'ye` · `short`: `EMC'ye`
- `fullTitle`: `Sıfırdan EMC'ye — Gürültüden Uyuma` · `category`: `Elektromanyetik Uyumluluk`
- `kicker`: `GÜRÜLTÜDEN UYUMA · ELEKTROMANYETİK UYUMLULUK`
- `desc`: "Gürültünün nereden doğduğunu, hangi yoldan kaçtığını ve nasıl durdurulacağını öğren: kuplaj yolları, topraklama, ekranlama, filtreler, PCB ve kablo düzeni, DO-160G ve MIL-STD-461G testleri, ön uyumluluk ölçümü ve saha vakaları."
- `blurb`: "Gürültüden uyuma: kuplaj yolları, topraklama, ekranlama, filtreler, PCB EMC ve DO-160G / MIL-STD-461G."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "emc emi elektromanyetik uyumluluk gurultu ekranlama topraklama bonding ferrit filtre do-160g mil-std-461g esd lisn on uyumluluk"

## Bölüm Haritası (13 bölüm · 55 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Gürültünün Doğası | 3 | — | EMI/EMC/EMS ayrımı, frekans ve dalga boyu, gürültü bütçesi |
| 01 | EMI Kaynakları ve Kuplaj Yolları | 5 | Common/Differential Mode | İletim/ışıma, kapasitif/endüktif kuplaj, ortak/topoğraf mod |
| 02 | Emisyon Ölçümü ve Standartlar | 4 | — | CISPR, EN 55032, FCC, bantlar, LISN, ölçüm odası |
| 03 | Topraklama ve Bonding | 5 | Döngü Alanı & Yerleşim | Toprak türleri, yıldız/çok nokta/hibrit, ground loop, bonding |
| 04 | Ekranlama | 4 | Ekranlama Etkinliği | Faraday kafesi, SE, açıklıklar, ferrit, ekran sonlandırma |
| 05 | Filtreler | 5 | Ferrit & Filtre Seçici | Common/diff mode, ferrit boncuk, LC, Pi, feedthrough |
| 06 | Kablolar, Konektörler, Yerleşim | 4 | Döngü Alanı & Yerleşim | Çift burgu, ekran, döngü alanı, yönlendirme, ayırma |
| 07 | PCB'de EMC | 4 | — | Dönüş yolu, katman, decoupling, kenar, clock |
| 08 | Bağışıklık (Immunity) | 4 | ESD/Surge Koruma | ESD, EFT, surge, RF immunity |
| 09 | Havacılık ve Savunma: DO-160G, MIL-STD-461G | 5 | DO-160G / MIL-STD-461G | Bölümler, profiller, test kurulumları |
| 10 | Sinyal Bütünlüğü ve EMC Kesişimi | 4 | — | Yansıma, ringing, crosstalk, probe etkisi |
| 11 | Ön Uyumluluk Laboratuvarı | 4 | — | Spektrum, prob, LISN, akım pensi, teşhis |
| 12 | Saha Vakaları ve Tasarım Kuralları | 4 | — | Vaka analizleri, 20 kural, kontrol listesi |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 55 sahne.

## 6 Laboratuvar
1. **Common/Differential Mode Ayırt Edici** — sinyal + gürültü; faz/akım yönünü değiştirerek diferansiyel ve ortak mod bileşenlerini ayır.
2. **Ferrit & Filtre Seçici** — hedef frekans ve gürültü türü; ferrit boncuk, common-mode choke, LC/Pi filtre; ekleme kaybı eğrisi.
3. **Ekranlama Etkinliği & Açıklık Rezonansı** — açıklık boyutu/şekli, frekans; sızıntı ve rezonans tepe noktaları.
4. **Döngü Alanı & Kablo Yerleşimi** — iki iletken arası mesafe ve dönüş yolu; döngü alanı, endüklenen gerilim, manyetik alan.
5. **DO-160G / MIL-STD-461G Profil Seçici** — platform/konum seç; ilgili bölümler, seviyeler ve test özet kartı (eğitim amaçlı).
6. **ESD/Surge Koruma Zinciri** — TVS, seri direnç, ferrit, kapasitör; darbe enerjisi, kalan gerilim ve yükü koruma.

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları: Michael Faraday portresi, Faraday kafesi, Heinrich Hertz, anekoik oda, EMI test odası, LISN cihazı, ferrit boncuk/klips, koaksiyel kablo kesiti, ekranlı kablo, uçak gövdesi/aviynik rack, yıldırım, ESD simülatörü, spektrum analizörü, akım probu, test düzeneği, askeri test sahası.
- Tarihçe 16 durak: Faraday kafesi (1836) → Hertz deneyleri → radyo girişimi → FCC (1934) → askeri standartlar (MIL-STD) → CISPR → DO-160 → Avrupa EMC Direktifi (1989/2004) → modern ön uyumluluk.
- Sahnelerde fotoğraf: 00, 03, 04, 09, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (döngü alanı, SE hesabı, filter ekleme kaybı, ESD enerjisi, DO-160 seviye seçimi).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 16 durak.
- **Ek sekme önerisi:** "EMC Tasarım Kuralları" (20 kural + topraklama/ekranlama kontrol listesi).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "EMI kaynaklarını ve iletim/ışıma kuplaj yollarını ayırt etmek"
  2. "Topraklama, bonding ve ekranlama ile döngü alanını küçültmek"
  3. "Common/diferansiyel mod filtreleri ve ferritleri doğru seçmek"
  4. "PCB ve kablo yerleşiminde EMC dostu tasarım kurallarını uygulamak"
  5. "DO-160G / MIL-STD-461G test mantığını ve ön uyumluluk teşhisini kavramak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~46 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 55, "audioSec": 2760, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Standart bölüm/seviye bilgileri açık kaynaklardan doğrulanmalı; kesin test prosedürü veya "geçer" iddiası yerine eğitim/farkındalık dili kullanılmalı.
- Görsellerde alan çizgileri, akım döngüleri ve spektrumlar canlı animasyonla akmalı.
- Aviyonik kablaj dersiyle çapraz bağlantı kurulabilir (EWIS + EMC) ama içerik tekrarı olmamalı.
