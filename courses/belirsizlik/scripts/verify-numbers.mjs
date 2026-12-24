// Sayısal doğrulama & veri bütünlüğü kontrolleri (≥ 50 kontrol)
// Çalıştırma: npm run verify
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';
import { erf, normCdf, covEigen } from '../src/chapters/helpers.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const near = (a, b, tol = 0.05) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.05, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};

// 1) Bölüm 01: 1B Gauss 68–95–99,7 & RMS / MAE / PE / Bias etkisi
check('1B ±1σ kapsaması', (normCdf(1) - normCdf(-1)) * 100, 68.2689, 0.01, '%');
check('1B ±2σ kapsaması', (normCdf(2) - normCdf(-2)) * 100, 95.4500, 0.01, '%');
check('1B ±3σ kapsaması', (normCdf(3) - normCdf(-3)) * 100, 99.7300, 0.01, '%');
check('1B MAE/σ = √(2/π)', Math.sqrt(2 / Math.PI), 0.7979, 0.001);
check('1B 3σ = 3×30 m', 3 * 30, 90, 0, 'm');
check('RMS(bias=6, σ=2.5)', Math.hypot(6, 2.5), 6.5, 0.01, 'm');
check('Bias +1,5σ iken ±3σ sağ taşma', (1 - normCdf(1.5)) * 100, 6.68, 0.05, '%');
check('Kuantizasyon Δ=1 m → 1/√12', 1 / Math.sqrt(12), 0.2887, 0.001, 'm');

// 2) Bölüm 02: 1B menzil ve menzil kapısı
const c = 299792458;
check('1 ns gidiş-dönüş → 0,15 m', (c * 1e-9) / 2, 0.1499, 0.001, 'm');
check('ΔR (B = 10 MHz)', c / (2 * 10e6), 14.99, 0.05, 'm');
check('ΔR (B = 15 MHz)', c / (2 * 15e6), 9.99, 0.05, 'm');
check('σ_R (ΔR=15 m, SNR=20 dB)', 15 / Math.sqrt(2 * 100), 1.0607, 0.01, 'm');
check('±1σ kapı kaçırma olasılığı', (1 - erf(1 / Math.SQRT2)) * 100, 31.73, 0.02, '%');
check('±2σ kapı kaçırma olasılığı', (1 - erf(2 / Math.SQRT2)) * 100, 4.55, 0.02, '%');

// 3) Bölüm 03: 2B & 3B χ² olasılıkları, CEP, DRMS, R95, Özdeğerler
check('2B dairesel 1σ = 1−e^(−0.5)', (1 - Math.exp(-0.5)) * 100, 39.3469, 0.01, '%');
check('2B dairesel 2σ = 1−e^(−2)', (1 - Math.exp(-2)) * 100, 86.4665, 0.01, '%');
check('2B dairesel 3σ = 1−e^(−4.5)', (1 - Math.exp(-4.5)) * 100, 98.8891, 0.01, '%');
check('2B %99,73 ölçeği √(−2 ln 0.0027)', Math.sqrt(-2 * Math.log(0.0027)), 3.4394, 0.005, 'σ');
check('CEP50 çarpanı √(2 ln 2)', Math.sqrt(2 * Math.log(2)), 1.1774, 0.001, 'σ');
check('DRMS çarpanı √2', Math.SQRT2, 1.4142, 0.001, 'σ');
check('R95 çarpanı √(−2 ln 0.05)', Math.sqrt(-2 * Math.log(0.05)), 2.4477, 0.001, 'σ');
check('CEP(σ=20 m)', Math.sqrt(2 * Math.log(2)) * 20, 23.548, 0.05, 'm');
const eig = covEigen(40, 30, 0.6);
check('Özdeğer büyük eksen σ₁ (40,30,0.6)', eig.a1, 45.283, 0.05, 'm');
check('Özdeğer küçük eksen σ₂ (40,30,0.6)', eig.a2, 21.200, 0.05, 'm');
check('Elips açısı φ (40,30,0.6)', (eig.angle * 180) / Math.PI, 32.04, 0.1, '°');
// 3B χ²_3 (erf(k/√2) − √(2/π)·k·e^(−k²/2))
const p3d = (k) => (erf(k / Math.SQRT2) - Math.sqrt(2 / Math.PI) * k * Math.exp(-0.5 * k * k)) * 100;
check('3B küresel 1σ kapsaması', p3d(1), 19.8748, 0.02, '%');
check('3B küresel 3σ kapsaması', p3d(3), 97.0709, 0.02, '%');

// 4) Bölüm 04: RSS, Baskın Hata ve Ortak Hata İptali
check('RSS(30, 25)', Math.hypot(30, 25), 39.051, 0.05, 'm');
check('RSS(100, 15)', Math.hypot(100, 15), 101.119, 0.05, 'm');
check('Baskın hata varyans payı 100²/(100²+15²)', (10000 / 10225) * 100, 97.80, 0.05, '%');
check('Ortak hata iptali (σ=40, ρ=0.85)', Math.sqrt(2 * 1600 * (1 - 0.85)), 21.909, 0.05, 'm');
check('Ortak hata iptali (σ=50, ρ=0.80)', Math.sqrt(2 * 2500 * (1 - 0.80)), 31.623, 0.05, 'm');

