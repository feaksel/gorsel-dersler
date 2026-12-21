// Bölüm 04 — Frekans Alanında Görüntü (5 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;
const N = 64;

const fftCache = new Map();
function cvFromRgba(rgba, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  return cv;
}
function cached(key, rel, size, fn) {
  const k = `${key}:${rel}:${size}`;
  if (fftCache.has(k)) return fftCache.get(k);
  const t = thumb(rel, size);
  if (!t) return null;
  const res = fn(t, size);
  fftCache.set(k, res);
  return res;
}
function grayCanvas(gray, w, h) { return cvFromRgba(I.grayToRgb(gray, w, h), w, h); }

function spectrumOf(gray, w, h) {
  const re = Float64Array.from(gray), im = new Float64Array(w * h);
  I.fft2d(re, im, w, h, false);
  const spec = I.logMagnitudeShifted(re, im, w, h);
  let total = 0, p2 = -1, pkx = 0, pky = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = re[y * w + x] ** 2 + im[y * w + x] ** 2;
    total += p;
    const kx = x >= w / 2 ? x - w : x, ky = y >= h / 2 ? y - h : y;
    if (kx === 0 && ky === 0) continue;
    if (p > p2) { p2 = p; pkx = kx; pky = ky; }
  }
  return { re, im, spec, dcFrac: total > 0 ? ((re[0] ** 2 + im[0] ** 2) / total) * 100 : 0, pkx, pky };
}
const heat = (v) => {
  v = clamp(v, 0, 1);
  if (v < 0.35) { const k = v / 0.35; return [Math.round(6 + 38 * k), Math.round(13 + 102 * k), Math.round(36 + 172 * k)]; }
  if (v < 0.72) { const k = (v - 0.35) / 0.37; return [Math.round(44 + 196 * k), Math.round(115 + 4 * k), Math.round(208 - 4 * k)]; }
  const k = (v - 0.72) / 0.28; return [Math.round(240 + 15 * k), Math.round(119 + 121 * k), Math.round(204 + 51 * k)];
};
function drawHeat(ctx, spec, w, h, x, y, dw, dh, opts = {}) {
  const { smooth = true, cell = 0, alpha = 1 } = opts;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (cell > 0) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const [r, g, b] = heat(spec[j * w + i]);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + i * cell, y + j * cell, cell - 0.6, cell - 0.6);
    }
  } else {
    const cv = cvFromRgba((() => { const o = new Uint8ClampedArray(w * h * 4); for (let i = 0; i < w * h; i++) { const [r, g, b] = heat(spec[i]); o[i * 4] = r; o[i * 4 + 1] = g; o[i * 4 + 2] = b; o[i * 4 + 3] = 255; } return o; })(), w, h);
    ctx.imageSmoothingEnabled = smooth;
    ctx.drawImage(cv, x, y, dw, dh);
  }
  ctx.restore();
}

