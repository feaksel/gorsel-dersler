// Sayısal doğrulama: anlatı, derinleşme ve laboratuvarlarda geçen temel radar örnekleri
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import { chapters } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';

const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const log10 = Math.log10;
const C = 299792458;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(3)) : actual, expected, unit });
};

// --- Veri bütünlüğü ---------------------------------------------------------
check('Bölüm sayısı', chapters.length, 12, 0, '');
const totalScenes = chapters.reduce((a, c) => a + c.scenes.length, 0);
check('Sahne sayısı', totalScenes, 52, 0, '');
check('Her bölümde 2 quiz', chapters.every((c) => Array.isArray(c.quiz) && c.quiz.length === 2), true, 0, '');
check('Her bölümde derinleşme', chapters.every((c) => typeof c.deep === 'string' && c.deep.length > 1200), true, 0, '');
check('Laboratuvar sayısı', labList.length, 6, 0, '');
check('Sözlük terim sayısı ≥ 100', glossary.length >= 100, true, 0, `${glossary.length}`);
check('Tarihçe durak sayısı', timeline.length, 14, 0, '');
check('Sahne id’leri tekil', new Set(chapters.flatMap((c) => c.scenes.map((s) => s.id))).size, 52, 0, '');

// --- Bölüm 01: dalga, desibel, anten ---------------------------------------
check('λ(9,5 GHz)', C / 9.5e9 * 100, 3.156, 0.005, 'cm');
check('λ(3 GHz)', C / 3e9 * 100, 10, 0.01, 'cm');
check('Desibel 10 dB − 3 dB ≈ 5×', Math.pow(10, 7 / 10), 5.01, 0.02, '×');
check('kTB 10 MHz @290K', -174 + 10 * log10(10e6), -104, 0.01, 'dBm');
check('Gürültü (10 MHz, NF 3 dB)', -174 + 10 * log10(10e6) + 3, -101, 0.01, 'dBm');
const Aphys = Math.PI * 1 * 1;
const Ae = 0.6 * Aphys;
check('Etkin alan (D=2 m çanak, η=0,60)', Ae, 1.885, 0.002, 'm²');
check('Kazanç (D=2 m, 3 GHz)', 10 * log10((4 * Math.PI * Ae) / 0.1 ** 2), 33.74, 0.05, 'dBi');
check('Hüzme 70·λ/D (3 GHz, D=2 m)', 70 * 0.1 / 2, 3.5, 0.001, '°');
check('Uzak alan 2D²/λ (X-bandı 9,5 GHz, D=2 m)', 2 * 4 / (C / 9.5e9), 253.4, 0.5, 'm');
check('Uzak alan 2D²/λ (3 GHz, D=2 m)', 2 * 4 / 0.1, 80, 0.01, 'm');

// --- Bölüm 02: radar denklemi, RKA, bütçe ---------------------------------
const lambdaX = C / 9.5e9;
const ptDbm = 80, G = 40, sigma = 5, Rm = 50000, B = 10e6, nf = 3, loss = 8;
const prDbm = ptDbm + 2 * G + 10 * log10(lambdaX ** 2) + 10 * log10(sigma) - 10 * log10((4 * Math.PI) ** 3) - 40 * log10(Rm);
check('Pr (X-bandı örnek, 50 km)', prDbm, -83.97, 0.05, 'dBm');
const snr = prDbm - loss - (-174 + 10 * log10(B) + nf);
check('SNR (50 km, L=8, F=3)', snr, 9.03, 0.05, 'dB');
check('R_max (eşik 13 dB)', 50 * Math.pow(10, (snr - 13) / 40), 39.8, 0.05, 'km');
check('2× menzil için güç', 2 ** 4, 16, 0.001, '×');
check('2× çap (G∝D²): G² çarpanı', 2 ** 4, 16, 0.001, '×');
check('4 darbe koherent kazanç', 10 * log10(4), 6.02, 0.01, 'dB');
check('Köşe reflektör σ (a=0,5 m, λ=3 cm)', 4 * Math.PI * 0.5 ** 4 / (3 * 0.03 ** 2), 290.9, 0.2, 'm²');

