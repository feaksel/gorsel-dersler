// Bölüm 09 — Renk ve Çok Bantlı Görüntüler (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, histDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;
const c9 = new Map();

function lin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function rgbToLab(r, g, b) {
  const R = lin(r), G = lin(g), B = lin(b);
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047;
  const Y = 0.2126 * R + 0.7152 * G + 0.0722 * B;
  const Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(X), fy = f(Y), fz = f(Z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
function deltaE(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
function hsv2rgb(h, s, v) {
  const c = v * s, hp = (((h % 360) + 360) % 360) / 60, x = c * (1 - Math.abs((hp % 2) - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (hp < 1) [r, g, b] = [c, x, 0]; else if (hp < 2) [r, g, b] = [x, c, 0]; else if (hp < 3) [r, g, b] = [0, c, x];
  else if (hp < 4) [r, g, b] = [0, x, c]; else if (hp < 5) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
function rgbaCv(rgba, w, h, key) {
  if (c9.has(key)) return c9.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  c9.set(key, cv); return cv;
}
function grayCv(gray, w, h, key, col = null) {
  if (c9.has(key)) return c9.get(key);
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    if (col) { out[i * 4] = col[0]; out[i * 4 + 1] = col[1]; out[i * 4 + 2] = col[2]; }
    else { const v = I.clamp255(Math.round(gray[i])); out[i * 4] = v; out[i * 4 + 1] = v; out[i * 4 + 2] = v; }
    out[i * 4 + 3] = 255;
  }
  return rgbaCv(out, w, h, key);
}

// ===========================================================================
// Sahne 1 — Renk Uzayları
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Renk Uzayları: RGB, YCbCr, Lab', 'Aynı renk farklı koordinatlarla yazılabilir: cihaz RGB, sıkıştırma YCbCr, algı Lab ister.');
  const S = 80;
  const data = c9.get('ch9_color') || (() => {
    const src = thumb('img/samples/delta.webp', S);
    if (!src) return null;
    const w = S, h = S;
    const Y = new Float32Array(w * h), Cb = new Float32Array(w * h), Cr = new Float32Array(w * h);
    const yRgba = new Uint8ClampedArray(w * h * 4), cbRgba = new Uint8ClampedArray(w * h * 4), crRgba = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const R = src.rgba[i * 4], G = src.rgba[i * 4 + 1], B = src.rgba[i * 4 + 2];
      const y = 0.299 * R + 0.587 * G + 0.114 * B;
      const cb = 128 - 0.168736 * R - 0.331264 * G + 0.5 * B;
      const cr = 128 + 0.5 * R - 0.418688 * G - 0.081312 * B;
      Y[i] = y; Cb[i] = cb; Cr[i] = cr;
      const v = I.clamp255(Math.round(y));
      yRgba[i * 4] = v; yRgba[i * 4 + 1] = v; yRgba[i * 4 + 2] = v; yRgba[i * 4 + 3] = 255;
      const cbv = I.clamp255(Math.round(128 + (cb - 128) * 1.8));
      const crv = I.clamp255(Math.round(128 + (cr - 128) * 1.8));
      cbRgba[i * 4] = Math.round(cbv * 0.45); cbRgba[i * 4 + 1] = Math.round(cbv * 0.72); cbRgba[i * 4 + 2] = cbv; cbRgba[i * 4 + 3] = 255;
      crRgba[i * 4] = crv; crRgba[i * 4 + 1] = Math.round(crv * 0.62); crRgba[i * 4 + 2] = Math.round(crv * 0.6); crRgba[i * 4 + 3] = 255;
    }
    const res = { src, cvY: rgbaCv(yRgba, w, h, 'c_y'), cvCb: rgbaCv(cbRgba, w, h, 'c_cb'), cvCr: rgbaCv(crRgba, w, h, 'c_cr'), Y, Cb, Cr };
    c9.set('ch9_color', res);
    return res;
  })();
  box(ctx, 70, 168, 760, 504, 'YCbCr AYRIŞTIRMA (GERÇEK GÖRSEL)', { accent: b, sub: 'parlaklık + iki renk farkı kanalı' });
  if (data) {
    const items = [
      { cv: data.src.canvas, t: 'RGB özgün', s: '3 kanal', c: '#fff' },
      { cv: data.cvY, t: 'Y (luma)', s: '0,299R + 0,587G + 0,114B', c: b },
      { cv: data.cvCb, t: 'Cb (mavi fark)', s: '128 − 0,169R − 0,331G + 0,5B', c: a },
      { cv: data.cvCr, t: 'Cr (kırmızı fark)', s: '128 + 0,5R − 0,419G − 0,081B', c: PAL.amber },
    ];
    items.forEach((it, i) => {
      const x = 92 + i * 182;
      drawCv(ctx, it.cv, x, 216, 166, 166, { r: 10, smooth: false });
      D.text(ctx, it.t, x, 402, { size: 11.5, family: 'mono', weight: 600, color: it.c });
      D.text(ctx, it.s, x, 424, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.52)', maxWidth: 166 });
      if (i > 0) {
        const s = mod(t * 0.3 + i * 0.2, 1);
        D.glowDot(ctx, x + 84, 216 + s * 166, 3, it.c, 9, Math.sin(s * Math.PI));
      }
    });
    D.paragraph(ctx, 'Y kanalı tüm ayrıntıyı taşır; Cb ve Cr daha yumuşaktır. JPEG ve video, renk farkı kanallarını yarı çözünürlükte saklayarak (4:2:0) gözün fark etmediği veriyi atar. Bu yüzden parlaklık kanalı ayrı tutulur.', 92, 468, 700, { size: 13, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
    D.text(ctx, 'RGB → YCbCr dönüşümü doğrusaldır ve tersinirdir (tam duyarlıkta).', 92, 556, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.56)' });
    // örnek dönüşüm
    const px = Math.round(40), py = Math.round(44);
    const idx = py * S + px;
    D.roundRect(ctx, 92, 582, 700, 62, 10); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    D.text(ctx, `Örnek piksel (${px},${py}):  RGB (${data.src.rgba[idx * 4]}, ${data.src.rgba[idx * 4 + 1]}, ${data.src.rgba[idx * 4 + 2]})`, 108, 608, { size: 12.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `→ Y = ${data.Y[idx].toFixed(1)}, Cb = ${data.Cb[idx].toFixed(1)}, Cr = ${data.Cr[idx].toFixed(1)}`, 108, 632, { size: 12.5, family: 'mono', color: b });
  }
  // Sağ üst: Lab renk farkı
  box(ctx, 860, 168, 680, 300, 'CIE Lab VE ALGISAL RENK FARKI', { accent: a, sub: 'ΔE*ab = √(ΔL² + Δa² + Δb²)' });
  {
    const hA = mod(t * 22, 360), hB = hA + 38;
    const cA = hsv2rgb(hA, 0.68, 0.86), cB = hsv2rgb(hB, 0.52, 0.96);
    const lA = rgbToLab(...cA), lB = rgbToLab(...cB);
    const dE = deltaE(lA, lB);
    D.roundRect(ctx, 890, 220, 190, 130, 14); ctx.fillStyle = `rgb(${cA.join(',')})`; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.4; ctx.stroke();
    D.roundRect(ctx, 1098, 220, 190, 130, 14); ctx.fillStyle = `rgb(${cB.join(',')})`; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, 'renk A', 890, 372, { size: 11, family: 'mono', weight: 600, color: '#fff' });
    D.text(ctx, `L*=${lA[0].toFixed(0)} a*=${lA[1].toFixed(0)} b*=${lA[2].toFixed(0)}`, 890, 394, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.65)' });
    D.text(ctx, 'renk B', 1098, 372, { size: 11, family: 'mono', weight: 600, color: '#fff' });
    D.text(ctx, `L*=${lB[0].toFixed(0)} a*=${lB[1].toFixed(0)} b*=${lB[2].toFixed(0)}`, 1098, 394, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.65)' });
    const bx = 1316, by = 226;
    D.text(ctx, 'ΔE*ab', bx, by, { size: 11, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, dE.toFixed(1), bx, by + 38, { size: 34, family: 'display', weight: 600, color: dE < 2 ? PAL.green : dE < 10 ? PAL.amber : PAL.red });
    D.roundRect(ctx, bx, by + 54, 196, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, bx, by + 54, clamp(dE / 80, 0.03, 1) * 196, 12, 6); ctx.fillStyle = dE < 2 ? PAL.green : dE < 10 ? PAL.amber : PAL.red; ctx.fill();
    D.text(ctx, 'ΔE < 2: ayırt edilemez', bx, by + 90, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.62)' });
    D.text(ctx, '2–10: belirgin fark', bx, by + 110, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.62)' });
    D.text(ctx, 'Lab: L* açıklık 0–100, a* kırmızı-yeşil, b* sarı-mavi', 890, 438, { size: 11, family: 'mono', color: b });
  }
  // Sağ alt: uzay karşılaştırma
  box(ctx, 860, 486, 680, 186, 'HANGİ UZAY NE İÇİN?', { accent: b, sub: 'görev → uzay' });
  const rows = [
    ['RGB', 'ekran, kamera, ham veri', '#ff8f6b'],
    ['HSV', 'ton aralığıyla nesne seçimi', '#f472b6'],
    ['YCbCr', 'JPEG / video, kroma alt örnekleme', '#7cc4ff'],
    ['Lab', 'algısal fark, baskı & kumaş kontrolü', '#6ee7a8'],
  ];
  rows.forEach(([n, d, c], i) => {
    const x = 886 + (i % 2) * 322, y = 528 + Math.floor(i / 2) * 58;
    D.roundRect(ctx, x, y - 22, 306, 48, 10); ctx.fillStyle = 'rgba(255,255,255,0.032)'; ctx.fill();
    D.text(ctx, n, x + 12, y, { size: 12.5, family: 'mono', weight: 600, color: c });
    D.text(ctx, d, x + 80, y, { size: 10.6, family: 'body', color: 'rgba(214,228,246,0.72)' });
    D.circle(ctx, x + 68, y - 4, 3.5, { fill: c });
  });
  footerNote(ctx, E, 'Gerçek Landsat görselinin her pikseli YCbCr’ye dönüştürüldü; sağdaki renk çifti gerçek zamanlı RGB→Lab ile karşılaştırılır.');
}

// ===========================================================================
// Sahne 2 — Çok Spektral ve Hiperspektral
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Çok Spektral ve Hiperspektral', 'Görünür ışığın ötesindeki bantlar malzemelerin parmak izini verir: her pikselde bir yansıma spektrumu.');
  // Spektral eğriler (λ nm): bitki, toprak, su
  const curve = (kind, lam) => {
    const x = lambdaNorm(lam);
    if (kind === 'veg') {
      let v = 0.05 + 0.09 * Math.exp(-Math.pow((lam - 550) / 50, 2)) - 0.035 * Math.exp(-Math.pow((lam - 670) / 35, 2));
      v += 0.5 / (1 + Math.exp(-(lam - 720) / 18));
      v -= 0.16 * Math.exp(-Math.pow((lam - 1450) / 90, 2)) + 0.22 * Math.exp(-Math.pow((lam - 1950) / 110, 2));
      return clamp(v, 0.02, 0.82) * (0.92 + 0.08 * Math.sin(x * 14));
    }
    if (kind === 'soil') return clamp(0.08 + 0.3 * (x ** 0.7) + 0.06 * Math.exp(-Math.pow((lam - 1400) / 120, 2)), 0.02, 0.6);
    return clamp(0.16 * Math.exp(-(lam - 400) / 260) + 0.02, 0.015, 0.35);
  };
  function lambdaNorm(lam) { return clamp((lam - 400) / 2100, 0, 1); }
  const materials = [
    { id: 'veg', l: 'Bitki örtüsü', c: PAL.green },
    { id: 'soil', l: 'Çıplak toprak', c: PAL.amber },
    { id: 'water', l: 'Su', c: b },
  ];
  box(ctx, 70, 168, 790, 504, 'SPEKTRAL YANSIMA EĞRİLERİ (TEMİSİLİ)', { accent: a, sub: 'görünür → NIR → SWIR · 400–2500 nm' });
  {
    const px = 116, py = 236, pw = 704, ph = 300;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    // bant bölgeleri
    const bands = [
      { a: 0.0, b: 0.33, l: 'GÖRÜNÜR', c: 'rgba(255,255,255,0.06)' },
      { a: 0.33, b: 0.6, l: 'NIR', c: 'rgba(255,120,160,0.06)' },
      { a: 0.6, b: 1.0, l: 'SWIR / termal', c: 'rgba(124,196,255,0.06)' },
    ];
    bands.forEach((bd) => {
      ctx.fillStyle = bd.c; ctx.fillRect(px + bd.a * pw, py, (bd.b - bd.a) * pw, ph);
      D.text(ctx, bd.l, px + ((bd.a + bd.b) / 2) * pw, py + 20, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.48)', align: 'center' });
    });
    const ticks = [400, 700, 1000, 1500, 2000, 2500];
    ticks.forEach((nm) => {
      const xx = px + lambdaNorm(nm) * pw;
      D.line(ctx, xx, py + ph, xx, py + ph + 6, { color: 'rgba(255,255,255,0.3)', lw: 1.1 });
      D.text(ctx, String(nm), xx, py + ph + 22, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'center' });
    });
    materials.forEach((m) => {
      D.plot(ctx, (uu) => -curve(m.id, 400 + uu * 2100), { x: px, y: py + ph, w: pw, amp: ph, color: m.c, lw: 2.6, samples: 230, glow: 6 });
    });
    // sarı kesikli çizgi: kırmızı kenar / NDVI bantları
    [665, 842].forEach((nm, i) => {
      const xx = px + lambdaNorm(nm) * pw;
      D.line(ctx, xx, py, xx, py + ph, { color: withAlpha(PAL.amber, 0.55), lw: 1.3, dash: [4, 4] });
      D.text(ctx, i ? 'B8 NIR' : 'B4 kırmızı', xx + 5, py + 44 + i * 18, { size: 9.5, family: 'mono', weight: 600, color: PAL.amber });
    });
    // hareketli dalga boyu imleci
    const lam = 400 + T.pulse(t, 0.22) * 2100;
    const lx = px + lambdaNorm(lam) * pw;
    D.line(ctx, lx, py, lx, py + ph, { color: 'rgba(255,255,255,0.45)', lw: 1.2 });
    materials.forEach((m, i) => {
      const v = curve(m.id, lam);
      D.glowDot(ctx, lx, py + ph - v * ph, 4.5, m.c, 10, 1);
      D.text(ctx, `${m.l}: ${v.toFixed(2)}`, px + pw - 8, py + 56 + i * 22, { size: 11, family: 'mono', weight: 600, color: m.c, align: 'right' });
    });
    D.text(ctx, `λ = ${Math.round(lam)} nm`, px + 12, py + 56, { size: 12.5, family: 'mono', weight: 600, color: '#fff' });
    D.text(ctx, 'yansıma →', px - 12, py + 12, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    // efsane
    let lx2 = 116;
    materials.forEach((m) => {
      D.line(ctx, lx2, 590, lx2 + 24, 590, { color: m.c, lw: 2.6 });
      D.text(ctx, m.l, lx2 + 32, 594, { size: 11, family: 'mono', weight: 600, color: m.c });
      lx2 += 166;
    });
    D.paragraph(ctx, 'Bitki: yeşilde küçük tepe, kırmızıda klorofil soğurması, 700 nm’de dik “kırmızı kenar”, NIR’da yüksek yansıma. Su: NIR ve SWIR’da neredeyse siyah. Toprak: dalga boyuyla yavaş artan yansıma.', 116, 622, 700, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 2 });
  }
  // Sağ üst: hiperspektral küp
  box(ctx, 890, 168, 650, 250, 'HİPERSPEKTRAL VERİ KÜPÜ', { accent: a, sub: 'M × N × L (yüzlerce bant)' });
  {
    const cx = 1000, cy = 262, cw = 140, ch = 115, layers = 8;
    for (let i = layers - 1; i >= 0; i--) {
      const off = i * 12, yy = cy - off * 0.72;
      const lc = hsv2rgb(240 - i * 26 + mod(t * 8, 20), 0.55, 0.85);
      ctx.fillStyle = `rgba(${lc[0]},${lc[1]},${lc[2]},${0.25 + 0.5 * (1 - i / layers)})`;
      ctx.fillRect(cx + off, yy, cw, ch);
      ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.strokeRect(cx + off, yy, cw, ch);
    }
    // 3B küp kenarları
    const x0 = cx + (layers - 1) * 12, y0 = cy - (layers - 1) * 12 * 0.72;
    D.line(ctx, cx, cy, x0, y0, { color: withAlpha(PAL.amber, 0.8), lw: 1.8 });
    D.line(ctx, cx + cw, cy, x0 + cw, y0, { color: withAlpha(PAL.amber, 0.8), lw: 1.8 });
    D.line(ctx, cx, cy + ch, x0, y0 + ch, { color: withAlpha(PAL.amber, 0.8), lw: 1.8 });
    D.line(ctx, cx + cw, cy + ch, x0 + cw, y0 + ch, { color: withAlpha(PAL.amber, 0.8), lw: 1.8 });
    D.line(ctx, x0, y0, x0 + cw, y0, { color: 'rgba(255,255,255,0.5)', lw: 1.4 });
    D.line(ctx, x0, y0, x0, y0 + ch, { color: 'rgba(255,255,255,0.5)', lw: 1.4 });
    // bir pikselin spektrumu
    const s = mod(t * 0.3, 1);
    const sx = cx + s * cw, sy = cy + 40 + Math.sin(t) * 14;
    D.glowDot(ctx, sx, sy + 55, 3.6, '#fff', 10, 1);
    D.text(ctx, 'uzay (x,y)', cx + cw / 2, cy + ch + 36, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.58)', align: 'center' });
    D.text(ctx, 'λ bantları', x0 + cw + 12, y0 + 8, { size: 10.5, family: 'mono', color: PAL.amber });
    D.text(ctx, 'her piksel → spektrum', 1190, 250, { size: 12, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.paragraph(ctx, 'Enine kesit 2B görüntü, derinlik bant eksenidir. Her (x,y) için L değerlik bir yansıma eğrisi vardır; bu parmak izi sayesinde mineraller, bitki türleri ve su kalitesi ayrılır.', 1190, 276, 322, { size: 12, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 4 });
  }
  // Sağ alt: bant tablosu
  box(ctx, 890, 438, 650, 234, 'ÇOK SPEKTRAL UYDULAR', { accent: b, sub: 'bant sayısı & çözünürlük' });
  const rows = [
    ['Landsat 8/9 OLI+TIRS', '11 bant (9 optik + 2 termal)', '30 m · termal 100 m · 16 gün'],
    ['Sentinel-2 MSI', '13 bant', '10/20/60 m · 5 gün (2 uydu)'],
    ['Sentinel-1 SAR', '1 bant (C, 5,405 GHz)', '~5×20 m IW · 6–12 gün'],
    ['Hiperspektral (PRISMA/EnMAP)', '~200+ dar bant', '30 m · talep üzerine'],
  ];
  rows.forEach(([n, b2, r], i) => {
    const y = 482 + i * 44;
    D.roundRect(ctx, 912, y - 16, 606, 38, 8); ctx.fillStyle = 'rgba(255,255,255,0.032)'; ctx.fill();
    D.text(ctx, n, 926, y + 5, { size: 11.5, family: 'mono', weight: 600, color: i === 2 ? PAL.amber : b });
    D.text(ctx, b2, 1218, y + 5, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.72)' });
    D.text(ctx, r, 1510, y + 5, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  });
  D.text(ctx, 'Bant sayısı ↑ → veri hacmi ↑, korelasyon ↑ → PCA / MNF indirgeme gerekir.', 912, 654, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  footerNote(ctx, E, 'Eğriler ders amaçlı temsili spektral yansıma modelleridir; bant/çözünürlük bilgileri resmî görev tanımlarından alınmıştır.');
}

// ===========================================================================
// Sahne 3 — Termal Kamera
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Termal Kamera', 'Her cisim sıcaklığına göre ışır: tepe dalga boyu Wien yasasıyla kayar, toplam güç T⁴ ile artar.');
  // Sol: gerçek termogram
  const term = thumb('img/history/thermal.webp', 96);
  box(ctx, 70, 168, 590, 504, 'TERMAL GÖRÜNTÜ (GERÇEK TERMOGRAM)', { accent: a, sub: 'uzun dalga kızılötesi 8–14 µm' });
  D.photoCard(ctx, 'img/history/thermal.webp', 96, 214, 410, 330, { r: 12, t, accent: a, credit: 'Foto: Wikimedia Commons · CC BY-SA 4.0', badge: 'LWIR', alignY: 0.45 });
  // renk skalası
  const barX = 524, barY = 214, barH = 330;
  for (let i = 0; i < 40; i++) {
    const v = 1 - i / 39;
    const [r, g, bl] = v > 0.66 ? [Math.round(lerp(240, 255, (v - 0.66) / 0.34)), Math.round(lerp(120, 240, (v - 0.66) / 0.34)), Math.round(lerp(80, 200, (v - 0.66) / 0.34))]
      : v > 0.33 ? [Math.round(lerp(80, 240, (v - 0.33) / 0.33)), Math.round(lerp(40, 120, (v - 0.33) / 0.33)), Math.round(lerp(150, 80, (v - 0.33) / 0.33))]
        : [Math.round(lerp(20, 80, v / 0.33)), Math.round(lerp(30, 40, v / 0.33)), Math.round(lerp(100, 150, v / 0.33))];
    ctx.fillStyle = `rgb(${r},${g},${bl})`;
    ctx.fillRect(barX, barY + (i / 40) * barH, 18, barH / 40 + 1);
  }
  const tMax = 42, tMin = 18;
  D.text(ctx, `${tMax}°C`, barX + 26, barY + 12, { size: 11, family: 'mono', weight: 600, color: '#ffb4b4' });
  D.text(ctx, `${tMin}°C`, barX + 26, barY + barH + 4, { size: 11, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'gösterim ölçeği', barX + 26, barY + barH / 2, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  if (term) {
    // gerçek pikselden okunan sıcaklık
    const cx = Math.floor(mod(t * 0.09, 1) * 90) + 3, cy = Math.floor((0.5 + 0.32 * Math.sin(t * 0.3)) * 90) + 3;
    const idx = (cy * 96 + cx) * 4;
    const bn = (term.rgba[idx] + term.rgba[idx + 1] + term.rgba[idx + 2]) / 765;
    const temp = tMin + bn * (tMax - tMin);
    const sx = 96 + (cx / 96) * 410, sy = 214 + (cy / 96) * 330;
    D.circle(ctx, sx, sy, 12 + 3 * Math.sin(t * 3), { stroke: '#fff', lw: 1.8 });
    D.line(ctx, sx - 18, sy, sx + 18, sy, { color: '#fff', lw: 1.2 });
    D.line(ctx, sx, sy - 18, sx, sy + 18, { color: '#fff', lw: 1.2 });
    D.tag(ctx, sx + 18, sy - 20, `${temp.toFixed(1)} °C (temsili eşleme)`, { color: '#081018', bg: '#fff', size: 10, weight: 700, padX: 6, padY: 3, r: 5 });
    D.text(ctx, 'parlaklık → sıcaklık eşlemesi gösterim amaçlıdır; gerçek ölçüm emissivite kalibrasyonu ister.', 96, 572, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  }
  D.paragraph(ctx, 'Termal kameralar 8–14 µm bandındaki ışımayı ölçer. Ölçülen parlaklık yalnızca sıcaklığa değil, yüzeyin yayma katsayısına (ε) ve yansıttığı çevre ışığına da bağlıdır.', 96, 602, 530, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });

  // Sağ üst: Planck eğrileri
  box(ctx, 690, 168, 850, 280, 'PLANCK EĞRİLERİ (NORMALİZE)', { accent: b, sub: 'λ 5–20 µm · T = 300 K, 310 K, 340 K' });
  {
    const px = 730, py = 232, pw = 680, ph = 170;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    const planck = (lamUm, T) => { const l = lamUm * 1e-6; const c1 = 3.7418e-16, c2 = 1.4388e-2; return c1 / (Math.pow(l, 5) * (Math.exp(c2 / (l * T)) - 1)); };
    const temps = [{ T: 300, c: b }, { T: 310, c: a }, { T: 340, c: PAL.amber }];
    // normalize each curve to its own or global? global max at 340/8.5µm for relative intensity; use log? use sqrt for visibility: plot B(λ,T) normalized to max of 340K *? Show each normalized to own peak shape + total power bar separately. Let's normalize each to its own peak so peak shift visible, label "şekil (kendi tepesine göre)".
    temps.forEach(({ T: Tk, c }, idx) => {
      let mx = 0; const vals = [];
      for (let i = 0; i <= 120; i++) { const lam = 5 + (i / 120) * 15; const v = planck(lam, Tk); vals.push(v); if (v > mx) mx = v; }
      D.plot(ctx, (uu) => -(vals[Math.round(uu * 120)] / mx), { x: px, y: py + ph, w: pw, amp: ph, color: c, lw: 2.6, samples: 180, glow: idx === 1 ? 8 : 0 });
      const lmax = 2898 / Tk;
      const xx = px + ((lmax - 5) / 15) * pw;
      D.line(ctx, xx, py, xx, py + ph, { color: withAlpha(c, 0.45), lw: 1.2, dash: [3, 4] });
      D.text(ctx, `${Tk} K`, px + pw - 10, py + 22 + idx * 20, { size: 11, family: 'mono', weight: 600, color: c, align: 'right' });
    });
    D.text(ctx, 'λ_max = 2.898×10⁻³ / T (Wien)', px + 12, py + 22, { size: 12, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, 'λ (µm) →', px + pw, py + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    D.text(ctx, 'bağıl ışıma', px - 8, py + 12, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
  }
  // Sağ alt: yasalar
  box(ctx, 690, 464, 850, 208, 'WIEN, STEFAN–BOLTZMANN VE YAYMA KATSAYISI', { accent: PAL.amber, sub: 'T⁴ = güçlü sıcaklık bağımlılığı' });
  D.text(ctx, 'M(T) = ε · σ · T⁴', 720, 526, { size: 19, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'σ = 5,670×10⁻⁸ W/(m²·K⁴)', 720, 556, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.6)' });
  // güç oranı barları
  [300, 310, 340].forEach((Tk, i) => {
    const ratio = Math.pow(Tk / 300, 4);
    const x = 1010 + i * 168, base = 632;
    const h = ratio * 78;
    D.roundRect(ctx, x, base - h, 44, h, 5); ctx.fillStyle = withAlpha([b, a, PAL.amber][i], 0.82); ctx.fill();
    D.text(ctx, `${Tk} K`, x + 22, base + 18, { size: 10.5, family: 'mono', weight: 600, color: '#eaf1fb', align: 'center' });
    D.text(ctx, `${ratio.toFixed(2)}×`, x + 22, base - h - 8, { size: 10.5, family: 'mono', weight: 600, color: [b, a, PAL.amber][i], align: 'center' });
  });
  D.text(ctx, '300 K → 310 K: güç %14,4 artar', 1010, 656, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.6)' });
  D.paragraph(ctx, 'ε (yayma katsayısı): siyah cisim 1, insan cildi ~0,98, parlak metal ~0,1. Metal düşük ε nedeniyle gerçek sıcaklığından bağımsız olarak çevreyi yansıtır; doğru termografi ε, hava ve pencere malzemesi kalibrasyonu ister.', 720, 606, 270, { size: 11.2, weight: 500, color: PAL.muted, lh: 1.42, maxLines: 4 });
  footerNote(ctx, E, 'Termogram gerçek Wikimedia fotoğrafıdır (CC BY-SA 4.0); Planck eğrileri fizik sabitleriyle canlı hesaplanır.');
}

// ===========================================================================
// Sahne 4 — NDVI ve Uydu İndeksleri
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('NDVI ve Uydu İndeksleri', 'Bantların farkını toplamına bölmek normalize bir indeks verir: sağlıklı bitki NIR’ı yansıtır, kırmızıyı soğurur.');
  const S = 96;
  const data = c9.get('ch9_ndvi') || (() => {
    const src = thumb('img/samples/delta.webp', S);
    if (!src) return null;
    const w = S, h = S;
    const R = new Float32Array(w * h), NIR = new Float32Array(w * h), NDVI = new Float32Array(w * h);
    const rOut = new Uint8ClampedArray(w * h * 4), nOut = new Uint8ClampedArray(w * h * 4), nvOut = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const rr = src.rgba[i * 4], gg = src.rgba[i * 4 + 1], bb = src.rgba[i * 4 + 2];
      const lum = 0.2126 * rr + 0.7152 * gg + 0.0722 * bb;
      R[i] = rr;
      // temsili NIR: görünür parlaklık + yeşilin yüksek olduğu yerlerde bitki örtüsü vurgusu
      const vegLike = clamp((gg - rr) / 60, 0, 1);
      NIR[i] = I.clamp255(0.22 * rr + 0.52 * lum + 95 * vegLike);
      const den = NIR[i] + R[i] + 1e-6;
      NDVI[i] = (NIR[i] - R[i]) / den;
      const rv = I.clamp255(Math.round(rr * 0.62 + 32)); rOut[i * 4] = rv; rOut[i * 4 + 1] = Math.round(rv * 0.42); rOut[i * 4 + 2] = Math.round(rv * 0.35); rOut[i * 4 + 3] = 255;
      const nv = I.clamp255(Math.round(NIR[i])); nOut[i * 4] = Math.round(nv * 0.42); nOut[i * 4 + 1] = Math.round(nv * 0.5); nOut[i * 4 + 2] = Math.round(nv * 0.35); nOut[i * 4 + 3] = 255;
      const v = NDVI[i];
      const c = v < -0.05 ? [64, 132, 220] : v < 0.12 ? [176, 150, 108] : v < 0.3 ? [176, 188, 96] : v < 0.5 ? [92, 190, 102] : [32, 150, 82];
      nvOut[i * 4] = c[0]; nvOut[i * 4 + 1] = c[1]; nvOut[i * 4 + 2] = c[2]; nvOut[i * 4 + 3] = 255;
    }
    let sum = 0, mn = 9, mx = -9; for (const v of NDVI) { sum += v; mn = Math.min(mn, v); mx = Math.max(mx, v); }
    const hist = new Float64Array(40);
    for (const v of NDVI) hist[Math.min(39, Math.max(0, Math.floor(((v + 1) / 2) * 40)))]++;
    const res = { src, R, NIR, NDVI, cvR: rgbaCv(rOut, w, h, 'nv_r'), cvN: rgbaCv(nOut, w, h, 'nv_n'), cvI: rgbaCv(nvOut, w, h, 'nv_i'), hist, mean: sum / (w * h), mn, mx };
    c9.set('ch9_ndvi', res);
    return res;
  })();
  if (data) {
    const panels = [
      { cv: data.cvR, t: 'KIRMIZI (R)', s: 'klorofil soğurur → koyu', c: PAL.red },
      { cv: data.cvN, t: 'YAKIN KIZILÖTESİ (NIR, temsili)', s: 'bitki yaprağı güçlü yansıtır', c: PAL.amber },
      { cv: data.cvI, t: 'NDVI HARİTASI', s: '(NIR − R) / (NIR + R)', c: a },
    ];
    panels.forEach((p, i) => {
      const x = 70 + i * 252;
      box(ctx, x, 168, 240, 366, p.t, { accent: p.c, sub: p.s });
      drawCv(ctx, p.cv, x + 14, 214, 212, 212, { r: 10, smooth: false });
      const sc = mod(t * 0.22 + i * 0.12, 1);
      D.line(ctx, x + 16, 218 + sc * 204, x + 224, 218 + sc * 204, { color: withAlpha(p.c, 0.32), lw: 1.1 });
      D.text(ctx, i === 0 ? 'R' : i === 1 ? 'NIR' : 'NDVI', x + 14, 462, { size: 11, family: 'mono', weight: 600, color: p.c });
      D.paragraph(ctx, i === 0 ? 'görünür kırmızı bant' : i === 1 ? 'RGB’den türetilmiş gösterim' : 'yeşil = bitki, kahve = toprak, mavi = su', x + 14, 484, 212, { size: 10.2, weight: 500, color: 'rgba(204,220,242,0.55)', lh: 1.4, maxLines: 2 });
    });
    // Sağ: histogram + canlı örnek
    box(ctx, 850, 168, 690, 268, 'NDVI DAĞILIMI', { accent: a, sub: `ort ${data.mean.toFixed(2)} · aralık ${data.mn.toFixed(2)} … ${data.mx.toFixed(2)}` });
    {
      const px = 886, py = 222, pw = 618, ph = 136;
      D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
      const hm = Math.max(...data.hist, 1);
      for (let i = 0; i < 40; i++) {
        const v = -1 + (i / 39) * 2;
        const bh = (data.hist[i] / hm) * ph;
        const c = v < -0.05 ? '#4084dc' : v < 0.12 ? '#b0966c' : v < 0.3 ? '#b0bc60' : v < 0.5 ? '#5cbe66' : '#209652';
        ctx.fillStyle = c; ctx.fillRect(px + (i / 40) * pw, py + ph - bh, pw / 40 - 1.2, bh);
      }
      [-1, -0.5, 0, 0.3, 0.6, 1].forEach((v) => {
        const x = px + ((v + 1) / 2) * pw;
        D.line(ctx, x, py + ph, x, py + ph + 5, { color: 'rgba(255,255,255,0.4)', lw: 1 });
        D.text(ctx, String(v), x, py + ph + 20, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'center' });
      });
      D.text(ctx, 'NDVI', px + pw, py + ph + 38, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
      D.text(ctx, 'su < 0 ≤ toprak < 0,2 < seyrek < 0,4 < yoğun bitki', px + 8, py + 18, { size: 10.5, family: 'mono', weight: 600, color: PAL.amber });
    }
    const probe = { x: Math.floor(mod(t * 0.1, 1) * (S - 4)) + 2, y: Math.floor((0.5 + 0.32 * Math.sin(t * 0.27)) * (S - 4)) + 2 };
    const pi = probe.y * S + probe.x;
    D.roundRect(ctx, 886, 384, 618, 36, 8); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
    D.text(ctx, `piksel (${probe.x},${probe.y}): R=${data.R[pi].toFixed(0)} · NIR=${data.NIR[pi].toFixed(0)} · NDVI = ${data.NDVI[pi].toFixed(2)}`, 902, 408, { size: 12, family: 'mono', weight: 600, color: '#f5f8fd' });
    const sc = 212 / S;
    D.circle(ctx, 70 + 2 * 252 + 14 + probe.x * sc, 214 + probe.y * sc, 7 + 2 * Math.sin(t * 3), { stroke: '#fff', lw: 1.8 });
  }
  // Alt: formüller
  box(ctx, 70, 552, 1470, 120, 'SPEKTRAL İNDEKSLER', { accent: b, sub: 'normalize fark: oransal ışık farkları kısmen sadeleşir' });
  D.text(ctx, 'NDVI = (ρ_NIR − ρ_R) / (ρ_NIR + ρ_R)', 96, 612, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'NDWI = (ρ_G − ρ_NIR)/(ρ_G + ρ_NIR)', 560, 612, { size: 13.5, family: 'mono', color: b });
  D.text(ctx, 'NDBI = (ρ_SWIR − ρ_NIR)/(ρ_SWIR + ρ_NIR)', 944, 612, { size: 13.5, family: 'mono', color: a });
  D.paragraph(ctx, 'Sağlıklı bitki kırmızıyı soğurup NIR’ı güçlü yansıttığı için NDVI 0,3–0,8 arasında pozitiftir. NDWI su yüzeyini, NDBI yapılaşmayı öne çıkarır. Ham DN değerleri kullanılmadan önce atmosferik düzeltme ve kalibrasyon uygulanmalıdır.', 96, 640, 1420, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.42, maxLines: 2 });
  footerNote(ctx, E, 'Gerçek Landsat görselinin kırmızı kanalı ve görünürden türetilmiş temsili NIR ile NDVI hesaplandı; amaç bant aritmetiğini gerçek piksellerde göstermektir.');
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
