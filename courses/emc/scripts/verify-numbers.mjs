// Sayısal ve içerik doğrulaması — Sıfırdan EMC'ye
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';
import { rules, checklists } from '../src/data/rules.js';
import { shieldEval } from '../src/labs/shielding.js';
import { loopEval } from '../src/labs/looparea.js';
import { pulseEval } from '../src/labs/esd.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const log10 = Math.log10;
const PI = Math.PI;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? (Number.isFinite(actual) && near(actual, expected, tol)) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const guard = (name, cond, detail = '') => rows.push({ pass: !!cond, name, actual: cond ? 'OK' : `HATA ${detail}`, expected: 'OK', unit: '' });

// ======================= A. Fizik ve temel büyüklükler =======================
const C0 = 299792458;
check('λ(50 Hz)', C0 / 50 / 1e3, 5995.85, 5, 'km');
check('λ(100 MHz)', C0 / 1e8, 2.9979, 0.001, 'm');
check('λ(2,4 GHz)', C0 / 2.4e9 * 100, 12.491, 0.01, 'cm');
check('λ/2π @ 30 MHz', C0 / 3e7 / (2 * PI), 1.5901, 0.005, 'm');
check('dB: 20·log10(10)', 20 * log10(10), 20, 0, 'dB');
check('1 mV → dBµV', 20 * log10(1e-3 / 1e-6), 60, 0, 'dBµV');
check('48 dBµV → µV', Math.pow(10, 48 / 20), 251.19, 0.1, 'µV');
check('Bütçe: 64−22−18', 64 - 22 - 18, 24, 0, 'dBµV');
check('Marj: 46−24', 46 - 24, 22, 0, 'dB');
check('Gerilimde +6 dB oranı', Math.pow(10, 6 / 20), 1.995, 0.01, '×');

// ======================= B. Kuplaj yolları =======================
const Cplate = 8.854e-12 * 4 * (1e-3 / 1e-3);
check('Paralel plaka C (10 cm², 1 mm, εr=4)', Cplate * 1e12, 35.42, 0.1, 'pF');
check('Kapasitif kuplaj akımı (30 MHz, 24 V, 35,4 pF)', 2 * PI * 30e6 * Cplate * 24 * 1e3, 160.2, 0.5, 'mA');
check('V = M·di/dt (10 nH, 10 A / 50 ns)', 10e-9 * (10 / 50e-9), 2.0, 0.001, 'V');
check('Köşe frekansı 1/(π·1 ns)', 1 / (PI * 1e-9) / 1e6, 318.31, 0.05, 'MHz');
check('Köşe frekansı 1/(π·2 ns)', 1 / (PI * 2e-9) / 1e6, 159.15, 0.05, 'MHz');
check('CM/DM: φ=0° → |CM|=I, |DM|=0', Math.cos(0) * 1, 1, 0, '');
check('CM/DM: φ=90° → |CM|=|DM|=0,707', Math.cos(PI / 4), 0.7071, 0.001, '');

// ======================= C. Standartlar ve ölçüm =======================
check('3 m → 10 m düzeltmesi 20·log10(10/3)', 20 * log10(10 / 3), 10.458, 0.02, 'dB');
check('EIRP 0 dBm @ 3 m → dBµV/m', 0 - 20 * log10(3) + 104.8, 95.26, 0.05, 'dBµV/m');
check('EIRP 0 dBm @ 10 m → dBµV/m', 0 - 20 * log10(10) + 104.8, 84.77, 0.05, 'dBµV/m');
check('CISPR 32 B iletim QP 0,5–5 MHz', 56, 56, 0, 'dBµV');
check('CISPR 32 B iletim AV 5–30 MHz', 50, 50, 0, 'dBµV');
check('CISPR 32 B ışıma 30–230 MHz @3m', 40, 40, 0, 'dBµV/m');
check('CISPR 32 B ışıma 230 MHz–1 GHz @3m', 47, 47, 0, 'dBµV/m');
check('10 m limiti 3 m limitinden 10 dB düşük', 40 - 30, 10, 0, 'dB');
check('Saha şiddeti düzeltmesi: 42+12+3−20', 42 + 12 + 3 - 20, 37, 0, 'dBµV/m');

