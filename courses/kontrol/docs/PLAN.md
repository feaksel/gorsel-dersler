# SIFIRDAN KONTROLE — İçerik ve Prodüksiyon Planı

> **Kök Yer Eğrisinden PID'e**
> Kontrol sistemleri mühendisliği öğrencileri ve teknik meraklılar için sesli, animasyonlu, etkileşimli Türkçe ansiklopedi.

---

## 1. Vizyon

Bir termostatın iki eşikli aç-kapa kararından gimbalin sarsılmaz bakışına, kök yer eğrisinden PID ayarına ve Kalman filtresine uzanan zinciri tek bir sinematik deneyimde anlatmak. Amaç konuyu popülerleştirip yüzeyselleştirmek değil; **mühendislik öğrencisinin sezgisini besleyen, matematiği doğru kullanan ve sahadaki ödünleşimleri gösteren** bir görsel ders kitabı kurmaktır.

**Tek cümlelik hedef:** İzleyici 45 dakikalık sesli animasyon sunumunun sonunda bir fiziksel sistemi modelleyip transfer fonksiyonuna/durum uzayına dönüştürebilecek, kararlılığı zaman cevabı, kök yer eğrisi, Bode/Nyquist ve Routh ile değerlendirebilecek, PID ve ileri PID yapılarını tasarlayabilecek, gözlemci/Kalman kurabilecek ve gimbal/quadrotor/güdüm gibi gerçek sistemlerdeki kontrol döngüsünü okuyabilecektir.

### Hedef kitle
- Elektrik-elektronik, mekatronik, makine, havacılık ve bilgisayar mühendisliği lisans öğrencileri.
- Kontrol sistemleri, otomasyon, robotik ve İHA alanlarına geçen teknik lise/MYO öğrencileri ve geliştiriciler.
- Sahada PID ayarı, servo sürücü, uçuş kontrol kartı veya proses kontrolüyle uğraşan mühendisler.

### Pedagojik ilkeler
1. **Önce sezgi, sonra denklem, hemen ardından sayı.** Her kavram canlı bir animasyon/benzetmeyle açılır, ardından doğru denklem ve birim verilir, sonunda çözümlü sayısal örnekle çivilenir.
2. **Tekrarlayan kahramanlar.** Geri besleme döngüsü, s-düzlemi kutupları, basamak cevabı, Bode/Nyquist eğrisi, PID üçlüsü ve kutupların göçü bölümler boyunca geri döner.
3. **"Neden?" sorusu.** Her yöntem bir *problem → kısıt → tasarım → ödünleşim* anlatısıyla sunulur: Neden P kalıcı hata bırakır? Neden türev gürültüyü büyütür? Neden kazanç artışı sistemi kararsızlaştırır? Neden Kalman kazancı bir denge sayısıdır?
4. **Yaygın yanlışları kır.** "Kp → ∞ her şeyi çözer", "kararlılık = yavaşlık", "türev her zaman iyidir", "PD her kazançta kararlıdır", "z-düzleminde kararlılık gerçek eksenle ilgilidir", "ileri besleme geri beslemenin yerini alır" gibi hatalar sahnelerde ve derinleşmede açıkça düzeltilir.
5. **Aktif öğrenme.** 6 gerçek hesaplama yapan laboratuvar, bölüm başına 2 açıklamalı soru, 167 terimlik sözlük, 15 duraklı görselli tarihçe ve PID Ayar Kartı saha föyü.
6. **Erişilebilirlik.** Kelime bazlı karaoke altyazı, hız kontrolü, klavye kısayolları, `prefers-reduced-motion`, odak halkaları, anlamlı `aria` etiketleri ve mobil/tablet uyumlu yerleşim.

---

## 2. İçerik Haritası (13 Bölüm, 55 Sahne, 45:47)

