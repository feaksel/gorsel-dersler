// Sayısal doğrulama: formüller, lab çekirdeği, içerik bütünlüğü ve metin korumaları
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as I from '../src/labs/imgproc.js';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary, glossaryCategories } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';
import cheatsheet from '../src/data/cheatsheet.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rows = [];
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const checkTrue = (name, cond, detail = '') => rows.push({ pass: !!cond, name, actual: cond ? '✓' : `✗ ${detail}`, expected: true });

// ---------------------------------------------------------------------------
// 1) FFT, DFT, Otsu, histogram eşitleme
// ---------------------------------------------------------------------------
{
  const w = 16, h = 16, re = new Float64Array(w * h), im = new Float64Array(w * h), orig = [];
  for (let i = 0; i < w * h; i++) { re[i] = Math.sin(i * 0.3) + (i % 7); orig.push(re[i]); }
  I.fft2d(re, im, w, h, false); I.fft2d(re, im, w, h, true);
  let err = 0; for (let i = 0; i < re.length; i++) err = Math.max(err, Math.abs(re[i] - orig[i]), Math.abs(im[i]));
  check('FFT → IFFT yuvarlama hatası', err, 0, 1e-9);
  const f = [1, 2, 3, 4], r = Float64Array.from(f), im2 = new Float64Array(4);
  I.fft2d(r, im2, 2, 2, false);
  check('2×2 DFT DC bileşeni', r[0], 10, 1e-9);
  check('2×2 DFT F[0,1]', r[1], -2, 1e-9);
  check('2×2 DFT F[1,0]', r[2], -4, 1e-9);
  check('2×2 DFT F[1,1]', r[3], 0, 1e-9);
  const g = new Float32Array([1, 1, 1, 2, 2, 6, 6, 6, 6, 6]);
  const o = I.otsuThreshold(g);
  check('Otsu eşiği (örnek histogram)', o.threshold, 2, 0);
  check('Otsu sınıflar arası varyans', o.variance, 5.29, 1e-6);
  check('Otsu μ₀', o.mu0, 1.4, 1e-6);
  check('Otsu μ₁', o.mu1, 6, 1e-6);
  const hh = new Float64Array(256); [50, 50, 80, 120, 120, 120, 200, 250].forEach((v) => hh[v]++);
  const lut = I.equalizeLut(hh, 8, 256);
  check('Eşitleme LUT 50→64', lut[50], 64, 0);
  check('Eşitleme LUT 80→96', lut[80], 96, 0);
  check('Eşitleme LUT 120→191', lut[120], 191, 0);
  check('Eşitleme LUT 200→223', lut[200], 223, 0);
  check('Eşitleme LUT 250→255', lut[250], 255, 0);
  const eq = I.equalizeLut(hh, 8, 256); check('Eşitleme son değeri 255', eq[250], 255, 0);
}

