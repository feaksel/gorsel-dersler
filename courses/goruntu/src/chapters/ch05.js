// Bölüm 05 — Görüntü Restorasyonu (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, procThumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;

function gauss2d(rnd) {
  const u = Math.max(1e-9, rnd()), v = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
}
function motionKernel(len = 9, angleDeg = 20, size = 15) {
  const k = new Array(size * size).fill(0);
  const rad = (angleDeg * Math.PI) / 180, half = Math.floor(size / 2);
  let cnt = 0;
  for (let t = -len / 2; t <= len / 2; t += 0.5) {
    const x = Math.round(half + t * Math.cos(rad)), y = Math.round(half + t * Math.sin(rad));
    if (x >= 0 && y >= 0 && x < size && y < size) { k[y * size + x] += 1; cnt++; }
  }
  return k.map((v) => v / Math.max(1, cnt));
}

// ===========================================================================
// Sahne 1 — Bulanıklık Modelleri
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Bulanıklık Modelleri', 'Bozulma doğrusal bir sistemdir: keskin görüntü h(x,y) nokta yayılma fonksiyonuyla konvolüsyona girer.');
  const rel = 'img/samples/earth.webp';
  const gk = I.gaussKernel(13, 2.0);
  const mk = motionKernel(9, 20, 13);
  const cvG = procThumb('blur_gauss20', rel, 80, (rgba, w, h) => I.convolveRGB(rgba, w, h, gk, 13, { padding: 'replicate' }));
  const cvM = procThumb('blur_motion9', rel, 80, (rgba, w, h) => I.convolveRGB(rgba, w, h, mk, 13, { padding: 'replicate' }));

  box(ctx, 70, 168, 760, 316, 'PSF: NOKTA NASIL YAYILIR?', { accent: a, sub: 'g = h * f  (uzamsal)  ↔  G = H·F  (frekans)' });
  const rows = [
    { l: 'Hareket bulanıklığı', d: 'L = 9 px, θ = 20°', type: 'motion', c: a },
    { l: 'Gauss bulanıklığı', d: 'σ = 2,0 px (odak hatası)', type: 'gauss', c: b },
    { l: 'Kutu bulanıklığı', d: '9×9 düzgün ortalama', type: 'box', c: PAL.amber },
  ];
  rows.forEach((r, i) => {
    const y = 232 + i * 80;
    // nokta
    D.circle(ctx, 130, y, 4, { fill: '#fff' });
    if ((i === 0 && r.type === 'motion') || r.type === 'gauss') D.glowDot(ctx, 130, y, 3, r.c, 10, 0.8);
    arrowTag(ctx, 154, y, 206, y, '', { color: r.c, lw: 1.8, head: 7 });
    // PSF görseli
    D.roundRect(ctx, 220, y - 30, 150, 60, 8); ctx.fillStyle = 'rgba(4,8,16,0.85)'; ctx.fill();
    ctx.strokeStyle = withAlpha(r.c, 0.4); ctx.lineWidth = 1; ctx.stroke();
    if (r.type === 'motion') {
      for (let k = -4; k <= 4; k++) {
        const px = 220 + 75 + k * Math.cos(20 * Math.PI / 180) * 9, py = y + k * Math.sin(20 * Math.PI / 180) * 9;
        D.circle(ctx, px, py, 2.2, { fill: r.c }); if (Math.abs(k) <= 3) D.glowDot(ctx, px, py, 2.4, r.c, 6, 0.9);
      }
    } else if (r.type === 'gauss') {
      for (let y2 = -2; y2 <= 2; y2++) for (let x2 = -2; x2 <= 2; x2++) {
        const v = Math.exp(-(x2 * x2 + y2 * y2) / (2 * 1.1 * 1.1));
        D.circle(ctx, 295 + x2 * 10, y + y2 * 10, 3.5, { fill: withAlpha(r.c, 0.2 + 0.7 * v) });
      }
    } else {
      for (let y2 = -4; y2 <= 4; y2++) for (let x2 = -4; x2 <= 4; x2++) D.circle(ctx, 295 + x2 * 6, y + y2 * 6, 2.5, { fill: withAlpha(r.c, 0.6) });
    }
    arrowTag(ctx, 384, y, 432, y, '', { color: r.c, lw: 1.8, head: 7 });
    // sonuç lekesi
    ctx.save(); ctx.translate(470, y); ctx.rotate(r.type === 'motion' ? 20 * Math.PI / 180 : 0);
    ctx.beginPath();
    if (r.type === 'motion') ctx.ellipse(0, 0, 34, 5, 0, 0, TAU);
    else if (r.type === 'gauss') ctx.ellipse(0, 0, 17, 17, 0, 0, TAU);
    else ctx.roundRect(-20, -20, 40, 40, 3);
    const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, 34);
    rg.addColorStop(0, '#fff'); rg.addColorStop(0.5, withAlpha(r.c, 0.7)); rg.addColorStop(1, withAlpha(r.c, 0));
    ctx.fillStyle = rg; ctx.fill(); ctx.restore();
    D.text(ctx, r.l, 560, y - 6, { size: 14.5, family: 'mono', weight: 600, color: '#f5f6fd' });
    D.text(ctx, r.d, 560, y + 16, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.58)' });
    const s = mod(t * 0.3 + i * 0.33, 1);
    D.glowDot(ctx, lerp(220, 370, s), y - 34, 2.6, r.c, 8, Math.sin(s * Math.PI));
  });

  box(ctx, 860, 168, 680, 316, 'GERÇEK GÖRSEL ÜZERİNDE', { accent: b, sub: '13×13 PSF ile konvolüsyon (kopyala dolgusu)' });
  if (cvG) drawCv(ctx, cvG, 886, 214, 190, 190, { r: 10, fit: 'cover', label: 'Gauss σ = 2,0' });
  if (cvM) drawCv(ctx, cvM, 1100, 214, 190, 190, { r: 10, fit: 'cover', label: 'Hareket L=9 px, 20°' });
  D.paragraph(ctx, 'Hareket PSF’sinin OTF’si sinc’tir ve sıfır geçişleri vardır; o frekanslardaki bilgi tamamen silinir. Gauss PSF’nin OTF’si de Gauss’tur, hiçbir zaman tam sıfır olmaz ama yüksek frekansları çok zayıflatır.', 886, 418, 628, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 2 });
  D.text(ctx, 'G = H · F + N', 886, 466, { size: 14, family: 'mono', weight: 600, color: PAL.amber });

  box(ctx, 70, 500, 1470, 172, 'RESTORASYON PROBLEMİ', { accent: PAL.amber, sub: 'bilinen ya da kestirilen H ve gürültü istatistiğinden f’yi geri kestir' });
  D.text(ctx, 'g(x,y) = (h * f)(x,y) + η(x,y)', 96, 560, { size: 18, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'G(u,v) = H(u,v) · F(u,v) + N(u,v)', 96, 596, { size: 16, family: 'mono', color: b });
  D.paragraph(ctx, 'Tersine çevirme neden zor? H yüksek frekanslarda küçüldüğü için ona bölmek gürültüyü devasa büyütür. Sonraki sahnelerde ters filtre, Wiener ve düzenlemeli yöntemleri göreceğiz.', 620, 556, 890, { size: 13.2, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
  const sx = 96 + mod(t * 0.22, 1) * 1380;
  D.line(ctx, sx, 642, sx, 656, { color: withAlpha(PAL.amber, 0.65), lw: 2.4 });
  footerNote(ctx, E, 'Gauss ve hareket PSF çekirdekleri gerçek görsel üzerinde uygulandı; OTF, PSF’nin Fourier dönüşümüdür.');
}

// ===========================================================================
// Sahne 2 — Gürültü Modelleri
// ===========================================================================
const clampG = (v) => (v < 0 ? 0 : v > 255 ? 255 : v);
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gürültü Modelleri', 'Gürültünün türü restore yöntemini belirler: toplamsal Gauss, darbe, foton sayımı ve çarpımsal benek farklı istatistiklerdir.');
  const rel = 'img/samples/delta.webp';
  const make = (key, fn) => procThumb(key, rel, 80, (rgba, w, h, gray) => {
    const g = fn(gray, w, h);
    return I.grayToRgb(g, w, h);
  });
  const gaussN = make('n_gauss', (g) => { const r = I.mulberry32(9); return Float32Array.from(g, (v) => clampG(v + 22 * gauss2d(r))); });
  const spN = make('n_sp', (g) => { const r = I.mulberry32(17); return Float32Array.from(g, (v) => { const u = r(); return u < 0.04 ? 0 : u > 0.96 ? 255 : v; }); });
  const poissonN = make('n_pois', (g) => { const r = I.mulberry32(23); return Float32Array.from(g, (v) => clampG(v + gauss2d(r) * Math.sqrt(Math.max(0, v)) * 1.9)); });
  const speckN = make('n_speck', (g) => { const r = I.mulberry32(31); return Float32Array.from(g, (v) => clampG(v * (-Math.log(Math.max(1e-5, r()))) / 1.25)); });
  const cards = [
    { cv: gaussN, t: 'GAUSS GÜRÜLTÜSÜ', s: 'toplamsal · σ sabit', d: 'g + η, η ~ N(0, σ²)', c: b, stat: 'Histogram simetrik genişler' },
    { cv: spN, t: 'TUZ–BİBER', s: 'darbe · %8 piksel uçta', d: 'rastgele 0 veya 255', c: PAL.red, stat: 'Histogram iki uçta kuyruk' },
    { cv: poissonN, t: 'POISSON (FOTON)', s: 'varyans ∝ parlaklık', d: 'σ² = μ (shot noise)', c: PAL.amber, stat: 'Parlak bölgede daha gürültülü' },
    { cv: speckN, t: 'BENEK (ÇARPIMSAL)', s: 'SAR · ultrason · lazer', d: 'g = f · s, E[s] = 1', c: a, stat: 'Ortalamayla birlikte büyür' },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 372;
    box(ctx, x, 168, 354, 360, c.t, { accent: c.c, sub: c.s });
    if (c.cv) drawCv(ctx, c.cv, x + 16, 214, 184, 184, { r: 10, fit: 'cover', smooth: false });
    D.text(ctx, c.d, x + 214, 248, { size: 11.5, family: 'mono', weight: 600, color: c.c });
    D.paragraph(ctx, c.stat, x + 214, 276, 124, { size: 11.2, weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.42, maxLines: 4 });
    // mini histogram (gri)
    if (c.cv) {
      const cx = c.cv.getContext('2d');
      const d = cx.getImageData(0, 0, 80, 80).data;
      const g = I.rgbToGray(d, 80, 80);
      histDraw(ctx, I.histogram(g, 64), x + 16, 420, 322, 76, { color: c.c, fill: withAlpha(c.c, 0.22), lw: 1.8, log: true });
      D.text(ctx, '64 kova · log ölçek', x + 334, 512, { size: 9.3, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
    }
    const sy = 218 + mod(t * 0.19 + i * 0.14, 1) * 174;
    D.line(ctx, x + 18, sy, x + 198, sy, { color: withAlpha(c.c, 0.32), lw: 1.2 });
  });
  box(ctx, 70, 548, 1470, 124, 'GÜRÜLTÜ TÜRÜNÜ TANIMAK', { accent: a, sub: 'doğru filtre seçimi' });
  const tips = [
    ['Gauss', 'ortalama / Gauss / Wiener', b],
    ['Tuz–biber', 'medyan filtre', PAL.red],
    ['Poisson', 'variance-stabilizing dönüşüm + Gauss', PAL.amber],
    ['Benek', 'çoklu bakış + Lee / Gamma / NL-means', a],
  ];
  tips.forEach(([l, r, c], i) => {
    const x = 96 + i * 360;
    D.text(ctx, l, x, 598, { size: 11.5, family: 'mono', weight: 600, color: c });
    D.text(ctx, r, x, 624, { size: 12.2, family: 'body', weight: 500, color: 'rgba(222,234,248,0.78)' });
    D.text(ctx, '→', x + 305, 624, { size: 15, family: 'mono', color: withAlpha(c, 0.6) });
  });
  footerNote(ctx, E, 'Dört gürültü modeli de aynı gerçek Landsat görselinden deterministik tohumlarla üretildi.');
}

// ===========================================================================
// Sahne 3 — Ters Filtre ve Sınırı
// ===========================================================================
const invCache = new Map();
function invDemo(rel) {
  if (invCache.has(rel)) return invCache.get(rel);
  const t = thumb(rel, 64);
  if (!t) return null;
  const w = 64, h = 64, g = t.gray;
  const re = Float64Array.from(g), im = new Float64Array(w * h);
  I.fft2d(re, im, w, h, false);
  const sig = 2.2;
  const H = new Float64Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const kx = x >= w / 2 ? x - w : x, ky = y >= h / 2 ? y - h : y;
    H[y * w + x] = Math.exp(-(kx * kx + ky * ky) * sig * sig / 2 * (TAU * TAU) / (w * w) * 2.4);
  }
  const rnd = I.mulberry32(55);
  const blurRe = new Float64Array(w * h), blurIm = new Float64Array(w * h);
  for (let i = 0; i < w * h; i++) { blurRe[i] = re[i] * H[i]; blurIm[i] = im[i] * H[i]; }
  I.fft2d(blurRe, blurIm, w, h, true);
  // gözlem = blur + gürültü (uzamsal)
  const obs = new Float64Array(w * h), orig = Float64Array.from(g);
  for (let i = 0; i < w * h; i++) obs[i] = clampG(blurRe[i] + 5.5 * gauss2d(rnd));
  // gözlemin FFT'si
  const Gre = Float64Array.from(obs), Gim = new Float64Array(w * h);
  I.fft2d(Gre, Gim, w, h, false);
  const invRe = new Float64Array(w * h), invIm = new Float64Array(w * h);
  const dampRe = new Float64Array(w * h), dampIm = new Float64Array(w * h);
  const eps = 0.015;
  for (let i = 0; i < w * h; i++) {
    const hh = H[i], den = hh * hh + eps;
    invRe[i] = Gre[i] / Math.max(1e-4, hh); invIm[i] = Gim[i] / Math.max(1e-4, hh);
    dampRe[i] = (Gre[i] * hh) / den; dampIm[i] = (Gim[i] * hh) / den;
  }
  I.fft2d(invRe, invIm, w, h, true);
  I.fft2d(dampRe, dampIm, w, h, true);
  const toGray = (arr) => Float32Array.from(arr, (v) => clampG(v));
  const blurObs = new Float32Array(blurRe.length);
  for (let i = 0; i < obs.length; i++) blurObs[i] = clampG(obs[i]);
  const res = {
    orig: Float32Array.from(orig), obs: blurObs, inv: toGray(invRe), damp: toGray(dampRe), H, w, h,
    cvOrig: mkGrayCv(Float32Array.from(orig), w, h), cvObs: mkGrayCv(blurObs, w, h),
    cvInv: mkGrayCv(toGray(invRe), w, h), cvDamp: mkGrayCv(toGray(dampRe), w, h),
  };
  invCache.set(rel, res);
  return res;
}
const grayCvMap = new Map();
function mkGrayCv(gray, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(I.grayToRgb(gray, w, h)), w, h), 0, 0);
  return cv;
}
function psnr255(a, b) {
  let mse = 0;
  for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; mse += d * d; }
  mse /= a.length;
  return mse <= 1e-9 ? 99 : 10 * Math.log10((255 * 255) / mse);
}

