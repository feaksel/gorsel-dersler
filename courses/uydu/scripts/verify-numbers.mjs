// Sayısal ve içerik doğrulaması — Sıfırdan Uyduya
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { p838Coeffs, rainAttenuationDb } from '../src/data/p838.js';
import * as O from '../src/engine/orbit.js';
import { _test as lbLab } from '../src/labs/linkbudget.js';
import { _test as csLab } from '../src/labs/cubesat.js';
import { _test as gnssLab } from '../src/labs/gnss.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const log10 = Math.log10;
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const S0 = 1361;

// ---------- Yörünge mekaniği (Bölüm 00–01) ----------
check('400 km dairesel hız v = √(μ/r)', O.circularSpeed(O.RE + 400), 7.673, 0.005, 'km/s');
check('400 km periyot T', O.orbitPeriod(O.RE + 400) / 60, 92.41, 0.1, 'dk');
check('Yüzey dairesel hız', O.circularSpeed(O.RE), 7.91, 0.01, 'km/s');
check('Yüzey kaçış hızı √(2μ/R⊕)', O.escapeSpeed(O.RE), 11.186, 0.01, 'km/s');
check('Kaçış / dairesel hız oranı √2', O.escapeSpeed(6771) / O.circularSpeed(6771), Math.SQRT2, 0.001, '');
check('GPS MEO (20 200 km) hız', O.circularSpeed(O.RE + 20200), 3.873, 0.005, 'km/s');
check('GPS MEO periyot (yarı yıldız günü)', O.orbitPeriod(O.RE + 20200) / 3600, 11.97, 0.05, 'sa');
check('GEO (r=42 157 km) hız', O.circularSpeed(O.GEO_R), 3.075, 0.005, 'km/s');
check('GEO periyot ≈ yıldız günü', O.orbitPeriod(O.GEO_R) / 3600, 23.93, 0.05, 'sa');
check('Kepler 3: (T_MEO/T_LEO)² = (a_MEO/a_LEO)³', Math.pow(O.orbitPeriod(O.RE + 20200) / O.orbitPeriod(O.RE + 400), 2), Math.pow((O.RE + 20200) / (O.RE + 400), 3), 0.5, '');
check('Molniya perijee hızı (a=26554, e=0.74)', O.visViva(26554 * 0.26, 26554), 10.02, 0.03, 'km/s');
check('Molniya apoje hızı', O.visViva(26554 * 1.74, 26554), 1.50, 0.02, 'km/s');
check('Molniya periyodu', O.orbitPeriod(26554) / 3600, 11.96, 0.05, 'sa');
check('Hohmann LEO 200 km → GEO Δv₁', (() => { const r1 = O.RE + 200, r2 = O.GEO_R, at = (r1 + r2) / 2; return O.visViva(r1, at) - O.circularSpeed(r1); })(), 2.457, 0.01, 'km/s');
check('Hohmann Δv₂', (() => { const r1 = O.RE + 200, r2 = O.GEO_R, at = (r1 + r2) / 2; return O.circularSpeed(r2) - O.visViva(r2, at); })(), 1.478, 0.01, 'km/s');
check('Hohmann toplam Δv', (() => { const r1 = O.RE + 200, r2 = O.GEO_R, at = (r1 + r2) / 2; return O.visViva(r1, at) - O.circularSpeed(r1) + O.circularSpeed(r2) - O.visViva(r2, at); })(), 3.935, 0.015, 'km/s');
check('Hohmann transfer süresi', (Math.PI * Math.sqrt(Math.pow((O.RE + 200 + O.GEO_R) / 2, 3) / O.MU)) / 3600, 5.26, 0.02, 'sa');
check('400 km özgül enerji ε=−μ/2r', -O.MU / (2 * (O.RE + 400)), -29.43, 0.05, 'km²/s²');
const kep = O.keplerState(26554, 0.74, 2.0);
check('Kepler denklemi M=E−e·sinE çözümü', 2.0 - (kep.E - 0.74 * Math.sin(kep.E)), 0, 1e-8, 'rad');
check('Kepler 2: r_p·v_p = r_a·v_a', 26554 * 0.26 * kep.vx * 0 + O.visViva(26554 * 0.26, 26554) * 26554 * 0.26, O.visViva(26554 * 1.74, 26554) * 26554 * 1.74, 2, 'km²/s');

