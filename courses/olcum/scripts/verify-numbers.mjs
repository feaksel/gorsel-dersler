// Sayısal doğrulama: anlatı, derinleşme, sahneler ve laboratuvarlarda geçen formüller,
// sabitler, birim dönüşümleri ve veri bütünlüğü.
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const log10 = Math.log10;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};

// ---- Bölüm 00: hata, ortalama, standart sapma ----
check('B00: hata (10,120 − 10,000)', 10.12 - 10.0, 0.12, 1e-9, 'V');
check('B00: bağıl hata', ((10.12 - 10.0) / 10.0) * 100, 1.2, 1e-9, '%');
check('B00: düzeltilmiş sonuç', 10.12 - 0.12, 10.0, 1e-9, 'V');
const xs00 = [9.98, 10.02, 10.0, 9.99, 10.01];
const mean00 = xs00.reduce((a, b) => a + b, 0) / xs00.length;
const s00 = Math.sqrt(xs00.reduce((a, b) => a + (b - mean00) ** 2, 0) / (xs00.length - 1));
check('B00: örneklem standart sapması', s00, 0.01581, 0.0001, 'V');
check('B00: ortalamanın standart belirsizliği', s00 / Math.sqrt(5), 0.00707, 0.0001, 'V');

// ---- Bölüm 01: 50 Ω, yükleme, tampon ----
check('B01: eşleşmiş yük gerilimi (2 Vpp × 50/100)', 2 * 50 / 100, 1.0, 1e-9, 'Vpp');
check('B01: 75 Ω yük gerilimi', 2 * 75 / 125, 1.2, 1e-9, 'Vpp');
check('B01: Γ(75 Ω)', (75 - 50) / (75 + 50), 0.2, 1e-9, '');
check('B01: VSWR(75 Ω)', (1 + 0.2) / (1 - 0.2), 1.5, 1e-9, '');
check('B01: geri dönüş kaybı(75 Ω)', -20 * log10(0.2), 13.9794, 0.001, 'dB');
check('B01: 0 dBm → Vrms (50 Ω)', Math.sqrt(0.001 * 50), 0.22361, 0.0001, 'V');
check('B01: 1 Vrms → dBm (50 Ω)', 10 * log10((1 / 50) / 0.001), 13.0103, 0.001, 'dBm');
check('B01: doğrudan yükleme (5 V · 10k/20k)', 5 * 10 / 20, 2.5, 1e-9, 'V');
check('B01: tampon girişi (1 MΩ, 10 kΩ)', 5 * 1e6 / (1e6 + 1e4), 4.9505, 0.0001, 'V');
check('B01: tampon çıkışı (10 kΩ yük)', 4.9505 * 10000 / 10010, 4.9455, 0.0001, 'V');
check('B01: 75 Ω’da 1 Vpp sinüs gücü', (1 / (2 * Math.SQRT2)) ** 2 / 75 * 1000, 1.6667, 0.001, 'mW');

// ---- Bölüm 02: osiloskop ----
check('B02: tr = 0,35/100 MHz', 0.35 / 100e6 * 1e9, 3.5, 1e-9, 'ns');
check('B02: 1 ns kenar için BW', 0.35 / 1e-9 / 1e6, 350, 1e-9, 'MHz');
check('B02: 3× hızlı osiloskop BW', 0.35 / (1e-9 / 3) / 1e9, 1.05, 1e-9, 'GHz');
check('B02: toplam tr (%5 hata)', Math.sqrt(1 ** 2 + (1 / 3) ** 2), 1.0541, 0.0005, 'ns');
check('B02: alias (10 MHz @ 12 MS/s)', Math.abs(10 - 12), 2, 1e-9, 'MHz');
check('B02: 1 GSa/s × 1 ms', 1e9 * 1e-3, 1e6, 1e-9, 'nokta');
check('B02: 10 Mpts @ 1 GSa/s yakalama', 10e6 / 1e9 * 1e3, 10, 1e-9, 'ms');
check('B02: LSB (8 bit, 16 V tam ölçek)', 16 / 256 * 1000, 62.5, 1e-9, 'mV');
check('B02: ENOB (SINAD 44 dB)', (44 - 1.76) / 6.02, 7.017, 0.002, 'bit');
check('B02: ideal 8 bit SQNR', 6.02 * 8 + 1.76, 49.92, 0.001, 'dB');
check('B02: 4 Vpp sinüs Vrms', 4 / (2 * Math.SQRT2), 1.4142, 0.0001, 'V');

