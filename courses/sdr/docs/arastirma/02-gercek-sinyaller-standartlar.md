# Araştırma Notu 02 — Gerçek Sinyaller, Standartlar ve Yasal Çerçeve

## 1. Yayın FM'i (88–108 MHz)

- Kanal aralığı 200 kHz; maksimum sapma Δf = 75 kHz; ses bandı 15 kHz.
- Carson kuralı: B ≈ 2(Δf + f_m) = 2(75 + 15) = 180 kHz.
- Stereo MPX: L+R 0–15 kHz; pilot 19 kHz; L−R DSB-SC 38 kHz alt taşıyıcısında (23–53 kHz); RDS 57 kHz (≈ 57 ± 2,4 kHz).
- De-emphasis zaman sabiti: ITU bölge 1 / Avrupa 50 µs, Amerika 75 µs.
- Kaynak: ITU-R BS.450, BS.450-4; EBU R68.

## 2. ADS-B / Mode S genişletilmiş squitter (DF17)

- Taşıyıcı 1090 MHz; modülasyon PPM; veri hızı 1 Mbit/s.
- Preamble 8 µs: 0, 1,0, 3,5, 4,5 µs anlarında 0,5 µs'lik 4 darbe.
- Mesaj 112 bit: DF (5) + CA (3) + ICAO (24) + ME (56) + CRC (24). PPM: bit 1 → 0–0,5 µs, bit 0 → 0,5–1,0 µs.
- CRC-24 üretici polinom: G(x) = x²⁴ + x²³ + x²² + x²¹ + x²⁰ + x¹⁹ + x¹⁸ + x¹⁷ + x¹⁶ + x¹⁵ + x¹⁴ + x¹³ + x¹² + x¹⁰ + x³ + 1 → 0x1FFF409.
- Örnek doğrulanmış çerçeveler (pyModeS dokümantasyonu ve ICAO Doc 9871 uyumlu):
  - `8D4840D6202CC371C32CE0576098` → DF17, ICAO 4840D6, TC4, çağrı işareti KLM1023, CRC ✓ (ilk 88 bit kalanı 0x576098).
  - `8D40621D58C382D690C8AC2863A7` → DF17, ICAO 40621D, TC11 konum (çift), barometrik irtifa 38.000 ft.
  - `8D40621D58C386435CC412692AD6` → DF17, ICAO 40621D, TC11 konum (tek), 38.000 ft.
  - `8D485020994409940838175B284F` → DF17, ICAO 485020, TC19 alt tip 1: yer hızı 159 kn, rota 182,88°, dikey hız −832 ft/dk, GNSS–baro farkı 550 ft.
- İrtifa: 12 bit AC alanı, Q=1 ise N = ((AC>>5)<<4) | (AC & 0x0F), h = 25N − 1000 ft.
- Hız: EW/NS 10 bit büyüklük (değer − 1) kt, işaret bitleri; dikey hız 9 bit × 64 ft/dk.
- Kaynak: ICAO Annex 10 Cilt III, RTCA DO-260B, pyModeS çözücü kaynağı.

## 3. NOAA APT

- RF: 137 MHz bandı (NOAA-15: 137,620 MHz; NOAA-18: 137,9125 MHz; NOAA-19: 137,100 MHz).
- 2400 Hz AM alt taşıyıcı, FM ile modüle; RF bant ≈ 34 kHz.
- 2 satır/sn; 4160 piksel/sn; satır 2080 piksel (0,5 sn).
- Satır yapısı: Sync A 39 + Space A 47 + Video A 909 + Telem A 45 + Sync B 39 + Space B 47 + Video B 909 + Telem B 45 = 2080.
- Sync A: 1040 Hz kare dalga, 7 çevrim (4 px/sn çevrim, 2 açık + 2 kapalı + sıfır dolgu; toplam 39 px).
- Sync B: 832 darbe/sn, 7 darbe (5 px periyot, 3 açık + 2 kapalı + sıfır dolgu; toplam 39 px).
- Güncel durum: NOAA-15 19 Ağustos 2025'te hizmet dışı; 2026 itibarıyla aktif APT yayını yapan uydu yok. Ders Lab 05'te sentetik IQ kaydı (`public/data/sdr-capture.iq`) kullanılır.
- Kaynak: Wikipedia "Automatic picture transmission" (NOAA KLM User's Guide §4.2 atfıyla), noaa-apt projesi "How it works", apt-encoder format notları.

## 4. AIS

- Frekanslar: 161,975 MHz (AIS 1) ve 162,025 MHz (AIS 2); 25 kHz kanal aralığı (uluslararası).
- Modülasyon: 9600 baud GMSK (BT = 0,4), HDLC benzeri çerçeve: eğitim dizisi, başlangıç bayrağı 0x7E, yük, FCS (CRC-16), bit doldurma (stuffing).
- Mesaj 1/2/3: MMSI (30 bit), navigasyon durumu, SOG (0,1 kn), COG (0,1°), konum (1/10000 dakika).
- Kaynak: ITU-R M.1371-5.

## 5. FT8 ve APRS

- FT8: 8-FSK, 50 Hz bant, 15 saniyelik dilim, 79 sembol (3×7 = 21 Costas senkron sembolü + 58 veri sembolü); 77 bit mesaj + 14 bit CRC → LDPC(174,91) → 174 bit = 58 sembol; kaynak WSJT-X dokümantasyonu (Franke & Taylor, 2017).
- APRS: VHF'de 1200 baud AFSK (Bell 202 tonları 1200/2200 Hz); Avrupa'da 144,800 MHz (IARU bölge 1 önerisi).
- Amatör bantlar: 2 m 144–146 MHz, 70 cm 430–440 MHz (Türkiye'de bant planı ve lisans kapsamı yetkili kurumca belirlenir).

## 6. Yasal ve etik çerçeve

- Açık ve yasal yayınlar: yayın FM'i, ADS-B, AIS, şifresiz meteoroloji uyduları, amatör bantlarda dinleme.
- Yasak: şifreli/özel haberleşmeyi çözmeye çalışmak, izinsiz verici çalıştırmak, yayın bastırmak (jamming), lisanssız yüksek güç yayını.
- Türkiye: 5809 sayılı Elektronik Haberleşme Kanunu ve BTK ikincil mevzuatı; amatör telsizcilik sınav ve çağrı işareti işlemleri yetkili kurumlarca yürütülür. Bu ders hukuki tavsiye değildir.