// --- Bölüm 03: darbe, çözünürlük, PRF --------------------------------------
check('ΔR (10 MHz)', C / (2 * 10e6), 14.99, 0.02, 'm');
check('ΔR (1 µs darbe)', C * 1e-6 / 2, 149.9, 0.05, 'm');
check('ΔR (10 µs darbe)', C * 10e-6 / 2, 1499, 0.5, 'm');
check('R_belirsiz (PRF 10 kHz)', C / (2 * 10000) / 1000, 14.99, 0.02, 'km');
check('R_belirsiz (PRF 4 kHz)', C / (2 * 4000) / 1000, 37.47, 0.05, 'km');
check('R_belirsiz (PRF 1 kHz)', C / (2 * 1000) / 1000, 149.9, 0.1, 'km');
check('BT (10 MHz × 100 µs)', 10e6 * 100e-6, 1000, 0, '');
check('Sıkıştırma kazancı (BT=1000)', 10 * log10(1000), 30, 0.001, 'dB');

// --- Bölüm 04: Doppler, MTI, CFAR ------------------------------------------
check('f_D (X-bandı, 30 m/s)', 2 * 30 / lambdaX, 1901, 2, 'Hz');
check('f_D (X-bandı, 60 m/s)', 2 * 60 / lambdaX, 3803, 3, 'Hz');
check('f_D (X-bandı, 300 m/s)', 2 * 300 / lambdaX, 19010, 20, 'Hz');
check('f_D (S-bandı, 30 m/s)', 2 * 30 / 0.1, 600, 0.01, 'Hz');
check('v_unamb (X-bandı, PRF 10 kHz)', lambdaX * 10000 / 4, 78.9, 0.2, 'm/s');
check('İlk kör hız (X-bandı, PRF 8 kHz)', lambdaX * 8000 / 2, 126.3, 0.3, 'm/s');
const alpha16 = 16 * (Math.pow(1e-6, -1 / 16) - 1);
check('CA-CFAR α (N=16, Pfa=1e-6)', alpha16, 21.94, 0.05, '');
check('CA-CFAR α dB', 10 * log10(alpha16), 13.41, 0.05, 'dB');
check('Hız çözünürlüğü (CPI 10 ms, X-bandı)', lambdaX / (2 * 0.01), 1.58, 0.02, 'm/s');

// --- Bölüm 05–06: dizi, AESA, GaN, ısı -------------------------------------
check('Dizi kazancı N=16', 10 * log10(16), 12.04, 0.01, 'dB');
check('S-bandı dizi N (1 m², λ/2)', 4 * 1 * 1 / 0.1 ** 2, 400, 0.001, '');
check('Hüzme 0,886λ/L (S-bandı 1 m)', 0.886 * 0.1 / 1 * 180 / Math.PI, 5.08, 0.05, '°');
check('Tepe güç 400×10 W', 400 * 10 / 1000, 4, 0, 'kW');
check('Ortalama RF (D=%10)', 4000 * 0.10, 400, 0, 'W');
check('DC giriş (η=%35)', 400 / 0.35, 1142.9, 0.5, 'W');
check('Atık ısı', 400 / 0.35 - 400, 742.9, 0.5, 'W');
check('%5 modül kaybı', 10 * log10(0.95), -0.223, 0.005, 'dB');
check('%10 modül kaybı', 10 * log10(0.90), -0.458, 0.005, 'dB');
check('%30 modül kaybı', 10 * log10(0.70), -1.549, 0.005, 'dB');
check('Tarama kaybı 60°', 10 * log10(Math.cos(Math.PI / 3)), -3.01, 0.01, 'dB');
check('Menzil kaybı %5 arıza', Math.pow(10, 10 * log10(0.95) / 40), 0.987, 0.002, '×');

// --- Bölüm 07: ufuk, çok yollu girişim -------------------------------------
const horizon = (hr, ht, k = 4.12) => k * (Math.sqrt(hr) + Math.sqrt(ht));
check('Radar ufku (30 m + 10 m)', horizon(30, 10), 35.59, 0.05, 'km');
check('Gemi kendi ufku (30 m)', horizon(30, 0), 22.57, 0.03, 'km');
check('Radar ufku (30 m + 10 km)', horizon(30, 10000), 434.6, 0.5, 'km');
check('Radar ufku (30 m + 100 m)', horizon(30, 100), 63.77, 0.05, 'km');
check('Geometrik ufuk (30 m + 10 m, k=3,57)', horizon(30, 10, 3.57), 30.84, 0.05, 'km');
check('36 NM → km', 36 * 1.852, 66.67, 0.02, 'km');

