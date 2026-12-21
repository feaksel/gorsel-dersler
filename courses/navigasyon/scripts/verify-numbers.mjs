// Sayısal doğrulama: anlatı, derinleşme ve laboratuvarlarda geçen temel örnekler
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as G from '../src/labs/geo.js';
import * as K from '../src/labs/kalman-core.js';
import * as N from '../src/labs/gnss-core.js';
import { covEllipse2d, mul, transpose, inv, eig2 } from '../src/labs/mat.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(5)) : actual, expected, unit });
};

// --- WGS-84 ve jeodezi ------------------------------------------------------
check('WGS-84 yarı büyük eksen a', G.WGS84.a, 6378137, 0, 'm');
check('WGS-84 basıklık f', G.WGS84.f, 1 / 298.257223563, 1e-12, '');
check('WGS-84 e²', G.WGS84.e2, 0.00669437999, 1e-10, '');
check('WGS-84 yarı küçük eksen b', G.WGS84.b, 6356752.314245, 0.01, 'm');

const ank = G.geodeticToEcef(39.9334, 32.8597, 890);
check('Ankara ECEF X', ank.x / 1000, 4114.446, 0.01, 'km');
check('Ankara ECEF Y', ank.y / 1000, 2657.651, 0.01, 'km');
check('Ankara ECEF Z', ank.z / 1000, 4072.889, 0.01, 'km');
check('Ankara normal yarıçapı N', ank.N / 1000, 6386.952, 0.01, 'km');
const ankInv = G.ecefToGeodetic(ank.x, ank.y, ank.z);
check('ECEF → jeodezik ters dönüşüm hatası', Math.hypot((ankInv.latDeg - 39.9334) * 111320, (ankInv.lonDeg - 32.8597) * 111320 * Math.cos(39.9334 * Math.PI / 180), ankInv.h - 890), 0, 1e-4, 'm');

const ist = G.geodeticToEcef(41.0082, 28.9784, 40);
const ned = G.ecefToNed(ist.x - ank.x, ist.y - ank.y, ist.z - ank.z, 39.9334, 32.8597);
check('Ankara→İstanbul ΔN', ned.n / 1000, 126.44, 0.05, 'km');
check('Ankara→İstanbul ΔE', ned.e / 1000, -326.27, 0.05, 'km');
check('Ankara→İstanbul ΔD (eğrilik)', ned.d / 1000, 10.45, 0.05, 'km');
check('Ankara→İstanbul yatay uzaklık', Math.hypot(ned.n, ned.e) / 1000, 349.91, 0.05, 'km');
check('Ankara→İstanbul eğik uzaklık', Math.hypot(ned.n, ned.e, ned.d) / 1000, 350.07, 0.05, 'km');
const enu = G.ecefToEnu(ist.x - ank.x, ist.y - ank.y, ist.z - ank.z, 39.9334, 32.8597);
check('NED ↔ ENU: E aynı, U = −D', Math.abs(enu.e - ned.e) + Math.abs(enu.n - ned.n) + Math.abs(enu.u + ned.d), 0, 1e-6, '');
const back = G.nedToEcef(ned.n, ned.e, ned.d, 39.9334, 32.8597);
check('NED → ECEF ters dönüşüm', Math.abs(back.dx - (ist.x - ank.x)) + Math.abs(back.dy - (ist.y - ank.y)) + Math.abs(back.dz - (ist.z - ank.z)), 0, 1e-6, 'm');

check('Rota açısı atan2(30,30)', G.courseAngle(30, 30).courseDeg, 45, 0, '°');
check('Yer hızı (30,30)', G.courseAngle(30, 30).groundSpeed, 42.426, 0.01, 'm/s');
check('Yerçekimi 45° enlem', G.gravity(45), 9.8062, 0.001, 'm/s²');
const Rb = G.bodyToNav(0, 10, 90);
check('Gövde x_b (yaw 90°, pitch 10°) doğu bileşeni', Rb[1][0], 0.9848, 0.001, '');
check('Gövde x_b düşey bileşeni (−sinθ)', Rb[2][0], -0.17365, 0.001, '');