function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Ters Filtre ve Sınırı', 'H(u,v)’ye bölmek bulanıklığı geri çevirir gibi görünür; ama yüksek frekansta gürültüyü patlatır.');
  const demo = invDemo('img/samples/earth.webp');
  if (demo) {
    const cards = [
      { cv: demo.cvOrig, t: 'ÖZGÜN', s: 'keskin f', c: b, psnr: null },
      { cv: demo.cvObs, t: 'BULANIK + GÜRÜLTÜLÜ', s: 'g = h*f + n', c: PAL.amber, psnr: psnr255(demo.orig, demo.obs) },
      { cv: demo.cvInv, t: 'TERS FİLTRE 1/H', s: 'gürültü patladı', c: PAL.red, psnr: psnr255(demo.orig, demo.inv) },
      { cv: demo.cvDamp, t: 'DÜZENLEMELİ TERS', s: 'H*/(H²+ε), ε=0,015', c: a, psnr: psnr255(demo.orig, demo.damp) },
    ];
    cards.forEach((c, i) => {
      const x = 70 + i * 242;
      box(ctx, x, 168, 226, 376, c.t, { accent: c.c, sub: c.s });
      drawCv(ctx, c.cv, x + 14, 212, 198, 198, { r: 10, fit: 'cover', smooth: false });
      if (c.psnr != null) {
        D.text(ctx, `PSNR ${c.psnr.toFixed(1)} dB`, x + 14, 442, { size: 14, family: 'mono', weight: 600, color: c.c });
        const ok = c.psnr > psnr255(demo.orig, demo.obs);
        D.text(ctx, ok ? 'gözlemden daha iyi' : 'gözlemden kötü', x + 14, 468, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.56)' });
      } else {
        D.text(ctx, 'referans', x + 14, 452, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.6)' });
      }
      const sy = 216 + mod(t * 0.18 + i * 0.1, 1) * 188;
      D.line(ctx, x + 16, sy, x + 208, sy, { color: withAlpha(c.c, 0.32), lw: 1.2 });
    });
    // Sağ: H ve 1/H grafiği
    box(ctx, 1054, 168, 486, 376, 'NEDEN PATLAR?', { accent: PAL.red, sub: 'H(D) ve 1/H(D)' });
    const px = 1086, py = 228, pw = 420, ph = 190;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    // H(D) ve 1/H
    const sig = 2.2;
    const hAt = (d) => Math.exp(-(d * d) * sig * sig * 2.4 / (2 * 1024 / 4));
    const hLine = (d) => Math.exp(-(d / 22) * (d / 22));
    D.plot(ctx, (d) => -Math.min(1.2, 1 / Math.max(0.08, hLine(d * 32))), { x: px, y: py + ph, w: pw, amp: ph * 1.0, color: PAL.red, lw: 2.4, samples: 120 });
    D.plot(ctx, (d) => -hLine(d * 32), { x: px, y: py + ph, w: pw, amp: ph, color: b, lw: 2.2, samples: 100 });
    D.text(ctx, 'H(D) → 0', px + pw - 4, py + ph - 14, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'right' });
    D.text(ctx, '1/H(D) → ∞', px + 8, py + 20, { size: 11, family: 'mono', weight: 600, color: PAL.red });
    D.text(ctx, 'D (yüksek frekans) →', px + pw, py + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    const mv = T.pulse(t, 0.45);
    D.line(ctx, px + mv * pw, py, px + mv * pw, py + ph, { color: 'rgba(255,255,255,0.28)', lw: 1, dash: [3, 4] });
    D.paragraph(ctx, 'H küçüldükçe 1/H büyür; gürültü N/H oranı da aynı oranda büyür. Düzenleme terimi ε, yüksek frekanslardaki bölmeyi sınırlar ve büyümeyi bastırır.', 1086, 466, 420, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 3 });
    void sig; void hAt;
  }
  box(ctx, 70, 560, 1470, 112, null, { r: 16, fill: 'rgba(8,14,26,0.68)' });
  D.text(ctx, 'TERS FİLTRE', 94, 594, { size: 11, family: 'mono', weight: 600, color: PAL.red });
  D.text(ctx, 'F̂ = G / H', 94, 630, { size: 20, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'DÜZENLEMELİ TERS', 480, 594, { size: 11, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'F̂ = G · H* / (|H|² + ε)', 480, 630, { size: 20, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'H’nin sıfıra yakın olduğu frekanslarda bilgi fiziksel olarak silinmiştir; hiçbir doğrusal yöntem onu geri getiremez. ε, gürültü büyütmesi ile bulanıklık giderme arasında denge kurar.', 920, 594, 590, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 3 });
  footerNote(ctx, E, '64×64 gerçek FFT: Gauss bulanıklık + toplamsal gürültü, 1/H ve düzenlemeli ters filtre; PSNR gerçek görüntüye göre hesaplandı.');
}

// ===========================================================================
// Sahne 4 — Wiener Filtresi
// ===========================================================================
const wienerCache = new Map();
function wienerDemo(rel) {
  if (wienerCache.has(rel)) return wienerCache.get(rel);
  const t = thumb(rel, 64);
  if (!t) return null;
  const w = 64, h = 64, g = t.gray;
  const F = { re: Float64Array.from(g), im: new Float64Array(w * h) };
  I.fft2d(F.re, F.im, w, h, false);
  const H = new Float64Array(w * h), Dmap = new Float64Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const kx = x >= w / 2 ? x - w : x, ky = y >= h / 2 ? y - h : y;
    const d2 = kx * kx + ky * ky;
    Dmap[y * w + x] = Math.sqrt(d2);
    H[y * w + x] = Math.exp(-d2 / (2 * 3.0 * 3.0));
  }
  const bRe = Float64Array.from(F.re, (v, i) => v * H[i]), bIm = Float64Array.from(F.im, (v, i) => v * H[i]);
  I.fft2d(bRe, bIm, w, h, true);
  const rnd = I.mulberry32(77);
  const obs = new Float64Array(w * h), orig = Float64Array.from(g);
  for (let i = 0; i < w * h; i++) obs[i] = clampG(bRe[i] + 6 * gauss2d(rnd));
  const G = { re: Float64Array.from(obs), im: new Float64Array(w * h) };
  I.fft2d(G.re, G.im, w, h, false);
  const apply = (fn) => {
    const re = new Float64Array(w * h), im = new Float64Array(w * h);
    for (let i = 0; i < w * h; i++) { const wgt = fn(H[i], Dmap[i]); re[i] = G.re[i] * wgt; im[i] = G.im[i] * wgt; }
    I.fft2d(re, im, w, h, true);
    return Float32Array.from(re, (v) => clampG(v));
  };
  const inv = apply((hh) => 1 / Math.max(0.01, hh));
  const w001 = apply((hh) => hh / (hh * hh + 0.01));
  const w005 = apply((hh) => hh / (hh * hh + 0.05));
  const res = {
    orig: Float32Array.from(orig), obs: Float32Array.from(obs, (v) => clampG(v)), inv, w001, w005,
    cvObs: mkGrayCv(Float32Array.from(obs, (v) => clampG(v)), w, h), cvInv: mkGrayCv(inv, w, h),
    cvW001: mkGrayCv(w001, w, h), cvW005: mkGrayCv(w005, w, h),
    psnrObs: psnr255(orig, obs), psnrInv: psnr255(orig, inv), psnrW001: psnr255(orig, w001), psnrW005: psnr255(orig, w005),
  };
  wienerCache.set(rel, res);
  return res;
}

