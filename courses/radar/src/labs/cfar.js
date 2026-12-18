// Lab 05 — CFAR & Tespit: sabit eşik vs CA-CFAR, gürültü ve clutter bankı
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const L = 140;
const T1 = 34, T2 = 103, C0 = 82, C1 = 122;
const NOISE = (() => {
  const arr = [];
  for (let i = 0; i < L; i++) {
    const u = Math.min(0.9999, Math.max(1e-5, D.rand(17 + i * 1.37)));
    arr.push(-Math.log(1 - u)); // ortalaması ~1 üstel gürültü (kare kanun)
  }
  return arr;
})();
const logMap = (v, a, b) => a * Math.pow(b / a, v / 100);
const invLog = (val, a, b) => (Math.log(val / a) / Math.log(b / a)) * 100;

function compute(st) {
  const pfa = Math.pow(10, -st.pfaExp);
  const N = st.nRef; // toplam referans hücresi (yarısı sol, yarısı sağ)
  const G = 2; // koruma hücresi (her yan)
  const alpha = N * (Math.pow(pfa, -1 / N) - 1);
  const alphaFixed = 16 * (Math.pow(pfa, -1 / 16) - 1);
  const clutterFactor = st.clutter ? 10 : 1;
  const bg = (i) => (i >= C0 && i <= C1 ? clutterFactor : 1);
  const power = NOISE.map((n, i) => n * bg(i));
  const targetPow = Math.pow(10, st.snr / 10); // yerel ortalama gürültüye göre
  power[T1] += bg(T1) * targetPow;
  power[T2] += bg(T2) * targetPow;
  // Eşikler
  const cfarThr = new Array(L), fixedThr = new Array(L);
  for (let i = 0; i < L; i++) {
    let sum = 0;
    for (let k = 1 + G; k <= G + N / 2; k++) { sum += power[(i - k + L) % L]; sum += power[(i + k) % L]; }
    cfarThr[i] = alpha * (sum / N);
    fixedThr[i] = alphaFixed * 1; // nominal gürültü ortalaması 1 kabul edilir
  }
  const thrUsed = st.cfar ? cfarThr : fixedThr;
  const det = power.map((p, i) => p > thrUsed[i]);
  const trueDet = [T1, T2].filter((t) => det[t]).length;
  const fa = det.reduce((a, d, i) => a + (d && i !== T1 && i !== T2 ? 1 : 0), 0);
  const toDb = (p) => 10 * Math.log10(Math.max(1e-4, p));
  return { pfa, N, G, alpha, alphaFixed, alphaDb: 10 * Math.log10(alpha), alphaFixedDb: 10 * Math.log10(alphaFixed), power, cfarThr, fixedThr, thrUsed, det, trueDet, fa, toDb, bg, targetPow };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="CFAR ve tespit laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-snr', 'Hedef SNR’si (yerel gürültüye göre)', 4, 34, 1, 18, (v) => `${v} dB`)}
      ${ctlSeg('seg-pfa', 'Yanlış alarm olasılığı P_fa', [{ v: '4', l: '10⁻⁴' }, { v: '6', l: '10⁻⁶' }, { v: '8', l: '10⁻⁸' }], '6')}
      ${ctlSeg('seg-n', 'Referans hücre sayısı N', [{ v: '8', l: '8' }, { v: '16', l: '16' }, { v: '32', l: '32' }], '16')}
      ${ctlToggle('tg-cfar', 'CA-CFAR açık', true, 'Kapalıyken sabit eşik kullanılır')}
      ${ctlToggle('tg-clutter', 'Deniz clutter bankı', true, 'Sağdaki hücrelerde +10 dB yansıma bölgesi')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-alpha', l: 'Eşik çarpanı α' }, { id: 'ro-thr', l: 'Eşik' }, { id: 'ro-det', l: 'Doğru tespit (hedef)' }, { id: 'ro-fa', l: 'Yanlış alarm' }, { id: 'ro-note', l: 'Durum', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { snr: 18, pfaExp: 6, nRef: 16, cfar: true, clutter: true };
  bindRange(root, 'r-snr', state, 'snr', (v) => `${v} dB`);
  bindSeg(root, 'seg-pfa', state, 'pfaExp', () => {}, (v) => Number(v));
  bindSeg(root, 'seg-n', state, 'nRef', () => {}, (v) => Number(v));
  bindToggle(root, 'tg-cfar', state, 'cfar');
  bindToggle(root, 'tg-clutter', state, 'clutter');

  const roCache = {};
  const ro = (id, txt) => { if (roCache[id] !== txt) { roCache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#5ad7e8', '#6ee7a8');
    const A = '#5ad7e8', B = '#6ee7a8', amber = '#fbbf24', red = '#f87171', vi = '#a78bfa', green = '#6ee7a8', dim = 'rgba(212,226,246,0.6)';
    const c = compute(state);
    ro('ro-alpha', `${fmtNum(c.alpha, 2)} (${fmtNum(c.alphaDb, 1)} dB)`);
    ro('ro-thr', state.cfar ? 'yerel gürültüye göre uyarlanır' : `${fmtNum(c.alphaFixedDb, 1)} dB sabit (N=16)`);
    ro('ro-det', `${c.trueDet} / 2`);
    ro('ro-fa', `${c.fa}`);
    ro('ro-note', c.fa === 0 && c.trueDet === 2 ? 'Temiz tespit ✓' : c.fa > 4 ? 'Clutter altında yanlış alarm fırtınası!' : c.trueDet < 2 ? 'Hedef eşiğin altında kaldı' : 'Birkaç yanlış alarm var');

    // ================= ÜST: menzil profili =================
    const P = { x: 24, y: 18, w: 1232, h: 292 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'MENZİL PROFİLİ — güç (dB, gürültü ortalamasına göre)', P.x + 18, P.y + 24, { size: 10.6, family: 'mono', weight: 600, color: A, ls: 1.1 });
    // legend
    const leg = state.cfar ? [['CFAR eşiği', A], ['tespit', green], ['yanlış alarm', red], ['hedef', B]] : [['sabit eşik', amber], ['tespit', green], ['yanlış alarm', red], ['hedef', B]];
    let lgx = P.x + P.w - 18;
    [...leg].reverse().forEach(([l, col]) => { D.circle(ctx, lgx - 6, P.y + 21, 4, { fill: col }); const w = D.measureText(ctx, l, { size: 10.5, family: 'mono' }).width; D.text(ctx, l, lgx - 16, P.y + 25, { size: 10.5, family: 'mono', color: dim, align: 'right' }); lgx -= w + 46; });
    const ax = P.x + 58, ay = P.y + 48, aw = P.w - 90, ah = P.h - 80;
    const yMin = -5, yMax = 40;
    const xPix = (i) => ax + ((i + 0.5) / L) * aw;
    const yPix = (db) => ay + ah - D.clamp((db - yMin) / (yMax - yMin), 0, 1) * ah;
    // clutter bölgesi
    if (state.clutter) {
      ctx.save(); ctx.fillStyle = D.withAlpha(amber, 0.08); ctx.fillRect(xPix(C0 - 0.5), ay, xPix(C1 + 0.5) - xPix(C0 - 0.5), ah);
      D.text(ctx, 'deniz clutter bankı (+10 dB)', (xPix(C0) + xPix(C1)) / 2, ay + 14, { size: 10.5, family: 'mono', color: amber, align: 'center' }); ctx.restore();
    }
    // ızgara
    for (let db = -5; db <= 40; db += 5) {
      const yy = yPix(db);
      D.line(ctx, ax, yy, ax + aw, yy, { color: db === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.055)', lw: 1 });
      if (db % 10 === 0) D.text(ctx, `${db}`, ax - 8, yy + 4, { size: 10, family: 'mono', color: dim, align: 'right' });
    }
    D.text(ctx, 'dB', ax - 8, ay - 6, { size: 10, family: 'mono', color: dim, align: 'right' });
    for (let i = 0; i <= L; i += 20) { D.text(ctx, String(i), xPix(i - 0.5), ay + ah + 18, { size: 10, family: 'mono', color: dim, align: 'center' }); D.line(ctx, xPix(i - 0.5), ay + ah, xPix(i - 0.5), ay + ah + 4, { color: 'rgba(255,255,255,0.2)', lw: 1 }); }
    D.text(ctx, 'menzil hücresi', ax + aw, ay + ah + 32, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.46)', align: 'right' });
    // Sinyal çubukları (stem)
    for (let i = 0; i < L; i++) {
      const db = c.toDb(c.power[i]);
      const x = xPix(i), y = yPix(db);
      const isTarget = i === T1 || i === T2;
      const isDet = c.det[i];
      const col = isTarget ? B : isDet ? red : 'rgba(120,170,205,0.55)';
      D.line(ctx, x, yPix(yMin), x, y, { color: col, lw: isTarget || isDet ? 2.4 : 1.4, alpha: isTarget ? 1 : isDet ? 0.95 : 0.75 });
      if (isTarget) { D.glowDot(ctx, x, y, 3.6, B, 12, 1); D.text(ctx, i === T1 ? 'Hedef 1' : 'Hedef 2', x, y - 12, { size: 10, family: 'mono', weight: 700, color: B, align: 'center' }); }
      else if (isDet) D.circle(ctx, x, y - 10, 4.5, { fill: red });
    }
    // Eşik çizgisi
    ctx.save(); ctx.beginPath();
    for (let i = 0; i < L; i++) {
      const db = c.toDb(c.thrUsed[i]);
      const x = xPix(i), y = yPix(db);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = state.cfar ? A : amber; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; if (state.cfar) { ctx.shadowColor = A; ctx.shadowBlur = 12; } else ctx.setLineDash([7, 5]); ctx.stroke(); ctx.restore();
    D.text(ctx, state.cfar ? `CFAR eşiği (α=${fmtNum(c.alpha, 1)} · ${fmtNum(c.alphaDb, 1)} dB)` : `sabit eşik (${fmtNum(c.alphaFixedDb, 1)} dB, N=16)`, ax + 8, yPix(state.cfar ? c.toDb(c.cfarThr[T1]) : c.alphaFixedDb) - 8, { size: 10.5, family: 'mono', weight: 600, color: state.cfar ? A : amber });

    // ================= ALT SOL: CFAR penceresi =================
    const W = { x: 24, y: 326, w: 768, h: 176 };
    D.panel(ctx, W.x, W.y, W.w, W.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'CA-CFAR PENCERESİ (test hücresi 34 civarı)', W.x + 18, W.y + 24, { size: 10.6, family: 'mono', weight: 600, color: vi, ls: 1.1 });
    const Nn = state.nRef; const cellsTotal = 2 * Nn + 5; // [ref N/2][guard 2][test][guard 2][ref N/2]
    const ccw = Math.min(26, (W.w - 60) / cellsTotal);
    const cx0 = W.x + 30, cy0 = W.y + 48, chh = 44;
    for (let k = 0; k < cellsTotal; k++) {
      const off = k - Math.floor(cellsTotal / 2);
      const idx = (T1 + off + L) % L;
      const isTest = off === 0;
      const isGuard = Math.abs(off) === 1 || Math.abs(off) === 2;
      const isRef = !isTest && !isGuard;
      const col = isTest ? green : isGuard ? red : A;
      const x = cx0 + k * ccw;
      D.roundRect(ctx, x + 1, cy0, ccw - 2, chh, 4); ctx.fillStyle = D.withAlpha(col, isTest ? 0.3 : isRef ? 0.14 : 0.07); ctx.fill();
      ctx.strokeStyle = D.withAlpha(col, isTest ? 0.9 : 0.45); ctx.lineWidth = isTest ? 1.8 : 1; ctx.stroke();
      const val = c.toDb(c.power[idx]);
      const bh = D.clamp((val - yMin) / (yMax - yMin), 0, 1) * (chh - 8);
      D.roundRect(ctx, x + ccw * 0.3, cy0 + chh - 3 - bh, ccw * 0.4, Math.max(2, bh), 2); ctx.fillStyle = D.withAlpha(col, 0.8); ctx.fill();
    }
    D.text(ctx, `Referans hücreleri (N=${Nn})`, cx0 + 2, cy0 + chh + 18, { size: 10, family: 'mono', color: A });
    D.text(ctx, `Koruma (G=2)`, cx0 + (Nn / 2) * ccw + 2, cy0 + chh + 18, { size: 10, family: 'mono', color: red });
    D.text(ctx, `Test`, cx0 + Math.floor(cellsTotal / 2) * ccw + ccw / 2, cy0 + chh + 34, { size: 10, family: 'mono', color: green, align: 'center', weight: 700 });
    D.text(ctx, 'α = N·(P_fa^(−1/N) − 1)', W.x + 18, W.y + W.h - 26, { size: 14, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `= ${Nn}·(10^(${-state.pfaExp}/${Nn}) − 1) = ${fmtNum(c.alpha, 2)} (${fmtNum(c.alphaDb, 1)} dB)`, W.x + 244, W.y + W.h - 26, { size: 12, family: 'mono', color: 'rgba(220,234,250,0.78)' });
    D.text(ctx, 'Koruma hücreleri hedefin kendi enerjisinin referans ortalamasına sızmasını engeller.', W.x + 18, W.y + W.h - 8, { size: 10.2, body: undefined, family: 'body', color: 'rgba(205,222,244,0.5)' });

    // ================= ALT SAĞ: özet / karşılaştırma =================
    const Q = { x: 810, y: 326, w: 446, h: 176 };
    D.panel(ctx, Q.x, Q.y, Q.w, Q.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'KARAR KARTLARI', Q.x + 18, Q.y + 24, { size: 10.6, family: 'mono', weight: 600, color: B, ls: 1.1 });
    const cards = [
      { l: 'Eşik çarpanı α', v: `${fmtNum(c.alpha, 1)}× (${fmtNum(c.alphaDb, 1)} dB)`, c: state.cfar ? A : amber },
      { l: 'Tespit / yanlış alarm', v: `${c.trueDet}/2 hedef · ${c.fa} FA`, c: c.fa > 4 ? red : c.trueDet < 2 ? amber : green },
      { l: 'P_fa (tasarım)', v: `10⁻${state.pfaExp}`, c: vi },
      { l: 'Pencere', v: `N=${state.nRef}, G=2`, c: dim },
    ];
    cards.forEach((cd, i) => {
      const x = Q.x + 16 + (i % 2) * ((Q.w - 44) / 2 + 8), y = Q.y + 40 + Math.floor(i / 2) * 60, cw = (Q.w - 44) / 2, ch = 52;
      D.panel(ctx, x, y, cw, ch, { fill: 'rgba(7,13,24,0.65)', stroke: D.withAlpha(cd.c, 0.22), r: 10 });
      D.text(ctx, cd.l, x + 10, y + 17, { size: 9.4, family: 'mono', color: 'rgba(205,222,244,0.56)' });
      D.text(ctx, cd.v, x + 10, y + 40, { size: 14.5, family: 'mono', weight: 600, color: cd.c });
    });
    D.text(ctx, state.cfar ? 'CFAR eşiği komşulardan kestirir; gürültü/clutter değişse bile P_fa sabit kalır.' : 'Sabit eşik nominal gürültüye göre kurulur; ortam değişince yanlış alarm patlar.', Q.x + 16, Q.y + Q.h - 10, { size: 10.2, family: 'body', color: 'rgba(205,222,244,0.55)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
