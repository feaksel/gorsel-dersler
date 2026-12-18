# PLAN — Telden Göreve

**Ürün:** Aviyonik, savunma ve uzay için kablaj, konnektör ve harness mühendisliği üzerine sesli, animasyonlu, etkileşimli Türkçe öğrenme ansiklopedisi.
**Konum:** `feaksel/aviyonik-kablaj` → https://feaksel.github.io/aviyonik-kablaj/
**Kardeş proje:** *Sıfırdan Gigabit'e* (telekomünikasyon) — aynı motor ve tasarım dili, sıfırdan yazılmış alan içeriği.
**Durum:** Yayına hazır (bkz. `docs/QA-RAPORU.md`).

---

## 1. Amaç ve Hedef Kitle

Bir elektronikçi, aviyonik teknisyeni adayı, havacılık/uzay mühendisliği öğrencisi veya savunma sanayiine yeni giren mühendis; kablo, konnektör, krimp ve harness dünyasını **sıfırdan** anlamak ve **sahada** neye dikkat edeceğini öğrenmek istiyor. Piyasadaki Türkçe kaynaklar ya çok yüzeysel ya da dağınık standart metinlerinden ibaret.

**Öğrenme çıktıları:**
1. Bir iletkeni seçerken direnç, gerilim düşümü, AWG, sıcaklık ve demet etkisini hesaplayabilmek.
2. Malzeme ve yalıtım ailelerini (PVC, ETFE, PTFE, poliimid) ortam gereksinimlerine göre karşılaştırabilmek; alev/toksisite/outgassing sınırlarını tanımak.
3. Dairesel, dikdörtgen ve fiber konnektör ailelerini (38999, 26482, 5015, D-sub, Micro-D, ARINC 801) ödünleşimleriyle seçebilmek.
4. Krimp bağlantının nasıl çalıştığını, kabul/ret kriterlerini ve çekme testi mantığını açıklayabilmek.
5. Kablo hazırlığı, 360° ekran sonlandırma, arka kapak, zorlanma giderme ve ısıyla büzüşmeyi doğru sırayla uygulayabilmek.
6. Harness tasarımının şema → formboard → demet → etiket zincirini ve bükülme/kenet kurallarını kavramak.
7. Titreşim, yükseklik, basınç, nem, tuz, akışkan, yıldırım/HIRF/EMP etkilerini tanımak (DO-160G, MIL-STD-461/464 çerçevesi).
8. ARINC 429, MIL-STD-1553B, AFDX/Ethernet, koaksiyel, güç ve diskret hatların fiziksel katman farklarını ve sonlandırma kurallarını açıklamak.
9. EWIS mevzuatının (14 CFR 25.1701 vd.) ve kaza derslerinin (Apollo 1, TWA 800, Swissair 111) kablaj mühendisliğine etkisini kavramak.
10. Füze/uzay kablajının neden farklı risk sınıfında olduğunu **farkındalık düzeyinde** anlamak (operasyonel detay olmadan).
11. Üretim, ESD/FOD/takım kontrolü, test piramidi ve uçuşa hazırlık kapılarını saha kontrol listeleriyle uygulayabilmek.

**Kapsam dışı:** Operasyonel silah sistemleri, piroteknik cihaz tasarımı/ateşleme devreleri, yasaklı/ihracat kontrollü teknik veri, sertifikasyon onayı verecek hesap yöntemleri, marka/model bazlı tamir talimatları.

---

## 2. Ürün İlkeleri

| İlke | Uygulama |
|------|----------|
| **Tek doğru kaynak** | İçerik `src/data/chapters/ch00–ch12.js` ve `deep/ch00–ch12.js` dosyalarında; ses, altyazı, quiz, sunum metni buradan türetilir. |
| **Ses merkezli** | Her sahne Türkçe nöral anlatımla senkron; kelime bazlı karaoke altyazı; CC/hız/sessiz mod. |
| **Görerek öğrenme** | 51 özel canvas sahnesi; her biri sahnenin fikrini tek bakışta anlatan vektör diyagram. |
| **Yaparak öğrenme** | 6 lab: her biri gerçek mühendislik kuralını (gerilim düşümü, kural tabanlı seçim, çekme sınırı, bükülme yarıçapı, yansıma, arıza teşhisi) etkileşimle gösterir. |
| **Kanıtlanabilirlik** | Tüm sayısal iddialar `verify-numbers.mjs` ile, tüm akışlar `smoke.mjs` ile denetlenir. |
| **Güvenli anlatım** | Yüksek riskli konularda açık kapsam ve yetki uyarıları; operasyonel ayrıntı yok. |
| **Erişilebilirlik ve mobil** | Klavye kısayolları, ARIA, altyazı yerleşimi mobil/tablet/yatay testli. |