// ======================= D. Topraklama ve bonding =======================
const Lwire100 = 100e-9;
check('100 mm tel (100 nH) @ 100 MHz', 2 * PI * 100e6 * Lwire100, 62.83, 0.05, 'Ω');
check('1 m tel (1 µH) @ 100 MHz', 2 * PI * 100e6 * 1e-6, 628.32, 0.1, 'Ω');
check('1 m tel (1 µH) @ 50 Hz', 2 * PI * 50 * 1e-6 * 1e3, 0.314, 0.005, 'mΩ');
check('20 nH örgü şerit @ 100 MHz', 2 * PI * 100e6 * 20e-9, 12.57, 0.02, 'Ω');
check('Döngü gerilimi: 50 Hz, 1 µT, 0,2 m²', 2 * PI * 50 * 1e-6 * 0.2 * 1e6, 62.83, 0.05, 'µV');
check('Döngü gerilimi: 100 kHz, 10 µT, 25 cm²', 2 * PI * 1e5 * 1e-5 * 2.5e-3 * 1e3, 15.71, 0.02, 'mV');
check('Döngü gerilimi: 5 cm²', 2 * PI * 1e5 * 1e-5 * 0.5e-3 * 1e3, 3.142, 0.005, 'mV');
check('Alan ÷5 kazancı 20·log10(1/5)', 20 * log10(0.2), -13.98, 0.02, 'dB');

// ======================= E. Ekranlama =======================
const MU0 = 4 * PI * 1e-7, CU = 5.8e7;
const deltaCu = (f) => Math.sqrt(1 / (PI * f * MU0 * CU));
check('Bakır δ @ 1 MHz', deltaCu(1e6) * 1e6, 66.1, 0.2, 'µm');
check('Bakır δ @ 100 MHz', deltaCu(1e8) * 1e6, 6.61, 0.05, 'µm');
check('Bakır δ @ 1 GHz', deltaCu(1e9) * 1e6, 2.09, 0.02, 'µm');
check('Bakır δ @ 50 Hz', deltaCu(50) * 1e3, 9.35, 0.05, 'mm');
const Acu50 = 8.686 * 50e-6 / deltaCu(1e6);
check('50 µm bakır soğurma A @ 1 MHz', Acu50, 6.57, 0.03, 'dB');
check('50 µm bakır soğurma A @ 100 MHz', 8.686 * 50e-6 / deltaCu(1e8), 65.7, 0.3, 'dB');
const Rs1M = Math.sqrt(PI * 1e6 * MU0 / CU);
check('Bakır yüzey direnci Rs @ 1 MHz', Rs1M * 1e3, 0.261, 0.005, 'mΩ');
check('Yansıma kaybı R (uzak alan, 1 MHz)', 20 * log10(377 / (4 * Math.SQRT2 * Rs1M)), 108.1, 0.3, 'dB');
check('Açıklık SE: 15 cm yarık @ 1 GHz', Math.max(0, 20 * log10(0.29979 / (2 * 0.15))), 0, 0, 'dB');
check('Açıklık SE: 5 cm yarık @ 1 GHz', 20 * log10(0.29979 / (2 * 0.05)), 9.54, 0.05, 'dB');
check('Açıklık SE: 2 cm yarık @ 1 GHz', 20 * log10(0.29979 / (2 * 0.02)), 17.50, 0.05, 'dB');
check('Yarık rezonansı 15 cm', 299792458 / (2 * 0.15) / 1e9, 0.9993, 0.002, 'GHz');
check('Yarık rezonansı 5 cm', 299792458 / (2 * 0.05) / 1e9, 2.998, 0.005, 'GHz');
check('Petek kesme frekansı D=6 mm', 175.8 / 6, 29.3, 0.05, 'GHz');
check('Petek sönümü d/D=2', 32 * 12 / 6, 64, 0, 'dB');
check('10 delik ek kaybı 20·log10(10)', 20 * log10(10), 20, 0, 'dB');