// ---------------------------------------------------------------------------
// 2) Uzamsal filtreler, morfoloji, kenar, Hough
// ---------------------------------------------------------------------------
{
  check('Gauss 3×3 toplamı', I.kernelSum(I.gaussKernel(3, 1)), 1, 1e-9);
  check('Gauss 5×5 toplamı', I.kernelSum(I.gaussKernel(5, 1.4)), 1, 1e-9);
  const img = new Float32Array([10, 20, 30, 40, 50, 60, 70, 80, 90]);
  check('Sobel Gx rampa merkezinde', I.sobelChannel(img, 3, 3).gx[4], 80, 1e-9);
  const med = I.medianChannel(new Float32Array([10, 10, 10, 10, 255, 10, 10, 10, 10]), 3, 3, 3);
  check('Medyan 255 tuz pikselini siler', med[4], 10, 0);
  const W = 64, H = 64, sq = new Float32Array(W * H);
  for (let y = 12; y < 52; y++) for (let x = 12; x < 52; x++) sq[y * W + x] = 200;
  const can = I.cannyChannel(sq, W, H, { sigma: 1.2, low: 20, high: 60 });
  let ec = 0; for (const v of can.edges) ec += v;
  checkTrue('Canny kare kenarlarını bulur', ec > 120 && ec < 400, `${ec} piksel`);
  const hg = I.houghFromEdges(can.edges, W, H);
  const peaks = I.houghPeaks(hg, { threshold: 20, maxLines: 8 });
  const hasHoriz = peaks.some((p) => Math.abs(p.theta * 180 / Math.PI) < 2 && (Math.abs(p.rho - 12) < 1.5 || Math.abs(p.rho - 51) < 1.5));
  const hasVert = peaks.some((p) => Math.abs(p.theta * 180 / Math.PI - 90) < 2 && (Math.abs(p.rho - 12) < 1.5 || Math.abs(p.rho - 51) < 1.5));
  checkTrue('Hough kare doğrularını bulur (ρ=12/51, θ=0/90°)', hasHoriz && hasVert, JSON.stringify(peaks.slice(0, 4).map((p) => [p.theta * 180 / Math.PI, p.rho])));
  // Morfoloji
  const mask = new Uint8Array(64 * 64);
  for (let y = 16; y < 48; y++) for (let x = 16; x < 48; x++) mask[y * 64 + x] = 1;
  const B = I.makeSE('square', 3);
  const dil = I.dilateMask(mask, 64, 64, B), eroC = I.erodeMask(mask.map((v) => (v ? 0 : 1)), 64, 64, B);
  let dual = true;
  for (let y = 1; y < 63; y++) for (let x = 1; x < 63; x++) { const i = y * 64 + x; if ((dil[i] ? 0 : 1) !== eroC[i]) dual = false; }
  checkTrue('Morfolojik dualite (A⊕B)ᶜ = Aᶜ⊖B̂', dual);
  const disk = new Uint8Array(64 * 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if ((x - 32) ** 2 + (y - 32) ** 2 <= 14 * 14) disk[y * 64 + x] = 1;
  const dt = I.distanceTransform(disk, 64, 64);
  check('Uzaklık dönüşümü disk merkezi ≈ yarıçap', dt[32 * 64 + 32], 14, 1.2);
  const sk = I.skeletonMask(mask, 64, 64); let skc = 0, mc = 0; for (let i = 0; i < 64 * 64; i++) { skc += sk[i]; mc += mask[i]; }
  checkTrue('İskelet kareden çok daha ince', skc > 0 && skc < mc * 0.25, `${skc}/${mc}`);
  // Otsu sentetik hücrelerde iki sınıf ayırır
  const sc = I.syntheticCells(96, 96, { specks: 6, holes: 3, touching: true, seed: 5 });
  const o2 = I.otsuThreshold(sc);
  checkTrue('Otsu sentetik hücre eşiği 40–180 arasında', o2.threshold > 40 && o2.threshold < 180, `${o2.threshold}`);
}

// ---------------------------------------------------------------------------
// 3) SAR, speckle, PSLR
// ---------------------------------------------------------------------------
{
  const c = 299792458;
  check('Menzil çözünürlüğü c/(2B), B=100 MHz', c / (2 * 100e6), 1.499, 0.001, 'm (c=299.792.458 m/s)');
  check('Yer menzili çözünürlüğü θ=30°', c / (2 * 100e6) / Math.sin(Math.PI / 6), 2.9979, 0.002, 'm');
  check('Azimut çözünürlüğü D/2, D=4 m', 4 / 2, 2.0, 0, 'm');
  check('İdeal sinc PSLR', 20 * Math.log10(0.2172336282), -13.26, 0.02, 'dB');
  const raw = I.sarGenerateRaw({ n: 128, B: 60, D: 8 });
  const foc = I.sarFocus(raw);
  const tg = raw.params.targets[0];
  let best = { v: -1, x: 0, y: 0 };
  for (let y = Math.round(tg.r) - 5; y <= Math.round(tg.r) + 5; y++) for (let x = Math.round(tg.a) - 5; x <= Math.round(tg.a) + 5; x++) { const v = foc.mag[y * 128 + x]; if (v > best.v) best = { v, x, y }; }
  checkTrue('SAR eşleşen filtre hedefi odaklar', best.v > 0.85 && best.x === Math.round(tg.a) && best.y === Math.round(tg.r), JSON.stringify(best));
  const prof = []; for (let dy = -40; dy <= 40; dy++) prof.push(foc.mag[((best.y + dy + 128) % 128) * 128 + best.x]);
  const meas = I.measurePSLR(prof);
  checkTrue('SAR menzil PSLR ölçümü −16…−9 dB', meas.pslrDb > -16 && meas.pslrDb < -9, `${meas.pslrDb.toFixed(2)} dB`);
  check('C-bandı λ = c/5,405 GHz', 299792458 / 5.405e9 * 100, 5.546, 0.02, 'cm');
  check('InSAR 2π faz = λ/2 (C-bandı)', (299792458 / 5.405e9) / 2 * 100, 2.773, 0.01, 'cm');
  check('Speckle L=4 için σ/μ = 1/√L', 1 / Math.sqrt(4), 0.5, 1e-9);
  const sp = I.synthSpeckle({ w: 160, h: 160, looks: 4, seed: 5 });
  const e = I.enlOfRegion(sp.img, 160, 4, 4, 60, 60);
  checkTrue('Sentetik 4-bakış benek ENL ≈ 4 (3–5.2)', e.enl > 3 && e.enl < 5.2, `${e.enl.toFixed(2)}`);
  const boxF = I.speckleFilter(sp.img, 160, 160, { filter: 'boxcar', looks: 4, win: 5 });
  const eBox = I.enlOfRegion(boxF, 160, 4, 4, 60, 60);
  checkTrue('Kutu filtre homojen bölgede ENL’yi artırır', eBox.enl > e.enl * 1.5, `${e.enl.toFixed(1)} → ${eBox.enl.toFixed(1)}`);
  // Küçük örnekte Wiener kazancı
  const wH = (h, k) => h / (h * h + k);
  check('Wiener kazancı H=0,5 K=0,01', wH(0.5, 0.01), 1.923, 0.002);
  check('Wiener kazancı H=0,1 K=0,01', wH(0.1, 0.01), 5.0, 0.001);
  check('Wiener kazancı H=0,02 K=0,01', wH(0.02, 0.01), 1.923, 0.003);
}

// ---------------------------------------------------------------------------
// 4) Renk, irade, uzaklık, derin öğrenme, tıp, uydu
// ---------------------------------------------------------------------------
{
  const enc = (L) => (L <= 0.0031308 ? 12.92 * L : 1.055 * Math.pow(L, 1 / 2.4) - 0.055);
  const dec = (C) => (C <= 0.04045 ? C / 12.92 : Math.pow((C + 0.055) / 1.055, 2.4));
  check('sRGB kodlama L=0,2 → C', enc(0.2), 0.4846, 0.001);
  check('sRGB çözme C=0.4846 → L', dec(0.4846), 0.2, 0.001);
  check('YCbCr kırmızı (255,0,0) Y', 0.299 * 255, 76.245, 0.01);
  check('YCbCr kırmızı Cb', 128 - 0.168736 * 255, 84.972, 0.02);
  check('YCbCr kırmızı Cr (kırpılmamış)', 128 + 0.5 * 255, 255.5, 0.01);
  // RGB→HSV (230,80,120)
  const R = 230 / 255, G = 80 / 255, B = 120 / 255;
  const mx = Math.max(R, G, B), mn = Math.min(R, G, B), d = mx - mn;
  let H = 60 * ((((G - B) / d) % 6 + 6) % 6);
  check('HSV (230,80,120) ton H', H, 343.96, 0.1, '°');
  check('HSV (230,80,120) doygunluk S', d / mx, 0.652, 0.002);
  check('HSV (230,80,120) değer V', mx, 0.902, 0.002);
  const lin = (c) => Math.pow((c / 255 + 0.055) / 1.055, 2.4);
  const Ylin = 0.2126 * lin(128) + 0.7152 * lin(128) + 0.0722 * lin(128);
  check('Orta gri 128 → Lab L*', 116 * Math.cbrt(Ylin) - 16, 53.6, 0.2);
  check('NDVI (NIR 0.48, R 0.08)', (0.48 - 0.08) / (0.48 + 0.08), 0.7143, 0.001);
  check('Wien 300 K tepe dalga boyu', 2898 / 300, 9.66, 0.01, 'µm');
  check('Wien 310 K tepe dalga boyu', 2898 / 310, 9.348, 0.01, 'µm');
  check('Stefan–Boltzmann 340/300 oranı', Math.pow(340 / 300, 4), 1.6498, 0.002);
  check('Hounsfield µ=0,24 → HU', 1000 * (0.24 - 0.2) / 0.2, 200, 1e-6);
  check('Hounsfield hava µ=0 → HU', 1000 * (0 - 0.2) / 0.2, -1000, 0);
  check('MRI piksel boyutu FOV 24 cm / 256', 24 / 256 * 10, 0.9375, 1e-6, 'mm');
  check('MRI Δk = 1/FOV', 1 / 24, 0.041667, 1e-5, 'cm⁻¹');
  check('CNN çıktı 224, K7 S2 P3 → 112', Math.floor((224 + 6 - 7) / 2) + 1, 112, 0);
  check('Conv 3→16, 7×7 parametre', (49 * 3 + 1) * 64, 9472, 0);
  check('Tam bağlantılı 64×64×3→16 parametre', (64 * 64 * 3 + 1) * 16, 196624, 0);
  check('Conv / FC parametre oranı', 196624 / ((9 * 3 + 1) * 16), 438.89, 0.1);
  check('Dice (TP80 FP10 FN20)', (2 * 80) / (160 + 10 + 20), 0.8421, 0.001);
  check('IoU (TP80 FP10 FN20)', 80 / 110, 0.7273, 0.001);
  check('Satır tarayıcı piksel boyutu 80mm/4096', 80 / 4096, 0.019531, 1e-5, 'mm');
  check('Satır tarayıcı veri hızı 60k×4096', (60000 * 4096) / 1e6, 245.76, 0.01, 'MB/s');
  // Bellek
  check('12 MP RGB 24 bit ham boyut', 4000 * 3000 * 3 / 1e6, 36, 0);
  check('12 MP 12 bit Bayer ham boyut', 4000 * 3000 * 1.5 / 1e6, 18, 0);
  check('Tam kare sensör 36mm/6000px Nyquist', 1 / (2 * 36 / 6000), 83.333, 0.01, 'lp/mm');
  check('PSNR MSE=4 (8 bit)', 10 * Math.log10(65025 / 4), 42.11, 0.05, 'dB');
  check('Gauss homomorfik H(0) = γ_L', 0.5 + (2.0 - 0.5) * (1 - 1), 0.5, 1e-9);
  check('Homomorfik H(D=D₀,c=1)', (2.0 - 0.5) * (1 - Math.exp(-1)) + 0.5, 1.448, 0.002);
  check('Otsu varyansı ω₀ω₁(μ₀−μ₁)²', 0.5 * 0.5 * (6 - 1.4) ** 2, 5.29, 1e-9);
}

// ---------------------------------------------------------------------------
// 5) İçerik ve veri bütünlüğü
// ---------------------------------------------------------------------------
check('Toplam bölüm sayısı 13', TOTAL_CHAPTERS, 13, 0);
check('Toplam sahne sayısı 54', TOTAL_SCENES, 54, 0);
check('İnteraktif laboratuvar sayısı 6', labList.length, 6, 0);
checkTrue('Bölüm başına sahne dağılımı brief ile aynı', JSON.stringify(chapters.map((c) => c.scenes.length)) === JSON.stringify([3, 4, 4, 5, 5, 4, 4, 4, 4, 4, 5, 4, 4]));
checkTrue('Tüm sahne kimlikleri tekil ve biçimli', (() => { const ids = chapters.flatMap((c) => c.scenes.map((s) => s.id)); return ids.length === new Set(ids).size && ids.every((id) => /^ch\d{2}-s\d+$/.test(id)); })());
const allNarr = chapters.flatMap((c) => c.scenes.map((s) => ({ id: s.id, n: s.narration.split(/\s+/).length })));
checkTrue('Her sahne anlatımı 80–125 kelime', allNarr.every((s) => s.n >= 80 && s.n <= 125), JSON.stringify(allNarr.filter((s) => s.n < 80 || s.n > 125)));
const totalWords = allNarr.reduce((a, s) => a + s.n, 0);
checkTrue('Toplam anlatım 5200–5800 kelime (~44 dk hedefi)', totalWords >= 5200 && totalWords <= 5800, `${totalWords}`);

const quizAll = chapters.flatMap((c) => c.quiz);
check('Quiz toplam soru 26', quizAll.length, 26, 0);
checkTrue('Her bölümde 2 quiz sorusu', chapters.every((c) => c.quiz.length === 2));
checkTrue('Her soru 4 seçenekli, cevap 0–3, açıklamalı', quizAll.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer <= 3 && q.explain && q.explain.length > 25));
checkTrue('Tüm quiz doğru cevapları seçeneklerle tutarlı', quizAll.every((q) => typeof q.options[q.answer] === 'string'));

