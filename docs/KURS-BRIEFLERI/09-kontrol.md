# 09 · Sıfırdan Kontrole — Kök Yer Eğrisinden PID'e

> **Klasör / id:** `courses/kontrol` · **Sıra:** 9 · **İz:** `temel` · **İkon:** `sliders`
> **Renkler:** accent `#b48cff`, accent2 `#5ad7e8`, grad `["#d8c4ff", "#9670f0"]` · **Rozet:** `SESLİ SUNUM` · **Ses:** var
> **Hedef:** 13 bölüm · 55 sahne · ~46 dk anlatım · 6 lab · 26 soru · ~150 terim · 15 gerçek fotoğraf

## Kimlik
- `title1`: `SIFIRDAN` · `title2`: `KONTROLE` · `name`: `Sıfırdan Kontrole` · `short`: `Kontrole`
- `fullTitle`: `Sıfırdan Kontrole — Kök Yer Eğrisinden PID'e` · `category`: `Kontrol Sistemleri`
- `kicker`: `KÖK YER EĞRİSİNDEN PID'E · KONTROL SİSTEMLERİ`
- `desc`: "Bir termostatın aç-kapa mantığından gimbal stabilize ve otonom uçuşa: sistem modelleme, Laplace, kök yer eğrisi, Bode/Nyquist, PID ayarı, durum uzayı ve gözlemciler. Kararlılığı canlı grafiklerle görerek tasarla."
- `blurb`: "Kök yer eğrisinden PID'e, durum uzayından Kalman'a: sistemleri modelle, kararlılığı gör, kontrolü tasarla."
- `features`: `["Sesli anlatım", "Karaoke altyazı", "6 lab", "KaTeX derinleşme"]`
- `keywords`: "kontrol kontrol sistemleri pid kok yer egrisi bode nyquist kararlilik durum uzayi gozlemci kalman gimbal quadrotor otopilot"

## Bölüm Haritası (13 bölüm · 55 sahne)
| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Kontrol Nedir? Açık ve Kapalı Çevrim | 3 | — | Kontrol döngüsü, geri besleme, örnekler |
| 01 | Sistem Modelleme | 5 | — | Kütle-yay-damper, RC, DC motor, lineerleştirme |
| 02 | Laplace ve Transfer Fonksiyonları | 4 | — | Laplace, kutuplar/sıfırlar, blok diyagramı, indirgeme |
| 03 | Zaman Cevabı ve Kararlılık | 4 | PID Tezgâhı | 1./2. mertebe, aşma, yerleşme, Routh-Hurwitz |
| 04 | Kök Yer Eğrisi | 4 | Kök Yer Eğrisi Sürükleme | Kurallar, kazanç etkisi, PI/PD ekleme |
| 05 | Frekans Yanıtı: Bode ve Nyquist | 5 | Bode & Kararlılık Marjı | Bode, kazanç/faz marjı, Nyquist, kararlılık payı |
| 06 | PID Denetleyici | 5 | PID Tezgâhı | P, I, D, pratik PID, filtreli türev, anti-windup, Z-N/AMIGO |
| 07 | İleri PID ve Kazanç Zamanlama | 4 | PID Tezgâhı | Feed-forward, kaskad, gain scheduling, bumpless transfer |
| 08 | Durum Uzayı ve Geri Besleme | 5 | Durum Uzayı Kutup Atama | Durum uzayı, kontrol edilebilirlik/gözlenebilirlik, kutup atama, LQR |
| 09 | Gözlemciler ve Kestiriciler | 4 | Gözlemci & Kalman | Luenberger, ayrık gözlemci, Kalman'a köprü |
| 10 | Ayrık Zaman Kontrolü | 4 | — | z-dönüşümü, örnekleme, dijital PID, gecikme |
| 11 | Doğrusal Olmayan Kontrol ve Pratik | 4 | — | Doyma, histerezis, sliding mode, kaskad |
| 12 | Gerçek Sistemler: Gimbal, Quadrotor, Füze | 4 | Gimbal Stabilizasyon | Gimbal, quadrotor, attitude, güdüm, otopilot |

`meta` biçimi: `"N sahne · mm:ss"`. Toplam 55 sahne.