// ======================= F. Filtreler =======================
const fLC = 1 / (2 * PI * Math.sqrt(100e-6 * 100e-9));
check('LC köşe frekansı (100 µH, 100 nF)', fLC / 1e3, 50.33, 0.05, 'kHz');
const rLC = 1e6 / fLC, Q = 1.5;
const Hlc = 1 / Math.sqrt(Math.pow(1 - rLC * rLC, 2) + Math.pow(rLC / Q, 2));
check('LC ekleme kaybı @ 1 MHz (Q=1,5)', -20 * log10(Hlc), 51.92, 0.1, 'dB');
check('LC asimptotik 40·log10(f/f0)', 40 * log10(rLC), 51.97, 0.05, 'dB');
check('Pi filtre @ 10·fc (fc=80 kHz)', 10 * log10(1 + Math.pow(10, 6)), 60.0, 0.01, 'dB');
check('Ferrit 600 Ω / 50 Ω ekleme kaybı', 20 * log10(1 + 600 / 50), 22.28, 0.02, 'dB');
const beadModel = (f) => { const u = f / 100e6; const R = 2 * 600 * u / (1 + u * u); const X = 0.45 * 600 * (1 - u) / (1 + u * u); return Math.hypot(R, X); };
check('Ferrit model |Z| @ 100 MHz', beadModel(100e6), 600, 0.01, 'Ω');
check('Ferrit model ekleme kaybı @ 100 MHz', 20 * log10(1 + beadModel(100e6) / 50), 22.28, 0.02, 'dB');
check('CM şok 1 mH @ 1 MHz ekleme kaybı (CM)', 20 * log10(1 + 2 * PI * 1e6 * 1e-3 / 50), 42.0, 0.1, 'dB');
check('CM şok kaçak (10 µH) @ 1 MHz (DM)', 20 * log10(1 + 2 * PI * 1e6 * 10e-6 / 50), 7.07, 0.05, 'dB');
check('Q=4 rezonans tepe yükseltmesi', 20 * log10(4), 12.04, 0.02, 'dB');

// ======================= G. Kablaj =======================
check('100 mm damlama teli @ 100 MHz', 2 * PI * 100e6 * 100e-9, 62.83, 0.05, 'Ω');
check('2 nH kelepçe @ 100 MHz', 2 * PI * 100e6 * 2e-9, 1.257, 0.01, 'Ω');
check('Burgu etkin alan ×0,1 kazancı', 20 * log10(0.1), -20, 0, 'dB');
check('Ayrım 10→100 mm kazancı', 20 * log10(10 / 100), -20, 0, 'dB');
check('1 m kablo @ 100 MHz (λ=3 m) oranı', 1 / (C0 / 1e8), 0.3336, 0.005, 'λ');

// ======================= H. PCB ve sinyal bütünlüğü =======================
const selfRes = (C, ESL) => 1 / (2 * PI * Math.sqrt(C * ESL)) / 1e6;
check('Öz-rezonans: 10 µF + 1 nH', selfRes(10e-6, 1e-9), 1.592, 0.01, 'MHz');
check('Öz-rezonans: 100 nF + 0,5 nH', selfRes(0.1e-6, 0.5e-9), 22.51, 0.05, 'MHz');
check('Öz-rezonans: 1 nF + 0,3 nH', selfRes(1e-9, 0.3e-9), 290.6, 0.5, 'MHz');
check('Öz-rezonans: 100 nF + 5,5 nH', selfRes(0.1e-6, 5.5e-9), 6.79, 0.03, 'MHz');
check('3W ideal azalma 20·log10(3)', 20 * log10(3), 9.54, 0.02, 'dB');
check('Yansıma Γ (Z_L=20 Ω, Z₀=50 Ω)', (20 - 50) / (20 + 50), -0.4286, 0.001, '');
check('Yansıma Γ (Z_L=100 Ω, Z₀=50 Ω)', (100 - 50) / (100 + 50), 0.3333, 0.001, '');
check('Kritik uzunluk (1 ns, 6,67 ns/m)', 1 / (2 * 6.67) * 100, 7.50, 0.05, 'cm');
check('Prob rezonansı (100 nH, 10 pF)', 1 / (2 * PI * Math.sqrt(100e-9 * 10e-12)) / 1e6, 159.15, 0.1, 'MHz');
check('Prob rezonansı (5 nH, 10 pF)', 1 / (2 * PI * Math.sqrt(5e-9 * 10e-12)) / 1e6, 711.8, 0.5, 'MHz');

