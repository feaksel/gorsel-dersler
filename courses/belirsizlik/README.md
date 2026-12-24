# Sıfırdan Belirsizliğe — 1σ'dan 3σ Hata Bütçesine

Ölçüm gürültüsünden 3σ sistem hata bütçesine uzanan mühendislik dilini **sesli, animasyonlu ve etkileşimli** bir yolculukla öğreten Türkçe görsel ders.

- **13 Bölüm · 52 Özgün Canvas Sahne** (her sahnede deterministik sürekli hareket + `prefers-reduced-motion` desteği)
- **Türkçe Nöral Sesli Anlatım** (`yazgi-tts-1`, `male-01`) + kelime bazlı karaoke altyazı
- **6 Etkileşimli Laboratuvar:**
  1. Çan Eğrisi, Bias & 1σ–2σ–3σ Örneklem Tezgâhı (`ch01`)
  2. 2B Kovaryans Elipsi & CEP Laboratuvarı (`ch03`)
  3. RSS & Korelasyon / Ortak Hata İptali (ρ) Laboratuvarı (`ch04`)
  4. Radar Çapraz Menzil, AESA Tarama & Veri Yaşı Bütçesi (`ch05`–`ch07`)
  5. Devir-Teslim (Handover) & 3σ Kilitlenme Simülatörü (`ch09`)
  6. Monte Carlo Dağıtıcı & TİD Bütçe Trade-Off Tezgâhı (`ch10`–`ch11`)
- **Ansiklopedi:** 13 bölüm KaTeX derinleşme notları (>92.000 karakter), 26 açıklamalı mini test sorusu, 150 terimlik Türkçe/İngilizce sözlük ve 16 duraklı gerçek arşiv fotoğraflı tarihçe.

## Hızlı Başlangıç

```bash
npm install
npm run dev      # yerel geliştirme sunucusu
npm run verify   # 59 sayısal ve veri bütünlüğü kontrolü
npm run build    # üretim derlemesi (dist/)
npm test         # Playwright uçtan uca smoke testleri
```

## Ekran Görüntüleri

![Kapak](docs/qa/cover.png)
![Sinema](docs/qa/ui-cinema.png)
![2B Kovaryans Laboratuvarı](docs/qa/lab-covariance.png)
![Devir-Teslim Laboratuvarı](docs/qa/lab-handover.png)

## Dokümantasyon
- [Üretim Planı](docs/PLAN.md)
- [QA ve Rötüş Raporu](docs/QA-RAPORU.md)
- [Kaynakça ve Fotoğraf Lisansları](docs/KAYNAKCA.md)
- [Sunum Metni ve Mini Testler](docs/SUNUM_METNI.md)
