# Araştırma Notu 03 — Fotoğraf Arşivi, Lisanslar ve Tarihçe Notları

**Ders:** Sıfırdan Ölçüme — Osiloskoptan VNA'ya (`courses/olcum`)
**Kapsam:** `public/img/history/` (16 fotoğraf), `docs/KAYNAKCA.md`, `src/data/timeline.js`
**Durum:** Wikimedia Commons API'sinden doğrulanmış lisans/atıf kaydı — 2026-12-18

## 1. Yöntem

Tüm fotoğraflar Wikimedia Commons API'sinden (`action=query&prop=imageinfo&iiprop=url|size|extmetadata`) sorgulandı; yalnızca **Public Domain, CC0, CC BY veya CC BY-SA** lisanslı dosyalar kullanıldı. NC/ND veya FAL lisanslı adaylar elendi. Dosyalar `scripts/fetch_images.py` ile indirildi, en fazla 1100–1200 px genişliğe küçültüldü, WebP (kalite 62–84, ≤ 180 KB) olarak kaydedildi. Kaynak meta veriler `public/img/history/_downloads.json` dosyasında saklanır.

## 2. Seçilen 16 fotoğraf ve doğrulanan künyeler

| # | Dosya | Wikimedia Commons dosyası | Lisans | Kullanım |
|---|---|---|---|---|
| 1 | `galvanometer.webp` | *A moving coil galvanometer. Wellcome M0016397.jpg* | CC BY 4.0 (Wellcome Collection) | Tarihçe 1820; Bölüm 00 |
| 2 | `weston-standard.webp` | *Weston cell illustration.jpg* | Public domain | Tarihçe 1893 (1905 NIE çizimi) |
| 3 | `hp200a.webp` | *Hp200a-front-panel.JPG* | CC BY-SA 2.0 (Colin) | Tarihçe 1939; Bölüm 01 |
| 4 | `tek475a.webp` | *Tektronix Oscilloscope 475A.jpg* | CC BY-SA 4.0 (Pittigrilli) | Tarihçe 1946→1977; Bölüm 02 |
| 5 | `probe.webp` | *Oscilloscope probe.jpg* | Public domain (Severino666) | Tarihçe 1960'lar; Bölüm 03 |
| 6 | `vna-zva40.webp` | *Netzwerkanalysator ZVA40 RSD.jpg* | CC BY 3.0 (Rohde & Schwarz) | Tarihçe 1960'lar VNA anlatısı; Bölüm 05 |
| 7 | `bench1967.webp` | *AN-APQ-120 in test bench, 1967 - National Electronics Museum - DSC00368.JPG* | CC0 (Daderot) | Tarihçe 1967; Bölüm 11 |
| 8 | `logic-analyzer.webp` | *Hewlett-Packard 1653B Logic analyzer.jpg* | CC BY-SA 4.0 (DGtal) | Tarihçe 1980'ler; Bölüm 07 |
| 9 | `fluke87.webp` | *Fluke 87 multimeter.jpg* | CC BY-SA 4.0 (Alex P. Kok) | Tarihçe 1980'ler |
| 10 | `hp8560e.webp` | *HP-8560E-Spectrum-Analyzer 23.jpg* | CC BY-SA 4.0 (Thomas Schanz) | Tarihçe 1990'lar; Bölüm 04 |
| 11 | `tds1001b.webp` | *Tektronix TDS 1001B Oscilloscope.jpg* | CC BY-SA 4.0 (Flygklubben) | Tarihçe 1990'lar |
| 12 | `pxi-chassis.webp` | *NI PXI-1033 20080915.jpg* | CC BY 3.0 (Infestor) | Tarihçe 1990→1998; Bölüm 11 |
| 13 | `lisn.webp` | *Schwarzbeck NSLK 8127.jpg* | CC BY-SA 3.0 (Schwarzbeck Mess-Elektronik) | Tarihçe 2000'ler; Bölüm 09 |
| 14 | `power-meter.webp` | *Metrix power meter showing voltage, curren, active power.jpg* | CC BY 4.0 (Christiankral) | Tarihçe 2000'ler; Bölüm 06 |
| 15 | `vna-cal.webp` | *Network Analyzer Calibration (5940499893).jpg* | Public domain (NIST) | Tarihçe 2010'lar; Bölüm 05 |
| 16 | `metrolab.webp` | *Metrolab.jpg* | CC0 (Clara Martínez Garza) | Tarihçe 2020'ler; Bölüm 10 |

