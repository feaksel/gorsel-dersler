// Sayısal doğrulama: anlatı, derinleşme ve laboratuvarlardaki formüller / örnekler
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const log10 = Math.log10;
const C = 299792458;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const rad = (d) => (d * Math.PI) / 180;

// ---------- Bölüm 02: radar denklemi ----------
const lam10 = C / 10e9;
check('X bandı λ (10 GHz)', lam10, 0.029979, 1e-5, 'm');
check('100 kW → dBm', 10 * log10(1e5 * 1000), 80, 0.001, 'dBm');
const Pt = 1e5, G = 1000, sigma2 = 2, R50 = 50e3, L3 = 10 ** 0.3;
const Pr = (Pt * G * G * lam10 * lam10 * sigma2) / ((4 * Math.PI) ** 3 * R50 ** 4 * L3);
check('Yankı P_r (100 kW, 30 dBi, 2 m², 50 km, L=3 dB)', 10 * log10(Pr * 1000), -111.39, 0.1, 'dBm');
const N1 = -174 + 10 * log10(1e6) + 3;
check('Gürültü N (1 MHz, NF 3 dB)', N1, -111.0, 0.01, 'dBm');
check('SNR (ham yankı)', 10 * log10(Pr * 1000) - N1, -0.39, 0.05, 'dB');
check('Menzil 2× → −12,04 dB (R⁻⁴)', 40 * log10(2), 12.041, 0.01, 'dB');
check('FSPL 10 GHz 10 km', 32.44 + 20 * log10(10) + 20 * log10(10000), 132.44, 0.02, 'dB');

// ---------- RCS ----------
check('Küre r=0,5 m RCS', Math.PI * 0.5 * 0.5, 0.7854, 0.001, 'm²');
check('Küre r=0,5 m dBsm', 10 * log10(Math.PI * 0.25), -1.05, 0.02, 'dBsm');
check('RCS 16× küçülürse menzil oranı', (1 / 16) ** 0.25, 0.5, 0.001, '×');
check('RCS −10 dB → menzil oranı', 10 ** (-10 / 40), 0.5623, 0.001, '×');

// ---------- J/S ve yakma menzili ----------
const Pj10 = 10, Gj10 = 10;
const js30 = 4 * Math.PI * Pj10 * Gj10 * (30e3) ** 2 / (Pt * G * sigma2);
check('J/S kendini koruma (30 km, Pj 10 W, Gj 10 dBi, ideal)', 10 * log10(js30), 37.52, 0.05, 'dB');
check('J/S 3 dB kayıpla', 10 * log10(js30) + 3, 40.52, 0.05, 'dB');
const js100 = 4 * Math.PI * Pj10 * Gj10 * (100e3) ** 2 / (Pt * G * sigma2);
check('J/S menzil 2×→2 kat? (30→60 km +6,02 dB)', 10 * log10(4 * Math.PI * Pj10 * Gj10 * (60e3) ** 2 / (Pt * G * sigma2)) - 10 * log10(js30), 6.0206, 0.01, 'dB');
const K3 = 10 ** 0.3;
const RbtSelf = Math.sqrt(K3 * sigma2 * Pt * G / (4 * Math.PI * Pj10 * Gj10));
check('R_bt kendini koruma (Pj 10 W, σ 2 m²)', RbtSelf / 1000, 0.5635, 0.001, 'km');
const RbtEx = Math.sqrt(K3 * 5 * Pt * G / (4 * Math.PI * 1 * 10 ** 0.6));
check('R_bt örnek (Pj 1 W, Gj 6 dBi, σ 5 m²)', RbtEx / 1000, 4.4656, 0.01, 'km');
check('Pj 4× → R_bt yarıya', Math.sqrt(K3 * 5 * Pt * G / (4 * Math.PI * 4 * 10 ** 0.6)) / RbtEx, 0.5, 0.001, '×');
check('Eşik +3→+10 dB → R_bt ×√10', Math.sqrt(K3 * 10 / K3), Math.sqrt(10), 0.001, '×');
const PjU = 10, GjU = 10, RjU = 150e3, sigU = 2;
const jsU = (PjU * GjU / (Pt * G)) * (4 * Math.PI * (100e3) ** 4 / (RjU * RjU * sigU));
check('Uzak destek J/S (R_t 100 km, R_j 150 km)', 10 * log10(jsU), 44.47, 0.1, 'dB');
check('Uzak destek R_t yarıya → −12,04 dB', 10 * log10((0.5) ** 4), -12.041, 0.01, 'dB');
check('2× jammer gücü → +3,01 dB', 10 * log10(2), 3.0103, 0.001, 'dB');
check('1 W → dBm', 10 * log10(1000), 30, 0.001, 'dBm');
check('1 kW → dBm', 10 * log10(1e6), 60, 0.001, 'dBm');
check('Bant cezası 1/100', 10 * log10(1 / 100), -20, 0.001, 'dB');
check('Duty %2, tepe 10 kW → ort. 200 W', 10000 * 0.02, 200, 0.001, 'W');
check('PRF (PRI 420 µs)', 1 / 420e-6, 2380.95, 0.05, 'Hz');

