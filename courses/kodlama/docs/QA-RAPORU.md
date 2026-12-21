# QA Raporu — Sıfırdan Kodlamaya: Hamming'den LDPC'ye

**Tarih:** 18 Aralık 2026 · **Dal:** `t3/0af396c8` · **Kapsam:** `courses/kodlama/`

## 1. Test özeti

| Kapı | Komut | Sonuç | Ayrıntı |
|---|---|---|---|
| Sayısal/metin doğrulama | `npm run verify` | ✅ **89 / 89** | 9 grupta 89 kontrol: veri bütünlüğü, Hamming/SECDED, GF(256)+RS, evrişimli/Viterbi, LDPC, Polar, Shannon/BER, 5G NR sabitleri, metin/lisans korumaları |
| Uçtan uca test | `npm test` | ✅ **152 / 152** | Playwright (headless Chrome), sıfır konsol/sayfa hatası; 13 bölüm/56 sahne/manifest 56; kapak→oynat→duraklat; gezinme, zaman çizelgesi, kısayollar; KaTeX; quiz+localStorage; sözlük arama/filtre; tarihçe 15 durak+11 fotoğraf; karşılaştırma tablosu; 6 lab etkileşimi; bölüm sonu + final kartı; yenilemede devam; mobil 390×844 ve tablet 768×1024 taşma/altyazı kontrolleri |
| Üretim derlemesi | `npm run build` | ✅ temiz | `vite build` ~0,7–1,0 sn; uyarı yalnızca >500 kB chunk bilgilendirmesi (tek sayfa uygulaması) |
| Hub entegrasyonu | `node scripts/build-site.mjs --only=kodlama --skip-install` | ✅ | `course.json` + `hub/cover.webp` hub derlemesinden geçti |
| Görsel QA | `npm run qa:shots -- --all --ui --labs` | ✅ | 56 sahne %62, kapak, UI (6 sekme), 6 lab; konsol hatası yok |

### Ses manifesti

- `yazgi-tts-1` (`male-01`), 56/56 sahne, toplam **2606,2 sn = 43:26** (hedef 40–55 dk; metin tahmini 45 dk ile ±%4 uyumlu).
- `ch10-s3` metni güncellendikten sonra `npm run audio:extract` + global kilit altında `generate_audio.py --only ch10-s3 --force` ile yenilendi (52,2 sn, 110 kelime); diğer 55 sahne ilk koşudan.
- Kelime zamanlamaları faster-whisper hizalamasıyla üretildi; düşük kapsamlı sahnelerde (`ch10-s3` %61, `ch11-s3` %59) altyazı motoru eşleşmeyen kelimeleri komşu eşleşmeler arasında doğrusal paylaştırır (kelime vurgusu yine sahne boyunca ilerler; smoke karaoke kontrolü bunu doğrular).

## 2. Doğruluk rötüşü (standart ve sayı denetimi)