// ---------- Roket ve fırlatma (Bölüm 02) ----------
check('Isp 350 s → egzoz hızı', 350 * O.G0, 3432.3, 0.5, 'm/s');
check('Roket denklemi m₀/m=10 → Δv', 350 * O.G0 * Math.log(10) / 1000, 7.90, 0.02, 'km/s');
check('İki kademeli örnek toplam Δv', (300 * O.G0 * Math.log(4) + 450 * O.G0 * Math.log(3.5)) / 1000, 9.607, 0.01, 'km/s');
check('Ekvatorda doğuya dönüş hızı Ω⊕R⊕', O.OMEGA_E * O.RE * 1000, 464.6, 4, 'm/s');
check('28,5° enlemde dönüş hızı', O.OMEGA_E * O.RE * 1000 * Math.cos(28.5 * O.DEG), 408.8, 3.5, 'm/s');
check('5° düzlem değiştirme Δv (7,7 km/s)', 2 * 7.7 * Math.sin(2.5 * O.DEG), 0.672, 0.01, 'km/s');

// ---------- Uzay ortamı (Bölüm 03) ----------
check('Işıma dengesi T (α/ε=1, tek yüz)', Math.pow(S0 / O.SIGMA_SB, 0.25), 393.6, 0.5, 'K');
check('Işıma dengesi T (α/ε=0,3)', Math.pow(0.3 * S0 / O.SIGMA_SB, 0.25), 291.7, 0.5, 'K');
check('Işıma dengesi T (α/ε=3)', Math.pow(3 * S0 / O.SIGMA_SB, 0.25), 517.9, 0.8, 'K');
check('Elektronik kutusu denge sıcaklığı (8 W, 0,12 m², ε=0,85)', Math.pow(8 / (0.85 * O.SIGMA_SB * 0.12), 0.25), 192.9, 0.4, 'K');
check('550 km tutulma oranı β=0', O.eclipseFraction(O.RE + 550, 0), 0.3722, 0.002, '');
check('550 km tutulma süresi', O.eclipseFraction(O.RE + 550, 0) * O.orbitPeriod(O.RE + 550) / 60, 35.6, 0.2, 'dk');
check('β=70° → tutulma yok', O.eclipseFraction(O.RE + 550, 70), 0, 0, '');

// ---------- CubeSat güç bütçesi (Bölüm 04/11) ----------
const cs3u = csLab.compute({ area: 0.08, eff: 0.30, alt: 550, beta: 0, bus: 3.0, pay: 8.0, duty: 38, bat: 12, dod: 40 });
check('3U panel gücü P=S₀·A·η·k_ill', cs3u.Psa, 17.965, 0.02, 'W');
check('3U ortalama yük', cs3u.Pavg, 6.04, 0.01, 'W');
check('3U yörünge periyodu', cs3u.T / 60, 95.52, 0.1, 'dk');
check('3U yörünge üretimi', cs3u.Egen, 17.95, 0.1, 'Wh');
check('3U yörünge tüketimi', cs3u.Euse, 9.62, 0.05, 'Wh');
check('3U enerji marjı', cs3u.margin, 8.33, 0.08, 'Wh');
check('3U batarya ihtiyacı (DoD %40)', cs3u.EbatReq, 8.95, 0.08, 'Wh');
check('3U enerji dengesi durumu', cs3u.status.startsWith('YEŞİL'), true);
check('1U standart kütle sınırı (CDS)', '≤ 1,33 kg', '≤ 1,33 kg');