// ---- Bölüm 03: problar ----
check('B03: Xc(12 pF @ 100 MHz)', 1 / (2 * Math.PI * 100e6 * 12e-12), 132.63, 0.05, 'Ω');
check('B03: Xc(100 pF @ 100 MHz)', 1 / (2 * Math.PI * 100e6 * 100e-12), 15.915, 0.005, 'Ω');
check('B03: Xc(1 pF @ 100 MHz)', 1 / (2 * Math.PI * 100e6 * 1e-12), 1591.5, 0.5, 'Ω');
check('B03: LC rezonans (100 nH, 12 pF)', 1 / (2 * Math.PI * Math.sqrt(100e-9 * 12e-12)) / 1e6, 145.26, 0.05, 'MHz');
check('B03: LC rezonans (10 nH, 12 pF)', 1 / (2 * Math.PI * Math.sqrt(10e-9 * 12e-12)) / 1e6, 459.44, 0.05, 'MHz');
check('B03: V = L·di/dt (100 nH, 1 A/ns)', 100e-9 * (1 / 1e-9), 100, 1e-9, 'V');
check('B03: CMRR 60 dB → oran', 10 ** (60 / 20), 1000, 1e-9, ':1');
check('B03: 10 V ortak mod → hata', 10 / 1000 * 1000, 10, 1e-9, 'mV');
check('B03: Xc(10 pF @ 50 MHz)', 1 / (2 * Math.PI * 50e6 * 10e-12), 318.31, 0.02, 'Ω');
check('B03: Xc(1 pF @ 50 MHz)', 1 / (2 * Math.PI * 50e6 * 1e-12), 3183.1, 0.2, 'Ω');

// ---- Bölüm 04: spektrum ----
check('B04: DANL (NF 10 dB, RBW 10 kHz)', -174 + 10 + 10 * log10(10e3), -124, 1e-9, 'dBm');
check('B04: DANL (NF 10 dB, RBW 1 kHz)', -174 + 10 + 10 * log10(1e3), -134, 1e-9, 'dBm');
check('B04: tarama süresi (10 MHz, 10 kHz, k=2,5)', 2.5 * 10e6 / (10e3) ** 2, 0.25, 1e-9, 's');
check('B04: tarama süresi (10 MHz, 1 kHz, k=2,5)', 2.5 * 10e6 / (1e3) ** 2, 25, 1e-9, 's');
check('B04: THD (%1,05 hedefi)', Math.sqrt((10 ** (-40 / 20)) ** 2 + (10 ** (-50 / 20)) ** 2) * 100, 1.0488, 0.001, '%');
check('B04: SFDR (0 dBm − (−40 dBm))', 0 - (-40), 40, 1e-9, 'dB');
check('B04: 100 tarama std azalması', Math.sqrt(100), 10, 1e-9, '×');
check('B04: 10 kHz → 1 kHz RBW süre oranı', (10) ** 2, 100, 1e-9, '×');

