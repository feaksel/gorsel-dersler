// Bölüm 02 — Noktasal İşlemler ve Histogram (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, procThumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;

const grayCvCache = new Map();
function cvFromGray(key, gray, w, h) {
  if (grayCvCache.has(key)) return grayCvCache.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d');
  cx.putImageData(new ImageData(new Uint8ClampedArray(I.grayToRgb(gray, w, h)), w, h), 0, 0);
  grayCvCache.set(key, cv);
  return cv;
}

function percentile(hist, total, p) {
  let acc = 0;
  for (let k = 0; k < hist.length; k++) { acc += hist[k]; if (acc >= total * p) return k; }
  return hist.length - 1;
}

function claheGray(gray, w, h, tiles = 8, alpha = 1.6) {
  const tw = w / tiles, th = h / tiles;
  const luts = [];
  const clipLimit = Math.max(3, Math.round((tw * th / 256) * 8 * alpha));
  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const hist = new Float64Array(256);
      const x0 = Math.round(tx * tw), x1 = Math.round((tx + 1) * tw);
      const y0 = Math.round(ty * th), y1 = Math.round((ty + 1) * th);
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) hist[Math.min(255, Math.max(0, Math.round(gray[y * w + x])))]++;
      let excess = 0;
      for (let k = 0; k < 256; k++) if (hist[k] > clipLimit) { excess += hist[k] - clipLimit; hist[k] = clipLimit; }
      const add = excess / 256;
      let cdf = 0;
      const lut = new Uint8Array(256);
      for (let k = 0; k < 256; k++) { cdf += hist[k] + add; lut[k] = Math.round(255 * clamp(cdf / (tw * th), 0, 1)); }
      luts.push(lut);
    }
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = Math.min(255, Math.max(0, Math.round(gray[y * w + x])));
      const gx = clamp((x + 0.5) / tw - 0.5, 0, tiles - 1), gy = clamp((y + 0.5) / th - 0.5, 0, tiles - 1);
      const tx0 = Math.floor(gx), ty0 = Math.floor(gy);
      const tx1 = Math.min(tiles - 1, tx0 + 1), ty1 = Math.min(tiles - 1, ty0 + 1);
      const fx = gx - tx0, fy = gy - ty0;
      const v00 = luts[ty0 * tiles + tx0][v], v10 = luts[ty0 * tiles + tx1][v], v01 = luts[ty1 * tiles + tx0][v], v11 = luts[ty1 * tiles + tx1][v];
      out[y * w + x] = lerp(lerp(v00, v10, fx), lerp(v01, v11, fx), fy);
    }
  }
  return out;
}

function shadowField(w, h) {
  const f = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / (w - 1), v = y / (h - 1);
    f[y * w + x] = 0.24 + 0.76 * Math.exp(-(Math.pow(u - 0.2, 2) + Math.pow(v - 0.25, 2)) / 0.34);
  }
  return f;
}