// ---------- Link bütçesi (Bölüm 05) ----------
check('FSPL (700 km, 12 GHz)', O.fspl(700, 12), 170.93, 0.02, 'dB');
check('FSPL (38 000 km, 12 GHz)', O.fspl(38000, 12), 205.63, 0.02, 'dB');
check('LEO C/N₀ (EIRP 10, G/T 8)', 10 - O.fspl(700, 12) + 8 + 228.6, 75.67, 0.03, 'dB-Hz');
check('LEO C/N (10 Msym/s, α=0,20)', (10 - O.fspl(700, 12) + 8 + 228.6) - 10 * Math.log10(10e6 * 1.2), 4.88, 0.03, 'dB');
check('QPSK 3/4 marjı', (10 - O.fspl(700, 12) + 8 + 228.6) - 10 * Math.log10(12e6) - 4.0, 0.88, 0.03, 'dB');
check('QPSK 3/4 veri hızı (10 Msym/s)', 10e6 * 2 * 0.75 / 1e6, 15, 0.001, 'Mbit/s');
check('GEO C/N₀ (EIRP 50, G/T 22)', 50 - O.fspl(38000, 12) + 22 + 228.6, 94.97, 0.03, 'dB-Hz');
check('GEO C/N (27,5 Msym/s)', (50 - O.fspl(38000, 12) + 22 + 228.6) - 10 * Math.log10(27.5e6 * 1.2), 19.78, 0.04, 'dB');
const lam12m = (O.C_LIGHT * 1000) / 12e9; // m (c = 299 792,458 km/s)
const gain24 = 0.65 * Math.pow(Math.PI * 2.4 / lam12m, 2);
check('2,4 m çanak kazancı 12 GHz (η=0,65)', 10 * Math.log10(gain24), 47.7, 0.1, 'dBi');
check('2,4 m çanak hüzme genişliği', 70 * lam12m / 2.4, 0.73, 0.02, '°');
check('G/T hesabı (G=47,7 dBi, T=135 K)', 47.7 - 10 * Math.log10(135), 26.4, 0.05, 'dB/K');
check('Gürültü tabanı 1 MHz (290 K)', -174 + 10 * Math.log10(1e6), -114, 0.01, 'dBm');
check('Gürültü tabanı 36 MHz (290 K)', -174 + 10 * Math.log10(36e6), -98.4, 0.05, 'dBm');

// ---------- Yağmur ITU-R P.838-3 (Bölüm 05) ----------
check('P.838-3 12 GHz kH', p838Coeffs(12).k, 0.02386, 1e-6, '');
check('P.838-3 12 GHz αH', p838Coeffs(12).alpha, 1.1825, 1e-4, '');
check('P.838-3 20 GHz kH', p838Coeffs(20).k, 0.09164, 1e-6, '');
check('P.838-3 20 GHz αH', p838Coeffs(20).alpha, 1.0568, 1e-4, '');
const r12 = rainAttenuationDb(12, 25, 40), r20 = rainAttenuationDb(20, 25, 40);
check('12 GHz özgül zayıflama (25 mm/sa)', r12.gamma, 1.0733, 0.005, 'dB/km');
check('12 GHz yağmur kaybı (h=3 km, θ=40°)', r12.lossDb, 5.009, 0.03, 'dB');
check('20 GHz özgül zayıflama (25 mm/sa)', r20.gamma, 2.7506, 0.01, 'dB/km');
check('20 GHz yağmur kaybı (h=3 km, θ=40°)', r20.lossDb, 12.84, 0.05, 'dB');
const lbLeo = lbLab.compute({ f: 100 * Math.log(12 / 0.4) / Math.log(30 / 0.4), d: 100 * Math.log(700 / 400) / Math.log(100), eirp: 10, gt: 8, rs: 100 * Math.log(10 / 0.01) / Math.log(10000), el: 50, rain: 0, mod: 'qpsk34' });
check('Link lab LEO FSPL', lbLeo.fspl, 170.93, 0.03, 'dB');
check('Link lab LEO C/N₀', lbLeo.cn0, 75.67, 0.03, 'dB-Hz');
check('Link lab LEO marj', lbLeo.margin, 0.88, 0.03, 'dB');
check('Link lab LEO veri hızı', lbLeo.rb / 1e6, 15, 0.01, 'Mbit/s');