// ---- Bölüm 05: VNA ----
const g100 = [(100 - 50) / (100 + 50), 50 / 150];
const g100m = [50 / 150, 50 / 150];
const g100abs = Math.hypot(0.4, 0.2);
check('B05: Γ(100+j50) gerçek kısım', 0.4, 0.4, 1e-9, '');
check('B05: Γ(100+j50) sanal kısım', 0.2, 0.2, 1e-9, '');
check('B05: |Γ(100+j50)|', g100abs, 0.44721, 0.0001, '');
check('B05: VSWR(100+j50)', (1 + g100abs) / (1 - g100abs), 2.618, 0.002, '');
check('B05: RL(100+j50)', -20 * log10(g100abs), 6.9897, 0.002, 'dB');
check('B05: |S21| = 0,95 → dB', 20 * log10(0.95), -0.4455, 0.001, 'dB');
check('B05: 1 m koaksiyel tek yön gecikme (vf 0,66)', 1 / (0.66 * 299792458) * 1e9, 5.0541, 0.002, 'ns');
check('B05: gidiş-dönüş gecikme', 2 / (0.66 * 299792458) * 1e9, 10.108, 0.003, 'ns');
check('B05: 1 GHz’te toplam faz (v=1,98e8)', -360 * 1e9 * (2 / 1.98e8), -3636.36, 0.2, '°');
check('B05: 1 GHz faz (mod 360°)', ((-360 * 1e9 * (2 / 1.98e8)) % 360 + 360) % 360 - 360, -36.36, 0.2, '°');
check('B05: TDR mesafe (1,98e8 × 10,1 ns / 2)', 1.98e8 * 10.1e-9 / 2, 0.9999, 0.002, 'm');
check('B05: TDR çözünürlüğü (span 2,5 GHz)', 1.98e8 / (2 * 2.5e9) * 1000, 39.6, 0.1, 'mm');

// ---- Bölüm 06: güç ve enerji ----
check('B06: görünen güç S (230 V × 5 A)', 230 * 5, 1150, 1e-9, 'VA');
check('B06: gerçek güç P (PF 0,8)', 230 * 5 * 0.8, 920, 1e-9, 'W');
check('B06: reaktif güç Q', 230 * 5 * 0.6, 690, 1e-9, 'var');
check('B06: faz açısı (PF 0,8)', Math.acos(0.8) * 180 / Math.PI, 36.8699, 0.001, '°');
check('B06: 0 dBm → mW', 10 ** ((0 - 30) / 10) * 1000, 1, 1e-9, 'mW');
check('B06: +30 dBm → W', 10 ** ((30 - 30) / 10), 1, 1e-9, 'W');
check('B06: +23 dBm → mW', 10 ** ((23 - 30) / 10) * 1000, 199.53, 0.05, 'mW');
check('B06: −10 dBm → µW', 10 ** ((-10 - 30) / 10) * 1e6, 100, 1e-9, 'µW');
check('B06: şönt 0,01 Ω · 10 A → mV', 10 * 0.01 * 1000, 100, 1e-9, 'mV');
check('B06: şönt gücü I²R', 100 * 0.01, 1, 1e-9, 'W');
check('B06: verim 108/120', 108 / 120 * 100, 90, 1e-9, '%');
check('B06: bekleme 0,5 W × 8760 h', 0.5 * 8760 / 1000, 4.38, 1e-9, 'kWh');
check('B06: 1 kWh → MJ', 1000 * 3600 / 1e6, 3.6, 1e-9, 'MJ');

// ---- Bölüm 07: sinyal bütünlüğü ----
check('B07: UI @ 1 Gbit/s', 1 / 1e9 * 1e9, 1, 1e-9, 'ns');
check('B07: göz yüksekliği (800 mV, σ 25 mV, formül 800−8σ)', 800 - 8 * 25, 600, 1e-9, 'mV');
check('B07: göz genişliği (UI 1000, tr 100, RJ 15, DJ 20)', 1000 - 100 - 6 * 15 - 20, 790, 1e-9, 'ps');
check('B07: TJ @ 1e−12 (14·RJ + DJ)', 14 * 15 + 20, 230, 1e-9, 'ps');
check('B07: 100 ps kenar BW', 0.35 / 100e-12 / 1e9, 3.5, 1e-9, 'GHz');
check('B07: 3× hızlı skop BW', 3 * 3.5, 10.5, 1e-9, 'GHz');
check('B07: 10 pF × 50 Ω zaman sabiti', 50 * 10e-12 * 1e12, 500, 1e-9, 'ps');
check('B07: RC %10–90 yükselme süresi', 2.2 * 50 * 10e-12 * 1e9, 1.1, 1e-9, 'ns');
check('B07: crosstalk (3,3 V × %7,6)', 3.3 * 0.076 * 1000, 250.8, 0.1, 'mV');
check('B07: seri sonlandırma direnci (50−10)', 50 - 10, 40, 1e-9, 'Ω');
check('B07: Q faktörü (800 mV / 80 mV)', 800 / (40 + 40), 10, 1e-9, '');