| # | Bölüm | Sahne | Ses | Lab | Ana odak |
|---|-------|------:|-----|-----|----------|
| 00 | Kontrol Nedir? Açık ve Kapalı Çevrim | 3 | 02:04 | — | Termostat, geri besleme döngüsü, açık/kapalı çevrim, Watt governoru, günlük örnekler |
| 01 | Sistem Modelleme | 5 | 03:55 | — | Kütle-yay-damper, RC devresi, DC motor, lineerleştirme, ters sarkaç |
| 02 | Laplace ve Transfer Fonksiyonları | 4 | 03:19 | — | Laplace dönüşümü, kutuplar/sıfırlar, blok diyagramı indirgeme |
| 03 | Zaman Cevabı ve Kararlılık | 4 | 03:17 | PID Tezgâhı | 1./2. mertebe cevap, aşma/yerleşme, Routh-Hurwitz |
| 04 | Kök Yer Eğrisi | 4 | 03:30 | Kök Yer Eğrisi Sürükleme | Kurallar, ayrılma, sanal eksen geçişi, PD sıfırı |
| 05 | Frekans Yanıtı: Bode ve Nyquist | 5 | 04:09 | Bode & Kararlılık Marjı Okuyucu | Bode, kazanç/faz marjı, Nyquist, PM↔ζ reçeteleri |
| 06 | PID Denetleyici | 5 | 04:12 | PID Tezgâhı | P, I, D, pratik PID, filtreli türev, anti-windup, Z-N/AMIGO |
| 07 | İleri PID ve Kazanç Zamanlama | 4 | 03:14 | PID Tezgâhı | İleri besleme, kaskad, kazanç zamanlama, bumpless transfer |
| 08 | Durum Uzayı ve Geri Besleme | 5 | 04:07 | Durum Uzayı Kutup Atama | Durum uzayı, kontrol edilebilirlik/gözlenebilirlik, kutup atama, LQR |
| 09 | Gözlemciler ve Kestiriciler | 4 | 03:29 | Gözlemci & Kalman | Luenberger, ayrık gözlemci, Kalman filtresi |
| 10 | Ayrık Zaman Kontrolü | 4 | 03:23 | — | z-dönüşümü, ZOH, dijital PID, Tustin, gecikme bütçesi |
| 11 | Doğrusal Olmayan Kontrol ve Pratik | 4 | 03:40 | — | Doyum, histerezis/limit çevrim, kayan kipli kontrol, saha ipuçları |
| 12 | Gerçek Sistemler: Gimbal, Quadrotor, Füze | 4 | 03:29 | Gimbal Stabilizasyon | Gimbal, quadrotor, PN güdüm, otopilot |
| **Toplam** | **13 bölüm** | **55** | **45:47** | **6 lab** | |

Her bölüm ayrıca şu katmanlara sahiptir:
- **Derinleşme paneli:** KaTeX'li HTML notlar (toplam ~102 bin karakter), en az 3 çözümlü örnek, "sık yapılan hata" ve "sahadan not" kutuları.
- **Mini test:** 2 soru (toplam 26), anında açıklamalı geri bildirim, `localStorage` kaydı.
- **Sözlük:** 167 terim (Türkçe + İngilizce + kategori + bölüm), Türkçe karaktersiz arama, bölüm filtresi.
- **Tarihçe:** 15 durak, 12 gerçek fotoğraf, yıl + açıklama + lisans/atıf.
- **PID Ayar Kartı:** devreye alma sırası, Z-N/AMIGO tabloları, pratik ayar ipuçları (ek ansiklopedi sekmesi).

---

## 3. Laboratuvarlar (6)