// 5) Bölüm 05–06: Açısal dönüşüm, çapraz menzil, AESA cos(θ), 4/3 ufuk
check('1 rad = 57,2958°', 180 / Math.PI, 57.2958, 0.005, '°');
check('1° = 17,4533 mrad', (Math.PI / 180) * 1000, 17.4533, 0.005, 'mrad');
check('Çapraz menzil (60 km × 2 mrad)', 60 * 2, 120, 0, 'm');
check('Monopulse 2°, k_m=1.6, 16 dB', ((2 * Math.PI / 180) * 1000) / (1.6 * Math.sqrt(2 * Math.pow(10, 1.6))), 2.445, 0.02, 'mrad');
check('AESA 60° hüzme çarpanı 1/cos(60°)', 1 / Math.cos(Math.PI / 3), 2.0, 0.001, '×');
check('4/3 radyo ufku (h₁=25 m, h₂=0 m)', 4.12 * Math.sqrt(25), 20.6, 0.05, 'km');
check('4/3 radyo ufku (h₁=36 m, h₂=100 m)', 4.12 * (Math.sqrt(36) + Math.sqrt(100)), 65.92, 0.1, 'km');

// 6) Bölüm 07–08: INS sürüklenmesi, veri yaşı, hız türevi, Kalman güncelleme
check('INS ½·b_a·t² (1 mg, 100 s)', 0.5 * 0.00981 * 100 * 100, 49.05, 0.05, 'm');
check('Manevra ½·a·τ² (2g, 3 s)', 0.5 * 19.62 * 9, 88.29, 0.05, 'm');
check('Ham türev hız hatası (σ=30 m, Δt=0.5 s)', (Math.SQRT2 * 30) / 0.5, 84.853, 0.05, 'm/s');
check('Ham türev hız hatası (σ=20 m, Δt=0.5 s)', (Math.SQRT2 * 20) / 0.5, 56.569, 0.05, 'm/s');
check('Kalman 1B güncelleme σ⁺ (40, 30 m)', Math.sqrt((1 - 1600 / 2500) * 1600), 24.0, 0.01, 'm');

// 7) Bölüm 09–12: Devir-teslim, Wilson %95, Üstten alta bütçe, Uçtan uca zincir
check('Devir-teslim 3σ (120 m @ 8 km)', 3 * (120 / 8000) * (180 / Math.PI), 2.578, 0.02, '°');
const z = 1.959964;
const wilson20Lo = (1 + (z * z) / 40 - z * Math.sqrt((z * z) / 1600)) / (1 + (z * z) / 20);
check('Wilson %95 alt sınır (20/20)', wilson20Lo * 100, 83.89, 0.1, '%');
check('Üstten alta %50 varyans (100 m)', Math.sqrt(5000), 70.71, 0.05, 'm');
check('Uçtan uca zincir RSS (60,35,45 m)', Math.hypot(60, 35, 45), 82.765, 0.05, 'm');
check('Uçtan uca 3σ @ 10 km → derece', (3 * Math.hypot(60, 35, 45) / 10000) * (180 / Math.PI), 1.4226, 0.01, '°');
check('Saha testi RMS (bias=18, s=4)', Math.hypot(18, 4), 18.439, 0.02, 'm');

// 8) İçerik & Veri Bütünlüğü Kontrolleri
const totalDeepChars = chapters.reduce((a, c) => a + (c.deep || '').length, 0);
const totalQuiz = chapters.reduce((a, c) => a + (c.quiz || []).length, 0);
const imgDir = path.join(root, 'public', 'img', 'history');
const webps = fs.existsSync(imgDir) ? fs.readdirSync(imgDir).filter((f) => f.endsWith('.webp')) : [];

check('Bölüm sayısı = 13', TOTAL_CHAPTERS, 13, 0);
check('Sahne sayısı = 52', TOTAL_SCENES, 52, 0);
check('Laboratuvar sayısı = 6', labList.length, 6, 0);
check('Quiz sorusu = 26', totalQuiz, 26, 0);
check('KaTeX derinleşme ≥ 65 000 karakter', totalDeepChars >= 65000, true);
check('Sözlük ≥ 135 terim', glossary.length >= 135, true);
check('Tarihçe = 16 durak', timeline.length, 16, 0);
check('Gerçek arşiv fotoğrafı ≥ 14 WebP', webps.length >= 14, true);

// Hiçbir özel/gizli platform veya kurum adı sızmadığını kontrol et
const allFiles = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && e.name !== 'node_modules' && e.name !== 'dist') walk(p);
    else if (/\.(js|html|md|json)$/.test(e.name)) allFiles.push(p);
  }
}
walk(path.join(root, 'src'));
const telecomLeftover = allFiles.filter((f) => /sifirdan-gigabite|SIFIRDAN GIGABIT/i.test(fs.readFileSync(f, 'utf8')));
check('Şablon kalıntısı yok (telecom/gigabit)', telecomLeftover.length, 0, 0);

let okCount = 0;
for (const r of rows) {
  if (r.pass) okCount++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${okCount}/${rows.length} kontrol geçti. (Derinleşme: ${totalDeepChars.toLocaleString('tr-TR')} krk, Sözlük: ${glossary.length}, Fotoğraf: ${webps.length})`);
if (okCount !== rows.length) process.exit(1);