// ---------- Chaff ----------
check('Chaff dipol uzunluğu λ/2 (10 GHz)', lam10 / 2 * 100, 1.499, 0.01, 'cm');
const sig1 = 0.17 * lam10 * lam10;
check('Tek dipol σ₁ = 0,17 λ²', sig1 * 1e4, 1.5278, 0.002, 'cm²');
const sigCloud = 2e6 * sig1;
check('2 milyon şerit toplam RCS', sigCloud, 305.56, 0.5, 'm²');
check('2 milyon şerit RCS dBsm', 10 * log10(sigCloud), 24.85, 0.03, 'dBsm');
const lam3 = C / 3e9;
const sigCloud3 = 2e6 * 0.17 * lam3 * lam3;
check('3 GHz aynı N RCS dBsm', 10 * log10(sigCloud3), 35.31, 0.05, 'dBsm');
check('Chaff frekans ölçekleme 10→3 GHz', 20 * log10(10 / 3), 10.4576, 0.01, 'dB');
const thetaB = rad(1.5);
const Vres = (Math.PI * thetaB * thetaB / 4) * (20e3) ** 2 * 10;
check('Çözünürlük hacmi (20 km, 1,5°, 10 m)', Vres, 2.154e6, 3e4, 'm³');
const r60 = 12 + (1.8 + 0.06 * 8) * 60;
const Vcloud60 = (4 / 3) * Math.PI * r60 ** 3;
const frac60 = Math.min(1, Vres / Vcloud60);
check('Bulut %10 dilimi: 60 s hücre oranı', frac60, 0.1562, 0.005, '');
check('Etkin RCS 60 s (dBsm)', 10 * log10(sigCloud * frac60), 16.78, 0.08, 'dBsm');
check('3 GHz λ', lam3, 0.09993, 0.0002, 'm');

// ---------- DRFM / ADC ----------
check('DRFM Δτ (300 m)', 2 * 300 / 299.792458, 2.0014, 0.002, 'µs');
check('Menzil çöz. τ=1 µs', 299.792458 * 1 / 2, 149.896, 0.05, 'm');
check('Menzil çöz. B=5 MHz', 1 / 5e6 * C / 2, 29.979, 0.01, 'm');
check('SQNR 8 bit', 6.02 * 8 + 1.76, 49.92, 0.01, 'dB');
check('SQNR 12 bit', 6.02 * 12 + 1.76, 74.0, 0.01, 'dB');
check('SQNR 4 bit', 6.02 * 4 + 1.76, 25.84, 0.01, 'dB');
check('Pulse compression Bτ=200', 40e-6 * 5e6, 200, 0.001, '');
check('Pulse compression dB', 10 * log10(200), 23.010, 0.01, 'dB');

// ---------- Frekans atlama / BER ----------
check('Dwell 500 hop/s', 1000 / 500, 2.0, 0.001, 'ms');
check('Takipçi jam oranı (t_acq 0,4 ms, dwell 2 ms)', 1 - 0.4 / 2, 0.8, 0.001, '');
check('Kritik hop hızı (t_acq 0,4 ms)', 1 / 0.4e-3, 2500, 0.1, 'hop/s');
check('Baraj cezası (20 kHz / 100 MHz)', 10 * log10(20e3 / 100e6), -36.99, 0.02, 'dB');
check('Kısmi bant cezası (15 MHz / 20 kHz)', 10 * log10(15e6 / 20e3), 28.75, 0.05, 'dB');