| # | Lab | Bölüm | Gerçek hesap / simülasyon | Doğrulama |
|---|-----|-------|---------------------------|-----------|
| 01 | **PID Tezgâhı** | 06 | DC motor modeli; Kp, Ki, Kd, filtre N, bozucu tork sürgüleri; zaman cevabı, aşma, yerleşme, kalıcı hata, tepe kontrol; Z-N önerisi ve Yalnız P / PI / Z-N PID düğmeleri | `verify`: Z-N katsayıları, motor modeli, aşma/yerleşme; smoke: Z-N düğmesi Kp≈1,91 |
| 02 | **Kök Yer Eğrisi Sürükleme** | 04 | Kutup/sıfır ekle-çıkar (sürükleme), kazanç sürgüsü; gerçek kök hesabıyla dallar, ayrılma, sanal eksen geçişi, K_kritik; hazır sistemler | `verify`: K_kritik 48, ayrılma −0,845; smoke: s(s+2)(s+4)→48,00, s(s+2)→∞ |
| 03 | **Bode & Kararlılık Marjı Okuyucu** | 05 | Açık çevrim ön ayarları (3 kutup, 4 kutup, integratörlü, yavaş+integratör), kazanç; Bode eğrileri, PM/GM, ω_gc/ω_pc, kapalı çevrim basamak cevabı | `verify`: marj tanımları ve örnek sistem; smoke: ön ayar/kazanç PM'yi değiştirir |
| 04 | **Durum Uzayı Kutup Atama** | 08 | ζ, ωn, −p₃ sürgüleri; Ackermann ile K; başlangıç koşulu sürgüleri; x(t) ve u(t), faz portresi, kutuplar | `verify`: Ackermann ve det Wc; smoke: ζ değişimi K ve yerleşmeyi değiştirir |
| 05 | **Gözlemci & Kalman** | 09 | Gözlemci kutbu p, süreç gürültüsü Q, ölçüm gürültüsü R; Luenberger ve Kalman kestirimleri, RMSE, kovaryans elipsi | `verify`: Kalman kazanç/güncelleme; smoke: R↑ → K₁↓, p → RMSE değişir |
| 06 | **Gimbal Stabilizasyon** | 12 | Kp, Ki, Kd, ileri besleme, bozucu tork, gövde sarsıntısı; iki eksenli gimbal simülasyonu, RMS/tepe hata | `verify`: gimbal dinamiği; smoke: FF 0→1 RMS'yi belirgin azaltır |

Her laboratuvar "İlgili bölümü aç" düğmesiyle bağlı bölüme döner; laboratuvar gezinme çubuğuyla 6 lab arasında geçilir; mobilde tek sütuna iner.

---

## 4. Gerçek Fotoğraflar ve Tarihçe

- **Arşiv:** 17 Wikimedia Commons fotoğrafı (PD, CC0, CC BY, CC BY-SA), `public/img/history/*.webp`, kaynak meta `_downloads.json`, lisans/atıf tablosu `docs/KAYNAKCA.md`.
- **Tarihçe:** 15 durak; 12'si fotoğraflı: 1788 Watt governoru → 1868 Maxwell "On Governors" → 1892 Lyapunov → 1908/1914 Sperry pusula/otopilot → 1922 Minorsky PID dümeni → 1927 Black negatif geri besleme → 1932 Nyquist → 1942 Ziegler–Nichols → 1945 Bode → 1948 Wiener → 1960 Kalman → 1969 Apollo AGC → modern gimbal/İHA.
- **Sahne içi fotoğraf kartları:** 6 bölümde 9 sahne (00 Watt governoru; 01 DC motor + ters sarkaç; 06 Sperry fabrikası; 08 Apollo Guidance Computer; 09 Rudolf Kalman; 12 DJI OSMO gimbal, DJI Phantom, Bayraktar TB2).

---

## 5. Ses ve Altyazı

- **Ses:** `yazgi-tts-1` (`yazgi:male-01`), 55 sahne, 96 kbps mono MP3, `faster-whisper` kelime zamanlamaları.
- **Yeniden zamanlama:** Tüm sesler `ffmpeg atempo=0.95` ile %5 yavaşlatıldı; manifest süreleri ×1/0,95 ölçeklendi → toplam 2747,0 sn (45:47).
- **Altyazı:** Kelime bazlı karaoke; cümle parçaları 10 kelime/78 karakter sınırıyla bölünür, aktif kelime ve parça vurgulanır; CC düğmesi/C kısayolu ile açılır-kapanır.

