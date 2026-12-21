# Araştırma Notu 01 — Yazılım Tanımlı Radyonun Tarihi ve Donanımı

Bu not, ders içeriğindeki tarihçe, donanım tabloları ve sayısal değerlerin doğrulama kaynaklarını özetler.

## 1. Tarihsel dönüm noktaları

| Yıl | Olay | Doğrulama / not |
|---|---|---|
| 1887 | Heinrich Hertz kıvılcım aralıklı verici ve halka alıcıyla elektromanyetik dalgaları deneysel gösterdi. | Hertz'in 1887–1888 deneyleri; frekans birimi 1930'larda onun adına Hz olarak standardize edildi. |
| 1901 | Guglielmo Marconi'nin ekibi 12 Aralık 1901'de İngiltere'den Newfoundland'a "S" sinyali gönderdiğini duyurdu. | Tarihçi tartışmaları olsa da yaygın kabul edilen tarih 12 Aralık 1901. |
| 1942 | Hedy Lamarr ve George Antheil'in ABD 2.292.387 numaralı frekans atlamalı haberleşme patenti verildi. | Başvuru 10 Haziran 1941; patent 11 Ağustos 1942'de verildi. |
| 1965 | James Cooley ve John Tukey radix-2 FFT algoritmasını yayımladı. | Cooley & Tukey, *Math. Comp.* 19 (1965), 297–301; Gauss'un daha eski çalışmaları da vardır. |
| 1970'ler | Analog süpürmeli spektrum analizörleri ortalama/tepe tutma kipleriyle yaygınlaştı. | Ders görselindeki NEC 440A Mini-Ubiquitous spektrum analizörü (Jeff Keyzer, CC BY-SA 2.0) örnektir. |
| 1992–1995 | DARPA SPEAKeasy programı çok bantlı, yazılımla yeniden yapılandırılabilir askeri radyoyu gösterdi. | Açık kaynaklarda program 1992'de başlatılmış, 1995'te tamamlanmış olarak anılır. |
| 2001 | GNU Radio projesi Eric Blossom öncülüğünde başladı. | GNU Radio resmî proje geçmişi. |
| 2004–2005 | Ettus Research USRP1 kartı GNU Radio ile açık donanım SDR sundu. | USRP1 görseli Wikimedia Commons'ta PD (Polvi). |
| 2012 | RTL2832U tabanlı DVB-T USB çubuklarının ham IQ çıkışı keşfedildi (RTL-SDR). | Eric Fry ve osmocom ekibinin 2012 keşfi; RTL-SDR Blog ve osmocom wiki. |
| 2014 | Michael Ossmann'ın HackRF One kartı Kickstarter kampanyasıyla yaygınlaştı. | Kampanya 2014; sevkiyat 2015 başları. Kart: 1 MHz–6 GHz, 8 bit, 20 MS/s, yarı çift yönlü. |
| 2018 | Analog Devices ADALM-PLUTO (PlutoSDR) tanıtıldı. | 325–3800 MHz, 12 bit ADC/DAC, 61,44 MS/s örnekleme, ~20 MHz anlık bant. |
| 2025 | NOAA-15'in 19 Ağustos 2025'te emekliye ayrılmasıyla aktif APT yayını kalmadı. | NOAA OSPO duyurusu (MSG_20250819_1547) ve Wikipedia APT maddesi. |

## 2. Donanım karşılaştırması

| Kart | ADC | Maks. örnekleme | Frekans | Yön | Not |
|---|---|---|---|---|---|
| RTL-SDR (R820T2 / R828D) | 8 bit | ~2,4 MS/s (bazı sürümler 3,2) | 24–1766 MHz (R820T2) | RX | Çok düşük maliyet; DC lekesi, kristal toleransı belirgin. |
| HackRF One | 8 bit | 20 MS/s | 1 MHz–6 GHz | RX/TX (yarı çift yönlü) | Açık donanım; USB 2.0 sınırında 320 Mbit/s. |
| USRP B210 | 12 bit | 61,44 MS/s | 70 MHz–6 GHz | 2×2 RX/TX | AD9361 tabanlı; 56 MHz anlık bant, USB 3.0. |
| ADALM-PLUTO | 12 bit | 61,44 MS/s | 325 MHz–3,8 GHz | 1×1 RX/TX | AD9363; yazılımsal genişletmeyle 70 MHz–6 GHz. |
| LimeSDR | 12 bit | 61,44 MS/s | 100 kHz–3,8 GHz | 2×2 RX/TX | LMS7002M tabanlı açık donanım. |

Sayısal değerler üretici veri sayfalarına ve resmî ürün sayfalarına dayanır; gerçek başarım USB/host performansına ve sürücü sürümüne bağlıdır.

## 3. Donanım sayıları: türetimler

- 8 bit karma örnek = 2 bayt (16 bit). 2,4 MS/s → 38,4 Mbit/s = 4,8 MB/s. 10 sn → 48 MB.
- 20 MS/s 8 bit → 320 Mbit/s; USB 2.0 pratik sınırının (~320 Mbit/s) kenarında.
- 20 MS/s 16 bit → 640 Mbit/s; USB 3.0 veya Gigabit Ethernet gerekir.
- complex float32 (8 bayt/örnek) 2,4 MS/s → 19,2 MB/s; 10 sn → 192 MB.
- İdeal ADC SQNR = 6,02·N + 1,76 dB: 8 bit → 49,92 dB; 12 bit → 74,0 dB; 16 bit → 98,08 dB.
- Oda sıcaklığı ısıl gürültü yoğunluğu kT ≈ −174 dBm/Hz (290 K). Bant B ve gürültü figürü NF için taban: −174 + 10·log₁₀(B/Hz) + NF dBm.

## 4. Fotoğraf kaynakları

Wikimedia Commons dosyaları `scripts/fetch_images.py` ile indirildi; lisans ve atıflar `docs/KAYNAKCA.md` tablosundadır. Tüm lisanslar Public Domain, CC0, CC BY veya CC BY-SA'dır.