function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Wiener Filtresi', 'Gürültü ile bulanıklığı istatistiksel olarak dengeleyen filtre: W = H*/(|H|² + K).');
  const d = wienerDemo('img/samples/earth.webp');
  if (d) {
    const cards = [
      { cv: d.cvObs, t: 'BOZULMUŞ GİRİŞ', s: 'Gauss bulanıklık + gürültü', psnr: d.psnrObs, c: PAL.amber, k: 'K = ∞ (filtre yok)' },
      { cv: d.cvInv, t: 'TERS FİLTRE', s: '1/H', psnr: d.psnrInv, c: PAL.red, k: 'K = 0' },
      { cv: d.cvW001, t: 'WİENER K = 0,01', s: 'gürültü düşük varsayımı', psnr: d.psnrW001, c: a, k: 'K = 0,01' },
      { cv: d.cvW005, t: 'WİENER K = 0,05', s: 'daha güçlü düzenleme', psnr: d.psnrW005, c: b, k: 'K = 0,05' },
    ];
    cards.forEach((c, i) => {
      const x = 70 + i * 232;
      box(ctx, x, 168, 218, 376, c.t, { accent: c.c, sub: c.s });
      drawCv(ctx, c.cv, x + 14, 212, 190, 190, { r: 10, fit: 'cover', smooth: false });
      D.text(ctx, `PSNR ${c.psnr.toFixed(1)} dB`, x + 14, 436, { size: 14, family: 'mono', weight: 600, color: c.c });
      D.text(ctx, c.k, x + 14, 460, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
      const barW = 186 * clamp((c.psnr - 14) / 18, 0.04, 1);
      D.roundRect(ctx, x + 16, 478, 186, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, x + 16, 478, barW, 8, 4); ctx.fillStyle = withAlpha(c.c, 0.85); ctx.fill();
      const sy = 216 + mod(t * 0.16 + i * 0.11, 1) * 180;
      D.line(ctx, x + 16, sy, x + 204, sy, { color: withAlpha(c.c, 0.3), lw: 1.1 });
    });
    // Sağ panel: filtre kazancı
    box(ctx, 1016, 168, 524, 376, 'KAZANÇ EĞRİLERİ W(D)', { accent: a, sub: 'H(D)=exp(−D²/2σ²), σ=3' });
    const px = 1050, py = 228, pw = 458, ph = 186;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    const sig = 3.0;
    const hAt = (D2) => Math.exp(-(D2 * D2) / (2 * sig * sig));
    D.plot(ctx, (uu) => -Math.min(1.05, 1 / Math.max(0.06, hAt(uu * 32))), { x: px, y: py + ph, w: pw, amp: ph, color: withAlpha(PAL.red, 0.85), lw: 2.2, samples: 120 });
    D.plot(ctx, (uu) => -hAt(uu * 32) / (hAt(uu * 32) ** 2 + 0.01), { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.6, samples: 120, glow: 8 });
    D.plot(ctx, (uu) => -hAt(uu * 32) / (hAt(uu * 32) ** 2 + 0.05), { x: px, y: py + ph, w: pw, amp: ph, color: b, lw: 2.2, samples: 120 });
    D.plot(ctx, (uu) => -hAt(uu * 32), { x: px, y: py + ph, w: pw, amp: ph, color: 'rgba(255,255,255,0.4)', lw: 1.4, dash: [4, 5], samples: 100 });
    D.text(ctx, '1/H (ters)', px + 8, py + 18, { size: 10.5, family: 'mono', weight: 600, color: PAL.red });
    D.text(ctx, 'W (K=0,01)', px + 88, py + 18, { size: 10.5, family: 'mono', weight: 600, color: a });
    D.text(ctx, 'W (K=0,05)', px + 184, py + 18, { size: 10.5, family: 'mono', weight: 600, color: b });
    D.text(ctx, 'H(D)', px + 274, py + 18, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(255,255,255,0.55)' });
    const mv = T.pulse(t, 0.44) * 32;
    const mx = px + (mv / 32) * pw;
    D.line(ctx, mx, py, mx, py + ph, { color: 'rgba(255,255,255,0.26)', lw: 1, dash: [3, 4] });
    const wv = hAt(mv) / (hAt(mv) ** 2 + 0.01);
    D.glowDot(ctx, mx, py + ph - Math.min(1.05, wv) * ph, 3.8, a, 9, 1);
    D.text(ctx, `D=${mv.toFixed(1)} · W=${wv.toFixed(2)}`, px + pw, py - 8, { size: 10.5, family: 'mono', color: PAL.amber, align: 'right' });
    D.paragraph(ctx, 'K → 0 olduğunda Wiener ters filtreye dönüşür; K büyüdükçe yüksek frekanslar daha çok söndürülür, görüntü yumuşar. K = S_n/S_f gürültü-görüntü güç oranıdır.', 1050, 452, 464, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 3 });
  }
  box(ctx, 70, 560, 1470, 112, null, { r: 16, fill: 'rgba(8,14,26,0.68)' });
  D.text(ctx, 'WİENER FİLTRESİ', 94, 592, { size: 11, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'W(u,v) = H*(u,v) / ( |H(u,v)|² + S_n/S_f )', 94, 630, { size: 21, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'K=0 → 1/H', 1020, 594, { size: 12, family: 'mono', color: PAL.red });
  D.text(ctx, 'K büyük → yumuşak', 1020, 620, { size: 12, family: 'mono', color: b });
  D.text(ctx, 'PSNR: gerçek orijinale göre', 1020, 650, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  footerNote(ctx, E, '64×64 gerçek FFT üzerinde Gauss OTF, gürültü, ters filtre ve iki Wiener K değeri hesaplandı; PSNR değerleri gerçek ölçümdür.');
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}