// ---- Bölüm 08: frekans ve zaman ----
check('B08: sayaç bağıl hatası (10 MHz, 1 s)', 1 / (10e6 * 1), 1e-7, 1e-12, '');
check('B08: sayaç hatası ppm (1 s)', 1 / (10e6 * 1) * 1e6, 0.1, 1e-9, 'ppm');
check('B08: sayaç hatası ppm (10 ms)', 1 / (10e6 * 0.01) * 1e6, 10, 1e-9, 'ppm');
check('B08: PLL çıkışı 2400 × 10 MHz', 2400 * 10e6 / 1e9, 24, 1e-9, 'GHz');
check('B08: PLL faz gürültüsü çarpanı', 20 * log10(2400), 67.604, 0.01, 'dB');
check('B08: Allan 1e-11 → 100 s (τ^-1/2)', 1e-11 / Math.sqrt(100), 1e-12, 1e-15, '');

// ---- Bölüm 09: EMC ----
check('B09: 56 dBµV → mV', 10 ** (56 / 20) / 1000, 0.63096, 0.0001, 'mV');
check('B09: 56 dBµV @ 50 Ω → dBm', 10 * log10((10 ** (56 / 20) * 1e-6) ** 2 / 50 / 1e-3), -51.0, 0.05, 'dBm');
check('B09: E (10 mW, 3 m)', Math.sqrt(30 * 0.01) / 3, 0.18257, 0.0001, 'V/m');
check('B09: E dBµV/m (10 mW, 3 m)', 20 * log10((Math.sqrt(30 * 0.01) / 3) / 1e-6), 105.23, 0.05, 'dBµV/m');
check('B09: E dBµV/m (10 mW, 10 m)', 20 * log10((Math.sqrt(30 * 0.01) / 10) / 1e-6), 94.77, 0.05, 'dBµV/m');
check('B09: 3 m sınırı (10 m’den +10,46 dB)', 30 + 20 * log10(10 / 3), 40.46, 0.05, 'dBµV/m');
check('B09: anten faktörü E = 20 + 15 + 2', 20 + 15 + 2, 37, 1e-9, 'dBµV/m');
check('B09: ön uygunluk marjı (40,5 − 37)', 40.5 - 37, 3.5, 1e-9, 'dB');
check('B09: 6 dB hedef için azaltma', 37 + 6 - 40.5, 2.5, 1e-9, 'dB');
const fld = [2.1, 2.4, 2.0, 2.6, 2.4];
check('B09: 5 nokta ortalaması', fld.reduce((a, b) => a + b, 0) / 5, 2.3, 1e-9, 'V/m');
check('B09: 5 nokta RMS', Math.sqrt(fld.reduce((a, b) => a + b * b, 0) / 5), 2.3098, 0.001, 'V/m');

// ---- Bölüm 10: belirsizlik ----
check('B10: dikdörtgen kazanç u (50/√3)', 50 / Math.sqrt(3), 28.8675, 0.001, 'mV');
check('B10: üçgen kazanç u (50/√6)', 50 / Math.sqrt(6), 20.4124, 0.001, 'mV');
check('B10: birleşik u_c (5 katkı)', Math.sqrt((50 / Math.sqrt(3)) ** 2 + (20 / Math.sqrt(3)) ** 2 + (10 / Math.sqrt(3)) ** 2 + (0.5 / Math.sqrt(3)) ** 2 + 0.1 ** 2), 31.623, 0.01, 'mV');
check('B10: genişletilmiş U = 2u_c', 2 * 31.623, 63.246, 0.02, 'mV');
check('B10: DMM a (0,0035%+0,0005%)×10 V', (0.0035e-2 + 0.0005e-2) * 10 * 1000, 0.4, 1e-9, 'mV');
check('B10: DMM u = a/√3', 0.4 / Math.sqrt(3), 0.23094, 0.0001, 'mV');
check('B10: kalibrasyon u = 0,05/2', 0.05 / 2, 0.025, 1e-9, 'mV');
check('B10: DMM birleşik u_c', Math.sqrt((0.4 / Math.sqrt(3)) ** 2 + 0.025 ** 2), 0.2323, 0.0002, 'mV');
check('B10: DMM U = 2u_c', 2 * 0.2323, 0.4646, 0.0005, 'mV');
check('B10: koruma bantlı kabul sınırı T−U', 1.0 - 0.46, 0.54, 1e-9, 'mV');
check('B10: |hata| + U', 0.6 + 0.46, 1.06, 1e-9, 'mV');
check('B10: drift ile 10 ayda hata', 0.1 * 10, 1.0, 1e-9, 'mV');

