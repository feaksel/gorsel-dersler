# Araştırma Notu 2 — ESD, İzolasyon, Üretim Standartları ve Termal Tasarım

> Bu not, 8, 10, 11 ve 12. bölümlerdeki standart göndermelerini ve tipik değerleri bağımsız kaynaklara bağlar. Sayısal kontroller `scripts/verify-numbers.mjs` ile, içerik tutarlılığı `tests/smoke.mjs` ile doğrulanır.

## 1. IEC 61000-4-2 — Elektrostatik boşalma (ESD) bağışıklık deneyi

IEC 61000-4-2, cihazların insan kaynaklı elektrostatik boşalmaya karşı bağışıklığını ölçmek için ortak bir deşarj devresi ve dalga biçimi tanımlar:

| Parametre | Değer | Kaynak/not |
|---|---|---|
| Deşarj ağı | **150 pF** kondansatör + **330 Ω** seri direnç | IEC 61000-4-2:2008 (ITU kopyası) |
| Temas deşarjı seviyeleri | 2 / 4 / 6 / **8 kV** (Seviye 1–4) | aynı kaynak |
| Hava deşarjı seviyeleri | 2 / 4 / 8 / **15 kV** | aynı kaynak |
| 8 kV temas tepe akımı | **≈30 A** (Seviye 4'e kadar tanımlı) | aynı kaynak |
| Yükselme süresi (10–90 %) | **0,7–1,0 ns** | aynı kaynak |
| Sönüm | 30 ns ve 60 ns kontrol noktaları; kuyruk ≈60 ns mertebesinde | aynı kaynak; ders notunda "sönüm ≈60 ns" yaklaşık ifadesi |

Kaynaklar:
- [IEC 61000-4-2:2008 — ITU'da yayımlanmış PDF kopyası](https://www.itu.int/en/ITU-D/Technology/Documents/Events2016/CI_Training_ARB_Tunis_April16/Session8/IEC_61000-4-2_2008.pdf) (Tablo 1–2 ve Şekil 1–3; "8 kV/30 A Class 4" ifadesi).
- [Texas Instruments, ESD Fundamentals Part 2: IEC 61000-4-2 Rating](https://www.ti.com/lit/pdf/sszt871).

Ders uygulaması:
- `src/data/deep/ch10.js`: "150 pF kondansatör ve 330 Ω direnç", "±4 kV ve ±8 kV temas, ±8/±15 kV hava", "8 kV temas darbesinin tepe akımı ≈30 A, yükselme 0,7–1 ns".
- `src/chapters/ch10.js` görseli: 8 kV temas darbesi için akım eğrisi ve "≈30 A" etiketi; `verify-numbers.mjs` bu metinlerin tutarlılığını metin korumalarında denetler.

**Tasarım çıkarımı:** Dalga 1 ns'den kısa sürede yükseldiği için bağlantı endüktansı `V = L·di/dt` üretir. TVS diyodu konnektöre ne kadar yakınsa `L` o kadar küçüktür. Ders örneğindeki `L ≈ 1 nH → ≈30 V` ve `L ≈ 10 nH → ≈300 V` hesapları, 30 A/ns mertebesindeki akım değişimi için büyüklük göstergesidir ve gerçek ölçümle doğrulanmalıdır.

## 2. IEC 60664-1 — Yalıtım koordinasyonu ve CTI malzeme grupları

CTI (Comparative Tracking Index), yalıtkan yüzeyde iletken iz oluşumuna karşı dayanımın ölçüsüdür. IEC 60664-1:2020 malzemeleri CTI'ya göre dört gruba ayırır:

| Malzeme grubu | CTI aralığı | Tipik örnek |
|---|---|---|
| Grup I | ≥ 600 | yüksek CTI özel laminatlar |
| Grup II | 400–599 | yüksek CTI FR-4 |
| Grup IIIa | 175–399 | **standart FR-4 (çoğunlukla)** |
| Grup IIIb | 100–174 | düşük CTI malzemeler |

Kaynaklar:
- IEC 60664-1:2020, *Insulation coordination for equipment within low-voltage supply systems — Part 1: Principles, requirements and tests*.
- [Aivon, "FR4 vs High-CTI FR4"](https://www.aivon.com/blog/pcb-types/fr4-vs-high-cti-fr4-which-material-is-better-for-high-voltage-pcbs/) — CTI grup sınırları ve "standart FR-4 genellikle IIIa" özeti.
- JLCPCB FR-4 sayfası (standart Tg 130–140 °C, yüksek Tg 170–180 °C) — [jlcpcb.com/pcb-fabrication/fr4-pcb](https://jlcpcb.com/pcb-fabrication/fr4-pcb).

Ders örneği (`ch08` sahne 3 ve deep ch08):
- `250 V~`, kirlilik derecesi 2, malzeme grubu IIIb, temel izolasyon → **creepage ≈ 2,5 mm**, **clearance ≈ 1,5 mm**; takviyeli izolasyonda **5,0 mm / 3,0 mm**.
- Bu değerler ders kitabı/standart tablo örneğidir; nihai ürün, kirlilik derecesi, irtifa, darbe gerilimi ve ürün güvenlik standardına (ör. IEC 62368-1) göre teyit edilmelidir.
- FR-4'ün yüzey yolu boyunca iletken iz oluşturma riski, yüksek gerilimde yalıtım mesafesini ve yarık düzenini doğrudan etkiler; bu nedenle düşük CTI'da daha uzun creepage gerekir.

## 3. IPC kalite sınıfları ve üretim çıktıları

| Standart | Kapsam | Dersteki kullanım |
|---|---|---|
| **IPC-6012E** (2020) | Rijit baskılı devre kartları için yeterlilik ve performans şartnamesi; Sınıf 1/2/3 | Sipariş paketindeki "IPC Sınıf 2/3" beyanı; Sınıf 3'ün yüksek güvenilirlikli (havacılık, tıbbi, askeri) ürünlerde kabul kriterlerini sıkılaştırması |
| **IPC-A-610H** (2020) | Elektronik montajların kabul edilebilirliği (lehim, dizgi, işçilik) | DFA/DFM ve kalite sınıfı anlatımı; ders görsellerindeki "kabul kriterleri" bağlamı |
| **IPC-2221B** (2012) | Genel baskılı devre tasarım standardı; iz genişliği/akım ampirik bağıntısı | 7. bölüm kural tablosu ve lab hesapları |
| **IPC-2152** (2009) | Akım taşıma kapasitesinin belirlenmesi (modern termal yöntem) | Ders kapsamı dışında; dersteki IPC-2221 bağıntısı hızlı ön tasarım içindir |
| **IPC-2581** | Dijital ürün veri modeli (XML tabanlı açık standart) | 9. bölüm üretim çıktıları (Gerber X2 / ODB++ / IPC-2581) |

**Üretim dosyaları tarihçesi (kısa):**
- Gerber RS-274X: her katman için 2B vektör görüntü (Ucamco standardı).
- Gerber X2: katman işlevi, net öznitelikleri, malzeme/stackup meta verisi ekler.
- Excellon: matkap takımları + X/Y koordinatları.
- ODB++ (Siemens/Mentor) ve IPC-2581: katmanlar, netler, bileşenler, stackup, test verisini tek pakette birleştirir.

Ders uygulamasındaki DRC/DFM laboratuvarı `min iz 0,15 mm`, `min boşluk 0,15 mm`, `min halka 0,15 mm` gibi değerleri **örnek üretici kural seti** olarak kullanır; bunlar IPC'nin evrensel minimumları değil, bir fabrikanın yetenek dosyasına örnektir. `src/labs/drc.js` içindeki `evaluateDrc()` fonksiyonu bu kuralları ve 7 kural noktasındaki düzeltmeleri hesaplar; `verify-numbers.mjs` DRC senaryolarını test eder.

## 4. Termal tasarım: FR-4'e karşı bakır ve termal via

- Bakır ısı iletkenliği `k ≈ 385 W/(m·K)`; FR-4 tipik `k ≈ 0,3 W/(m·K)` — üç mertebe fark.
- Termal direnç: `θ = L/(k·A)`; termal via kesiti halka şeklindedir: `A = π·d·t_kaplama`.
- 1,6 mm kart, 0,3 mm delik, 25 µm bakır → tek via **176,4 K/W**. 3×3 (9 via) paralel dizi → **19,6 K/W**.
- Ders sahnesi: `Tj = Ta + P·θja`; `Ta = 50 °C, P = 2 W, θja = 25 K/W → 100 °C` (sınır 125–150 °C altında). Geliştirilmiş modelde `θja ≈ 32 K/W → Tj ≈ 114 °C` (125 °C sınırına 11 °C pay).
- Bu değerler tek yönlü ısı iletimi varsayımıyla ön tasarım içindir; gerçek kartta yayılım, hava akışı, diğer bileşenler ve lehim dolgusu direnci düşürür. Kesin hesap için sonlu elemanlar veya üretici termal verisi ve ölçüm gerekir.

Kaynaklar: temel ısı transferi (Incropera & DeWitt, *Fundamentals of Heat and Mass Transfer*), IPC-2152 termal ekleri, bakır malzeme tabloları.

## 5. FR-4 ve tarihçe bilgileri

- Paul Eisler, baskılı devre fikrinin patentini 1943'te İngiltere'de aldı; 1940'ların sonunda Ekco radyolarda ticari kullanım buldu. Görsel: Arvin 64R38 radyo kartı (Mister rf, CC BY-SA 4.0, Wikimedia Commons).
- PTH (Plated Through Hole) ve çift taraflı kartlar 1950–60'larda yaygınlaştı; 1960'larda çok katmanlı kartlar askeri/uzay uygulamalarıyla doğdu.
- 1980'lerde SMD (yüzey montaj) ve otomatik dizgi; 1990'larda PC anakartları ve EDA; 2000'lerde BGA, HDI mikro-via, esnek/rigid-flex ve RF kartlar.
- 23 fotoğrafın tamamı Wikimedia Commons'tan PD/CC0/CC BY/CC BY-SA lisanslarıyla alınmıştır; lisans tablosu `docs/KAYNAKCA.md` ve meta veri `public/img/history/_downloads.json` içindedir.

## 6. Sonuç

Ders içindeki standart numaraları, tipik değerler ve hesaplar yukarıdaki kaynaklarla eşleştirilmiştir. Ölçülen/hesaplanan ara değerlerin çoğu kesin formül değil, mühendislik yaklaşımlarıdır; sayısal örnekler `scripts/verify-numbers.mjs` ile sabitlenmiş, varsayımlar ise ilgili derinleşme notlarında ve bu belgede açıkça belirtilmiştir.
