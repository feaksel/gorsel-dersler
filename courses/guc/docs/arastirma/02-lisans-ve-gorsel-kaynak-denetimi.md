# Araştırma Notu 02 — Wikimedia Fotoğraf Lisansı ve Görsel Kaynak Denetimi

> Bu not, `public/img/history/` altındaki 21 arşiv fotoğrafının kaynağını, lisans uygunluğunu, dosya bütçesini ve derste kullanımını belgeler. Denetim betiği: `scripts/fetch_images.py`; makine okunur kayıt: `public/img/history/_downloads.json`; otomatik kontroller: `scripts/verify-numbers.mjs`.

## 1. Yöntem

1. Aday dosyalar Wikimedia Commons'ta `File:` başlığıyla belirlendi; her biri Commons API'sinden (`action=query&prop=imageinfo&iiprop=url|extmetadata`) sorgulandı.
2. Yalnızca **Public domain, CC0, CC BY (2.0/3.0/4.0) ve CC BY-SA (3.0/4.0)** lisansları kabul edildi; NC (ticari olmayan) veya ND (türetilemez) lisanslı dosyalar betik tarafından reddedildi ve indirilmedi.
3. API'deki `Artist`, `LicenseShortName` ve `LicenseUrl` alanları `_downloads.json` içine kaydedildi; indirilen görseller WebP'ye dönüştürüldü (en uzun kenar ≤1200 px, kalite ~82) ve 180 KB üst sınırına göre denetlendi.
4. Tarihsel kişi portreleri ile başlıkları karşılaştırıldı: Faraday, Tesla, Westinghouse, Volta yığını, Edison dinamosu, ilk transistör kopyası, SCR, güç MOSFET'i, IGBT modülü, SiC gofreti, GaN HEMT, HVDC vanası, EV şarj istasyonu ve ISS görselleri doğru konuyla eşleştirildi. Emin olunmayan hiçbir portre kullanılmadı.

## 2. Lisans Dağılımı

| Lisans | Adet | Dosyalar |
|---|--:|---|
| Public domain | 6 | faraday, tesla, westinghouse, first-transistor, thyristor, iss-solar |
| CC0 | 2 | mercury-arc, transformer |
| CC BY 2.0 / 3.0 | 2 | battery-pack (ORNL, CC BY 2.0), turbine (Hannes Grobe, CC BY 3.0) |
| CC BY-SA 3.0 | 3 | volta-pile, edison-dynamo, igbt-module |
| CC BY-SA 4.0 | 8 | power-mosfet, power-lab, thyr-valve, ev-charging, solar-inverter, sic-wafer, gan-hemt, electric-motor |
| **Toplam** | **21** | Tümü PD/CC0/CC BY/CC BY-SA aralığında |

NC/ND lisanslı dosya sayısı: **0**. Tüm dosyalar ≤180 KB (en büyüğü 177 KB — `turbine.webp`; en küçüğü 16 KB — `power-mosfet.webp`). Toplam arşiv boyutu ≈ 2,4 MB.

## 3. Tarihçe 16 Durak ve Fotoğraf Eşleştirmesi

| # | Yıl | Durak | Fotoğraf | Lisans |
|--:|---|---|---|---|
| 1 | 1800 | Volta'nın pili | `volta-pile.webp` | CC BY-SA 3.0 |
| 2 | 1831 | Faraday'ın indüksiyonu | `faraday.webp` | Public domain |
| 3 | 1882 | Edison'ın DC santrali | `edison-dynamo.webp` | CC BY-SA 3.0 |
| 4 | 1888 | Tesla'nın AC motoru | `tesla.webp` | Public domain |
| 5 | 1893 | AC/DC savaşının dönüm noktası | `westinghouse.webp` | Public domain |
| 6 | 1902 | Hewitt'in cıva ark doğrultucusu | `mercury-arc.webp` | CC0 |
| 7 | 1947 | Bell Labs transistörü | `first-transistor.webp` | Public domain |
| 8 | 1957 | SCR / tristör | `thyristor.webp` | Public domain |
| 9 | 1970'ler | Güç MOSFET'i ve anahtarlamalı güç kaynağı | `power-mosfet.webp` | CC BY-SA 4.0 |
| 10 | 1980'ler | IGBT ve yüksek güçlü sürücüler | `igbt-module.webp` | CC BY-SA 3.0 |
| 11 | 1990'lar | Sayısal kontrol çağı | `power-lab.webp` | CC BY-SA 4.0 |
| 12 | 2000'ler | HVDC ve şebeke ölçeği | `thyr-valve.webp` | CC BY-SA 4.0 |
| 13 | 2010'lar | Güneş inverteri ve dağıtık üretim | `solar-inverter.webp` | CC BY-SA 4.0 |
| 14 | 2010'lar | SiC ve GaN çağı | `sic-wafer.webp` | CC BY-SA 4.0 |
| 15 | 2020'ler | Elektrikli araç şarjı ve batarya | `ev-charging.webp` | CC BY-SA 4.0 |
| 16 | 2026 → | Şebekede ölçek ve uzay | `iss-solar.webp` | Public domain |

