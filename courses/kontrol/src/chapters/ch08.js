// Bölüm 08 — Durum Uzayı ve Geri Besleme (5 sahne)
import * as K from './kit.js';
import { ackermann3, matVec, matSub, polyFromRoots } from '../labs/calc.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, photo, head, rk4 } = K;

const PLANT3 = { A: [[0, 1, 0], [0, 0, 1], [-6, -11, -6]], B: [0, 0, 1] };
const A2 = [[0, 1], [0, 0]], B2 = [0, 1];

// Çift integratör için LQR kapalı form: Q=diag(q1,q2), R=r
function lqrDouble(q1, q2, r) {
  const p12 = Math.sqrt(q1 * r);
  const p11 = p12 * Math.sqrt((r * (2 * p12 + q2))) / r;
  const p22 = Math.sqrt(r * (2 * p12 + q2));
  // yukarıdaki p11 = p12*p22/r olmalı
  const P11 = (p12 * p22) / r;
  return { K: [p12 / r, p22 / r], P: [[P11, p12], [p12, p22]], p12, p22 };
}
const SIM_LQR_TS = (() => { const out = []; for (let t = 0; t <= 8; t += 0.02) out.push(t); return out; })();

// ---------------------------------------------------------------------------
function stateSpace(E) {
  head(E, 'Durum Uzayı: Sistemin İçini Görmek', 'ẋ = A x + B u, y = C x + D u. Durum vektörü sistemin hafızasıdır; faz portresi bu hafızayı iki boyutlu düzlemde gösterir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b';
  // ---- SOL: gerçek fotoğraf AGC + kart
  photo(E, 'img/history/agc.webp', 80, 180, 460, 248, { badge: 'APOLLO GUIDANCE COMPUTER', caption: 'Apollo Guidance Computer (AGC) · Wikimedia Commons', alignY: 0.45 });
  D.text(c, 'Foto: Steve Jurvetson · CC BY 2.0', 80, 446, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  panel(E, 80, 470, 460, 278);
  pTitle(E, 102, 502, 'DURUM NEDİR?', a2);
  const rows = [['Kütle-yay-damper', 'x = [konum, hız]ᵀ'], ['DC motor', 'x = [akım, açısal hız]ᵀ'], ['Ters sarkaç', 'x = [açı, açısal hız, konum, hız]ᵀ'], ['Uçak', 'x = [açı, hız, irtifa, …]ᵀ']];
  rows.forEach((r, i) => {
    const y = 540 + i * 44;
    D.text(c, r[0], 104, y, { size: 16.5, family: 'display', weight: 600, color: i === 3 ? withAlpha(a2, 0.7) : '#f2f7fe' });
    D.text(c, r[1], 104, y + 21, { size: 14.5, family: 'mono', weight: 600, color: i === 0 ? good : i === 1 ? warn : a2 });
  });
  D.text(c, 'Durum boyutu = sistemin bağımsız enerji depoları sayısı', 102, 730, { size: 13, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });

  // ---- SAĞ ÜST: denklemler
  const rx = 564, rw = 956;
  panel(E, rx, 180, rw, 178);
  pTitle(E, rx + 22, 212, 'DURUM DENKLEMLERİ — giriş-çıkış değil, iç dinamik', a);
  formula(E, 'ẋ(t) = A x(t) + B u(t)', rx + 26, 272, { size: 34, color: '#f6f9fe' });
  formula(E, 'y(t) = C x(t) + D u(t)', rx + 520, 272, { size: 34, color: a2 });
  D.text(c, 'İkinci mertebe örnek: x₁ = konum, x₂ = hız →  ẋ₁ = x₂,  ẋ₂ = −(k/m)x₁ − (b/m)x₂ + (1/m)F', rx + 26, 318, { size: 16, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.8)' });
  D.text(c, 'A: sistem matrisi · B: giriş matrisi · C: çıkış matrisi · D: doğrudan geçiş (genelde 0)', rx + 26, 342, { size: 14, family: 'mono', color: 'rgba(204,220,242,0.55)' });

  // ---- SAĞ ALT: faz portresi
  const g = chart(E, { x: rx, y: 374, w: rw, h: 374, xMin: -1.3, xMax: 1.3, yMin: -1.3, yMax: 1.3, xTicks: 6, yTicks: 6, title: 'FAZ PORTRESİ — ẋ₁ = x₂,  ẋ₂ = −x₁ − 0,6x₂  (sönümlü odak)', xLabel: 'x₁ (konum)', yLabel: 'x₂ (hız)', accent: good, padT: 46, padB: 48, padL: 64, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  D.line(c, g.px0, g.my(0), g.px1, g.my(0), { color: 'rgba(255,255,255,0.25)', lw: 1.4 });
  D.line(c, g.mx(0), g.py0, g.mx(0), g.py1, { color: 'rgba(255,255,255,0.25)', lw: 1.4 });
  // yörüngeler
  const starts = [[1, 0], [-0.9, 0.5], [0.3, 1], [-0.7, -0.8], [0.9, -0.4], [0, 1.1], [-1.1, 0]];
  starts.forEach((s0, si) => {
    const out = rk4((t, x) => [x[1], -x[0] - 0.6 * x[1]], s0, 0, 12, 0.02, true);
    const pts = out.map((o) => [o.x[0], o.x[1]]);
    series(E, g, pts, withAlpha(si === 0 ? a : a2, si === 0 ? 0.95 : 0.4), { lw: si === 0 ? 3.4 : 2, glow: si === 0 ? 10 : 0, maxPts: 600 });
    // hareketli nokta
    const idx = Math.floor(mod(E.clock * 0.12 + si * 0.17, 1) * (out.length - 1));
    if (si === 0) D.glowDot(c, g.mx(out[idx].x[0]), g.my(out[idx].x[1]), 7, '#fff', 18, 1);
    else D.glowDot(c, g.mx(out[idx].x[0]), g.my(out[idx].x[1]), 4.2, a2, 12, 0.8);
    D.circle(c, g.mx(s0[0]), g.my(s0[1]), 5, { fill: withAlpha(si === 0 ? a : a2, 0.8), stroke: '#0a1220', lw: 1.2 });
  });
  D.text(c, 'her başlangıç durumu kendi yörüngesini çizer; ok yönü zamanın akışı', g.px0 + 16, g.py0 + 22, { size: 14, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)' });
}

// ---------------------------------------------------------------------------
function contrObs(E) {
  head(E, 'Kontrol Edilebilirlik ve Gözlenebilirlik', 'Girişle her duruma gidebiliyor muyum (kontrol edilebilirlik)? Çıktıdan her durumu kestirebiliyor muyum (gözlenebilirlik)?');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // Wc = [B AB A²B] for companion plant
  const b0 = PLANT3.B; const Ab = matVec(PLANT3.A, b0), A2b = matVec(PLANT3.A, Ab);
  const Wc = [[b0[0], Ab[0], A2b[0]], [b0[1], Ab[1], A2b[1]], [b0[2], Ab[2], A2b[2]]];
  const C = [1, 0, 0]; const CA = matVec(PLANT3.A, C).length ? [0, 1, 0] : [0, 1, 0]; // C=[1,0,0] → CA=[0,1,0]
  // CA = C*A satır vektörü: C A = [0,1,0]; C A² = [0,0,1]
  const Wo = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const drawMatrix = (x, y, w, h, title, rows, colLabels, colr, hlCol) => {
    panel(E, x, y, w, h);
    pTitle(E, x + 22, y + 32, title, colr);
    const cw = (w - 44) / 3, chh = 54;
    colLabels.forEach((lb, j) => D.text(c, lb, x + 24 + cw * j + cw / 2, y + 72, { size: 15, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)', align: 'center' }));
    rows.forEach((row, i) => {
      row.forEach((v, j) => {
        const cx = x + 24 + cw * j, cy = y + 88 + i * (chh + 8);
        const hot = j === hlCol;
        D.panel(c, cx + 3, cy, cw - 6, chh, { fill: hot ? withAlpha(colr, 0.16) : 'rgba(255,255,255,0.035)', stroke: hot ? withAlpha(colr, 0.6) : 'rgba(255,255,255,0.08)', r: 10 });
        D.text(c, String(v).replace('-', '−'), cx + cw / 2, cy + 35, { size: 25, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
      });
    });
  };
  const hl = Math.floor(mod(E.clock * 0.35, 1) * 3.001);
  drawMatrix(80, 180, 540, 292, 'KONTROL EDİLEBİLİRLİK  W_c = [B  AB  A²B]', Wc, ['B', 'AB', 'A²B'], a2, hl);
  drawMatrix(644, 180, 440, 292, 'GÖZLENEBİLİRLİK  W_o = [C; CA; CA²]', Wo, ['C', 'CA', 'CA²'], warn, hl);
  // karar kartı
  panel(E, 1108, 180, 412, 292, { fill: withAlpha(good, 0.07), stroke: withAlpha(good, 0.34) });
  pTitle(E, 1130, 212, 'KARAR — TAM MERTEBE', good);
  K.tick(E, 1150, 262, true, good);
  D.text(c, 'det W_c = −1 ≠ 0  →  rank 3', 1176, 268, { size: 20, family: 'display', weight: 600, color: '#f2f7fe' });
  D.text(c, 'KONTROL EDİLEBİLİR: her duruma gidilebilir', 1132, 304, { size: 14.2, family: 'mono', weight: 600, color: good });
  K.tick(E, 1150, 350, true, good);
  D.text(c, 'det W_o = 1 ≠ 0  →  rank 3', 1176, 356, { size: 20, family: 'display', weight: 600, color: '#f2f7fe' });
  D.text(c, 'GÖZLENEBİLİR: her durum kestirilebilir', 1132, 392, { size: 14.2, family: 'mono', weight: 600, color: good });
  D.text(c, 'Sistem: s³ + 6s² + 11s + 6 = (s+1)(s+2)(s+3)', 1132, 436, { size: 13.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });

  // ---- ALT: PBH testi ve anlamı
  panel(E, 80, 492, 700, 256);
  pTitle(E, 102, 524, 'PBH TESTİ — özvektörle hızlı kontrol', a);
  formula(E, 'rank [λI − A   B] = n   ve   rank [λI − A; C] = n', 104, 582, { size: 29, color: '#f6f9fe' });
  D.paragraph(c, 'Her özdeğer λ için: (λI − A) ve B birlikte tam mertebeliyse kontrol edilebilir; (λI − A) ve C birlikte tam mertebeliyse gözlenebilirdir. Kapalı çevrim kontrol edilebilirlik A − BK ile değişmez; gözlenebilirlik A − LC ile değişmez.', 104, 618, 648, { size: 15, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.52, maxLines: 4 });

  panel(E, 804, 492, 716, 256);
  pTitle(E, 826, 524, 'KAÇIRILAN MOD = KONTROL DIŞI', bad);
  // örnek: eylemsizlik? iki ayrı blok: kontrol edilemeyen mod
  block(E, 840, 566, 150, 64, 'ẋ₁ = −x₁', { sub: 'kendi kendine söner', color: good, size: 18, subSize: 11.5 });
  block(E, 1050, 566, 190, 64, 'ẋ₂ = +x₂ + u', { sub: 'giriş burada', color: a, size: 18, subSize: 11.5 });
  D.text(c, '⊕', 1012, 606, { size: 26, family: 'mono', color: 'rgba(255,255,255,0.5)' });
  block(E, 840, 650, 460, 66, 'Kontrol edilemeyen kararsız mod', { sub: 'hiçbir kazançla kurtarılamaz', color: bad, size: 19, subSize: 12, active: true, glow: 10, stroke: withAlpha(bad, 0.5) });
  D.text(c, 'B = [0, 1]ᵀ → Wc tekil: x₁ kontrol edilemez', 840, 738, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(255,200,192,0.8)' });
}

// ---------------------------------------------------------------------------
function stateFeedback(E) {
  head(E, 'Durum Geri Beslemesi: u = −Kx', 'Bütün durumlar ölçülebiliyorsa u = −Kx ile kapalı çevrim kutuplarını istediğimiz yere taşırız: A − BK.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // canlı hedef kutuplar: ζ ve ωn
  const zeta = 0.45 + 0.4 * (0.5 + 0.5 * Math.sin(E.clock * 0.3)); // 0.45..0.85
  const wn = 1.4 + 1.3 * (0.5 + 0.5 * Math.sin(E.clock * 0.23 + 1.2)); // 1.4..2.7
  const p3 = 3.2 + 2.2 * (0.5 + 0.5 * Math.sin(E.clock * 0.17)); // 3.2..5.4
  const disc = 1 - zeta * zeta;
  const desired = disc >= 0 ? [{ re: -zeta * wn, im: wn * Math.sqrt(disc) }, -p3] : [{ re: -zeta * wn + wn * Math.sqrt(-disc) }, { re: -zeta * wn - wn * Math.sqrt(-disc) }, -p3];
  const { K: Kv } = ackermann3(PLANT3.A, PLANT3.B, desired);
  const Acl = matSub(PLANT3.A, PLANT3.B.map((b, i) => Kv.map((k) => b * k)));
  const x0 = [0.4, 0, 0];
  const out = rk4((t, x) => matVec(Acl, x), x0, 0, 8, 0.006, true);
  // ---- SOL: s-düzlemi
  const sp = K.complexPlane(E, { x: 80, y: 180, w: 740, h: 568, reMin: -7, reMax: 3, imMin: -4.6, imMax: 4.6, title: 'KUTUP ATAMA — açık (×) ve kapalı çevrim (○)', accent: a, accent2: a2, reTicks: [-6, -4, -2, 2], imTicks: [-4, -2, 2, 4], regionLabel: false });
  // açık çevrim kutupları
  [-1, -2, -3].forEach((re, i) => K.pole(E, sp.mx(re), sp.my(0), { color: '#f6f9ff', size: 10, label: `−${i + 1}`, labelDy: 30, labelColor: 'rgba(230,240,252,0.8)' }));
  D.text(c, 'açık çevrim: s = −1, −2, −3', sp.x + 22, sp.y + sp.h - 16, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)' });
  // hedef kutuplar + hareketli kapalı çevrim kutupları
  desired.forEach((p) => { const re = typeof p === 'number' ? p : p.re; const im = typeof p === 'number' ? 0 : (p.im || 0); if (im < -1e-6) return; K.zero(E, sp.mx(re), sp.my(im), { color: good, size: 10, glow: 14 }); D.circle(c, sp.mx(re), sp.my(im), 18 + 4 * Math.sin(E.clock * 2.6), { stroke: withAlpha(good, 0.45), lw: 2 }); });
  D.text(c, '○ hedef kapalı çevrim kutupları (Ackermann ile seçildi)', sp.x + 22, sp.y + 50, { size: 14.5, family: 'mono', weight: 600, color: good });
  D.text(c, `ζ = ${fmt(zeta, 2)} · ωn = ${fmt(wn, 2)} · p₃ = −${fmt(p3, 2)}`, sp.x + 22, sp.y + 74, { size: 16, family: 'mono', weight: 600, color: warn });

  // ---- SAĞ ÜST: K kazancı + denklem
  const rx = 848, rw = 672;
  panel(E, rx, 180, rw, 236);
  pTitle(E, rx + 22, 212, 'ACKERMANN FORMÜLÜ', a2);
  formula(E, 'K = [0 0 1] · W_c⁻¹ · φ(A)', rx + 24, 266, { size: 30, color: '#f6f9fe' });
  D.text(c, 'φ(A) = A³ + a₂A² + a₁A + a₀I  (istenen karakteristik polinomdan)', rx + 24, 300, { size: 14.5, family: 'mono', color: 'rgba(218,231,247,0.7)' });
  D.text(c, 'K = [k₁  k₂  k₃]', rx + 24, 358, { size: 22, family: 'display', weight: 600, color: a });
  D.text(c, `[ ${Kv.map((v) => fmt(v, 2)).join('   ')} ]`, rx + 220, 358, { size: 31, family: 'display', weight: 600, color: good });
  D.text(c, 'u = −Kx = −k₁x₁ − k₂x₂ − k₃x₃', rx + 24, 396, { size: 18, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.8)' });

  // ---- SAĞ ORTA: x1(t) cevabı
  const g = chart(E, { x: rx, y: 432, w: rw, h: 316, xMin: 0, xMax: 8, yMin: -0.6, yMax: 0.55, xTicks: 8, yTicks: 4, title: 'x(0) = [0,4  0  0]ᵀ cevabı: x₁(t), x₂(t), x₃(t)', accent: good, padT: 46, padB: 48, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 0, 'rgba(255,255,255,0.25)', null, { dash: [4, 6] });
  const cols = [good, warn, a];
  ['x₁', 'x₂', 'x₃'].forEach((nm, i) => {
    series(E, g, out.map((o) => [o.t, o.x[i]]), cols[i], { lw: i === 0 ? 3.4 : 2.4, glow: i === 0 ? 10 : 4, maxPts: 600 });
    D.text(c, nm, g.px1 - 12 - (2 - i) * 40, g.py0 + 20, { size: 15, family: 'mono', weight: 600, color: cols[i], align: 'right' });
  });
  const tc = mod(E.clock * 0.36, 1.06) * 8;
  const idx = clamp(Math.round(tc / 0.006), 0, out.length - 1);
  cursor(E, g, tc, [{ y: out[idx].x[0], color: good }, { y: out[idx].x[1], color: warn }, { y: out[idx].x[2], color: a }], { color: a2, label: `t=${fmt(tc, 2)} · x₁=${fmt(out[idx].x[0], 3)}` });
}

// ---------------------------------------------------------------------------
function lqrScene(E) {
  head(E, 'LQR: En İyi Uzlaşma', 'Kalite = ∫(xᵀQx + uᵀRu)dt. Q durum sapmasını, R kontrol çabasını cezalandırır; Riccati denklemi en iyi dengeyi verir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  const q1 = 1, q2 = 0.05;
  const R = 0.03 * Math.pow(30, 0.5 + 0.5 * Math.sin(E.clock * 0.3 - 0.8)); // 0.03..0.9 canlı
  const L = lqrDouble(q1, q2, R);
  // kapalı çevrim simülasyonu: u = -Kx, x0=[1,0] (başlangıç sapması)
  const run = (Rval) => {
    const { K: Kk } = lqrDouble(q1, q2, Rval);
    const out = rk4((t, x) => [x[1], -Kk[0] * x[0] - Kk[1] * x[1]], [1, 0], 0, 8, 0.005, true);
    return out;
  };
  const sim = run(R);
  // ---- SOL: aile eğrileri (R = 0.05, 0.2, 1, 4) + canlı
  const g = chart(E, { x: 80, y: 180, w: 880, h: 400, xMin: 0, xMax: 8, yMin: -0.25, yMax: 1.15, xTicks: 8, yTicks: 4, title: 'BAŞLANGIÇ SAPMASI x₀=[1,0] — R (kontrol maliyeti) değişirken', xLabel: 'zaman (sn)', yLabel: 'x₁(t)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 0, 'rgba(255,255,255,0.25)', null, { dash: [4, 6] });
  [[0.04, bad, 'R = 0,04 (agresif)'], [0.15, warn, 'R = 0,15'], [0.5, a, 'R = 0,5'], [1.5, a2, 'R = 1,5'], [5, good, 'R = 5 (temkinli)']].forEach(([rv, col]) => {
    const o = run(rv);
    series(E, g, o.map((q) => [q.t, q.x[0]]), withAlpha(col, 0.55), { lw: 2.4, dash: [8, 6], maxPts: 500 });
  });
  series(E, g, sim.map((q) => [q.t, q.x[0]]), '#ffffff', { lw: 3.8, glow: 14 });
  const tc = mod(E.clock * 0.36, 1.06) * 8;
  const idx = clamp(Math.round(tc / 0.005), 0, sim.length - 1);
  cursor(E, g, tc, [{ y: sim[idx].x[0], color: '#fff', clamp: [-0.25, 1.15] }], { color: good, label: `R = ${fmt(R, 2)} · K = [${fmt(L.K[0], 2)}  ${fmt(L.K[1], 2)}]` });

  // ---- SOL ALT: K ve tepe u vs R eğrisi (log R)
  const g2 = chart(E, { x: 80, y: 592, w: 880, h: 156, xMin: -1.5, xMax: 1, yMin: 0, yMax: 7, xTicks: 5, yTicks: 3, title: 'LQR KAZANCI — R’ye göre (log₁₀ R)', accent: a2, padT: 38, padB: 42, padL: 56, fmtX: (v) => `10^${fmt(v, 1)}`, fmtY: (v) => fmt(v, 0) });
  D.text(c, '— k₁ = √(q₁/R)', 486, 621, { size: 13.5, family: 'mono', weight: 600, color: a });
  D.text(c, '— k₂', 668, 621, { size: 13.5, family: 'mono', weight: 600, color: a2 });
  const k1p = [], k2p = [];
  for (let lr = -1.5; lr <= 1.0001; lr += 0.02) { const ll = lqrDouble(q1, q2, Math.pow(10, lr)); k1p.push([lr, ll.K[0]]); k2p.push([lr, Math.min(7, ll.K[1])]); }
  series(E, g2, k1p, a, { lw: 2.8 }); series(E, g2, k2p, a2, { lw: 2.8 });
  const lrC = Math.log10(R);
  D.line(c, g2.mx(lrC), g2.py0, g2.mx(lrC), g2.py1, { color: '#fff', lw: 1.8, dash: [5, 5] });

  // ---- SAĞ ÜST: maliyet + Riccati
  const rx = 984, rw = 536;
  panel(E, rx, 180, rw, 254);
  pTitle(E, rx + 22, 212, 'LQR TASARIMI', a);
  formula(E, 'J = ∫₀∞ (xᵀQx + uᵀRu) dt', rx + 24, 264, { size: 29, color: '#f6f9fe' });
  formula(E, 'AᵀP + PA − PBR⁻¹BᵀP + Q = 0', rx + 24, 308, { size: 25, color: withAlpha(a2, 0.95) });
  formula(E, 'K = R⁻¹ Bᵀ P', rx + 24, 352, { size: 29, color: good });
  D.text(c, 'Q = diag(1, 0,05)  ·  R canlı  ·  çift integratör', rx + 24, 394, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.72)' });
  D.text(c, 'kontrol edilebilir sistemde kapalı çevrim her zaman kararlı', rx + 24, 420, { size: 13.5, family: 'mono', color: withAlpha(good, 0.82) });

  // ---- SAĞ ORTA: canlı değerler
  panel(E, rx, 448, rw, 180);
  pTitle(E, rx + 22, 478, 'CANLI DENGE', warn);
  const cards = [['R (kontrol)', fmt(R, 3), warn], ['K = [k₁ k₂]', `[${fmt(L.K[0], 2)}, ${fmt(L.K[1], 2)}]`, good], ['u(0) tepe', fmt(Math.abs(L.K[0]), 2), bad]];
  cards.forEach((cd, i) => {
    const x = rx + 20 + i * 166;
    D.panel(c, x, 494, 156, 76, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(cd[2], 0.26), r: 12 });
    D.text(c, cd[0], x + 12, 520, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
    D.text(c, cd[1], x + 12, 558, { size: i === 1 ? 18.5 : 25, family: 'display', weight: 600, color: cd[2] });
  });
  D.text(c, 'R küçük: büyük kazanç, hızlı ama pahalı kontrol ve gürültüye açık aktüatör.', rx + 22, 596, { size: 12.8, family: 'mono', color: 'rgba(218,231,247,0.7)', maxWidth: rw - 44 });

  // ---- SAĞ ALT: Bryson kuralı
  panel(E, rx, 640, rw, 108);
  pTitle(E, rx + 22, 666, 'Q VE R NASIL SEÇİLİR?', a2, { size: 13.5 });
  D.paragraph(c, 'Bryson kuralı: Q_ii = 1/(kabul edilebilir en büyük x_i)², R_jj = 1/(kabul edilebilir en büyük u_j)². Ağırlıklar “hangi sapmayı ne kadar tolere ederim?” sorusunun cevabıdır.', rx + 22, 690, rw - 44, { size: 13, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.38, maxLines: 3 });
}

// ---------------------------------------------------------------------------
function compareScene(E) {
  head(E, 'Kutup Atama ve LQR Karşılaştırması', 'Kutup atama zaman alanı hedeflerini doğrudan koyar; LQR sapma ile enerjiyi dengeler. Gerçekte denetleyici kestirilen durumla çalışır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // PP: ζ=0.7, ωn=2 → k1=4, k2=2.8 ; LQR: Q=diag(4,1), R=1 → k1=2, k2=2.236
  const Kpp = [4, 2.8];
  const Llqr = lqrDouble(4, 1, 1); // k1=2, k2=√5≈2.236
  const Klqr = Llqr.K;
  // Nbar for reference tracking (unit DC): Nbar = 1/(C(-Acl)^-1 B)
  const nbar = (Kk) => 1 / (Kk[1] / Kk[0] * 0 + 1 / Kk[0] * 0 + (1 / Kk[0])); // çift integratör için DC kazanç = 1/k1? → Nbar = k1
  const NbarPP = Kpp[0], NbarLQR = Klqr[0];
  const runR = (Kk, Nbar) => rk4((t, x) => { const u = Nbar * 1 - Kk[0] * x[0] - Kk[1] * x[1]; return [x[1], u]; }, [0, 0], 0, 8, 0.005, true).map((o) => ({ t: o.t, y: o.x[0], u: Nbar - Kk[0] * o.x[0] - Kk[1] * o.x[1] }));
  const spp = runR(Kpp, NbarPP), slqr = runR(Klqr, NbarLQR);
  // ---- SOL ÜST: basamak cevabı
  const g = chart(E, { x: 80, y: 180, w: 880, h: 360, xMin: 0, xMax: 8, yMin: 0, yMax: 1.55, xTicks: 8, yTicks: 4, title: 'REFERANS TAKİBİ y(t) — N_bar ile birim basamak', xLabel: 'zaman (sn)', yLabel: 'konum y', padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'referans 1,0', { dash: [5, 7], right: true });
  series(E, g, spp.map((p) => [p.t, p.y]), a, { lw: 3.4, glow: 10 });
  series(E, g, slqr.map((p) => [p.t, p.y]), good, { lw: 3.4, glow: 10 });
  const tc = mod(E.clock * 0.36, 1.06) * 8;
  const iC = clamp(Math.round(tc / 0.005), 0, spp.length - 1);
  cursor(E, g, tc, [{ y: spp[iC].y, color: a }, { y: slqr[iC].y, color: good }], { color: a2, label: `t=${fmt(tc, 2)} · kutup atama ${fmt(spp[iC].y, 2)} · LQR ${fmt(slqr[iC].y, 2)}` });
  D.text(c, 'Kutup atama: K = [4,00  2,80] → ζ = 0,70, ωn = 2,0', 938, 240, { size: 14.5, family: 'mono', weight: 600, color: a, align: 'right' });
  D.text(c, 'LQR: K = [2,00  2,24] (Q=diag(4,1), R=1)', 938, 264, { size: 14.5, family: 'mono', weight: 600, color: good, align: 'right' });

  // ---- SOL ALT: kontrol çabası
  const gu = chart(E, { x: 80, y: 552, w: 880, h: 196, xMin: 0, xMax: 1.6, yMin: 0, yMax: 8, xTicks: 8, yTicks: 4, title: 'KONTROL ÇABASI u(t) — ilk 1,6 sn', accent: warn, padT: 42, padB: 44, padL: 54, fmtX: (v) => `${fmt(v, 0)}`, fmtY: (v) => fmt(v, 0) });
  D.text(c, '— kutup atama (u₀ = 4,0)', 500, 581, { size: 13.5, family: 'mono', weight: 600, color: a });
  D.text(c, '— LQR (u₀ = 2,0)', 720, 581, { size: 13.5, family: 'mono', weight: 600, color: good });
  series(E, gu, spp.map((p) => [p.t, p.u]), a, { lw: 2.8 });
  series(E, gu, slqr.map((p) => [p.t, p.u]), good, { lw: 2.8 });
  const uScale = (arr) => arr.map((p) => [p.t, p.u]);
  void uScale;

  // ---- SAĞ: karşılaştırma tablosu
  const rx = 984, rw = 536;
  panel(E, rx, 180, rw, 262);
  pTitle(E, rx + 22, 212, 'İKİ TASARIM FELSEFESİ', a2);
  const rows = [['', 'Kutup atama', 'LQR'], ['Hedef', 'ζ, ωn, yerleşme', 'Q, R maliyeti'], ['Girdi', 'kapalı çevrim kutupları', 'durum + enerji ağırlığı'], ['Sonuç', 'tam istenen kutuplar', 'optimal denge'], ['Garanti', 'kontrol edilebilirlik', 'Q≥0, R>0 → kararlı'], ['Ayar', 'kutupları seç', 'Q/R oranını seç']];
  rows.forEach((r, i) => {
    const y = 248 + i * 30;
    if (i === 0) D.line(c, rx + 22, y + 8, rx + rw - 22, y + 8, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
    r.forEach((cel, j) => {
      const x = rx + 24 + [0, 120, 320][j];
      D.text(c, cel, x, y + 22, { size: i === 0 ? 13.5 : 14.5, family: i === 0 ? 'mono' : 'body', weight: i === 0 ? 600 : 500, color: i === 0 ? [a2, a, good][j] : (j === 0 ? 'rgba(214,228,246,0.6)' : 'rgba(232,241,253,0.9)') });
    });
    D.line(c, rx + 22, y + 30, rx + rw - 22, y + 30, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });

  // ---- SAĞ ORTA: ayrılma ilkesi diyagramı
  panel(E, rx, 454, rw, 294);
  pTitle(E, rx + 22, 486, 'AYRILMA İLKESİ — denetleyici + gözlemci', good);
  const dx = rx + 24, my = 540;
  D.text(c, 'r', dx + 2, my + 7, { size: 17, family: 'display', weight: 600, color: a2 });
  block(E, dx + 28, my - 27, 88, 54, 'N_bar', { color: a2, size: 18 });
  D.arrow(c, dx + 14, my, dx + 26, my, { color: a2, lw: 2.2, head: 9 });
  sumNode(E, dx + 154, my, 15, { signs: [[-0.7, 0, '+'], [0, 0.75, '−']] });
  D.arrow(c, dx + 118, my, dx + 137, my, { color: a2, lw: 2.2, head: 9 });
  block(E, dx + 198, my - 31, 132, 62, 'Tesis', { sub: 'ẋ = Ax + Bu', color: good, size: 19, subSize: 10.5 });
  D.arrow(c, dx + 172, my, dx + 195, my, { color: good, lw: 2.4, head: 10 });
  D.arrow(c, dx + 330, my, dx + 402, my, { color: good, lw: 2.4, head: 10 });
  D.text(c, 'y', dx + 408, my + 7, { size: 18, family: 'display', weight: 600, color: good });
  // gözlemci + −K
  block(E, dx + 116, 594, 76, 48, '−K', { color: a, size: 21 });
  block(E, dx + 214, 596, 148, 52, 'Gözlemci L', { sub: 'x̂ kestirimi', color: warn, size: 17, subSize: 10.5 });
  D.arrow(c, dx + 154, 594, dx + 154, my + 17, { color: a, lw: 2.2, head: 9 });
  D.arrow(c, dx + 212, 622, dx + 196, 622, { color: warn, lw: 2.2, head: 9 });
  D.text(c, 'x̂', dx + 204, 610, { size: 13.5, family: 'mono', weight: 600, color: warn, align: 'center' });
  // y ölçümü → gözlemci
  D.circle(c, dx + 388, my, 4, { fill: good });
  D.line(c, dx + 388, my, dx + 388, 622, { color: withAlpha(warn, 0.8), lw: 2.2 });
  D.arrow(c, dx + 388, 622, dx + 366, 622, { color: withAlpha(warn, 0.8), lw: 2.2, head: 9 });
  D.text(c, 'ölçüm y', dx + 394, 586, { size: 12, family: 'mono', weight: 600, color: withAlpha(warn, 0.85) });
  flow(E, [[dx + 172, my], [dx + 195, my]], { color: good, count: 2, speed: 0.3, size: 4.5, lw: 0 });
  flow(E, [[dx + 154, 594], [dx + 154, my + 17]], { color: a, count: 2, speed: 0.35, size: 4.5, lw: 0 });
  flow(E, [[dx + 388, my], [dx + 388, 622], [dx + 366, 622]], { color: warn, count: 3, speed: 0.26, size: 4.5, lw: 0 });
  D.paragraph(c, 'Denetleyici ve gözlemci ayrı ayrı tasarlanır: kapalı çevrim kutupları {A−BK} ∪ {A−LC} birleşimidir. Bu, LQG kontrolün temelidir.', rx + 24, 684, rw - 48, { size: 13.5, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.4, maxLines: 3 });
}

export function renderCh08(E) {
  if (E.sc === 0) stateSpace(E);
  else if (E.sc === 1) contrObs(E);
  else if (E.sc === 2) stateFeedback(E);
  else if (E.sc === 3) lqrScene(E);
  else compareScene(E);
}
