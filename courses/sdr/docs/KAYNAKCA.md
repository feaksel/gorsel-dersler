# Kaynakça ve Fotoğraf Lisansları — Sıfırdan SDR'a

## 1. Teknik kaynaklar ve standartlar

- **SDR mimarisi ve donanım**: Ettus Research / Analog Devices ürün belgeleri (USRP B210, ADALM-PLUTO), Great Scott Gadgets HackRF One belgeleri, osmocom RTL-SDR wiki, RTL-SDR Blog donanım notları.
- **Örnekleme, DDC, FFT ve filtreler**: A. V. Oppenheim & R. W. Schafer, *Discrete-Time Signal Processing*; J. G. Proakis & D. G. Manolakis, *Digital Signal Processing*; Cooley & Tukey (1965), *An Algorithm for the Machine Calculation of Complex Fourier Series*, Math. Comp. 19, 297–301; fred harris (1978), *On the Use of Windows for Harmonic Analysis with the DFT*.
- **Sayısal haberleşme ve senkronizasyon**: J. G. Proakis & M. Salehi, *Digital Communications*; B. Sklar, *Digital Communications*; M. Rice, *Digital Communications: A Discrete-Time Approach* (Costas, zamanlama, interpolatör); ETSI / 3GPP TS 38.211 (OFDM numeroloji, Δf = 15·2^µ kHz).
- **Kodlama ve çerçeveleme**: R. W. Hamming (1950), *Error Detecting and Error Correcting Codes*; ICAO Annex 10 Cilt III ve RTCA DO-260B (Mode S / ADS-B); pyModeS açık kaynak çözücü referansı (BDS 0,5 / 0,8 / 0,9 alan yerleşimleri); Peterson & Brown (1961), CRC kuramı.
- **Yayın FM'i**: ITU-R BS.450, EBU R68 (de-emphasis, stereo MPX, RDS).
- **NOAA APT**: NOAA KLM User's Guide §4.2; Wikipedia "Automatic picture transmission"; noaa-apt projesi "How it works"; NOAA OSPO 19 Ağustos 2025 NOAA-15 hizmet dışı duyurusu (MSG_20250819_1547).
- **AIS**: ITU-R M.1371-5 (9600 baud GMSK, HDLC çerçeve, MMSI/konum/hız alanları).
- **FT8 ve APRS**: WSJT-X dokümantasyonu (Franke & Taylor, 2017); IARU Bölge 1 APRS frekans önerisi (144,800 MHz).
- **Yasal çerçeve**: 5809 sayılı Elektronik Haberleşme Kanunu ve BTK ikincil mevzuatı; amatör telsizcilik sınav ve çağrı işareti düzenlemeleri. Bu ders hukuki tavsiye değildir.

## 2. Wikimedia Commons fotoğrafları — lisans ve atıf tablosu

Tüm fotoğraflar Wikimedia Commons API'sinden doğrulanmış 17 dosyadır. Lisanslar yalnızca **Public Domain, CC0, CC BY veya CC BY-SA** arasından seçilmiştir; NC/ND lisanslı dosya kullanılmamıştır. Dosyalar `scripts/fetch_images.py` ile indirilip WebP'ye (≤ 1200 px, ≤ 180 KB) dönüştürülmüştür.

