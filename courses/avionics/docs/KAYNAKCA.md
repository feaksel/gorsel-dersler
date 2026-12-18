# KAYNAKÇA — Telden Göreve

Bu proje, aviyonik / savunma / uzay kablajı üzerine **kamuya açık standart özetleri, üretici ve kurum dokümantasyonu ile mühendislik pratiğine** dayanan Türkçe bir eğitim derlemesidir. Aşağıdaki standartların tam metinleri ilgili kuruluşlara aittir; çoğu ücretli veya dağıtımı kontrollüdür. Sitede tam metin değil, kavramlar, kabul kriteri mantığı ve mühendislik değerleri aktarılır. Metinlerdeki tüm sayısal örnekler `scripts/verify-numbers.mjs` ile denetlenir.

> **Kapsam sınırı:** Operasyonel silah sistemleri, piroteknik cihaz tasarımı/ateşleme devreleri, hedef istihbaratı veya ihracat kontrollü teknik veri kullanılmamıştır. Bölüm 10 yalnızca farkındalık düzeyindedir.

---

## 1. Standartlar

| Standart / Revizyon | Kapsam | Bu projede nerede kullanıldı? |
|---------------------|--------|------------------------------|
| **IPC/WHMA-A-620F (Ekim 2025)** | Kablo ve harness montajı için kabul kriterleri (Sınıf 1–3) | Bölüm 04, 06, 11; krimp kusurları, çentik/yalıtım boşluğu, harness montaj kabul mantığı; Saha Rehberi |
| **NASA-STD-8739.4A (Chg 4)** | Krimp, lehimli bağlantılar, kablaj işçiliği (uzay/havacılık) | Bölüm 04 kusur kriterleri; **Tablo 12-1** çekme kuvvetleri (22 AWG 57 N → 12 AWG 459 N); **Tablo 7-1** bükülme yarıçapları (3×/6×/10×/15× OD); Krimp ve Demet labları |
| **ECSS-Q-ST-70-26C Rev.1** | Yüksek güvenilirlikli elektriksel bağlantıların krimpi (Avrupa uzay) | Bölüm 04, 10; krimp süreç kontrolü ve dört-oluklu aletler |
| **ECSS-Q-ST-70-02C** | Uzay malzemelerinde vakum outgassing seçim testi (TML/CVCM sınırları) | Bölüm 02, 10; ASTM E595 ile birlikte |
| **SAE AS50881H (2023)** | Hava aracı kablajı — tasarım, yönlendirme, koruma, kurulum | Bölüm 01, 02, 05, 06, 07, 11; demet/kenetleme/ayırma, ortam, kablo seçimi |
| **SAE AIR6808A (2023)** | Kablaj “Lessons Learned” rehberliği | Bölüm 09, 12; sahadan dersler, tasarım gözden geçirme |
| **SAE AS22759D (2018)** | Floropolimer yalıtımlı hava aracı kabloları | Bölüm 02; ETFE/PTFE aileleri, iletken sınıfları, florür outgassing, işaretleme |
| **SAE AS85049** | Konnektör aksesuarları (arka kapak, zorlanma giderme, ekran) | Bölüm 03, 05; 360° ekran sonlandırma, strain relief |
| **SAE AS9102C** | Havacılık ilk makale muayenesi (FAI) | Bölüm 11; Saha Rehberi uçuşa hazırlık kapısı |
| **RTCA DO-160G (2010)** | Havacılık ekipmanı çevresel koşullar ve test prosedürleri | Bölüm 07; sıcaklık/yükseklik/titreşim/nem/tuz/akışkan/EMC/yıldırım bölümleri (ör. Bölüm 8 titreşim) |
| **14 CFR 25.1701 vd. (FAA EWIS kuralı, 2007)** | EWIS tanımı ve hava elverişliliği gereksinimleri (ABD) | Bölüm 09; EWIS kapsamı, ayırma, muayene, onarım, konfigürasyon |
| **FAA AC 25.1701-1** | EWIS sertifikasyonu için rehber danışma sirküleri | Bölüm 09 (kavramsal çerçeve) |
| **MIL-STD-461G** | Ekipman EMC emisyon/duyarlılık testleri | Bölüm 07; HIRF/EMC bağlamı |
| **MIL-STD-464C** | Sistem seviyesi elektromanyetik çevresel etkiler (E3) | Bölüm 07; yıldırım, HIRF, EMP, topraklama/bond hedefleri (faying yüzey, ekran bond) |
| **MIL-DTL-38999 (Seri I–IV)** | Yüksek güvenilirlikli dairesel konnektörler | Bölüm 03; L (süngü), M (kendinden kilitli), N (360° kendinden kilitli), IV (kırılma kilitli); M22520 krimp aletleri |
| **MIL-DTL-26482** | Çevresel sızdırmaz, hızlı eşleşen dairesel konnektörler | Bölüm 03; seçim karşılaştırmaları |
| **MIL-DTL-5015** | Ağır hizmet dairesel konnektörler | Bölüm 03; güç uygulamaları, Cannon plug mirası |
| **MIL-DTL-24308** | D-sub minyatür dikdörtgen konnektörler | Bölüm 03; iç mekân/rack arayüzleri |
| **MIL-DTL-83513** | Micro-D dikdörtgen konnektörler | Bölüm 03; hafif, yüksek yoğunluk |
| **MIL-STD-1553B** | Çoklu veri yolu arayüz standardı | Bölüm 08; 1 Mbps Manchester II, çift yedekli veri yolu, 78 Ω sonlandırma, ~20 ft stub, transformatör kuplaj |
| **ARINC 429** | Mark 33 DITS | Bölüm 08; tek yönlü yayın, 12,5/100 kbps, 32 bit kelime, bipolar RZ, 78 Ω ekranlı bükümlü çift |
| **ARINC 664 Part 7** | AFDX — belirlenimci tam çift yönlü anahtarlamalı Ethernet | Bölüm 08; 100 Mbps, sanal bağlantılar (VL), 100 Ω CAT5e sınıfı kablolama |
| **ARINC 801** | Fiber optik termini ve konnektör standardı | Bölüm 03, 08; 1,25 mm seramik ferrule, #16 cinsiyetsiz termini, 38999 gövde uyumu |
| **MIL-STD-1760** | Uçak/yük elektriksel ve fiber optik ara bağlantı | Bölüm 10; E ve F sınıfı konnektörler, 25-20 yük konnektörü, ayrılma kuvveti |
| **MIL-STD-704** | Hava aracı elektrik güç karakteristikleri (115 V AC 400 Hz, 28 V DC) | Bölüm 08; güç hatları bağlamı |
| **ASTM E595** | Vakum ortamında outgassing testi | Bölüm 02, 10; TML ≤ %1,0 ve CVCM ≤ %0,10 toplayıcı sınırları |
| **NASA-STD-6016C** | Uzay aracı malzeme ve süreç gereksinimleri | Bölüm 10; malzeme seçimi ve outgassing çerçevesi |
| **NASA-STD-8739.4A** | (yukarıda) | — |