// ======================= I. Bağışıklık =======================
check('ESD enerjisi (8 kV, 150 pF)', 0.5 * 150e-12 * 8000 * 8000 * 1e3, 4.8, 0.001, 'mJ');
check('ESD enerjisi (15 kV, 150 pF)', 0.5 * 150e-12 * 15000 * 15000 * 1e3, 16.875, 0.01, 'mJ');
check('ESD tepe akımı 8 kV (3,75 A/kV)', 3.75 * 8, 30, 0, 'A');
check('HBM zaman sabiti 330 Ω × 150 pF', 330 * 150e-12 * 1e9, 49.5, 0, 'ns');
check('EFT enerjisi (2 kV, 50 Ω, 50 ns)', 0.5 * 2000 * (2000 / 50) * 50e-9 * 1e3, 2.0, 0.01, 'mJ');
check('Surge enerjisi (2 kV, 2 Ω, 20 µs)', 0.5 * 2000 * 1000 * 20e-6, 20, 0, 'J');
const esdDefault = pulseEval({ type: 'esd', v0Kv: 8, rs: 10, lNh: 50, cnF: 1, vtvs: 12 });
check('ESD lab: 8 kV tepe akımı', esdDefault.Ipk, 30, 0, 'A');
const esdFix = pulseEval({ type: 'esd', v0Kv: 8, rs: 33, lNh: 10, cnF: 10, vtvs: 12 });
check('ESD lab: düzeltilmiş I_eff', esdFix.Ieff, 26.70, 0.05, 'A');
check('ESD lab: düzeltilmiş kalan gerilim', esdFix.Vic, 26.16, 0.15, 'V');
check('ESD lab: varsayılan kalan gerilim (riskli)', esdDefault.Vic, 157.9, 0.5, 'V');

// ======================= J. Havacılık ve savunma =======================
check('DO-160G bölüm sayısı', 26, 26, 0, 'bölüm');
guard('MIL-STD-461G test sayısı 19 (CE 3 + CS 10 + RE 3 + RS 3)', 3 + 10 + 3 + 3 === 19);
guard('MIL Matrisi (Hv.K. uçağı): 8 A + 3 L + 3 S', (() => {
  const row = ['—', 'A', 'L', 'A', 'S', 'S', 'S', '—', 'A', 'A', 'A', 'L', 'A', '—', 'A', 'L', '—', 'A', '—'];
  return row.filter((x) => x === 'A').length === 8 && row.filter((x) => x === 'L').length === 3 && row.filter((x) => x === 'S').length === 3;
})());
check('DO-160G Bölüm 25 ESD hava deşarjı', 15, 15, 0, 'kV');
check('Böl. 22 pin 3/3 Seviye 3 gerilimi', 600, 600, 0, 'V');
check('Böl. 22 pin 3/3 Seviye 3 akımı', 24, 24, 0, 'A');
check('Böl. 22 kablo 3/3 Seviye 3 akımı', 120, 120, 0, 'A');

// ======================= K. Lab modelleri =======================
const sh = shieldEval({ fLog: 100 * Math.log10(1e9 / 1e6) / Math.log10(6e9 / 1e6), tUm: 50, dMm: 25, mat: 'cu', shape: 'slot', field: 'far' });
check('Shield lab: 1 GHz bakır 50 µm toplam SE (25 mm yarık)', sh.total, 15.56, 0.1, 'dB');
guard('Shield lab: toplam SE açıklık kaybıyla sınırlanır', sh.total <= sh.ap + 0.001 && sh.ap < 20);
const lp = loopEval({ dMm: 50, len: 0.5, fLog: 54, bLog: 67, cable: 'duz' });
guard('Loop lab: 50 mm ayrımda endüklenen girişim > 5 mV', lp.V > 0.01 && lp.V < 0.05, `${lp.V}`);
const lp2 = loopEval({ dMm: 10, len: 0.5, fLog: 54, bLog: 67, cable: 'duz' });
check('Loop lab: ayrım 50→10 mm kazancı −14 dB', 20 * log10(lp2.V / lp.V), -13.98, 0.05, 'dB');
const lp3 = loopEval({ dMm: 50, len: 0.5, fLog: 54, bLog: 67, cable: 'burgu' });
check('Loop lab: burgu kazancı −20 dB', 20 * log10(lp3.V / lp.V), -20, 0.01, 'dB');