| Konu | Yapılan doğrulama | Sonuç |
|---|---|---|
| Shannon sınırı | `shannonLimitLin(R) = (2^{2R}−1)/(2R)`; R=1/2→0 dB, R=1→1,76 dB, R→0→−1,59 dB; BPSK-kısıtlı R=1/2 ≈ 0,19 dB notlarda | ✅ `verify` "Shannon sınırı" + "BPSK BER" |
| Hamming(7,4)/(8,4) | 1011→0110011; 5. bit→sendrom 101=5; 7/7 tek hata; SECDED 8 tek hata düzeltir, 28 çift hatayı sezer; d_min 3/4; küre paketleme 16·8=128=2⁷ | ✅ 5 kontrol |
| GF(256) | 0x11D, α=2, 255 eleman; 0x57·0x83=0x31, XOR=0xD4, ters 0x61=α⁶⁶; tüm a≠0 için a·a⁻¹=1 | ✅ 4 kontrol |
| Reed–Solomon | RS(7,3) [12 34 56]→[12 34 56 37 E6 78 D9]; RS(255,223) 32 kök, 16 rastgele bayt hatası düzeltilir, 32 silinme onarılır, 17 hata kapasite dışı | ✅ 6 kontrol |
| Evrişimli kod | (7,5) K=3: 101+kuyruk→1110001011; d_free: (7,5)→5, (15,17)→6, (23,35)→7, (171,133)→10; sert/yumuşak Viterbi tek hatayı düzeltir | ✅ 6 kontrol |
| LDPC | Lab kodu (20,8) düzenli (3,5), 60 kenar, girth 6 (4-döngü yok), d_min=4; BP iki bozuk LLR'yi 10 yinelemede çözer; min-sum da yakınsar | ✅ 6 kontrol |
| Polar | N=8: u→x=01011010; 256/256 u için x=u·G₈; BEC(0,5) Z vektörü; bilgi kümesi {3,5,6,7}; BSC p=0,05: SC 27→CA-SCL 5/200; BEC N=32: 71→63→16/120 | ✅ 8 kontrol |
| 5G NR | BG1 46×68, K=22Z, N=66Z (Z=384: 8448/25344); BG2 42×52, K=10Z, N=50Z (3840/19200); Z=2…384; CRC-24A/B/C ve 16/11/6 hex genişlikleri | ✅ 7 kontrol |
| Gold/QPP/CRC | Gold Nc=1600, x1(31)=1; 4 aşamalı LFSR periyot 15 (8 bir); QPP K=40 f1=3 f2=10 → π(1..4)=13,6,19,12 (permütasyon); CRC-3 bölme örneği kalan 001 | ✅ 4 kontrol |
| Arıkan/5G metin korumaları | Bilkent, 3051, Hamming Madalyası, Shannon Ödülü, Gallager; PBCH/PDCCH/CA-SCL/CRC24C/N=512/E=864/n_PC; 46×68, 42×52, 384, DVB-S2, 64800 | ✅ 2 kontrol |
| Kimlik | `index.html` başlığı, `gorsel-dersler-kodlama-v1`, `#6ee7b7`/`#5ad7e8`; 6 lab kaydı; lisanslar NC/ND'siz | ✅ 5 kontrol |

> Not: İlk doğrulama turunda `verify` içindeki Shannon sınırı testi yanlış formülle (0,828 → −0,82 dB) yazılmıştı; çekirdeğin BPSK-kitap düzenindeki `(2^{2R}−1)/(2R)` tanımına göre düzeltildi (R=1/2→0 dB). BPSK-kısıtlı ≈0,19 dB değeri ayrıca notlarda korunuyor.

## 3. Görsel rötüş turları

İki tam tur yapıldı: (1) bölüm bölüm kontak sayfaları + laboratuvar/UI kareleri; (2) tüm paket yeniden çekilip kapak/UI/lablar ve manifest sonrası kareler tekrar incelendi.