## 6 Laboratuvar
1. **PID Tezgâhı** — DC motor / ters sarkaç modeli; Kp, Ki, Kd sürgüleri; zaman cevabı, aşma, yerleşme, kontrol çabası; Ziegler-Nichols önerisi.
2. **Kök Yer Eğrisi Sürükleme** — kutup/sıfır ekle-çıkar, kazanç sürükle; dallar, ayrılma noktaları, sanal eksen geçişi.
3. **Bode & Kararlılık Marjı Okuyucu** — transfer fonksiyonu gir; Bode/nyquist, kazanç ve faz marjı, kapalı çevrim cevabı.
4. **Durum Uzayı Kutup Atama** — A, B matrisleri; kutup seçimi, K kazancı, başlangıç koşulu cevabı.
5. **Gözlemci & Kalman** — ölçüm gürültüsü ve süreç gürültüsü; Luenberger gözlemci ile Kalman kestirimini karşılaştır.
6. **Gimbal Stabilizasyon** — iki eksenli gimbal; bozucu tork, PID + feed-forward ile hüzme hatasını sıfırlama.

## Gerçek Fotoğraflar ve Tarihçe (≥ 15)
Wikimedia Commons adayları: Watt'ın santrifüj governoru, Sperry jiroskopu, Nyquist portresi, Harold Black (negatif geri besleme), Rudolf Kalman portresi, Apollo Guidance Computer, ilk otopilot (Sperry), gimbal/kamera stabilizasyonu, İHA (Bayraktar TB2 gibi Commons'ta lisanslı fotoğrafı varsa), DC motor, ters sarkaç deneyi, kontrol laboratuvarı, Exo? Hatzen? Uygun ve lisansı net olanlar seçilmeli.
- Tarihçe 15 durak: Watt governor (1788) → Maxwell kontrol teorisi (1868) → Sperry jiroskopu → Black negatif geri besleme (1927) → Nyquist (1932) → Bode (1940'lar) → Kalman (1960) → Apollo → modern gimbal/otonomi.
- Sahnelerde fotoğraf: 00, 01, 06, 08, 09, 12 bölümlerinde (≥ 7 sahne).

## Ansiklopedi
- **Derinleşme:** 13 bölüm, KaTeX'li; ≥ 65 bin karakter; çözümlü örnekler (2. mertebe cevap, Routh, kök yer eğrisi, PID ayarı, LQR).
- **Mini test:** 26 soru. **Sözlük:** ~150 terim. **Tarihçe:** 15 durak.
- **Ek sekme önerisi:** "PID Ayar Kartı" (Z-N, AMIGO, tipik katsayılar, pratik ipuçları).

## Hub `course.json` için hazır alanlar
- `learn`:
  1. "Fiziksel sistemleri transfer fonksiyonu ve durum uzayına modellemek"
  2. "Kararlılığı zaman cevabı, kök yer eğrisi, Bode ve Nyquist ile değerlendirmek"
  3. "PID ve ileri PID yapılarını (filtre, anti-windup, feed-forward, kaskad) tasarlamak"
  4. "Durum geri besleme, kutup atama, LQR ve gözlemci/Kalman kestirimi kurmak"
  5. "Gimbal, quadrotor ve güdüm gibi gerçek sistemlerde kontrol döngüsü ayarlamak"
- `extras`: Derinleşme (13 bölüm · KaTeX'li notlar) · Mini test (26 açıklamalı soru) · Sözlük (~150 terim) · Tarihçe (15 duraklı, görselli) · Anlatım (~46 dk Türkçe nöral ses · kelime bazlı altyazı) · Arşiv (Wikimedia'dan 15 gerçek fotoğraf).
- `metrics`: `{ "chapters": 13, "scenes": 55, "audioSec": 2760, "labs": 6, "questions": 26, "terms": 150 }`.

## Özel Notlar
- Her sahnede zaman/frekans grafiği canlı ilerlemeli (imleç, animasyonlu cevap eğrisi).
- Kutup-sıfır haritaları s-düzlemi ve z-düzlemi eksen etiketleriyle net çizilmeli.
- Gimbal/quadrotor sahneleri gerçek 6-DOF'a yakın basitleştirilmiş dinamik kullanmalı; sayılar verify ile doğrulanmalı.