// --- Manyetometre -----------------------------------------------------------
check('H = B·cos I (48 µT, 56°)', 48 * Math.cos(56 * Math.PI / 180), 26.84, 0.02, 'µT');
check('Z = B·sin I (48 µT, 56°)', 48 * Math.sin(56 * Math.PI / 180), 39.79, 0.02, 'µT');
check('Sapma düzeltmesi 42° − 5,5°', 42 - 5.5, 36.5, 0, '°');

// --- IMU, bias, gürültü, tamamlayıcı filtre ---------------------------------
check('1 °/h → rad/s', (Math.PI / 180) / 3600, 4.8481e-6, 1e-10, 'rad/s');
check('Dünya dönüşü °/h', G.WGS84.omega * 180 / Math.PI * 3600, 15.0411, 0.001, '°/h');
check('10 °/h bias → 1° süresi', 60 / 10, 6, 0, 'dk');
check('ARW 0,5 °/√h, 4 saat σ', 0.5 * Math.sqrt(4), 1.0, 0.001, '°');
check('Ölçek %0,1 @ 200 °/s hata', 0.001 * 200, 0.2, 0.001, '°/s');
check('1 mg ivme biası 60 s konum', 0.5 * 0.00980665 * 60 * 60, 17.65, 0.1, 'm');
check('1 mg ivme biası 1 saat konum', 0.5 * 0.00980665 * 3600 * 3600 / 1000, 63.55, 0.2, 'km');
const gb = 1 / 3600 * Math.PI / 180;
check('1 °/h gyro biası 60 s tilt konumu', 9.80665 * gb * 60 ** 3 / 6, 1.71, 0.03, 'm');
check('1 °/h gyro biası 1 saat tilt konumu', 9.80665 * gb * 3600 ** 3 / 6 / 1000, 369.7, 2, 'km');
check('Altı konum: bias (9,82 + (−9,79))/2', (9.82 + (-9.79)) / 2, 0.015, 0.0001, 'm/s²');
const alpha = 0.98, dt = 0.01;
const tau = alpha * dt / (1 - alpha), fc = 1 / (2 * Math.PI * tau);
check('Tamamlayıcı filtre τ (α=0,98, Δt=0,01)', tau, 0.49, 0.001, 's');
check('Tamamlayıcı filtre f_c', fc, 0.3248, 0.001, 'Hz');
const hLow = (f) => { const w = 2 * Math.PI * f * dt; return (1 - alpha) / Math.sqrt(1 + alpha * alpha - 2 * alpha * Math.cos(w)); };
check('Tamamlayıcı filtre |H_lp| @ 0,1 Hz', hLow(0.1), 0.955, 0.005, '');
check('Tamamlayıcı filtre |H_lp| @ 1 Hz', hLow(1), 0.306, 0.005, '');
const tau95 = 0.95 * dt / 0.05;
check('α=0,95 iken τ', tau95, 0.19, 0.001, 's');
check('α=0,95 iken f_c', 1 / (2 * Math.PI * tau95), 0.8377, 0.005, 'Hz');