---

## 3. İçerik Mimarisi

### 3.1 Bölümler (13 bölüm, 51 sahne, 43:20)

| Bölüm | Ana fikir | Sahneler | Lab |
|-------|-----------|----------|-----|
| 00 Telden Göreve | Kablajın görev kritikliği, bir telin anatomisi, yolculuk haritası | Görevin Sinir Sistemi · Bir Telin Anatomisi · Yolculuk Haritası | — |
| 01 Elektriğin Fiziği ve Sinyal Bütünlüğü | V=I·R, AWG ve gerilim düşümü, iletim hattı/yansıma, diferansiyel ikili, toprak-ekran-dönüş | 4 | Kablo Seçici |
| 02 İletkenler ve Yalıtım | Bakır/kaplamalar, AWG tablosu ve derating, yalıtım aileleri, alev-duman-toksisite-outgassing | 4 | — |
| 03 Konnektörün Anatomisi | Neden konnektör, MIL-DTL-38999 dört seri, iç yapı, kodlama/kilit ve seçim ekseni | 4 | Konnektör Seçici |
| 04 Krimp: Görünmeyen Kusursuz Bağ | Krimp mi lehim mi, alet anatomisi, dört oluk ve kesit, çekme testi ve denetim | 4 | Krimp Laboratuvarı |
| 05 Kablo Hazırlığı ve Ekran Sonlandırma | Katmanları açmak, 360° ekran bağlantısı, arka kapak/keçe/zorlanma giderme, ısıyla büzüşme/koruma | 4 | — |
| 06 Harness: Demetten Sisteme | Şemadan formboard'a, demet çapı/doluluk/bükülme, ayırma-kenetleme-aşınma, etiket-izlenebilirlik-değişiklik | 4 | Demet & Güzergâh |
| 07 Kötü Ortam | Titreşim/yorulma/fretting, yükseklik/basınç/Paschen, termal döngü-nem-tuz-akışkan, yıldırım/HIRF/EMP | 4 | — |
| 08 Haberleşme Omurgası | ARINC 429, MIL-STD-1553B, Ethernet/AFDX/fiber, koaksiyel/güç/diskret | 4 | Veri Yolu & Sonlandırma |
| 09 Havacılıkta EWIS ve Emniyet | EWIS nedir (14 CFR 25.1701), Kapton dersi ve ark izi, standartlar zinciri, muayene-onarım-konfigürasyon | 4 | — |
| 10 Füze ve Uzay | Fırlatma zinciri, MIL-STD-1760 ve ayrılma konnektörleri, piroteknik hatlar ve ESD güvenliği (farkındalık), uzayda vakum/oksijen/radyasyon | 4 | — |
| 11 Üretim, Test ve Uçuşa Hazırlık | Atölye (ESD, FOD, takım), test piramidi, ölçüm ve arıza avı, uçuşa hazırlık kapısı | 4 | Kabul Testi & Arıza Teşhisi |
| 12 Final | On altın kural, kazadan öğrenmek (Apollo 1, TWA 800, Swissair 111), saha kontrol listeleri, ustalık yolu | 4 | — |

### 3.2 Ansiklopedi Katmanları
- **Derinleşme:** 13 HTML notu (~78,8 bin karakter), KaTeX formülleri, tablolar, “sık yapılan hata” ve “saha notu” blokları.
- **Mini Test:** 26 soru (bölüm başına 2), anında geri bildirim + açıklama, `localStorage` kaydı.
- **Sözlük:** 150 terim (Türkçe + İngilizce karşılık + bölüm etiketi + tanım), arama ve bölüm filtresi.
- **Saha Rehberi:** 5 kapı (Tasarım 10, Gelen Malzeme 6, Montaj 10, Test 8, Uçuşa Hazırlık 6 = 40 madde), işaretleme ve sıfırlama; 18 standartlık kaynak haritası (dış bağlantılar).
- **Tarihçe:** 1903'ten 2026'ya 16 durak (yıl rozetli kartlar, görsel gerektirmez).