| # | Bulgu (ilk tur) | Düzeltme | Doğrulama (ikinci tur) |
|---|---|---|---|
| 1 | ch00 s1: fotoğraf kartı ile metin kartı üst üste biniyordu | Kart konumları/yükseklikleri yeniden düzenlendi (Shannon + 5G fotoğrafı ayrı sütun) | `_sheet-ch00-04` / yeni `c00s1.png` temiz |
| 2 | ch02: uzun kart metni taşıyor, başlık kırpılıyordu | Metin kısaltıldı, punto/leading ayarlandı, `maxLines` güncellendi | `c02s*.png` temiz |
| 3 | ch03 s3: dikey yerleşim sıkışık; s4 SECDED başlığı hizasız | s3 blokları yeniden konumlandı; s4 başlık hizası düzeltildi; ENIAC fotoğrafı dönem kartına yerleştirildi | `c03s3/s4.png` temiz |
| 4 | ch04 s2: halka/`step` etiketi çakışıyor, `outX` taşıyordu; ch05: kafes değişkeni hoist edilmemiş, `freeDistance` başlığı üstte kalıyordu | s2 halka ölçüleri ve etiket konumu; ch05 `trellis` hoist + başlık hizası | `_sheet-ch05-06.jpg` temiz |
| 5 | ch07: varsayılan SNR 3,5 dB'de yakınsama geç; bir sahne yoğun; ch08 s1'de `aliveSets` eksikliği `Cannot read properties of undefined (reading 'has')` hatası veriyordu | Lab varsayılanı 3,5 dB; `aliveSets` 4. seviye eklendi; ch08 s4/s5 layout sıkıştırıldı | QA ch08–12 konsol hatasız |
| 6 | ch09 s2 giriş hücreleri taşıyor, s4 zincir metni sıkışıktı; ch10 s3 MCS/SNR değerleri ve oran çubuğu ölçeği hatalıydı (16-QAM'e göre `(M−1)/15`) | s2 hücre boyu 32 px; s4 yeniden çizildi; ch10 oran `(M−1)/15` ve bar ölçeği 28 dB'e sabitlendi; metin "yaklaşık on iki desibel" olarak düzeltildi | `_sheet-ch09-10.jpg` temiz |
| 7 | ch11/ch12 ilk sürüm: ch12 s2 bellek hücreleri panel dışına taşıyordu | Hücre sayısı 30'a indirildi; ch11/ch12 kareleri yeniden çekildi | `_sheet-ch11-12.jpg` temiz |
| 8 | RS lab: 17 hata modunda `am is not defined` (pageerror) nedeniyle okuma donuyordu | `rs.js` draw içinde `am` → `acc` | `verify` 17-hata + smoke RS 17/32 kontrolleri |
| 9 | Bazı lab düzenleri (BER okuma paneli, LDPC varsayılan SNR, Polar bilgi satırı, Conv `surv[k]`) taşıyor/boş kalıyordu | Sırasıyla layout, varsayılan SNR 3,5, `ro-cap` metni, `surv[k]` düzeltmesi | `lab-*.png` + smoke 6× etkileşim |
| 10 | Sözlük araması Türkçe karaktersiz sorguyu ("hatali") bulamıyordu; bölüm filtresi `ch.id` sayı olduğundan çalışıyordu ama arama yalnız `toLocaleLowerCase` idi | `foldSearch` (ı→i, ş→s, ğ→g, ü→u, ö→o, ç→c, â/î/û) eklendi; bölüm filtresi sayısal parse edildi | smoke: "shannon", "hatali", B04 filtresi, boş durum |
| 11 | Zaman tüneli başlığı hâlâ "1837 → 2026 · TELEKOMÜNİKASYONUN KISA TARİHİ" idi | "1948 → 2026 · HATA DÜZELTEN KODLARIN KISA TARİHİ" yapıldı | smoke `tlLead` kontrolü |
| 12 | Ön yükleme listesinde indirilemeyen `antenna.webp` vardı (404); tarihçe/URL eşleşmeleri karışıktı | `HISTORY_IMAGES` gerçek 14 slug'a göre güncellendi, `antenna` çıkarıldı; ch03 `eniac.webp`'e geçti | `qa:shots` konsol hatası yok; `verify` fotoğraf yolları |
| 13 | Lab döngüleri `draw((now - t0)/1000)` ile ilk karede negatif `t` alabiliyordu; Polar'da `fr` undefined → `reading 'u'` hatası ve animasyonun durması (aralıklı) | 6 lab + kapak: `Math.max(0, (now - t0)/1000)` | Smoke iki ardışık koşu: 152/152, sıfır pageerror |
| 14 | Kapak/UI kareleri manifest öncesi tahmini süre (~48 dk) gösteriyordu | Manifest sonrası `--all --ui --labs` yeniden çekildi; kapak `hub/cover.webp` 1200×675 (52,0 KB) olarak yenilendi | Kapakta 43:26 / "≈ 43 dk" tutarlı |

### Cihaz rötüşü (Playwright, smoke §11)

| Cihaz | Kontrol | Sonuç |
|---|---|---|
| Mobil dikey 390×844 | Sinema `scrollWidth ≤ innerWidth+1`; altyazı `stage-frame` altında, ekran içinde; Bölümler çekmecesi ekrana sığar; Ansiklopedi sığar; Sözlük listesi yatay taşmaz; Hamming labı + tuvali ekrana sığar | ✅ (5 kontrol) |
| Tablet dikey 768×1024 | Aynı 5 kontrol | ✅ (5 kontrol) |

Altyazılar her iki cihazda da videonun üstüne binmeden alt bantta konumlanır; `#captions .w` kelime sayısı > 5.

## 4. Kontrol edilen ekran görüntüleri

Repo içinde kalanlar (`.gitignore` istisnaları): `docs/qa/cover.png`, `docs/qa/ui-cinema.png`, `docs/qa/lab-hamming.png`, `docs/qa/lab-ber.png`, `docs/qa/lab-conv.png`, `docs/qa/lab-rs.png`, `docs/qa/lab-ldpc.png`, `docs/qa/lab-polar.png`. Ayrıntılı kontak sayfaları (`docs/qa/_sheet-*.jpg`, `cXXsY.png`, `ui-*.png`) çalışma alanında mevcut olup git dışıdır.

İkinci turda incelenen kareler: `cover.png`; `ui-cinema`, `ui-sidebar`, `ui-ency-deep/quiz/glossary/timeline/compare`; 6 lab; `c00s1–c12s4` (56 sahne) kontak sayfaları (`_sheet-ch00-04`, `_sheet-ch05-06`, `_sheet-ch07-08`, `_sheet-ch08`, `_sheet-ch09-10`, `_sheet-ch11-12`, `_sheet-ui`, `_sheet-labs`).

## 5. Cihaz ve işlev kontrol listesi

- [x] Kapak → "Yolculuğu Başlat" → Bölüm 00 Sahne 1, otomatik oynatma
- [x] Oynat/duraklat düğmesi + Boşluk; odaklı düğmede Space düğmeyi etkinleştirir
- [x] Sonraki/önceki düğmeler, Shift+→/←, N, →/← (±5 sn), zaman çizelgesi tıklaması
- [x] Hız döngüsü (düğme, S), CC (düğme, C), ses (M); karaoke kelime vurgusu (%35 → %75 ilerleme)
- [x] B/D/L kısayolları; Escape ile kapanış; labda Escape
- [x] Derinleşme KaTeX, quiz 2/2 + localStorage, sözlük arama/katlama/B04 filtresi, tarihçe 15 durak + 11 gerçek img yüklemesi, karşılaştırma tablosu 7 satır
- [x] 13 bölüm kartı; karta tıklayınca bölüm açılır
- [x] 6 lab: açılış, canvas, kontroller, etkileşim, kapanış, "İlgili bölümü aç" (Polar → Bölüm 08)
- [x] Bölüm sonu kartı → "Sonraki Bölüm"; final kartı "YOLCULUK TAMAMLANDI" → "Kapağa Dön"
- [x] Yenileme sonrası "Kaldığınız yerden devam et" → aynı bölüm/sahne/zaman
- [x] Sıfır konsol/pageerror; fotoğraf lisansları yalnız PD/CC BY/CC BY-SA

## 6. Bilinen sınırlamalar

1. **Fotoğraf sayısı 14:** hedef 15'ti; 15. aday `Satellite_antenna.JPG` Wikimedia'nın 429/bağlantı kopması nedeniyle indirilemedi (4 deneme). İhtiyaç `tower5g.webp` ile karşılandı; standart minimumu ≥14 sağlanıyor.
2. **Portre yokluğu:** Hamming, Reed, Solomon, Berrou ve Arıkan için PD/CC lisanslı güvenilir portre bulunamadı; bu duraklarda dönem fotoğrafı (ENIAC) veya özgün teknik illüstrasyon kullanıldı. `KAYNAKCA.md`'de açıkça belgelendi.
3. **Ses manifesti kelime token'ları:** faster-whisper bazı bileşik kelimeleri böler (ör. "Takımyıldız" → "Takım yıldız"). Altyazı motoru orijinal metni fuzzy eşleme + interpolasyonla kullandığı için ekranda doğru yazım görünür; hizalama kapsamı düşük sahnelerde vurgu zamanlaması yaklaşıktır.
4. **Tarayıcı otomatik oynatma:** Testlerde `--autoplay-policy=no-user-gesture-required` kullanılır; gerçek tarayıcıda ilk tıklama (Başlat) zaten kullanıcı hareketi olduğundan ses çalar.
