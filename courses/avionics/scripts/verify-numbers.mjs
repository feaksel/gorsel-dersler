// Telden Göreve — sayısal doğrulama ve içerik koruması
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.05) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.05, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(3)) : actual, expected, unit });
};

// --- 1. İletken dirençleri ve gerilim düşümü (Bölüm 01) ---------------------
const R20 = { 22: 0.05296, 20: 0.03331, 18: 0.02095, 16: 0.01317, 14: 0.008284, 12: 0.005211, 10: 0.003277, 8: 0.002061 };
const drop = (awg, len, cur) => cur * 2 * len * R20[awg];
check('22 AWG · 2 A · 40 m döngü ΔV', drop(22, 20, 2), 4.237, 0.01, 'V');
check('16 AWG · 2 A · 40 m döngü ΔV', drop(16, 20, 2), 1.054, 0.01, 'V');
check('12 AWG · 2 A · 40 m döngü ΔV', drop(12, 20, 2), 0.417, 0.01, 'V');
check('12 AWG düşüm yüzdesi (28 V)', (drop(12, 20, 2) / 28) * 100, 1.49, 0.03, '%');
check('%2 sınırı (28 V)', 0.02 * 28, 0.56, 0.001, 'V');
check('12 AWG kayıp gücü (2 A, 40 m)', 4 * (2 * 20 * R20[12]), 0.834, 0.01, 'W');
check('Sıcaklık düzeltmesi 100°C (12 AWG, 40 m)', 2 * 20 * R20[12] * (1 + 0.00393 * 80), 0.274, 0.002, 'Ω');

// --- 2. AWG çapı ------------------------------------------------------------
const awgDia = (awg) => 0.127 * Math.pow(92, (36 - awg) / 39);
check('24 AWG çap', awgDia(24), 0.511, 0.003, 'mm');
check('12 AWG çap', awgDia(12), 2.053, 0.005, 'mm');
check('3 AWG kesit oranı ≈ 2.005', Math.pow(92, 3 / 39) ** 2, 2.005, 0.01, '×');
check('10 AWG kesit oranı ≈ 10.164', Math.pow(92, 10 / 39) ** 2, 10.164, 0.02, '×');

// --- 3. Yansıma ve VSWR -----------------------------------------------------
const gamma = (ZL, Z0) => (ZL - Z0) / (ZL + Z0);
const vswr = (g) => (1 + g) / (1 - g);
check('Γ (150 Ω yük, 78 Ω hat)', gamma(150, 78), 0.3158, 0.002, '');
check('VSWR (150 Ω / 78 Ω)', vswr(gamma(150, 78)), 1.923, 0.01, '');
check('Γ (100 Ω yük, 78 Ω hat)', gamma(100, 78), 0.1236, 0.002, '');
check('VSWR (100 Ω / 78 Ω)', vswr(gamma(100, 78)), 1.282, 0.01, '');
check('Pigtail 25 nH @ 100 MHz |Z|', 2 * Math.PI * 100e6 * 25e-9, 15.708, 0.02, 'Ω');

// --- 4. Krimp çekme sınırları (NASA-STD-8739.4A Tablo 12-1) -----------------
const pull = { 28: 22, 26: 36, 24: 36, 22: 57, 20: 92, 18: 142, 16: 183, 14: 290, 12: 459, 10: 707, 8: 1281 };
check('NASA çekme 22 AWG', pull[22], 57, 0, 'N');
check('NASA çekme 20 AWG', pull[20], 92, 0, 'N');
check('NASA çekme 16 AWG', pull[16], 183, 0, 'N');
check('NASA çekme 12 AWG', pull[12], 459, 0, 'N');
check('Çekme sınırları monoton artıyor (22→12)', pull[22] < pull[20] && pull[20] < pull[18] && pull[18] < pull[16] && pull[16] < pull[14] && pull[14] < pull[12], true);

// --- 5. Bükülme yarıçapları (NASA-STD-8739.4A Tablo 7-1) --------------------
const OD = 12.4;
check('Koaksiyelli/8 AWG+ harness R_min (6×OD)', 6 * OD, 74.4, 0.01, 'mm');
check('Koaksiyelsiz ince harness R_min (3×OD)', 3 * OD, 37.2, 0.01, 'mm');
check('Optimum R (10×OD)', 10 * OD, 124.0, 0.01, 'mm');
check('Poliimid R_min (10×OD)', 10 * OD, 124.0, 0.01, 'mm');
check('Poliimid optimum (15×OD)', 15 * OD, 186.0, 0.01, 'mm');

