// Bölüm 11 — Doğrusal Olmayan Kontrol ve Pratik (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, head, rk4 } = K;
const warm = '#ffb86b';

// --- 1) Doyum karşılaştırması: çift integratör, PID, doyum ±2.0 ----------------------
const SAT = (() => {
  const run = (mode) => {
    const kp = 5, ki = 3, kd = 2.4, UMAX = 2.0;
    const f = (t, s) => {
      const [x1, x2, I] = s; const e = 1 - x1;
      const raw = kp * e + I - kd * x2;
      const sat = mode === 'lin' ? raw : clamp(raw, -UMAX, UMAX);
      const dI = mode === 'aw' && raw !== sat ? 0 : ki * e;
      return [x2, sat, dI];
    };
    const out = rk4(f, [0, 0, 0], 0, 6, 0.004, true);
    return out.map((o) => [o.t, o.x[0]]);
  };
  return { lin: run('lin'), windup: run('wind'), aw: run('aw') };
})();

function saturation(E) {
  head(E, 'Doyma: Aktüatörün Sınırı', 'Doğrusal model sonsuz güç varsayar; gerçek motor, vana ve itici doyar. Doyumda etkin kazanç düşer, integral birikir ve aşma büyür.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: doyum transfer eğrisi (statik) + sinüs kırpma
  const g = chart(E, { x: 80, y: 180, w: 560, h: 316, xMin: -2.5, xMax: 2.5, yMin: -1.6, yMax: 1.6, xTicks: 5, yTicks: 4, title: 'DOYUM ELEMANI  y = sat(u)', xLabel: 'giriş u', yLabel: 'çıkış y', padT: 46, padB: 48, padL: 60, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1, withAlpha(warn, 0.5), 'L = 1', { dash: [5, 6] }); refY(E, g, -1, withAlpha(warn, 0.5), null, { dash: [5, 6] });
  series(E, g, [[-2.5, -1], [-1, -1], [1, 1], [2.5, 1]], a, { lw: 4, glow: 12 });
  series(E, g, [[-2.2, -2.2], [2.2, 2.2]], 'rgba(255,255,255,0.25)', { lw: 2, dash: [6, 6] });
  D.text(c, '— doğrusal (doyumsuz)', 386, 209, { size: 13, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.65)' });
  // canlı çalışma noktası: u(t) üçgen dalga
  const uC = 1.9 * Math.sin(E.clock * 1.4);
  const yC = clamp(uC, -1, 1);
  D.glowDot(c, g.mx(uC), g.my(yC), 8, '#fff', 18, 1);
  D.line(c, g.mx(uC), g.my(0), g.mx(uC), g.my(yC), { color: withAlpha(a2, 0.5), lw: 1.6, dash: [4, 5] });

  // ---- SOL ALT: kırpılmış sinüs (mini osiloskop)
  const go = chart(E, { x: 80, y: 510, w: 560, h: 238, xMin: 0, xMax: 2, yMin: -1.5, yMax: 1.5, xTicks: 2, yTicks: 3, title: 'GİRİŞ (kesikli) → KIRPILMIŞ ÇIKIŞ (düz)', accent: a2, padT: 42, padB: 42, padL: 56, fmtX: (v) => `${fmt(v, 0)}π`, fmtY: (v) => fmt(v, 1) });
  const Aamp = 1.2 + 1.6 * (0.5 + 0.5 * Math.sin(E.clock * 0.4)); // 1.2..2.8
  const inp = [], outp = [];
  for (let ph = 0; ph <= 2; ph += 0.01) { const v = Aamp * Math.sin(ph * Math.PI); inp.push([ph, v]); outp.push([ph, clamp(v, -1, 1)]); }
  series(E, go, inp, 'rgba(226,238,252,0.45)', { lw: 2.2, dash: [6, 5] });
  series(E, go, outp, bad, { lw: 3.6, glow: 10 });
  D.text(c, `A = ${fmt(Aamp, 2)}`, 614, 539, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)', align: 'right' });

  // ---- ORTA: tanımlayıcı fonksiyon N(A)
  const gm = chart(E, { x: 664, y: 180, w: 420, h: 316, xMin: 1, xMax: 4, yMin: 0, yMax: 1.05, xTicks: 3, yTicks: 5, title: 'EŞDEĞER KAZANÇ N(A)', accent: good, padT: 46, padB: 48, padL: 56, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const dfN = (A) => (A <= 1 ? 1 : (2 / Math.PI) * (Math.asin(1 / A) + (1 / A) * Math.sqrt(1 - 1 / (A * A))));
  const np = []; for (let A = 1; A <= 4; A += 0.02) np.push([A, dfN(A)]);
  series(E, gm, np, good, { lw: 3.6, glow: 12 });
  refY(E, gm, 1, 'rgba(255,255,255,0.28)', null, { dash: [4, 6] });
  const nC = clamp(Aamp, 1.02, 4);
  D.glowDot(c, gm.mx(nC), gm.my(dfN(nC)), 7, '#fff', 16, 1);
  D.text(c, `N(A) = ${fmt(dfN(nC), 3)}`, gm.mx(nC) + 12, gm.my(dfN(nC)) - 12, { size: 15, family: 'mono', weight: 600, color: good });
  D.text(c, 'A ≤ 1 → N = 1', 1058, 209, { size: 13, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.68)', align: 'right' });

  // ---- SAĞ: doyum + windup cevabı
  const rx = 1108, rw = 412;
  panel(E, rx, 180, rw, 150);
  pTitle(E, rx + 22, 212, 'TANIMLAYICI FONKSİYON', a);
  formula(E, 'N(A) = (2/π)[asin(1/A) +', rx + 24, 256, { size: 21, color: '#f6f9fe' });
  formula(E, '(1/A)√(1 − 1/A²)]', rx + 24, 290, { size: 21, color: '#f6f9fe' });
  D.text(c, 'A > 1 için eşdeğer kazanç azalır', rx + 24, 316, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.85) });
  // büyük grafik: step cevabı
  const g2 = chart(E, { x: 1108, y: 346, w: 412, h: 402, xMin: 0, xMax: 6, yMin: -0.1, yMax: 1.75, xTicks: 6, yTicks: 4, title: 'PID + DOYUM ±2: windup etkisi', accent: bad, padT: 72, padB: 46, padL: 52, padR: 14, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  D.text(c, '— ideal', 1130, 398, { size: 13, family: 'mono', weight: 600, color: a2 });
  D.text(c, '— windup', 1228, 398, { size: 13, family: 'mono', weight: 600, color: bad });
  D.text(c, '— anti-windup', 1340, 398, { size: 13, family: 'mono', weight: 600, color: good });
  refY(E, g2, 1.0, 'rgba(255,255,255,0.35)', '1,0', { dash: [5, 6], right: true });
  series(E, g2, SAT.lin, withAlpha(a2, 0.7), { lw: 2.4, dash: [8, 6] });
  series(E, g2, SAT.windup, bad, { lw: 3.2, glow: 4 });
  series(E, g2, SAT.aw, good, { lw: 3.4, glow: 10 });
  const tc = mod(E.clock * 0.36, 1) * 6;
  const atS = (arr) => { const i = clamp(Math.round(tc / 0.004), 0, arr.length - 1); return clamp(arr[i][1], -0.1, 1.75); };
  cursor(E, g2, tc, [{ y: atS(SAT.aw), color: good, clamp: [-0.1, 1.75] }, { y: atS(SAT.windup), color: bad, clamp: [-0.1, 1.75] }], { color: a2, label: `t=${fmt(tc, 2)} sn` });

  // ---- ALT SAĞ: ders kartı
  panel(E, 80, 180 - 0, 0.1, 0.1, { alpha: 0 });
  panel(E, rx, 0.1, 0.1, 0.1, { alpha: 0 });
  panel(E, 1108, 760 - 0.1, 0.1, 0.1, { alpha: 0 });
  // not şeridi (orta-alt)
  panel(E, 80, 760, 0.1, 0.1, { alpha: 0 });
  D.panel(c, 664, 510, 420, 238, { fill: withAlpha(warn, 0.07), stroke: withAlpha(warn, 0.28), r: 16 });
  pTitle(E, 686, 542, 'SAHADA DOYUM', warn);
  D.paragraph(c, 'Motor, vana ve itici sınırlıdır. Doyum sırasında integral birikirse (windup) sistem hedefi aştıktan sonra bile itmeye devam eder: büyük aşma ve uzun toparlanma. Çözüm: anti-windup (integrali dondur ya da geri hesapla), referans rampası ve hız sınırlayıcı.', 686, 570, 376, { size: 14.5, weight: 500, color: 'rgba(218,231,247,0.82)', lh: 1.5, maxLines: 5 });
  D.text(c, 'mavi: ideal · kırmızı: windup · yeşil: anti-windup', 686, 728, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.68)' });
}

// ---------------------------------------------------------------------------
// 2) Histerezisli röle + birinci mertebe tesis → limit çevrimi
const RELAY = (() => {
  const T = 0.6, Kp = 1.4, h = 0.35, H = 0.004, TEND = 10, DELAY = 0.5;
  // gecikmeli histerezisli röle: anahtarlama ölçülen gecikmiş çıktıya göre
  let relay = 1, x = 0.0; const buf = []; const dn = Math.round(DELAY / H);
  const ts = [], xs = [], us = [];
  // RK4 yerine küçük adım Euler yeterli (röle anahtarlamalı)
  for (let i = 0; i <= Math.round(TEND / H); i++) {
    const t = i * H;
    buf.push(x); if (buf.length > dn) buf.shift();
    const xd = buf[0];
    if (relay > 0 && xd > h) relay = -1; else if (relay < 0 && xd < -h) relay = 1;
    ts.push(t); xs.push(x); us.push(relay);
    x += ((-(x) + Kp * relay) / T) * H;
  }
  // limit çevrim: son 4 sn'den tepe ve periyot
  const tail = xs.slice(-1000);
  const peak = Math.max(...tail);
  const cross = []; for (let i = 1; i < tail.length; i++) if (tail[i - 1] < h && tail[i] >= h) cross.push(i * H);
  const period = cross.length > 1 ? cross[cross.length - 1] - cross[cross.length - 2] : 0;
  return { ts, xs, us, TEND, period, peak };
})();

function hysteresis(E) {
  head(E, 'Histerezis ve Limit Çevrimi', 'Aç-kapa denetleyici iki eşik arasında anahtarlar. Gecikme ve histerezis birleşince sistem kalıcı bir salınıma — limit çevrimine — oturur.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: röle histerezis karakteristiği
  const g = chart(E, { x: 80, y: 180, w: 520, h: 320, xMin: -1.2, xMax: 1.2, yMin: -1.5, yMax: 1.5, xTicks: 6, yTicks: 4, title: 'HİSTEREZİSLİ RÖLE — giriş e, çıkış u', xLabel: 'hata e', yLabel: 'u', padT: 46, padB: 48, padL: 56, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  // döngü: e < -h → u=+1; e > +h → u=-1
  const h = 0.35;
  series(E, g, [[-1.2, -1], [-h, -1]], a, { lw: 4, glow: 10 });
  series(E, g, [[h, -1], [1.2, -1]], a, { lw: 4, glow: 10 });
  series(E, g, [[-1.2, 1], [-h, 1]], good, { lw: 4, glow: 10 });
  series(E, g, [[h, 1], [1.2, 1]], good, { lw: 4, glow: 10 });
  D.line(c, g.mx(-h), g.my(-1), g.mx(-h), g.my(1), { color: withAlpha(warn, 0.7), lw: 2, dash: [5, 5] });
  D.line(c, g.mx(h), g.my(-1), g.mx(h), g.my(1), { color: withAlpha(warn, 0.7), lw: 2, dash: [5, 5] });
  D.text(c, '−h', g.mx(-h) - 8, g.my(0) - 10, { size: 15, family: 'mono', weight: 600, color: warn, align: 'right' });
  D.text(c, '+h', g.mx(h) + 8, g.my(0) - 10, { size: 15, family: 'mono', weight: 600, color: warn });
  D.text(c, 'u = +1 (ısıt)', g.mx(-0.55), g.my(1) - 16, { size: 14.5, family: 'mono', weight: 600, color: good, align: 'center' });
  D.text(c, 'u = −1 (kes)', g.mx(0.55), g.my(-1) + 28, { size: 14.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // canlı çalışma noktası (limit çevrimden)
  const tc = mod(E.clock * 0.5, 1) * RELAY.TEND;
  const iC = clamp(Math.round(tc / 0.004), 0, RELAY.xs.length - 1);
  D.glowDot(c, g.mx(clamp(RELAY.xs[iC], -1.2, 1.2)), g.my(RELAY.us[iC] > 0 ? 1 : -1), 8, '#fff', 18, 1);

  // ---- SOL ALT: şematik kutu
  panel(E, 80, 514, 520, 234);
  pTitle(E, 102, 546, 'HİSTEREZLİ RÖLE GERİ BESLEMESİ', a2);
  block(E, 104, 580, 130, 58, 'e = r − y', { color: a2, size: 16 });
  block(E, 268, 580, 132, 58, 'Röle ±1', { sub: 'histerezis ±h', color: warn, size: 20, subSize: 11.5 });
  block(E, 436, 580, 112, 58, 'Tesis', { sub: 'gecikmeli', color: a, size: 18, subSize: 11 });
  D.arrow(c, 236, 609, 264, 609, { color: a2, lw: 2.6, head: 10 });
  D.arrow(c, 404, 609, 432, 609, { color: a2, lw: 2.6, head: 10 });
  flow(E, [[236, 609], [264, 609]], { color: warn, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[404, 609], [432, 609]], { color: warn, count: 2, speed: 0.3, size: 5, lw: 0 });
  // çıkış + gecikmeli geri besleme
  D.line(c, 548, 609, 568, 609, { color: withAlpha(good, 0.8), lw: 2.6 });
  D.circle(c, 568, 609, 4.5, { fill: good });
  D.text(c, 'y', 556, 600, { size: 15, family: 'display', weight: 600, color: good });
  D.line(c, 568, 609, 568, 692, { color: withAlpha(a2, 0.75), lw: 2.6, dash: [7, 5] });
  D.line(c, 568, 692, 169, 692, { color: withAlpha(a2, 0.75), lw: 2.6, dash: [7, 5] });
  D.arrow(c, 169, 692, 169, 642, { color: withAlpha(a2, 0.75), lw: 2.6, head: 10, dash: [7, 5] });
  D.text(c, 'gecikme τ = 0,5 sn', 330, 682, { size: 12.5, family: 'mono', weight: 600, color: bad });
  flow(E, [[568, 609], [568, 692], [169, 692]], { color: a2, count: 4, speed: 0.26, size: 5, lw: 0 });
  D.text(c, 'gecikme + histerezis → anahtarlama salınımı sürer', 104, 730, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)' });

  // ---- SAĞ: limit çevrim grafiği
  const rx = 624, rw = 896;
  const g2 = chart(E, { x: rx, y: 180, w: rw, h: 400, xMin: 0, xMax: 10, yMin: -1.5, yMax: 1.5, xTicks: 10, yTicks: 4, title: 'LİMİT ÇEVRİMİ — çıkış y(t) ve röle durumu u(t)', xLabel: 'zaman (sn)', yLabel: 'y, u', padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  D.text(c, '— y(t) çıkışı', 1150, 209, { size: 13.5, family: 'mono', weight: 600, color: a });
  D.text(c, '— u(t) röle (×0,72)', 1272, 209, { size: 13.5, family: 'mono', weight: 600, color: good });
  refY(E, g2, 0, 'rgba(255,255,255,0.2)', null, { dash: [4, 6] });
  refY(E, g2, h, withAlpha(warn, 0.5), '+h', { dash: [5, 6], right: true });
  refY(E, g2, -h, withAlpha(warn, 0.5), '−h', { dash: [5, 6], right: true });
  series(E, g2, RELAY.ts.map((t, i) => [t, RELAY.xs[i]]), a, { lw: 3.4, glow: 10 });
  series(E, g2, RELAY.ts.map((t, i) => [t, RELAY.us[i] * 0.72]), good, { lw: 2.2, alpha: 0.75, dash: [5, 4], maxPts: 1400 });
  cursor(E, g2, tc, [{ y: clamp(RELAY.xs[iC], -1.5, 1.5), color: a }], { color: a2, label: `t=${fmt(tc, 2)} · y=${fmt(RELAY.xs[iC], 2)} · u=${RELAY.us[iC] > 0 ? '+1' : '−1'}` });

  // ---- SAĞ ALT: ölçüler + formül
  panel(E, rx, 592, 520, 156);
  pTitle(E, rx + 22, 622, 'TAHMİN — TANIMLAYICI FONKSİYON', a2);
  formula(E, 'N(A) = (4/πA)·√(1 − (h/A)²)', rx + 24, 662, { size: 21, color: '#f6f9fe' });
  formula(E, '− j · 4h / (πA²)', rx + 24, 690, { size: 19, color: warn });
  D.text(c, 'Limit çevrim: 1 + N(A)·G(jω) = 0', rx + 24, 724, { size: 16.5, family: 'mono', weight: 600, color: good });
  panel(E, rx + 540, 592, 356, 156);
  pTitle(E, rx + 562, 622, 'SİMÜLASYON (gecikme 0,5 sn)', warn);
  D.text(c, `periyot ≈ ${fmt(RELAY.period, 2)} sn`, rx + 562, 662, { size: 22, family: 'display', weight: 600, color: '#f6f9fe' });
  D.text(c, `tepe genlik ≈ ${fmt(RELAY.peak, 2)}`, rx + 562, 694, { size: 22, family: 'display', weight: 600, color: '#f6f9fe' });
  D.text(c, 'histerezis ↓ → daha hızlı, küçük salınım', rx + 562, 724, { size: 12, family: 'mono', color: 'rgba(218,231,247,0.68)' });
}

// ---------------------------------------------------------------------------
// 3) Kayan kipli kontrol: çift integratör ẍ = u, s = ẋ + λx
const SMC = (() => {
  const lam = 2.2, k = 3.2, eps = 0.06, H = 0.002, TEND = 4;
  const run = (x0) => {
    const out = rk4((t, x) => { const [x1, x2] = x; const s = x2 + lam * x1; const u = -lam * x2 - k * Math.tanh(s / eps); return [x2, u]; }, x0, 0, TEND, H, true);
    return out.map((o) => ({ t: o.t, x1: o.x[0], x2: o.x[1], s: o.x[1] + lam * o.x[0] }));
  };
  return { lam, k, eps, TEND, a: run([1.2, 0]), b: run([-0.9, 1.2]), c: run([0.3, -1.3]) };
})();

function sliding(E) {
  head(E, 'Kayan Kipli Kontrol: Sliding Mode', 'Önce hata yüzeyine ulaş (reaching), sonra yüzeyde kay (sliding). Eşleşen belirsizliğe karşı sağlam; bedeli çatırdama.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: faz portresi + kayan yüzey
  const g = chart(E, { x: 80, y: 180, w: 700, h: 480, xMin: -1.6, xMax: 1.6, yMin: -1.8, yMax: 1.8, xTicks: 8, yTicks: 6, title: 'FAZ PORTRESİ — kayan yüzey  s = ẋ + λx = 0', xLabel: 'x₁ (konum)', yLabel: 'x₂ (hız)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 0, 'rgba(255,255,255,0.2)', null, { dash: [4, 6] });
  D.line(c, g.mx(0), g.py0, g.mx(0), g.py1, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  // kayan yüzey doğrusu x2 = -λ x1
  series(E, g, [[-1.6, -SMC.lam * -1.6], [1.6, -SMC.lam * 1.6]].map(([x1, x2]) => [x1, x2]), warn, { lw: 4, glow: 12 });
  D.text(c, 's = 0 (kayan yüzey)', g.px1 - 12, g.py0 + 20, { size: 14.5, family: 'mono', weight: 600, color: warn, align: 'right' });
  const cols = [a, a2, good];
  [SMC.a, SMC.b, SMC.c].forEach((tr, i) => {
    series(E, g, tr.map((p) => [p.x1, p.x2]), cols[i], { lw: 2.8, glow: 6, maxPts: 600 });
    // hareketli nokta (başlangıçtan yüzeye, sonra orijine)
    const idx = Math.floor(mod(E.clock * 0.13 + i * 0.21, 1) * (tr.length - 1));
    D.glowDot(c, g.mx(tr[idx].x1), g.my(tr[idx].x2), 7, i === 0 ? '#fff' : cols[i], 16, 1);
    D.circle(c, g.mx(tr[0].x1), g.my(tr[0].x2), 6, { fill: cols[i], stroke: '#0a1220', lw: 1.4 });
  });
  // yüzey üzerinde akan "kayma" noktaları
  const sPos = mod(E.clock * 0.25, 1);
  const xs = lerp(0.75, 0, sPos), ys = -SMC.lam * xs;
  D.glowDot(c, g.mx(xs), g.my(ys), 8, '#fff', 18, 1);
  D.circle(c, g.mx(0), g.my(0), 7, { stroke: '#fff', lw: 2 });

  // ---- SAĞ ÜST: formüller
  const rx = 804, rw = 716;
  panel(E, rx, 180, rw, 238);
  pTitle(E, rx + 22, 212, 'KAYAN KİPLİ YASA  (çift integratör ẍ = u)', a2);
  formula(E, 's = ė + λ e = 0', rx + 24, 270, { size: 34, color: '#f6f9fe' });
  formula(E, 'u = −λ ẋ − k · sign(s)', rx + 24, 330, { size: 34, color: good });
  D.text(c, 'ulaşma koşulu: s·ṡ < 0  →  sonlu zamanda yüzeye varış', rx + 24, 376, { size: 16, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.78)' });
  D.text(c, 'yüzeyde: e(t) = e(0)·e^(−λt)  — birinci mertebe, üstel sönüm', rx + 24, 402, { size: 16, family: 'mono', weight: 600, color: warn });

  // ---- SAĞ ORTA: kontrol işareti (chattering)
  const gu = chart(E, { x: rx, y: 432, w: rw, h: 190, xMin: 0, xMax: 3, yMin: -5, yMax: 5, xTicks: 6, yTicks: 4, title: 'KONTROL İŞARETİ u(t) — sınır katmanı ile yumuşatılmış', accent: good, padT: 40, padB: 42, padL: 52, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 0) });
  refY(E, gu, 0, 'rgba(255,255,255,0.2)', null, { dash: [4, 6] });
  const N = 280; const upts = []; for (let i = 0; i <= N; i++) { const t = (i / N) * 3; const idx = clamp(Math.round(t / 0.002), 0, SMC.a.length - 1); const s = SMC.a[idx].s; upts.push([t, -SMC.lam * SMC.a[idx].x2 - SMC.k * Math.tanh(s / SMC.eps)]); }
  series(E, gu, upts, good, { lw: 2.6, glow: 6 });
  const tc = mod(E.clock * 0.36, 1) * 3;
  cursor(E, gu, tc, [{ fn: (x) => { const idx = clamp(Math.round(x / 0.002), 0, SMC.a.length - 1); return -SMC.lam * SMC.a[idx].x2 - SMC.k * Math.tanh(SMC.a[idx].s / SMC.eps); }, color: good, clamp: [-5, 5] }], { color: a2, label: `t=${fmt(tc, 2)} sn` });

  // ---- SAĞ ALT: iki yüz
  panel(E, rx, 636, rw, 112);
  pTitle(E, rx + 22, 664, 'SAĞLAMLIK vs ÇATIRDAMA', bad, { size: 14 });
  D.paragraph(c, 'Eşleşen bozucu ve parametre hatası yüzeye dik yönde bastırılır: sistem sanki hep s = 0’daymış gibi davranır. Ancak keskin sign(s), röle gecikmesiyle birlikte yüksek frekanslı çatırdama üretir; sınır katmanı, doyma veya süper-burulma bunu azaltır.', rx + 22, 688, rw - 44, { size: 13.6, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.42, maxLines: 3 });
}

// ---------------------------------------------------------------------------
function practicalTips(E) {
  head(E, 'Kaskad, Oran ve Pratik İpuçları', 'Sahada iyi kontrol çoğu zaman daha akıllı bir PID değil, daha iyi bir yapıdır: oran, seçici, kaskad ve ölü zaman telafisi.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: devreye alma kontrol listesi
  panel(E, 80, 180, 660, 568);
  pTitle(E, 102, 212, 'SAHAYA ÇIKIŞ — KONTROL LİSTESİ', a2);
  const items = [
    ['Yön ve limitleri doğrula', 'Aktüatör doğru yöne mi gidiyor? Doyum aralığı ne?'],
    ['Sensörü kalibre et, gürültüyü ölç', 'Filtre gecikmesi kontrol bandının altında kalmalı.'],
    ['Yalnız P ile başla', 'Kazancı salınım eşiğine yaklaştır, %25–30 geri çek.'],
    ['Integrali ölçülü ekle', 'Kalıcı hata için yeterli; windup korumasını aç.'],
    ['Türevi filtreli ekle', 'N ≤ 10–20, ölçülen değerden türet.'],
    ['Kaskad / oran / ileri besleme', 'Yapısal çözüm ayardan daha çok kazandırır.'],
    ['Doyum, bozucu ve geçiş senaryoları', 'Adım, yük, mod değişimi: her birini kaydet.'],
  ];
  items.forEach((it, i) => {
    const y = 252 + i * 68;
    D.circle(c, 122, y, 16, { fill: withAlpha(i < 4 ? a : good, 0.14), stroke: withAlpha(i < 4 ? a : good, 0.55), lw: 1.8 });
    D.text(c, String(i + 1), 122, y + 6, { size: 18, family: 'mono', weight: 600, color: i < 4 ? a : good, align: 'center' });
    D.text(c, it[0], 154, y, { size: 21, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, it[1], 154, y + 24, { size: 14, family: 'mono', color: 'rgba(218,231,247,0.7)', maxWidth: 560 });
    if (i < items.length - 1) D.line(c, 154, y + 40, 720, y + 40, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });

  // ---- SAĞ ÜST: oran kontrolü
  const rx = 772, rw = 748;
  panel(E, rx, 180, rw, 230);
  pTitle(E, rx + 22, 212, 'ORAN KONTROLÜ — A : B = sabit', a);
  block(E, rx + 24, 240, 116, 56, 'A debisi', { sub: 'serbest (lider)', color: a2, size: 18, subSize: 11.5 });
  block(E, rx + 166, 240, 124, 56, '× oran k', { sub: 'B/A = 0,6', color: warn, size: 19, subSize: 11.5 });
  sumNode(E, rx + 334, 268, 16, { signs: [[-0.7, 0, '+'], [0, 0.75, '−']] });
  block(E, rx + 370, 240, 108, 56, 'B PI', { sub: 'köle döngü', color: good, size: 19, subSize: 11 });
  block(E, rx + 504, 240, 136, 56, 'B debisi', { sub: 'köle: hedef', color: good, size: 18, subSize: 11.5 });
  D.arrow(c, rx + 140, 268, rx + 164, 268, { color: a2, lw: 2.4, head: 10 });
  D.arrow(c, rx + 290, 268, rx + 316, 268, { color: warn, lw: 2.4, head: 10 });
  D.arrow(c, rx + 350, 268, rx + 368, 268, { color: good, lw: 2.4, head: 10 });
  D.arrow(c, rx + 478, 268, rx + 502, 268, { color: good, lw: 2.4, head: 10 });
  D.arrow(c, rx + 640, 268, rx + 664, 268, { color: good, lw: 2.6, head: 11 });
  D.text(c, 'B', rx + 672, 275, { size: 18, family: 'display', weight: 600, color: good });
  // B geri beslemesi → toplam (alttan −)
  D.circle(c, rx + 656, 268, 4.5, { fill: good });
  D.line(c, rx + 656, 268, rx + 656, 324, { color: withAlpha(good, 0.75), lw: 2.4 });
  D.line(c, rx + 656, 324, rx + 334, 324, { color: withAlpha(good, 0.75), lw: 2.4 });
  D.arrow(c, rx + 334, 324, rx + 334, 286, { color: withAlpha(good, 0.75), lw: 2.4, head: 10 });
  D.text(c, 'B ölçümü geri beslenir', rx + 24, 350, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.74)' });
  D.text(c, 'Kullanım: karıştırma, yakma (hava/yakıt), dozajlama', rx + 24, 374, { size: 14.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.88) });
  flow(E, [[rx + 140, 268], [rx + 164, 268]], { color: a2, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[rx + 290, 268], [rx + 316, 268]], { color: warn, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[rx + 350, 268], [rx + 368, 268]], { color: good, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[rx + 478, 268], [rx + 502, 268]], { color: good, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[rx + 640, 268], [rx + 664, 268]], { color: good, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[rx + 656, 268], [rx + 656, 324], [rx + 334, 324], [rx + 334, 286]], { color: good, count: 4, speed: 0.26, size: 5, lw: 0 });

  // ---- SAĞ ORTA: seçici / override kontrol
  panel(E, rx, 426, rw, 190);
  pTitle(E, rx + 22, 458, 'SEÇİCİ (OVERRIDE) KONTROL — güvenlik önce', warn);
  block(E, rx + 24, 486, 150, 54, 'Basınç PI', { color: a2, size: 18 });
  block(E, rx + 24, 550, 150, 54, 'Seviye PI', { color: a, size: 18 });
  block(E, rx + 258, 512, 128, 60, 'min/max', { sub: 'seçici', color: warn, size: 20, subSize: 11.5 });
  block(E, rx + 470, 512, 130, 60, 'Vana', { color: good, size: 20 });
  D.arrow(c, rx + 178, 513, rx + 254, 536, { color: a2, lw: 2.4, head: 10, curve: 0.1 });
  D.arrow(c, rx + 178, 577, rx + 254, 552, { color: a, lw: 2.4, head: 10, curve: -0.1 });
  D.arrow(c, rx + 390, 542, rx + 466, 542, { color: warn, lw: 2.6, head: 11 });
  flow(E, [[rx + 390, 542], [rx + 466, 542]], { color: warn, count: 3, speed: 0.3, size: 5, lw: 0 });
  D.text(c, 'Normalde seviye döngüsü sürer; basınç sınırı aşılınca seçici vanayı devralır.', rx + 24, 628, { size: 0.1, color: 'transparent' });

  // ---- SAĞ ALT: ölü zaman + pratik notlar
  panel(E, rx, 630, rw, 118);
  pTitle(E, rx + 22, 660, 'ÖLÜ ZAMAN & DİĞER İPUÇLARI', bad);
  D.paragraph(c, 'Ölü zaman L faz marjını ωgc·L kadar eritir: Smith kestiricisi ölü zamanı döngü dışına taşır. Vana sürtünmesi (stiction) salınım üretir; kaskad ve titreşim (dither) çözer. Her zaman manuel bypass, limit ve alarm bırakın.', rx + 22, 684, rw - 44, { size: 14, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.46, maxLines: 3 });
}

export function renderCh11(E) {
  if (E.sc === 0) saturation(E);
  else if (E.sc === 1) hysteresis(E);
  else if (E.sc === 2) sliding(E);
  else practicalTips(E);
}