// ===========================================================================
// Sahne 1 — Seviye ve Kontrast
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Seviye ve Kontrast', 's = a·r + b: katsayı kontrastı, kaydırma parlaklığı değiştirir. Fazlası bilgiyi kırpar.');
  const src = thumb('img/samples/delta.webp', 96);
  let data = null;
  if (src) {
    const g = src.gray, n = g.length, hist = I.histogram(g, 256);
    const lo = percentile(hist, n, 0.01), hi = percentile(hist, n, 0.99);
    const aa = 255 / Math.max(1, hi - lo), bb = -aa * lo;
    // düşük kontrastlı sentetik giriş (gerçek görselden sıkıştırılmış)
    const low = new Float32Array(n);
    for (let i = 0; i < n; i++) low[i] = I.clamp255(136 + (g[i] - 128) * 0.42);
    const st = new Float32Array(n);
    let clipped = 0;
    for (let i = 0; i < n; i++) { const v = low[i] * 1.9 - 96; st[i] = I.clamp255(v); if (v < 0 || v > 255) clipped++; }
    const hLow = I.histogram(low, 256), hSt = I.histogram(st, 256);
    data = {
      lowCv: cvFromGray('s1low', low, 96, 96), stCv: cvFromGray('s1st', st, 96, 96),
      hLow, hSt, clippedPct: (clipped / n) * 100, a: 1.9, b: -96,
    };
  }
  box(ctx, 70, 168, 736, 500, 'KONTRAST GERME (GERÇEK GÖRSEL)', { accent: a, sub: 'Lena Deltası · 96×96 gri' });
  if (data) {
    drawCv(ctx, data.lowCv, 96, 214, 250, 250, { r: 12, smooth: false });
    drawCv(ctx, data.stCv, 442, 214, 250, 250, { r: 12, smooth: false });
    badge(ctx, 110, 238, 'GİRİŞ · DÜŞÜK KONTRAST');
    badge(ctx, 456, 238, 'ÇIKIŞ · s = 1,9r − 96');
    arrowTag(ctx, 356, 338, 430, 338, '', { color: b, lw: 2.6 });
    // histogramlar
    D.text(ctx, 'GİRİŞ HİSTOGRAMI', 96, 506, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
    histDraw(ctx, data.hLow, 96, 518, 250, 96, { color: b, fill: withAlpha(b, 0.22), lw: 1.8, log: true });
    D.text(ctx, 'ÇIKIŞ HİSTOGRAMI', 442, 506, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
    histDraw(ctx, data.hSt, 442, 518, 250, 96, { color: a, fill: withAlpha(a, 0.24), lw: 1.8, log: true });
    // canlı seçili nokta
    const mv = mod(t * 0.12, 1) * 255;
    const lx = 442 + (mv / 255) * 250;
    D.line(ctx, lx, 518, lx, 614, { color: withAlpha(PAL.amber, 0.5), lw: 1.2, dash: [3, 4] });
    // kırpma uyarısı
    D.tag(ctx, 96, 644, `Kırpılan piksel: %${data.clippedPct.toFixed(1)} · geri getirilemez`, { color: '#2a0a12', bg: PAL.red, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6 });
    D.text(ctx, 'Histogram log ölçekli gösterilir.', 712, 648, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
  }
  // Sağ üst: LUT
  box(ctx, 830, 168, 710, 244, 'DÖNÜŞÜM EĞRİSİ (LUT)', { accent: b, sub: 'her giriş değeri → tek çıkış' });
  {
    const px = 876, py = 214, pw = 350, ph = 164;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,180,0.25)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
    D.line(ctx, px, py + ph, px + pw, py, { color: 'rgba(255,255,255,0.22)', lw: 1.4, dash: [5, 6] });
    ctx.save(); ctx.beginPath();
    for (let r = 0; r <= 255; r++) {
      const s = clamp(136 * 1.9 - 96 + (r - 136) * 1.9 * 0.42, 0, 255);
      const x = px + (r / 255) * pw, y = py + ph - (s / 255) * ph;
      if (r === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = a; ctx.lineWidth = 2.8; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    const mv = T.pulse(t, 0.6);
    const r0 = mv * 255, s0 = clamp(136 * 1.9 - 96 + (r0 - 136) * 1.9 * 0.42, 0, 255);
    const mx = px + (r0 / 255) * pw, my = py + ph - (s0 / 255) * ph;
    D.line(ctx, mx, py + ph, mx, my, { color: withAlpha(PAL.amber, 0.5), lw: 1.1, dash: [3, 4] });
    D.glowDot(ctx, mx, my, 4.2, PAL.amber, 10, 1);
    D.text(ctx, `r = ${Math.round(r0)} → s = ${Math.round(s0)}`, px + 10, py + 20, { size: 11.5, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, 'giriş r →', px + pw / 2, py + ph + 22, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'center' });
    D.text(ctx, 'kesikli: kimlik (a=1, b=0)', px + 10, py + ph - 8, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.45)' });
  }
  D.text(ctx, 'a = 1,90  (kontrast)', 1270, 240, { size: 15, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'b = −96   (parlaklık)', 1270, 272, { size: 15, family: 'mono', weight: 600, color: b });
  D.paragraph(ctx, 'Parlak pikseller 255’e doyar, koyular 0’a yapışır. Kırpılan ayrıntı geri getirilemez; histogramın iki ucunu izleyin.', 1270, 304, 250, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 5 });
  // Sağ alt: özet ilke
  box(ctx, 830, 430, 710, 238, 'SEVİYE DÖNÜŞÜMÜNÜN SINIRI', { accent: PAL.amber, sub: 'özet' });
  {
    const items = [
      { l: 'Kontrast artar', v: 0.85, c: a, d: 'a > 1 → histogram yayılır' },
      { l: 'Parlaklık artar', v: 0.55, c: b, d: 'b > 0 → tüm değerler yukarı kayar' },
      { l: 'Doyuma kırpma', v: 0.4, c: PAL.red, d: '0 ve 255’te yığılma; bilgi kaybı' },
      { l: 'Tersinirlik', v: 0.72, c: PAL.green, d: 'kırpma yoksa r = (s−b)/a ile geri alınır' },
    ];
    items.forEach((it, i) => {
      const y = 474 + i * 44;
      D.text(ctx, it.l, 856, y, { size: 12.5, family: 'mono', weight: 600, color: it.c });
      D.roundRect(ctx, 1020, y - 11, 210, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, 1020, y - 11, 210 * it.v * (0.85 + 0.15 * Math.sin(t * 1.2 + i)), 10, 5); ctx.fillStyle = withAlpha(it.c, 0.8); ctx.fill();
      D.text(ctx, it.d, 1250, y, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.58)' });
    });
  }
  footerNote(ctx, E, 'Noktasal işlem: her piksel yalnızca kendi değerinden hesaplanır; komşuluk gerekmez, LUT ile O(1) uygulanır.');
}

// ===========================================================================
// Sahne 2 — Gama Düzeltme
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gama Düzeltme', 's = 255·(r/255)^γ: kuvvet yasası koyu veya parlak tonları hedefler.');
  const rel = 'img/samples/hubble.webp';
  const c1 = procThumb('g1', rel, 96, (rgba, w, h) => I.transformRGBA(rgba, w, h, { gamma: 1 }));
  const c045 = procThumb('g045', rel, 96, (rgba, w, h) => I.transformRGBA(rgba, w, h, { gamma: 0.45 }));
  const c22 = procThumb('g22', rel, 96, (rgba, w, h) => I.transformRGBA(rgba, w, h, { gamma: 2.2 }));
  const cards = [
    { cv: c1, t: 'ÖZGÜN', s: 'γ = 1 · kodlanmış', c: b },
    { cv: c045, t: 'γ = 0,45', s: 'koyu gök açılır', c: a },
    { cv: c22, t: 'γ = 2,20', s: 'görüntü koyulaşır', c: PAL.violet },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 258;
    box(ctx, x, 168, 244, 356, c.t, { accent: c.c, sub: c.s });
    if (c.cv) drawCv(ctx, c.cv, x + 14, 212, 216, 216, { r: 10, fit: 'cover' });
    // gölge/aydınlatma eğrisi mini
    D.text(ctx, i === 0 ? 's = r' : i === 1 ? 's = 255(r/255)^0,45' : 's = 255(r/255)^2,2', x + 14, 460, { size: 10.5, family: 'mono', weight: 600, color: c.c });
    // mini histogram önizleme çubuğu
    const img = thumb(rel, 96);
    if (img) {
      const gray = I.rgbToGray(I.transformRGBA(img.rgba, 96, 96, { gamma: i === 1 ? 0.45 : i === 2 ? 2.2 : 1 }), 96, 96);
      histDraw(ctx, I.histogram(gray, 64), x + 14, 474, 216, 34, { color: c.c, fill: withAlpha(c.c, 0.2), lw: 1.4, log: true });
    }
  });
  // Sağ üst: LUT ailesi
  box(ctx, 850, 168, 690, 310, 'GAMA EĞRİLERİ (LUT)', { accent: a, sub: 'giriş 0–255 → çıkış 0–255' });
  {
    const px = 900, py = 220, pw = 380, ph = 216;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py + ph, px + pw, py, { color: 'rgba(255,255,255,0.2)', lw: 1.4, dash: [5, 6] });
    const curves = [{ g: 0.45, c: a }, { g: 2.2, c: PAL.violet }];
    curves.forEach((cv) => D.plot(ctx, (u) => -Math.pow(u, cv.g), { x: px, y: py + ph, w: pw, amp: ph, color: cv.c, lw: 2.6, samples: 120, glow: 8 }));
    const gm = 0.45 + (Math.sin(t * 0.4) * 0.5 + 0.5) * (2.2 - 0.45);
    const mv = T.pulse(t, 0.5) * 0.96;
    const mx = px + mv * pw, my = py + ph - Math.pow(mv, gm) * ph;
    D.line(ctx, mx, py + ph, mx, my, { color: withAlpha(PAL.amber, 0.45), lw: 1, dash: [3, 4] });
    D.glowDot(ctx, mx, my, 4.5, PAL.amber, 10, 1);
    D.text(ctx, `γ = ${gm.toFixed(2)} · r = ${Math.round(mv * 255)} → s = ${Math.round(Math.pow(mv, gm) * 255)}`, px + 12, py + 22, { size: 12, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, 'giriş r →', px + pw, py + ph + 26, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    D.text(ctx, 'gri (γ=1)', px + 12, py + ph - 10, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.45)' });
  }
  D.text(ctx, 'γ < 1', 1320, 250, { size: 15, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, 'Eğri yukarı kavislenir; koyu pikseller hızla parlar, gölge ayrıntı belirir. Gürültü de büyür.', 1320, 268, 200, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 3 });
  D.text(ctx, 'γ > 1', 1320, 356, { size: 15, family: 'mono', weight: 600, color: PAL.violet });
  D.paragraph(ctx, 'Eğri aşağı kavislenir; görüntü kararır, parlak bölgeler sıkışır.', 1320, 374, 200, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 3 });

  // Sağ alt: özet
  box(ctx, 850, 496, 690, 172, null, { r: 18 });
  D.text(ctx, 'GAMA NEREDE KULLANILIR?', 874, 530, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.paragraph(ctx, 'Ekran ve kamera aktarımını dengelemek, düşük ışıklı güvenlik kameralarında gölge açmak, mikroskop ve röntgende koyu bölgeleri görünür kılmak için. Tekildir: r = 255·(s/255)^(1/γ).', 874, 556, 640, { size: 13.2, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 3 });
  const sweep = 874 + mod(t * 0.2, 1) * 640;
  D.line(ctx, sweep, 628, sweep, 648, { color: withAlpha(PAL.amber, 0.55), lw: 2 });
  footerNote(ctx, E, 'Görsel: Hubble Ultra Derin Alan (NASA/ESA, kamu malı) gerçekten γ=0,45 ve γ=2,2 ile dönüştürüldü.');
}

// ===========================================================================
// Sahne 3 — Histogram Eşitleme
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Histogram Eşitleme', 'Kümülatif dağılım (CDF) gri seviyeleri geniş bir aralığa yayar: s = (L−1)·c(k).');
  const src = thumb('img/samples/delta.webp', 96);
  let data = null;
  if (src) {
    const n = 96 * 96, g = src.gray;
    const low = new Float32Array(n);
    for (let i = 0; i < n; i++) low[i] = I.clamp255(72 + (g[i] - 128) * 0.36);
    const histLow = I.histogram(low, 256);
    const lut = I.equalizeLut(histLow, n, 256);
    const eq = new Float32Array(n);
    for (let i = 0; i < n; i++) eq[i] = lut[Math.min(255, Math.max(0, Math.round(low[i])))];
    const cdf = new Float32Array(256); let acc = 0;
    for (let k = 0; k < 256; k++) { acc += histLow[k]; cdf[k] = acc / n; }
    data = {
      lowCv: cvFromGray('s3low', low, 96, 96), eqCv: cvFromGray('s3eq', eq, 96, 96),
      histLow, histEq: I.histogram(eq, 256), cdf, lut, low, eq,
    };
  }
  box(ctx, 70, 168, 456, 286, 'GİRİŞ: DÜŞÜK KONTRAST', { accent: b, sub: 'dar gri aralık' });
  box(ctx, 568, 168, 456, 286, 'ÇIKIŞ: EŞİTLENMİŞ', { accent: a, sub: 'seviyeler tüm aralığa yayıldı' });
  if (data) {
    drawCv(ctx, data.lowCv, 90, 210, 190, 190, { r: 10, smooth: false });
    histDraw(ctx, data.histLow, 300, 236, 204, 104, { color: b, fill: withAlpha(b, 0.26), lw: 1.8 });
    D.text(ctx, 'ham histogram', 300, 360, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    // CDF eğrisi mini
    D.plot(ctx, (uu) => -data.cdf[Math.min(255, Math.round(uu * 255))], { x: 300, y: 348, w: 204, amp: 62, color: PAL.amber, lw: 2, samples: 100 });
    D.text(ctx, 'CDF', 504, 300, { size: 10.5, family: 'mono', weight: 600, color: PAL.amber, align: 'right' });

    drawCv(ctx, data.eqCv, 588, 210, 190, 190, { r: 10, smooth: false });
    histDraw(ctx, data.histEq, 798, 236, 204, 104, { color: a, fill: withAlpha(a, 0.26), lw: 1.8 });
    D.text(ctx, 'eşitlenmiş histogram', 798, 360, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    // akış okları
    for (let k = 0; k < 5; k++) {
      const s = mod(t * 0.35 + k / 5, 1);
      D.glowDot(ctx, lerp(544, 562, s), 280 + Math.sin(k * 1.4) * 30, 3.4, k % 2 ? a : b, 10, Math.sin(s * Math.PI));
    }
  }
  badge(ctx, 470, 300, 'CDF → LUT');

  // Sağ: formül
  box(ctx, 1050, 168, 490, 286, 'DÖNÜŞÜM', { accent: a, sub: 'standart form' });
  D.text(ctx, 'c(k) = Σ_{j≤k} h(j) / (M·N)', 1074, 228, { size: 16, family: 'mono', color: '#f5f8fd' });
  D.text(ctx, 's_k = round( (L−1)·c(k) )', 1074, 262, { size: 16, family: 'mono', color: a });
  D.text(ctx, 'L = 256  ·  M·N = 9216 piksel', 1074, 294, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  D.paragraph(ctx, 'Eşitleme doğrusal değildir; piksellerin sırasını bozmaz ama farklarını yeniden düzenler. Gürültü de güçlenebilir.', 1074, 326, 444, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 3 });
  D.tag(ctx, 1074, 412, '%1–%99 yüzdelik dilim önerilir', { color: PAL.amber, bg: withAlpha(PAL.amber, 0.1), border: withAlpha(PAL.amber, 0.3), size: 10.5, upper: false });

  // Alt: CDF eşleme grafiği
  box(ctx, 70, 476, 1470, 194, 'CDF TABANLI EŞLEME: r → s', { accent: PAL.amber, sub: '8 bit örnek' });
  if (data) {
    const px = 130, py = 524, pw = 900, ph = 112;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.line(ctx, px, py + ph, px + pw, py, { color: 'rgba(255,255,255,0.18)', lw: 1.2, dash: [5, 6] });
    D.plot(ctx, (uu) => -data.cdf[Math.min(255, Math.round(uu * 255))], { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.8, samples: 180, glow: 10 });
    const mv = mod(t * 0.13, 0.94) * 255;
    const c = data.cdf[Math.round(mv)];
    const mx = px + (mv / 255) * pw, my = py + ph - c * ph;
    D.line(ctx, mx, py + ph, mx, my, { color: withAlpha(PAL.amber, 0.5), lw: 1.2, dash: [3, 4] });
    D.line(ctx, px, my, mx, my, { color: withAlpha(PAL.amber, 0.35), lw: 1.2, dash: [3, 4] });
    D.glowDot(ctx, mx, my, 4.8, PAL.amber, 12, 1);
    D.text(ctx, `r = ${Math.round(mv)} → c = ${c.toFixed(3)} → s = ${Math.round(c * 255)}`, px + 14, py + 22, { size: 13.5, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, 'giriş gri seviye r →', px + pw, py + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    D.text(ctx, 'c', px - 10, py + 12, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    // örnek eşleme kartları (gerçek verilerden)
    const samples = [64, 100, 128, 160, 192].map((lv) => ({ lv, out: data.lut[lv] }));
    samples.forEach((s, i) => {
      const bx = 1080 + (i % 3) * 146, by = 532 + Math.floor(i / 3) * 54;
      D.roundRect(ctx, bx, by, 136, 44, 9); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, `${s.lv}`, bx + 12, by + 28, { size: 13, family: 'mono', weight: 600, color: b });
      D.text(ctx, '→', bx + 52, by + 28, { size: 13, family: 'mono', color: 'rgba(204,220,242,0.5)' });
      D.text(ctx, `${s.out}`, bx + 76, by + 28, { size: 13, family: 'mono', weight: 600, color: a });
    });
    D.text(ctx, 'gerçek LUT’tan örnekler', 1080, 650, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.45)' });
  }
  footerNote(ctx, E, 'Eşitleme sonrası kullanılan seviye aralığı genişler; ancak düzgün dağılım her zaman görsel olarak “en iyi” değildir.');
}

// ===========================================================================
// Sahne 4 — CLAHE: Yerel Kontrast
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('CLAHE: Yerel Kontrast', 'Kontrast Sınırlı Adaptif Histogram Eşitleme: 4×4 karolara böl, histogramı kırp, bilineer birleştir.');
  const src = thumb('img/samples/earth.webp', 96);
  let data = null;
  if (src) {
    const n = 96 * 96, g = src.gray, sh = shadowField(96, 96);
    const shadowed = new Float32Array(n);
    for (let i = 0; i < n; i++) shadowed[i] = I.clamp255(g[i] * sh[i]);
    const hist = I.histogram(shadowed, 256);
    const lut = I.equalizeLut(hist, n, 256);
    const glob = new Float32Array(n);
    for (let i = 0; i < n; i++) glob[i] = lut[Math.min(255, Math.max(0, Math.round(shadowed[i])))];
    const TILES = 4;
    const cl = claheGray(shadowed, 96, 96, TILES, 0.8);
    data = {
      shCv: cvFromGray('s4sh', shadowed, 96, 96), glCv: cvFromGray('s4gl', glob, 96, 96), clCv: cvFromGray('s4cl', cl, 96, 96),
      shadowed, cl, sh, TILES,
    };
  }
  box(ctx, 70, 168, 736, 500, 'EŞİT OLMAYAN IŞIKTA ÜÇ YAKLAŞIM', { accent: a, sub: 'gerçek Earth görseli + sentetik gölge' });
  const cards = [
    { cv: data?.shCv, t: '1 · GİRİŞ', s: 'sol üst parlak, sağ alt gölgeli', c: PAL.amber },
    { cv: data?.glCv, t: '2 · KÜRESEL EŞİTLEME', s: 'bir CDF tüm görüntüye', c: b },
    { cv: data?.clCv, t: '3 · CLAHE (4×4 karo)', s: 'yerel CDF + kırpma + interpolasyon', c: a },
  ];
  cards.forEach((c, i) => {
    const x = 92 + i * 232;
    D.text(ctx, c.t, x, 218, { size: 11, family: 'mono', weight: 600, color: c.c, ls: 0.8 });
    if (c.cv) drawCv(ctx, c.cv, x, 232, 208, 208, { r: 12, smooth: false });
    D.paragraph(ctx, c.s, x, 462, 208, { size: 11.2, weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.4, maxLines: 2 });
    if (i < 2) arrowTag(ctx, x + 209, 336, x + 230, 336, '', { color: b, lw: 2.2 });
  });
  // alt kural
  D.text(ctx, 'Her karo ayrı histogram → CDF → kırpma sınırı (clip limit) → komşu 4 karo arasında bilineer ağırlık.', 96, 566, { size: 12.5, family: 'mono', color: 'rgba(204,220,242,0.62)' });
  // 4×4 karo görselleştirmesi
  const gx = 100, gy = 588, cell = 22;
  if (data) {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = gx + c * cell, y = gy + r * cell;
      D.roundRect(ctx, x, y, cell - 2, cell - 2, 3); ctx.fillStyle = withAlpha(c === 2 && r === 1 ? a : b, 0.25 + 0.12 * Math.sin(t * 2 + c + r)); ctx.fill();
      if (c === 2 && r === 1) { ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke(); }
    }
    D.text(ctx, 'karo ızgarası 4×4 · 24×24 piksel/karo', 206, 644, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  }

  // Sağ: karo mekanizması
  box(ctx, 830, 168, 710, 500, 'BİR KARONUN İÇİNDE', { accent: b, sub: 'kırpma + bilineer' });
  if (data) {
    // aktif karo histogramı (3,2) — 4×4 karo, 24×24 px
    const tx = 2, ty = 1, tw = 24;
    const hist = new Float64Array(256);
    for (let y = ty * tw; y < (ty + 1) * tw; y++) for (let x = tx * tw; x < (tx + 1) * tw; x++) hist[Math.round(data.shadowed[y * 96 + x])]++;
    const sum = tw * tw;
    const clipLimit = Math.max(4, Math.round((sum / 256) * 8 * 0.8));
    const hx = 868, hy = 236, hw = 286, hh = 136;
    D.line(ctx, hx, hy + hh, hx + hw, hy + hh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.line(ctx, hx, hy, hx, hy + hh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    let mx = 1; for (let k = 0; k < 256; k++) if (hist[k] > mx) mx = hist[k];
    for (let k = 0; k < 256; k++) if (hist[k] > 0) {
      const bh = Math.min(1, hist[k] / mx) * hh;
      const bhClip = Math.min(1, Math.min(hist[k], clipLimit) / mx) * hh;
      const x = hx + (k / 255) * hw;
      ctx.fillStyle = hist[k] > clipLimit ? withAlpha(PAL.red, 0.55) : withAlpha(b, 0.55);
      ctx.fillRect(x, hy + hh - bh, 2, bh);
      ctx.fillStyle = withAlpha(a, 0.8);
      ctx.fillRect(x, hy + hh - bhClip, 2, bhClip);
    }
    const cy = clamp(hy + hh - (clipLimit / mx) * hh, hy + 16, hy + hh - 4);
    D.line(ctx, hx, cy, hx + hw, cy, { color: PAL.amber, lw: 1.6, dash: [5, 5] });
    D.text(ctx, `kırpma sınırı = ${clipLimit} piksel`, hx + hw, cy - 6, { size: 10.5, family: 'mono', weight: 600, color: PAL.amber, align: 'right' });
    D.text(ctx, `karo (${tx + 1}, ${ty + 1}) histogramı · ${sum} piksel`, hx, hy - 14, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.65)' });
    D.text(ctx, 'kırmızı: kırpılan tepe · kütle tüm seviyelere dağıtılır', hx, hy + hh + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });

    // LUT ve bilinear ağırlık
    const lx = 1190, ly = 236, lw = 300, lh = 136;
    D.line(ctx, lx, ly + lh, lx + lw, ly + lh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.line(ctx, lx, ly, lx, ly + lh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    // bu karonun kırpılmış LUT'u
    const clipH = Float64Array.from(hist); let excess = 0;
    for (let k = 0; k < 256; k++) if (clipH[k] > clipLimit) { excess += clipH[k] - clipLimit; clipH[k] = clipLimit; }
    let cdf = 0; const lut = new Float32Array(256);
    for (let k = 0; k < 256; k++) { cdf += clipH[k] + excess / 256; lut[k] = clamp(cdf / sum, 0, 1); }
    D.plot(ctx, (uu) => -lut[Math.min(255, Math.round(uu * 255))], { x: lx, y: ly + lh, w: lw, amp: lh, color: a, lw: 2.6, samples: 160, glow: 8 });
    D.line(ctx, lx, ly + lh, lx + lw, ly, { color: 'rgba(255,255,255,0.18)', lw: 1.2, dash: [5, 6] });
    const mv = T.pulse(t, 0.45) * 255;
    const mxp = lx + (mv / 255) * lw, myp = ly + lh - lut[Math.round(mv)] * lh;
    D.glowDot(ctx, mxp, myp, 4.2, PAL.amber, 10, 1);
    D.text(ctx, 'karo CDF eğrisi (kırpılmış)', lx, ly - 14, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.65)' });
    D.text(ctx, `r=${Math.round(mv)} → s=${Math.round(lut[Math.round(mv)] * 255)}`, lx + lw, ly + 20, { size: 11, family: 'mono', weight: 600, color: PAL.amber, align: 'right' });

    // Bilinear ağırlık karesi
    const bx = 870, by = 444, bs = 150;
    D.roundRect(ctx, bx, by, bs, bs, 10); ctx.fillStyle = 'rgba(5,10,20,0.7)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    const px = bx + 30 + T.pulse(t, 0.5) * (bs - 66), py = by + 30 + T.pulse(t, 0.37, 1.2) * (bs - 66);
    const cw = (bs - 60) / 2;
    const pts = [[bx + 30, by + 30], [bx + 30 + cw, by + 30], [bx + 30, by + 30 + cw], [bx + 30 + cw, by + 30 + cw]];
    pts.forEach(([qx, qy], i) => {
      D.line(ctx, px, py, qx, qy, { color: withAlpha(i === 0 || i === 3 ? a : b, 0.5), lw: 1.4, dash: [3, 4] });
      D.circle(ctx, qx, qy, 5, { fill: i === 0 || i === 3 ? withAlpha(a, 0.8) : withAlpha(b, 0.8) });
    });
    D.line(ctx, bx + 30, by + 30 + cw, px, py, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.glowDot(ctx, px, py, 3.6, PAL.amber, 8, 1);
    D.text(ctx, 'bilineer ağırlıklar', bx, by + bs + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });

    D.paragraph(ctx, 'Karo merkezlerindeki dönüşümler arasında bilineer interpolasyon, karo sınırlarının görünmesini engeller. Kırpma sınırı gürültünün aşırı büyümesini denetler; α arttıkça yerel kontrast ve gürültü birlikte artar.', 1050, 452, 456, { size: 13, weight: 500, color: PAL.muted, lh: 1.52, maxLines: 4 });
    D.text(ctx, 'L_clip = (S/H)·(1 + α/100)', 1050, 606, { size: 11.5, family: 'mono', weight: 600, color: b });
    D.text(ctx, 'CLAHE: Zuiderveld, 1994', 1050, 634, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.45)' });
  }
  footerNote(ctx, E, 'Küresel eşitleme parlak tarafı patlatıp gölgeyi gürültüyle doldurur; CLAHE her bölgenin kendi dağılımına uyum sağlar.');
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
