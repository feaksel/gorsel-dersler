// "Kod Karşılaştırma Tablosu" — ansiklopedi ek sekmesi
export const compareRows = [
  {
    name: 'Hamming(7,4)', type: 'Doğrusal blok · kusursuz', rate: '4/7 ≈ 0,571', dist: 'd_min = 3 · t = 1',
    gain: 'Mütevazı (~1 dB mertebesi, sert karar); oran düşük', use: 'ECC bellek (genişletilmiş 8,4 SECDED), eğitim, küçük denetim alanları',
  },
  {
    name: 'Hamming(8,4) SECDED', type: 'Genişletilmiş doğrusal blok', rate: '1/2', dist: 'd_min = 4 · tek düzelt, çift sez',
    gain: 'Hamming(7,4) + çift hata sezme', use: 'Sunucu ECC DIMM bellekleri, yüksek güvenilirlikli kayıt yolları',
  },
  {
    name: 'Reed-Solomon RS(255,223)', type: 'MDS blok · GF(256)', rate: '223/255 ≈ 0,875', dist: 'd_min = 33 · t = 16 sembol / 32 silinme',
    gain: 'Patlama hatalarına karşı cebirsel kalkan; sembol hatası başına 2 denetim baytı', use: 'Voyager dış kodu, CCSDS telemetri, DVB-S, CD/DVD türevleri (CIRC, RS-PC)',
  },
  {
    name: 'Evrişimli (171,133)₈, K=7', type: 'Hafızalı (kafes) · R=1/2', rate: '1/2', dist: 'd_free = 10 · 64 durum',
    gain: 'Yumuşak Viterbi ile ~4–5 dB (R=1/2, 10⁻⁵ civarı); sert karar ~2 dB daha kötü', use: 'Voyager iç kodu, CCSDS/NASA, uydu modemleri; LTE’de TBCC küçük kontrol blokları',
  },
  {
    name: 'Turbo (3GPP LTE)', type: 'Paralel birleştirilmiş RSC (PCCC)', rate: '1/3 doğal · delmeyle 1/2, 2/3, 3/4…', dist: '8 durumlu RSC · QPP serpiştirici',
    gain: '10⁻⁵’te ≈0,7 dB (K=5, 65536 bit); ikili modülasyon sınırına ~0,5 dB', use: 'UMTS/HSPA, LTE veri kanalları, DVB-RCS, CCSDS Turbo; 5G NR’de kullanılmaz',
  },
  {
    name: 'LDPC', type: 'Seyrek çizge · yinelemeli BP', rate: 'Tasarımca 1 − dv/dc; 5G NR BG1/BG2 esnek', dist: 'Girth 6+ · düzensiz tasarımla Şelale eşiği',
    gain: 'Uzun blokta ≈1 dB civarı (10⁻⁶); Shannon sınırına ~1 dB', use: 'DVB-S2 (64800/16200), Wi-Fi 6/7 (648/1296/1944), 5G NR veri (BG1 46×68, BG2 42×52, Z≤384), 10GBASE-T, SSD',
  },
  {
    name: 'Polar (Arıkan 2009)', type: 'Kutuplaşma · açık yapıda kapasiteye ulaşan', rate: 'N=2ⁿ; dondurulmuş küme ile istenen K', dist: 'Bhattacharyya/Z ile güvenilirlik sıralaması',
    gain: 'Kısa bloklarda CA-SCL (L=8) ile SC’nin belirgin üzerinde; 5G kontrol kanallarının standardı', use: '5G NR kontrol: PBCH (N=512, E=864), PDCCH, UCI ≥12 bit (CRC6/11); küçük UCI ≤11 Reed-Muller/simpleks',
  },
];

export const compareNotes = [
  'Karşılaştırma adil olmalı: aynı bilgi hızı, aynı Eb/N₀ tanımı ve aynı BER/FER noktası. Oranlar farklıysa yatay mesafeler doğrudan kıyaslanamaz.',
  '10⁻⁵ BER yüzdeleri literatürdeki tipik değerlerdir; blok uzunluğu, yineleme sayısı, delme ve sert/yumuşak karar seçimi sonucu belirgin biçimde değiştirir.',
  '5G NR iş bölümü (3GPP TS 38.212): veri kanalları PDSCH/PUSCH → LDPC; kontrol kanalları PBCH/PDCCH/PUCCH/PUSCH-UCI → Polar; küçük UCI (≤11 bit) → küçük blok kodları.',
  'Kod seçimi yalnızca sınır mesafesiyle değil; gecikme, paralellik, bellek, karmaşıklık, esneklik ve hata tabanıyla birlikte yapılır.',
];
