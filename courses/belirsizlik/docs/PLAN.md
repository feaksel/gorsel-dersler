# Plan — Sıfırdan Belirsizliğe: 1σ'dan 3σ Hata Bütçesine

## 1. Hedef Kitle ve Amaç
Elektrik-elektronik, havacılık-uzay, mekatronik, kontrol ve sistem mühendisliği öğrencileri ile sahada radar, arayıcı başlık, ataletsel seyrüsefer (INS), iz takibi ve arayüz hata bütçesi (TİD) kuran mühendisler için **olasılıksal hata bütçesi mühendisliğini sıfırdan 3σ sistem tasarımına kadar** öğreten sesli, animasyonlu, etkileşimli görsel ders.

## 2. İçerik Mimarisi (13 Bölüm · 52 Sahne · 6 Laboratuvar)
| Bölüm | Başlık | Sahne | İlgili Laboratuvar |
|---|---|---|---|
| `00` | Belirsizlik Neden Kaçınılmazdır? | 4 | Çan Eğrisi, Bias & 1σ–3σ |
| `01` | Ortalama, Varyans ve 1σ–2σ–3σ Kuralı | 4 | Çan Eğrisi, Bias & 1σ–3σ |
| `02` | 1 Boyutlu Hatalar ve Menzil Kapısı | 4 | Çan Eğrisi, Bias & 1σ–3σ |
| `03` | 2B ve 3B Saçılma — Kovaryans Elipsi, CEP ve DRMS | 4 | 2B Kovaryans Elipsi & CEP |
| `04` | Hataların Birleşimi — RSS ve Ortak Hata İptali | 4 | RSS & Korelasyon / Ortak İptal |
| `05` | Açısal Belirsizlik ve Çapraz Menzil | 4 | Çapraz Menzil, AESA & Veri Yaşı |
| `06` | Sensör Hataları — Radar, AESA Tarama Kaybı ve Ortam | 4 | Çapraz Menzil, AESA & Veri Yaşı |
| `07` | Zamanla Büyüyen Hata — INS Sürüklenmesi ve Veri Yaşı | 4 | Çapraz Menzil, AESA & Veri Yaşı |
| `08` | Kararlı Hâl Takibi ve İz Filtreleme | 4 | 2B Kovaryans Elipsi & CEP |
| `09` | Arayıcı Devir-Teslimi ve 3σ Koni Kriteri | 4 | Devir-Teslim & 3σ Kilitlenme |
| `10` | Monte Carlo Benzetimi ve Kilitlenme Olasılığı | 4 | Monte Carlo & TİD Trade-Off |
| `11` | Sistem Hata Bütçesi ve Kara Kutu Arayüz İsterleri | 4 | Monte Carlo & TİD Trade-Off |
| `12` | Gerçek Mühendislik Uygulamaları ve Sentez | 4 | Devir-Teslim & 3σ Kilitlenme |

## 3. Gizlilik & Halka Açık Depo Hijyeni
- Tüm örnekler, sayılar ve senaryolar tamamen genel, akademik ve ders kitabı düzeyindedir; hiçbir özel proje, platform, sistem veya kurum adı içermez.
- Çalışma alanı yalnızca `courses/belirsizlik/` ile sınırlıdır; `localStorage` anahtarı `gorsel-dersler-belirsizlik-v1` olarak izoledir.

## 4. Kalite Kapıları ve Durum
- [x] 13 bölüm, 52 özgün deterministik animasyonlu HTML5 Canvas sahne (`prefers-reduced-motion` destekli)
- [x] 6 canlı etkileşimli laboratuvar (`src/labs/`)
- [x] KaTeX derinleşme notları ≥ 65.000 karakter (her bölüm ≥ 3 çözümlü örnek, yaygın hata ve saha notu)
- [x] 26 açıklamalı quiz sorusu, 150 sözlük terimi, 16 duraklı görselli tarihçe
- [x] 19 gerçek Wikimedia Commons arşiv fotoğrafı (PD/CC0/CC BY/CC BY-SA), 9 bölümde sahne içi kullanım
- [x] `yazgi-tts-1` (`male-01`) Türkçe nöral sesli anlatım (42–52 dk) + kelime bazlı `manifest.json`
- [x] `npm run verify` (≥ 50 kontrol), `npm test` (≥ 60 Playwright kontrolü), 2 rötüş turu ve `QA-RAPORU.md`
