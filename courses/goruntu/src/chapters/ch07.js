// Bölüm 07 — Kenar, Köşe ve Özellik (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, procThumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;

const c7 = new Map();
function grayCvOf(gray, w, h, key) {
  if (key && c7.has(key)) return c7.get(key);
  const rgba = I.grayToRgb(gray, w, h);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  if (key) c7.set(key, cv);
  return cv;
}
function rgbCvOf(rgba, w, h, key) {
  if (key && c7.has(key)) return c7.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  if (key) c7.set(key, cv);
  return cv;
}
function heatRgba(vals, w, h, colorFn) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) { const [r, g, b] = colorFn(vals[i]); out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = 255; }
  return out;
}

// ===========================================================================
// Sahne 1 — Türev ve Gradyan
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Türev ve Gradyan', 'Kenar, parlaklığın hızla değiştiği yerdir. İki boyutlu türev — gradyan — hem şiddeti hem yönü verir.');
  const rel = 'img/samples/delta.webp', S = 96;
  const src = thumb(rel, S);
  const D0 = c7.get('ch7_grad') || (() => {
    if (!src) return null;
    const sob = I.sobelChannel(src.gray, S, S);
    const cvGx = grayCvOf(Int16Array.from(sob.gx, (v) => I.clamp255(128 + v / 4)), S, S);
    const cvGy = grayCvOf(Int16Array.from(sob.gy, (v) => I.clamp255(128 + v / 4)), S, S);
    const cvMag = grayCvOf(sob.mag.map((v) => I.clamp255(v / 2.2)), S, S);
    const data = { sob, cvGx, cvGy, cvMag };
    if (src) c7.set('ch7_grad', data);
    return data;
  })();
  box(ctx, 70, 168, 520, 504, 'GÖRÜNTÜ f(x,y) VE TARAMA', { accent: b, sub: 'Lena Deltası · 96×96 gri' });
  if (src) drawCv(ctx, src.canvas, 96, 216, 300, 300, { r: 12, fit: 'cover', smooth: false });
  const py = 48;
  const scanX = mod(t * 0.14, 1) * (S - 1);
  const xi = Math.round(scanX);
  if (src) {
    const sc = 300 / S;
    D.line(ctx, 96 + 0, 216 + py * sc, 96 + 300, 216 + py * sc, { color: withAlpha(PAL.amber, 0.7), lw: 1.6, dash: [5, 4] });
    D.glowDot(ctx, 96 + scanX * sc, 216 + py * sc, 4.5, PAL.amber, 12, 1);
    D.tag(ctx, 110, 236, `tarama satırı y = ${py}`, { color: '#1a1203', bg: PAL.amber, size: 10, weight: 700, padX: 6, padY: 3, r: 5 });
    D.paragraph(ctx, 'Kenar boyunca parlaklık hızla değişir. Türev, komşu pikseller arasındaki farktır; kenarın yönü gradyana dik, kenarın şiddeti gradyanın büyüklüğüdür.', 96, 544, 460, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
    D.text(ctx, 'Sobel: Gx = [−1 0 1; −2 0 2; −1 0 1]', 96, 626, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  }
  // Orta üst: 1B profil ve türev
  box(ctx, 610, 168, 560, 250, 'SATIR PROFİLİ VE TÜREVİ', { accent: PAL.amber, sub: `y = ${py} · 96 piksel` });
  if (D0 && src) {
    const px = 644, pw = 492, ph = 140, py0 = 224;
    D.line(ctx, px, py0 + ph * 0.62, px + pw, py0 + ph * 0.62, { color: 'rgba(255,255,255,0.18)', lw: 1.1 });
    D.line(ctx, px, py0, px, py0 + ph, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    const prof = [], dprof = [];
    for (let x = 0; x < S; x++) {
      const v = src.gray[py * S + x];
      prof.push(v);
      const xl = Math.max(0, x - 1), xr = Math.min(S - 1, x + 1);
      dprof.push((src.gray[py * S + xr] - src.gray[py * S + xl]) / 2);
    }
    const maxD = Math.max(...dprof.map(Math.abs), 1);
    D.plot(ctx, (uu) => -prof[Math.min(S - 1, Math.round(uu * (S - 1)))] / 255, { x: px, y: py0 + ph, w: pw, amp: ph * 0.9, color: b, lw: 2.2, samples: 150 });
    D.plot(ctx, (uu) => -(dprof[Math.min(S - 1, Math.round(uu * (S - 1)))] / maxD) * 0.7, { x: px, y: py0 + ph * 0.62, w: pw, amp: ph * 0.62, color: a, lw: 2, samples: 150 });
    const mx = px + (scanX / (S - 1)) * pw;
    D.line(ctx, mx, py0, mx, py0 + ph, { color: 'rgba(255,255,255,0.35)', lw: 1, dash: [3, 4] });
    D.glowDot(ctx, mx, py0 + ph - (prof[xi] / 255) * ph * 0.9, 3.6, b, 9, 1);
    D.glowDot(ctx, mx, py0 + ph * 0.62 - (dprof[xi] / maxD) * 0.7 * ph * 0.62, 3.6, a, 9, 1);
    D.text(ctx, 'f (parlaklık)', px + 10, py0 + 18, { size: 11, family: 'mono', weight: 600, color: b });
    D.text(ctx, 'df/dx (türev)', px + 118, py0 + 18, { size: 11, family: 'mono', weight: 600, color: a });
    D.text(ctx, `x = ${xi} → f = ${Math.round(prof[xi])},  df/dx ≈ ${dprof[xi].toFixed(1)}`, px + 10, py0 + ph + 24, { size: 11.5, family: 'mono', color: PAL.amber });
  }
  // Orta alt: Sobel Gx/Gy
  box(ctx, 610, 434, 560, 238, 'SOBEL Gx ve Gy HARİTALARI', { accent: a, sub: '128 = sıfır gradyan' });
  if (D0) {
    drawCv(ctx, D0.cvGx, 636, 478, 202, 150, { r: 8, smooth: false, label: 'Gx (yatay türev)' });
    drawCv(ctx, D0.cvGy, 862, 478, 202, 150, { r: 8, smooth: false, label: 'Gy (düşey türev)' });
    const gx = D0.sob.gx[py * S + xi], gy = D0.sob.gy[py * S + xi];
    const mag = Math.hypot(gx, gy);
    D.text(ctx, `tarama noktası: Gx=${gx.toFixed(0)}, Gy=${gy.toFixed(0)}, |∇f|=${mag.toFixed(0)}`, 636, 656, { size: 11.5, family: 'mono', weight: 600, color: PAL.amber });
  }
  // Sağ: canlı gradyan oku
  box(ctx, 1190, 168, 350, 504, 'GRADYAN VE YÖN', { accent: a, sub: 'kenara dik vektör' });
  if (D0) {
    const gx = D0.sob.gx[py * S + xi], gy = D0.sob.gy[py * S + xi];
    const mag = Math.hypot(gx, gy);
    const ang = Math.atan2(gy, gx);
    const cx = 1365, cy = 300, R = 88;
    D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.18)', lw: 1.4 });
    D.line(ctx, cx - R - 10, cy, cx + R + 10, cy, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.line(ctx, cx, cy - R - 10, cx, cy + R + 10, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    const ex = cx + Math.cos(ang) * R, ey = cy + Math.sin(ang) * R;
    D.arrow(ctx, cx, cy, ex, ey, { color: a, lw: 3.2, head: 11 });
    // kenar yönü (dik)
    const kx = cx + Math.cos(ang + Math.PI / 2) * R, ky = cy + Math.sin(ang + Math.PI / 2) * R;
    D.line(ctx, cx - (kx - cx), cy - (ky - cy), kx, ky, { color: withAlpha(b, 0.7), lw: 2, dash: [5, 4] });
    D.text(ctx, '∇f', ex + 10, ey - 8, { size: 13, family: 'mono', weight: 600, color: a });
    D.text(ctx, 'kenar yönü', kx - 10, ky - 10, { size: 10.5, family: 'mono', color: b, align: 'right' });
    D.glowDot(ctx, cx, cy, 4, '#fff', 10, 1);
    D.text(ctx, `|∇f| = √(Gx² + Gy²) = ${mag.toFixed(0)}`, 1214, 430, { size: 12, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `α = atan2(Gy, Gx) = ${((ang * 180 / Math.PI + 360) % 360).toFixed(0)}°`, 1214, 454, { size: 12, family: 'mono', color: PAL.amber });
    D.text(ctx, `kenar açısı ≈ ${(((ang * 180 / Math.PI + 90) % 180 + 180) % 180).toFixed(0)}°`, 1214, 478, { size: 11, family: 'mono', color: b });
    D.paragraph(ctx, 'Gradyan yönü kenara diktir. Sobel, türev alırken 3×3 ağırlıklarıyla hafifçe yumuşatma yapar; Prewitt ağırlıkları eşitken Scharr dönel simetriyi daha iyi korur.', 1214, 512, 300, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 4 });
    D.text(ctx, 'Ham gradyan haritası kalın ve gürültülüdür → Canny.', 1214, 634, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  }
  footerNote(ctx, E, 'Gerçek 96×96 görselde Sobel Gx, Gy, büyüklük ve yön hesaplandı; profiller gerçek satırdan çizilir.');
}

// ===========================================================================
// Sahne 2 — Canny: Temiz Kenarlar
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Canny: Temiz Kenarlar', 'Dört adım: Gauss yumuşatma → gradyan → maksimum olmayan bastırma → histerezis eşikleme.');
  const rel = 'img/samples/delta.webp', S = 64;
  const st = c7.get('ch7_canny') || (() => {
    const src = thumb(rel, S);
    if (!src) return null;
    const g = src.gray;
    const sm = I.convolveChannel(g, S, S, I.gaussKernel(5, 1.2), 5, { padding: 'replicate' });
    const sob = I.sobelChannel(sm, S, S);
    const can = I.cannyChannel(g, S, S, { sigma: 1.2, low: 12, high: 36 });
    let nmsMax = 1; for (let i = 0; i < can.nms.length; i++) nmsMax = Math.max(nmsMax, can.nms[i]);
    const cv1 = grayCvOf(sm, S, S);
    const cv2 = grayCvOf(sob.mag.map((v) => I.clamp255(v / 2.4)), S, S);
    const cv3 = grayCvOf(can.nms.map((v) => I.clamp255((v / nmsMax) * 255)), S, S);
    const cv4 = rgbCvOf(heatRgba(can.edges, S, S, (v) => v ? [255, 142, 202] : [10, 15, 27]), S, S);
    const nEdge = can.edges.reduce((s, v) => s + v, 0);
    const res = { cv1, cv2, cv3, cv4, edgePct: (nEdge / (S * S)) * 100, nEdge };
    c7.set('ch7_canny', res);
    return res;
  })();
  const stages = [
    { t: '1 · GAUSS YUMUŞATMA', s: 'σ = 1,2 · gürültü bastırılır', cv: st?.cv1, c: b },
    { t: '2 · GRADYAN', s: 'Sobel |∇f| ve yön', cv: st?.cv2, c: PAL.violet },
    { t: '3 · MAKS. OLMAYAN BASTIRMA', s: 'yerel tepe → 1 px incelik', cv: st?.cv3, c: PAL.amber },
    { t: '4 · HİSTEREZİS', s: 'Tlow=12, Thigh=36', cv: st?.cv4, c: a },
  ];
  const active = Math.floor(mod(t / 2.1, 4));
  stages.forEach((s, i) => {
    const x = 70 + i * 240;
    const on = i === active;
    box(ctx, x, 168, 222, 372, s.t, { accent: s.c, sub: s.s, stroke: on ? withAlpha(s.c, 0.8) : 'rgba(255,255,255,0.1)' });
    if (s.cv) drawCv(ctx, s.cv, x + 14, 218, 194, 194, { r: 10, smooth: false, stroke: on ? s.c : 'rgba(255,255,255,0.2)', lw: on ? 2 : 1 });
    if (on) {
      const sy = 222 + mod(t * 0.45, 1) * 186;
      D.line(ctx, x + 16, sy, x + 206, sy, { color: withAlpha(s.c, 0.45), lw: 1.2 });
    }
    D.text(ctx, i === 0 ? 'düzleştir' : i === 1 ? 'türev al' : i === 2 ? 'incelt' : 'eşikle & bağla', x + 14, 444, { size: 11, family: 'mono', weight: 600, color: on ? s.c : 'rgba(204,220,242,0.55)' });
    if (i < 3) {
      const sPos = mod(t * 0.5, 1);
      D.glowDot(ctx, x + 222 + sPos * 18, 330, 3.2, s.c, 9, Math.sin(sPos * Math.PI));
    }
  });
  // Sağ: eşik diyagramı
  box(ctx, 1040, 168, 500, 372, 'HİSTEREZİS EŞİKLEME', { accent: PAL.amber, sub: 'güçlü kenar + bağlı zayıf kenar' });
  {
    const px = 1074, py = 248, pw = 432, ph = 210;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    // gradyan histogramı (şematik gerçekçi eğri)
    const curve = (uu) => {
      const v = Math.max(0, uu * 1.1);
      return Math.exp(-Math.pow((uu - 0.2) * 5, 2)) * 0.55 + Math.exp(-Math.pow((uu - 0.66) * 3.6, 2)) * 0.9 + 0.08 * Math.exp(-Math.pow((uu - 0.95) * 8, 2));
    };
    D.plot(ctx, (uu) => -curve(uu), { x: px, y: py + ph, w: pw, amp: ph, color: b, lw: 2.2, samples: 140 });
    [12 / 180, 36 / 180].forEach((x0, k) => {
      const xx = px + x0 * pw;
      D.line(ctx, xx, py, xx, py + ph, { color: k ? a : PAL.amber, lw: 1.6, dash: [5, 4] });
      D.text(ctx, k ? 'Thigh = 36' : 'Tlow = 12', xx + 6, py + 18 + k * 18, { size: 10.5, family: 'mono', weight: 600, color: k ? a : PAL.amber });
      // bölge boyalı
      ctx.fillStyle = withAlpha(k ? a : PAL.amber, 0.08); ctx.fillRect(xx, py, (k ? 1 - x0 : 1) * pw, ph);
    });
    const mv = T.pulse(t, 0.4);
    D.glowDot(ctx, px + mv * pw, py + ph - curve(mv) * ph, 4.2, '#fff', 10, 1);
    D.text(ctx, 'gradyan büyüklüğü →', px + pw, py + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    D.paragraph(ctx, 'Yüksek eşiği aşanlar kesin kenar tohumudur. Düşük eşik ile yüksek eşik arasındakiler yalnızca bir tohuma 8-komşu bağlıysa zincire katılır. Böylece kopukluk olmadan gürültü elenir; Tlow/Thigh tipik 1:2–1:3’tür.', 1074, 468, 436, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 4 });
  }
  // Alt özet
  box(ctx, 70, 556, 1470, 116, null, { r: 16, fill: 'rgba(8,14,26,0.66)' });
  D.text(ctx, 'ÖLÇÜLEN SONUÇ', 94, 588, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  if (st) {
    D.text(ctx, `${st.nEdge} kenar pikseli · %${st.edgePct.toFixed(2)}`, 94, 622, { size: 15, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, 'Gauss → gradyan → NMS → histerezis: her adım gürültüyü azaltır ve kenarları inceltir.', 94, 650, { size: 12, family: 'body', color: 'rgba(214,228,246,0.7)' });
    D.text(ctx, 'σ ↑: gürültü ↓, ince detay kaybı ↑ · Thigh ↑: yalnız güçlü kenarlar', 620, 640, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  }
  footerNote(ctx, E, '64×64 gerçek Landsat görseli üzerinde Canny’nin dört adımı ayrı ayrı hesaplanıp görüntülendi.');
}

// ===========================================================================
// Sahne 3 — Köşeler ve Harris
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Köşeler ve Harris', 'Köşe, pencereyi herhangi bir yöne kaydırınca parlaklığı belirgin değiştiren noktadır: iki özdeğer de büyük.');
  const rel = 'img/samples/delta.webp', S = 96;
  const data = c7.get('ch7_harris') || (() => {
    const src = thumb(rel, S);
    if (!src) return null;
    const g = src.gray;
    const sob = I.sobelChannel(g, S, S);
    const k = 0.05;
    const win = new Float32Array(81).fill(1 / 81);
    const ix2 = Float32Array.from(sob.gx, (v) => v * v / 16), iy2 = Float32Array.from(sob.gy, (v) => v * v / 16), ixy = Float32Array.from(sob.gx, (v, i) => v * sob.gy[i] / 16);
    const Mxx = I.convolveChannel(ix2, S, S, win, 9, { padding: 'replicate', gain: 1 });
    const Myy = I.convolveChannel(iy2, S, S, win, 9, { padding: 'replicate', gain: 1 });
    const Mxy = I.convolveChannel(ixy, S, S, win, 9, { padding: 'replicate', gain: 1 });
    const R = new Float32Array(S * S);
    let maxR = 0;
    for (let i = 0; i < S * S; i++) {
      const det = Mxx[i] * Myy[i] - Mxy[i] * Mxy[i];
      const tr = Mxx[i] + Myy[i];
      R[i] = det - k * tr * tr;
      if (R[i] > maxR) maxR = R[i];
    }
    const cand = [];
    for (let y = 2; y < S - 2; y++) for (let x = 2; x < S - 2; x++) {
      const i = y * S + x, v = R[i];
      if (v < maxR * 0.035) continue;
      let ok = true;
      for (let dy = -2; dy <= 2 && ok; dy++) for (let dx = -2; dx <= 2; dx++) if (R[i + dy * S + dx] > v) { ok = false; break; }
      if (ok) cand.push({ x, y, v, mxx: Mxx[i], myy: Myy[i], mxy: Mxy[i] });
    }
    cand.sort((p, q) => q.v - p.v);
    const res = { src, R, maxR, corners: cand.slice(0, 22), Mxx, Myy, Mxy };
    c7.set('ch7_harris', res);
    return res;
  })();
  box(ctx, 70, 168, 600, 504, 'HARRIS KÖŞELERİ (GERÇEK GÖRSEL)', { accent: a, sub: `${data ? data.corners.length : 0} köşe · k = 0,05` });
  if (data) {
    drawCv(ctx, data.src.canvas, 96, 214, 300, 300, { r: 12, fit: 'cover', smooth: false });
    const sc = 300 / S;
    data.corners.slice(0, 12).forEach((c, i) => {
      const px = 96 + c.x * sc, py = 214 + c.y * sc;
      const pul = i === 0 ? 1 + 0.25 * Math.sin(t * 3.2) : 1;
      D.circle(ctx, px, py, (i === 0 ? 11 : 7) * pul, { stroke: i === 0 ? PAL.amber : a, lw: i === 0 ? 2.4 : 1.6 });
      D.glowDot(ctx, px, py, i === 0 ? 3.6 : 2.6, i === 0 ? PAL.amber : a, 9, 1);
    });
    // seçili köşe: yapı tensörü elipsi
    const c0 = data.corners[0];
    if (c0) {
      const tr = c0.mxx + c0.myy, det = c0.mxx * c0.myy - c0.mxy * c0.mxy;
      const disc = Math.sqrt(Math.max(0, (tr / 2) ** 2 - det));
      const l1 = tr / 2 + disc, l2 = Math.max(0, tr / 2 - disc);
      const ang = 0.5 * Math.atan2(2 * c0.mxy, c0.mxx - c0.myy);
      const ex = 430, ey = 264;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang);
      const r1 = 52 * Math.sqrt(clamp(l1 / Math.max(1e-6, l1), 0, 1)), r2 = 52 * Math.sqrt(clamp(l2 / Math.max(1e-6, l1), 0.04, 1));
      ctx.beginPath(); ctx.ellipse(0, 0, Math.max(8, 58), Math.max(8, 58 * Math.sqrt(clamp(l2 / Math.max(1e-6, l1), 0.02, 1))), 0, 0, TAU);
      ctx.fillStyle = withAlpha(PAL.amber, 0.18); ctx.fill(); ctx.strokeStyle = PAL.amber; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      D.text(ctx, 'yapı tensörü elipsi', 430, 344, { size: 10.5, family: 'mono', color: PAL.amber, align: 'center' });
      D.text(ctx, 'λ₁ ≫ λ₂ → köşe', 430, 364, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.68)', align: 'center' });
      void r1; void r2;
    }
    D.text(ctx, `en güçlü R = ${data.maxR.toFixed(1)} · köşe eşiği = %3,5`, 96, 548, { size: 12, family: 'mono', weight: 600, color: a });
    D.paragraph(ctx, 'Küçük pencereler (birkaç piksel) köşe noktasının yanında durur; R yanıtının yerel maksimumları köşe adaylarıdır. Harris dönmeye değişmez, ölçek değişimine duyarlıdır: bu yüzden SIFT ölçek uzayı ekler.', 96, 580, 540, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
  }
  // Sağ üst: formül
  box(ctx, 700, 168, 840, 232, 'HARRIS KÖŞE YANITI', { accent: b, sub: 'yapı tensörü M' });
  D.text(ctx, 'M = Σ w(x,y) · [ Ix²  IxIy ; IxIy  Iy² ]', 726, 232, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'R = det(M) − k·(trace M)² = λ₁λ₂ − k(λ₁+λ₂)²', 726, 266, { size: 15.5, family: 'mono', weight: 600, color: a });
  // üç sınıf kartı
  const cls = [
    { t: 'DÜZ BÖLGE', s: 'λ₁ ≈ λ₂ ≈ 0', r: 'R ≈ 0', c: b, kind: 'flat' },
    { t: 'KENAR', s: 'λ₁ ≫ λ₂ ≈ 0', r: 'R < 0', c: PAL.violet, kind: 'edge' },
    { t: 'KÖŞE', s: 'λ₁, λ₂ büyük', r: 'R ≫ 0', c: PAL.amber, kind: 'corner' },
  ];
  cls.forEach((c, i) => {
    const x = 726 + i * 266, y = 292;
    D.roundRect(ctx, x, y, 250, 86, 12); ctx.fillStyle = withAlpha(c.c, 0.08); ctx.fill();
    ctx.strokeStyle = withAlpha(c.c, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, c.t, x + 14, y + 26, { size: 12, family: 'mono', weight: 600, color: c.c, ls: 0.8 });
    D.text(ctx, c.s, x + 14, y + 50, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.72)' });
    D.text(ctx, c.r, x + 14, y + 72, { size: 12.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    // mini görsel
    const gx = x + 160, gy = y + 14;
    for (let yy = 0; yy < 4; yy++) for (let xx = 0; xx < 4; xx++) {
      let v = 0.2;
      if (c.kind === 'edge' && xx >= 2) v = 0.9;
      if (c.kind === 'corner' && xx >= 2 && yy >= 2) v = 0.95;
      if (c.kind === 'corner' && xx < 2 && yy < 2) v = 0.55;
      ctx.fillStyle = `rgba(255,255,255,${v})`;
      ctx.fillRect(gx + xx * 15, gy + yy * 15, 13, 13);
    }
  });
  // Sağ alt: tensör matrisi ve ölçüm
  box(ctx, 700, 418, 840, 254, 'SEÇİLİ KÖŞEDE TENSÖR', { accent: a, sub: 'gerçek türevlerden 9×9 pencere toplamı' });
  if (data && data.corners[0]) {
    const c = data.corners[0];
    D.text(ctx, `Köşe #1: (${c.x}, ${c.y})`, 726, 468, { size: 12.5, family: 'mono', weight: 600, color: PAL.amber });
    matrixDraw(ctx, [[c.mxx, c.mxy], [c.mxy, c.myy]], 726, 486, 52, { accent: PAL.amber, accent2: b, gap: 5, fontSize: 12, fmt: (v) => v.toFixed(1) });
    const tr = c.mxx + c.myy, det = c.mxx * c.myy - c.mxy * c.mxy;
    const disc = Math.sqrt(Math.max(0, (tr / 2) ** 2 - det));
    const l1 = tr / 2 + disc, l2 = tr / 2 - disc;
    D.text(ctx, `λ₁ = ${l1.toFixed(1)}  λ₂ = ${l2.toFixed(1)}`, 860, 514, { size: 13, family: 'mono', color: '#f5f8fd' });
    D.text(ctx, `R = det − 0,05·tr² = ${c.v.toFixed(1)}`, 860, 542, { size: 13, family: 'mono', weight: 600, color: a });
    D.text(ctx, `oran λ₂/λ₁ = ${(l2 / Math.max(1e-6, l1)).toFixed(2)}`, 860, 570, { size: 11.5, family: 'mono', color: b });
    D.paragraph(ctx, 'İki özdeğer de büyük olduğunda pencereyi her yöne kaydırmak parlaklığı değiştirir: bu bir köşedir. R’nin yerel maksimumları eşiklenerek köşe listesi çıkarılır; ORB ve SIFT gibi yöntemler bu fikri hızlandırır ve ölçek ekler.', 726, 602, 800, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 3 });
    const s = mod(t * 0.4, 1);
    D.glowDot(ctx, 726 + s * 260, 588, 2.8, a, 8, Math.sin(s * Math.PI));
  }
  footerNote(ctx, E, 'Gerçek 96×96 Landsat görselinde türevler, 9×9 yapı tensörü ve Harris yanıtı hesaplandı; köşeler gerçek yerel maksimumlardır.');
}

// ===========================================================================
// Sahne 4 — Hough ile Çizgi Bulma
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Hough ile Çizgi Bulma', 'Kenar noktaları parametre uzayında oy verir: bir doğru üzerindekiler aynı (ρ, θ) noktasında buluşur.');
  const W = 128, H = 128;
  const data = c7.get('ch7_hough') || (() => {
    const edges = new Uint8Array(W * H);
    const addLine = (x0, y0, x1, y1, thick = 1) => {
      const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2);
      for (let k = 0; k <= n; k++) {
        const x = Math.round(lerp(x0, x1, k / n)), y = Math.round(lerp(y0, y1, k / n));
        for (let dy = -thick; dy <= thick; dy++) for (let dx = -thick; dx <= thick; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx >= 0 && yy >= 0 && xx < W && yy < H) edges[yy * W + xx] = 1;
        }
      }
    };
    addLine(14, 24, 112, 52, 0);   // eğimli
    addLine(92, 12, 92, 112, 0);   // düşey
    addLine(18, 108, 98, 84, 0);   // hafif eğimli
    addLine(24, 78, 56, 96, 0);    // kısa
    // küçük dağınık gürültü noktaları
    const rnd = I.mulberry32(91);
    for (let i = 0; i < 70; i++) edges[Math.floor(rnd() * H) * W + Math.floor(rnd() * W)] = 1;
    const hg = I.houghFromEdges(edges, W, H);
    const peaks = I.houghPeaks(hg, { threshold: 28, maxLines: 6, minDist: 14 });
    const cvE = grayCvOf(Float32Array.from(edges, (v) => (v ? 240 : 12)), W, H);
    const res = { edges, hg, peaks, cvE, W, H };
    c7.set('ch7_hough', res);
    return res;
  })();
  if (data) {
    box(ctx, 70, 168, 530, 504, 'KENAR NOKTALARI VE BULUNAN DOĞRULAR', { accent: a, sub: `${data.hg.edgeCount} kenar pikseli · 128×128` });
    const ix = 96, iy = 220, sz = 290, sc = sz / W;
    ctx.save(); D.roundRect(ctx, ix, iy, sz, sz, 10); ctx.clip();
    ctx.imageSmoothingEnabled = false; ctx.drawImage(data.cvE, ix, iy, sz, sz);
    ctx.restore();
    D.roundRect(ctx, ix, iy, sz, sz, 10); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.2; ctx.stroke();
    const cols = [a, b, PAL.amber, PAL.green, PAL.violet, PAL.orange];
    data.peaks.slice(0, 5).forEach((p, i) => {
      const ct = Math.cos(p.theta), st = Math.sin(p.theta);
      const x0 = p.rho * ct, y0 = p.rho * st;
      const dx = -st, dy = ct, L = 200;
      const col = cols[i % cols.length];
      D.line(ctx, ix + (x0 - dx * L) * sc, iy + (y0 - dy * L) * sc, ix + (x0 + dx * L) * sc, iy + (y0 + dy * L) * sc, { color: col, lw: i === 0 ? 2.6 : 2, alpha: 0.95 });
      if (i === 0) {
        const s = mod(t * 0.3, 1);
        const px = ix + (x0 + dx * (s - 0.5) * 120) * sc, py = iy + (y0 + dy * (s - 0.5) * 120) * sc;
        D.glowDot(ctx, px, py, 4, col, 11, 1);
      }
    });
    D.text(ctx, `bulunan çizgi: ${data.peaks.length}`, 96, 548, { size: 12.5, family: 'mono', weight: 600, color: a });
    D.paragraph(ctx, 'Her kenar pikseli, kendisinden geçebilecek tüm doğrular için (θ, ρ) uzayına oy verir: bir sinüzoid. Aynı doğru üzerindeki pikseller aynı noktada birikir; en yüksek tepeler doğru olur.', 96, 580, 470, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 3 });
  }
  // Orta üst: birikim uzayı
  box(ctx, 620, 168, 470, 300, 'BİRİKİM UZAYI (θ, ρ)', { accent: b, sub: '180 × 363 oy ızgarası' });
  if (data) {
    const { hg } = data;
    const aw = 180, ah = 180, ax = 652, ay = 220, asz = 204;
    const cv = document.createElement('canvas'); cv.width = aw; cv.height = ah;
    const cx = cv.getContext('2d');
    const img = cx.createImageData(aw, ah);
    let maxA = 1; for (const v of hg.acc) if (v > maxA) maxA = v;
    for (let y = 0; y < ah; y++) for (let x = 0; x < aw; x++) {
      const r = Math.floor((y / ah) * hg.rhoCount), t2 = Math.floor((x / aw) * hg.thetaSteps);
      const v = hg.acc[t2 * hg.rhoCount + r];
      const u = Math.pow(v / maxA, 0.55);
      const i4 = (y * aw + x) * 4;
      img.data[i4] = Math.round(8 + 240 * u); img.data[i4 + 1] = Math.round(14 + 110 * u); img.data[i4 + 2] = Math.round(34 + 190 * Math.max(0, 1 - Math.abs(u - 0.5) * 2)); img.data[i4 + 3] = 255;
    }
    cx.putImageData(img, 0, 0);
    ctx.save(); D.roundRect(ctx, ax, ay, asz, asz, 8); ctx.clip(); ctx.imageSmoothingEnabled = true; ctx.drawImage(cv, ax, ay, asz, asz); ctx.restore();
    D.roundRect(ctx, ax, ay, asz, asz, 8); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
    data.peaks.forEach((p, i) => {
      const px = ax + (p.t / hg.thetaSteps) * asz, py = ay + ((p.rho + hg.rhoOffset) / (2 * hg.diag)) * asz;
      const col = [a, b, PAL.amber, PAL.green, PAL.violet, PAL.orange][i % 6];
      D.circle(ctx, px, py, 6 + (i === 0 ? 2 * Math.sin(t * 3) : 0), { stroke: col, lw: 1.8 });
      D.glowDot(ctx, px, py, 2.6, col, 8, 1);
    });
    D.text(ctx, 'θ →', ax + asz, ay + asz + 22, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    D.text(ctx, 'ρ', ax - 8, ay + 14, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    // sağdaki açıklama
    D.paragraph(ctx, 'Yatay eksen θ (0–180°), düşey eksen ρ (−diag…+diag). Parıltılı noktalar yüksek oy alan (ρ, θ) çiftleridir; her biri görüntüde bir doğruya karşılık gelir.', 878, 236, 190, { size: 11.6, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 6 });
    D.text(ctx, 'ρ = x·cosθ + y·sinθ', 878, 392, { size: 11.5, family: 'mono', weight: 600, color: b });
  }
  // Orta alt: tek noktanın sinüzoidi
  box(ctx, 620, 484, 470, 188, 'BİR NOKTA = BİR SİNÜZOİD', { accent: PAL.amber, sub: 'x=64, y=32 noktası' });
  {
    const px = 650, py = 526, pw = 400, ph = 100;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    D.plot(ctx, (uu) => {
      const th = uu * Math.PI;
      const rho = 64 * Math.cos(th) + 32 * Math.sin(th);
      return -((rho + 128) / 256);
    }, { x: px, y: py + ph, w: pw, amp: ph, color: PAL.amber, lw: 2.4, samples: 140 });
    const mv = T.pulse(t, 0.45), thm = mv * Math.PI;
    const rho = 64 * Math.cos(thm) + 32 * Math.sin(thm);
    D.glowDot(ctx, px + mv * pw, py + ph - ((rho + 128) / 256) * ph, 4.4, '#fff', 10, 1);
    D.text(ctx, `θ=${(thm * 180 / Math.PI).toFixed(0)}° → ρ=${rho.toFixed(1)}`, px + 8, py + 16, { size: 11, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, 'θ 0–180°', px + pw, py + ph + 22, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'right' });
  }
  // Sağ panel
  box(ctx, 1116, 168, 424, 504, 'BULUNAN DOĞRULAR', { accent: a, sub: 'tepe listesi' });
  if (data) {
    const cols = [a, b, PAL.amber, PAL.green, PAL.violet, PAL.orange];
    data.peaks.slice(0, 6).forEach((p, i) => {
      const y = 232 + i * 56;
      D.roundRect(ctx, 1140, y - 20, 376, 46, 9); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
      D.circle(ctx, 1158, y + 3, 6, { fill: cols[i % cols.length] });
      D.text(ctx, `θ = ${(p.theta * 180 / Math.PI).toFixed(0)}°   ρ = ${p.rho.toFixed(1)} px`, 1176, y, { size: 12, family: 'mono', weight: 600, color: '#f5f8fd' });
      D.text(ctx, `${p.votes} oy`, 1176, y + 16, { size: 10.5, family: 'mono', color: cols[i % cols.length] });
    });
    D.paragraph(ctx, 'Hough dönüşümü gürültülü ve kopuk kenar haritalarında bile doğruyu bulur. θ çözünürlüğü 1° ve ρ 1 piksel seçilmiştir; eşik düşürülürse daha çok aday, yükseltilirse yalnız güçlü doğrular listelenir. Aynı yöntem daireler ve elipsler için genişletilebilir.', 1140, 576, 376, { size: 12.1, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 5 });
  }
  footerNote(ctx, E, '128×128 sentetik kenar haritası üzerinde gerçek Hough oylaması ve tepe seçimi yapıldı.');
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
