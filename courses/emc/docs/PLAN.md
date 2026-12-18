# PLAN — Sıfırdan EMC'ye: Gürültüden Uyuma

## 1. Kimlik ve hedef kitle

- **Slug:** `courses/emc` · **Sıra:** 15 · **İz:** `donanim` · **İkon:** `shield`
- **Palet:** accent `#ff6b6b`, accent2 `#ffb347`, grad `["#ffaaaa", "#f04c4c"]`
- **Hedef kitle:** Elektrik-elektronik, mekatronik, havacılık ve bilgisayar mühendisliği öğrencileri; donanım/firmware geliştiricileri ve EMC'ye yeni başlayan mühendisler.
- **Ön koşul:** Temel devre bilgisi (gerilim, akım, empedans, frekans) ve lise düzeyinde matematik; ileri matematik gerekmez, tüm formüller örneklerle açıklanır.
- **Hedef:** 13 bölüm, 55 özgün canvas sahne, ~46 dk Türkçe nöral anlatım (yazgi-tts-1 male-01), kelime zamanlamalı karaoke altyazı, 6 interaktif lab, 26 açıklamalı soru, ~150+ terimlik sözlük, 16 duraklı görselli tarihçe, 22 gerçek Wikimedia Commons fotoğrafı, 13 bölüm KaTeX'li derinleşme (≥ 62 bin karakter), ek "EMC Tasarım Kuralları" sekmesi (20 kural + 2 kontrol listesi).

## 2. Bölüm haritası

| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Gürültünün Doğası | 3 | — | EMI/EMC/EMS ayrımı, frekans ve dalga boyu, gürültü bütçesi |
| 01 | EMI Kaynakları ve Kuplaj Yolları | 5 | Common/Differential Mode Ayırt Edici | İletim/ışıma, kapasitif/endüktif kuplaj, ortak ve diferansiyel mod |
| 02 | Emisyon Ölçümü ve Standartlar | 4 | — | CISPR 32 / EN 55032, FCC Part 15, bantlar, LISN, ölçüm odası |
| 03 | Topraklama ve Bonding | 5 | Döngü Alanı & Kablo Yerleşimi | Toprak türleri, yıldız/çok nokta/hibrit, ground loop, bonding |
| 04 | Ekranlama | 4 | Ekranlama Etkinliği & Açıklık Rezonansı | Faraday kafesi, SE, deri derinliği, açıklıklar, ferrit, sonlandırma |
| 05 | Filtreler | 5 | Ferrit & Filtre Seçici | Common/diferansiyel filtreler, ferrit boncuk, LC, Pi, feedthrough |
| 06 | Kablolar, Konektörler, Yerleşim | 4 | Döngü Alanı & Kablo Yerleşimi | Çift burgu, 360° ekran, döngü alanı, ayrım, pim düzeni |
| 07 | PCB'de EMC | 4 | — | Dönüş yolu, katman yığını, decoupling, 3W/20H, saat sinyalleri |
| 08 | Bağışıklık (Immunity) | 4 | ESD/Surge Koruma Zinciri | ESD, EFT, surge, RF bağışıklığı, IEC 61000-4 serisi |
| 09 | Havacılık ve Savunma: DO-160G, MIL-STD-461G | 5 | DO-160G / MIL-STD-461G Profil Seçici | Bölümler, kategoriler, test matrisi, test kurulumu |
| 10 | Sinyal Bütünlüğü ve EMC Kesişimi | 4 | — | Yansıma, ringing, ground bounce, crosstalk, prob etkisi |
| 11 | Ön Uyumluluk Laboratuvarı | 4 | — | Spektrum, prob, LISN, akım pensi, teşhis, 6 dB kuralı |
| 12 | Saha Vakaları ve Tasarım Kuralları | 4 | — | 3 öğretici vaka, 20 kural, kontrol listeleri |

**Toplam:** 13 bölüm · 55 sahne · 6 lab · 26 soru.

## 3. Laboratuvarlar (6)

1. **Common/Differential Mode Ayırt Edici** (Bölüm 01): sinyal + gürültü; faz/yön değiştirerek CM ve DM bileşenlerini ayırır; ışıma endeksi ve mod payı hesaplar.
2. **Ferrit & Filtre Seçici** (Bölüm 05): hedef frekans, kaynak/yük empedansı, gürültü modu ve filtre türüne göre ekleme kaybı eğrisi; mod uyuşmazlığı uyarısı; 1 mV → kalan gürültü.
3. **Ekranlama Etkinliği & Açıklık Rezonansı** (Bölüm 04): malzeme (bakır/alüminyum/çelik), kalınlık, alan türü, açıklık boyutu/şekli ve frekansa göre deri derinliği, A, R, açıklık SE, toplam SE ve rezonans frekansı.
4. **Döngü Alanı & Kablo Yerleşimi** (Bölüm 03): iletken ayrımı, döngü uzunluğu, frekans, manyetik alan ve düz/burgu kablo ile halka alanı, endüklenen gerilim, 3 m ışıma endeksi ve 5 mV bütçe marjı.
5. **DO-160G / MIL-STD-461G Profil Seçici** (Bölüm 09): platform (ticari/askeri uçak, gemi, kara, uzay) ve konum seçimi; DO-160G bölüm/kategori önerileri, MIL-STD-461G Tablo V özeti (A/L/S), eğitim amaçlı uyarı.
6. **ESD/Surge Koruma Zinciri** (Bölüm 08): ESD/EFT/surge, gerilim, seri direnç, endüktans, şönt kapasite ve TVS kırpma gerilimine göre tepe akımı, kaynak enerjisi, endüktif aşma, kalan gerilim ve koruma durumu.