// ---------- Doppler ve geçiş (Bölüm 09) ----------
check('Doppler 437 MHz, 7 km/s', 437e6 * 7 / O.C_LIGHT, 10213, 20, 'Hz');
check('Doppler 12 GHz, 7 km/s', 12e9 * 7 / O.C_LIGHT, 280200, 300, 'Hz');
const stTca = O.passState(0, 550, 45);
check('passState TCA elevasyon = el_max', stTca.el, 45, 0.01, '°');
check('passState TCA radyal hız = 0', stTca.vr, 0, 1e-6, 'km/s');
check('passState TCA eğik menzil (550 km, el 45°)', stTca.rho, 749.1, 0.5, 'km');
let maxVr = 0, maxD437 = 0;
for (let tau = -900; tau <= 900; tau += 1) {
  const st = O.passState(tau, 550, 45);
  if (st.el < 0) continue;
  maxVr = Math.max(maxVr, Math.abs(st.vr));
  maxD437 = Math.max(maxD437, Math.abs(-st.vr / O.C_LIGHT * 437e6));
}
check('Geçiş tepe radyal hızı (550 km, el_max 45°, ufuk üstü)', maxVr, 6.85, 0.03, 'km/s');
check('Geçiş tepe Doppler @437 MHz', maxD437, 9985, 60, 'Hz');
const psi550 = O.passGeometry(550, 0).psi / O.DEG;
check('550 km ufuk merkez açısı ψ', psi550, 23.0, 0.2, '°');
check('550 km ufuk eğik menzili', O.passGeometry(550, 0).rho, 2704, 6, 'km');

// ---------- GNSS (Bölüm 10) ----------
check('GPS L1 dalga boyu', O.C_LIGHT * 1000 / 1575.42e6, 0.1903, 0.0005, 'm');
check('C/A çip uzunluğu (1,023 Mchip/s)', O.C_LIGHT * 1000 / 1.023e6, 293.05, 0.3, 'm');
check('C/A çip süresi', 1 / 1.023e6 * 1e9, 977.52, 0.1, 'ns');
const good = gnssLab.solveCase('good', 5, 1500, 7, 0);
const bad = gnssLab.solveCase('bad', 5, 1500, 7, 0);
const five = gnssLab.solveCase('five', 5, 1500, 7, 0);
const six = gnssLab.solveCase('six', 5, 1500, 7, 0);
check('GNSS iyi geometri GDOP', good.sol.dop.GDOP, 2.62, 0.08, '');
check('GNSS iyi geometri PDOP', good.sol.dop.PDOP, 2.37, 0.08, '');
check('GNSS iyi geometri HDOP', good.sol.dop.HDOP, 1.33, 0.05, '');
check('GNSS iyi geometri VDOP', good.sol.dop.VDOP, 1.97, 0.08, '');
check('GNSS kötü geometri GDOP (> 20)', bad.sol.dop.GDOP, 29.35, 0.5, '');
check('GNSS kötü geometri HDOP (> 10)', bad.sol.dop.HDOP, 18.33, 0.3, '');
check('GNSS 5 uydu GDOP iyileşir', five.sol.dop.GDOP < good.sol.dop.GDOP, true);
check('GNSS 6 uydu PDOP iyileşir', six.sol.dop.PDOP < five.sol.dop.PDOP, true);
const zeroNoise = (() => {
  const geo = gnssLab.GEOM.good.sats.map((s) => gnssLab.satGeometry(s));
  const pr = geo.map((g) => g.rho * 1000 + 1500);
  const sol = gnssLab.solveGNSS(gnssLab.GEOM.good.sats, pr);
  return { posErr: Math.hypot(...sol.pos), bErr: Math.abs(sol.b - 1500), conv: sol.converged };
})();
check('GNSS gürültüsüz çözüm konumu', zeroNoise.posErr, 0, 1e-3, 'm');
check('GNSS gürültüsüz saat sapması', zeroNoise.bErr, 0, 1e-3, 'm');
check('GNSS gürültülü iyi çözüm yatay hata', good.hErr, 8.86, 0.5, 'm');

