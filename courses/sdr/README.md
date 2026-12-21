# Sıfırdan SDR'a — Antenden Demodülasyona

> **Görsel Dersler · 16 · Yazılım Tanımlı Radyo** · 13 bölüm · 57 sahne · 6 interaktif laboratuvar · 44:39 Türkçe nöral anlatım

Radyoyu kodla: IQ örneklemeden dijital aşağı çevirmeye, AM/FM'den PSK/QAM/OFDM'e, senkronizasyondan ADS-B ve NOAA APT gibi gerçek sinyallere. Yazılım tanımlı radyonun tüm zincirini **gerçek FFT ile hesaplanan spektrum ve waterfall** üzerinde canlı izleyerek kur.

## Hızlı başlangıç

```powershell
cd courses/sdr
npm install
npm run dev        # http://127.0.0.1:4173
npm run build      # dist/ üretir
npm run verify     # sayısal + veri + lisans + ses manifesti doğrulaması
npm test           # Playwright uçtan uca testler (boş port, sıfır konsol hatası)
npm run qa:shots -- --all --ui --labs
```

Hub ile birlikte derleme (worktree kökünden):

```powershell
node scripts/build-site.mjs --only=sdr --skip-install
```

## İçerik haritası

| # | Bölüm | Sahne | Lab | Öne çıkanlar |
|---|---|---:|---|---|
| 00 | Radyoyu Yazılımla Yapmak | 3 | — | SDR nedir, klasik alıcı farkı, Lamarr'dan USRP'ye tarihçe |
| 01 | Sinyal Zinciri ve SDR Donanımı | 4 | — | RF ön uç, mixer/LO, ADC, veri yolu, RTL-SDR/HackRF/USRP/Pluto |
| 02 | IQ Örnekleme ve Karma Sinyaller | 5 | IQ Karıştırıcı | I/Q, karma üstel, negatif frekans, DC/IQ dengesizliği |
| 03 | Örnekleme ve Dijital Aşağı Çevirme | 5 | DDC & Desimasyon | Nyquist, bant geçiren örnekleme, NCO, CIC/FIR, desimasyon |
| 04 | Spektrum ve Waterfall | 4 | Spektrum İzleyici | FFT, pencere, güç/ortalama, waterfall, tespit |
| 05 | Analog Demodülasyon | 4 | AM/FM Demodülatör | AM zarf, FM/PM diskriminatör, Carson, SSB, S-curve |
| 06 | Dijital Modülasyon | 5 | Takımyıldız | ASK/FSK/GFSK, BPSK/QPSK, QAM, OFDM |
| 07 | Senkronizasyon | 4 | Takımyıldız | AGC, CFO, göz diyagramı, Costas döngüsü |
| 08 | Kanal Kodlama ve Çerçeveleme | 4 | — | Hamming(7,4), interleaving, CRC-24, çerçeve anatomisi |
| 09 | Yazılım Tanımlı Alıcı | 5 | DDC & Desimasyon | GNU Radio akış grafiği, bloklar, IQ kaydı, Python, performans |
| 10 | Gerçek Sinyaller | 5 | ADS-B / APT | Yayın FM stereo+RDS, ADS-B, NOAA APT, AIS/amatör, yasal sınırlar |
| 11 | Spektrum İzleme, Yön Bulma, Test | 5 | Spektrum İzleyici | CFAR, tarama bütçesi, RSSI/DF, TDOA/interferometri, loopback |
| 12 | Sınırlar ve Gelecek | 4 | — | FFT işlem yükü, GPU/FPGA/RFSoC, yapay zekâ, geniş bant |

Ansiklopedi çekmecesi: **Derinleşme** (13 bölüm, KaTeX, 74.952 karakter) · **Föy** (SDR Frekans ve Modülasyon Föyü) · **Mini Test** (26 açıklamalı soru) · **Sözlük** (152 terim) · **Tarihçe** (15 durak, 12 gerçek fotoğraf).

## Gerçek hesaplama ve lablar

