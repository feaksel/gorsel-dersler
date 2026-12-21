# Araştırma Notu 03 — Fotoğraf Arşivi, Lisanslar ve Tarihsel Kronoloji

**Kapsam:** `scripts/fetch_images.py`, `public/img/history/`, `src/data/timeline.js`, `docs/KAYNAKCA.md` ve `docs/arastirma/fotograf-contact-sheet.jpg`.

## 1. Arşiv oluşturma süreci

1. Adaylar Wikimedia Commons API'sinden `prop=imageinfo&iiprop=url|size|extmetadata` ile sorgulandı; lisansın PD / CC0 / CC BY / CC BY-SA olduğu doğrulandı, NC/ND lisanslı dosyalar elendi.
2. Her dosya indirildikten sonra PIL ile en uzun kenarı en fazla 1400 px olacak şekilde küçültüldü, WebP (kalite 82) olarak `public/img/history/<slug>.webp` yazıldı; hedef üst sınır 180 KB/dosya idi. 20/20 dosya bu sınırın altındadır (en büyük: `helical.webp` 179 KB; en küçük: `yagi.webp` 9 KB).
3. İndirme kayıtları (`title`, `commonsTitle`, `commonsUrl`, `author`, `license`, `credit`, `width`, `height`, `bytes`) `public/img/history/_downloads.json` içine yazıldı; `docs/KAYNAKCA.md` tablosu bu dosyadan üretildi.
4. Kontak sayfası `docs/arastirma/fotograf-contact-sheet.jpg` tüm 20 görseli tek bakışta gösterir; `verify-numbers.mjs` tüm dosyaların varlığını, ≤180 KB olduğunu ve lisansların izin verilen listede bulunduğunu denetler.

## 2. Lisans dağılımı

| Lisans | Adet | Dosyalar |
|---|---|---|
| Public domain | 8 | maxwell, hertz, marconi, marconi-spark, lodge, waveguide, radar-antenna, yagi |
| CC0 | 1 | smith-chart |
| CC BY 3.0 / 4.0 | 4 | vna, spectrum-analyzer, anechoic, telstar |
| CC BY-SA 2.0 / 2.5 / 3.0 | 7 | magnetron, helical, horn, dish, patch, amateur-radio, coax |

**Kullanım:** Tarihçe zaman çizelgesinde 14 fotoğraf durağı; bölüm sahnelerinde 4 ek fotoğraf (`coax`, `amateur-radio`, `anechoic`, `spectrum-analyzer`); `marconi.webp` ve `horn.webp` ön yükleme/arşiv listesinde. Toplam **20 lisanslı gerçek fotoğraf** (brief alt sınırı ≥ 15; `verify-numbers.mjs` ≥ 16 fotoğraf ve ≥ 6 bölümde fotoğraf sahnesi koşullarını denetler).

## 3. Kronoloji doğrulaması (`src/data/timeline.js` — 16 durak)

| # | Yıl | Durak | Görsel | Doğrulanan tarihsel çerçeve |
|---|---|---|---|---|
| 1 | 1865 | Maxwell'in birleşik teorisi | `maxwell.webp` | *A Dynamical Theory of the Electromagnetic Field*: ışık bir elektromanyetik dalgadır. |
| 2 | 1887 | Hertz dalgaları kanıtlıyor | `hertz.webp` | Kıvılcım aralığı ve rezonatörle uzayda yayılan EM dalgaların deneysel gösterimi. |
| 3 | 1894 | Lodge ve ayarlı devreler | `lodge.webp` | “The Work of Hertz”; koherörlü alıcı ve akortlu devrelerle seçicilik. |
| 4 | 1901 | Marconi: Atlantik ötesi radyo | `marconi-spark.webp` | Poldhu → Signal Hill “S” harfi: 1902 gemi vericisi fotoğrafı (SS Minnetonka, H. C. Marillier, PD). |
| 5 | 1906–1920 | Radyo çağı doğuyor | — | De Forest Audion (1906), sürekli dalga ve ilk düzenli yayınlar. |
| 6 | 1926 | Yagi-Uda yönlü anteni | `yagi.webp` | H. Yagi & S. Uda: parazitik çubuklarla yönlü ışıma. |
| 7 | 1939 | Smith chart | `smith-chart.webp` | P. H. Smith, “Transmission Line Calculator”, *Electronics*. |
| 8 | 1940'lar | Radar ve kavite magnetron | `magnetron.webp` | Birmingham/Bell Labs kavite magnetronu; santimetre dalga radar. |
| 9 | 1946 | Helisel anten | `helical.webp` | J. D. Kraus: eksenel mod helisel anten (geniş bant, dairesel polarizasyon). |
| 10 | 1950'ler | Mikrodalga kılavuzlar ve horn antenler | `waveguide.webp` | Dikdörtgen kılavuz standartları (WR serisi), horn ve dalga kılavuzu ölçüm sistemleri. |
| 11 | 1962 | Telstar: aktif uydu rölesi | `telstar.webp` | Telstar 1: transatlantik TV/telefon aktarımı (Science Museum replica, CC BY 4.0). |
| 12 | 1970'ler | Uydu yer istasyonları | `dish.webp` | Erdfunkstelle Raisting gibi büyük çanak istasyonlar; INTELSAT ağı. |
| 13 | 1984 | Vektör ağ analizörü çağı | `vna.webp` | HP 8510 ile vektör hata düzeltmeli S-parametre ölçümünün yaygınlaşması. |
| 14 | 2000'ler | Yama antenler ve Wi-Fi | `patch.webp` | 2,4 GHz ISM bandı, düşük maliyetli PCB yama antenler ve 802.11. |
| 15 | 2000'ler–2010'lar | AESA ve elektronik tarama | `radar-antenna.webp` | GaAs/GaN T/R modülleriyle aktif fazlı diziler; mekanik dönüş olmadan tarama. |
| 16 | 2020'ler–2026 | Massive MIMO, RIS ve 6G | — | 3GPP 5G-Advanced; RIS, sub-THz ve ISAC araştırmaları (standart öncesi). |

`tests/smoke.mjs` 16 durağı, ≥14 fotoğrafın tarayıcıda yüklendiğini, künyelerin eksiksiz olduğunu ve yatay taşma olmadığını doğrular.

## 4. Kaynaklar
- Wikimedia Commons dosya sayfaları (`_downloads.json` içindeki `commonsUrl` bağlantıları).
- Science Museum Group Collections — Telstar 1 replica (CC BY 4.0).
- IEEE History Center ve ITU-R / 3GPP yayınları (tarihsel kilometre taşları ve standart numaraları için).