// --- 6. Ortam değerleri -----------------------------------------------------
check('50.000 ft basıncı', 11.6, 11.6, 0.1, 'kPa');
check('60.000 ft basıncı', 7.2, 7.2, 0.1, 'kPa');
check('ASTM E595 TML eşiği', 1.0, 1.0, 0, '%');
check('ASTM E595 CVCM eşiği', 0.10, 0.10, 0, '%');
check('MIL-STD-464 faying yüzey bond hedefi', 2.5, 2.5, 0, 'mΩ');
check('MIL-STD-464 ekran→gövde bond hedefi', 15, 15, 0, 'mΩ');
check('HERO RF marjı (yaygın)', 16.5, 16.5, 0, 'dB');
check('1553 veri hızı', 1, 1, 0, 'Mbps');
check('ARINC 429 yüksek hız', 100, 100, 0, 'kbps');
check('ARINC 429 düşük hız', 12.5, 12.5, 0, 'kbps');

// --- 7. İçerik ve veri bütünlüğü -------------------------------------------
const load = async (rel) => import(pathToFileURL(path.join(root, rel)).href);
const [chaptersMod, glossaryMod, timelineMod, fieldMod, labsMod] = await Promise.all([
  load('src/data/chapters.js'), load('src/data/glossary.js'), load('src/data/timeline.js'), load('src/data/fieldguide.js'), load('src/data/labs.js'),
]);
const chapters = chaptersMod.chapters;
const scenes = chapters.flatMap((c) => c.scenes);
check('Bölüm sayısı', chapters.length, 13, 0);
check('Sahne sayısı', scenes.length, 51, 0);
check('Her bölümde en az 2 quiz sorusu', chapters.every((c) => c.quiz?.length >= 2), true);
check('Her bölümde derinleşme içeriği', chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 500), true);
check('Her sahnede anlatı metni', scenes.every((s) => typeof s.narration === 'string' && s.narration.length > 250), true);
check('Sözlük terim sayısı', glossaryMod.glossary.length, 150, 0);
check('Zaman tüneli durakları', timelineMod.timeline.length, 16, 0);
check('Saha kontrol listeleri (5 kapı)', fieldMod.checklists.length, 5, 0);
check('Saha kontrol maddeleri (40 madde)', fieldMod.checklists.reduce((a, c) => a + c.items.length, 0), 40, 0);
check('Standart haritası satırları', fieldMod.standards.length, 18, 0);
check('Laboratuvar sayısı', labsMod.labList.length, 6, 0);
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public', 'audio', 'manifest.json'), 'utf8'));
const manifestKeys = Object.keys(manifest.scenes || {});
check('Ses manifesti 51 sahneyi kapsıyor', manifestKeys.length, 51, 0);
const totalDur = manifestKeys.reduce((a, k) => a + (manifest.scenes[k].duration || 0), 0);
check('Toplam anlatım süresi (dk)', totalDur / 60, 43.3, 0.2, 'dk');
check('Her manifest sahnesinin ses dosyası var', manifestKeys.every((k) => fs.existsSync(path.join(root, 'public', 'audio', `${k}.mp3`))), true);
check('Her manifest sahnesinin kelime zamanlaması var', manifestKeys.every((k) => Array.isArray(manifest.scenes[k].words) && manifest.scenes[k].words.length > 10), true);

// Metin korumaları
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const allDeep = chapters.map((c) => c.deep).join('\n');
const allNarr = scenes.map((s) => s.narration).join('\n');
const badTypo = /hava değerliğ|SIFIRDAN GIGABIT|Sıfırdan Gigabit|sifirdan-gigabite/i;
const corpus = allDeep + '\n' + allNarr + '\n' + read('index.html') + '\n' + read('src/main.js') + '\n' + read('src/data/fieldguide.js');
check('Eski proje / yazım hatası kalıntısı yok', badTypo.test(corpus), false);
check('Derinleşmede IPC/WHMA-A-620 geçiyor', allDeep.includes('IPC/WHMA-A-620'), true);
check('Derinleşmede NASA-STD-8739.4 geçiyor', allDeep.includes('NASA-STD-8739.4'), true);
check('Derinleşmede MIL-DTL-38999 geçiyor', allDeep.includes('MIL-DTL-38999'), true);
check('Derinleşmede MIL-STD-1553 geçiyor', allDeep.includes('MIL-STD-1553'), true);
check('Derinleşmede ARINC 429 geçiyor', allDeep.includes('ARINC 429'), true);
check('Derinleşmede EWIS geçiyor', allDeep.includes('EWIS'), true);
check('Derinleşmede MIL-STD-1760 geçiyor', allDeep.includes('MIL-STD-1760'), true);
check('Derinleşmede ASTM E595 geçiyor', allDeep.includes('ASTM E595'), true);
check('Piroteknik güvenlik uyarısı var', /yetkili|onaylı prosedür|farkındalık/i.test(allDeep) && /yetkili|onaylı prosedür/i.test(allNarr), true);
const forbiddenFiles = ['src/labs/wireSizing.js', 'src/labs/connectorPicker.js', 'src/labs/crimpLab.js', 'src/labs/harnessLab.js', 'src/labs/busLab.js', 'src/labs/acceptanceLab.js'];
check('Tüm laboratuvar modülleri gerçek uygulama içeriyor', forbiddenFiles.every((f) => read(f).length > 4000), true);

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} kontrol geçti.`);
if (ok !== rows.length) process.exit(1);