---

## 6. Riskler ve Önlemler

| Risk | Etki | Önlem |
|------|------|-------|
| Formül/sayı hataları | Öğrenci yanlış öğrenir | `verify-numbers.mjs` 184 kontrol (sayısal + metin koruması); lab hesapları aynı `calc.js` çekirdeğini kullanır |
| Canvas sahne taşmaları / çakışan etiketler | Okunabilirlik düşer | İki görsel rötuş turu: tüm 55 sahnenin %62 karesi + kontak sayfaları; bulgular `QA-RAPORU.md` |
| `tfStep` gibi ortak yardımcı hataları | Birden çok sahne/lab etkilenir | Sayısal referans (scipy/analitik) karşılaştırması; PD payı için birim test ve yeniden çekim |
| Sabit port / sunucu artığı | Paralel thread'lerde çakışma | QA ve smoke betikleri boş port bulur, `vite preview` başlatır, iş bitince süreci öldürür |
| Düşük kontrast / mobil taşma | Erişilebilirlik | Koyu tema + yüksek kontrast vurgular; 390×844, 844×390, 768×1024 cihaz testleri; taşma ve altyazı çakışması kontrolü |
| Fotoğraf lisansı belirsizliği | Hukuki risk | Yalnız PD/CC0/CC BY/CC BY-SA; `_downloads.json` + `KAYNAKCA.md` tablosu; yanlış portre tespitinde (band-stop filtre diyagramı) doğru görselle değişim |
| Ses üretim kilidi / GPU paylaşımı | Üretim gecikmesi | `scripts/tts-lock.mjs` global kilidi; üretim tamamlandıktan sonra dosyalar sabitlendi |

---

## 7. Kalite Kapıları ve Durum

| Kapı | Hedef | Durum |
|------|-------|-------|
| `npm run verify` | ≥ 40 kontrol; tümü yeşil | **184/184** (175 sayısal/veri + 9 metin koruması) |
| `npm test` | ≥ 50 Playwright kontrolü, 0 konsol hatası | **144/144** (boş portta build + preview) |
| `npm run build` | Temiz üretim derlemesi | Başarılı |
| `node scripts/build-site.mjs --only=kontrol --skip-install` | Hub kaydı + göreli yollar | Başarılı (`_site/courses/kontrol/`) |
| Görsel QA (`--all --ui --labs --devices`) | 55/55 sahne, kapak, UI, 6 lab, cihazlar; 0 konsol hatası | Tamamlandı; bulgular kapatıldı |
| `hub/cover.webp` | 1200×675, ≤ 120 KB | 36,3 KB, 1200×675 |
| Dokümantasyon | PLAN, QA-RAPORU, SUNUM_METNI, KAYNAKCA, README, ≥2 araştırma notu | Tamamlandı (3 araştırma notu) |
| Teslim | PR, yeşil CI, squash merge | Bu teslim akışında tamamlanır |

---

## 8. Durum

- İçerik, ses, 55 sahne, 6 lab, 167 terim, 26 soru, 15 duraklı tarihçe, 17 fotoğraflık arşiv ve tüm dokümantasyon tamamlandı.
- Görsel rötuş tur 1 ve tur 2 kapatıldı; `tfStep` PD payı, kök yer eğrisi kırpma ve Nyquist ölçekleme gibi doğruluk/görsel bulguları `docs/QA-RAPORU.md`'de kayıtlıdır.
- Sonraki bakım için not: içerik güncellenirse `npm run audio:extract` → `scripts/generate_audio.py` → `scripts/retime_audio.py 0.95` → `scripts/build_course_json.mjs` → `npm run verify` zinciri izlenmelidir.
