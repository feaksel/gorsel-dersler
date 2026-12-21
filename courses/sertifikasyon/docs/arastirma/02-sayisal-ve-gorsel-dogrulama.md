# Araştırma Notu 02 — Sayısal Örnekler, Ses ve Görsel Kaynak Doğrulaması

## 1. Sayısal doğrulama (`npm run verify` → 97/97)
- **Standart atmosfer (ISA):** Troposferde $p = 101{,}325(1-2{,}25577\times10^{-5}h)^{5{,}25588}$ kPa; 11 km üstünde $p = 22{,}632{,}1\,e^{-(h-11000)/6341{,}62}$ Pa. 15.000 ft = 57,18 kPa; 25.000 ft = 37,60; 35.000 ft = 23,84; 50.000 ft = 11,60; 55.000 ft = 9,12; 70.000 ft = 4,43 kPa. Dersteki yuvarlanmış değerler (57,2 / 37,6 / 23,8 / 11,6 / 9,1 / 4,4) ±0,08 kPa içinde doğrulandı.
- **Sıcaklık çevrimi:** −55 → +70 °C = 125 °C; 5 °C/dk → 25 dk, 10 °C/dk → 12,5 dk, 2 °C/dk → 62,5 dk.
- **Yıldırım pin enjeksiyonu:** Açık devre gerilimi / kısa devre akımı oranı kaynak empedansını verir: 600/24 = 25 Ω, 1500/60 = 25 Ω, 750/150 = 5 Ω, 3200/128 = 25 Ω, 1600/320 = 5 Ω. Tablo değerleri 3/4/5. seviye için kamuya açık Test Tablosu 22-2 özetleriyle uyumludur.
- **EWIS gerilim düşümü:** 28 V, 5 A, 20 m gidiş-dönüş, 2,5 mm² bakır (ρ = 0,0175 Ω·mm²/m): R = 0,14 Ω; ΔV = 0,70 V (%2,5). 8 A’de 1,12 V (%4). 20 A kablo × 0,6 demet derating = 12 A.
- **Güvenlik olasılıkları:** 10⁻⁵ × 10⁻⁵ = 10⁻¹⁰ /sa; β=0,05 ile toplam 2×10⁻⁵ → ortak neden 10⁻⁶ /sa (bağımsız çarpıma göre 10.000× baskın); 4×10⁻¹⁰ + 5×10⁻⁸ = 5,04×10⁻⁸ ≤ 10⁻⁷. 120 uçak × 3.000 sa = 3,6×10⁵ sa/yıl; 10⁻⁹ hedefte üst sınır 3,6×10⁻⁴ olay/yıl, 10 yılda 3,6×10⁻³.
- **DO-178C oranları:** 30/71 = %42,25; 18/69 = %26,09; 5/62 = %8,06; 2/26 = %7,69; 66/69 = %95,65. MC/DC: $n$ bağımsız koşul için en az $n+1$ test (4 → 5, 3 → 4).
- **DO-254 / FIT:** 250 FIT = 2,5×10⁻⁷ /sa; iki bağımsız kanalın çarpımı 6,25×10⁻¹⁴ /sa. Kapsama örnekleri: 1.140/1.200 = %95, 456/480 = %95, 342/360 = %95, 154/160 = %96,25.
- **Otomasyon karşılaştırması:** Manuel 120 test × 15 dk = 30 adam-saat/tur; ayda 16 tur = 480 adam-saat. Otomatik tur 40 dk koşum + 4 sa inceleme = 4,667 sa; ayda 74,67 sa; kazanç ≈ 405,33 adam-saat/ay. 500 test × 20 dk = 166,67 sa yeniden koşum.
- **Veri bütünlüğü:** 13 bölüm, 54 sahne, 54 manifest kaydı, 26 quiz, 189 sözlük terimi (t/en/cat/ch/d), 92.174 karakter derinleşme, 15 tarihçe durağı (10 fotoğraflı), 17 WebP fotoğraf, 6 lab. Tüm fotoğraflar izinli lisanslı ve ≤180 KB.