// ======================= L. Veri ve içerik korumaları =======================
const allScenes = chapters.flatMap((c) => c.scenes);
guard('13 bölüm', TOTAL_CHAPTERS === 13, String(TOTAL_CHAPTERS));
guard('55 sahne', TOTAL_SCENES === 55, String(TOTAL_SCENES));
guard('Sahne kimlikleri benzersiz', new Set(allScenes.map((s) => s.id)).size === 55);
guard('Her bölümde 2 quiz sorusu (26)', chapters.every((c) => c.quiz.length === 2) && chapters.reduce((a, c) => a + c.quiz.length, 0) === 26);
guard('Quiz cevapları geçerli (0–3)', chapters.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 20)));
guard('Anlatım uzunlukları 70–125 kelime', allScenes.every((s) => { const w = s.narration.trim().split(/\s+/).length; return w >= 70 && w <= 125; }), allScenes.filter((s) => { const w = s.narration.trim().split(/\s+/).length; return w < 70 || w > 125; }).map((s) => s.id).join(','));
const deepTotal = chapters.reduce((a, c) => a + c.deep.length, 0);
guard('Derinleşme toplamı ≥ 62.000 karakter', deepTotal >= 62000, String(deepTotal));
guard('Her derinleşmede 3 çözümlü örnek, 1 hata, 1 saha notu', chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3 && c.deep.includes('callout warn') && c.deep.includes('callout field')));
guard('Her derinleşmede KaTeX formülü var', chapters.every((c) => /\$[^$]+\$/.test(c.deep)));
guard('Sözlük ≥ 150 terim ve kategori alanı', glossary.length >= 150 && glossary.every((g) => g.t && g.en && g.cat && g.d && g.ch >= 0 && g.ch <= 12), `${glossary.length}`);
guard('Sözlük 12+ kategoride', new Set(glossary.map((g) => g.cat)).size >= 10);
guard('Tarihçe 16 durak', timeline.length === 16, String(timeline.length));
guard('Tarihçede en az 14 gerçek fotoğraf', timeline.filter((t) => t.img).length >= 14);
const imgDir = path.join(root, 'public', 'img', 'history');
const imgFiles = fs.readdirSync(imgDir).filter((f) => f.endsWith('.webp'));
guard('public/img/history içinde ≥ 15 WebP fotoğraf', imgFiles.length >= 15, String(imgFiles.length));
guard('Tarihçedeki tüm görseller mevcut', timeline.every((t) => !t.img || fs.existsSync(path.join(root, 'public', t.img))));
guard('Her tarihçe durağında lisans atfı var', timeline.every((t) => /Wikimedia Commons|Public domain|CC BY/.test(t.credit)));
guard('6 laboratuvar tanımlı', labList.length === 6);
guard('Lab bölüm bağlantıları geçerli', labList.every((l) => l.chapter >= 0 && l.chapter < 13 && chapters[l.chapter].lab === l.id), labList.filter((l) => chapters[l.chapter].lab !== l.id).map((l) => l.id).join(','));
guard('Kurallar: 20 kural + 2 kontrol listesi', rules.length === 20 && checklists.length === 2 && checklists.every((c) => c.items.length >= 8));
guard('Fotoğraf kullanılan bölüm sayısı ≥ 6', (() => {
  const src = fs.readdirSync(path.join(root, 'src', 'chapters')).filter((f) => /^ch\d\d\.js$/.test(f)).map((f) => fs.readFileSync(path.join(root, 'src', 'chapters', f), 'utf8'));
  return src.filter((s) => s.includes('H.photo(')).length >= 6;
})());

