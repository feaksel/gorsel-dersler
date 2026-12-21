# Üretim Planı — Sıfırdan Kodlamaya: Hamming'den LDPC'ye

## 1. Künye

| Alan | Değer |
|---|---|
| Klasör / id | `courses/kodlama` |
| Sıra | 14 |
| İz | `haberlesme` |
| Başlık | Sıfırdan Kodlamaya — Hamming'den LDPC'ye |
| Kategori | Kanal Kodlama |
| Kimlik | `binary` ikonu · vurgu `#6ee7b7` (mint) · ikincil `#5ad7e8` (cyan) · gradyan `#b3f5da → #3ecf96` · rozet `SESLİ SUNUM` |
| Depolama anahtarı | `gorsel-dersler-kodlama-v1` |
| Kapsam | 13 bölüm · 56 sahne · 6 laboratuvar · 26 quiz · 157 sözlük terimi · 15 duraklı tarihçe · 14 gerçek fotoğraf · 13 bölüm KaTeX derinleşme notu (≈92 bin karakter) |
| Ses | `yazgi-tts-1` (`male-01`), Türkçe nöral anlatım, kelime bazlı altyazı (`public/audio/manifest.json`) |
| Hedef süre | 40–55 dk (metin tahmini ≈ 45 dk; hedef 44–47 dk) |

## 2. Hedef kitle ve öğrenme çıktıları

**Hedef kitle:** Mühendislik öğrencileri, haberleşme/elektronik/bilgisayar alanında çalışan geliştiriciler ve gürültülü kanalda güvenilir veri iletiminin matematiğini "sıfırdan" kurmak isteyen meraklılar. Ön koşul: temel olasılık ve ikili (XOR/AND) aritmetik aşinalığı; ileri matematik önkoşul değildir, her kavram örnekle ve etkileşimli labla verilir.

Ders sonunda öğrenci:
1. Entropi, karşılıklı bilgi, kanal kapasitesi ve Shannon sınırı arasındaki ilişkiyi kurar; kod oranı ve kod kazancını hesaplar.
2. Doğrusal blok kodlarda üretici/parite matrisi, sendrom, minimum mesafe ve Hamming sınırını kullanır; Hamming(7,4)/(8,4) SECDED kodlarını çözer.
3. GF(2⁸) aritmetiğini, Reed–Solomon kodlamayı ve Berlekamp–Massey / Chien / Forney çözümünü; silinme onarımını açıklar.
4. Evrişimli kodları, kafes (trellis) yapısını, serbest mesafeyi ve Viterbi çözümünü (sert/yumuşak karar) uygular.
5. Turbo kodlarda paralel birleştirme, serpiştirici, BCJR ve dışsal (extrinsic) bilgi döngüsünü; LDPC'de Tanner çizgesi, inanç yayılımı, min-sum ve derece dağılımını açıklar.
6. Polar kodlarda kanal kutuplaşması, Arıkan dönüşümü, SC/SCL ve CRC yardımlı listeyi; 5G NR'de LDPC (veri) / Polar (kontrol) kullanımını ayırt eder.
7. HARQ (Chase/IR), oran uydurma, serpiştirme, BICM/LLR ve MCS zincirini; BER eğrisi okumayı (şelale, taban, birleşim sınırı, Monte Carlo güveni) ve donanım kodlayıcılarını (LFSR, paralel ACS, QC-LDPC) açıklar.

## 3. Bölüm haritası