// --- GNSS -------------------------------------------------------------------
check('L1 dalga boyu', N.wavelength(N.GNSS.fL1), 0.19029, 0.0001, 'm');
check('L2 dalga boyu', N.wavelength(N.GNSS.fL2), 0.24421, 0.0001, 'm');
check('L5 dalga boyu', N.wavelength(N.GNSS.fL5), 0.25483, 0.0001, 'm');
check('C/A çip uzunluğu', N.GNSS.c / N.GNSS.caChipRate, 293.05, 0.01, 'm');
check('299 792,458 m → 1 ms', N.metersToMs(299792.458), 1, 1e-9, 'ms');
check('1 ms → km', N.GNSS.c * 1e-3 / 1000, 299.792, 0.001, 'km');
check('1 µs → m', N.GNSS.c * 1e-6, 299.792, 0.001, 'm');
const aOrb = 26560e3;
check('GPS yörünge periyodu', 2 * Math.PI * Math.sqrt(aOrb ** 3 / G.WGS84.mu), 43078, 30, 's');
check('GPS yörünge hızı', Math.sqrt(G.WGS84.mu / aOrb) / 1000, 3.874, 0.01, 'km/s');
check('C/A kod tekrarı (1023 çip)', 1023 / N.GNSS.caChipRate, 0.001, 0.00001, 's');
check('İyonosferden arındırma (ρ1=110, ρ5=117,94)', (N.GNSS.fL1 ** 2 * 110 - N.GNSS.fL5 ** 2 * (100 + 10 * (N.GNSS.fL1 / N.GNSS.fL5) ** 2)) / (N.GNSS.fL1 ** 2 - N.GNSS.fL5 ** 2), 100, 0.05, 'm');
const Hs = N.geometryMatrix([[1000, 0, 0], [0, 1000, 0], [0, 0, 1000], [-700, -700, 700]], [0, 0, 0]);
const dps = N.dopFromH(Hs, 5);
check('Örnek geometri HDOP', dps.hdop, 1.464, 0.01, '');
check('Örnek geometri VDOP', dps.vdop, 1.592, 0.01, '');
check('Örnek geometri PDOP', dps.pdop, 2.163, 0.01, '');
check('Örnek geometri TDOP', dps.tdop, 0.897, 0.01, '');
check('Örnek geometri GDOP', dps.gdop, 2.342, 0.01, '');
check('σ_h = 5 m × HDOP', 5 * dps.hdop, 7.32, 0.05, 'm');
const sats = [N.satPosFromAzEl(30, 50), N.satPosFromAzEl(150, 45), N.satPosFromAzEl(250, 40), N.satPosFromAzEl(320, 35)];
const truePos = [12, -8, 3], trueBias = 150;
const ranges = N.trueRanges(sats, truePos, trueBias);
const sol = N.trilaterate(sats, ranges);
check('Trilaterasyon çözüm hatası', Math.hypot(...sol.pos.map((v, i) => v - truePos[i])), 0, 1e-4, 'm');
check('Trilaterasyon saat sapması', sol.bias, 150, 0.01, 'm');
check('Trilaterasyon iterasyon sayısı', sol.iter <= 6, true);
check('RTK 10 km doğruluk', 1 + 1e-6 * 10000 * 100, 2, 0, 'cm');
check('RTK 20 km doğruluk', 1 + 1e-6 * 20000 * 100, 3, 0, 'cm');