### 3.3 Laboratuvarlar
1. **Kablo Seçici & Gerilim Düşümü** — parametreler: AWG (22–8), akım (0,5–25 A), hat uzunluğu (1–50 m), sistem gerilimi (28/115 V), yalıtım sınıfı (150/200/260 °C), ortam sıcaklığı (20–90 °C), irtifa (0–60k ft), demet tel sayısı (1–60), eşzamanlı yük oranı (%20–100). Model: R(T)=R₂₀·(1+0,00393·ΔT), döngü direnci 2·L·R, ΔV=I·R_döngü, %2 sınırı; serbest hava referans akımı × demet katsayısı × irtifa katsayısı × √(ΔT/80) ile izin verilen akım; iletken sıcaklığı; ilk uygun AWG önerisi. Açıkça “yaklaşık öğretici model” etiketi.
2. **Konnektör Seçici** — 7 aile (38999 Seri III, 38999 Seri I/II, 26482, 5015, D-sub 24308, Micro-D 83513, ARINC 801); girdiler ortam, titreşim, sinyal, kontak sayısı, bakım sıklığı, sızdırmazlık, ağırlık; ilk 4 kart + gerekçe + uyarı; puanların eğitim amaçlı kural tabanlı olduğu vurgusu.
3. **Krimp Laboratuvarı** — Mod 1: 6 numune (A kabul/4 oyuk, B tel dışarıda, C aşırı krimp, D yetersiz krimp, E yalıtım yuvada, F kabul/8 oyuk) için KABUL/RET, geri bildirim ve gerekçe, ilerleme. Mod 2: AWG 22–12 için NASA-STD-8739.4A Tablo 12-1 sınırları (57/92/142/183/290/459 N), uygulanan kuvvet slider'ı (0–500 N), marj ve sonuç.
4. **Demet & Güzergâh** — 22/16/8 AWG adetleri, koaksiyel ve poliimid anahtarları, doluluk hedefi (%55–90); OD ≈ √(Σd²/f)+1,2 mm; NASA Tablo 7-1 kuralları: varsayılan 3×/10×, koaksiyel veya 8 AWG+ → 6×/10×, poliimid → 10×/15×; kenet aralığı önerisi ~18×OD (120–300 mm). Yaklaşık model notu.
5. **Veri Yolu & Sonlandırma** — 1553B (78 Ω twinax, 20 ft stub), ARINC 429 (78 Ω, 20 ft), AFDX (100 Ω, noktadan noktaya); doğru/yanlış/yok sonlandırma; Γ=(Z_L−Z₀)/(Z_L+Z₀), VSWR, stub aşımı, uzunluk etkisi; sağlık puanı, durum (TEMİZ/SINIRDA/BOZULMUŞ), şematik Manchester/RZ/NRZ osiloskop.
6. **Kabul Testi & Arıza Teşhisi** — 4 vaka: kesintili kontak (P2-4), yüksek dirençli krimp (P1-3), kısa devre (W2–W5), ekran sonlandırma kopuk. Dört test (süreklilik, IR, ekran/bond, TDR) açıldıkça ölçüm sonuçları günlüğe düşer; teşhis seçimi doğruysa kök neden + onarım, yanlışsa yönlendirme; vaka değişiminde sıfırlama.

---

## 4. Teknik Mimari

- **Yığın:** Vite 8, saf ES modülleri, bağımlılık yok (vanilla JS + Canvas 2D); `katex` yalnız derinleşme formülleri için; fontlar `@fontsource-variable` ile paketlenir.
- **Motor:** `src/engine/draw.js` (temel çizim, `plot`, `panel`, `tag`, easing), `src/engine/kit.js` (alan vektörleri: `connectorFace`, `aircraftTop`, `rocketSide`, `contact`, `cableSeg`, `wire`, `pulseDot`, `callout`, `dimension`, `concentric`, `braidRing`), `stage.js` (başlık + arka plan + sahne zamanı), `cover.js` (kapak hero), `captions.js` (kelime vurgulu altyazı).
- **Durum:** `main.js` içinde tek durum nesnesi; `localStorage` anahtarı `telden-goreve-v1` (resume, completed, quiz, fieldChecks, speed, cc, muted, lastLab, tercihler).
- **Ses:** `Audio` nesnesi + `manifest.json` kelime zamanlamaları; sahne başında yükleme; hız `playbackRate`; sahne sonunda otomatik ilerleme; bölüm sonu/final kartları.
- **Lab çerçevesi:** `openLab(id)` → `src/labs/index.js` içindeki `render(root, meta)`; modüller `{ destroy }` döndürerek RAF temizliği yapar; “Sıfırla” yeniden render eder; “İlgili bölümü aç” `meta.chapter` ile sahneye gider.
- **Dağıtım:** GitHub Actions → `dist/` → GitHub Pages (`base: './'` sayesinde alt yol uyumlu).

---

## 5. Prodüksiyon Akışı (gerçekleşen)

