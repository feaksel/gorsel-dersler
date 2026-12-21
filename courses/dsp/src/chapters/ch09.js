// Bölüm 09 — Adaptif Filtreler ve LMS (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { randnGen } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, blockFlow, photo, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db10 = (v) => 10 * Math.log10(Math.max(v, 1e-12));

// ---------------------------------------------------------------------------
// S1 — Bilinmeyen Sistemi Öğrenmek
// ---------------------------------------------------------------------------
// 2B karesel maliyet: R=[[1,0.5],[0.5,1]], p=[1,0.2] → w*=[1.2,-0.4]
const S1_W = [1.2, -0.4];
const S1_COST = (w1, w2) => { const R = [[1, 0.5], [0.5, 1]], p = [1, 0.2]; return 3 - 2 * (w1 * p[0] + w2 * p[1]) + (R[0][0] * w1 * w1 + 2 * R[0][1] * w1 * w2 + R[1][1] * w2 * w2); };
const S1_PATH = (() => { const path = []; let w1 = -0.9, w2 = 1.35; for (let i = 0; i < 40; i++) { path.push([w1, w2]); const g1 = -2 * (1 - 0.5 * 0 - 0.5 * 0), _ = 0; const R = [[1, 0.5], [0.5, 1]], p = [1, 0.2]; const gr1 = -2 * p[0] + 2 * (R[0][0] * w1 + R[0][1] * w2), gr2 = -2 * p[1] + 2 * (R[1][0] * w1 + R[1][1] * w2); w1 -= 0.16 * gr1; w2 -= 0.16 * gr2; } return path; })();
const S1_PATH2 = (() => { const path = []; let w1 = -0.9, w2 = 1.35; const R = [[1, 0.5], [0.5, 1]], p = [1, 0.2]; for (let i = 0; i < 42; i++) { path.push([w1, w2]); const gr1 = -2 * p[0] + 2 * (R[0][0] * w1 + R[0][1] * w2), gr2 = -2 * p[1] + 2 * (R[1][0] * w1 + R[1][1] * w2); w1 -= 0.14 * gr1; w2 -= 0.14 * gr2; } return path; })();
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Bilinmeyen Sistemi Öğrenmek', 'Maliyet kasesi J(w) = σd² − 2wᵀp + wᵀRw; en iyi çözüm w* = R⁻¹p (Wiener–Hopf). Adaptif filtre eğimi adım adım iner.');
  // Sol: maliyet kontur haritası + gradyan inişi
  const P = { x: 68, y: 184, w: 760, h: 380 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'MSE MALİYET YÜZEYİ J(w₁, w₂) · GERÇEK KARESEL FORM', COL.accent);
  const gx = P.x + 66, gy = P.y + 64, gw = P.w - 104, gh = 252;
  const w1min = -1.8, w1max = 2.2, w2min = -1.6, w2max = 2.0;
  const mx = (w1) => gx + gw * ((w1 - w1min) / (w1max - w1min)), my = (w2) => gy + gh * (1 - (w2 - w2min) / (w2max - w2min));
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 6, xLabel: 'w₁', yLabel: 'w₂', xTicks: [{ p: 0.1, l: '−1' }, { p: 0.35, l: '0' }, { p: 0.6, l: '1' }, { p: 0.85, l: '2' }], yTicks: [{ p: 0.1, l: '−1' }, { p: 0.44, l: '0' }, { p: 0.78, l: '1' }] });
  // kontur çizgileri: J seviyeleri (gerçek hesap) — ızgara üzerinde renk kodlu
  const lvls = [0.2, 0.5, 1, 2, 4, 7, 11, 16, 22];
  ctx.save(); ctx.lineWidth = 1.1;
  for (const lv of lvls) {
    ctx.strokeStyle = withAlpha(COL.accent2, lv < 1.5 ? 0.55 : 0.26);
    for (let px = 0; px <= 160; px++) {
      for (let py = 0; py <= 120; py++) {
        // basit seviye kümesi taraması: komşu hücreler arasında eşik geçişi
        if (px < 160) {
          const w1a = w1min + (px / 160) * (w1max - w1min), w2a = w2min + (py / 120) * (w2max - w2min);
          const w1b = w1min + ((px + 1) / 160) * (w1max - w1min);
          const ja = S1_COST(w1a, w2a), jb = S1_COST(w1b, w2a);
          if ((ja - lv) * (jb - lv) <= 0) { const xx = gx + (px / 160) * gw, yy = gy + gh * (1 - py / 120); ctx.fillStyle = ctx.strokeStyle; ctx.fillRect(xx, yy, 3, 2); }
        }
      }
    }
  }
  ctx.restore();
  // optimum
  const ox = mx(S1_W[0]), oy = my(S1_W[1]);
  D.circle(ctx, ox, oy, 7, { fill: COL.green, stroke: '#fff', lw: 1.5 });
  D.text(ctx, 'w* = (1,2; −0,4)', ox + 12, oy - 10, { size: 11.5, family: 'mono', weight: 600, color: COL.green });
  // gradyan iniş yolu
  ctx.save(); ctx.strokeStyle = withAlpha(COL.amber, 0.85); ctx.lineWidth = 2; ctx.beginPath();
  S1_PATH2.forEach(([a, b], i) => { const xx = mx(a), yy = my(b); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }); ctx.stroke(); ctx.restore();
  const pi = Math.min(S1_PATH2.length - 1, Math.floor(mod(t * 9, S1_PATH2.length)));
  const [cw1, cw2] = S1_PATH2[pi];
  D.glowDot(ctx, mx(cw1), my(cw2), 5.2, COL.amber, 14, 1);
  D.text(ctx, `w[n] = (${cw1.toFixed(2)}; ${cw2.toFixed(2)}) · J = ${S1_COST(cw1, cw2).toFixed(3)}`, gx, P.y + P.h - 18, { size: 12.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'eğim: ∇J = −2p + 2Rw', gx + gw, P.y + P.h - 18, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'right' });

  // Sağ üst: sistem tanıma blok diyagramı
  const R = { x: 856, y: 184, w: 676, h: 246 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'SİSTEM TANIMA · ADAPTİF FİLTRE BİLİNMEYENİ TAKLİT EDER', COL.accent2);
  // x[n] → bilinmeyen sistem → d[n]; x[n] → adaptif w → y[n]; e = d - y
  const bx = R.x + 40, by1 = R.y + 78, by2 = R.y + 158;
  D.tag(ctx, bx, R.y + 118, 'x[n]', { color: COL.accent2, bg: withAlpha(COL.accent2, 0.1), border: withAlpha(COL.accent2, 0.35), size: 12 });
  D.panel(ctx, bx + 110, by1 - 22, 178, 44, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.red, 0.45), r: 10 });
  D.text(ctx, 'BİLİNMEYEN h[n]', bx + 199, by1 + 5, { size: 12, family: 'mono', weight: 600, color: COL.red, align: 'center' });
  D.panel(ctx, bx + 110, by2 - 22, 178, 44, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.accent, 0.45), r: 10 });
  D.text(ctx, 'ADAPTİF w[n]', bx + 199, by2 + 5, { size: 12, family: 'mono', weight: 600, color: COL.accent, align: 'center' });
  D.arrow(ctx, bx + 44, R.y + 118, bx + 106, by1); D.arrow(ctx, bx + 44, R.y + 118, bx + 106, by2);
  D.arrow(ctx, bx + 292, by1, bx + 420, by1, { color: withAlpha(COL.red, 0.7), lw: 2 });
  D.arrow(ctx, bx + 292, by2, bx + 420, by2, { color: withAlpha(COL.accent, 0.7), lw: 2 });
  D.text(ctx, 'd[n] (istenen)', bx + 356, by1 - 10, { size: 11, family: 'mono', color: COL.red, align: 'center' });
  D.text(ctx, 'y[n]', bx + 356, by2 - 10, { size: 11, family: 'mono', color: COL.accent, align: 'center' });
  // toplama
  D.circle(ctx, bx + 470, by1, 17, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.amber, 0.6), lw: 1.7 });
  D.text(ctx, '−', bx + 470, by1 + 6, { size: 18, family: 'mono', color: COL.amber, align: 'center' });
  ctx.save(); ctx.strokeStyle = withAlpha(COL.accent, 0.6); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(bx + 420, by2); ctx.lineTo(bx + 470, by2); ctx.lineTo(bx + 470, by1 + 18); ctx.stroke(); ctx.restore();
  D.arrow(ctx, bx + 488, by1, bx + 566, by1, { color: COL.amber, lw: 2 });
  D.text(ctx, 'e[n]', bx + 540, by1 - 10, { size: 12, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'güncelle: w[n+1] = w[n] + 2μ·e[n]·x[n]', R.x + 30, R.y + R.h - 18, { size: 12, family: 'mono', weight: 600, color: '#f4f8fe' });
  // akan noktalar
  for (let i = 0; i < 3; i++) {
    const s = mod(t * 0.35 + i / 3, 1);
    D.glowDot(ctx, lerp(bx + 292, bx + 420, s), by1, 2.8, COL.red, 8, Math.sin(Math.PI * s));
    const s2 = mod(t * 0.35 + i / 3 + 0.2, 1);
    D.glowDot(ctx, lerp(bx + 292, bx + 420, s2), by2, 2.8, COL.accent, 8, Math.sin(Math.PI * s2));
  }

  // Sağ alt: Kalman foto + Wiener kartı
  photo(ctx, 'img/history/kalman.webp', 856, 450, 170, 170, { t, badge: 'R. KÁLMÁN', caption: 'Kalman filtresi · 1960', alignY: 0.3 });
  const K = { x: 1046, y: 450, w: 486, h: 170 };
  panelTitle(ctx, K.x, K.y, K.w, K.h, 'WIENER–HOPF & UYGULAMALAR', COL.amber);
  D.text(ctx, 'R·w* = p  →  w* = R⁻¹p', K.x + 22, K.y + 62, { size: 17, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Eko iptali · gürültü giderme · kanal eşitleme', K.x + 22, K.y + 92, { size: 12, color: 'rgba(218,232,249,0.78)' });
  D.text(ctx, 'sistem tanıma · doğrusal öngörü · aktif gürültü kontrolü', K.x + 22, K.y + 114, { size: 12, color: 'rgba(218,232,249,0.78)' });
  D.text(ctx, 'Kalman: durum kestirimi; Wiener: durağan LTI optimal filtre.', K.x + 22, K.y + 148, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.58)' });

  // Alt: maliyet parametreleri
  const B = { x: 68, y: 584, w: 1464, h: 104 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'J(w) = σd² − 2wᵀp + wᵀRw', B.x + 30, B.y + 42, { size: 17, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'R = E{x xᵀ} (otokorelasyon) · p = E{x d[n]} (çapraz korelasyon) · kase minimumu w*', B.x + 30, B.y + 72, { size: 12.5, color: 'rgba(214,228,246,0.72)' });
  D.text(ctx, `J_min = ${(3 - (1 * 1.2 + 0.2 * -0.4)).toFixed(2)} (örnek) · fazla MSE = (w−w*)ᵀR(w−w*)`, B.x + B.w - 30, B.y + 72, { size: 12, family: 'mono', color: COL.amber, align: 'right' });
  void u; void S1_PATH;
}

// ---------------------------------------------------------------------------
// S2 — LMS Algoritması
// ---------------------------------------------------------------------------
function runLMS1(mu, runs = 8, N = 420, w0 = 1.5) {
  const mse = new Array(N).fill(0), wavg = new Array(N).fill(0);
  for (let r = 0; r < runs; r++) {
    const rnd = randnGen(100 + r * 17);
    let w = 0;
    for (let n = 0; n < N; n++) {
      const x = rnd(), v = 0.05 * rnd(), d = w0 * x + v;
      const y = w * x, e = d - y;
      w += 2 * mu * e * x;
      mse[n] += e * e; wavg[n] += w;
    }
  }
  return { mse: mse.map((v) => v / runs), wavg: wavg.map((v) => v / runs) };
}
const S2_SMALL = runLMS1(0.01), S2_BIG = runLMS1(0.05);
const S2_TRAJ = (() => { const rnd = randnGen(303); let w = 0; const arr = []; for (let n = 0; n < 260; n++) { const x = rnd(), d = 1.5 * x + 0.04 * rnd(); const e = d - w * x; w += 2 * 0.03 * e * x; arr.push(w); } return arr; })();
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'LMS Algoritması', 'w[n+1] = w[n] + 2μ·e[n]·x[n]. Küçük μ: yavaş ama düşük artık hata; büyük μ: hızlı ama gürültü tabanı yüksek.');
  // Sol: öğrenme eğrileri (gerçek LMS simülasyonu)
  const P = { x: 68, y: 184, w: 880, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ÖĞRENME EĞRİSİ · 8 BAĞIMSIZ DENEME ORTALAMASI (w₀=1,5, σv=0,05)', COL.accent);
  const gx = P.x + 64, gy = P.y + 60, gw = P.w - 104, gh = 224;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'iterasyon n', xTicks: [0, 100, 200, 300, 400].map((n) => ({ p: n / 419, l: String(n) })), yLabel: 'MSE dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−30' }, { p: 0.02, l: '−70' }] });
  const plot = (arr, col, lw, glow = 0) => curve(ctx, gx, gy, gw, gh, (uu) => clamp((db10(arr[Math.round(uu * 419)]) + 75) / 75, 0, 1), { color: col, lw, vMin: 0, vMax: 1, glow, samples: 300 });
  plot(S2_SMALL.mse, COL.accent2, 2.6, 6);
  plot(S2_BIG.mse, COL.amber, 2.6, 6);
  // eğri etiketleri
  D.text(ctx, 'μ = 0,01: yavaş yakınsar, taban ≈ −33 dB', gx + gw - 8, gy + 30, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2, align: 'right' });
  D.text(ctx, 'μ = 0,05: hızlı yakınsar, taban daha yüksek (artık hata)', gx + gw - 8, gy + 54, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  // canlı imleç
  const cur = Math.floor(mod(t * 140, 420));
  D.line(ctx, gx + gw * (cur / 419), gy, gx + gw * (cur / 419), gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.2 });
  D.glowDot(ctx, gx + gw * (cur / 419), gy + gh * (1 - clamp((db10(S2_SMALL.mse[cur]) + 75) / 75, 0, 1)), 4.2, COL.accent2, 10, 0.95);
  D.glowDot(ctx, gx + gw * (cur / 419), gy + gh * (1 - clamp((db10(S2_BIG.mse[cur]) + 75) / 75, 0, 1)), 4.2, COL.amber, 10, 0.95);
  D.text(ctx, `n = ${cur} · MSE(μ=0,01) = ${db10(S2_SMALL.mse[cur]).toFixed(1)} dB · MSE(μ=0,05) = ${db10(S2_BIG.mse[cur]).toFixed(1)} dB`, gx, P.y + P.h - 18, { size: 12, family: 'mono', weight: 600, color: '#f4f8fe' });

  // Sağ: katsayı yakınsaması + formül
  const R = { x: 976, y: 184, w: 556, h: 384 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'TEK KATSAYILI LMS · w[n] → 1,5', COL.accent2);
  const fx = R.x + 40, fy = R.y + 58, fw = R.w - 80, fh = 150;
  gridBox(ctx, fx, fy, fw, fh, { nx: 6, ny: 3, xLabel: 'n', yLabel: 'w[n]', yTicks: [{ p: 0.94, l: '1,5' }, { p: 0.5, l: '0,75' }] });
  curve(ctx, fx, fy, fw, fh, (uu) => clamp(S2_TRAJ[Math.round(uu * 259)] / 1.8, 0, 1), { color: COL.accent, lw: 2.4, vMin: 0, vMax: 1, glow: 6, samples: 240 });
  const targetY = fy + fh * (1 - 1.5 / 1.8);
  D.line(ctx, fx, targetY, fx + fw, targetY, { color: withAlpha(COL.green, 0.7), lw: 1.3, dash: [5, 4] });
  D.text(ctx, 'w* = 1,5', fx + fw, targetY - 8, { size: 11, family: 'mono', weight: 600, color: COL.green, align: 'right' });
  const ci = Math.floor(mod(t * 80, 260));
  D.glowDot(ctx, fx + fw * (ci / 259), fy + fh * (1 - clamp(S2_TRAJ[ci] / 1.8, 0, 1)), 4.4, '#ffffff', 12, 0.95);
  // formül
  D.text(ctx, 'w[n+1] = w[n] + 2μ·e[n]·x[n]', R.x + 30, R.y + 250, { size: 17, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'e[n] = d[n] − wᵀ[n]·x[n]', R.x + 30, R.y + 278, { size: 14, family: 'mono', color: 'rgba(218,232,249,0.82)' });
  D.text(ctx, 'Yakınsama: 0 < μ < 1/λ_max', R.x + 30, R.y + 314, { size: 13, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'Kararlılık sınırı: μ < 2/λ_max', R.x + 30, R.y + 338, { size: 12, family: 'mono', color: 'rgba(206,224,246,0.62)' });
  D.text(ctx, `canlı w[n] = ${S2_TRAJ[ci].toFixed(4)}`, R.x + 30, R.y + R.h - 14, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.6)' });

  // Alt: μ etkisi kartları
  const cards = [['Küçük μ', 'Düşük artık hata, yavaş yakınsama; izleme yavaş.', COL.accent2], ['Büyük μ', 'Hızlı yakınsama, yüksek gürültü tabanı; kararlılık riski.', COL.amber], ['Uyum (misadjustment)', 'M ≈ (μ/2)·tr(R); artık hata hızla büyür.', COL.violet]];
  cards.forEach(([tt, sub, c], i) => {
    const x = 68 + i * 492;
    D.panel(ctx, x, 592, 466, 96, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 14 });
    D.text(ctx, tt, x + 16, 622, { size: 14, family: 'display', weight: 600, color: c });
    D.text(ctx, sub, x + 16, 650, { size: 12, color: 'rgba(218,232,249,0.78)', maxWidth: 430 });
    // canlı titreşen hata çizgisi
    const yy = 672;
    ctx.save(); ctx.strokeStyle = withAlpha(c, 0.7); ctx.lineWidth = 1.4; ctx.beginPath();
    for (let k = 0; k <= 60; k++) { const xx = x + 300 + k * 2.4, amp = 4 + i * 2; const yv = yy + Math.sin(k * 0.9 + t * (3 + i)) * amp * Math.cos(k * 0.17); if (k === 0) ctx.moveTo(xx, yv); else ctx.lineTo(xx, yv); }
    ctx.stroke(); ctx.restore();
  });
  void u; void db10;
}