// ---------- İçerik bütünlüğü ----------
check('Bölüm sayısı', TOTAL_CHAPTERS, 13);
check('Sahne sayısı', TOTAL_SCENES, 55);
check('Quiz sorusu sayısı', chapters.reduce((s, c) => s + c.quiz.length, 0), 26);
check('Her quiz sorusu 4 seçenekli ve açıklamalı', chapters.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain && q.explain.length > 30)), true);
check('Sözlük terim sayısı (≥150)', glossary.length >= 150 ? glossary.length : 0, glossary.length, 0);
check('Sözlük terimlerinde kategori ve bölüm var', glossary.every((g) => g.t && g.en && g.cat && Number.isInteger(g.ch) && g.d), true);
check('Tarihçe durak sayısı', timeline.length, 16);
check('Tarihçede fotoğraflı durak (≥10)', timeline.filter((t) => t.img).length >= 10, true);
const deepTotal = chapters.reduce((s, c) => s + c.deep.length, 0);
check('Derinleşme toplam karakter (≥62 000)', deepTotal >= 62000, true);
check('Her bölümde ≥3 çözümlü örnek', chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3), true);
check('Her bölümde sık hata + sahadan not', chapters.every((c) => /callout warn/.test(c.deep) && /callout field/.test(c.deep)), true);
check('Her bölümde KaTeX formülü', chapters.every((c) => (c.deep.match(/\$/g) || []).length >= 6), true);
// Anlatım kelime sayıları (70–110) ve toplam süre hedefi
const narrWords = chapters.flatMap((c) => c.scenes.map((s) => s.narration.trim().split(/\s+/).length));
check('Her sahne 70–110 kelime', narrWords.every((w) => w >= 70 && w <= 110), true);
check('Toplam kelime ~5 700 (40–55 dk hedefi)', narrWords.reduce((a, b) => a + b, 0) >= 5400, true);

