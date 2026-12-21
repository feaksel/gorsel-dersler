// Bölüm 04 — Kök Yer Eğrisi (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, head, locusBranches, rootLocusAt, polyRoots, tfStep } = K;

// Önceden hesaplanan örnek sistemler
const P2 = { num: [1], den: [1, 2, 0], branches: null, kMax: 12 };        // 1/(s(s+2))
P2.branches = locusBranches(P2.num, P2.den, 12, 90);
const P3 = { num: [1], den: [1, 6, 8, 0], branches: null, kMax: 80 };     // 1/(s(s+2)(s+4))
P3.branches = locusBranches(P3.num, P3.den, 80, 140);
// PD: sıfır z=-3 → num s+3; D=s(s+2)(s+4)=s³+6s²+8s
const P3D = { num: [1, 3], den: [1, 6, 8, 0], branches: null, kMax: 80 };
P3D.branches = locusBranches(P3D.num, P3D.den, 80, 140);

function drawBranches(E, sp, branches, opts = {}) {
  const c = E.ctx;
  const cols = [E.accent2, E.accent, '#6ee7a8', '#ffb86b', '#93c5fd', '#f472b6'];
  c.save(); c.beginPath(); c.rect(sp.px0, sp.py0, sp.px1 - sp.px0, sp.py1 - sp.py0); c.clip();
  ctxBranches(c, sp, branches, cols, opts);
  c.restore();
}
function ctxBranches(c, sp, branches, cols, opts = {}) {
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  branches.forEach((br, b) => {
    // kararlı / kararsız parçaları ayrı çiz
    const col = cols[b % cols.length];
    for (let i = 1; i < br.length; i++) {
      const unstable = (br[i][0] + br[i - 1][0]) / 2 > 0;
      c.beginPath(); c.moveTo(sp.mx(br[i - 1][0]), sp.my(br[i - 1][1])); c.lineTo(sp.mx(br[i][0]), sp.my(br[i][1]));
      c.strokeStyle = unstable && opts.splitUnstable !== false ? withAlpha('#ff7a8a', 0.9) : withAlpha(col, opts.alpha ?? 0.8);
      c.lineWidth = unstable ? 3.4 : 3;
      if (opts.glow && !unstable) { c.shadowColor = col; c.shadowBlur = opts.glow; } else c.shadowBlur = 0;
      c.stroke();
    }
  });
  c.restore();
}
function glowAlong(E, sp, branches, speed = 0.1) {
  const c = E.ctx;
  branches.forEach((br, b) => {
    const u = mod(E.clock * speed + b * 0.23, 1);
    const i = Math.min(br.length - 1, Math.floor(u * (br.length - 1)));
    const p = br[i];
    const X = sp.mx(p[0]), Y = sp.my(p[1]);
    if (X < sp.px0 || X > sp.px1 || Y < sp.py0 || Y > sp.py1) return;
    D.glowDot(c, X, Y, 5, '#ffffff', 12, 0.55 * Math.min(1, u * 8, (1 - u) * 8));
  });
}