## 2. Denetim betikleriyle korunan hatalar
`verify-numbers.mjs` içindeki 19 metin koruması; kapsam uyarısının kapak/ch00/ch12/deep00’da kalmasını, localStorage anahtarının `gorsel-dersler-sertifikasyon-v1` olmasını, DO-254A/DO-160H durum notlarının, 21.601 atfının, TSOA tasarım+üretim ifadesinin, sürüm kayması ve standartlar haritası içeriklerinin geri gelmemesini denetler. Ayrıca “Gigabit”, “lorem/TODO”, yanlış “TSO’lu cihaz uçağı onaylar” ifadesi ve telekom anlatımı kopyası yasaklanmıştır.

## 3. Ses üretimi doğrulaması
- `node scripts/extract-narration.mjs` → 54 sahne, ~5.556 kelime.
- `python scripts/generate_audio.py --dry-run` → 54 sahne, şüpheli kalıntı 0 (PRONUNCIATIONS sözlüğü DO-178C, DO-254, DO-160G, ARP4754A/B, ARP4761A, ED-12C, TSO/TSOA/LODA/ETSO, EWIS, TQL, MC/DC, TSO-C153a vb. okunuşlarını içerir).
- Üretim: `node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force`. Kilit başka thread’ler nedeniyle uzun süre beklendi, sonra tek seferde tamamlandı: 54/54 sahne, toplam **2.837,1 sn (47:17)**, motor `yazgi-tts-1`, ses `yazgi:male-01`.
- `faster-whisper` kelime zamanlamaları her sahnede `words[]` olarak manifestte; QA notunda bazı sahnelerin (ch04-s1 %76, ch06-s1 %79, ch07-s2 %79, ch08-s2 %63, ch08-s3 %72) hizalama kapsamı düşük çıktı; buna rağmen kelime listeleri dolu ve `captions.js` eşleşmeyen token’ları komşu eşleşmeler arasında monoton biçimde paylaştırdığı için karaoke vurgusu ve testler çalışır. Gerekirse bu sahnelerin sesi ileride yeniden üretilebilir.

## 4. Görsel kaynak doğrulaması
- Wikimedia Commons API’sinden 17 dosya seçildi; yalnızca Public Domain, CC0, CC BY-SA 3.0/4.0/2.5 ve CC BY-SA 3.0 IGO lisanslı dosyalar kullanıldı. Detaylı tablo `docs/KAYNAKCA.md` ve `public/img/history/_downloads.json` içindedir.
- `upload.wikimedia.org` üzerinden bazı isteklerde 403 alındığı için indirme betiği `thumb.wikimedia.org` ölçekli URL’lerini (ve gerekirse genişliği düşürerek yeniden API sorgusunu) kullanır; tüm dosyalar WebP kalite 52–84 aralığında 180 KB altına sıkıştırıldı (en büyük dosya 179 KB).
- Kapak görseli (`hub/cover.webp`) 1600×900 kapak ekran görüntüsünden 1200×675’e ölçeklenip WebP kalite ~84 ile kaydedilir (≤120 KB).
- Tarihçede 10 durakta gerçek fotoğraf, kalan 5 durakta özgün tipografik/zaman çizelgesi görseli kullanılır; her fotoğrafta lisans/atıf satırı vardır.

## 5. Test ve QA altyapısı
- `qa-screenshots.mjs`: boş port bulur, `vite preview` başlatır; `--all --ui --labs --device` ile 54 sahne %62 karesi, kapak, 8 UI sekmesi, 6 lab, mobil/tablet görüntüleri ve taşma ölçümleri üretir; 0 konsol hatası.
- `tests/smoke.mjs`: 112 kontrol; veri, kapak, oynatma, gezinme, zaman çizelgesi, kontroller, karaoke, çekmeceler, quiz + localStorage, sözlük arama, tarihçe yerleşimi, standartlar, 6 lab ve özel mantık kontrolleri, bölüm/final kartı, yenilemede devam, mobil/tablet taşma ve altyazı çakışması, konsol hataları.
- Her iki betik de sabit port kullanmaz ve iş bitince başlattığı sunucuyu kapatır.
