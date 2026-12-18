# 08 · Sıfırdan Güce — Anahtardan Şebekeye

> **Klasör / id:** `courses/guc` · **Sıra:** 8 · **İz:** `donanim` · **İkon:** `bolt`
> **Renkler:** accent `#ffb347`, accent2 `#ff7a4d`, grad `["#ffd98a", "#ff9a2e"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 54 sahne · ~45 dk anlatım · 6 lab · 26 soru · ~150 terim · 16 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `GÜCE` · `name`: `Sıfırdan Güce` · `short`: `Güce`
- `fullTitle`: `Sıfırdan Güce — Anahtardan Şebekeye` · `category`: `Güç Elektroniği`
- `kicker`: `ANAHTARDAN ŞEBEKEYE · GÜÇ ELEKTRONİĞİ`
- `desc`: "Bir MOSFET'in anahtarlamasından şebekeye bağlı invertere: buck/boost, izoleli topolojiler, PWM kontrolü, harmonikler, çok seviyeli inverterler, motor sürücüleri ve SiC/GaN çağı. Dalga formlarını canlı görerek tasarla."
- `blurb`: "Anahtardan şebekeye: buck/boost, izoleli topolojiler, PWM, çok seviyeli inverterler, FOC ve SiC/GaN."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "guc elektronigi inverter buck boost pwm mosfet igbt sic gan konvertor harmonik thd foc motor surucu sebekeye bagli inverter chb cok seviyeli"

## Bölüm Haritası (13 bölüm · 54 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Güç Elektroniğine Giriş | 3 | — | Neden anahtarlamalı? lineer vs anahtarlamalı, uygulama alanları |
| 01 | Yarı İletken Anahtarlar | 5 | PWM Harmonik & Kayıp | Diyot, MOSFET, IGBT, SiC/GaN, sürme, iletim/anahtarlama kayıpları |
| 02 | Doğrultucular ve Güç Faktörü | 4 | — | Yarım/tam dalga, köprü, kapasitör filtresi, PF/THD, PFC |
| 03 | Buck, Boost, Buck-Boost | 5 | Buck/Boost Dalga Formu | CCM/DCM, gerilim dönüşüm oranı, ripple, akım dalgası |
| 04 | İzoleli Topolojiler | 4 | — | Flyback, forward, push-pull, yarım/köprü, LLC rezonans |
| 05 | PWM, Kontrol ve Döngü | 4 | PWM Harmonik & Kayıp | PWM, akım/gerilim modu, kompanzasyon, dead-time |
| 06 | Manyetikler ve Termal | 4 | Kayıp & Verim Bütçesi | İndüktör, trafo, çekirdek kayıpları, skin, ısı yönetimi |
| 07 | Harmonikler ve Çok Seviyeli İnverterler | 5 | Çok Seviyeli CHB Sentezi | THD, NPC, CHB hücreleri, basamak ekleme, MMC |
| 08 | AC Motor Sürücüleri ve FOC | 4 | FOC Vektör Kontrol | DC/AC motor, V/f, vektör kontrol, FOC, sensörsüz |
| 09 | Şebeke Bağlantılı İnverterler | 4 | Şebeke Bağlantılı Inverter & PLL | PLL, senkronizasyon, ada modu, şebeke desteği, depolama |
| 10 | DC-DC Dönüştürücü Tasarımı | 4 | Buck/Boost Dalga Formu | Spesifikasyon, endüktans, anahtar, snubber, geri besleme |
| 11 | EMC, Koruma ve Güvenilirlik | 4 | — | dv/dt, topraklama, sürücü, aşırı akım, arıza modları |
| 12 | Gücün Geleceği | 4 | — | SiC/GaN, kablosuz güç, V2G, veri merkezi gücü, şebeke ölçeği |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 54 sahne.

## 6 Laboratuvar
1. **Buck/Boost Dalga Formu Laboratuvarı** — V_in, D, L, C, f_sw; anahtar gerilimi, indüktör akımı (CCM/DCM sınırı), ripple, çıkış gerilimi.
2. **PWM Harmonik & Kayıp** — PWM üret, FFT ile harmonik spektrumu; THD, iletim + anahtarlama kaybı, sıcaklık etkisi.
3. **Çok Seviyeli CHB İnverter Sentezi** — hücre sayısı ve DC gerilimi; basamak sayısı, çıkış dalga formu, THD karşılaştırması (2/3/5 seviye).
4. **Kayıp & Verim Bütçesi** — R_DS(on), Q_g, f_sw, sıcaklık; toplam kayıp, verim eğrisi, soğutucu ihtiyacı.
5. **FOC Vektör Kontrol Tezgâhı** — I_d/I_q, Clarke/Park dönüşümü, akım halkası; tork ve hız yanıtı.
6. **Şebeke Bağlantılı Inverter & PLL** — şebeke gerilimi, PLL kilidi, aktif/reaktif güç, senkronizasyon.

## Gerçek Fotoğraflar ve Tarihçe (≥ 16)
Wikimedia Commons adayları: SCR/thyristor, IGBT modülü, SiC wafer/GaN HEMT, Tesla ve Westinghouse (AC akım savaşı), ilk transistor, güç santrali türbini, HVDC dönüştürücü istasyonu, elektrikli araç şarj istasyonu, uydu güneş panelleri, laboratuvar güç kaynağı, elektrik motoru, güç elektroniği laboratuvarı, fotovoltaik inverter, batarya paketi, DC hızlı şarj, transformatör.
- Tarihçe 16 durak: voltaik pil → Faraday → AC/DC savaşı (1880'ler) → cıva ark doğrultucu → SCR (1957) → IGBT (1980'ler) → sayısal kontrol → SiC/GaN (2010'lar+).
- Sahnelerde fotoğraf: 00, 01, 04, 06, 08, 09, 12 bölümlerinde (≥ 8 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 65 bin karakter; çözümlü örnekler (buck D oranı, endüktans seçimi, kayıp/verim, CHB basamak, FOC dönüşümleri).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 16 durak.
- **Ek sekme önerisi:** "Dönüştürücü Seçim Tablosu" (topoloji, uygulama, avantaj/dezavantaj).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Anahtarlamalı güç dönüşümünün temel ilkelerini ve yarı iletken anahtarları tanımak"
  2. "Buck, boost ve izoleli topolojilerin dalga formlarını ve tasarım denklemlerini çözmek"
  3. "PWM kontrolü, geri besleme, kayıp bütçesi ve termal tasarım yapmak"
  4. "Harmonikleri anlamak; NPC/CHB gibi çok seviyeli inverterleri sentezlemek"
  5. "FOC ile motor sürmek; şebekeye bağlı inverter ve PLL akışını kurmak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (16 duraklı, görselli) · Anlatım (~45 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 16 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 54, "audioSec": 2700, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Dalga formları osiloskop estetiğinde (grid, imleç, zaman/gerilim ölçeği) çizilmeli; her sahne canlı anahtarlama animasyonu içermeli.
- "Çok seviyeli inverter" bölümünde CHB hücre yapısı ve basamak sentezi görsel olarak ispatlanmalı.
- Yüksek gerilim güvenliği uyarıları derinleşme notlarında yer almalı (teorik/simülasyon eğitimi).