Dış bağlantılar **Saha Rehberi → Standartlar ve kaynak haritası** tablosunda 18 satır hâlinde canlıdır (`src/data/fieldguide.js`). Bağlantılar yayıncı/katalog sayfalarına gider; bazı yayıncı sayfaları üyelik veya otomatik erişim engeli isteyebilir.

---

## 2. Kaza Raporları ve Resmî Soruşturmalar

| Olay | Kaynak / özet | Kullanıldığı yer |
|------|---------------|------------------|
| **Apollo 1 yangını (27 Ocak 1967)** | NASA mühendislik ve soruşturma raporları; saf oksijen ortamı, elektriksel ark/kıvılcım riski, yanıcı malzeme ve kablaj seçiminin insan güvenliğiyle bağı | Bölüm 10, 12; tarihçe 1967; malzeme ve konnektör seçimi dersleri |
| **TWA Flight 800 (17 Temmuz 1996)** | NTSB hava aracı kaza raporu (AAR-00/03 ve ekleri): merkez kanat yakıt tankındaki buhar ateşlemesi; kablaj arkı olası ateşleme kaynağı olarak değerlendirildi; yakıt tankı kablajı, ayrılma ve muayene iyileştirmeleri | Bölüm 09, 12; tarihçe 1996; EWIS yaklaşımının gerekçesi |
| **Swissair Flight 111 (2 Eylül 1998)** | TSB Kanada hava aracı kaza raporu (A98H0003): MD-11 eğlence sistemi kablosunda ark izi; yanıcı yalıtım (MPET), onaysız değişiklikler, güzergâh ve sertifikasyon dersleri | Bölüm 09, 12; tarihçe 1998; malzeme yanıcılığı, değişiklik yönetimi |
| **EWIS düzenlemesi (2007)** | FAA 14 CFR 25.1701 ve devamı maddeler; TWA 800 ve Swissair 111 sonrası kablajın ayrı bir hava elverişliliği konusu olarak ele alınması | Bölüm 09, 12; tarihçe 2007 |