16 durağın tamamı gerçek fotoğrafla görsellendirilmiştir (hedef ≥10). Her kartta yıl, başlık, açıklama, yazar/lisans atfı ve tıklanabilir olmayan düz kaynak satırı bulunur; görsel yüklenemezse `onerror` ile zarif biçimde büyük yıl damgasına düşer.

## 4. Sahne İçi Kullanım (7 bölüm, 16 yerleşim, 14 farklı fotoğraf)

| Bölüm | Sahne | Fotoğraf | Kullanım amacı |
|---|---|---|---|
| 00 | s2 | `edison-dynamo.webp`, `tesla.webp` | DC santrali ve AC motor çağı |
| 01 | s1 | `first-transistor.webp` | Yarı iletken çağının başlangıcı |
| 01 | s2 | `power-mosfet.webp` | MOSFET kılıfı ve uygulaması |
| 01 | s3 | `igbt-module.webp` | IGBT güç modülü |
| 04 | s2 | `transformer.webp` | Galvanik izolasyon ve transformatör |
| 06 | s2 | `transformer.webp` | Çekirdek ve sargı kayıpları bağlamı |
| 08 | s1 | `electric-motor.webp` | Endüstriyel motor ve tahrik |
| 08 | s2 | `power-lab.webp` | Sürücü laboratuvarı |
| 09 | s1 | `transformer.webp` | Şebeke transformatörü |
| 09 | s4 | `thyr-valve.webp` | HVDC tristör vanası ve şebeke ölçeği |
| 12 | s1 | `sic-wafer.webp`, `gan-hemt.webp` | SiC gofret ve GaN HEMT |
| 12 | s3 | `ev-charging.webp`, `battery-pack.webp` | EV şarj ve batarya |
| 12 | s4 | `iss-solar.webp` | Uzayda güç / ISS panelleri |

Bölüm 00, 01, 04, 06, 08, 09 ve 12 olmak üzere **7 bölümde** sahne içi fotoğraf vardır (hedef ≥6). Fotoğraflar `photo()` bileşeniyle Ken Burns benzeri yavaş zoom, köşe rozeti, tarih damgası ve kısa "Wikimedia Commons" atfıyla çizilir.

## 5. Görsel Denetim Notları

- `docs/arastirma/fotograf-contact-sheet.jpg` indirilen 21 fotoğrafın kontak sayfasıdır; her karede dosya adı, yazar ve lisans görünür. İncelemede yanlış eşleşme, bozuk indirme veya tanınmayan portre görülmedi.
- Tüm fotoğraflar `docs/qa/` içindeki sahne karelerinde ve `ui-ency-timeline.jpg`'de yüklenmiş hâlde doğrulandı (16/16 tarihçe görseli, tüm sahne görselleri).
- Lisans koşulları: CC BY / BY-SA görselleri için yazar + lisans + Commons bağlantısı `docs/KAYNAKCA.md` tablosunda ve uygulama içi atıflarda korunur; WebP dönüşümü türev eser olarak aynı lisansla paylaşılır. PD/CC0 görsellerde de atıf gösterilir.
- Gelecekte arşive eklenecek fotoğraflar için kural: yalnız PD/CC0/CC BY/CC BY-SA; `scripts/fetch_images.py` listesine ekle → `_downloads.json` güncellenir → `npm run verify` lisans ve boyut kontrollerini tekrar çalıştırır.
