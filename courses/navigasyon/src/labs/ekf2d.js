// Lab 05 — EKF Konum & Yönelim: 2B sabit hızlı 4 durumlu EKF, GNSS güncellemeleri ve kesinti, kovaryans elipsi
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum, makeGauss, strokeEllipse } from './common.js';
import { ekf2dPredict, ekf2dUpdate, posEllipse, ekf2dF } from './kalman-core.js';

const DT = 0.1, T_END = 60, STEPS = Math.round(T_END / DT);
const OUT_A = 22, OUT_B = 36;
const NOISE = (() => { const g = makeGauss(8675309); const a = []; for (let i = 0; i < 130; i++) a.push(g(0, 1)); return a; })();

// Gerçek yörünge (m): yumuşak dönüşlü S eğrisi
function truth(t) {
  const x = 140 * Math.sin(0.055 * t) + 35 * Math.sin(0.16 * t);
  const y = 95 * Math.sin(0.08 * t + 0.4) + 22 * Math.sin(0.13 * t - 0.5);
  const vx = 140 * 0.055 * Math.cos(0.055 * t) + 35 * 0.16 * Math.cos(0.16 * t);
  const vy = 95 * 0.08 * Math.cos(0.08 * t + 0.4) + 22 * 0.13 * Math.cos(0.13 * t - 0.5);
  return [x, y, vx, vy];
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Genişletilmiş Kalman filtresi konum laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-q', 'Süreç gürültüsü q', 0.05, 5, 0.05, 0.8, (v) => `${fmtNum(v, 2)} m²/s³`)}
      ${ctlSlider('r-r', 'GNSS konum gürültüsü σ', 0.5, 6, 0.25, 2, (v) => `${fmtNum(v, 2)} m`)}
      ${ctlToggle('t-out', 'GNSS kesintisi (22–36 s)', false, 'Kesinti boyunca yalnız tahmin')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-perr', l: 'Konum hatası', big: true }, { id: 'ro-verr', l: 'Hız hatası' }, { id: 'ro-trace', l: 'iz(P)' },
        { id: 'ro-axes', l: 'Elips a × b (1σ)' }, { id: 'ro-innov', l: 'Son yenilik |y|' },
        { id: 'ro-nis', l: 'Son NIS' }, { id: 'ro-upd', l: 'GNSS güncellemesi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { q: 0.8, sigma: 2, outage: false };
  bindRange(root, 'r-q', state, 'q', (v) => `${fmtNum(v, 2)} m²/s³`);
  bindRange(root, 'r-r', state, 'sigma', (v) => `${fmtNum(v, 2)} m`);
  bindToggle(root, 't-out', state, 'outage');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function simulate() {
    const R = [[state.sigma ** 2, 0], [0, state.sigma ** 2]];
    const tr0 = truth(0);
    let x = [tr0[0] + 6, tr0[1] - 5, tr0[2] + 1.2, tr0[3] - 0.8];
    let P = [[25, 0, 0, 0], [0, 25, 0, 0], [0, 0, 4, 0], [0, 0, 0, 4]];
    const snaps = [];
    const fixes = [];
    const updates = [];
    for (let k = 0; k <= STEPS; k++) {
      const t = k * DT;
      let xPre = x, PPre = P, updated = false, y = null, nis = null, z = null;
      if (k > 0) {
        const pr = ekf2dPredict(x, P, DT, state.q);
        x = pr.x; P = pr.P; xPre = x.slice(); PPre = P.map((r) => r.slice());
        if (k % 10 === 0) {
          const inOut = state.outage && t >= OUT_A && t <= OUT_B;
          if (!inOut) {
            const tr = truth(t);
            const slot = Math.round(t);
            z = [tr[0] + NOISE[slot * 2] * state.sigma, tr[1] + NOISE[slot * 2 + 1] * state.sigma];
            const up = ekf2dUpdate(x, P, z, R);
            x = up.x; P = up.P; updated = true; y = up.y; nis = up.nis;
            fixes.push({ k, t, z, tr: [tr[0], tr[1]] });
            updates.push({ k, t, z, xPre: xPre.slice(), y: y.slice(), nis });
          }
        }
      }
      snaps.push({
        t, x: x.slice(), P: P.map((r) => r.slice()), true: truth(t),
        xPre: xPre.slice(), PPre: PPre.map((r) => r.slice()), updated, y: y ? y.slice() : null, nis, z,
      });
    }
    return { snaps, fixes, updates };
  }
  let sim = simulate();
  for (const id of ['r-q', 'r-r', 't-out']) {
    const el = root.querySelector(`#${id}`);
    if (el) el.addEventListener(el.type === 'range' ? 'input' : 'click', () => { sim = simulate(); });
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#f472b6', '#5ad7e8');
    const accent = '#c084fc', accent2 = '#5ad7e8', gold = '#fbbf24', pink = '#f472b6', green = '#34d399', dim = 'rgba(206,222,244,.52)';
    const k = Math.min(STEPS, Math.floor(((t * 0.055 + 0.36) % 1) * STEPS));
    const S = sim.snaps[k];
    const errPos = Math.hypot(S.x[0] - S.true[0], S.x[1] - S.true[1]);
    const errVel = Math.hypot(S.x[2] - S.true[2], S.x[3] - S.true[3]);
    const trP = S.P[0][0] + S.P[1][1] + S.P[2][2] + S.P[3][3];
    const hdop = Math.sqrt(S.P[0][0] + S.P[1][1]);
    const ell = posEllipse(S.P);
    const lastUpd = [...sim.updates].reverse().find((u) => u.k <= k);
    const lastUpdRecent = lastUpd && (k - lastUpd.k) <= 10;
    ro('ro-perr', `${fmtNum(errPos, 2)} m`);
    ro('ro-verr', `${fmtNum(errVel, 2)} m/s`);
    ro('ro-trace', `${fmtNum(trP, 2)}`);
    ro('ro-axes', `${fmtNum(ell.a, 2)} × ${fmtNum(ell.b, 2)} m`);
    ro('ro-innov', S.y ? `${fmtNum(Math.hypot(S.y[0], S.y[1]), 2)} m` : '—');
    ro('ro-nis', S.nis != null ? fmtNum(S.nis, 2) : '—');
    ro('ro-upd', `${sim.updates.filter((u) => u.k <= k).length}`);

    // ============ SOL: HARİTA ============
    const L = { x: 18, y: 14, w: 812, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, '2B EKF — SABİT HIZLI MODEL + GNSS KONUM ÖLÇÜMÜ', L.x + 22, L.y + 28, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.05 });
    const mx0 = L.x + 40, my0 = L.y + 86, mw = L.w - 64, mh = 372;
    const scale = 1.38, ox = mx0 + mw / 2, oy = my0 + mh / 2;
    const px = (x) => ox + x * scale;
    const py = (y) => oy - y * scale;
    ctx.save();
    ctx.beginPath(); ctx.rect(mx0, my0, mw, mh); ctx.clip();
    // ızgara 50 m
    ctx.strokeStyle = 'rgba(255,255,255,.045)'; ctx.lineWidth = 1;
    for (let x = -250; x <= 250; x += 50) { ctx.beginPath(); ctx.moveTo(px(x), py(-150)); ctx.lineTo(px(x), py(150)); ctx.stroke(); }
    for (let y = -150; y <= 150; y += 50) { ctx.beginPath(); ctx.moveTo(px(-250), py(y)); ctx.lineTo(px(250), py(y)); ctx.stroke(); }
    // kesinti bölgesi
    if (state.outage) {
      const sb = sim.snaps.find((s) => s.t >= OUT_A), se = sim.snaps.find((s) => s.t >= OUT_B);
      if (sb && se) {
        ctx.strokeStyle = D.withAlpha(gold, 0.25); ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = sb.t * 10; i <= se.t * 10; i++) {
          const tr = sim.snaps[Math.round(i)].true;
          if (i === sb.t * 10) ctx.moveTo(px(tr[0]), py(tr[1])); else ctx.lineTo(px(tr[0]), py(tr[1]));
        }
        ctx.stroke();
      }
    }
    // gerçek yörünge
    const truePts = [];
    for (let i = 0; i <= STEPS; i += 5) { const tr = sim.snaps[i].true; truePts.push([px(tr[0]), py(tr[1])]); }
    D.polygon(ctx, truePts, { stroke: 'rgba(232,240,252,.34)', lw: 1.6, closed: false, dash: [5, 6] });
    // geçmiş kovaryans elipsleri (her 5 s)
    for (let i = 50; i <= k; i += 50) {
      const sn = sim.snaps[i];
      const e = posEllipse(sn.P);
      strokeEllipse(ctx, px(sn.x[0]), py(sn.x[1]), e.a * scale, e.b * scale, -e.angle, { stroke: D.withAlpha(accent, 0.42), fill: D.withAlpha(accent, 0.05), lw: 1.1 });
    }
    // GNSS ölçümleri
    sim.fixes.filter((f) => f.k <= k).forEach((f) => {
      D.circle(ctx, px(f.z[0]), py(f.z[1]), 2.7, { fill: D.withAlpha(accent2, 0.85) });
    });
    // EKF yörüngesi
    const estPts = [];
    for (let i = 0; i <= k; i += 2) estPts.push([px(sim.snaps[i].x[0]), py(sim.snaps[i].x[1])]);
    estPts.push([px(S.x[0]), py(S.x[1])]);
    if (estPts.length > 1) D.polygon(ctx, estPts, { stroke: accent, lw: 2.7, closed: false });
    // yenilik oku
    if (lastUpdRecent && lastUpd) {
      const fade = Math.max(0, 1 - (k - lastUpd.k) / 12);
      D.arrow(ctx, px(lastUpd.xPre[0]), py(lastUpd.xPre[1]), px(lastUpd.z[0]), py(lastUpd.z[1]), { color: D.withAlpha(gold, fade), lw: 2.2, head: 9 });
    }
    // öngörülen (P⁻) ve güncel (P) elips
    const ePre = posEllipse(S.PPre);
    strokeEllipse(ctx, px(S.xPre[0]), py(S.xPre[1]), ePre.a * scale, ePre.b * scale, -ePre.angle, { stroke: D.withAlpha(accent2, 0.6), lw: 1.3, dash: [4, 4] });
    strokeEllipse(ctx, px(S.x[0]), py(S.x[1]), ell.a * scale, ell.b * scale, -ell.angle, { stroke: accent, fill: D.withAlpha(accent, 0.16), lw: 2 });
    // 2σ dış çizgi
    strokeEllipse(ctx, px(S.x[0]), py(S.x[1]), ell.a * 2 * scale, ell.b * 2 * scale, -ell.angle, { stroke: D.withAlpha(accent, 0.32), lw: 1.1, dash: [2, 4] });
    // anlık noktalar
    D.circle(ctx, px(S.true[0]), py(S.true[1]), 5.2, { stroke: '#ffffff', lw: 1.8 });
    D.glowDot(ctx, px(S.x[0]), py(S.x[1]), 4.8, accent, 14, 1);
    ctx.restore();
    // panel çerçevesi ve eksenler
    ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 1.2; ctx.strokeRect(mx0, my0, mw, mh);
    // kuzey oku & ölçek
    D.arrow(ctx, L.x + 64, L.y + 126, L.x + 64, L.y + 96, { color: 'rgba(226,238,252,.72)', lw: 1.8, head: 8 });
    D.text(ctx, 'K', L.x + 64, L.y + 88, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(226,238,252,.72)', align: 'center' });
    D.line(ctx, L.x + 46, L.y + 434, L.x + 46 + 100 * scale, L.y + 434, { color: 'rgba(226,238,252,.7)', lw: 2 });
    D.text(ctx, '100 m', L.x + 46 + 50 * scale, L.y + 452, { size: 9.8, family: 'mono', color: 'rgba(226,238,252,.66)', align: 'center' });
    // kesinti etiketi
    if (state.outage && k * DT >= OUT_A && k * DT <= OUT_B) {
      D.tag(ctx, L.x + L.w - 22, my0 + 20, 'GNSS KESİNTİSİ — YALNIZ TAHMİN', { color: '#fde68a', bg: 'rgba(251,191,36,.12)', border: 'rgba(251,191,36,.35)', size: 9.8, align: 'right', upper: true, ls: 0.5, padX: 9, padY: 5, r: 7 });
    }
    // efsane
    const legY = L.y + 20;
    D.line(ctx, L.x + 450, legY, L.x + 470, legY, { color: 'rgba(232,240,252,.5)', lw: 1.6, dash: [4, 4] });
    D.text(ctx, 'gerçek', L.x + 476, legY + 4, { size: 9.6, family: 'mono', color: 'rgba(222,234,248,.72)' });
    D.line(ctx, L.x + 534, legY, L.x + 554, legY, { color: accent, lw: 2.6 });
    D.text(ctx, 'EKF', L.x + 560, legY + 4, { size: 9.6, family: 'mono', color: 'rgba(222,234,248,.72)' });
    D.circle(ctx, L.x + 602, legY, 2.8, { fill: accent2 });
    D.text(ctx, 'GNSS', L.x + 609, legY + 4, { size: 9.6, family: 'mono', color: 'rgba(222,234,248,.72)' });
    // durum çubuğu
    D.text(ctx, `t = ${fmtNum(k * DT, 1)} s   ·   x̂ = [${fmtNum(S.x[0], 1)}, ${fmtNum(S.x[1], 1)}, ${fmtNum(S.x[2], 1)}, ${fmtNum(S.x[3], 1)}]`, L.x + 22, L.y + 472, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,.7)' });

    // ============ SAĞ PANEL ============
    const R2 = { x: 846, y: 14, w: 416, h: 492 };
    D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KOVARYANS, HATA VE YENİLİK', R2.x + 22, R2.y + 28, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.05 });
    // hata grafiği
    let maxE = 4;
    for (let i = 0; i <= STEPS; i += 5) { const sn = sim.snaps[i]; maxE = Math.max(maxE, Math.hypot(sn.x[0] - sn.true[0], sn.x[1] - sn.true[1]), 2 * Math.sqrt(sn.P[0][0] + sn.P[1][1])); }
    const yE = Math.ceil(maxE / 5) * 5;
    const ex = R2.x + 46, ey = R2.y + 54, ew = R2.w - 74, eh = 98;
    const epx = (sec) => ex + (sec / T_END) * ew;
    const epy = (v) => ey + eh - (D.clamp(v, 0, yE) / yE) * eh;
    D.line(ctx, ex, ey + eh, ex + ew + 4, ey + eh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
    D.line(ctx, ex, ey - 4, ex, ey + eh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
    D.text(ctx, `${yE} m`, ex - 8, ey + 6, { size: 9.4, family: 'mono', color: dim, align: 'right' });
    D.text(ctx, '0', ex - 8, ey + eh + 3, { size: 9.4, family: 'mono', color: dim, align: 'right' });
    [0, 15, 30, 45, 60].forEach((s) => D.text(ctx, `${s}s`, epx(s), ey + eh + 16, { size: 9.4, family: 'mono', color: dim, align: s === 0 ? 'left' : s === 60 ? 'right' : 'center' }));
    // 2σ sınırı
    const bnd = [];
    for (let i = 0; i <= k; i += 5) bnd.push([epx(i * DT), epy(2 * Math.sqrt(sim.snaps[i].P[0][0] + sim.snaps[i].P[1][1]))]);
    if (bnd.length > 1) D.polygon(ctx, bnd, { stroke: D.withAlpha(accent2, 0.6), lw: 1.5, closed: false, dash: [4, 4] });
    // hata eğrisi
    if (k > 1) {
      const errs = [];
      for (let i = 0; i <= k; i += 3) { const sn = sim.snaps[i]; errs.push([epx(i * DT), epy(Math.hypot(sn.x[0] - sn.true[0], sn.x[1] - sn.true[1]))]); }
      errs.push([epx(k * DT), epy(errPos)]);
      D.polygon(ctx, errs, { stroke: pink, lw: 2.2, closed: false });
    }
    D.line(ctx, epx(k * DT), ey, epx(k * DT), ey + eh, { color: 'rgba(255,255,255,.16)', lw: 1 });
    D.glowDot(ctx, epx(k * DT), epy(errPos), 3.6, pink, 10, 1);
    D.text(ctx, '|konum hatası|', R2.x + R2.w - 26, R2.y + 62, { size: 9.2, family: 'mono', color: pink, align: 'right' });
    D.text(ctx, '2σ sınırı', R2.x + R2.w - 26, R2.y + 76, { size: 9.2, family: 'mono', color: D.withAlpha(accent2, 0.9), align: 'right' });
    // 4×4 P matrisi ısı haritası
    const hx = R2.x + 34, hy = R2.y + 198, cell = 34;
    D.text(ctx, 'P (4×4) kovaryans matrisi', hx, hy - 12, { size: 9.8, family: 'mono', weight: 600, color: accent, ls: 0.5 });
    const names = ['px', 'py', 'vx', 'vy'];
    names.forEach((nm, i) => {
      D.text(ctx, nm, hx + i * cell + cell / 2, hy + 4 * cell + 13, { size: 8.6, family: 'mono', color: dim, align: 'center' });
      D.text(ctx, nm, hx - 7, hy + i * cell + cell / 2 + 3, { size: 8.6, family: 'mono', color: dim, align: 'right' });
    });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const v = S.P[i][j];
      const mag = D.clamp((Math.log10(Math.abs(v) + 1e-4) + 2) / 4, 0, 1);
      const col = v >= 0 ? accent : accent2;
      ctx.save();
      ctx.fillStyle = D.withAlpha(col, 0.1 + mag * 0.58);
      ctx.fillRect(hx + j * cell + 1, hy + i * cell + 1, cell - 2, cell - 2);
      ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1; ctx.strokeRect(hx + j * cell + 1, hy + i * cell + 1, cell - 2, cell - 2);
      ctx.restore();
      const txt = Math.abs(v) >= 100 ? fmtNum(v, 0) : Math.abs(v) >= 10 ? fmtNum(v, 1) : Math.abs(v) >= 1 ? fmtNum(v, 2) : fmtNum(v, 3);
      D.text(ctx, txt, hx + j * cell + cell / 2, hy + i * cell + cell / 2 + 3, { size: 8.2, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
    }
    // sağ istatistik listesi
    const sx = R2.x + 200;
    const stats = [
      ['iz(P)', fmtNum(trP, 2)],
      ['√(Pxx+Pyy)', `${fmtNum(hdop, 2)} m`],
      ['σ_x · σ_y', `${fmtNum(Math.sqrt(S.P[0][0]), 2)} · ${fmtNum(Math.sqrt(S.P[1][1]), 2)} m`],
      ['elips a × b', `${fmtNum(ell.a, 2)} × ${fmtNum(ell.b, 2)} m`],
      ['açı', `${fmtNum((-ell.angle * 180) / Math.PI, 0)}°`],
    ];
    stats.forEach(([lb, val], i) => {
      const yy = hy + 8 + i * 27;
      D.text(ctx, lb, sx, yy, { size: 9.6, family: 'mono', color: dim });
      D.text(ctx, val, R2.x + R2.w - 26, yy, { size: 10.4, family: 'mono', weight: 600, color: '#f6f9fd', align: 'right' });
    });
    // yenilik geçmişi
    const iy = R2.y + 406, ix = R2.x + 36, iw = R2.w - 68, ih = 48;
    D.text(ctx, 'YENİLİK |y| (GNSS güncellemeleri)', ix, iy - 8, { size: 9.8, family: 'mono', weight: 600, color: gold, ls: 0.5 });
    const maxY = Math.max(1, ...sim.updates.map((u) => Math.hypot(u.y[0], u.y[1])));
    const updShown = sim.updates.filter((u) => u.k <= k);
    D.line(ctx, ix, iy + ih, ix + iw, iy + ih, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
    updShown.forEach((u, idx) => {
      const bx = ix + (u.k / STEPS) * iw;
      const bh = (Math.hypot(u.y[0], u.y[1]) / maxY) * ih;
      const recent = k - u.k <= 10;
      D.line(ctx, bx, iy + ih, bx, iy + ih - bh, { color: recent ? gold : D.withAlpha(gold, 0.45), lw: recent ? 2.6 : 1.7 });
    });
    D.line(ctx, ix + (k / STEPS) * iw, iy, ix + (k / STEPS) * iw, iy + ih, { color: 'rgba(255,255,255,.2)', lw: 1 });
    D.text(ctx, `son NIS = ${S.nis != null ? fmtNum(S.nis, 2) : '—'} (beklenen ≈ 2)`, ix + iw, iy + 6, { size: 9.2, family: 'mono', color: dim, align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