> Not: Bazı Commons dosya adlarında yazım hatası kaynaklıdır (ör. `curren`); dosya adı API'de birebir bu şekilde geçtiği için korunmuştur. Tarihçe duraklarında fotoğrafın çekildiği dönem ile metinde anlatılan tarihsel dönem açıkça ayrıştırılmıştır (ör. 1946'da kurulan Tektronix anlatılırken 1977 üretimi 475A fotoğrafı "1977" etiketiyle gösterilir; 1960'larda başlayan VNA anlatılırken modern ZVA40 fotoğrafı açıkça "güncel model" olarak belirtilir).

## 3. Tarihsel doğrulama notları

- **Galvanometre (1820'ler):** Ørsted'in 1820'de akımın manyetik iğneyi saptırdığını bulmasının ardından Schweigger çok turlu (çarpan) galvanometreyi geliştirdi. Wellcome fotoğrafındaki hareketli bobinli (D'Arsonval tipi) tasarım 1880'lerde olgunlaştı; tarihçe metni bu ayrımı korur.
- **Weston standard hücresi (1893):** Weston kadmiyum sülfatlı doygun hücresi 20 °C'de yaklaşık `1,0183 V` verir; 20. yüzyıl başında uluslararası volt referansı olarak kullanıldı. Görsel, 1905 tarihli *New International Encyclopedia* çizimidir (PD).
- **HP 200A (1939):** Bill Hewlett ve David Packard'ın ilk ürünü; tungsten lambalı otomatik genlik denetimi düşük distorsiyonlu sinüs üretiyordu. Ders anlatımında fiyat (`54,50 USD`) ve Walt Disney Studios'un ilgisi aktarılır; belirli frekans aralığı iddiasından kaçınılır.
- **Tektronix (1946) ve 475A (1977):** 1946'da Portland'da kurulan Tektronix tetiklemeli süpürmeyi yaygınlaştırdı; 475A 1977'de üretime giren taşınabilir analog osiloskoptur (Commons açıklaması).
- **HP 8560E:** 30 Hz–2,9 GHz aralıklı taşınabilir spektrum analizörü (Commons açıklaması; tracking generator seçeneği opsiyon 002).
- **NIST VNA kalibrasyonu:** NIST'in yayımladığı kamu malı fotoğraf; vektör ağ analizörlerinin performans doğrulamasını gösterir.
- **LISN (Schwarzbeck NSLK 8127):** CISPR 16 uyumlu V-tipi LISN, 9 kHz–30 MHz (Commons açıklaması).
- **Fluke 87 / 80 serisi:** Saha tipi True-RMS multimetre; tarihçede belirli bir üretim yılı yerine "1980'ler" dönemi kullanılır.
- **NI PXI-1033:** PXI şasi fotoğrafı; SCPI (1990), PXI (1997) ve IVI (1998) standartlarının tarihçesi metinde ayrıca anılır.

## 4. Kullanılmayan adaylar

- `Oszilloskop Tastkopf 10x IMGP3769 smial wp.jpg`: FAL lisanslı olduğundan kullanılmadı.
- `Weston cell - Hanford B Reactor ...jpg`: Commons açıklamasında "bunun Weston hücresi olduğunu düşünüyorum" ifadesi bulunduğundan ve dış görünüşü belirsiz olduğundan daha net olan PD çizim tercih edildi.
- `Fluke 87 III True RMS Multimeter.jpg`: CC BY 2.0 uygun olsa da 87 serisi için daha temiz ürün fotoğrafı (`Fluke 87 multimeter.jpg`) seçildi.

## 5. Fotoğrafların sahnelerde kullanımı

- Bölüm 00: `galvanometer.webp` (s3)
- Bölüm 01: `hp200a.webp` (s1)
- Bölüm 02: `tek475a.webp` (s1)
- Bölüm 03: `probe.webp` (s1)
- Bölüm 04: `hp8560e.webp` (s1)
- Bölüm 05: `vna-zva40.webp` (s1), `vna-cal.webp` (s3)
- Bölüm 06: `power-meter.webp` (s2)
- Bölüm 07: `logic-analyzer.webp` (s1)
- Bölüm 09: `lisn.webp` (s1)
- Bölüm 10: `metrolab.webp` (s1)
- Bölüm 11: `bench1967.webp` (s1), `pxi-chassis.webp` (s2)
- Tarihçe: 16 durağın tamamı

Böylece 11 ayrı bölümde (istek: ≥ 6) gerçek fotoğraf sahnelerin içinde kullanılmıştır.