// --- Bölüm 09/10/11: SAR, tasarım -------------------------------------------------
check('SAR ideal yan açı çözünürlüğü D=1 m → D/2', 1 / 2, 0.5, 0.001, 'm');
check('SAR menzil çözünürlüğü B=100 MHz', C / (2 * 100e6), 1.499, 0.002, 'm');
check("RCS'te 6 dB → menzil çarpanı", Math.pow(10, 6 / 40), 1.413, 0.002, '×');
check('40 km / 50 km SNR kazancı', 40 * log10(50 / 40), 3.876, 0.01, 'dB');

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal kontrol geçti.`);

// İçerik metinlerinde geçmişte yakalanan hatalı ifadelerin geri dönmediğini doğrula
const guards = [
  ['src/chapters/ch02.js', /470 m²/, 'köşe reflektör 291 m² olmalı'],
  ['src/data/deep/ch02.js', /470 \(teorik|470 m²/, 'köşe reflektör 291 m² olmalı'],
  ['src/chapters/ch02.js', /√N\?/, 'entegrasyon kazancı +10logN olmalı'],
  ['src/data/chapters/ch08.js', /Bin dokuz yüz on sekiz/, '2018 → iki bin on sekiz'],
  ['src/data/chapters/ch09.js', /Bin dokuz yüz yirmi beş/, '2025 → iki bin yirmi beş'],
  ['src/data/chapters/ch07.js', /MenziI/, 'Menzil yazımı'],
  ['src/data/glossary.js', /dörmeyen|Hacim\/suüstü/, 'dönmeyen / suüstü yazımı'],
  ['src/data/deep/ch02.js', /39\{,\}7/, 'menzil sonucu 39,8 km olmalı'],
  ['src/data/chapters/ch08.js', /yüz otuz kilometre/, 'CENK 400-N menzil ifadesi kontrolü'],
  ['src/data/chapters/ch02.js', /kazanç artar, ancak hüzme genişler/, 'sabit açıklıkta frekans-kazanç ilişkisi doğru olmalı'],
  ['src/data/deep/ch02.js', /kazancı da artırdığından/, 'sabit açıklıkta düşük frekans kazancı düşürür'],
  ['src/data/deep/ch01.js', /daha dar kazançlı/, 'düşük frekans aynı açıklıkta daha düşük kazanç verir'],
  ['src/data/chapters/ch03.js', /yüz kat sıkışır/, 'BT=1000 → bin kat sıkışır'],
  ['src/chapters/ch03.js', /100× sıkışır/, 'BT=1000 → 1000× sıkışır'],
  ['src/data/chapters/ch04.js', /kör hızları seyreltir/, 'kör hızları PRF staggering seyreltir'],
  ['src/data/deep/ch04.js', /kör hızları seyreltir/, 'çok gecikmeli süzgeç sıfırları kaydırmaz'],
  ['src/data/deep/ch08.js', /hedef İHA/, 'TUSAŞ ŞİMŞEK hedef uçağı olmalı'],
  ['src/data/timeline.js', /hedef İHA/, 'TUSAŞ ŞİMŞEK hedef uçağı olmalı'],
  ['src/data/deep/ch08.js', /monotonda/, 'monopulse (tek darbe) yazımı'],
  ['src/chapters/ch11.js', /δ_az ≈ λ \/ \(2·L_s\)/, 'SAR doğrusal çözünürlük R·λ/(2L_s) olmalı'],
];
let gOk = 0;
for (const [file, re, msg] of guards) {
  const txt = fs.readFileSync(file, 'utf8');
  const clean = !re.test(txt);
  if (clean) gOk++;
  console.log(`${clean ? '✓' : '✗'} metin koruması: ${msg}`);
}
console.log(`${gOk}/${guards.length} metin koruması geçti.`);
if (ok !== rows.length || gOk !== guards.length) process.exit(1);