Tüm lablar gerçek formülle anlık hesap yapar, canvas'ta canlı görselleştirir, "İlgili bölümü aç" düğmesiyle bağlı bölüme döner ve mobilde tek sütuna iner. Formüller `scripts/verify-numbers.mjs` ile doğrulanır.

## 4. Teknik yaklaşım

- `courses/telecom` motoru (stage/draw/captions/cover/labs controller/main/styles) temel alınarak EMC'ye uyarlandı; tüm içerik, sahneler, lablar, lab formülleri, sözlük, tarihçe ve derinleşme sıfırdan yazıldı.
- Kapak animasyonu: Faraday kalkanı + spektrum nehri (sürekli hareket, `prefers-reduced-motion` desteği).
- Altyazılar tüm ekran genişliklerinde sahnenin altında ayrı bantta konumlanır; sahne içeriğini veya kontrol çubuğunu kapatmaz. Yatay taşma mobil/tablet'te test edilir.
- Ses: `scripts/generate_audio.py` (yazgi-tts-1 male-01 + ffmpeg mastering + faster-whisper kelime hizalama) yalnızca `node ../../scripts/tts-lock.mjs ... --force` ile global kilit altında çalıştırılır.
- Test/QA betikleri boş port bulur, `vite preview` başlatır ve iş bitince süreci kapatır; sabit port kullanılmaz.
- Fotoğraflar `scripts/fetch_images.py` ile Wikimedia Commons API'sinden lisans meta verisiyle indirilir (PD/CC0/CC BY/CC BY-SA), WebP ≤ 1400 px ve ≤ 180 KB.

## 5. Riskler ve önlemler

| Risk | Önlem |
|---|---|
| Standart bilgilerinin sürüm/kategori hatası | Açık kaynaklardan doğrulama (DO-160G 2010, MIL-STD-461G 2015; 19 test, Tablo V), eğitim amaçlı dil ve uyarı kartları; `verify-numbers` metin korumaları |
| Görsel taşma / kesişme | Tüm 55 sahnenin %62 kareleri + kapak + UI + 6 lab kontak sayfasıyla gözle incelendi; bulgular `docs/QA-RAPORU.md`'de |
| Altyazının sahneyi kapatması | Altyazı sahnenin altına ayrı bant olarak taşındı; mobil/tablet/masaüstü kontrol edildi |
| TTS GPU kuyruğu (paylaşımlı makine) | Global kilit altında arka planda kuyrukta çalıştırıldı; üretim tamamlanmadan PR açılmadı |
| Fotoğraf lisansı/yanlış eşleştirme | Commons API `extmetadata` ile lisans doğrulaması, 22 fotoğrafın görsel incelemesi, `_downloads.json` + `KAYNAKCA.md` |
| Sayısal tutarsızlık | 93 sayısal kontrol + 45 veri/metin koruması; lab modelleri `verify-numbers`'da doğrudan test edilir |

## 6. Kalite kapıları ve durum

| Kapı | Hedef | Durum |
|---|---|---|
| İçerik | 13 bölüm, 55 sahne, 26 soru, 164 terim, 16 tarihçe, 22 fotoğraf, 6 lab, ≥62k derinleşme (~94k) | ✅ |
| Ses | 55 sahne, 40–55 dk, kelime zamanlamalı manifest | ⏳ TTS kuyruğu (tamamlanınca güncellenecek) |
| Doğrulama | `npm run verify` ≥ 40 kontrol | ✅ (ses/manifest ve kapak tamamlanınca son koşu) |
| Test | `npm test` ≥ 50 Playwright, 0 konsol hatası | ✅ 119/119 (ses tamamlandıktan sonra son koşu) |
| Görsel QA | 2 tur: %62 kareleri, kapak, UI, 6 lab, mobil/tablet | ✅ Tur 1 + Tur 2 (bkz. QA-RAPORU) |
| Derleme | `npm run build` + `build-site.mjs --only=emc --skip-install` | ✅ |
| Teslim | commit + push + PR + yeşil CI + squash merge | ⏳ |