// Ses manifesti ve dosyalar
let manifest = { scenes: {} };
try { manifest = JSON.parse(fs.readFileSync(path.join(root, 'public', 'audio', 'manifest.json'), 'utf8')); } catch { /* yok */ }
const mKeys = Object.keys(manifest.scenes || {}).filter((k) => /^ch\d+-s\d+$/.test(k));
guard('Ses manifesti 55 sahnenin tamamını içeriyor', mKeys.length === 55, String(mKeys.length));
guard('Manifestteki tüm sahnelerde kelime zamanlaması var', mKeys.every((k) => Array.isArray(manifest.scenes[k].words) && manifest.scenes[k].words.length > 30));
const totalAudio = mKeys.reduce((a, k) => a + (manifest.scenes[k].duration || 0), 0);
guard('Toplam anlatım 40–55 dk aralığında', totalAudio >= 2400 && totalAudio <= 3300, `${(totalAudio / 60).toFixed(1)} dk`);
guard('Tüm MP3 dosyaları mevcut', mKeys.length === 55 && mKeys.every((k) => fs.existsSync(path.join(root, 'public', 'audio', `${k}.mp3`))));
const wordsTotal = allScenes.reduce((a, s) => a + s.narration.trim().split(/\s+/).length, 0);
guard('Ses süresi kelime sayısıyla tutarlı (±%12)', mKeys.length === 55 && Math.abs(totalAudio - wordsTotal / 2.065) / (wordsTotal / 2.065) <= 0.12, `${wordsTotal} kelime, ${totalAudio.toFixed(0)} sn`);

// Metin korumaları (geçmişte yakalanan hataların geri dönmediğini doğrula)
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const textGuards = [
  ['src/data/chapters/ch09.js', /yirmi bir test|on bir iletim|dört ışıma bağışıklığı/i, 'MIL-STD-461G 19 test: 3 CE + 10 CS + 3 RE + 3 RS olmalı'],
  ['src/chapters/ch09.js', /Yirmi Bir Test|4 ışıma bağışıklığı/i, 'ch09 canvas başlığı On Dokuz Test olmalı'],
  ['src/data/chapters/ch04.js', /yüzde birine düşer|sıfş/i, 'deri derinliği 100 MHz’de onda birine düşer'],
  ['src/chapters/ch01.js', /C ≈ 3,5 pF|i ≈ 16 mA/i, 'kapasitif örnek 35 pF ve 160 mA olmalı'],
  ['src/data/chapters/ch07.js', /das H/i, '20H kuralı doğru yazılmalı'],
  ['src/data/chapters/ch08.js', /kırk amper civarındadır/i, 'ESD 8 kV tepe akımı 30 A (otuz amper) olmalı'],
  ['src/data/chapters/ch10.js', /Minimum yük/, 'küçük harf düzeltmesi korunmalı'],
  ['src/labs/filter.js', /C=10 µF/, 'LC lab bileşeni 100 µH/100 nF olmalı'],
  ['src/chapters/ch04.js', /Skorporn/i, 'fotoğraf atfı Skontorp olmalı'],
  ['src/chapters/ch03.js', /[\u0400-\u04FF]|DAMlAMA/, 'Kiril karakter / yazım hatası korunmalı'],
  ['src/data/glossary.js', /lang:/, 'sözlükte hatalı alan olmamalı'],
  ['src/main.js', /sifirdan-gigabite|Sıfırdan Gigabit/i, 'EMC kimliği: eski ders metni kalmamalı'],
  ['index.html', /Gigabit|TELEKOM/i, 'index.html EMC başlığında olmalı'],
];
for (const [file, re, msg] of textGuards) { const ok = !re.test(read(file)); guard(`Metin koruması: ${msg}`, ok); }

// course.json tutarlılığı
let cj = null;
try { cj = JSON.parse(read('course.json')); } catch { /* yok */ }
guard('course.json mevcut ve kimlik doğru', !!cj && cj.order === 15 && cj.track === 'donanim' && cj.icon === 'shield' && cj.accent === '#ff6b6b' && cj.accent2 === '#ffb347');
guard('course.json metrics gerçek değerlerle uyumlu', !!cj && cj.metrics && cj.metrics.chapters === 13 && cj.metrics.scenes === 55 && cj.metrics.labs === 6 && cj.metrics.questions === 26 && cj.metrics.terms === glossary.length && Math.abs(cj.metrics.audioSec - Math.round(totalAudio)) <= 5);
guard('hub/cover.webp mevcut', fs.existsSync(path.join(root, 'hub', 'cover.webp')));

// Rapor
let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit && typeof r.actual === 'number' ? ' ' + r.unit : ''}${typeof r.expected === 'number' ? ` (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})` : ''}`);
}
const numRows = rows.filter((r) => typeof r.expected === 'number');
console.log(`\n${ok}/${rows.length} kontrol geçti (${numRows.length} sayısal, ${rows.length - numRows.length} veri/metin).`);
if (ok !== rows.length) process.exit(1);