1. **Araştırma ve kapsam:** Kamuya açık standart içerikleri (IPC/WHMA-A-620F, NASA-STD-8739.4A, ECSS-Q-ST-70-26C, SAE AS50881H, AS22759D, DO-160G, MIL-STD-461G/464C/1553B, ARINC 429/664/801, MIL-STD-1760, MIL-DTL-38999/26482/5015/24308/83513, ASTM E595, NASA-STD-6016C, AS9102C) ve kaza raporu özetleri (Apollo 1, TWA 800, Swissair 111) tarandı; sayısal değerler ve iddialar ayrıldı.
2. **Veri yazımı:** 13 bölüm anlatısı (51 sahne, ~39,7 bin karakter, 5.337 kelime), 26 quiz, 13 derinleşme notu, 150 sözlük terimi, 16 tarihçe durağı, 5 kontrol listesi/40 madde, 18 standart.
3. **Ses üretimi:** `extract-narration.mjs` → `generate_audio.py` (yerel CUDA, `yazgi-tts-1`, `male-01`) → `ffmpeg` yayın mastering'i → `faster-whisper` kelime hizalama → `public/audio/*.mp3` + `manifest.json`. 51 sahne, 2600,1 sn, ortalama %99,1 hizalama kapsaması. “hava elverişliliği” gibi telaffuz düzeltmelerinden sonra ilgili sahneler (ch06-s4, ch12-s4) yeniden üretildi.
4. **Motor ve görseller:** Kapak hero (38999 konnektör + uçak blueprint'i + 5 harness hattı), 13 bölümün 51 sahnesi, `kit.js` alan vektörleri; ardından tüm sahnelerin görsel QA'sı.
5. **Lab'lar:** 6 interaktif modül + ortak bileşenler + CSS.
6. **UI:** Kapak, konsol, çekmeceler, Saha Rehberi sekmesi, mobil yerleşim, erişilebilirlik.
7. **QA turları:** Bölüm bölüm kontak sayfası incelemesi; taşma/çakışma düzeltmeleri (bkz. `QA-RAPORU.md` §3); 120 smoke testi; 62 sayısal kontrol; görsel QA'da 0 konsol hatası.
8. **Dokümantasyon ve yayın:** README, PLAN, KAYNAKCA, QA-RAPORU, SUNUM_METNI; git deposu; GitHub Pages dağıtımı; canlı site üzerinde smoke testi.

---

## 6. Kalite Kapıları (Definition of Done)

| Kapı | Ölçüt | Durum |
|------|-------|-------|
| İçerik | 13 bölüm / 51 sahne / 26 quiz / 13 derinleşme; her sahnede ≥250 karakter anlatı | ✅ |
| Ses | 51/51 mp3 + manifest + kelime zamanlaması; toplam ~43 dk | ✅ |
| Sayısal doğrulama | `npm run verify` ≥ 60 kontrol, tamamı geçer | ✅ 62/62 |
| Görsel QA | 51/51 sahne + kapak + UI + 6 lab; 0 konsol hatası; taşma/çakışma yok | ✅ |
| İşlevsel test | `npm test` tüm smoke testleri geçer (dev + dist + canlı) | ✅ 120/120 |
| Mobil | 390×844, 844×390, 768×1024: altyazı video üstüne binmez, yatay taşma yok | ✅ |
| Güvenlik | Piroteknik/füze bölümünde farkındalık uyarıları; operasyonel detay yok | ✅ |
| Yayın | GitHub Pages HTTPS 200; canlı sitede smoke testleri geçer | ✅ |

---

## 7. Riskler ve Önlemler

| Risk | Önlem |
|------|-------|
| Standart değerlerinin revizyonla değişmesi | Metinlerde revizyon yılı belirtilir; `verify-numbers.mjs` sabitleri denetler; KAYNAKCA'da kaynak haritası. |
| Eğitim içeriğinin talimat gibi okunması | Her bölümde ve dokümantasyonda “onaylı veri/prosedür esastır” vurgusu; lab modelleri yaklaşık etiketli. |
| Yüksek riskli alanlarda hassas içerik | Bölüm 10 yalnızca kavramsal; piroteknik ilkeleri için açık güvenlik uyarıları ve “yetkili personel” çerçevesi. |
| Ses-altyazı kayması | Hizalama kapsaması manifestten doğrulanır (min %98,6); karaoke sözcük bazlı. |
| Tarayıcı otomatik oynatma kısıtı | “Yolculuğu Başlat” kullanıcı hareketiyle sesi başlatır; sessiz mod ve CC mevcut. |
| Tek sayfa paket boyutu (~772 kB JS) | Statik/yerel yükleme; Vite uyarısı bilinçli kabul; gerekirse ileride bölüm bazlı kod ayırma. |

---

## 8. Yol Haritası (isteğe bağlı sonraki sürümler)

- Bölüm bazlı tembel yükleme (code splitting) ve ilk yükleme optimizasyonu.
- İngilizce altyazı / iki dilli sözlük.
- Sertifika sınavı modu (40 soruluk karma test + süre + karne).
- Lab parametrelerinin paylaşılabilir bağlantıyla dışa aktarılması.
- Kullanıcı geri bildirim formu (statik siteye uygun, gizlilik dostu).