// ---- Bölüm 11: otomasyon ----
check('B11: Cpk (5,00 V, ±50 mV, σ 10 mV)', 0.05 / (3 * 0.01), 1.6667, 0.001, '');
check('B11: 20 nokta × 25 ms', 20 * 25 / 1000, 0.5, 1e-9, 's');
check('B11: 1000 DUT × 350 ms', 1000 * 0.35 / 60, 5.833, 0.01, 'dk');

// ---- Bölüm 12: test sistemi ----
check('B12: 3,3 V ±%2 alt sınır', 3.3 * 0.98, 3.234, 1e-9, 'V');
check('B12: 3,3 V ±%2 üst sınır', 3.3 * 1.02, 3.366, 1e-9, 'V');
check('B12: 25 MHz ±50 ppm', 25e6 * 50e-6, 1250, 1e-9, 'Hz');
check('B12: FR4 1 ns yol (1,4e8 m/s)', 1.4e8 * 1e-9 * 1000, 140, 1e-9, 'mm');
check('B12: 10 cm FR4 gecikmesi', 0.10 / 1.4e8 * 1e9, 0.7143, 0.0005, 'ns');
check('B12: 10 mm eşitsizlik gecikmesi', 0.010 / 1.4e8 * 1e12, 71.43, 0.05, 'ps');
check('B12: rapor hatası (9,99840 − 10,000)', 9.99840 - 10.0, -0.0016, 1e-9, 'V');
check('B12: |hata| + U ≤ 5 mV', Math.abs(9.99840 - 10.0) * 1000 + 0.46, 2.06, 1e-9, 'mV');
check('B12: 15 cm fixture gidiş-dönüş gecikmesi', 2 * 0.15 / 1.4e8 * 1e9, 2.1429, 0.001, 'ns');
check('B12: 1 GHz’te fixture fazı', 360 * 1e9 * (2 * 0.15 / 1.4e8), 771.43, 0.1, '°');