// ---------------------------------------------------------------------------
// S3 — NLMS ve Yakınsama
// ---------------------------------------------------------------------------
function runGainSim(mode, mu, runs = 6, N = 420) {
  const mse = new Array(N).fill(0), wavg = new Array(N).fill(0), pow = new Array(N).fill(0);
  for (let r = 0; r < runs; r++) {
    const rnd = randnGen(700 + r * 31);
    let w = 0;
    for (let n = 0; n < N; n++) {
      const g = n < 180 ? 0.25 : 4.0;
      const x = g * rnd(), v = 0.05 * rnd();
      const d = 1.2 * x + v;
      const p = x * x;
      const e = d - w * x;
      if (mode === 'lms') w += 2 * mu * e * x;
      else w += (mu / (1e-3 + p)) * e * x;
      if (!Number.isFinite(w) || Math.abs(w) > 1e6) w = 1e6 * Math.sign(w || 1);
      mse[n] += Math.min(1e8, e * e); wavg[n] += w; pow[n] += p;
    }
  }
  return { mse: mse.map((v) => v / runs), wavg: wavg.map((v) => v / runs), pow: pow.map((v) => v / runs) };
}
const S3_LMS = runGainSim('lms', 0.08);
const S3_NLMS = runGainSim('nlms', 0.45);
const S3_POW = S3_LMS.pow;
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'NLMS ve Yakınsama', 'Giriş gücü 16 kat sıçrarsa: sabit μ’lü LMS ıraksar, NLMS adımı normalize ettiği için kararlı kalır.');
  // Sol: giriş gücü + LMS vs NLMS öğrenme eğrileri (gerçek simülasyon)
  const P = { x: 68, y: 184, w: 920, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'GİRİŞ GÜCÜ SIÇRAMASI (n=180) · LMS (μ=0,08) vs NLMS (μ=0,45)', COL.accent);
  const gx = P.x + 64, gy = P.y + 58, gw = P.w - 104, gh = 170;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'iterasyon n', xTicks: [0, 100, 180, 300, 400].map((n) => ({ p: n / 419, l: String(n) })), yLabel: 'MSE dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−30' }, { p: 0.05, l: '−60' }] });
  const plotDb = (arr, col, lw) => curve(ctx, gx, gy, gw, gh, (uu) => clamp((db10(arr[Math.round(uu * 419)]) + 60) / 60, 0, 1), { color: col, lw, vMin: 0, vMax: 1, samples: 300, glow: 6 });
  plotDb(S3_NLMS.mse, COL.accent, 2.8);
  plotDb(S3_LMS.mse, COL.red, 2.4);
  const x180 = gx + gw * (180 / 419);
  D.line(ctx, x180, gy, x180, gy + gh, { color: withAlpha(COL.amber, 0.65), lw: 1.4, dash: [5, 4] });
  D.text(ctx, 'giriş genliği 0,25 → 4,0 (güç 256×)', x180 + 8, gy + 18, { size: 11, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'NLMS: kararlı, hızlı yeniden yakınsar', gx + 12, gy + 18, { size: 11.5, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, 'LMS: sabit μ büyük girişte ıraksar', gx + 12, gy + 40, { size: 11.5, family: 'mono', weight: 600, color: COL.red });
  // küçük güç paneli
  const py = gy + gh + 54, ph = 64;
  D.text(ctx, 'GİRİŞ GÜCÜ E[x²]', P.x + 64, py - 8, { size: 10.8, family: 'mono', weight: 600, color: COL.accent2 });
  gridBox(ctx, gx, py, gw, ph, { nx: 8, ny: 1, xTicks: [0, 180, 419].map((n) => ({ p: n / 419, l: String(n) })) });
  curve(ctx, gx, py, gw, ph, (uu) => clamp(S3_POW[Math.round(uu * 419)] / 18, 0, 1), { color: COL.accent2, lw: 2.2, vMin: 0, vMax: 1, samples: 200 });
  D.text(ctx, `n<180: σx²≈${S3_POW[100].toFixed(2)}  ·  n≥180: σx²≈${S3_POW[300].toFixed(1)}`, gx + gw, py + ph + 18, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'right' });

  // Sağ: NLMS formülü & karşılaştırma tablosu
  const R = { x: 1016, y: 184, w: 516, h: 384 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'NLMS · NORMALİZE ADIM', COL.amber);
  D.text(ctx, 'w[n+1] = w[n] +', R.x + 28, R.y + 78, { size: 16, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, '        μ · e[n] · x[n]', R.x + 28, R.y + 110, { size: 15, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, '      ─────────────', R.x + 28, R.y + 126, { size: 15, family: 'mono', color: COL.accent });
  D.text(ctx, '      ε + ‖x[n]‖²', R.x + 28, R.y + 148, { size: 15, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, 'Kararlılık: 0 < μ < 2  ·  ε küçük pozitif', R.x + 28, R.y + 184, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.72)' });
  // karşılaştırma
  const rows = [['Durum', 'LMS MSE', 'NLMS MSE'], ['Düşük güç (n=100)', `${db10(S3_LMS.mse[100]).toFixed(1)} dB`, `${db10(S3_NLMS.mse[100]).toFixed(1)} dB`], ['Yüksek güç başı (n=200)', `${db10(Math.min(1e8, S3_LMS.mse[200])).toFixed(1)} dB`, `${db10(S3_NLMS.mse[200]).toFixed(1)} dB`], ['Son (n=410)', `${db10(Math.min(1e8, S3_LMS.mse[410])).toFixed(1)} dB`, `${db10(S3_NLMS.mse[410]).toFixed(1)} dB`]];
  rows.forEach((r, ri) => {
    const yy = R.y + 224 + ri * 34;
    if (ri === 0) r.forEach((v, ci) => D.text(ctx, v, R.x + 28 + ci * 168, yy, { size: 10.5, family: 'mono', weight: 600, color: COL.accent, ls: 0.4 }));
    else {
      r.forEach((v, ci) => D.text(ctx, v, R.x + 28 + ci * 168, yy, { size: 12, family: 'mono', weight: ci === 0 ? 600 : 500, color: ci === 0 ? '#f4f8fe' : (ci === 1 ? COL.red : COL.accent) }));
      D.line(ctx, R.x + 24, yy + 10, R.x + R.w - 24, yy + 10, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    }
  });
  D.text(ctx, 'Giriş seviyesi değişse de etkin adım aynı kalır.', R.x + 28, R.y + R.h - 16, { size: 11.5, color: 'rgba(214,228,246,0.64)' });

  // Alt: hız–artık hata ödünü (kavramsal eğri gerçek misadjustment formülüyle)
  const B = { x: 68, y: 592, w: 1464, h: 104 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'ÖĞRENME EĞRİSİ & HIZ–ARTIK HATA ÖDÜNÜ', COL.accent2);
  D.text(ctx, 'M ≈ (μ/2)·tr(R)   ·   yakınsama hızı ∝ μ   ·   NLMS: μ → μ / (ε + ‖x‖²)', B.x + 30, B.y + 62, { size: 15, family: 'mono', weight: 600, color: '#f4f8fe' });
  // akan μ ölçeği
  for (let i = 0; i < 24; i++) {
    const act = i === Math.floor(mod(t * 4, 24));
    const hh = 8 + 22 * Math.sin((i / 23) * Math.PI);
    D.roundRect(ctx, B.x + 900 + i * 20, B.y + 78 - hh, 12, hh, 3); ctx.fillStyle = act ? COL.amber : withAlpha(COL.accent2, 0.45); ctx.fill();
  }
  D.text(ctx, 'μ küçük → kararlı', B.x + 900, B.y + 94, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)' });
  D.text(ctx, 'μ büyük → hızlı', B.x + 1360, B.y + 94, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S4 — Gürültü Giderme ve Eko İptali
// ---------------------------------------------------------------------------
const S4_SIM = (() => {
  const N = 1000, TAPS = 6, mu = 0.08, VIS = 240;
  const rnd = randnGen(4242);
  const s = [], d = [], e = [], mse = [], wpath = [];
  const w = new Array(TAPS).fill(0); const ref = new Array(N).fill(0); const path = [1, 0.7, 0.4, 0.25, 0.12];
  let errAcc = 0;
  for (let n = 0; n < N; n++) {
    const sn = 0.55 * Math.sin(TAU * 0.085 * n + 0.2) + 0.3 * Math.sin(TAU * 0.17 * n + 1.0);
    ref[n] = rnd();
    let n0 = 0; for (let k = 0; k < path.length; k++) if (n - k >= 0) n0 += path[k] * ref[n - k];
    const dn = sn + n0;
    let y = 0; for (let k = 0; k < TAPS; k++) if (n - k >= 0) y += w[k] * ref[n - k];
    const en = dn - y;
    let pwr = 1e-3; for (let k = 0; k < TAPS; k++) if (n - k >= 0) pwr += ref[n - k] * ref[n - k];
    for (let k = 0; k < TAPS; k++) if (n - k >= 0) w[k] += (mu / pwr) * en * ref[n - k];
    s.push(sn); d.push(dn); e.push(en);
    errAcc += en * en; if (n % 10 === 9) { mse.push(errAcc / 10); errAcc = 0; }
    if (n === N - 1) wpath.push(...w);
  }
  // SNR: son 200 örnek (yakınsama sonrası)
  const st = N - 200;
  const pS = s.slice(st).reduce((a, b) => a + b * b, 0) / 200;
  const pE = e.slice(st).map((v, i) => v - s[st + i]).reduce((a, b) => a + b * b, 0) / 200;
  const pD = d.slice(st).map((v, i) => v - s[st + i]).reduce((a, b) => a + b * b, 0) / 200;
  return {
    s, d, e, mse, w: wpath, snrBefore: 10 * Math.log10(pS / pD), snrAfter: 10 * Math.log10(pS / pE),
    visStart: N - VIS, visN: VIS,
  };
})();
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Gürültü Giderme ve Eko İptali', 'Referans sensör gürültünün kopyasını görür; NLMS filtre onu birincilden çıkarır. Ölçülen SNR kazancı gerçek simülasyondan.');
  // Sol: birincil (gürültülü) vs temizlenmiş çıkış — son 240 örneklik yakınlaştırma
  const P = { x: 68, y: 184, w: 960, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ADAPTİF GÜRÜLTÜ GİDERİCİ · 6 KATSAYI, NLMS μ=0,08 (GERÇEK SİMÜLASYON, SON 240 ÖRNEK)', COL.accent);
  const gx = P.x + 36, gw = P.w - 72;
  const drawWave = (y, h, arr, col, label, sub) => {
    gridBox(ctx, gx, y, gw, h, { nx: 12, ny: 2, zero: 0.5 });
    curve(ctx, gx, y, gw, h, (uu) => { const i = S4_SIM.visStart + Math.round(uu * (S4_SIM.visN - 1)); return clamp(arr[i] / 1.5, -1, 1); }, { color: col, lw: 1.8, vMin: -1, vMax: 1, samples: 300, glow: 5 });
    D.text(ctx, label, gx, y - 8, { size: 11.2, family: 'mono', weight: 600, color: col });
    if (sub) D.text(ctx, sub, gx + gw, y - 8, { size: 10.8, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'right' });
  };
  drawWave(P.y + 62, 92, S4_SIM.d, COL.red, 'BİRİNCİL d[n] = s[n] + gürültü (gürültülü)', `giriş SNR ≈ ${S4_SIM.snrBefore.toFixed(1)} dB`);
  drawWave(P.y + 208, 92, S4_SIM.e, COL.accent, 'ÇIKIŞ e[n] ≈ s[n] (temizlenmiş)', `çıkış SNR ≈ ${S4_SIM.snrAfter.toFixed(1)} dB`);
  const cur = Math.floor(mod(t * 2.2, S4_SIM.visN));
  [P.y + 62, P.y + 208].forEach((yy) => D.line(ctx, gx + gw * (cur / (S4_SIM.visN - 1)), yy, gx + gw * (cur / (S4_SIM.visN - 1)), yy + 92, { color: withAlpha('#ffffff', 0.25), lw: 1.1 }));
  D.text(ctx, `SNR kazancı ≈ +${(S4_SIM.snrAfter - S4_SIM.snrBefore).toFixed(1)} dB · referans: n₁[n] (gürültüyle ilişkili, sinyalle değil)`, gx, P.y + P.h - 16, { size: 13, family: 'mono', weight: 600, color: COL.accent });

  // Sağ: öğrenme eğrisi + ağırlıklar
  const R = { x: 1056, y: 184, w: 476, h: 384 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'ÖĞRENME EĞRİSİ & ÖĞRENİLEN h', COL.amber);
  const fx = R.x + 40, fy = R.y + 58, fw = R.w - 76, fh = 144;
  gridBox(ctx, fx, fy, fw, fh, { nx: 6, ny: 3, xLabel: 'n (10’lu ortalama)', yLabel: 'MSE', yTicks: [{ p: 0, l: '0' }] });
  const mseN = S4_SIM.mse.length;
  const maxM = Math.max(...S4_SIM.mse.slice(0, 30)) || 1;
  curve(ctx, fx, fy, fw, fh, (uu) => clamp(1 - S4_SIM.mse[Math.round(uu * (mseN - 1))] / maxM, 0, 1), { color: COL.amber, lw: 2.4, vMin: 0, vMax: 1, glow: 6, samples: 200 });
  D.text(ctx, 'hata hızla düşer, sıfıra yaklaşır', fx + 8, fy + 18, { size: 11, family: 'mono', weight: 600, color: COL.amber });
  // öğrenilen ağırlıklar
  const wShow = S4_SIM.w.slice(0, 8);
  const wy = R.y + 232, wh = 84;
  gridBox(ctx, fx, wy, fw, wh, { nx: 8, ny: 1, xLabel: 'katsayı k' });
  stemPlot(ctx, fx, wy, fw, wh, wShow, { color: COL.accent, yMin: -0.1, yMax: 1.15, r: 3.2, lw: 1.6, highlight: Math.floor(mod(t * 2, 8)), highlightColor: '#ffffff' });
  D.text(ctx, `öğrenilen w ≈ [${S4_SIM.w.slice(0, 5).map((v) => v.toFixed(2)).join(', ')}]`, fx, R.y + R.h - 42, { size: 11, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  D.text(ctx, 'gerçek gürültü yolu: [1, 0.7, 0.4, 0.25, 0.12]', fx, R.y + R.h - 20, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.55)' });

  // Alt: gürültü giderici & eko iptali blokları
  const blocks = [
    { title: 'BİRİNCİL s+n₀', sub: 'mikrofon / sensör', note: 'd[n]', color: COL.red },
    { title: 'REFERANS n₁', sub: 'gürültü kaynağına yakın', note: 'ilişkili', color: COL.amber },
    { title: 'ADAPTİF w[n]', sub: 'NLMS günceller', note: 'y ≈ n₀', color: COL.accent },
    { title: 'ÇIKAR: d − y', sub: 'e = s + n₀ − ŷ', note: 'temiz sinyal', color: COL.green },
  ];
  blockFlow(ctx, 68, 592, 1464, 100, blocks, t, { gap: 30, speed: 0.34 });
  D.text(ctx, 'Eko iptali: hat hibriti / hoparlör-mikrofon kuplajı → adaptif filtre yankıyı modeller ve çıkarır; çift konuşmada güncelleme yavaşlatılır.', 68, 752, { size: 13.5, family: 'display', weight: 500, color: 'rgba(222,235,250,0.78)' });
  void u;
}

export function renderCh09(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
