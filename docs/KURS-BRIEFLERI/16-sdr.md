# 16 · Sıfırdan SDR'a — Antenden Demodülasyona

> **Klasör / id:** `courses/sdr` · **Sıra:** 16 · **İz:** `haberlesme` · **İkon:** `radio`
> **Renkler:** accent `#4cc9f0`, accent2 `#b48cff`, grad `["#a5e9fb", "#27b6e3"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 57 sahne · ~47 dk anlatım · 6 lab · 26 soru · ~150 terim · 15 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `SDR'A` · `name`: `Sıfırdan SDR'a` · `short`: `SDR'a`
- `fullTitle`: `Sıfırdan SDR'a — Antenden Demodülasyona` · `category`: `Yazılım Tanımlı Radyo`
- `kicker`: `ANTENDEN DEMODÜLASYONA · YAZILIMLA TANIMLI RADYO`
- `desc`: "Radyoyu kodla: IQ örneklemeden dijital aşağı çevirmeye, AM/FM'den PSK/QAM/OFDM'e, senkronizasyondan ADS-B ve NOAA APT gibi gerçek sinyallere. Yazılım tanımlı radyonun tüm zincirini spektrum ve waterfall üzerinde canlı izleyerek kur."
- `blurb`: "Radyoyu kodla: IQ örnekleme, DDC, AM/FM'den QAM/OFDM'e, senkronizasyon, ADS-B ve spektrum izleme."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "sdr yazilim tanimli radyo iq ornekleme ddc demodulasyon qam ofdm ads-b noaa apt waterfall spektrum gnu radio hackrf rtl-sdr usrp"

## Bölüm Haritası (13 bölüm · 57 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Radyoyu Yazılımla Yapmak | 3 | — | SDR nedir, geleneksel alıcıyla farkı, zincir |
| 01 | Sinyal Zinciri ve SDR Donanımı | 4 | — | RF front-end, mixer, ADC, RTL-SDR/HackRF/USRP, bant |
| 02 | IQ Örnekleme ve Karma Sinyaller | 5 | IQ Karıştırıcı | I/Q, karma üstel, negatif frekans, DC offset/IQ dengesizliği |
| 03 | Örnekleme ve Dijital Aşağı Çevirme | 5 | DDC & Desimasyon | Nyquist, bandpass sampling, DDC, CIC/FIR, desimasyon |
| 04 | Spektrum ve Waterfall | 4 | Spektrum İzleyici & Waterfall | FFT, pencere, ortalama, waterfall, tespit |
| 05 | Analog Demodülasyon | 4 | AM/FM Demodülatör | AM, FM, PM, SSB, zarf/faz |
| 06 | Dijital Modülasyon | 5 | Takımyıldız & Sembol Senkronu | ASK, FSK, PSK, QAM, OFDM, sembol |
| 07 | Senkronizasyon | 4 | Takımyıldız & Sembol Senkronu | AGC, CFO, zamanlama, Costas, çerçeve |
| 08 | Kanal Kodlama ve Çerçeveleme | 4 | — | FEC, interleaving, CRC, paket |
| 09 | Yazılım Tanımlı Alıcı | 5 | DDC & Desimasyon | GNU Radio, flowgraph, blok, kayıt/replay |
| 10 | Gerçek Sinyaller | 5 | ADS-B / APT Paket Çözücü | FM yayını, ADS-B, NOAA APT, AIS, amatör |
| 11 | Spektrum İzleme, Yön Bulma, Test | 5 | Spektrum İzleyici & Waterfall | Energy detect, TDOA, interferometri, loopback test |
| 12 | Sınırlar ve Gelecek | 4 | — | FFT işlem yükü, GPU, yapay zekâ, geniş bant |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 57 sahne.

## 6 Laboratuvar
1. **IQ Karıştırıcı & Negatif Frekans** — karma üstel üret; I/Q düzleminde döndür, spektrumda tek yan bant ve imajı gör.
2. **DDC & Desimasyon** — RF örnekten NCO + karıştırıcı + CIC/FIR + decimation; spektrum daralması ve alias.
3. **AM/FM Demodülatör Osiloskobu** — taşıyıcı + mesaj; zarf dedektörü ve FM diskriminatör çıkışı, S-curve.
4. **Takımyıldız & Sembol Senkronu** — QPSK/16-QAM; AWGN, CFO ve faz ofseti ekle; Costas döngüsü ve constellation.
5. **ADS-B / NOAA APT Paket Çözücü** — kayıtlı örnek IQ verisi üzerinde preamble, CRC ve mesaj çözme (adsb: ICAO, irtifa, hız; APT: satır senkronu).
6. **Spektrum İzleyici & Waterfall** — gürültü tabanı, sinyal, RBW ve ortalama; enerji tespiti ve waterfall.

## Gerçek Fotoğraflar ve Tarihçe (≥ 15)
Wikimedia Commons adayları: Hedy Lamarr (frekans atlama patentı), Nikola Tesla, ilk yazılım radyo (SPEAKeasy/USRP), Ettus USRP kartı, RTL-SDR dongle, HackRF One, GNU Radio ekran görüntüsü (lisans uygunsa), amatör telsiz istasyonu, spektrum analizörü, uydu yer istasyonu, uçak (ADS-B), NOAA uydusu, anten, FPGA kartı.
- Tarihçe 15 durak: Tesla/radyo → Lamarr-Antheil frekans atlama (1942) → sayısal alıcılar → SPEAKeasy (1990'lar) → USRP/GNU Radio (2000'ler) → RTL-SDR/HackRF → yazılım tanımlı uydu yer istasyonları.
- Sahnelerde fotoğraf: 00, 01, 09, 10, 12 bölümlerinde (≥ 6 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 62 bin karakter; çözümlü örnekler (karma çarpma, örnekleme/desimasyon oranı, FM bant genişliği Carson, Costas döngüsü, ADS-B CRC).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 15 durak.
- **Ek sekme önerisi:** "SDR Frekans ve Modülasyon Föyü" (bantlar, modülasyon bant genişlikleri, örnekleme oranı hesabı).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "IQ temsili, karma sinyaller ve dijital aşağı çevirme zincirini kurmak"
  2. "Örnekleme, desimasyon ve spektrum/waterfall okumayı uygulamak"
  3. "AM/FM'den PSK/QAM/OFDM'e demodülasyon ve takımyıldız analizi yapmak"
  4. "AGC, CFO, zamanlama ve Costas döngüsüyle alıcı senkronizasyonunu çözmek"
  5. "ADS-B, NOAA APT gibi gerçek sinyalleri çözmek; spektrum izleme ve DF temellerini atmak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (15 duraklı, görselli) · Anlatım (~47 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 15 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 57, "audioSec": 2820, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Waterfall ve spektrum panelleri gerçek FFT hesabıyla çalışmalı; "temsili" statik görsel kullanılmamalı.
- Dinleme/sinyal çözme yalnızca açık ve yasal yayınlar (ADS-B, NOAA APT, amatör, yayın FM) üzerinden anlatılmalı; yasal uyarı eklenmeli.
- Lab 5 için örnek IQ kaydı üretmek gerekirse kendi sentetik kaydını (küçük, ~100-300 KB) repoya ekle veya tarayıcıda üret.