Kaza özetleri kamuya açık resmî raporlara ve özetlere dayanır; Türkçe ifadeler ders çıkarma amacıyla sadeleştirilmiştir.

---

## 3. Sayısal Sabitler ve Doğrulama

`scripts/verify-numbers.mjs` (62 kontrol) aşağıdaki değerleri her çalıştırmada denetler:

- **İletken direnci:** 22 AWG 0,05296 Ω/m; 20 AWG 0,03331; 18 AWG 0,02095; 16 AWG 0,01317; 14 AWG 0,008284; 12 AWG 0,005211; 10 AWG 0,003277; 8 AWG 0,002061 Ω/m (20 °C, bakır). Sıcaklık katsayısı 0,00393 /°C.
- **AWG geometrisi:** d(mm) = 0,127 × 92^((36−n)/39); 3 adım ≈ kesit ×2; 10 adım ≈ kesit ×10,164.
- **Gerilim düşümü örnekleri:** 22 AWG 2 A 40 m döngü 4,237 V; 16 AWG 2 A 1,054 V; 12 AWG 2 A 0,417 V; 28 V’ta %2 sınırı 0,56 V.
- **Yansıma:** Γ=(250−78)/(150+78)=0,3158 (VSWR 1,923); 100 Ω yükte 78 Ω hat için Γ=0,1236 (VSWR 1,282); pigtail 25 nH @100 MHz |Z|≈15,7 Ω.
- **NASA-STD-8739.4A Tablo 12-1 çekme:** 28 AWG 22 N, 26/24 AWG 36 N, 22 AWG 57 N, 20 AWG 92 N, 18 AWG 142 N, 16 AWG 183 N, 14 AWG 290 N, 12 AWG 459 N, 10 AWG 707 N, 8 AWG 1281 N.
- **NASA-STD-8739.4A Tablo 7-1 bükülme:** 10 AWG ve ince koaksiyelsiz 3×OD (min) / 10×OD (opt); koaksiyel veya 8 AWG+ 6× / 10×; poliimid (Kapton) 10× / 15×.
- **Ortam:** 50.000 ft ≈ 11,6 kPa; 60.000 ft ≈ 7,2 kPa; ASTM E595 TML ≤ %1,0, CVCM ≤ %0,10; MIL-STD-464 hedef bond değerleri (faying yüzey 2,5 mΩ; ekran–gövde 15 mΩ); HERO RF marjı 16,5 dB (yaygın eğitim değeri).
- **Veri yolları:** 1553 1 Mbps; ARINC 429 12,5/100 kbps; AFDX 100 Mbps; 1553/429 sonlandırma 78 Ω, AFDX 100 Ω.

---

## 4. İçerik Bütünlüğü

- **13 bölüm, 51 sahne, 26 quiz sorusu, 150 sözlük terimi, 16 tarihçe durağı, 5 kontrol listesi (40 madde), 18 standart satırı, 6 laboratuvar.**
- Ses manifesti 51 sahnenin tamamı için süre + kelime zamanlaması içerir (toplam 2600,1 sn).
- Metin korumaları: eski proje kalıntısı (`Sıfırdan Gigabit` vb.) ve bilinen yazım hataları veride bulunmaz; IPC/WHMA-A-620, NASA-STD-8739.4, MIL-DTL-38999, MIL-STD-1553, ARINC 429, EWIS, MIL-STD-1760, ASTM E595 başlıkları derinleşmede geçer; piroteknik güvenlik uyarıları mevcuttur.

---

## 5. Telif ve Atıf Notu

Standart adları ve numaraları ilgili kuruluşların tescilli işaretleridir. Bu site kâr amacı gütmeyen bir eğitim derlemesidir; standart metinlerinin kopyası değildir. Şüpheli veya güncel olmayan bir değer fark ederseniz depoda konu açabilirsiniz: [github.com/feaksel/aviyonik-kablaj/issues](https://github.com/feaksel/aviyonik-kablaj/issues).