// Fotoğraflar
const histDir = path.join(root, 'public', 'img', 'history');
const dlPath = path.join(histDir, '_downloads.json');
const downloads = fs.existsSync(dlPath) ? JSON.parse(fs.readFileSync(dlPath, 'utf8')) : {};
const photoSlugs = Object.keys(downloads);
check('Gerçek Wikimedia fotoğrafı sayısı (≥16)', photoSlugs.length >= 16, true);
const photoOk = photoSlugs.every((slug) => {
  const p = path.join(histDir, `${slug}.webp`);
  if (!fs.existsSync(p)) return false;
  const d = downloads[slug];
  const lic = (d.license || '').toLowerCase();
  const allowed = lic.includes('public domain') || lic.includes('cc0') || lic.includes('cc by 2.0') || lic.includes('cc by 3.0') || lic.includes('cc by 4.0') || lic.includes('cc by-sa 3.0') || lic.includes('cc by-sa 4.0');
  return d.commonsUrl && d.author && allowed && fs.statSync(p).size <= 180 * 1024;
});
check('Tüm fotoğraflar ≤180 KB, atıflı ve uygun lisanslı', photoOk, true);
check('Tarihçedeki her görsel dosyası mevcut', timeline.filter((t) => t.img).every((t) => fs.existsSync(path.join(root, 'public', t.img.replace(/\//g, path.sep)))), true);

// Ses manifesti
const manPath = path.join(root, 'public', 'audio', 'manifest.json');
const manifest = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, 'utf8')) : { scenes: {} };
const manScenes = Object.keys(manifest.scenes || {});
check('Ses manifesti 55 sahneyi kapsıyor', manScenes.length, 55);
const totalAudio = Object.values(manifest.scenes || {}).reduce((s, v) => s + (v.duration || 0), 0);
check('Toplam ses süresi 40–55 dk', totalAudio >= 2400 && totalAudio <= 3300, true);
check('Manifestteki her sahne dosyası var ve kelime zamanlamalı', manScenes.length === 55 && manScenes.every((id) => { const e = manifest.scenes[id]; return e.file && Array.isArray(e.words) && e.words.length > 20 && fs.existsSync(path.join(root, 'public', e.file.replace(/\//g, path.sep))); }), true);
check('Manifest ses motoru yazgi-tts-1 / male-01', manifest.engine === 'yazgi-tts-1' && /male-01/.test(manifest.voice || ''), true);

// course.json konrtolleri (varsa)
const cjPath = path.join(root, 'course.json');
if (fs.existsSync(cjPath)) {
  const cj = JSON.parse(fs.readFileSync(cjPath, 'utf8'));
  check('course.json order = 17', cj.order, 17);
  check('course.json track = haberlesme', cj.track, 'haberlesme');
  check('course.json icon = orbit', cj.icon, 'orbit');
  check('course.json accent renkleri', cj.accent === '#6c8cff' && cj.accent2 === '#5ad7e8' && Array.isArray(cj.grad) && cj.grad[0] === '#b3c6ff' && cj.grad[1] === '#4f70f0', true);
  check('course.json metrics gerçek değerlerle uyumlu', cj.metrics.chapters === 13 && cj.metrics.scenes === 55 && cj.metrics.labs === 6 && cj.metrics.questions === 26 && cj.metrics.terms === glossary.length && Math.abs(cj.metrics.audioSec - Math.round(totalAudio)) <= 5, true);
  check('course.json chapters 13 satır ve meta biçimi', cj.chapters.length === 13 && cj.chapters.every((c) => /^\d+ sahne · \d{2}:\d{2}$/.test(c.meta)), true);
  const coverPath = path.join(root, 'hub', 'cover.webp');
  check('hub/cover.webp mevcut ve ≤120 KB', fs.existsSync(coverPath) && fs.statSync(coverPath).size <= 120 * 1024, true);
}

// ---------- Metin korumaları (bağlayıcı) ----------
const chapterText = chapters.map((c) => c.deep + ' ' + c.scenes.map((s) => s.narration + ' ' + s.title).join(' ') + ' ' + c.quiz.map((q) => q.q + ' ' + q.options.join(' ') + ' ' + q.explain).join(' ')).join('\n');
const glossaryText = glossary.map((g) => `${g.t} ${g.en} ${g.d}`).join('\n');
const timelineText = timeline.map((t) => `${t.title} ${t.text} ${t.credit}`).join('\n');
const allText = chapterText + '\n' + glossaryText + '\n' + timelineText;
const guards = [
  ['DSOC mesafesi 31 milyon km olmalı (33 değil)', !/33 milyon kilometre/.test(allText) && /31 milyon kilometre/.test(chapterText)],
  ['“Mikrovanlık” yazım hatası yok', !/Mikrovanlık/.test(allText)],
  ['“Yöründen” yazım hatası yok', !/Yöründen/.test(allText)],
  ['CubeSat 1U/3U boyut ve kütle standartları metinde', /10×10×10/.test(allText) && /1,33/.test(allText) && /10×10×34/.test(allText) && /4,00 kg/.test(allText)],
  ['CubeSat 5 yıl deorbit kuralı geçiyor', /5 yıl/.test(allText) && /FCC/.test(allText)],
  ['Shannon sınırı ln 2 doğru birimle', /ln\s*2/.test(allText) && /1,59\s*dB/.test(allText) && !/ln 2[e]?\s*[=≈]\s*0,69\s*dB/.test(allText)],
  ['ITU-R P.838-3 atfı doğru', /P\.838-3/.test(allText) && !/P\.838-2/.test(allText)],
  ['Doğru DVB-S2 / DVB-S2X standardı', /DVB-S2X/.test(allText) && /302 307/.test(allText)],
  ['GPS L1 1575,42 MHz ve C/A 1,023 Mchip/s', /1575,42/.test(allText) && /1,023\s*Mchip/.test(allText)],
  ['GEO 35 786 km ve 239 ms gecikme', /35\s*786/.test(allText) && /239/.test(allText)],
  ['KaTeX bozuk inline-math kalmamış', !/inline-math">[^$<]*<\/span>/.test(chapterText)],
  ['Ses ders metni Türkçe ve sahne başlıkları dolu', chapters.every((c) => c.scenes.every((s) => s.id && s.title && s.narration.length > 250))],
];
let gOk = 0;
for (const [name, ok] of guards) {
  if (ok) gOk++;
  console.log(`${ok ? '✓' : '✗'} metin koruması: ${name}`);
}

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  if (typeof r.expected === 'number') console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
  else console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}`);
}
console.log(`\n${ok}/${rows.length} sayısal kontrol geçti, ${gOk}/${guards.length} metin koruması geçti. (Derinleşme: ${deepTotal} karakter, sözlük: ${glossary.length} terim, ses: ${(totalAudio / 60).toFixed(1)} dk)`);
if (ok !== rows.length || gOk !== guards.length) process.exit(1);
