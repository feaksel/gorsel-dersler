# 10 · Sıfırdan Ölçüme — Osiloskoptan VNA'ya

> **Klasör / id:** `courses/olcum` · **Sıra:** 10 · **İz:** `donanim` · **İkon:** `gauge`
> **Renkler:** accent `#ffd166`, accent2 `#5ad7e8`, grad `["#ffe9a8", "#f4b63f"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `ÖLÇÜME` · `name`: `Sıfırdan Ölçüme` · `short`: `Ölçüme`
- `fullTitle`: `Sıfırdan Ölçüme — Osiloskoptan VNA'ya` · `category`: `Test & Ölçüm`
- `kicker`: `OSİLOSKOPTAN VNA'YA · TEST VE ÖLÇÜM MÜHENDİSLİĞİ`
- `desc`: "Bir ölçümün neden yanlış olabileceğini bilmek, doğru ölçmekten daha değerlidir. Osiloskop, spektrum analizörü, VNA, güç ölçümü, belirsizlik bütçesi ve SCPI otomasyonuyla laboratuvarın gerçek dünyasını adım adım öğren."
- `blurb`: "Osiloskop, spektrum analizörü, VNA, probe'lar, belirsizlik bütçesi ve SCPI otomasyonuyla doğru ölçmeyi öğren."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "olcum test osiloskop spektrum analizoru vna probe rbw danl kalibrasyon belirsizlik scpi pyvisa jitter goz diyagrami emc"

## Bölüm Haritası (13 bölüm · 54 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Ölçmenin Felsefesi | 3 | — | Birimler, doğruluk/kesinlik, ölçüm hatası, kalibrasyon |
| 01 | Sinyal Kaynakları ve Yük | 4 | — | VG/AWG, 50 Ω, yükleme etkisi, tampon |
| 02 | Osiloskop | 5 | Osiloskop Tezgâhı | Bant genişliği, yükselme süresi, örnekleme, trigger, hafıza |
| 03 | Probe'lar ve Bağlantı | 4 | Osiloskop Tezgâhı | 1x/10x, aktif probe, toprak yayı, diferansiyel, yükleme |
| 04 | Spektrum Analizörü | 5 | Spektrum Analizörü | RBW, VBW, DANL, ortalama, harmonik, faz gürültüsü |
| 05 | Ağ Analizörü (VNA) | 5 | VNA Kalibrasyon & S11 | S-parametreleri, SOLT, port uzatma, zaman alanı, de-embed |
| 06 | Güç ve Enerji Ölçümü | 4 | — | Güç sensörü, wattmetre, PF, akım probu, izolasyon |
| 07 | Dijital Sinyaller ve Sinyal Bütünlüğü | 5 | Göz Diyagramı & Jitter | Göz diyagramı, jitter, kenar hızı, crosstalk, prob etkisi |
| 08 | Frekans, Zaman ve Sayaçlar | 3 | — | Frekans sayacı, saat, Allan varyansı, PLL |
| 09 | EMC Ön Ölçüm ve Saha Testi | 4 | — | LISN, anten, alan probu, pre-compliance |
| 10 | Kalibrasyon, İzlenebilirlik, Belirsizlik | 4 | Belirsizlik Bütçesi | ISO 17025, GUM, hata bütçesi, izlenebilirlik |
| 11 | Otomasyon: SCPI, PyVISA ve Test Dizileri | 4 | SCPI Komut Konsolu | SCPI, VISA, otomatik test, kayıt |
| 12 | Bir Test Sisteminin Doğuşu | 4 | — | Gereksinim, fixture, otomasyon, raporlama |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 54 sahne.

## 6 Laboratuvar
1. **Osiloskop Tezgâhı** — sinyal + gürültü; timebase, kutuplama, trigger, örnekleme oranı; alias ve probe yüklemesini canlı gör.
2. **Spektrum Analizörü** — RBW, VBW, ortalama, referans seviyesi; iki ton + harmonikler, gürültü tabanı ve DANL.
3. **VNA Kalibrasyon & S11** — SOLT adımları; açık/kısa/yük/iletim; kalibrasyon öncesi/sonrası Smith chart ve |S11|.
4. **Belirsizlik Bütçesi Kurucu** — katkıları ekle (kazanç, doğrusallık, çözünürlük, sıcaklık); bileşik belirsizlik ve genişletilmiş (k=2) sonuç.
5. **Göz Diyagramı & Jitter** — bit hızı, gürültü, kenar süresi; göz açıklığı, RMS jitter, maske.
6. **SCPI Komut Konsolu** — sanal cihazlara SCPI komutları gönder; `*IDN?`, `:MEAS:VOLT?`, kayıt ve otomatik test dizisi.

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları: HP 200A audio oscillator (ilk HP ürünü), Tektronix 465 osiloskop, HP 8566/8568 spektrum analizörü, HP 8510 VNA, Fluke multimetre, sinyal jeneratörü, osiloskop probu, logic analyzer, test standı, ilk voltmetre, Weston hücresi, elektrik ölçü aletleri, EMI odası/LISN, kalibrasyon laboratuvarı, faz gürültüsü analizörü, otomatik test sistemi.
- Tarihçe 16 durak: galvanometre → Weston standardı → HP'in doğrusal osilatörü (1939) → Tektronix → örnekleme osiloskopları → VNA (1960'lar) → dijital osiloskop → SCPI/IVI → modern yazılım tabanlı test.
- Sahnelerde fotoğraf: 00, 02, 04, 05, 07, 11 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (yükselme süresi-bant genişliği, RBW-DANL, belirsizlik bütçesi, jitter).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 16 durak.
- **Ek sekme önerisi:** "Ölçüm Kontrol Listesi" (güç açmadan önce, probe seçimi, kalibrasyon).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Ölçüm hatası, belirsizlik ve kalibrasyon kavramlarını doğru kullanmak"
  2. "Osiloskop ve probları bant genişliği, yükleme ve trigger açısından doğru seçmek"
  3. "Spektrum analizöründe RBW, DANL ve ortalama ayarlarını yorumlamak"
  4. "VNA kalibrasyonu, S-parametreleri ve hata düzeltmeyi uygulamak"
  5. "Göz diyagramı/jitter analizi yapmak; SCPI ile otomatik test sistemi kurmak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~45 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 54, "audioSec": 2700, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Enstrüman panelleri (osiloskop, spektrum, VNA ekranları) gerçekçi HUD tipografisiyle çizilmeli; ızgara, eksen, birim ve imleç okumaları doğru olmalı.
- Sayısal değerler gerçek formüllerle hesaplanmalı (ör. tr = 0.35/BW; RBW'ye göre DANL).
- Cihaz adları marka takıntısı olmadan genel "VNA / spektrum analizörü" olarak anılmalı; tarihçe duraklarında gerçek modeller kullanılabilir.
