# Kaynakça — Sıfırdan Ölçüme: Osiloskoptan VNA'ya

## 1. Teknik kaynaklar ve standartlar

- **JCGM 100:2008** — *Evaluation of measurement data — Guide to the expression of uncertainty in measurement (GUM)*, BIPM.
- **JCGM 200:2012** — *International Vocabulary of Metrology (VIM)*, 3rd edition.
- **ISO/IEC 17025:2017** — *General requirements for the competence of testing and calibration laboratories*.
- **ILAC-G8:09/2019** — *Guidelines on Decision Rules and Statements of Conformity*.
- **BIPM** — *The International System of Units (SI Brochure)*, 9th edition, 2019.
- **NIST Technical Note 1297** — *Guidelines for Evaluating and Expressing the Uncertainty of NIST Measurement Results*.
- **IEEE Std 488.2-1992** — *IEEE Standard Codes, Formats, Protocols, and Common Commands*.
- **SCPI Consortium** — *SCPI-99: Standard Commands for Programmable Instruments*, 1999.
- **IVI Foundation** — *IVI-3.1: Driver Architecture Specification*; **PXI Systems Alliance** — *PXI-1 Hardware Specification*.
- **CISPR 16-1-2** — *Specification for radio disturbance and immunity measuring apparatus — Coupling devices for conducted disturbance measurements*.
- **CISPR 32:2015+A1:2019** — *Electromagnetic compatibility of multimedia equipment — Emission requirements* (Sınıf A/B limitleri).
- **IEC 61010-2-033** — Ölçü aletleri ve elde tutulan akım probları için güvenlik gereksinimleri (CAT II/III/IV).
- **Keysight Application Note 150** — *Spectrum Analysis Basics* (RBW, DANL, tarama süresi, ortalama, faz gürültüsü).
- **Tektronix** — *XYZs of Oscilloscopes* ve osiloskop probu uygulama notları (bant genişliği, yükselme süresi, prob yüklemesi).
- **Keysight / Rohde & Schwarz VNA uygulama notları** — S parametreleri, SOLT kalibrasyonu, 12-terimli hata modeli, port uzatma, TDR ve de-embed.
- **IPC-2141A** — *Design Guide for High-Speed Controlled Impedance Circuit Boards*.
- **Wikimedia Commons API** — Fotoğraf meta verileri ve lisans doğrulaması (2026-12-18).

## 2. Ders içi doğrulama

Tüm sayısal örnekler `scripts/verify-numbers.mjs` (`npm run verify`) ile doğrulanır; laboratuvarlar aynı formülleri tarayıcıda canlı hesaplar. Araştırma notları `docs/arastirma/` altındadır.

## 3. Fotoğraf lisans ve atıf tablosu (Wikimedia Commons)

Tüm fotoğraflar Wikimedia Commons'tan indirilmiştir; yalnızca **Public Domain, CC0, CC BY ve CC BY-SA** lisanslı dosyalar kullanılmıştır. Dosyalar `public/img/history/` altında WebP olarak saklanır; indirme meta verileri `public/img/history/_downloads.json` dosyasındadır.