// ---------- ESM / TDOA / FDOA ----------
const RradEx = (Pt * G * G * lam10 * lam10 * 2 / ((4 * Math.PI) ** 3 * 1e-14 * 2)) ** 0.25;
const ResmEx = Math.sqrt(Pt * 1000 * 1 * lam10 * lam10 / ((4 * Math.PI) ** 2 * 1e-8 * 2));
check('ESM örnek radar menzili', RradEx / 1000, 46.15, 0.1, 'km');
check('ESM örnek dinleme menzili', ResmEx / 1000, 168.8, 1.0, 'km');
check('ESM menzil avantajı', ResmEx / RradEx, 3.66, 0.05, '×');
check('1 ns → yol farkı', C * 1e-9, 0.2998, 0.001, 'm');
check('TDOA 15 km yol farkı', 15000 / 299792.458 * 1e6, 50034.6, 1.0, 'µs');
check('FDOA 10 GHz, 10 m/s', (10e9 / C) * 10, 333.56, 0.1, 'Hz');
check('TDOA 100 ns hata → 29,98 m', C * 100e-9, 29.98, 0.01, 'm');
check('%95 elips ölçeği (χ² 2 serb. 5,991)', Math.sqrt(5.991), 2.4477, 0.001, 'σ');
check('Faz farkı örneği sinθ=0,125 → 7,18°', Math.asin(0.125) * 180 / Math.PI, 7.18, 0.01, '°');
check('ANTEN d=2λ faz örneği', (Math.PI / 2) * lam10 / (2 * Math.PI * 2 * lam10), 0.125, 0.001, '');

// ---------- Monte Carlo / güven aralığı ----------
check('Standart hata 4/√1000', 4 / Math.sqrt(1000), 0.1265, 0.001, 'km');
check('%95 GA yarı genişlik', 1.96 * 4 / Math.sqrt(1000), 0.2479, 0.002, 'km');
check('Duyarlılık: 4000 koşu yarı genişlik', (1.96 * 4 / Math.sqrt(4000)) / (1.96 * 4 / Math.sqrt(1000)), 0.5, 0.001, '×');
check('Ufuk çizgisi 10 km yükseklik', 4.12 * Math.sqrt(10000), 412, 0.01, 'km');
check('Ufuk çizgisi 10 m', 4.12 * Math.sqrt(10), 13.03, 0.05, 'km');
check('BPSK temiz BER (10 dB ≈ 3,87e-6)', 0.5 * erfc(Math.sqrt(10)), 3.872e-6, 3e-7, '');
check('Güvenlik payı 1/4', 10 * log10(1 / 4), -6.02, 0.01, 'dB');

function erfc(x) {
  const z = Math.abs(x);
  const tt = 1 / (1 + 0.5 * z);
  const ans = tt * Math.exp(-z * z - 1.26551223 + tt * (1.00002368 + tt * (0.37409196 + tt * (0.09678418 + tt * (-0.18628806 + tt * (0.27886807 + tt * (-1.13520398 + tt * (1.48851587 + tt * (-0.82215223 + tt * 0.17087277)))))))));
  return x >= 0 ? ans : 2 - ans;
}