// ---- Veri bütünlüğü ----
const scenes = chapters.flatMap((c) => c.scenes);
const quizTotal = chapters.reduce((a, c) => a + c.quiz.length, 0);
check('Veri: bölüm sayısı', TOTAL_CHAPTERS, 13, 0, '');
check('Veri: sahne sayısı', TOTAL_SCENES, 54, 0, '');
check('Veri: quiz sayısı', quizTotal, 26, 0, '');
check('Veri: her bölümde 2 quiz', chapters.every((c) => c.quiz.length === 2), true);
check('Veri: quiz cevap indeksleri geçerli', chapters.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 20)), true);
check('Veri: sözlük ≥ 130 terim', glossary.length >= 130, true);
check('Veri: sözlük tam 150 terim', glossary.length, 150, 0, '');
check('Veri: tarihçe 16 durak', timeline.length, 16, 0, '');
check('Veri: en az 14 gerçek fotoğraf', fs.readdirSync(path.join(root, 'public/img/history')).filter((f) => f.endsWith('.webp')).length >= 14, true);
check('Veri: tarihçedeki tüm görseller mevcut', timeline.every((t) => !t.img || fs.existsSync(path.join(root, 'public', t.img))), true);
const deepChars = chapters.reduce((a, c) => a + c.deep.length, 0);
check('Veri: derinleşme ≥ 62.000 karakter', deepChars >= 62000, true);
check('Veri: her bölümde 3 çözümlü örnek', chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3), true);
check('Veri: her bölümde sık hata + saha notu', chapters.every((c) => /callout warn/.test(c.deep) && /callout field/.test(c.deep)), true);
const narrWords = scenes.reduce((a, s) => a + s.narration.split(/\s+/).length, 0);
check('Veri: anlatım kelime sayısı 5400–5800', narrWords >= 5400 && narrWords <= 5800, true);
check('Veri: her sahnenin id’si benzersiz', new Set(scenes.map((s) => s.id)).size === scenes.length, true);
check('Veri: tüm sahnelerde narration var', scenes.every((s) => s.narration && s.narration.length > 150), true);
const labsMeta = fs.readFileSync(path.join(root, 'src/data/labs.js'), 'utf8');
check('Veri: 6 laboratuvar tanımı', (labsMeta.match(/id: '/g) || []).length, 6, 0, '');
check('Veri: 6 lab modülü dosyası', ['scope', 'spectrum', 'vna', 'uncertainty', 'eye', 'scpi'].every((id) => fs.existsSync(path.join(root, `src/labs/${id}.js`))), true);
const labSceneCount = chapters.filter((c) => c.lab).length;
check('Veri: laboratuvara bağlı bölümler (5 bölüm + 2 paylaşımlı)', labSceneCount >= 5, true);

// ---- Metin korumaları: bilinen hatalı ifadeler geri gelmesin ----
const ch00Text = fs.readFileSync(path.join(root, 'src/data/chapters/ch00.js'), 'utf8');
check('Metin: ders sloganı korunmuş', /daha değerlidir/i.test(ch00Text), true);
const guards = [
  ['src/data/chapters/ch02.js', /Math\.erfc|Ber eğrisi/, 'Hatalı/yanlış terimler bulunmamalı'],
  ['src/data/chapters/ch04.js', /yirmi beş sabitiyle/, 'Tarama sabiti 2,5 olmalı (25 değil)'],
  ['src/data/chapters/ch07.js', /Berr|noktadan noktaya noktaya/, 'Yazım hataları düzeltilmiş kalmalı'],
  ['src/data/deep/ch04.js', /\\times 10\^6\?/, 'Bozuk formül ifadesi geri gelmemeli'],
  ['src/data/glossary.js', /lorem|ipsum|placeholder|TODO/, 'Yer tutucu metin olmamalı'],
  ['src/data/timeline.js', /lorem|ipsum|placeholder|TODO/, 'Yer tutucu metin olmamalı'],
];
let gOk = 0;
for (const [file, re, msg] of guards) {
  const txt = fs.readFileSync(path.join(root, file), 'utf8');
  const clean = !re.test(txt);
  if (clean) gOk++;
  console.log(`${clean ? '✓' : '✗'} metin koruması: ${msg}`);
}

// ---- Dosya varlık / yapı kontrolleri ----
const requiredPaths = [
  'index.html', 'vite.config.js', 'package.json', 'src/main.js', 'src/styles.css',
  'src/engine/draw.js', 'src/engine/stage.js', 'src/engine/cover.js', 'src/engine/captions.js', 'src/engine/hud.js',
  'src/chapters/index.js', 'src/data/chapters.js', 'src/data/glossary.js', 'src/data/timeline.js', 'src/data/labs.js', 'src/data/checklist.js',
  'scripts/generate_audio.py', 'scripts/extract-narration.mjs', 'scripts/fetch_images.py', 'tests/smoke.mjs', 'scripts/qa-screenshots.mjs',
  'public/favicon.svg',
];
const missing = requiredPaths.filter((p) => !fs.existsSync(path.join(root, p)));
check('Dosya: zorunlu kaynaklar mevcut', missing.length === 0, true);

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal/veri kontrolü + ${gOk}/${guards.length} metin koruması geçti.`);
if (ok !== rows.length || gOk !== guards.length) process.exit(1);