let deepChars = 0;
const deepIssues = [];
for (const c of chapters) {
  const txt = c.deep || '';
  deepChars += txt.length;
  const worked = (txt.match(/class="worked"/g) || []).length;
  if (!(worked >= 2)) deepIssues.push(`ch${c.number} worked=${worked}`);
  if (!/class="callout warn"/.test(txt)) deepIssues.push(`ch${c.number} warn yok`);
  if (!/class="callout field"/.test(txt)) deepIssues.push(`ch${c.number} field yok`);
  if (!/\$\$/.test(txt)) deepIssues.push(`ch${c.number} KaTeX yok`);
}
checkTrue('KaTeX derinleşme toplamı ≥ 60.000 karakter', deepChars >= 60000, `${deepChars}`);
checkTrue('Her bölümde çözümlü örnekler, sık hata ve sahadan not var', deepIssues.length === 0, deepIssues.join('; '));
checkTrue('Derinleşmede bozuk inline-math kalmamış', chapters.every((c) => {
  const bad = [...c.deep.matchAll(/<span class="inline-math">([^<]*)<\/span>/g)].filter((m) => { const s = m[1].trim(); return !(s.startsWith('$') && s.endsWith('$') && (s.match(/\$/g) || []).length === 2); });
  return bad.length === 0;
}));