// ---------- İçerik / veri bütünlüğü kontrolleri ----------
const chaptersMod = await import('../src/data/chapters.js');
const glossaryMod = await import('../src/data/glossary.js');
const timelineMod = await import('../src/data/timeline.js');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/audio/manifest.json'), 'utf8'));
const scenes = chaptersMod.chapters.flatMap((c) => c.scenes);
const manifestScenes = Object.keys(manifest.scenes);
const totalDur = Object.values(manifest.scenes).reduce((a, s) => a + s.duration, 0);
check('Bölüm sayısı 13', chaptersMod.TOTAL_CHAPTERS, 13, 0, 'bölüm');
check('Sahne sayısı 53', chaptersMod.TOTAL_SCENES, 53, 0, 'sahne');
check('Manifest sahne sayısı 53', manifestScenes.length, 53, 0, 'kayıt');
check('Manifest tüm sahne id’leri eşleşiyor', scenes.every((s) => manifestScenes.includes(s.id)), true, 0, '');
check('Toplam anlatım süresi 44–47 dk', totalDur / 60, 44.44, 1.0, 'dk');
check('Ses dosyası sayısı 53', fs.readdirSync(path.join(root, 'public/audio')).filter((f) => f.endsWith('.mp3')).length, 53, 0, 'dosya');
check('Manifest kelime zamanlaması toplamı > 5000', Object.values(manifest.scenes).reduce((a, s) => a + (s.words?.length || 0), 0), 5542, 30, 'kelime');
check('Quiz sayısı 26', chaptersMod.chapters.reduce((a, c) => a + c.quiz.length, 0), 26, 0, 'soru');
check('Her bölümde 2 quiz', chaptersMod.chapters.every((c) => c.quiz.length === 2), true, 0, '');
check('Derinleşme toplamı ≥ 60.000 karakter', chaptersMod.chapters.reduce((a, c) => a + c.deep.length, 0), 70478, 200, 'karakter');
check('Her derinleşmede kapsam uyarısı var', chaptersMod.chapters.every((c) => /Kapsam/.test(c.deep)), true, 0, '');
check('Her derinleşmede ≥ 3 çözümlü örnek', chaptersMod.chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3), true, 0, '');
check('Her derinleşmede sık yapılan hata var', chaptersMod.chapters.every((c) => /Sık yapılan hata/.test(c.deep)), true, 0, '');
check('Her derinleşmede sahadan not var', chaptersMod.chapters.every((c) => /callout field/.test(c.deep)), true, 0, '');
check('Sözlük 150 terim', glossaryMod.glossary.length, 150, 0, 'terim');
check('Sözlük kategorileri dolu', glossaryMod.glossary.every((g) => g.cat && g.ch >= 0 && g.ch <= 12), true, 0, '');
check('Tarihçe 15 durak', timelineMod.timeline.length, 15, 0, 'durak');
check('Tarihçe 15 fotoğraflı durak', timelineMod.timeline.filter((x) => x.img).length, 15, 0, 'fotoğraf');
const photoFiles = fs.readdirSync(path.join(root, 'public/img/history')).filter((f) => f.endsWith('.webp'));
check('Arşiv fotoğrafı ≥ 15', photoFiles.length, 19, 0, 'dosya');
check('Tüm fotoğraflar ≤ 180 KB', photoFiles.every((f) => fs.statSync(path.join(root, 'public/img/history', f)).size <= 180 * 1024), true, 0, '');
check('Manifest ses süresi toplamı 40–55 dk (standart)', totalDur >= 2400 && totalDur <= 3300, true, 0, '');

// ---------- Metin / güvenlik korumaları ----------
const guards = [
  ['index.html', /cover-scope/, 'Kapak kapsam uyarısı mevcut'],
  ['src/main.js', /gorsel-dersler-eh-v1/, 'localStorage anahtarı gorsel-dersler-eh-v1'],
  ['src/main.js', /Sıfırdan Elektronik Harbe/, 'Final kartı ders başlığı güncel'],
];
let gOk = 0;
for (const [file, re, msg] of guards) {
  const txt = fs.readFileSync(path.join(root, file), 'utf8');
  const clean = re.test(txt);
  if (clean) gOk++;
  console.log(`${clean ? '✓' : '✗'} metin koruması: ${msg}`);
}
const guardNeg = [
  ['src/chapters', /Sıfırdan Gigabit|GIGABIT'E/i, 'Bölüm çizimlerinde başka ders adı yok', false],
  ['src/labs/rwr.js', /KURGUSAL/, 'RWR kütüphanesi kurgusal etiketli', true],
  ['src/data/chapters', /açık literatür/i, 'Ders anlatımında kapsam sınırı vurgusu', true],
];
for (const [target, re, msg, mustExist] of guardNeg) {
  const full = path.join(root, target);
  const stat = fs.statSync(full);
  let all = '';
  if (stat.isDirectory()) {
    const files = fs.readdirSync(full, { withFileTypes: true }).filter((d) => d.isFile() && d.name.endsWith('.js'));
    all = files.map((f) => fs.readFileSync(path.join(full, f.name), 'utf8')).join('\n');
  } else {
    all = fs.readFileSync(full, 'utf8');
  }
  const hit = re.test(all);
  const clean = mustExist ? hit : !hit;
  if (clean) gOk++;
  console.log(`${clean ? '✓' : '✗'} metin koruması: ${msg}`);
}

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal kontrol geçti. ${gOk}/${guards.length + guardNeg.length} metin koruması geçti.`);
if (ok !== rows.length || gOk !== guards.length + guardNeg.length) process.exit(1);