| # | Bölüm | Sahne | Lab | Ana odak |
|---|---|--:|---|---|
| 00 | Neden Kodluyoruz? | 3 | — | Hata, artıklık, kod oranı/kazancı, uygulama haritası |
| 01 | Bilgi, Entropi ve Kapasite | 4 | BER & AWGN Kanalı | Entropi, karşılıklı bilgi, kapasite, Shannon sınırı |
| 02 | Doğrusal Blok Kodlar | 5 | Hamming Kodlayıcı | GF(2), G/H matrisi, sendrom, d_min, sınırlar |
| 03 | Hamming ve Sendrom Çözme | 4 | Hamming Kodlayıcı | Hamming(7,4), sendrom tablosu, SECDED |
| 04 | Galois Cisimleri ve Reed–Solomon | 5 | Reed–Solomon & GF(2⁸) | GF(256), RS kodlama, BM/Chien/Forney, CD/DVD/QR |
| 05 | Evrişimli Kodlar ve Viterbi | 5 | Evrişimli Kod & Viterbi | K, üreticiler, kafes, Viterbi, d_free, sert/yumuşak |
| 06 | Turbo Kodlar | 4 | — | Paralel birleştirme, QPP, BCJR, extrinsic, EXIT |
| 07 | LDPC Kodları | 5 | LDPC İnanç Yayılımı | Tanner çizgesi, BP, min-sum, düzensiz kodlar, 5G/DVB-S2 |
| 08 | Polar Kodlar | 5 | Polar Kod & SC/SCL | Kutuplaşma, G_N, SC/SCL, CA-SCL, Arıkan, 5G NR |
| 09 | HARQ, Interleaving ve Rate Matching | 4 | — | ARQ/HARQ, Chase/IR, RV, dairesel tampon, CBG |
| 10 | Modülasyon ve Kodlama Birlikte | 4 | QPSK/QAM Takımyıldızı (BER labı) | BICM, LLR, Gray eşleme, 16–256-QAM, MCS |
| 11 | Kod Kazancı ve BER Analizi | 4 | BER & AWGN Kanalı | Şelale/taban, Q fonksiyonu, birleşim sınırı, Monte Carlo |
| 12 | Donanımda Kodlayıcılar | 4 | — | LFSR/CRC, Gold dizisi, paralel ACS, QC-LDPC, ASIC/FPGA |

**Fotoğraf kullanılan bölümler (7):** 00 (Shannon, 5G antenleri), 03 (ENIAC — dönem atmosferi), 04 (CD, Voyager), 05 (Voyager), 07 (Gallager, uydu çanakları), 08 (5G antenleri + Arıkan özgün illüstrasyonu), 12 (Goldstone, optik fiber). Ayrıntı: `docs/KAYNAKCA.md`.

## 4. Laboratuvarlar (6)

| # | Lab | Bölüm | Gerçek hesap | Etkileşimler |
|---|---|---|---|---|
| 01 | Hamming Kodlayıcı & Sendrom Düzeltici | 03 | `cores/hamming.js`: (7,4) ve (8,4) SECDED kodlama, sendrom, tek/çift hata | 4 veri biti, hata konumları, mod seçimi, sıfırla |
| 02 | BER & AWGN Kanalı | 01 | `cores/ber.js` + `cores/conv.js`: gerçek AWGN bit benzetimi (uncoded, Hamming, Viterbi sert/yumuşak), teorik eğriler, Shannon sınırı | E_max, bit bütçesi, oran R |
| 03 | Evrişimli Kod & Viterbi Çözücü | 05 | `cores/conv.js`: K=3/4/5, d_free (Dijkstra), kafes, sert/yumuşak Viterbi | K, mesaj, SNR, karar türü |
| 04 | Reed–Solomon & GF(2⁸) | 04 | `cores/gf256.js` + `cores/rs.js`: GF(256) hesap, RS(255,223) hata (≤16) ve silinme (≤32) onarımı | mod, mesaj, baytlar, hata sayısı |
| 05 | LDPC İnanç Yayılımı | 07 | `cores/ldpc.js`: (20,8) düzenli (3,5) girth-6 kod, sum-product / min-sum, Tanner animasyonu | mesaj, SNR, mod, yineleme |
| 06 | Polar Kod & SC/SCL | 08 | `cores/polar.js`: BEC/BSC kutuplaşması, SC, SCL, CA-SCL (CRC) | N, kanal, p, liste L, CRC |

Her labın çekirdeği saf JS modülleridir ve `scripts/verify-numbers.mjs` ile bağımsız olarak doğrulanır; lab arayüzleri "İlgili bölümü aç" düğmesiyle bağlı bölüme döner (sırasıyla 03, 01, 05, 04, 07, 08).

## 5. Ansiklopedi

- **Derinleşme:** 13 bölüm, KaTeX formüllü HTML; her bölümde ≥ 3 çözümlü örnek, "Sık yapılan hata" ve "Sahadan not" kutuları; toplam ≈ 92 000 karakter (hedef ≥ 62 000).
- **Mini test:** 26 soru (bölüm başına 2), 4 seçenek, anında değerlendirme, açıklamalı çözüm, skor + `localStorage` kaydı.
- **Sözlük:** 157 terim (Türkçe + İngilizce karşılık + tanım + bölüm), Türkçe karaktersiz aramaya duyarlı katlama, bölüm filtresi.
- **Tarihçe:** 1948 → 2020'ler, 15 durak; 11 durakta Wikimedia Commons fotoğrafı, Arıkan/Polar durağında özgün illüstrasyon.
- **Kod Karşılaştırma Tablosu** (ek sekme): 7 kod ailesi için oran, mesafe/yapı, kazanç/eşik, kullanım.