| Dosya | Konu | Commons dosyası / URL | Yazar | Lisans |
|---|---|---|---|---|
| `img/history/lamarr.webp` | Hedy Lamarr, 1944 film tanıtım fotoğrafı | [Hedy Lamarr Publicity Photo for The Heavenly Body 1944.jpg](https://commons.wikimedia.org/wiki/File%3AHedy_Lamarr_Publicity_Photo_for_The_Heavenly_Body_1944.jpg) | Bilinmeyen stüdyo fotoğrafçısı (MGM) | Public domain |
| `img/history/tesla.webp` | Nikola Tesla, 1890 dolayları | [Tesla circa 1890.jpeg](https://commons.wikimedia.org/wiki/File%3ATesla_circa_1890.jpeg) | Napoleon Sarony | Public domain |
| `img/history/antheil.webp` | George Antheil, 1927 | [Antheil 1927.jpg](https://commons.wikimedia.org/wiki/File%3AAntheil_1927.jpg) | Berenice Abbott | Public domain |
| `img/history/marconi.webp` | Guglielmo Marconi portresi | [Guglielmo Marconi.jpg](https://commons.wikimedia.org/wiki/File%3AGuglielmo_Marconi.jpg) | Pach Brothers | Public domain |
| `img/history/hertz.webp` | Heinrich Rudolf Hertz portresi | [HEINRICH HERTZ.JPG](https://commons.wikimedia.org/wiki/File%3AHEINRICH_HERTZ.JPG) | Robert Krewaldt (özgün fotoğraf); restorasyon Wikimedia Commons | Public domain |
| `img/history/usrp.webp` | Ettus USRP1 yazılım tanımlı radyo kartı | [USRP1.jpg](https://commons.wikimedia.org/wiki/File%3AUSRP1.jpg) | Polvi | Public domain |
| `img/history/hackrf.webp` | HackRF One açık donanım SDR kartı | [SDR HackRF one PCB.jpg](https://commons.wikimedia.org/wiki/File%3ASDR_HackRF_one_PCB.jpg) | wdwd | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/history/gnurdio.webp` | GNU Radio Companion 3.8.1.0 akış grafiği ekran görüntüsü | [GNU Radio Companion (3.8.1.0) Screenshot.png](https://commons.wikimedia.org/wiki/File%3AGNU_Radio_Companion_%283.8.1.0%29_Screenshot.png) | Marcusmueller ettus | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/history/ham-radio.webp` | Amatör telsiz istasyonu (DJ4PI) | [Amateurfunkstation.jpg](https://commons.wikimedia.org/wiki/File%3AAmateurfunkstation.jpg) | Emil Neuerer, DJ4PI | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/history/spectrum-analyzer.webp` | El tipi spektrum analizörü | [Mini-Ubiquitous Spectrum Analyzer (6882804105).jpg](https://commons.wikimedia.org/wiki/File%3AMini-Ubiquitous_Spectrum_Analyzer_%286882804105%29.jpg) | Jeff Keyzer | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `img/history/aircraft.webp` | Airbus A320-214 uçağı (ADS-B yayını yapan sivil hava taşıtı örneği) | [Airbus A320-214, Airbus Industrie JP7617615.jpg](https://commons.wikimedia.org/wiki/File%3AAirbus_A320-214%2C_Airbus_Industrie_JP7617615.jpg) | Pedro Aragão | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/history/noaa-sat.webp` | NOAA-N' (NOAA-19) meteoroloji uydusu temiz odada | [NOAA-N' satellite in Vandenberg AFB clean room.jpg](https://commons.wikimedia.org/wiki/File%3ANOAA-N%27_satellite_in_Vandenberg_AFB_clean_room.jpg) | NASA / Vandenberg AFB | Public domain |
| `img/history/yagi.webp` | 144 MHz için iki adet Yagi anten | [2yagi144MHz.jpg](https://commons.wikimedia.org/wiki/File%3A2yagi144MHz.jpg) | Henryk Kotowski (Kotoviski) | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) |
| `img/history/fpga.webp` | Altera Cyclone 10 LP FPGA geliştirme kartı | [TEI0009 Altera Cyclone 10 LP FPGA RefKit.jpg](https://commons.wikimedia.org/wiki/File%3ATEI0009_Altera_Cyclone_10_LP_FPGA_RefKit.jpg) | Antti Lukats | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `img/history/ground-station.webp` | Aalto-1 uydu yer istasyonu anteni | [Aalto-1, ground station antenna.jpg](https://commons.wikimedia.org/wiki/File%3AAalto-1%2C_ground_station_antenna.jpg) | Aalto-1 / Aalto-yliopisto | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/history/rtl-sdr.webp` | RTL-SDR alıcı düzeneği | [Rtl-sdr.jpg](https://commons.wikimedia.org/wiki/File%3ARtl-sdr.jpg) | Joeceads | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/history/limesdr.webp` | LimeSDR yazılım tanımlı radyo kartı | [LimeSDR case (35112161395).jpg](https://commons.wikimedia.org/wiki/File%3ALimeSDR_case_%2835112161395%29.jpg) | Adam Greig | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |

## 3. Sahnelerde ve tarihçede kullanım

- **Sahnelerde**: Bölüm 00 (RTL-SDR, Lamarr, Tesla, Marconi), Bölüm 01 (RTL-SDR, LimeSDR, HackRF One), Bölüm 09 (GNU Radio Companion, USRP1), Bölüm 10 (spektrum analizörü, uçak, NOAA-19, amatör istasyon, Yagi), Bölüm 11 (Yagi), Bölüm 12 (Aalto-1 yer istasyonu, FPGA).
- **Tarihçede**: Hertz, Marconi, Lamarr, NEC 440A spektrum analizörü, GNU Radio Companion, USRP1, uçak, RTL-SDR, HackRF One, FPGA, Aalto-1 yer istasyonu, Yagi (12 fotoğraflı durak + 3 özgün çizimli durak = 15 durak).
- **Lisans uyumu**: CC BY / CC BY-SA fotoğrafların her birinde yazar, lisans adı ve Wikimedia Commons kaynağı sahne köşesinde ve bu tabloda belirtilmiştir. Türetilmiş WebP kopyaları aynı lisansla paylaşılır.

## 4. Ses ve yazılım araçları

- Ses: `yazgi-tts-1` (erkamk/yazgi-tts-1), `male-01` Türkçe nöral ses; ffmpeg mastering (-16 LUFS); faster-whisper (small) kelime zamanlaması.
- Görsel/uygulama: saf JavaScript Canvas 2D + kendi FFT/DSP modülümüz (`src/engine/dsp.js`); Vite, KaTeX, Space Grotesk / Manrope / JetBrains Mono (Fontsource). Harici CDN veya çalışma zamanı ağ isteği yoktur.
- Sentetik IQ kaydı: `scripts/make-capture.mjs` (200 KB, int16 LE interleaved) — gerçek bir yayından alıntı değildir.