// ---------------------------------------------------------------------------
function birth(E) {
  head(E, 'Kök Yer Eğrisinin Doğuşu', '1 + K·G(s)H(s) = 0. K sıfırdan sonsuza giderken kapalı çevrim kutupları açık çevrim kutuplarından yola çıkar.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: s-düzlemi
  const sp = K.complexPlane(E, { x: 80, y: 180, w: 760, h: 568, reMin: -5, reMax: 2.5, imMin: -4, imMax: 4, title: 's-DÜZLEMİ  ·  G(s) = 1 / [s(s+2)]', reTicks: [-4, -3, -2, -1, 1, 2], imTicks: [-3, -2, -1, 1, 2, 3] });
  const kAnim = 0.35 + 0.34 * Math.sin(E.clock * 0.42 - 0.6); // 0.01..0.69
  const Kc = Math.pow(clamp(kAnim, 0.02, 0.72), 2) * 12;
  drawBranches(E, sp, P2.branches, { glow: 8 });
  glowAlong(E, sp, P2.branches, 0.13);
  D.text(c, 'K → 0', sp.mx(0) - 4, sp.my(0) + 40, { size: 15, family: 'mono', weight: 600, color: withAlpha(a2, 0.85), align: 'center' });
  D.text(c, 'K → ∞ (aynı hızla ayrılır)', sp.mx(-1), sp.py1 - 16, { size: 14.5, family: 'mono', weight: 600, color: withAlpha(a, 0.85), align: 'center' });
  // açık çevrim kutupları
  K.pole(E, sp.mx(0), sp.my(0), { color: '#f6f9ff', size: 11, label: 'p₁ = 0', labelDy: -20 });
  K.pole(E, sp.mx(-2), sp.my(0), { color: '#f6f9ff', size: 11, label: 'p₂ = −2', labelDy: -20 });
  // ayrılma noktası (K=1 → s=-1)
  D.polygon(c, [[sp.mx(-1), sp.my(0) - 9], [sp.mx(-1) + 9, sp.my(0)], [sp.mx(-1), sp.my(0) + 9], [sp.mx(-1) - 9, sp.my(0)]], { fill: warn, stroke: '#fff', lw: 1.4 });
  D.text(c, 'ayrılma: s = −1 (K = 1)', sp.mx(-1), sp.my(0) + 36, { size: 15, family: 'mono', weight: 600, color: warn, align: 'center' });
  // anlık kapalı çevrim kutupları
  const cl = rootLocusAt(P2.num, P2.den, Kc);
  cl.forEach((rt) => {
    if (rt.im < -1e-6) return;
    D.circle(c, sp.mx(rt.re), sp.my(rt.im), 15 + 3 * Math.sin(E.clock * 3), { fill: withAlpha(good, 0.16), stroke: withAlpha(good, 0.7), lw: 2 });
    D.glowDot(c, sp.mx(rt.re), sp.my(rt.im), 7, good, 20, 1);
  });
  D.text(c, '○ anlık kapalı çevrim kutupları', sp.px0 + 18, sp.py0 + 26, { size: 14.5, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ÜST: denklem + canlı K
  const rx = 868, rw = 652;
  panel(E, rx, 180, rw, 250);
  pTitle(E, rx + 22, 212, 'KARAKTERİSTİK DENKLEM', a);
  formula(E, '1 + K · G(s)H(s) = 0', rx + 24, 274, { size: 36, color: '#f6f9fe' });
  formula(E, 's² + 2s + K = 0   →   s = −1 ± √(1 − K)', rx + 24, 326, { size: 27, color: withAlpha(a2, 0.92) });
  // K göstergesi
  D.text(c, `K = ${fmt(Kc, 2)}`, rx + 24, 392, { size: 34, family: 'display', weight: 600, color: good });
  D.roundRect(c, rx + 236, 376, 370, 12, 6); c.fillStyle = 'rgba(255,255,255,0.09)'; c.fill();
  D.roundRect(c, rx + 236, 376, 370 * clamp(Kc / 12, 0, 1), 12, 6); c.fillStyle = good; c.fill();
  D.circle(c, rx + 236 + 370 * clamp(Kc / 12, 0, 1), 382, 9, { fill: '#fff', stroke: good, lw: 3 });
  D.text(c, 'K = 1: ayrılma', rx + 236 + 370 * (1 / 12), 414, { size: 13, family: 'mono', weight: 600, color: warn, align: 'center' });
  D.text(c, '0 < K < 1: iki gerçek kutup  ·  K > 1: karmaşık eşlenik çift (sönümlü)', rx + 24, 412, { size: 0.1, color: 'transparent' });

  // ---- SAĞ ORTA: iki kural kartı
  panel(E, rx, 444, rw, 164);
  pTitle(E, rx + 22, 476, 'İKİ UÇ NOKTA', a2);
  const cols = [
    ['K = 0', 'Kapalı çevrim kutupları = açık çevrim kutupları: s = 0 ve s = −2.', a2],
    ['K → ∞', 'Sonlu sıfır yok → iki dal sonsuza gider; asimptotlar ±90° doğrultusunda.', warn],
  ];
  cols.forEach((r, i) => {
    const x = rx + 22 + i * 312;
    D.panel(c, x, 496, 294, 92, { fill: withAlpha(r[2], 0.07), stroke: withAlpha(r[2], 0.28), r: 12 });
    D.text(c, r[0], x + 14, 524, { size: 21, family: 'display', weight: 600, color: r[2] });
    D.paragraph(c, r[1], x + 14, 546, 266, { size: 13, weight: 500, color: 'rgba(214,228,246,0.76)', lh: 1.4, maxLines: 3 });
  });

  // ---- SAĞ ALT: sönüm oranı / basamak cevabı
  panel(E, rx, 622, rw, 126);
  pTitle(E, rx + 22, 652, 'KAZANÇ NELERİ DEĞİŞTİRİR?', good);
  D.paragraph(c, 'K arttıkça kutuplar sanal eksene yaklaşır: sistem hızlanır ama sönüm oranı ζ = 1/√K düşer, aşma büyür. Kök yer eğrisi bu ödünleşimi tek bakışta gösterir.', rx + 22, 678, rw - 44, { size: 15.5, weight: 500, color: 'rgba(220,232,248,0.8)', lh: 1.5, maxLines: 3 });
}

// ---------------------------------------------------------------------------
function rules(E) {
  head(E, 'Dallar, Asimptotlar, Ayrılma', 'Dallar kutuplardan doğar, sonlu sıfırlarda biter; artan dallar asimptotlarla sonsuza gider. Ayrılma noktası kazancın tepe yaptığı yerdir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  const sp = K.complexPlane(E, { x: 80, y: 180, w: 800, h: 568, reMin: -6, reMax: 2.6, imMin: -4.6, imMax: 4.6, title: 's-DÜZLEMİ  ·  1 / [s(s+2)(s+4)]', reTicks: [-6, -5, -4, -3, -2, -1, 1, 2], imTicks: [-4, -3, -2, -1, 1, 2, 3, 4] });
  // asimptotlar: merkez (-2,0), açılar 60°, 180°, 300°
  const cxA = sp.mx(-2), cyA = sp.my(0);
  const clipRay = (x0, y0, dx, dy) => {
    let t = Infinity;
    if (dx > 1e-9) t = Math.min(t, (sp.px1 - x0) / dx); else if (dx < -1e-9) t = Math.min(t, (sp.px0 - x0) / dx);
    if (dy > 1e-9) t = Math.min(t, (sp.py1 - y0) / dy); else if (dy < -1e-9) t = Math.min(t, (sp.py0 - y0) / dy);
    const tt = Math.max(0, t);
    return [x0 + dx * tt, y0 + dy * tt];
  };
  [Math.PI / 3, Math.PI, -Math.PI / 3].forEach((ang) => {
    const dx = Math.cos(ang) * 900, dy = -Math.sin(ang) * 900;
    const [ex, ey] = clipRay(cxA, cyA, dx, dy);
    D.line(c, cxA, cyA, ex, ey, { color: withAlpha(warn, 0.42), lw: 2.4, dash: [10, 8] });
  });
  D.text(c, '±60°', sp.mx(0.6), sp.my(3.7), { size: 16, family: 'mono', weight: 600, color: withAlpha(warn, 0.9), align: 'center' });
  D.text(c, '180°', sp.mx(-5.6), sp.my(0.35), { size: 16, family: 'mono', weight: 600, color: withAlpha(warn, 0.9), align: 'center' });
  D.text(c, '−60°', sp.mx(0.6), sp.my(-3.7), { size: 16, family: 'mono', weight: 600, color: withAlpha(warn, 0.9), align: 'center' });
  // ağırlık merkezi (centroid)
  D.circle(c, cxA, cyA, 10, { fill: withAlpha(warn, 0.3), stroke: warn, lw: 2.4 });
  D.text(c, 'merkez σa = −2', cxA, cyA - 54, { size: 15.5, family: 'mono', weight: 600, color: warn, align: 'center' });
  // dallar
  drawBranches(E, sp, P3.branches, { glow: 8 });
  glowAlong(E, sp, P3.branches, 0.085);
  // kutuplar
  [0, -2, -4].forEach((re, i) => K.pole(E, sp.mx(re), sp.my(0), { color: '#f6f9ff', size: 11, label: `p${i + 1} = ${re === 0 ? '0' : '−' + Math.abs(re)}`, labelDy: -20 }));
  // ayrılma noktası
  const ab = -0.8453, kAb = 3.079;
  D.polygon(c, [[sp.mx(ab), sp.my(0) - 11], [sp.mx(ab) + 11, sp.my(0)], [sp.mx(ab), sp.my(0) + 11], [sp.mx(ab) - 11, sp.my(0)]], { fill: good, stroke: '#fff', lw: 1.4 });
  const ringR = 20 + 6 * Math.sin(E.clock * 2.4);
  D.circle(c, sp.mx(ab), sp.my(0), ringR, { stroke: withAlpha(good, 0.6), lw: 2.4 });
  D.text(c, `ayrılma s = −0,845 (K = 3,08)`, sp.mx(ab) + 18, sp.my(0) + 44, { size: 15.5, family: 'mono', weight: 600, color: good });
  D.text(c, 'D′(s) = 0  →  3s² + 12s + 8 = 0', sp.px0 + 18, sp.py1 - 18, { size: 15, family: 'mono', weight: 600, color: 'rgba(220,232,248,0.75)' });

  // ---- SAĞ: kurallar
  const rx = 908, rw = 612;
  const cards = [
    ['DALLAR', 'n kutuptan doğar (n = 3). m sonlu sıfıra ya da ∞’a gider.', a2],
    ['ASİMPTOTLAR', 'σa = (Σp − Σz)/(n − m) = (0−2−4)/3 = −2', warn],
    ['AÇILAR', '(2k+1)·180°/(n−m) → 60°, 180°, 300°  (n−m = 3)', warn],
    ['AYRILMA', 'K(s) = −D(s)/N(s); dK/ds = 0 → 3s²+12s+8 = 0 → s = −0,845', good],
  ];
  cards.forEach((cd, i) => {
    const y = 180 + i * 106;
    panel(E, rx, y, rw, 94);
    D.text(c, cd[0], rx + 22, y + 28, { size: 14.5, family: 'mono', weight: 600, color: cd[2], ls: 1.3 });
    D.text(c, cd[1], rx + 22, y + 64, { size: i === 1 || i === 2 ? 22 : 19, family: 'display', weight: 500, color: '#f2f7fe' });
  });
  // alt not
  panel(E, rx, 608, rw, 140);
  pTitle(E, rx + 22, 638, 'KURAL: GERÇEK EKSENDEKİ DALLAR', a);
  D.paragraph(c, 'Gerçek eksen üzerinde bir noktanın sağında kalan açık çevrim kutup ve sıfırlarının toplamı tek sayıysa o nokta kök yer eğrisine aittir. Bu kural, kutuplar arasındaki hangi aralıkların “dal” olduğunu anında söyler.', rx + 22, 664, rw - 44, { size: 14.5, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.5, maxLines: 3 });
}

// ---------------------------------------------------------------------------
function crossover(E) {
  head(E, 'Sanal Ekseni Aşmak: K_kritik', 'Kök yer eğrisi sanal ekseni kestiği an kararlılık biter. Routh ya da s = jω ile kritik kazanç ve salınım frekansı bulunur.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // K canlı: 20..72 arasında gidip gelir
  const Kc = 36 + 30 * Math.sin(E.clock * 0.36); // 6..66, çoğunlukla 20-66
  const stable = Kc < 48;
  const cl = rootLocusAt(P3.num, P3.den, Math.max(0.5, Kc));
  // ---- SOL: s-düzlemi
  const sp = K.complexPlane(E, { x: 80, y: 180, w: 760, h: 568, reMin: -6, reMax: 3, imMin: -5, imMax: 5, title: 'KÖK YER EĞRİSİ — K CANLI DEĞİŞİYOR', reTicks: [-6, -4, -2, 2], imTicks: [-4, -2, 2, 4] });
  drawBranches(E, sp, P3.branches, { glow: 6, alpha: 0.7, splitUnstable: true });
  glowAlong(E, sp, P3.branches, 0.09);
  [0, -2, -4].forEach((re) => K.pole(E, sp.mx(re), sp.my(0), { color: '#f6f9ff', size: 10 }));
  // kritik noktalar ±j2.83
  const wc = Math.sqrt(8);
  [wc, -wc].forEach((im) => {
    const X = sp.mx(0), Y = sp.my(im);
    D.circle(c, X, Y, 16 + 3 * Math.sin(E.clock * 3), { stroke: withAlpha(warn, 0.8), lw: 2.6 });
    D.glowDot(c, X, Y, 5.5, warn, 18, 1);
  });
  D.text(c, 'K = 48: s = ±j2,83', sp.mx(0) + 24, sp.my(wc) - 22, { size: 16, family: 'mono', weight: 600, color: warn });
  D.text(c, 'kararlı', sp.mx(-4.4), sp.my(0) - 16, { size: 15, family: 'mono', weight: 600, color: withAlpha(good, 0.8) });
  D.text(c, 'kararsız', sp.mx(1.6), sp.my(0) - 16, { size: 15, family: 'mono', weight: 600, color: withAlpha(bad, 0.85) });
  // anlık kutuplar
  cl.forEach((rt) => {
    if (rt.im < -1e-6) return;
    const X = sp.mx(rt.re), Y = sp.my(rt.im);
    const col = rt.re > 1e-6 ? bad : good;
    D.circle(c, X, Y, 16, { fill: withAlpha(col, 0.16), stroke: withAlpha(col, 0.85), lw: 2.2 });
    D.glowDot(c, X, Y, 7.5, col, 20, 1);
  });
  // K göstergesi (sol üst)
  D.panel(c, 104, 242, 250, 74, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(stable ? good : bad, 0.45), r: 14 });
  D.text(c, 'K', 122, 274, { size: 15, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
  D.text(c, fmt(Kc, 2), 122, 300, { size: 32, family: 'display', weight: 600, color: stable ? good : bad });
  D.text(c, stable ? 'KARARLI' : 'KARARSIZ', 342, 286, { size: 19, family: 'display', weight: 600, color: stable ? good : bad, align: 'right' });

  // ---- SAĞ ÜST: Routh özeti
  const rx = 868, rw = 652;
  panel(E, rx, 180, rw, 250);
  pTitle(E, rx + 22, 212, 'ROUTH TABLOSU İLE SINIR', a2);
  formula(E, 's³ + 6s² + 8s + K = 0', rx + 22, 268, { size: 30, color: '#f6f9fe' });
  // satırlar
  const rRows = [['s³', '1', '8'], ['s²', '6', 'K'], ['s¹', '(48 − K)/6', '0'], ['s⁰', 'K', '0']];
  rRows.forEach((r, i) => {
    const y = 306 + i * 30;
    const hot = i === 2;
    D.text(c, r[0], rx + 28, y, { size: 19, family: 'display', weight: 600, color: hot ? warn : 'rgba(230,240,252,0.8)' });
    D.text(c, r[1], rx + 150, y, { size: 20, family: 'display', weight: hot ? 600 : 500, color: hot ? (Kc < 48 ? good : bad) : '#eef4fc', align: 'center' });
    D.text(c, r[2], rx + 290, y, { size: 20, family: 'display', weight: 500, color: '#eef4fc', align: 'center' });
  });
  D.panel(c, rx + 370, 302, 258, 112, { fill: withAlpha(Kc < 48 ? good : bad, 0.09), stroke: withAlpha(Kc < 48 ? good : bad, 0.35), r: 12 });
  D.text(c, 'K < 48 → sütun (+,+,+,+)', rx + 384, 334, { size: 13.5, family: 'mono', weight: 600, color: good });
  D.text(c, 'K > 48 → s¹ negatif, 2 değişim', rx + 384, 360, { size: 13.5, family: 'mono', weight: 600, color: bad });
  D.text(c, '→ 2 kutup sağ yarı düzlemde', rx + 384, 388, { size: 14, family: 'mono', weight: 600, color: '#f2f7fe' });

  // ---- SAĞ ORTA: basamak cevapları
  const gy = 444, gh = 176;
  const g = chart(E, { x: rx, y: gy, w: 410, h: gh, xMin: 0, xMax: 8, yMin: -0.4, yMax: 1.8, xTicks: 4, yTicks: 4, title: 'BASAMAK CEVABI  K=30 vs K=58', accent: a, padT: 38, padB: 36, padL: 50, padR: 14, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const s30 = tfStep([30], [1, 6, 8, 30], 8, 0.006);
  const s58 = tfStep([58], [1, 6, 8, 58], 8, 0.006);
  series(E, g, s30.ts.map((t, i) => [t, s30.ys[i]]), good, { lw: 3, glow: 8 });
  series(E, g, s58.ts.map((t, i) => [t, s58.ys[i]]), bad, { lw: 3, glow: 8 });
  refY(E, g, 1.0, 'rgba(255,255,255,0.3)', null, { dash: [4, 6] });
  const tc = mod(E.clock * 0.4, 1) * 8;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 8 * s30.ys.length), 0, s30.ys.length - 1); return s30.ys[i]; }, color: good, clamp: [-0.4, 1.8] }], { color: a2 });
  D.line(c, rx + 18, gy + gh + 26, rx + 44, gy + gh + 26, { color: good, lw: 3.5 });
  D.text(c, 'K=30: sönümlü kararlı', rx + 52, gy + gh + 31, { size: 13, family: 'mono', weight: 600, color: good });
  D.line(c, rx + 222, gy + gh + 26, rx + 248, gy + gh + 26, { color: bad, lw: 3.5 });
  D.text(c, 'K=58: salınarak büyür', rx + 256, gy + gh + 31, { size: 13, family: 'mono', weight: 600, color: bad });

  // ---- SAĞ ORTA 2: jω çözümü
  panel(E, rx + 426, gy, 226, gh);
  pTitle(E, rx + 444, gy + 28, 's = jω İLE', a2, { size: 13.5 });
  formula(E, '(jω)³ + 6(jω)²', rx + 442, gy + 62, { size: 17, color: '#eef4fc' });
  formula(E, '+ 8jω + K = 0', rx + 442, gy + 86, { size: 17, color: '#eef4fc' });
  D.text(c, 'Gerçek: K = 6ω² = 48', rx + 444, gy + 114, { size: 12.5, family: 'mono', weight: 600, color: a, maxWidth: 190 });
  D.text(c, 'Sanal: −ω³ + 8ω = 0 → ω²=8', rx + 444, gy + 136, { size: 12.5, family: 'mono', weight: 600, color: warn, maxWidth: 190 });
  D.text(c, 'ω = 2,83 rad/s → K = 48', rx + 444, gy + 158, { size: 13, family: 'mono', weight: 600, color: '#f6f9fe', maxWidth: 190 });

  // ---- SAĞ ALT: yorum
  panel(E, rx, 660, rw, 88);
  D.paragraph(c, 'Kritik kazancın ötesinde iki kutup sağ yarı düzleme geçer ve salınım üstel olarak büyür. Kazanç marjı, K_kritik’ın çalışma kazancına oranıdır: 48 / K.', rx + 22, 692, rw - 44, { size: 15.5, weight: 500, color: 'rgba(220,232,248,0.8)', lh: 1.5, maxLines: 2 });
}

// ---------------------------------------------------------------------------
function pidTrace(E) {
  head(E, 'PID’in İzi: Kutup Ekleme', 'Kök yer eğrisi tasarımın görsel dilidir: PD bir sıfır ekleyip dalları sola çeker; PI kutup ekleyip sıfırla dengeler.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // iki s-düzlemi: P (sol) ve PD (sağ)
  const spL = K.complexPlane(E, { x: 80, y: 180, w: 704, h: 344, reMin: -6, reMax: 3, imMin: -4.2, imMax: 4.2, title: 'YALNIZ KAZANÇ: 1/[s(s+2)(s+4)]', accent: a2, accent2: a2, reTicks: [-6, -4, -2, 2], imTicks: [-4, -2, 2, 4], padT: 42, padB: 36, regionLabel: false });
  const spR = K.complexPlane(E, { x: 816, y: 180, w: 704, h: 344, reMin: -6, reMax: 3, imMin: -4.2, imMax: 4.2, title: 'PD EKLENDİ: (s+3)/[s(s+2)(s+4)] — sıfır z = −3', accent: good, accent2: a2, reTicks: [-6, -4, -2, 2], imTicks: [-4, -2, 2, 4], padT: 42, padB: 36, regionLabel: false });
  const Kc = 14 + 12 * Math.sin(E.clock * 0.4 - 0.4); // 2..26
  // sol: P
  drawBranches(E, spL, P3.branches, { glow: 6, alpha: 0.8 });
  [0, -2, -4].forEach((re) => K.pole(E, spL.mx(re), spL.my(0), { color: '#f6f9ff', size: 10 }));
  const clP = rootLocusAt(P3.num, P3.den, Kc);
  const domP = clP.find((z) => z.im > 1e-6);
  const zetaP = domP ? clamp(-domP.re / Math.hypot(domP.re, domP.im), 0, 1) : 1;
  clP.forEach((rt) => { if (rt.im < -1e-6) return; const col = rt.re > 1e-6 ? bad : a2; D.circle(c, spL.mx(rt.re), spL.my(rt.im), 12, { fill: withAlpha(col, 0.18), stroke: col, lw: 2 }); D.glowDot(c, spL.mx(rt.re), spL.my(rt.im), 6, col, 16, 1); });
  D.text(c, `K = ${fmt(Kc, 1)} → ζ = ${fmt(zetaP, 2)}`, spL.x + 20, spL.y + spL.h - 14, { size: 14.5, family: 'mono', weight: 600, color: a2 });
  // sağ: PD
  drawBranches(E, spR, P3D.branches, { glow: 6, alpha: 0.85 });
  glowAlong(E, spR, P3D.branches, 0.08);
  [0, -2, -4].forEach((re) => K.pole(E, spR.mx(re), spR.my(0), { color: '#f6f9ff', size: 10 }));
  K.zero(E, spR.mx(-3), spR.my(0), { color: good, size: 10, label: 'z = −3', labelDy: -18 });
  D.circle(c, spR.mx(-3), spR.my(0), 18 + 4 * Math.sin(E.clock * 2.6), { stroke: withAlpha(good, 0.5), lw: 2 });
  rootLocusAt(P3D.num, P3D.den, Kc).forEach((rt) => {
    if (Math.abs(rt.im) < 1e-6) { D.circle(c, spR.mx(rt.re), spR.my(0), 11, { fill: withAlpha(good, 0.25), stroke: good, lw: 2 }); return; }
    if (rt.im < 0) return;
    D.circle(c, spR.mx(rt.re), spR.my(rt.im), 12, { fill: withAlpha(good, 0.2), stroke: good, lw: 2.2 }); D.glowDot(c, spR.mx(rt.re), spR.my(rt.im), 6, good, 16, 1);
  });
  D.text(c, 'sıfırın pozitif fazı dalları sola çeker', spR.x + 20, spR.y + spR.h - 14, { size: 14.5, family: 'mono', weight: 600, color: good });

  // ---- ALT SOL: formül kartları
  panel(E, 80, 540, 704, 208);
  pTitle(E, 102, 572, 'KUTUP / SIFIR EKLEMENİN ETKİLERİ', a);
  const cards = [
    ['PD · sıfır', 'Sönüm ↑, faz marjı ↑, hızlanma; gürültü duyarlılığı', good],
    ['PI · kutup + sıfır', 'Kalıcı hata → 0; yavaşlar, faz gecikmesi ekler', a2],
    ['PID · kutup + 2 sıfır', 'Hız + doğruluk + sönüm dengesi; ayar hassastır', warn],
  ];
  cards.forEach((cd, i) => {
    const x = 102 + i * 228;
    D.panel(c, x, 592, 214, 134, { fill: withAlpha(cd[2], 0.07), stroke: withAlpha(cd[2], 0.28), r: 12 });
    D.text(c, cd[0], x + 14, 622, { size: 20, family: 'display', weight: 600, color: cd[2] });
    D.paragraph(c, cd[1], x + 14, 646, 186, { size: 13, weight: 500, color: 'rgba(214,228,246,0.76)', lh: 1.42, maxLines: 4 });
  });

  // ---- ALT SAĞ: basamak cevabı karşılaştırması
  const g = chart(E, { x: 816, y: 540, w: 704, h: 208, xMin: 0, xMax: 8, yMin: 0, yMax: 1.7, xTicks: 8, yTicks: 3, title: 'AYNI KAZANÇLA BASAMAK CEVABI: P (mavi) vs PD (yeşil)', accent: good, padT: 40, padB: 46, padL: 58, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const sP = tfStep([P3.num[0] * Kc], [1, 6, 8, Kc], 8, 0.006);
  const sD = tfStep([Kc, 3 * Kc], [1, 6, 8 + Kc, 3 * Kc], 8, 0.006);
  series(E, g, sP.ts.map((t, i) => [t, Math.min(1.7, sP.ys[i])]), a2, { lw: 3, glow: 6 });
  series(E, g, sD.ts.map((t, i) => [t, Math.min(1.7, sD.ys[i])]), good, { lw: 3.4, glow: 10 });
  refY(E, g, 1.0, 'rgba(255,255,255,0.32)', '1,0', { dash: [4, 6], right: true });
  const tc = mod(E.clock * 0.4, 1) * 8;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 8 * sD.ys.length), 0, sD.ys.length - 1); return Math.min(1.7, sD.ys[i]); }, color: good }], { color: a, label: `K=${fmt(Kc, 1)}` });
}

export function renderCh04(E) {
  if (E.sc === 0) birth(E);
  else if (E.sc === 1) rules(E);
  else if (E.sc === 2) crossover(E);
  else pidTrace(E);
}