// ===========================================================================
// Sahne 1 — İki Boyutlu Fourier
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('İki Boyutlu Fourier', 'Her görüntü, farklı yön ve hızlarda salınan iki boyutlu sinüzoidlerin ağırlıklı toplamıdır.');
  box(ctx, 70, 168, 660, 504, 'TEMEL DESENLER: 2B SİNÜZOİDLER', { accent: a, sub: 'cos(2π(fx·x + fy·y) − wt)' });
  const basis = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [0, 2], [2, 2], [3, 1], [1, 3]];
  basis.forEach(([fx, fy], idx) => {
    const col = idx % 3, row = Math.floor(idx / 3);
    const px = 90 + col * 206, py = 218 + row * 144, pw = 192, ph = 92;
    D.roundRect(ctx, px, py, pw, ph, 8); ctx.fillStyle = 'rgba(4,8,16,0.9)'; ctx.fill();
    ctx.save(); D.roundRect(ctx, px, py, pw, ph, 8); ctx.clip();
    const cw = 4, chh = 4;
    for (let y = 0; y < ph; y += chh) for (let x = 0; x < pw; x += cw) {
      const uu = x / pw, vv = y / ph;
      const phs = TAU * (fx * uu + fy * vv) - t * 1.3 + idx * 0.4;
      const v = Math.cos(phs);
      const [r, g, bl] = heat(0.5 + 0.5 * v);
      ctx.fillStyle = `rgb(${r},${g},${bl})`; ctx.fillRect(px + x, py + y, cw, chh);
    }
    ctx.restore();
    D.roundRect(ctx, px, py, pw, ph, 8); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, idx === 0 ? 'DC: fx=0, fy=0 (ortalama)' : `fx=${fx}, fy=${fy} · ${fx ? 'düşey' : 'yatay'} şerit`, px + pw / 2, py + ph + 20, { size: 9.8, family: 'mono', weight: 600, color: idx === 0 ? PAL.amber : 'rgba(214,228,246,0.72)', align: 'center' });
  });
  // Sağ üst: DFT
  box(ctx, 760, 168, 780, 256, 'AYRIK FOURIER DÖNÜŞÜMÜ', { accent: b, sub: 'karmaşık katsayılar' });
  D.text(ctx, 'F[k,l] = Σ_m Σ_n  f[m,n] · e^(−j2π(km/M + ln/N))', 786, 232, { size: 16.5, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'F[k,l] = genlik · e^(j·faz)', 786, 264, { size: 13, family: 'mono', color: a });
  // maliyet barları
  const rows = [
    { l: `Doğrudan DFT: M²N² = ${(N * N * N * N).toLocaleString('tr-TR')} çarpma`, v: 1, c: PAL.red },
    { l: `FFT: ≈ MN·log₂(MN) = ${Math.round(N * N * Math.log2(N * N)).toLocaleString('tr-TR')}`, v: 0.055, c: b },
  ];
  rows.forEach((r, i) => {
    const y = 318 + i * 36;
    D.text(ctx, r.l, 786, y, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.78)' });
    D.roundRect(ctx, 786, y + 8, 600, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, 786, y + 8, Math.max(16, 600 * r.v * (0.86 + 0.14 * Math.sin(t * 1.4 + i))), 10, 5); ctx.fillStyle = withAlpha(r.c, 0.85); ctx.fill();
  });
  D.text(ctx, `M=N=64 için FFT yaklaşık ${Math.round((N * N * N * N) / (N * N * Math.log2(N * N))).toLocaleString('tr-TR')}× daha az işlem yapar.`, 786, 402, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.55)' });

  // Sağ alt: genlik ve faz deneyi (gerçek 16×16 görsel)
  box(ctx, 760, 440, 780, 232, 'GENLİK NE TUTAR, FAZ NE TUTAR?', { accent: PAL.amber, sub: 'gerçek 16×16 FFT / IFFT' });
  const exp = cached('phase_demo', 'img/samples/earth.webp', 16, (src) => {
    const w = 16, h = 16, g = src.gray;
    const fft = (gray) => { const re = Float64Array.from(gray), im = new Float64Array(w * h); I.fft2d(re, im, w, h, false); return { re, im }; };
    const ifftToGray = (re, im) => { I.fft2d(re, im, w, h, true); const out = new Float32Array(w * h); for (let i = 0; i < w * h; i++) out[i] = I.clamp255(re[i]); return out; };
    const A = fft(g);
    const magOnlyRe = Float64Array.from(A.re), magOnlyIm = Float64Array.from(A.im);
    for (let i = 0; i < w * h; i++) { const m = Math.hypot(A.re[i], A.im[i]); magOnlyRe[i] = m; magOnlyIm[i] = 0; }
    const phaseOnlyRe = Float64Array.from(A.re), phaseOnlyIm = Float64Array.from(A.im);
    for (let i = 0; i < w * h; i++) { const m = Math.max(1e-9, Math.hypot(A.re[i], A.im[i])); phaseOnlyRe[i] = A.re[i] / m; phaseOnlyIm[i] = A.im[i] / m; }
    return {
      orig: grayCanvas(g, w, h),
      mag: grayCanvas(ifftToGray(magOnlyRe, magOnlyIm), w, h),
      phase: grayCanvas(ifftToGray(phaseOnlyRe, phaseOnlyIm), w, h),
    };
  });
  if (exp) {
    const items = [{ cv: exp.orig, t: 'özgün', s: 'f', c: b }, { cv: exp.mag, t: 'yalnız genlik', s: 'faz = 0 → yapı kaybolur', c: PAL.red }, { cv: exp.phase, t: 'yalnız faz', s: 'genlik = 1 → kenarlar korunur', c: a }];
    items.forEach((it, i) => {
      const x = 792 + i * 246;
      ctx.save(); D.roundRect(ctx, x, 486, 130, 130, 8); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.drawImage(it.cv, x, 486, 130, 130); ctx.restore();
      D.roundRect(ctx, x, 486, 130, 130, 8); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, it.t, x + 142, 520, { size: 12, family: 'mono', weight: 600, color: it.c });
      D.paragraph(ctx, it.s, x + 142, 544, 100, { size: 10.5, weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.42, maxLines: 4 });
      if (i < 2) D.text(ctx, '→', x + 136, 556, { size: 14, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    });
    const mv = mod(t * 0.3, 3);
    D.line(ctx, 792 + mv * 240, 626, 792 + mv * 240 + 130, 626, { color: withAlpha(PAL.amber, 0.55), lw: 2 });
  }
  footerNote(ctx, E, 'Faz, kenarların ve yapıların nerede olduğunu taşır; genlik ise her frekansın ne kadar enerji taşıdığını. Gerçek hesaplama 16×16 görsel üzerinde yapıldı.');
}

// ===========================================================================
// Sahne 2 — Merkezlenmiş Spektrum
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Merkezlenmiş Spektrum', 'DC merkeze taşınır, genlik logaritmik ölçeklenir: görüntünün frekans haritası okunur hale gelir.');
  const rel = 'img/samples/earth.webp';
  const src = thumb(rel, 96);
  const sp = cached('spec_main', rel, N, (s) => spectrumOf(s.gray, s.h, s.h));
  box(ctx, 70, 168, 470, 504, 'GÖRÜNTÜ f[m,n]', { accent: b, sub: 'Dünya · 96×96' });
  if (src) drawCv(ctx, src.canvas, 96, 214, 300, 300, { r: 14, fit: 'cover' });
  if (src) {
    D.text(ctx, '256 gri seviye · uzamsal alanda pikseller', 96, 554, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.68)' });
    D.paragraph(ctx, 'Göz burada nesneleri, bulutları ve okyanusu görür. Fourier dönüşümü ise bu düzeni frekans ve yön bileşenlerine ayırır.', 96, 588, 400, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
  }
  arrowTag(ctx, 516, 360, 610, 360, 'FFT\nfftshift\nlog(1+|F|)', { color: PAL.amber, lw: 2.4, size: 10.5, labelDy: -30 });
  box(ctx, 632, 168, 908, 504, 'MERKEZLENMİŞ LOG-GENLİK SPEKTRUMU', { accent: a, sub: '64×64 · gerçek 2B FFT' });
  if (sp) {
    const sx = 664, sy = 214, sz = 404;
    ctx.save(); D.roundRect(ctx, sx, sy, sz, sz, 12); ctx.clip();
    drawHeat(ctx, sp.spec, N, N, sx, sy, sz, sz, { smooth: true });
    ctx.restore();
    D.roundRect(ctx, sx, sy, sz, sz, 12); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.4; ctx.stroke();
    const cx = sx + sz / 2, cy = sy + sz / 2;
    // eksen çizgileri
    D.line(ctx, sx, cy, sx + sz, cy, { color: 'rgba(255,255,255,0.18)', lw: 1, dash: [5, 7] });
    D.line(ctx, cx, sy, cx, sy + sz, { color: 'rgba(255,255,255,0.18)', lw: 1, dash: [5, 7] });
    // DC vurgusu
    const pul = 10 + 4 * Math.sin(t * 2.4);
    D.circle(ctx, cx, cy, pul, { stroke: PAL.amber, lw: 2 });
    D.glowDot(ctx, cx, cy, 4.5, PAL.amber, 12, 1);
    D.tag(ctx, cx + 16, cy - 16, 'DC · ortalama parlaklık', { color: '#1a1203', bg: PAL.amber, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6 });
    // dönen yarıçap göstergesi (radyal frekans taraması)
    const ang = t * 0.55;
    const rr = 66 + 42 * Math.sin(t * 0.3);
    const px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr;
    D.line(ctx, cx, cy, px, py, { color: withAlpha('#fff', 0.65), lw: 1.3, dash: [4, 4] });
    D.circle(ctx, px, py, 6, { stroke: '#fff', lw: 1.6 });
    D.glowDot(ctx, px, py, 3, '#fff', 8, 0.9);
    D.tag(ctx, px + 12, py + 12, `D=${Math.round((rr / (sz / 2)) * 32)}`, { color: '#081018', bg: '#fff', size: 9.5, weight: 700, padX: 5, padY: 3, r: 5 });
    // eksen etiketleri
    D.text(ctx, '← düşey kenarlar (yatay frekans kx) →', cx, sy + sz + 24, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
    D.text(ctx, 'ky', sx + 12, sy + 20, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    D.text(ctx, 'yatay kenarlar düşey eksende', sx + 12, sy + 38, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.42)' });

    // Sağ bilgi sütunu
    const ix = 1102;
    const cards = [
      { t: 'DC BİLEŞENİ', v: `%${sp.dcFrac.toFixed(1)}`, d: 'toplam enerjinin merkezdeki payı', c: PAL.amber },
      { t: 'MERKEZ', v: 'f = (0,0)', d: 'tüm piksellerin toplamı / ortalama × MN', c: b },
      { t: 'EN BÜYÜK TEPE', v: `(${sp.pkx}, ${sp.pky})`, d: 'DC dışındaki en güçlü frekans (kaydırılmış)', c: a },
      { t: 'ÖLÇEK', v: 'log(1+|F|)', d: 'dinamik aralığı sıkıştırır, ayrıntıyı görünür kılar', c: PAL.violet },
    ];
    cards.forEach((c, i) => {
      const y = 228 + i * 104;
      D.roundRect(ctx, ix, y, 404, 90, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, c.t, ix + 16, y + 24, { size: 10, family: 'mono', weight: 600, color: c.c, ls: 1.2 });
      D.text(ctx, c.v, ix + 16, y + 52, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
      D.text(ctx, c.d, ix + 16, y + 74, { size: 10.5, family: 'body', color: 'rgba(204,220,242,0.58)', maxWidth: 372 });
    });
    // mini yön örnekleri
    D.text(ctx, 'yatay kenar → düşey çizgi', ix + 16, 650, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.text(ctx, 'düşey kenar → yatay çizgi', ix + 200, 650, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  }
  footerNote(ctx, E, 'fftshift, sıfır frekansı köşeden merkeze taşır. Log ölçek olmadan spektrumda yalnızca parlak DC noktası görünür.');
}

// ===========================================================================
// Sahne 3 — Frekans Alanında Filtreleme
// ===========================================================================
function filterColor(key, rel, maskFn) {
  return cached(key, rel, N, (src) => {
    const w = N, h = N;
    const out = new Uint8ClampedArray(w * h * 4);
    for (let ch = 0; ch < 3; ch++) {
      const plane = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) plane[i] = src.rgba[i * 4 + ch];
      const f = I.filterFrequencyChannel(plane, w, h, maskFn);
      for (let i = 0; i < w * h; i++) out[i * 4 + ch] = f.out[i];
    }
    for (let i = 3; i < out.length; i += 4) out[i] = 255;
    return cvFromRgba(out, w, h);
  });
}

function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Frekans Alanında Filtreleme', 'Uzamsal konvolüsyon = frekansta çarpma: H(u,v) maskesiyle spektrumun hangi bölgesini tutacağınızı seçersiniz.');
  const rel = 'img/samples/earth.webp';
  const orig = thumb(rel, N);
  const lpMask = (D0, n) => (D) => 1 / (1 + Math.pow(D / D0, 2 * n));
  const hpMask = (D0, n) => (D) => 1 - 1 / (1 + Math.pow(D / D0, 2 * n));
  const bpMask = (D0, bw) => (D) => Math.exp(-((D - D0) * (D - D0)) / (2 * bw * bw));
  const cvLP = filterColor('lp_bw_14_2', rel, lpMask(14, 2));
  const cvHP = filterColor('hp_bw_14_2', rel, hpMask(14, 2));
  const cvBP = filterColor('bp_20_5', rel, bpMask(20, 5));
  const cards = [
    { cv: orig?.canvas, t: 'ÖZGÜN', s: 'tüm frekanslar', c: b },
    { cv: cvLP, t: 'ALÇAK GEÇİREN', s: 'Butterworth D₀=14, n=2', c: a },
    { cv: cvHP, t: 'YÜKSEK GEÇİREN', s: '1 − LP · kenarlar öne çıkar', c: PAL.amber },
    { cv: cvBP, t: 'BANT GEÇİREN', s: 'Gauss D₀=20, bw=5', c: PAL.violet },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 250;
    box(ctx, x, 168, 234, 356, c.t, { accent: c.c, sub: c.s });
    if (c.cv) drawCv(ctx, c.cv, x + 14, 214, 206, 206, { r: 10, fit: 'cover', smooth: false });
    const sy = 218 + mod(t * 0.17 + i * 0.1, 1) * 196;
    D.line(ctx, x + 14, sy, x + 222, sy, { color: withAlpha(c.c, 0.35), lw: 1.2 });
    D.text(ctx, i === 0 ? 'referans' : i === 1 ? 'bulanık, gürültü azaldı' : i === 2 ? 'kenar + gürültü güçlendi' : 'belirli ölçek dokular', x + 14, 482, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  });
  // Sağ: maske eğrileri
  box(ctx, 1080, 168, 460, 356, 'MASKE EĞRİLERİ H(D)', { accent: a, sub: 'D = merkezden radyal frekans' });
  {
    const px = 1112, py = 226, pw = 396, ph = 216;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.plot(ctx, (Dv) => -lpMask(14, 2)(Dv * 34), { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.6, samples: 100 });
    D.plot(ctx, (Dv) => -hpMask(14, 2)(Dv * 34), { x: px, y: py + ph, w: pw, amp: ph, color: PAL.amber, lw: 2.4, samples: 100 });
    D.plot(ctx, (Dv) => -bpMask(20, 5)(Dv * 34), { x: px, y: py + ph, w: pw, amp: ph, color: PAL.violet, lw: 2.4, samples: 120 });
    const d0x = px + (14 / 34) * pw;
    D.line(ctx, d0x, py, d0x, py + ph, { color: 'rgba(255,255,255,0.3)', lw: 1, dash: [4, 4] });
    D.text(ctx, 'D₀=14', d0x + 6, py + 16, { size: 10.5, family: 'mono', weight: 600, color: a });
    D.text(ctx, 'alçak', px + 10, py + 16, { size: 11, family: 'mono', weight: 600, color: a });
    D.text(ctx, 'yüksek', px + 70, py + 16, { size: 11, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, 'bant', px + 136, py + 16, { size: 11, family: 'mono', weight: 600, color: PAL.violet });
    D.text(ctx, 'D → 32 (Nyquist)', px + pw, py + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    D.text(ctx, 'H', px - 8, py + 12, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    const mv = T.pulse(t, 0.5) * 32;
    const mx = px + (mv / 34) * pw;
    D.line(ctx, mx, py, mx, py + ph, { color: 'rgba(255,255,255,0.25)', lw: 1, dash: [3, 4] });
    D.glowDot(ctx, mx, py + ph - lpMask(14, 2)(mv) * ph, 3.6, a, 8, 1);
  }
  // Alt bilgi
  box(ctx, 70, 544, 1470, 128, 'İDEAL KESİM vs YUMUŞAK GEÇİŞ', { accent: b, sub: 'Gibbs olayı' });
  D.paragraph(ctx, 'İdeal (dikdörtgen) alçak geçiren maske keskin bir kesim yapar ama uzamsal alanda halka biçimli Gibbs salınımları üretir. Gauss maskesi halkasız yumuşak bulanıklık verir; Butterworth derecesi n kesimin keskinliğini ayarlar. D₀ küçüldükçe daha çok yüksek frekans atılır, görüntü daha çok bulanıklaşır.', 92, 586, 1420, { size: 13.2, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 2 });
  D.text(ctx, 'H_Butter(D) = 1 / (1 + (D/D₀)^(2n))  ·  H_HP = 1 − H_LP  ·  H_Gauss_bant = exp(−(D−D₀)² / 2bw²)', 92, 648, { size: 12, family: 'mono', color: b });
  footerNote(ctx, E, 'Dünya görselinin her RGB kanalına 64×64 gerçek FFT, maske çarpımı ve ters FFT uygulandı.');
}

// ===========================================================================
// Sahne 4 — Periyodik Gürültü ve Çentik Filtre
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Periyodik Gürültü ve Çentik Filtre', 'Uzamsal alanda dalga gibi görünen parazit, spektrumda iki parlak noktadır: onları sıfırlamak yeter.');
  const rel = 'img/samples/earth.webp';
  const FX = 10, FY = 6;
  const data = cached('notch_demo', rel, N, (src) => {
    const w = N, h = N;
    const noisy = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const nz = 20 * Math.sin(TAU * (FX * x + FY * y) / N + 0.5);
      for (let ch = 0; ch < 3; ch++) noisy[i + ch] = I.clamp255(src.rgba[i + ch] + nz);
      noisy[i + 3] = 255;
    }
    const grayN = I.rgbToGray(noisy, w, h);
    const spec = spectrumOf(grayN, w, h);
    const r0 = 4.2;
    const mask = (D, kx, ky) => {
      const d1 = Math.hypot(kx - FX, ky - FY), d2 = Math.hypot(kx + FX, ky + FY);
      return (d1 < r0 || d2 < r0) ? 0 : 1;
    };
    const clean = new Uint8ClampedArray(w * h * 4);
    for (let ch = 0; ch < 3; ch++) {
      const plane = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) plane[i] = noisy[i * 4 + ch];
      const f = I.filterFrequencyChannel(plane, w, h, mask);
      for (let i = 0; i < w * h; i++) clean[i * 4 + ch] = f.out[i];
    }
    for (let i = 3; i < clean.length; i += 4) clean[i] = 255;
    // 1B profil: y = 32 satırı
    const profN = [], profC = [], profO = [];
    for (let x = 0; x < w; x++) {
      const yn = 0.2126 * noisy[(32 * w + x) * 4] + 0.7152 * noisy[(32 * w + x) * 4 + 1] + 0.0722 * noisy[(32 * w + x) * 4 + 2];
      const yc = 0.2126 * clean[(32 * w + x) * 4] + 0.7152 * clean[(32 * w + x) * 4 + 1] + 0.0722 * clean[(32 * w + x) * 4 + 2];
      const yo = 0.2126 * src.rgba[(32 * w + x) * 4] + 0.7152 * src.rgba[(32 * w + x) * 4 + 1] + 0.0722 * src.rgba[(32 * w + x) * 4 + 2];
      profN.push(yn); profC.push(yc); profO.push(yo);
    }
    return { noisyCv: cvFromRgba(noisy, w, h), cleanCv: cvFromRgba(clean, w, h), spec, profN, profC, profO };
  });
  const orig = thumb(rel, N);
  if (data) {
    const cards = [
      { t: 'GÜRÜLTÜLÜ GİRİŞ', s: '20·sin(2π(10x+6y)/64)', cv: data.noisyCv, c: PAL.amber },
      { t: 'SPEKTRUM', s: 'iki eşlenik tepe', heat: data.spec, c: a },
      { t: 'ÇENTİK FİLTRE SONRASI', s: 'r₀ = 4 px · iki disk sıfırlandı', cv: data.cleanCv, c: b },
    ];
    cards.forEach((c, i) => {
      const x = 70 + i * 268;
      box(ctx, x, 168, 252, 356, c.t, { accent: c.c, sub: c.s });
      if (c.cv) drawCv(ctx, c.cv, x + 14, 214, 224, 224, { r: 10, fit: 'cover', smooth: false });
      if (c.heat) {
        ctx.save(); D.roundRect(ctx, x + 14, 214, 224, 224, 10); ctx.clip();
        drawHeat(ctx, c.heat.spec, N, N, x + 14, 214, 224, 224, { smooth: true });
        ctx.restore();
        D.roundRect(ctx, x + 14, 214, 224, 224, 10); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
        // işaretli tepeler
        const cx = x + 14 + 112, cy = 214 + 112, sc = 224 / N;
        [[FX, FY], [-FX, -FY]].forEach(([fx, fy], k) => {
          const px = cx + fx * sc, py = cy + fy * sc;
          const pul = 9 + 3 * Math.sin(t * 3 + k * 1.5);
          D.circle(ctx, px, py, pul, { stroke: PAL.amber, lw: 1.8 });
          D.glowDot(ctx, px, py, 2.6, PAL.amber, 9, 1);
        });
        D.tag(ctx, cx + 16, cy - 12, 'DC', { color: '#081018', bg: '#fff', size: 8.8, weight: 700, padX: 4, padY: 2.5, r: 4 });
      }
      D.text(ctx, i === 0 ? 'dalga deseni görünür' : i === 1 ? 'gürültü = ±(10, 6) çifti' : 'desen kayboldu, görüntü korundu', x + 14, 484, { size: 10.4, family: 'mono', color: 'rgba(204,220,242,0.58)' });
      if (i < 2) arrowTag(ctx, x + 250, 326, x + 268, 326, '', { color: b, lw: 2 });
    });
    // Sağ: profiller + açıklama
    box(ctx, 886, 168, 654, 252, 'SATIR PROFİLİ (y = 32): DALGA → DÜZ', { accent: a, sub: 'çentik öncesi / sonrası' });
    {
      const px = 916, py = 226, pw = 590, ph = 132;
      D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
      const yMin = 24, yMax = 226;
      const toY = (v) => py + ph - ((v - yMin) / (yMax - yMin)) * ph;
      const drawP = (arr, col, lw, dash = null) => {
        ctx.save(); ctx.beginPath();
        arr.forEach((v, i) => { const x = px + (i / (arr.length - 1)) * pw; const y = toY(v); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
        ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.restore();
      };
      drawP(data.profN, withAlpha(PAL.amber, 0.8), 1.8);
      drawP(data.profC, b, 2.6);
      drawP(data.profO, 'rgba(255,255,255,0.28)', 1.2, [4, 4]);
      D.text(ctx, 'gürültülü', px + 8, py + 18, { size: 11, family: 'mono', weight: 600, color: PAL.amber });
      D.text(ctx, 'temizlenmiş', px + 74, py + 18, { size: 11, family: 'mono', weight: 600, color: b });
      D.text(ctx, 'özgün', px + 154, py + 18, { size: 11, family: 'mono', weight: 600, color: 'rgba(255,255,255,0.5)' });
      const mv = mod(t * 0.25, 1) * (N - 1);
      D.line(ctx, px + (mv / (N - 1)) * pw, py, px + (mv / (N - 1)) * pw, py + ph, { color: 'rgba(255,255,255,0.3)', lw: 1, dash: [3, 4] });
      D.text(ctx, 'x →', px + pw, py + ph + 20, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
    }
    box(ctx, 886, 440, 654, 232, 'ÇENTİK (NOTCH) MASKE', { accent: b, sub: 'eşlenik simetrik iki disk' });
    D.text(ctx, 'H(kx,ky) = 0,  (kx∓10)² + (ky∓6)² < r₀²', 914, 502, { size: 15, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, 'aksi halde H = 1', 914, 532, { size: 13, family: 'mono', color: b });
    D.paragraph(ctx, 'Bir gerçek görüntünün spektrumu eşlenik simetriktir: her bozulmanın iki eşlenik tepe olarak görünmesi bundandır. Çentiği tek tepeye değil çifte uygulamak gerekir; yoksa çıkış karmaşık (hayali) olur. r₀ büyütmek gürültüyü daha çok siler ama çevresindeki gerçek görüntü enerjisini de atar.', 914, 562, 598, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 4 });
    D.text(ctx, 'Gürültü frekansı: fx = 10, fy = 6 çevrim / 64 piksel → periyot ≈ 6,4 px', 914, 650, { size: 11, family: 'mono', color: PAL.amber });
  }
  footerNote(ctx, E, 'Gürültü ve çentik filtreleme 64×64 gerçek Dünya görseli üzerinde uygulandı; profil tek gerçek satırdan çizilir.');
}

// ===========================================================================
// Sahne 5 — Homomorfik Filtre
// ===========================================================================
function s5(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Homomorfik Filtre', 'Işık × yansıtma: log alınca toplanır; alçak frekanslı aydınlatmayı bastırıp yüksek frekanslı ayrıntıyı açarız.');
  const rel = 'img/samples/earth.webp';
  const gL = 0.5, gH = 2.0, c = 1.0, D0 = 9;
  const data = cached('homo_demo', rel, N, (src) => {
    const w = N, h = N;
    const shadow = new Float32Array(w * h);
    const shaded = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const uu = x / (w - 1), vv = y / (h - 1);
      const sh = 0.2 + 0.8 * Math.exp(-(Math.pow(uu - 0.16, 2) + Math.pow(vv - 0.22, 2)) / 0.28);
      shadow[y * w + x] = sh;
      const i = (y * w + x) * 4;
      for (let ch = 0; ch < 3; ch++) shaded[i + ch] = I.clamp255(src.rgba[i + ch] * sh);
      shaded[i + 3] = 255;
    }
    const mask = (D) => (gH - gL) * (1 - Math.exp(-c * D * D / (D0 * D0))) + gL;
    const filtered = new Uint8ClampedArray(w * h * 4);
    for (let ch = 0; ch < 3; ch++) {
      const plane = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) plane[i] = shaded[i * 4 + ch];
      const f = I.filterFrequencyChannel(plane, w, h, mask, { logSpace: true, logAdd: 1, expBack: true });
      for (let i = 0; i < w * h; i++) filtered[i * 4 + ch] = f.out[i];
    }
    // Log-domenindeki γ_L < 1 kazancı genel parlaklığı düşürmesin diye ortalamayı geri eşle
    const lum = (buf) => { let s = 0; for (let i = 0; i < w * h; i++) s += 0.2126 * buf[i * 4] + 0.7152 * buf[i * 4 + 1] + 0.0722 * buf[i * 4 + 2]; return s / (w * h); };
    const gainN = lum(shaded) / Math.max(1, lum(filtered));
    for (let i = 0; i < w * h; i++) for (let ch = 0; ch < 3; ch++) filtered[i * 4 + ch] = I.clamp255(filtered[i * 4 + ch] * gainN);
    for (let i = 3; i < filtered.length; i += 4) filtered[i] = 255;
    // log spektrum (gölgeli görüntünün log'u)
    const logGray = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) logGray[i] = Math.log(1 + (0.2126 * shaded[i * 4] + 0.7152 * shaded[i * 4 + 1] + 0.0722 * shaded[i * 4 + 2]));
    const re = Float64Array.from(logGray), im = new Float64Array(w * h);
    I.fft2d(re, im, w, h, false);
    const spec = I.logMagnitudeShifted(re, im, w, h);
    return { shadowCv: cvFromRgba(I.grayToRgb(shadow.map((v) => v * 255), w, h), w, h), shadedCv: cvFromRgba(shaded, w, h), filteredCv: cvFromRgba(filtered, w, h), spec, mask };
  });
  if (data) {
    const cards = [
      { t: 'GÖLGELİ GİRİŞ', s: 'f = i · r', cv: data.shadedCv, c: PAL.amber },
      { t: 'AYDINLATMA i', s: 'alçak frekans', cv: data.shadowCv, c: PAL.violet },
      { t: 'LOG SPEKTRUM', s: 'ln(1+f)', heat: data.spec, c: b },
      { t: 'DÜZELTİLMİŞ', s: 'γ_L=0,5 γ_H=2', cv: data.filteredCv, c: a },
    ];
    cards.forEach((c, i) => {
      const x = 70 + i * 208;
      box(ctx, x, 168, 194, 356, c.t, { accent: c.c, sub: c.s });
      if (c.cv) drawCv(ctx, c.cv, x + 12, 214, 170, 170, { r: 10, fit: 'cover', smooth: false });
      if (c.heat) {
        ctx.save(); D.roundRect(ctx, x + 12, 214, 170, 170, 10); ctx.clip();
        drawHeat(ctx, c.heat, N, N, x + 12, 214, 170, 170, { smooth: true });
        ctx.restore();
        D.roundRect(ctx, x + 12, 214, 170, 170, 10); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
      }
      const sy = 218 + mod(t * 0.17 + i * 0.12, 1) * 160;
      D.line(ctx, x + 14, sy, x + 180, sy, { color: withAlpha(c.c, 0.3), lw: 1.1 });
      D.text(ctx, i === 0 ? 'sol üst parlak, sağ alt karanlık' : i === 1 ? 'alçak frekansta enerji' : i === 2 ? 'DC çevresi parlak' : 'gölge dengelendi, ayrıntı açıldı', x + 12, 486, { size: 9.4, family: 'mono', color: 'rgba(204,220,242,0.56)', maxWidth: 172 });
    });
    // Sağ: transfer fonksiyonu
    box(ctx, 922, 168, 618, 356, 'HOMOMORFİK TRANSFER', { accent: a, sub: 'H(D) = (γH−γL)(1−e^(−cD²/D₀²)) + γL' });
    const px = 962, py = 238, pw = 534, ph = 196;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    const maxH = 2.4;
    D.plot(ctx, (d) => -data.mask(d * 32) / maxH, { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.8, samples: 120, glow: 8 });
    {
      D.line(ctx, px, py + ph - (gL / maxH) * ph, px + pw, py + ph - (gL / maxH) * ph, { color: withAlpha(b, 0.5), lw: 1.2, dash: [4, 5] });
      D.line(ctx, px, py + ph - (gH / maxH) * ph, px + pw, py + ph - (gH / maxH) * ph, { color: withAlpha(PAL.amber, 0.5), lw: 1.2, dash: [4, 5] });
      D.text(ctx, 'γ_H = 2,0 (yüksek frekans kazancı)', px + pw - 4, py + ph - (gH / maxH) * ph - 8, { size: 10.5, family: 'mono', weight: 600, color: PAL.amber, align: 'right' });
      D.text(ctx, 'γ_L = 0,5 (DC / alçak frekans)', px + pw - 4, py + ph - (gL / maxH) * ph + 16, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'right' });
      const dx = px + (D0 / 32) * pw;
      D.line(ctx, dx, py, dx, py + ph, { color: 'rgba(255,255,255,0.3)', lw: 1, dash: [4, 4] });
      D.text(ctx, `D₀=${D0}`, dx + 6, py + 18, { size: 10.5, family: 'mono', weight: 600, color: '#fff' });
      const mv = T.pulse(t, 0.45) * 32;
      const mx = px + (mv / 32) * pw;
      D.glowDot(ctx, mx, py + ph - (data.mask(mv) / maxH) * ph, 4.2, '#fff', 10, 1);
      D.text(ctx, `D=${mv.toFixed(1)} → H=${data.mask(mv).toFixed(2)}`, px + 12, py + 22, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.72)' });
      D.text(ctx, 'D (radyal frekans)', px + pw, py + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    }
    // Alt: adımlar
    box(ctx, 70, 544, 1470, 128, 'HOMOMORFİK ZİNCİR: ÇARPIM → TOPLAM → AYRI ÖLÇEKLEME', { accent: b, sub: 'f = i·r → ln f = ln i + ln r' });
    const steps = ['1 · ln(1 + f)', '2 · 2B FFT', '3 · H(D) ile çarp', '4 · 2B IFFT', '5 · exp − 1'];
    steps.forEach((st, i) => {
      const bx = 96 + i * 284;
      D.roundRect(ctx, bx, 582, 236, 46, 10); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, st, bx + 118, 610, { size: 13, family: 'mono', weight: 600, color: i === 2 ? PAL.amber : '#f5f8fd', align: 'center' });
      if (i < 4) { const s = mod(t * 0.4 + i * 0.2, 1); D.glowDot(ctx, bx + 238 + s * 44, 605, 3, b, 8, Math.sin(s * Math.PI)); }
    });
    D.text(ctx, 'Alçak frekanslı aydınlatma bastırılır (γ_L<1), yüksek frekanslı yansıtma ayrıntısı güçlendirilir (γ_H>1).', 96, 654, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  }
  footerNote(ctx, E, 'Dünya görseline sentetik gölge çarpıldı ve log–FFT–H–IFFT–exp zinciri RGB kanallarında gerçekten uygulandı. ELE490 projesine saygılı selamla.');
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else if (E.sc === 3) s4(E);
  else s5(E);
}