| Dosya | Konu | Commons URL | Yazar | Lisans |
|---|---|---|---|---|
| `img/history/galvanometer.webp` | Hareketli bobinli galvanometre (19. yy) | https://commons.wikimedia.org/wiki/File:A_moving_coil_galvanometer._Wellcome_M0016397.jpg | Wellcome Collection (Wellcome Images) | CC BY 4.0 |
| `img/history/weston-standard.webp` | Weston standart hücresi çizimi (1905) | https://commons.wikimedia.org/wiki/File:Weston_cell_illustration.jpg | Anonymous (New International Encyclopedia, 1905) | Public domain |
| `img/history/hp200a.webp` | HP 200A ses osilatörü (1939) | https://commons.wikimedia.org/wiki/File:Hp200a-front-panel.JPG | Colin (Flickr) | CC BY-SA 2.0 |
| `img/history/tek475a.webp` | Tektronix 475A osiloskop (1977) | https://commons.wikimedia.org/wiki/File:Tektronix_Oscilloscope_475A.jpg | Pittigrilli (Wikimedia Commons) | CC BY-SA 4.0 |
| `img/history/probe.webp` | 10x pasif osiloskop probu | https://commons.wikimedia.org/wiki/File:Oscilloscope_probe.jpg | Severino666 (Wikimedia Commons) | Public domain |
| `img/history/tds1001b.webp` | Tektronix TDS 1001B dijital osiloskop | https://commons.wikimedia.org/wiki/File:Tektronix_TDS_1001B_Oscilloscope.jpg | Flygklubben (Wikimedia Commons) | CC BY-SA 4.0 |
| `img/history/hp8560e.webp` | HP 8560E spektrum analizörü (30 Hz–2,9 GHz) | https://commons.wikimedia.org/wiki/File:HP-8560E-Spectrum-Analyzer_23.jpg | Thomas Schanz (Wikimedia Commons) | CC BY-SA 4.0 |
| `img/history/vna-cal.webp` | NIST vektör ağ analizörü kalibrasyonu | https://commons.wikimedia.org/wiki/File:Network_Analyzer_Calibration_(5940499893).jpg | National Institute of Standards and Technology (NIST) | Public domain |
| `img/history/vna-zva40.webp` | Rohde & Schwarz ZVA40 vektör ağ analizörü | https://commons.wikimedia.org/wiki/File:Netzwerkanalysator_ZVA40_RSD.jpg | Rohde & Schwarz GmbH & Co. KG | CC BY 3.0 |
| `img/history/fluke87.webp` | Fluke 87 True-RMS multimetre | https://commons.wikimedia.org/wiki/File:Fluke_87_multimeter.jpg | Alex P. Kok (Wikimedia Commons) | CC BY-SA 4.0 |
| `img/history/power-meter.webp` | Metrix dijital güç analizörü | https://commons.wikimedia.org/wiki/File:Metrix_power_meter_showing_voltage,_curren,_active_power.jpg | Christiankral (Wikimedia Commons) | CC BY 4.0 |
| `img/history/logic-analyzer.webp` | HP 1653B lojik analizör | https://commons.wikimedia.org/wiki/File:Hewlett-Packard_1653B_Logic_analyzer.jpg | DGtal (Wikimedia Commons) | CC BY-SA 4.0 |
| `img/history/lisn.webp` | Schwarzbeck NSLK 8127 LISN (CISPR 16) | https://commons.wikimedia.org/wiki/File:Schwarzbeck_NSLK_8127.jpg | Schwarzbeck Mess-Elektronik | CC BY-SA 3.0 |
| `img/history/bench1967.webp` | AN-APQ-120 test tezgâhı (1967) | https://commons.wikimedia.org/wiki/File:AN-APQ-120_in_test_bench,_1967_-_National_Electronics_Museum_-_DSC00368.JPG | Daderot (Wikimedia Commons) | CC0 |
| `img/history/pxi-chassis.webp` | NI PXI-1033 modüler enstrüman şasisi | https://commons.wikimedia.org/wiki/File:NI_PXI-1033_20080915.jpg | Infestor (Wikimedia Commons) | CC BY 3.0 |
| `img/history/metrolab.webp` | Metrolab kalibrasyon laboratuvarı | https://commons.wikimedia.org/wiki/File:Metrolab.jpg | Clara Martínez Garza (Wikimedia Commons) | CC0 |

### Atıf biçimi

Sahnelerde ve tarihçe kartlarında kısa atıf (`Foto: Wikimedia Commons · <lisans>` veya yazar + lisans) gösterilir. Yeniden dağıtımda aşağıdaki tam atıf kullanılmalıdır:

- **Hareketli bobinli galvanometre (19. yy)** — “A moving coil galvanometer. Wellcome M0016397.jpg”, Wellcome Collection (Wellcome Images) , CC BY 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:A_moving_coil_galvanometer._Wellcome_M0016397.jpg
- **Weston standart hücresi çizimi (1905)** — “Weston cell illustration.jpg”, Anonymous (New International Encyclopedia, 1905) , Public domain, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Weston_cell_illustration.jpg
- **HP 200A ses osilatörü (1939)** — “Hp200a-front-panel.JPG”, Colin (Flickr) , CC BY-SA 2.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Hp200a-front-panel.JPG
- **Tektronix 475A osiloskop (1977)** — “Tektronix Oscilloscope 475A.jpg”, Pittigrilli (Wikimedia Commons) , CC BY-SA 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Tektronix_Oscilloscope_475A.jpg
- **10x pasif osiloskop probu** — “Oscilloscope probe.jpg”, Severino666 (Wikimedia Commons) , Public domain, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Oscilloscope_probe.jpg
- **Tektronix TDS 1001B dijital osiloskop** — “Tektronix TDS 1001B Oscilloscope.jpg”, Flygklubben (Wikimedia Commons) , CC BY-SA 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Tektronix_TDS_1001B_Oscilloscope.jpg
- **HP 8560E spektrum analizörü (30 Hz–2,9 GHz)** — “HP-8560E-Spectrum-Analyzer 23.jpg”, Thomas Schanz (Wikimedia Commons) , CC BY-SA 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:HP-8560E-Spectrum-Analyzer_23.jpg
- **NIST vektör ağ analizörü kalibrasyonu** — “Network Analyzer Calibration (5940499893).jpg”, National Institute of Standards and Technology (NIST) , Public domain, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Network_Analyzer_Calibration_(5940499893).jpg
- **Rohde & Schwarz ZVA40 vektör ağ analizörü** — “Netzwerkanalysator ZVA40 RSD.jpg”, Rohde & Schwarz GmbH & Co. KG , CC BY 3.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Netzwerkanalysator_ZVA40_RSD.jpg
- **Fluke 87 True-RMS multimetre** — “Fluke 87 multimeter.jpg”, Alex P. Kok (Wikimedia Commons) , CC BY-SA 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Fluke_87_multimeter.jpg
- **Metrix dijital güç analizörü** — “Metrix power meter showing voltage, curren, active power.jpg”, Christiankral (Wikimedia Commons) , CC BY 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Metrix_power_meter_showing_voltage,_curren,_active_power.jpg
- **HP 1653B lojik analizör** — “Hewlett-Packard 1653B Logic analyzer.jpg”, DGtal (Wikimedia Commons) , CC BY-SA 4.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Hewlett-Packard_1653B_Logic_analyzer.jpg
- **Schwarzbeck NSLK 8127 LISN (CISPR 16)** — “Schwarzbeck NSLK 8127.jpg”, Schwarzbeck Mess-Elektronik , CC BY-SA 3.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Schwarzbeck_NSLK_8127.jpg
- **AN-APQ-120 test tezgâhı (1967)** — “AN-APQ-120 in test bench, 1967 - National Electronics Museum - DSC00368.JPG”, Daderot (Wikimedia Commons) , CC0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:AN-APQ-120_in_test_bench,_1967_-_National_Electronics_Museum_-_DSC00368.JPG
- **NI PXI-1033 modüler enstrüman şasisi** — “NI PXI-1033 20080915.jpg”, Infestor (Wikimedia Commons) , CC BY 3.0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:NI_PXI-1033_20080915.jpg
- **Metrolab kalibrasyon laboratuvarı** — “Metrolab.jpg”, Clara Martínez Garza (Wikimedia Commons) , CC0, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Metrolab.jpg

## 4. Ek notlar

- Tarihçe duraklarında gerçek modeller kullanılmış, ders anlatımı ve sahnelerde marka takıntısından kaçınılarak genel “osiloskop / spektrum analizörü / VNA” terimleri tercih edilmiştir.
- Bazı tarihçe duraklarında fotoğrafın üretim dönemi ile anlatılan tarihsel dönem farklıdır; bu durum kart metninde ve alt atıfta açıkça belirtilmiştir.