checkTrue('Sözlük ≥ 145 terim (hedef ~150)', glossary.length >= 145, `${glossary.length}`);
checkTrue('Sözlük terimleri tekil ve alanları tam', new Set(glossary.map((g) => g.t)).size === glossary.length && glossary.every((g) => g.t && g.en && g.cat && Number.isInteger(g.ch) && g.ch >= 0 && g.ch <= 12 && g.d && g.d.length > 20));
check('Sözlük kategorisi sayısı', glossaryCategories.length, 13, 2);
checkTrue('Sözlük her bölümden terim içerir', [...Array(13).keys()].every((i) => glossary.some((g) => g.ch === i)));

checkTrue('Tarihçe 15–16 durak', timeline.length >= 15 && timeline.length <= 16, `${timeline.length}`);
const historyWebp = fs.readdirSync(path.join(ROOT, 'public/img/history')).filter((f) => f.endsWith('.webp'));
checkTrue('Tarihçe duraklarının çoğu gerçek fotoğraflı (≥10)', timeline.filter((t2) => t2.img).length >= 10, `${timeline.filter((t2) => t2.img).length}`);
checkTrue('Tarihçe görselleri diskte var', timeline.every((t2) => !t2.img || fs.existsSync(path.join(ROOT, 'public', t2.img))));
checkTrue('Gerçek arşiv fotoğrafı ≥ 15 (history WebP)', historyWebp.length >= 15, `${historyWebp.length}`);
const downloads = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/img/history/_downloads.json'), 'utf8'));
const dlKeys = Object.keys(downloads);
const allowedLic = /^(Public domain|CC0|CC BY( |-SA)?\d?(\.\d)?|CC BY-SA \d\.\d|CC BY \d\.\d)/i;
checkTrue('İndirilen 20 görselin lisansı PD/CC0/CC BY/CC BY-SA', dlKeys.length >= 15 && dlKeys.every((k) => allowedLic.test(downloads[k].license || '')), dlKeys.filter((k) => !allowedLic.test(downloads[k].license || '')).join(','));
checkTrue('Her arşiv görselinin Commons URL’si ve atfı var', dlKeys.every((k) => (downloads[k].commonsUrl || '').includes('commons.wikimedia.org') && downloads[k].author));
checkTrue('Arşiv görselleri ≤ 180 KB', dlKeys.every((k) => (downloads[k].kb || 0) <= 180), dlKeys.filter((k) => (downloads[k].kb || 0) > 180).join(','));
checkTrue('Lab örnek görselleri (earth/hubble/delta) ve lisans meta var', ['earth', 'hubble', 'delta'].every((n) => fs.existsSync(path.join(ROOT, 'public/img/samples', `${n}.webp`))) && fs.existsSync(path.join(ROOT, 'public/img/samples/_samples.json')));
// sahnelerde fotoğraf kullanılan bölümler (kod taraması)
const photoChapters = [];
for (let i = 0; i < 13; i++) {
  const f = fs.readFileSync(path.join(ROOT, `src/chapters/ch${String(i).padStart(2, '0')}.js`), 'utf8');
  if (/photoCard|drawCv\(ctx,\s*(?:src|earth|land|term|cmos)\b|img\/history\//.test(f)) photoChapters.push(i);
}
checkTrue('En az 6 bölümde gerçek fotoğraf sahne içinde kullanılıyor', photoChapters.length >= 6, `bölümler: ${photoChapters.join(',')}`);
checkTrue('Fotoğraf kullanılan bölümler 00,04,10,11,12 dahil', [0, 4, 10, 11, 12].every((i) => photoChapters.includes(i)), photoChapters.join(','));

// ---------------------------------------------------------------------------
// 6) Metin korumaları (regresyon)
// ---------------------------------------------------------------------------
const srcAll = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
const chapterDataText = srcAll(path.join(ROOT, 'src/data/chapters'));
const deepText = srcAll(path.join(ROOT, 'src/data/deep'));
const chapterDrawText = srcAll(path.join(ROOT, 'src/chapters'));
const labsText = srcAll(path.join(ROOT, 'src/labs'));
const guards = [
  ['Başka dersin adı içerikte geçmiyor', !/Gigabit'e|GIGABIT|telekomünikasyon ansiklopedisi|Shannon-Hartley kapasitesi/i.test(chapterDataText + deepText + chapterDrawText), 'Gigabit/telekom kalıntısı'],
  ['"Sentinel-iki" ve "Yoğun görüntü" yazım hataları yok', !/Sentinel-iki|Yoğun görüntü/.test(chapterDataText), 'yazım hatası'],
  ['clamp(arg) sırası hatası yok', !/clamp\(\s*0\s*,\s*255\s*,/.test(chapterDrawText), 'clamp(0,255,...)'],
  ['pythonLine gibi artık etiket yok', !/pythonLine:/.test(chapterDrawText), 'artık etiket'],
  ['Terk edilmiş stub sahne yok', !/geçici iskelet|İçerik hazırlanıyor/.test(chapterDrawText), 'stub'],
  ['Homomorfik filtre ELE490 anması deep ch04’te', /ELE490/.test(fs.readFileSync(path.join(ROOT, 'src/data/deep/ch04.js'), 'utf8')), 'ELE490'],
  ['Gauss, 2B DFT, Wiener, Otsu ve SAR çözünürlük formülleri deep notlarında', /G_\\sigma|Gaussian|Gauss/.test(deepText) && /F\[k,l\]/.test(deepText) && /W\\(u,v\\)|Wiener/.test(deepText) && /Otsu|omega_0|ω₀/.test(deepText) && /delta_a|δ_a/.test(deepText)],
  ['KaTeX kapanışları dengeli ($$ çift)', chapters.every((c) => ((c.deep.match(/\$\$/g) || []).length % 2 === 0))],
  ['Lablar gerçek çekirdek modülünü içe aktarıyor', ['piksel', 'konvolusyon', 'fft', 'kenar', 'morfo', 'sar'].every((n) => fs.readFileSync(path.join(ROOT, `src/labs/${n}.js`), 'utf8').includes("from './imgproc.js'") || fs.readFileSync(path.join(ROOT, `src/labs/${n}.js`), 'utf8').includes("from './samples.js'"))],
  ['Lablarda sabit 4173 portu yok', !/4173/.test(labsText)],
  ['HTML marka ve başlık güncel', /Sıfırdan Görüntüye — Pikselden SAR'a/.test(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')) && /SIFIRDAN GÖRÜNTÜYE/.test(fs.readFileSync(path.join(ROOT, 'src/main.js'), 'utf8') + fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'))],
  ['localStorage anahtarı derse özgü', /gorsel-dersler-goruntu-v1/.test(fs.readFileSync(path.join(ROOT, 'src/main.js'), 'utf8')) && !/sifirdan-gigabite-v1/.test(fs.readFileSync(path.join(ROOT, 'src/main.js'), 'utf8'))],
  ['Föy sekmesi ve içeriği mevcut', /data-tab="cheatsheet"/.test(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')) && cheatsheet.includes('Uzamsal çekirdekler') && cheatsheet.includes('\\gamma_H') && cheatsheet.length > 1500],
  ['Çentik/homomorfik lab kodu mevcut', /state\.mode === 'notch'/.test(fs.readFileSync(path.join(ROOT, 'src/labs/fft.js'), 'utf8')) && /logSpace: homo, logAdd: 1, expBack: homo/.test(fs.readFileSync(path.join(ROOT, 'src/labs/fft.js'), 'utf8'))],
  ['QA betiği sabit port kullanmıyor (serbest port)', !/4173|4174/.test(fs.readFileSync(path.join(ROOT, 'scripts/qa-screenshots.mjs'), 'utf8'))],
  ['Test betiği sabit port kullanmıyor (serbest port)', !/4173|4174/.test(fs.existsSync(path.join(ROOT, 'tests/smoke.mjs')) ? fs.readFileSync(path.join(ROOT, 'tests/smoke.mjs'), 'utf8') : '')],
];
for (const [name, ok, detail] of guards) checkTrue(name, ok, detail || '');

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  if (!r.pass || process.env.VERBOSE) console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.expected === true ? '' : ` (beklenen ${r.expected}${r.unit ? ' ' + r.unit : ''})`}`);
}
console.log(`\n${ok}/${rows.length} kontrol geçti. (deep ${deepChars} karakter, sözlük ${glossary.length} terim, tarihçe ${timeline.length} durak, ${historyWebp.length} arşiv fotoğrafı)`);
if (ok !== rows.length) {
  console.log('\nBaşarısız kontroller:');
  for (const r of rows) if (!r.pass) console.log(`  ✗ ${r.name}: ${r.actual} (beklenen ${r.expected})`);
  process.exit(1);
}
