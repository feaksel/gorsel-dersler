// Bölüm 02 — IQ Örnekleme ve Karma Sinyaller (5 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: Neden İki Kanal? ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Neden İki Kanal? I ve Q', 'Tek gerilim yetmez: genlik, frekans ve fazı iki dik bileşen taşır.');
  const L = { x: 60, y: 190, w: 520, h: 484 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.amber });
  K.panelHead(ctx, L.x + 22, L.y + 32, 'GERÇEK SENSÖR — TEK KANAL', 'x(t) = A·cos(2πf₀t + φ)', COL.amber);
  const phi = TAU * 0.16 * t + 0.5;
  const gx = L.x + 32, gy = L.y + 96, gw = L.w - 64, gh = 172;
  K.tracePlot(ctx, gx, gy, gw, gh, (uu) => Math.cos(TAU * 2.6 * uu + phi) * 0.82 + 0.03 * Math.sin(uu * 61 + t * 6), { color: COL.amber, lw: 2.6, glow: 10, samples: 260 });
  K.flowLine(ctx, gx, gy + gh + 28, gx + gw, gy + gh + 28, { color: COL.amber, t, speed: 0.4, dots: 4, size: 3 });
  text(ctx, 'zaman →', gx + gw, gy + gh + 46, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  // belirsizlik kartı: simetrik iki çizgi
  const sy = L.y + 330;
  line(ctx, gx, sy + 44, gx + gw, sy + 44, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  line(ctx, gx + gw / 2, sy, gx + gw / 2, sy + 64, { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [3, 4] });
  for (const s of [-1, 1]) {
    const x = gx + gw / 2 + s * 118;
    const hgt = 34 + 4 * Math.sin(t * 4 + s);
    line(ctx, x, sy + 44, x, sy + 44 - hgt, { color: COL.amber, lw: 3 });
    D.glowDot(ctx, x, sy + 44 - hgt, 4, COL.amber, 12, 1);
    text(ctx, s > 0 ? '+f₀' : '−f₀', x, sy + 64, { size: 11.5, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
  }
  text(ctx, 'Gerçek spektrum simetriktir: aynı güçte iki ayna çizgi.', gx, sy - 4, { size: 11.5, family: 'body', color: 'rgba(220,232,247,0.7)' });
  text(ctx, 'Pozitif mi negatif frekans mı? Tek gerilim söyleyemez.', gx, L.y + L.h - 18, { size: 12.4, family: 'display', weight: 600, color: COL.amber });

  // Orta: iki karıştırıcı dal
  const mx = 602;
  [['× cos(ωc t)', COL.cyan, -26], ['× (−sin ωc t)', COL.violet, 26]].forEach(([lbl, c, dy], i) => {
    K.flowLine(ctx, 580, 432 + dy, 650, 432 + dy, { color: c, t, speed: 0.7, dots: 2, size: 3, alpha: 0.9 });
    text(ctx, lbl, 615, 432 + dy + (i ? 22 : -14), { size: 10, family: 'mono', weight: 600, color: c, align: 'center' });
  });
  text(ctx, 'I', 615, 400, { size: 16, family: 'mono', weight: 700, color: COL.cyan, align: 'center' });
  text(ctx, 'Q', 640, 468, { size: 16, family: 'mono', weight: 700, color: COL.violet, align: 'center' });

  // Sağ: IQ düzlemi + izler
  const R = { x: 820, y: 190, w: 720, h: 484 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 32, 'IQ DÜZLEMİ — DÖNEN FAZÖR', 'A = √(I² + Q²)   ·   φ = atan2(Q, I)', a);
  const plane = K.iqPlane(ctx, R.x + 26, R.y + 76, 300, { span: 1.5, color: a });
  const A = 1.0 * (0.84 + 0.12 * Math.sin(t * 0.8));
  const th = TAU * 0.24 * t + 0.6;
  const ix = A * Math.cos(th), iq = A * Math.sin(th);
  const px = plane.mx(ix), py = plane.my(iq);
  line(ctx, plane.cx, plane.cy, px, py, { color: a, lw: 3.4, alpha: 0.95 });
  line(ctx, px, py, px, plane.cy, { color: COL.cyan, lw: 1.6, dash: [4, 4], alpha: 0.85 });
  line(ctx, px, py, plane.cx, py, { color: COL.violet, lw: 1.6, dash: [4, 4], alpha: 0.85 });
  circle(ctx, plane.cx, plane.cy, plane.sc * A, { stroke: withAlpha(COL.amber, 0.25), lw: 1.2, dash: [3, 5] });
  D.glowDot(ctx, px, py, 6.5, '#fff', 18, 1);
  text(ctx, 'A', (plane.cx + px) / 2 - 12, (plane.cy + py) / 2 - 10, { size: 14, family: 'mono', italic: true, weight: 700, color: COL.amber, align: 'center' });
  // açı yayı
  ctx.save(); ctx.strokeStyle = withAlpha(COL.amber, 0.85); ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(plane.cx, plane.cy, 36, 0, -mod(th, TAU), true); ctx.stroke(); ctx.restore();
  text(ctx, 'φ', plane.cx + 44, plane.cy - 24, { size: 14, family: 'mono', italic: true, weight: 700, color: COL.amber });
  text(ctx, 'I', plane.mx(ix), plane.y + plane.size + 4, { size: 13, family: 'mono', weight: 700, color: COL.cyan, align: 'center' });
  text(ctx, 'Q', plane.x - 8, plane.my(iq) + 4, { size: 13, family: 'mono', weight: 700, color: COL.violet, align: 'center' });

  // sağdaki sayısal okumalar
  const rx = R.x + 352, rw = R.w - 376;
  const rows = [
    ['I = A·cos φ', K.fmtSigned(ix, 3), COL.cyan],
    ['Q = A·sin φ', K.fmtSigned(iq, 3), COL.violet],
    ['Genlik A', K.fmt(A, 3), COL.amber],
    ['Faz φ', `${K.fmt(mod(th, TAU) * 180 / Math.PI, 1)}°`, COL.amber],
  ];
  rows.forEach(([l, v, c], i) => {
    const yy = R.y + 92 + i * 56;
    roundRect(ctx, rx, yy, rw, 46, 11); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.18); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, l, rx + 14, yy + 29, { size: 13, family: 'mono', weight: 600, color: withAlpha(c, 0.9) });
    text(ctx, v, rx + rw - 14, yy + 29, { size: 14.5, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right' });
  });
  // I ve Q zaman izleri
  const tx = R.x + 346, ty = R.y + 336, tw = R.w - 372, th2 = 92;
  K.tracePlot(ctx, tx, ty, tw, th2, (uu) => Math.cos(TAU * 2.2 * uu + th), { color: COL.cyan, lw: 2.2, fill: false, samples: 200 });
  K.tracePlot(ctx, tx, ty + 4, tw, th2, (uu) => Math.sin(TAU * 2.2 * uu + th), { color: COL.violet, lw: 2.2, fill: false, samples: 200 });
  text(ctx, 'I(t)', tx, ty + 16, { size: 10.5, family: 'mono', weight: 700, color: COL.cyan });
  text(ctx, 'Q(t)', tx, ty + 34, { size: 10.5, family: 'mono', weight: 700, color: COL.violet });
  text(ctx, 'İki kanal, bir karma sayı: z = I + jQ', R.x + 24, R.y + R.h - 18, { size: 13.6, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.8)' });
}

// ---------- Sahne 2: Karma Üstel ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Karma Üstel: Dönen Fazör', 'e^(jωt) birim çemberde döner; eşleniği ters yönde döner.');
  const L = { x: 60, y: 186, w: 760, h: 492 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: a });
  K.panelHead(ctx, L.x + 22, L.y + 32, 'ZAMAN + I + Q — HELİS GÖRÜNÜMÜ', null, a);
  // 3B eksenler
  const ox = L.x + 96, oy = L.y + 300, len = 560;
  line(ctx, ox, oy, ox + len, oy, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  line(ctx, ox, oy, ox - 50, oy - 86, { color: withAlpha(COL.violet, 0.5), lw: 1.4 });
  line(ctx, ox, oy, ox, oy - 150, { color: withAlpha(COL.cyan, 0.55), lw: 1.4 });
  text(ctx, 'zaman t →', ox + len, oy + 20, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'right' });
  text(ctx, 'Q', ox - 50, oy - 96, { size: 12, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'I', ox - 12, oy - 158, { size: 12, family: 'mono', weight: 700, color: a, align: 'center' });
  // +ω helisi
  const drawHelix = (sign, col, yBase, amp, depth) => {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const uu = i / 240; const ang = sign * TAU * 2.6 * uu + t * 0.9;
      const I = Math.cos(ang) * amp, Q = Math.sin(ang) * amp;
      const xx = 120 + uu * len, yy = yBase - I - Q * 0.42 + 0;
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.stroke();
    ctx.restore();
    // hareketli parlak nokta
    const uu = mod(t * 0.12, 1), ang = sign * TAU * 2.6 * uu + t * 0.9;
    const xx = 120 + uu * len, yy = yBase - Math.cos(ang) * amp - Math.sin(ang) * amp * 0.42;
    D.glowDot(ctx, xx, yy, 6, col, 16, 1);
    // gölge izdüşümü (I ve Q)
    line(ctx, xx, yy, xx, yBase + 114, { color: withAlpha(col, 0.22), lw: 1.2, dash: [3, 4] });
    D.glowDot(ctx, xx, yBase + 56 - Math.cos(ang) * amp * 0.55 + 58, 3.2, col, 8, 0.8);
  };
  // + helix (üstte)
  drawHelix(1, a, L.y + 168, 62, 1);
  text(ctx, '+ω  ·  e^(+jωt)  ·  saat yönünün tersi', L.x + 640, L.y + 82, { size: 12, family: 'mono', weight: 700, color: a, align: 'right' });
  // - helix (altta)
  drawHelix(-1, b, L.y + 362, 48, 1);
  text(ctx, '−ω  ·  e^(−jωt)  ·  saat yönü', L.x + 640, L.y + 286, { size: 12, family: 'mono', weight: 700, color: b, align: 'right' });
  // dönüş yönü okları
  circle(ctx, L.x + 52, L.y + 150, 26, { stroke: withAlpha(a, 0.5), lw: 1.6 });
  circle(ctx, L.x + 52, L.y + 360, 26, { stroke: withAlpha(b, 0.5), lw: 1.6 });

  // Sağ üst: iki fazör
  const R = { x: 848, y: 186, w: 692, h: 250 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 32, 'İKİ YÖN, İKİ FREKANS', null, b);
  const pcx = R.x + 140, pcy = R.y + 150, pr = 72;
  circle(ctx, pcx, pcy, pr, { stroke: 'rgba(255,255,255,0.16)', lw: 1.5 });
  line(ctx, pcx - pr - 16, pcy, pcx + pr + 16, pcy, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  line(ctx, pcx, pcy - pr - 16, pcx, pcy + pr + 16, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const thP = TAU * 0.22 * t;
  const p1x = pcx + pr * Math.cos(thP), p1y = pcy - pr * Math.sin(thP);
  const p2x = pcx + pr * Math.cos(-thP + 0.7), p2y = pcy - pr * Math.sin(-thP + 0.7);
  line(ctx, pcx, pcy, p1x, p1y, { color: a, lw: 3.4 });
  line(ctx, pcx, pcy, p2x, p2y, { color: b, lw: 3.4 });
  D.glowDot(ctx, p1x, p1y, 5, a, 14, 1); D.glowDot(ctx, p2x, p2y, 5, b, 14, 1);
  text(ctx, '+ω (I, Q)', pcx + 96, pcy - 26, { size: 11, family: 'mono', weight: 700, color: a });
  text(ctx, '−ω (I, −Q)', pcx + 96, pcy + 2, { size: 11, family: 'mono', weight: 700, color: b });
  // formül kartı
  const fx = R.x + 276;
  roundRect(ctx, fx, R.y + 58, R.w - 300, 76, 14); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.25); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'e^(jθ) = cos θ + j·sin θ', fx + 16, R.y + 90, { size: 18, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, 'θ = ωt  →  sabit hızda çember üzerinde dönüş', fx + 16, R.y + 116, { size: 11.6, family: 'mono', color: 'rgba(208,224,246,0.6)' });
  D.paragraph(ctx, 'Euler özdeşliği bir sinüsü iki zıt yönde dönen fazörün toplamı olarak yazar. Karma düzlemde pozitif ve negatif frekans artık iki ayrı yöndür.', fx, R.y + 158, R.w - 322, { size: 12.4, color: 'rgba(220,232,247,0.72)', lh: 1.48, maxLines: 4 });

  // Sağ alt: kosinüsün spektrumu
  const B = { x: 848, y: 456, w: 692, h: 222 };
  K.frame(ctx, B.x, B.y, B.w, B.h, { corners: COL.amber });
  K.panelHead(ctx, B.x + 22, B.y + 32, 'GERÇEK KOSİNÜS = İKİ FAZÖRÜN TOPLAMI', null, COL.amber);
  const bx0 = B.x + 40, byc = B.y + 142, bw2 = B.w - 80;
  line(ctx, bx0, byc, bx0 + bw2, byc, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  line(ctx, bx0 + bw2 / 2, B.y + 62, bx0 + bw2 / 2, B.y + 186, { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [3, 4] });
  for (const s of [-1, 1]) {
    const xx = bx0 + bw2 / 2 + s * 132;
    const hh = 64 + 4 * Math.sin(t * 3 + s);
    line(ctx, xx, byc, xx, byc - hh, { color: s > 0 ? a : b, lw: 4 });
    D.glowDot(ctx, xx, byc - hh, 5, s > 0 ? a : b, 12, 1);
    text(ctx, s > 0 ? '½ e^(+jωt)' : '½ e^(−jωt)', xx, byc - hh - 12, { size: 11, family: 'mono', weight: 700, color: s > 0 ? a : b, align: 'center' });
    text(ctx, s > 0 ? '+f₀' : '−f₀', xx, byc + 22, { size: 11.5, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.7)', align: 'center' });
  }
  text(ctx, 'cos(ωt) = ½(e^(+jωt) + e^(−jωt))', bx0, B.y + 68, { size: 15, family: 'mono', weight: 600, color: '#f4f8fd' });
}

// ---------- Sahne 3: Negatif Frekans ve Spektrum Simetrisi ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Negatif Frekans ve Spektrum Simetrisi', 'Gerçek sinyal simetrik; karma sinyal tek yönlü ve aynasız.');
  const N = 256, minDb = -78, maxDb = 6;
  const f0 = 0.125;
  const seedBase = Math.floor(t * 22);
  // gerçek sinyal
  const realIQ = new Array(N), cplxIQ = new Array(N);
  for (let k = 0; k < N; k++) {
    const ph = TAU * f0 * k + 0.3 * Math.sin(t * 0.8);
    const n1 = DSP.gauss(300 + seedBase * 1.7 + k * 2.1) * 0.035, n2 = DSP.gauss(800 + seedBase * 1.3 + k * 1.9) * 0.035;
    realIQ[k] = [Math.cos(ph) + n1, n2];
    cplxIQ[k] = [Math.cos(ph) + n1, Math.sin(ph) + n2];
  }
  const binsReal = DSP.spectrumDb(realIQ, { fftSize: N, window: 'hann', scale: 2 });
  const binsCplx = DSP.spectrumDb(cplxIQ, { fftSize: N, window: 'hann' });
  const L = { x: 60, y: 186, w: 716, h: 252 };
  const R = { x: 824, y: 186, w: 716, h: 252 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.amber });
  K.panelHead(ctx, L.x + 22, L.y + 30, 'GERÇEK SİNYAL — cos(2πf₀t)', 'Spektrum ±f₀’da simetrik iki çizgi', COL.amber);
  K.spectrumAxes(ctx, L.x + 50, L.y + 62, L.w - 78, 132, { minDb, maxDb, dbStep: 40, color: COL.amber, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, L.x + 50, L.y + 62, L.w - 78, 132, binsReal, { minDb, maxDb, color: COL.amber, lw: 2.2, glow: 10, fillAlpha: 0.16 });
  const fxr = (f) => L.x + 50 + (f + 0.5) * (L.w - 78);
  tag(ctx, fxr(-f0), L.y + 92, '−f₀ ayna', { color: COL.coral, bg: 'rgba(255,122,107,0.14)', border: withAlpha(COL.coral, 0.45), size: 10.2, align: 'center' });
  tag(ctx, fxr(f0), L.y + 78, '+f₀', { color: COL.amber, bg: 'rgba(251,191,36,0.12)', border: withAlpha(COL.amber, 0.45), size: 10.2, align: 'center' });
  text(ctx, 'Negatif frekans, pozitifin aynasından başka bir şey değil.', L.x + 50, L.y + L.h - 16, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.68)' });

  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'KARMA SİNYAL — e^(+j2πf₀t)', 'Tek çizgi: yön bilgisi korunur', a);
  K.spectrumAxes(ctx, R.x + 50, R.y + 62, R.w - 78, 132, { minDb, maxDb, dbStep: 40, color: a, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, R.x + 50, R.y + 62, R.w - 78, 132, binsCplx, { minDb, maxDb, color: a, lw: 2.2, glow: 10, fillAlpha: 0.16 });
  const fxc = (f) => R.x + 50 + (f + 0.5) * (R.w - 78);
  tag(ctx, fxc(f0), R.y + 78, '+f₀ · yalnızca tek yön', { color: a, bg: 'rgba(76,201,240,0.14)', border: withAlpha(a, 0.45), size: 10.2, align: 'center' });
  text(ctx, '−f₀ tarafı boş: karma örnekleme simetriyi kırar.', R.x + 50, R.y + R.h - 16, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.68)' });

  // Alt: karma karıştırma spektrumu kaydırır (gerçek FFT)
  const B = { x: 60, y: 458, w: 1480, h: 236 };
  K.frame(ctx, B.x, B.y, B.w, B.h, { corners: b });
  K.panelHead(ctx, B.x + 22, B.y + 30, 'KARMA KARIŞTIRMA — SPEKTRUMU AYNASIZ KAYDIRIR', null, b);
  const NB = 512, fb = 0.12, fc2 = -0.3;
  const fMix = 0.16; // sabit örnek: istenen +0.12 → −0.04; diğer −0.3 → −0.46 (alias +0.04?) hmm choose fMix = 0.08
  const mixShift = 0.08 + 0.02 * Math.sin(t * 0.5);
  const inIQ = new Array(NB), outIQ = new Array(NB);
  for (let k = 0; k < NB; k++) {
    const nse = () => 0.03 * DSP.gauss(100 + seedBase * 2.1 + k * 1.7);
    const re = 0.85 * Math.cos(TAU * 0.24 * k + t * 0.4) + 0.55 * Math.cos(TAU * (-0.31) * k + 0.7) + nse();
    const im = 0.85 * Math.sin(TAU * 0.24 * k + t * 0.4) + 0.55 * Math.sin(TAU * (-0.31) * k + 0.7) + nse();
    inIQ[k] = [re, im];
    const c = Math.cos(-TAU * mixShift * k), s = Math.sin(-TAU * mixShift * k);
    outIQ[k] = [re * c - im * s, re * s + im * c];
  }
  const binsIn = DSP.spectrumDb(inIQ, { fftSize: NB, window: 'hann' });
  const binsOut = DSP.spectrumDb(outIQ, { fftSize: NB, window: 'hann' });
  const pb = { x: B.x + 26, y: B.y + 52, w: 690, h: 150 };
  const pb2 = { x: 830, y: B.y + 52, w: 690, h: 150 };
  const md = -80, xd = 4;
  K.spectrumAxes(ctx, pb.x + 36, pb.y, pb.w - 46, pb.h, { minDb: md, maxDb: xd, dbStep: 40, color: a, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, pb.x + 36, pb.y, pb.w - 46, pb.h, binsIn, { minDb: md, maxDb: xd, color: a, lw: 2.1, glow: 8, fillAlpha: 0.15 });
  tag(ctx, pb.x + 36 + (0.24 + 0.5) * (pb.w - 46), pb.y + 20, 'istenen +0,24', { color: a, bg: 'rgba(76,201,240,0.12)', border: withAlpha(a, 0.4), size: 9.8, align: 'center' });
  tag(ctx, pb.x + 36 + (-0.31 + 0.5) * (pb.w - 46), pb.y + 44, 'diğer −0,31', { color: COL.amber, bg: 'rgba(251,191,36,0.1)', border: withAlpha(COL.amber, 0.35), size: 9.8, align: 'center' });
  K.flowLine(ctx, pb.x + pb.w + 4, pb.y + 75, pb2.x - 6, pb2.y + 75, { color: b, t, speed: 0.7, dots: 2, size: 3 });
  text(ctx, `× e^(−j2π·${K.fmt(mixShift, 2)}·n)`, (pb.x + pb.w + pb2.x) / 2, pb.y + 54, { size: 10.2, family: 'mono', weight: 700, color: b, align: 'center' });
  K.spectrumAxes(ctx, pb2.x + 36, pb2.y, pb2.w - 46, pb2.h, { minDb: md, maxDb: xd, dbStep: 40, color: b, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, pb2.x + 36, pb2.y, pb2.w - 46, pb2.h, binsOut, { minDb: md, maxDb: xd, color: b, lw: 2.1, glow: 8, fillAlpha: 0.15 });
  const shiftF = mod(0.24 - mixShift + 0.5, 1) - 0.5;
  tag(ctx, pb2.x + 36 + (shiftF + 0.5) * (pb2.w - 46), pb2.y + 20, `→ ${K.fmt(shiftF, 2)} (kaydı)`, { color: b, bg: 'rgba(180,140,255,0.14)', border: withAlpha(b, 0.4), size: 9.8, align: 'center' });
  text(ctx, 'fs = 1 birim: karma örnekleme bandı [−fs/2, +fs/2] boyunca tek kopyadır; köşe genişliği fs’dir.', B.x + 26, B.y + B.h + 22, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.56)' });
}

// ---------- Sahne 4: DC Offset, IQ Dengesizliği ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'DC Offset, IQ Dengesizliği ve Hayalet', 'Kusurları ölç, görüntü bastırma oranını desibelle konuş.');
  const cycle = mod(t / 10, 1);
  const cal = clamp((cycle - 0.42) / 0.18, 0, 1); // 0 = bozuk, 1 = düzeltilmiş
  const calS = ease.inOutCubic(cal);
  const N = 256, f0 = 0.14;
  const eps = 0.10 * (1 - calS) + 0.002, dmag = 0.06 * (1 - calS) + 0.001, dph = (6 * Math.PI / 180) * (1 - calS) + 0.0015;
  const iq = new Array(N);
  for (let k = 0; k < N; k++) {
    const ph = TAU * f0 * k + 0.4 * Math.sin(t * 0.6);
    const I = Math.cos(ph) + dmag * Math.cos(0.3 + t * 0.2);
    const Qraw = Math.sin(ph) + dmag * Math.sin(0.7);
    // dengesizlik: Q kazancı (1−eps), faz kayması dph; ayrıca I'da küçük kazanç
    const Q = (1 - eps) * Math.sin(ph + dph) + dmag * Math.sin(0.7);
    const n1 = DSP.gauss(70 + Math.floor(t * 18) * 1.1 + k * 2.3) * 0.012, n2 = DSP.gauss(170 + Math.floor(t * 18) * 1.1 + k * 1.3) * 0.012;
    iq[k] = [I + n1, Q + n2];
  }
  const bins = DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
  // DFT tek bin ile istenen ve görüntü genliği
  const binAmp = (f) => {
    let sr = 0, si = 0;
    for (let k = 0; k < N; k++) { const c = Math.cos(-TAU * f * k), s = Math.sin(-TAU * f * k); sr += iq[k][0] * c - iq[k][1] * s; si += iq[k][0] * s + iq[k][1] * c; }
    return Math.hypot(sr, si) / N;
  };
  const Aimg = binAmp(-f0), Ades = binAmp(f0);
  const irr = 20 * Math.log10(Math.max(1e-6, Ades) / Math.max(1e-6, Aimg));
  const irrClamped = clamp(irr, 0, 72);

  const P = { x: 60, y: 186, w: 820, h: 370 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: calS > 0.5 ? COL.green : COL.coral });
  K.panelHead(ctx, P.x + 22, P.y + 30, calS > 0.5 ? 'DÜZELTİLMİŞ IQ — GERÇEK FFT' : 'BOZUK IQ — DC + KAZANÇ/FAZ DENGESİZLİĞİ', null, calS > 0.5 ? COL.green : COL.coral);
  const minDb = -88, maxDb = 4;
  K.spectrumAxes(ctx, P.x + 52, P.y + 62, P.w - 80, 230, { minDb, maxDb, dbStep: 20, color: a, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, P.x + 52, P.y + 62, P.w - 80, 230, bins, { minDb, maxDb, color: a, lw: 2.2, glow: 10, fillAlpha: 0.16 });
  const px = (f) => P.x + 52 + (f + 0.5) * (P.w - 80);
  // DC işaretçisi
  tag(ctx, px(0), P.y + 84, calS < 0.5 ? 'DC lekesi' : 'DC temizlendi', { color: calS < 0.5 ? COL.coral : COL.green, bg: calS < 0.5 ? 'rgba(255,122,107,0.14)' : 'rgba(94,230,168,0.12)', border: withAlpha(calS < 0.5 ? COL.coral : COL.green, 0.45), size: 10.2, align: 'center' });
  tag(ctx, px(f0), P.y + 74, 'istenen +f₀', { color: a, bg: 'rgba(76,201,240,0.12)', border: withAlpha(a, 0.42), size: 10.2, align: 'center' });
  if (calS < 0.75) tag(ctx, px(-f0), P.y + 104, `hayalet −f₀ (${K.fmt(irr, 1)} dB)` , { color: COL.pink, bg: 'rgba(255,143,177,0.14)', border: withAlpha(COL.pink, 0.45), size: 10.2, align: 'center', alpha: 1 - calS * 0.85 });
  text(ctx, 'DC: I/Q ortalaması · Hayalet: I/Q kazanç veya faz uyuşmazlığı', P.x + 52, P.y + P.h - 18, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.58)' });

  // Sağ: kontrol/ölçüm paneli
  const R = { x: 904, y: 186, w: 636, h: 370 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'KALİBRASYON — GÖRÜNTÜ BASTIRMA ORANI', null, b);
  // IRR büyük
  K.bigStat(ctx, R.x + 24, R.y + 74, 'IRR (desibel)', K.fmt(irrClamped, 1), 'dB', { color: irrClamped > 45 ? COL.green : irrClamped > 28 ? COL.amber : COL.coral, size: 42 });
  K.meter(ctx, R.x + 24, R.y + 142, R.w - 48, 9, irrClamped / 72, { color: irrClamped > 45 ? COL.green : COL.coral });
  text(ctx, '0 dB', R.x + 24, R.y + 168, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.45)' });
  text(ctx, '72 dB', R.x + R.w - 24, R.y + 168, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
  const rows = [
    ['DC ofset', K.fmt(100 * dmag, 1) + '%', COL.amber],
    ['Kazanç dengesizliği', K.fmt(100 * eps, 1) + '%', COL.coral],
    ['Faz hatası', K.fmt(dph * 180 / Math.PI, 1) + '°', COL.coral],
    ['Düzeltme durumu', calS > 0.9 ? 'AKTİF ✓' : 'KAPALI', calS > 0.9 ? COL.green : 'rgba(208,224,246,0.5)'],
  ];
  rows.forEach(([l, v, c], i) => {
    const yy = R.y + 198 + i * 34;
    roundRect(ctx, R.x + 22, yy, R.w - 44, 28, 8); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, l, R.x + 34, yy + 18, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.66)' });
    text(ctx, v, R.x + R.w - 34, yy + 18, { size: 12, family: 'mono', weight: 700, color: c, align: 'right' });
  });
  text(ctx, 'Düzeltme: ① DC ortalamayı çıkar ② Q’yu ölçekle ③ fazı döndür', R.x + 22, R.y + R.h - 16, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.58)' });

  // Alt: düzeltme adımları ve pratik not
  const steps = [
    ['1', 'DC engelle', 'Ortalamayı çıkar ya da kanalı merkezden kaydır.'],
    ['2', 'IQ dengele', 'Kazanç ve fazı pilot tonla kalibre et.'],
    ['3', 'Ölç ve doğrula', 'IRR > 50 dB hedef; hayalet tabana gömülür.'],
  ];
  steps.forEach(([no, tt, ss], i) => {
    const x = 60 + i * 498, y = 578, w = 482, h = 112;
    const on = Math.abs(calS * 3 - i - 0.5) < 1;
    roundRect(ctx, x, y, w, h, 16); ctx.fillStyle = on ? withAlpha(b, 0.1) : 'rgba(8,14,27,0.7)'; ctx.fill();
    ctx.strokeStyle = withAlpha(on ? b : 'rgba(255,255,255,0.1)', on ? 0.5 : 1); ctx.lineWidth = 1.2; ctx.stroke();
    circle(ctx, x + 34, y + 38, 16, { fill: withAlpha(b, on ? 0.3 : 0.12), stroke: withAlpha(b, 0.6), lw: 1.2 });
    text(ctx, no, x + 34, y + 43, { size: 13, family: 'mono', weight: 700, color: b, align: 'center' });
    text(ctx, tt, x + 62, y + 38, { size: 16, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, x + 62, y + 64, { size: 12.4, family: 'body', color: 'rgba(208,224,246,0.65)', maxWidth: w - 82 });
  });
  text(ctx, 'Sahadan not: RTL-SDR gibi alıcılarda merkezdeki DC çentiğinden kaçınmak için kanalı 100–300 kHz kaydırıp yazılımda geri taşıyın.', 60, 734, { size: 12, family: 'body', color: 'rgba(220,232,247,0.68)' });
}

// ---------- Sahne 5: IQ Düzleminde Modülasyonun Doğuşu ----------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'IQ Düzleminde Modülasyonun Doğuşu', 'Genlik yarıçap, faz açı, frekans dönüş hızıdır.');
  const modes = [
    { name: 'ASK', full: 'Genlik Kaydırmalı Anahtarlama', desc: 'Yarıçap iki basamak arasında zıplar', col: COL.amber, eq: 'r(t) ∈ {0,45 ; 1,15}' },
    { name: 'PSK', full: 'Faz Kaydırmalı Anahtarlama', desc: 'Nokta çember üzerinde 4 faza oturur', col: COL.cyan, eq: 'φ ∈ {45°, 135°, 225°, 315°}' },
    { name: 'FSK', full: 'Frekans Kaydırmalı Anahtarlama', desc: 'Dönüş hızı iki değer arasında değişir', col: COL.violet, eq: 'ω ∈ {+ω₁, −ω₀}' },
    { name: 'FM', full: 'Frekans Modülasyonu', desc: 'Açı, mesajla sürekli salınır', col: COL.green, eq: 'θ(t) = 2πΔf ∫m dt' },
  ];
  const dur = 3.6;
  const idx = Math.floor(t / dur) % modes.length;
  const local = mod(t, dur);
  const mode = modes[idx];
  const zAt = (tt) => {
    if (idx === 0) { const sym = Math.floor(tt * 2.6) % 2; const r = sym ? 1.12 : 0.5; const ang = TAU * 0.12 * tt + 0.5; return [r * Math.cos(ang), r * Math.sin(ang)]; }
    if (idx === 1) { const q = Math.floor(tt * 1.6) % 4; const syms = Math.PI / 4 + q * Math.PI / 2; return [1.05 * Math.cos(syms + 0.25), 1.05 * Math.sin(syms + 0.25)]; }
    if (idx === 2) { const bit = Math.floor(tt * 2.2) % 2; const w = bit ? 0.34 : -0.2; const ang = TAU * w * tt + 0.4; return [1.0 * Math.cos(ang), 1.0 * Math.sin(ang)]; }
    const phase = TAU * 0.55 * tt + 2.6 * Math.sin(TAU * 0.28 * tt);
    return [1.0 * Math.cos(phase), 1.0 * Math.sin(phase)];
  };
  const [zi, zq] = zAt(t);
  // Sol: büyük IQ düzlemi
  const P = { x: 60, y: 186, w: 560, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: mode.col });
  K.panelHead(ctx, P.x + 24, P.y + 32, `IQ DÜZLEMİ — ${mode.name}`, mode.full, mode.col);
  const plane = K.iqPlane(ctx, P.x + 28, P.y + 96, 350, { span: 1.55, color: mode.col });
  // 1.0 yarıçap kılavuzu + bant
  circle(ctx, plane.cx, plane.cy, plane.sc * 1.0, { stroke: withAlpha(mode.col, 0.35), lw: 1.4, dash: [4, 6] });
  // iz
  for (let k = 34; k >= 1; k--) {
    const [ti, tq] = zAt(t - k * 0.035);
    const al = 0.42 * (1 - k / 36);
    circle(ctx, plane.mx(ti), plane.my(tq), 2.6, { fill: withAlpha(mode.col, al) });
  }
  // fazör + izdüşümler
  const px = plane.mx(zi), py = plane.my(zq);
  line(ctx, plane.cx, plane.cy, px, py, { color: mode.col, lw: 3.6 });
  line(ctx, px, py, px, plane.cy, { color: COL.cyan, lw: 1.6, dash: [4, 4] });
  line(ctx, px, py, plane.cx, py, { color: COL.violet, lw: 1.6, dash: [4, 4] });
  D.glowDot(ctx, px, py, 7, '#fff', 18, 1);
  // açı yayı
  const ang = Math.atan2(zq, zi);
  ctx.save(); ctx.strokeStyle = withAlpha(mode.col, 0.8); ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(plane.cx, plane.cy, 42, 0, -ang, true); ctx.stroke(); ctx.restore();
  // sağ sütun: canlı değerler
  const sx = P.x + 404, sw = P.w - 428;
  K.bigStat(ctx, sx, P.y + 120, 'Yarıçap |z|', K.fmt(Math.hypot(zi, zq), 2), '', { color: mode.col, size: 27 });
  K.bigStat(ctx, sx, P.y + 200, 'Açı arg z', `${K.fmt(mod(ang, TAU) * 180 / Math.PI, 0)}°`, '', { color: COL.amber, size: 27 });
  const k = 18;
  const [z2i, z2q] = zAt(t + 0.06);
  const omega = Math.atan2(zi * z2q - zq * z2i, zi * z2i + zq * z2q) / 0.06;
  K.bigStat(ctx, sx, P.y + 280, 'Dönüş ω', K.fmtSigned(omega, 1), 'rad/s', { color: b, size: 27 });
  text(ctx, 'z = I + jQ', sx, P.y + 362, { size: 15, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.8)' });
  text(ctx, mode.eq, sx, P.y + 388, { size: 11.6, family: 'mono', color: mode.col, maxWidth: sw });

  // Sağ: 2×2 mod kartları ve zaman izleri
  const RX = 660, RW = 880;
  modes.forEach((m, i) => {
    const x = RX + (i % 2) * 444, y = 186 + Math.floor(i / 2) * 150, w = 432, h = 132;
    const on = i === idx;
    roundRect(ctx, x, y, w, h, 18);
    ctx.fillStyle = on ? withAlpha(m.col, 0.13) : 'rgba(8,14,27,0.72)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(m.col, 0.75) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = on ? 1.8 : 1.1; ctx.stroke();
    if (on) { ctx.save(); ctx.shadowColor = withAlpha(m.col, 0.5); ctx.shadowBlur = 18; ctx.stroke(); ctx.restore(); }
    text(ctx, m.name, x + 20, y + 36, { size: 23, family: 'display', weight: 600, color: on ? m.col : 'rgba(220,232,247,0.7)' });
    const nameW = D.measureText(ctx, m.name, { size: 23, family: 'display', weight: 600 });
    text(ctx, m.full, Math.min(x + 20 + nameW + 12, x + w - 130), y + 34, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.55)', maxWidth: w - 150 });
    text(ctx, m.desc, x + 20, y + 62, { size: 12.6, family: 'body', color: 'rgba(220,232,247,0.72)' });
    // mini polar
    const mx = x + w - 64, my = y + 74, mr = 34;
    circle(ctx, mx, my, mr, { stroke: withAlpha(m.col, on ? 0.45 : 0.2), lw: 1.2, dash: [3, 4] });
    const a1 = TAU * 0.35 * t + i * 1.1;
    const r1 = m.name === 'ASK' ? (Math.floor(t * 2.6) % 2 ? mr * 0.78 : mr * 0.35) : mr * 0.75;
    if (m.name === 'PSK') {
      for (let q = 0; q < 4; q++) circle(ctx, mx + mr * 0.75 * Math.cos(Math.PI / 4 + q * Math.PI / 2), my - mr * 0.75 * Math.sin(Math.PI / 4 + q * Math.PI / 2), 3.2, { fill: withAlpha(m.col, on ? 0.95 : 0.45) });
    } else {
      line(ctx, mx, my, mx + r1 * Math.cos(a1), my - r1 * Math.sin(a1), { color: withAlpha(m.col, on ? 0.95 : 0.45), lw: 2.4 });
      D.glowDot(ctx, mx + r1 * Math.cos(a1), my - r1 * Math.sin(a1), 3.4, m.col, 8, on ? 1 : 0.5);
    }
    // ilerleme
    if (on) K.meter(ctx, x + 20, y + h - 14, w - 40, 3, local / dur, { color: m.col });
  });
  // Alt: zaman izleri + kapanış cümlesi
  const T = { x: RX, y: 494, w: RW, h: 232 };
  K.frame(ctx, T.x, T.y, T.w, T.h, { corners: a });
  K.panelHead(ctx, T.x + 22, T.y + 30, 'ZAMAN İZLERİ — I (mavi) ve Q (mor)', null, a);
  const ty = T.y + 58, th = 84, tw = T.w - 60;
  const fz = (tt) => zAt(tt);
  // iki dalgayı son 2.4 saniyeden çiz
  const span = 2.4;
  K.tracePlot(ctx, T.x + 30, ty, tw, th, (uu) => fz(t - span + uu * span)[0] * 0.75, { color: COL.cyan, lw: 2.2, fill: false, samples: 200 });
  K.tracePlot(ctx, T.x + 30, ty + 38, tw, th - 20, (uu) => fz(t - span + uu * span)[1] * 0.75, { color: COL.violet, lw: 2.2, fill: false, samples: 200 });
  text(ctx, 'AM: yarıçapı izle  ·  FM: açıyı izle  ·  SSB: vektörün kendisini izle', T.x + 30, T.y + T.h - 16, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.78)' });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