## 6. Riskler ve önlemler

| Risk | Önlem |
|---|---|
| Sayısal/standart hatası (5G parametreleri, d_free, d_min, polinomlar) | Tüm sabitler standart metinlerinden alındı; `verify-numbers.mjs` (86 kontrol) gerçek hesaplarla doğrular; derin notlarda kaynak/künye verilir |
| Yanlış kişi portresi / lisanssız fotoğraf | Commons dosya sayfaları lisanslarıyla doğrulandı; NC/ND kullanılmadı; Arıkan, Berrou, Hamming, Reed, Solomon için portre yerine dönem fotoğrafı/özgün illüstrasyon |
| Wikimedia 429 / ağ kesintileri | İndirme betiği yeniden dener; 14 fotoğraf tamamlandı, anten adayı 429 nedeniyle elendi (ihtiyaç mevcut `tower5g.webp` ile karşılandı) |
| TTS global kilit gecikmesi | `tts-lock.mjs` ile kuyrukta beklendi; kilit alınınca `generate_audio.py --force` koştu; metin değişikliği olan sahne (`ch10-s3`) sonradan `--only` ile yenilenecek |
| Görsel taşma / okunmayan mono etiket | %62 kareleri + kontak sayfaları gözle incelendi; bulgular → düzeltmeler `QA-RAPORU.md`'de tabloda |
| Sabit port çakışması (çoklu thread) | `qa-screenshots.mjs` ve `tests/smoke.mjs` boş port bulur, preview sürecini bitişte öldürür |
| Mobil/tablet taşma | 390×844 ve 768×1024 için smoke içinde taşma + altyazı çakışması kontrolleri |

## 7. Kalite kapıları

- [x] `npm run verify` ≥ 40 kontrol (gerçekleşen: 86)
- [x] `npm test` ≥ 50 Playwright kontrolü (gerçekleşen: ~150), sıfır konsol hatası, mobil/tablet taşma yok
- [x] `npm run build` temiz
- [x] Görsel rötüş: `npm run qa:shots -- --all --ui --labs` + kontak sayfası incelemesi (2 tur)
- [x] 14 gerçek fotoğraf + lisans tablosu; 7 bölümde sahne içi fotoğraf
- [x] KaTeX derinleşme ≥ 62 000 karakter (≈ 92 000)
- [x] 13 bölüm · 56 sahne · 6 lab · 26 quiz · 157 sözlük · 15 tarihçe durağı
- [x] `public/audio/manifest.json` 56 sahne; ses süresi 40–55 dk
- [x] `course.json` + `hub/cover.webp` (1200×675, ≤ 120 KB)
- [x] `node ../../scripts/build-site.mjs --only=kodlama --skip-install` (worktree kökünde)
- [ ] Commit + push + PR + yeşil CI + squash-merge (teslim adımı)

## 8. Durum

- **İçerik:** 13 bölüm verisi, 56 sahne, 26 quiz, 157 sözlük terimi, 15 tarihçe durağı, 13 derinleşme notu (≈ 92 bin karakter) tamamlandı.
- **Sahneler:** 13 bölüm canvas renderer'ı (ch00–ch12) yazıldı; tümü %62 kareleriyle görsel incelemeden geçti.
- **Lablar:** 6 lab çekirdeği + arayüzü tamamlandı; `verify` ve Playwright etkileşim testleri yeşil.
- **Görseller:** 14 Wikimedia fotoğrafı indirildi, `_downloads.json` ve `KAYNAKCA.md` güncel; 6 lab ekran görüntüsü repoda saklanır.
- **Ses:** `yazgi-tts-1` ile üretim tamamlandığında `manifest.json` 56 sahneyi kapsayacak; `ch10-s3` metni güncel sürümle yenilenecek.
- **Teslim:** `course.json`, `hub/cover.webp`, README, QA raporu ve araştırma notları tamamlanınca commit/PR akışı çalıştırılacak.