- `src/engine/dsp.js` — radix-2 FFT, pencere fonksiyonları, FIR/CIC, karma karıştırma, FM diskriminatörü, AM zarf, Q-fonksiyonu/SER, Mode S CRC-24 + PPM kodlayıcı/çözücü, APT satır kodlayıcı/çözücü.
- **Spektrum ve waterfall** sahneleri (04, 10, 11, kapak) ve lablar (01, 02, 06) her karede gerçek FFT hesaplar; "temsili" statik görsel yoktur.
- **Lab 05** depodaki sentetik IQ kaydını (`public/data/sdr-capture.iq`, 200 KB, int16 LE) yükler: 4 geçerli + 1 bozuk ADS-B DF17 çerçevesi ve 2 satırlık FM+AM APT kaydı. Preamble korelasyonu, PPM dilimleme, CRC-24, ICAO/çağrı işareti/irtifa/hız çözümü ve APT FM demod → 2400 Hz AM zarf → Sync A korelasyonu tarayıcıda gerçek zamanlı yapılır.
- Kayıt üretimi: `node scripts/make-capture.mjs` (tamamen sentetik; gerçek yayından alıntı yok).

## Yasal uyarı

Bu ders yalnızca **açık ve yasal yayınları** (yayın FM'i, ADS-B, AIS, şifresiz meteoroloji / arşiv APT kayıtları, amatör bantlarda dinleme) ele alır. Şifreli veya özel haberleşmeyi çözmek, izinsiz verici çalıştırmak, yayın bastırmak (jamming) ve lisanssız yüksek güçle yayın yapmak yasaktır. Türkiye'de frekans kullanımı BTK mevzuatına tabidir; ders içeriği hukuki tavsiye değildir.

## Ekran görüntüleri

| Kapak | Sinema |
|---|---|
| ![Kapak](docs/qa/cover.png) | ![Sinema](docs/qa/ui-cinema.png) |

| Laboratuvar | Laboratuvar |
|---|---|
| ![IQ labı](docs/qa/lab-iq.png) | ![DDC labı](docs/qa/lab-ddc.png) |
| ![Takımyıldız labı](docs/qa/lab-constellation.png) | ![ADS-B labı](docs/qa/lab-adsb.png) |

## Belgeler

- [docs/PLAN.md](docs/PLAN.md) — hedef, bölüm haritası, riskler, kalite kapıları
- [docs/QA-RAPORU.md](docs/QA-RAPORU.md) — test sonuçları ve iki görsel rötüş turu bulgu → düzeltme → doğrulama tabloları
- [docs/KAYNAKCA.md](docs/KAYNAKCA.md) — teknik kaynaklar + 17 Wikimedia fotoğrafının lisans/atıf tablosu
- [docs/SUNUM_METNI.md](docs/SUNUM_METNI.md) — tüm anlatım metinleri ve quizler
- `docs/arastirma/` — SDR tarihi/donanım, gerçek sinyaller/standartlar/hukuk, DSP formülleri
- `docs/qa/` — kapak, UI, 6 lab, sahne kareleri ve kontak sayfaları (`docs/qa/sheet-*.jpg`)

## QA özeti

- `npm run verify`: **185/185** kontrol — sayısal formüller, FFT/CRC/ADS-B/APT çözümü, veri bütünlüğü, fotoğraf lisansları, course.json, `hub/cover.webp` (1200×675, 59,1 KB), ses manifesti (57/57 sahne, 2679 sn = 44:39, `yazgi-tts-1`/`male-01`) ve kelime zamanlama hizalaması (min %65, ort %89,7, en büyük interpole boşluk 2,74 sn).
- `npm test`: **151/151** Playwright kontrolü; 13 bölüm/57 sahne, oynatıcı, karaoke altyazı, ansiklopedi sekmeleri (Derinleşme · Föy · Mini Test · Sözlük · Tarihçe), 6 lab etkileşimi, bölüm sonu/final kartı, devam etme, mobil (390×844) / yatay (844×390) / tablet (768×1024) taşma ve altyazı yerleşimi, sıfır konsol hatası.
- Görsel rötüş: iki tur (`docs/QA-RAPORU.md`), 57 sahne %62 karesi + kapak + 8 UI + 6 lab + mobil/tablet görüntüleri (`docs/qa/`, kontak sayfaları `sheet-01…07-*.jpg`).