// --- Kalman, olasılık, EKF --------------------------------------------------
const k1 = K.kalman1dUpdate(0, 100, 10, 4);
check('1B Kalman K', k1.K, 0.961538, 1e-5, '');
check('1B Kalman x̂', k1.x, 9.615385, 1e-4, 'm');
check('1B Kalman P', k1.P, 3.846154, 1e-4, 'm²');
check('1B Kalman yenilik S', k1.S, 104, 0, 'm²');
check('1B Kalman NIS', k1.nis, 0.961538, 1e-5, '');
const ss1 = K.kalman1dSteadyState(0.01, 4);
check('Kararlı hâl P∞ (Q=0,01,R=4)', ss1.P, 0.19506, 1e-4, 'm²');
check('Kararlı hâl K∞ (Q=0,01,R=4)', ss1.K, 0.04877, 1e-4, '');
const ss2 = K.kalman1dSteadyState(0.2, 4);
check('Kararlı hâl P∞ (Q=0,2,R=4)', ss2.P, 0.8, 1e-4, 'm²');
check('Kararlı hâl K∞ (Q=0,2,R=4)', ss2.K, 0.2, 1e-4, '');
const ss3 = K.kalman1dSteadyState(0.01, 16);
check('Kararlı hâl P∞ (Q=0,01,R=16)', ss3.P, 0.39503, 1e-4, 'm²');
check('Kararlı hâl K∞ (Q=0,01,R=16)', ss3.K, 0.02469, 1e-4, '');
check('2B 1σ elips olasılığı', 1 - Math.exp(-0.5), 0.39347, 0.0001, '');
check('%95 elips ölçeği', Math.sqrt(5.991), 2.447, 0.002, '');
const Pcov = [[100, 48], [48, 64]];
const ce = covEllipse2d(Pcov);
check('Kovaryans öz değeri λ1', ce.l1, 133.26, 0.05, 'm²');
check('Kovaryans öz değeri λ2', ce.l2, 30.74, 0.05, 'm²');
check('Elips yarı büyük ekseni a', ce.a, 11.544, 0.01, 'm');
check('Elips yarı küçük ekseni b', ce.b, 5.544, 0.01, 'm');
check('Elips açısı', ce.angle * 180 / Math.PI, 34.72, 0.05, '°');
check('Kovaryans korelasyonu ρ', 48 / (10 * 8), 0.6, 0, '');
const ex = [10, 20, 2, 1], Px = [[4, 0, 0, 0], [0, 4, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
const pr = K.ekf2dPredict(ex, Px, 1, 0.5);
check('EKF tahmin x_px', pr.x[0], 12, 1e-9, 'm');
check('EKF tahmin P_xx', pr.P[0][0], 5.16667, 1e-4, 'm²');
check('EKF tahmin P_xvx', pr.P[0][2], 1.25, 1e-4, '');
const up = K.ekf2dUpdate(pr.x, pr.P, [12.5, 20.8], [[4, 0], [0, 4]]);
check('EKF güncelleme x_px', up.x[0], 12.2818, 0.001, 'm');
check('EKF güncelleme x_vy', up.x[3], 0.9727, 0.001, 'm/s');
check('EKF K[0][0]', up.K[0][0], 0.5636, 0.001, '');
check('EKF K[2][0]', up.K[2][0], 0.13636, 0.001, '');
check('EKF NIS', up.nis, 0.031636, 0.0005, '');
const baroAlt = 44330 * (1 - Math.pow(1003.25 / 1013.25, 1 / 5.255));
check('Barometre 10 hPa düşüş ≈ yükseklik', baroAlt, 83.59, 0.3, 'm');
const pOut = 4 + 0.5 * 1000 / 3;
check('10 s kesinti konum varyansı', pOut, 170.67, 0.1, 'm²');
const kOut = pOut / (pOut + 4);
check('Kesinti sonrası kazanç', kOut, 0.9771, 0.001, '');
check('Kesinti sonrası varyans', (1 - kOut) * pOut, 3.91, 0.05, 'm²');
check('Matris tersi A·A⁻¹ = I', (() => { const A = [[4, 1, 2], [1, 3, 0], [2, 0, 5]]; const I = mul(A, inv(A)); return Math.abs(I[0][0] - 1) + Math.abs(I[1][0]) + Math.abs(I[2][2] - 1); })(), 0, 1e-9, '');
check('İki Gauss çarpımı bilgi formu', 1 / (1 / 100 + 1 / 4), 3.846154, 1e-4, 'm²');
const qyaw = [Math.cos(Math.PI / 4), 0, 0, Math.sin(Math.PI / 4)];
check('Yaw 90° kuaterniyon q_z', qyaw[3], 0.707107, 1e-5, '');
check('Otonom araç RSS hata bütçesi', Math.sqrt(2 ** 2 + 5 ** 2 + 3 ** 2 + 4 ** 2), 7.348, 0.01, 'cm');
check('Denizaltı INS + akustik birleşik σ', 1 / Math.sqrt(1 / (463 * 463) + 1 / (200 * 200)), 183.6, 1, 'm');

// --- Veri bütünlüğü ---------------------------------------------------------
const chDir = path.join(root, 'src', 'data', 'chapters');
const chapterFiles = fs.readdirSync(chDir).filter((f) => /^ch\d+\.js$/.test(f)).sort();
const chapters = [];
for (const f of chapterFiles) {
  const txt = fs.readFileSync(path.join(chDir, f), 'utf8');
  chapters.push(txt);
}
const sceneIds = [...chapters.flatMap((txt) => [...txt.matchAll(/id: '(ch\d+-s\d+)'/g)].map((m) => m[1]))];
check('Bölüm sayısı', chapterFiles.length, 13);
check('Sahne sayısı', sceneIds.length, 54);
const quizCount = chapters.reduce((s, txt) => s + (txt.match(/^\s+q: '/gm) || []).length, 0);
check('Quiz sorusu sayısı', quizCount, 26);
const normJs = fs.readFileSync(path.join(root, 'src', 'data', 'chapters').replace(/chapters$/, 'glossary.js'), 'utf8');
const glossCount = (normJs.match(/\{ t: '/g) || []).length;
check('Sözlük terim sayısı ≥ 150', glossCount >= 150, true, 0, `${glossCount} terim`);
const deepDir = path.join(root, 'src', 'data', 'deep');
let deepChars = 0, workedTotal = 0, warnTotal = 0, fieldTotal = 0, deepFiles = 0;
for (const f of fs.readdirSync(deepDir).filter((x) => /^ch\d+\.js$/.test(x))) {
  const s = fs.readFileSync(path.join(deepDir, f), 'utf8');
  const a = s.indexOf('String.raw`'), b = s.lastIndexOf('`;');
  if (a < 0 || b < 0) continue;
  deepFiles++;
  const body = s.slice(a + 11, b);
  deepChars += body.length;
  workedTotal += (body.match(/class="worked"/g) || []).length;
  warnTotal += (body.match(/callout warn/g) || []).length;
  fieldTotal += (body.match(/callout field/g) || []).length;
}
check('Derinleşme dosyası sayısı', deepFiles, 13);
check('Derinleşme toplam karakter ≥ 62.000', deepChars >= 62000, true, 0, `${deepChars} karakter`);
check('Her bölümde en az 3 çözümlü örnek', workedTotal >= 39, true, 0, `${workedTotal} örnek`);
check('Her bölümde sık yapılan hata kutusu', warnTotal >= 13, true, 0, `${warnTotal}`);
check('Her bölümde sahadan not kutusu', fieldTotal >= 13, true, 0, `${fieldTotal}`);
const tlTxt = fs.readFileSync(path.join(root, 'src', 'data', 'timeline.js'), 'utf8');
const tlItems = (tlTxt.match(/year: '/g) || []).length;
const tlImgs = [...tlTxt.matchAll(/img: '(img\/history\/[^']+)'/g)].map((m) => m[1]);
check('Tarihçe durak sayısı 15–16', tlItems >= 15 && tlItems <= 16, true, 0, `${tlItems} durak`);
check('Tarihçe fotoğrafı olan durak sayısı ≥ 14', tlImgs.length >= 14, true, 0, `${tlImgs.length}`);
const missingImgs = tlImgs.filter((rel) => !fs.existsSync(path.join(root, 'public', rel)));
check('Tüm tarihçe görselleri diskte', missingImgs.length, 0, 0, missingImgs.join(','));
const photoCount = fs.readdirSync(path.join(root, 'public', 'img', 'history')).filter((f) => f.endsWith('.webp')).length;
check('Wikimedia fotoğrafı sayısı ≥ 15', photoCount >= 15, true, 0, `${photoCount} fotoğraf`);
const tooBig = fs.readdirSync(path.join(root, 'public', 'img', 'history')).filter((f) => f.endsWith('.webp') && fs.statSync(path.join(root, 'public', 'img', 'history', f)).size > 180 * 1024);
check('Fotoğraflar ≤ 180 KB', tooBig.length, 0, 0, tooBig.join(','));
// Anlatım: sahne başına kelime ve toplam
const narration = JSON.parse(fs.readFileSync(path.join(root, 'script', 'narration.json'), 'utf8'));
const words = narration.map((s) => s.text.trim().split(/\s+/).length);
const totalWords = words.reduce((a, b) => a + b, 0);
check('Anlatım sahne sayısı', narration.length, 54);
check('Anlatım toplam kelime 5300–6000', totalWords >= 5300 && totalWords <= 6000, true, 0, `${totalWords} kelime`);
check('Sahne başına min kelime ≥ 70', Math.min(...words) >= 70, true, 0, `min ${Math.min(...words)}`);
check('Sahne başına max kelime ≤ 135', Math.max(...words) <= 135, true, 0, `max ${Math.max(...words)}`);

// Metin korumaları (geçmişte yakalanan hataların geri dönmediğini doğrula)
let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal/veri kontrolü geçti.`);

const guards = [
  ['src/data/chapters/ch06.js', /20 200 kilometre|1,023 milyon/, false, 'GPS yörünge/sayıları yazıyla ve doğru okunmalı (anlatımda 20 200 kilometre yok)'],
  ['src/chapters/ch09.js', /0,0235/, false, 'Q=0,01 R=16 kararlı hâl kazancı 0,0247 olmalı (0,0235 yok)'],
  ['src/data/chapters/ch03.js', /yaklaşık bir g yerçekimi ivmesi okur/, true, 'Durgun ivmeölçer yaklaşık +1 g okur ifadesi korunmalı'],
  ['src/data/deep/ch04.js', /Allan sapması standart sapma değildir/, true, 'Allan varyansı/sapması standart sapma değildir ifadesi korunmalı'],
  ['src/data/chapters/ch09.js', /sihirli bir formül değil/, true, 'Kalman sezgisi (sihir değil) korunmalı'],
  ['src/data/chapters/ch08.js', /%39/, true, '2B 1σ elips olasılığı %39,3 doğru olmalı'],
  ['src/data/chapters/ch07.js', /1 cm \+ 1 ppm|bir santimetre artı baz uzunluğunun milyonda biri/, true, 'RTK 1 cm + 1 ppm kuralı korunmalı'],
  ['src/data/chapters/ch10.js', /Jacob|doğrusallaştır/i, true, 'EKF doğrusallaştırma anlatımı korunmalı'],
  ['src/data/chapters/ch11.js', /ZUPT|faktör grafi/i, true, 'Füzyon bölümü ZUPT/faktör grafiğini kapsamalı'],
  ['src/data/chapters/ch00.js', /Pusuladan Kalman'a|Kalman/, true, 'Açılış bölümü Kalman bağlantısını kurmalı'],
  ['src/data/labs.js', /Koordinat Dönüştürücü[\s\S]*Gyro Entegrasyonu & Drift[\s\S]*Tamamlayıcı Filtre[\s\S]*1B Kalman & Ayar Tezgâhı[\s\S]*EKF Konum & Yönelim[\s\S]*GNSS DOP & Trilaterasyon/, true, 'Altı laboratuvar adı ve sırası korunmalı'],
  ['src/data/glossary.js', /lorem ipsum|TODO|placeholder/i, false, 'Sözlükte yer tutucu metin olmamalı'],
];
let gOk = 0;
for (const [file, re, expect, msg] of guards) {
  const txt = fs.readFileSync(path.join(root, file), 'utf8');
  const clean = expect ? re.test(txt) : !re.test(txt);
  if (clean) gOk++;
  console.log(`${clean ? '✓' : '✗'} metin koruması: ${msg}`);
}
console.log(`${gOk}/${guards.length} metin koruması geçti.`);
if (ok !== rows.length || gOk !== guards.length) process.exit(1);
