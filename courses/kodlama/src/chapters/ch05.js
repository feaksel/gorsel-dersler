// Bölüm 05 — Evrişimli Kodlar ve Viterbi (5 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, berChart, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { convEncode, buildTrellis, viterbiDecode } from '../labs/cores/conv.js';
import { simulateScheme } from '../labs/cores/ber.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8';

const MSG5 = [1, 0, 1, 1, 0, 1, 0, 0];
const ENC5 = convEncode(MSG5, 3, 0o7, 0o5, { terminate: false });

// Sahne 4 için temsili gerçek Viterbi benzetimi (bir kez hesaplanır)
let berCache = null;
function getViterbiBer() {
  if (berCache) return berCache;
  const dbs = [2, 3, 4, 5, 6];
  const soft = dbs.map((db) => { const r = simulateScheme('conv-soft', db, 9000, 31 + db); return [db, r.errors > 0 ? r.ber : 1 / (r.bits * 3)]; });
  const hard = dbs.map((db) => { const r = simulateScheme('conv-hard', db, 9000, 47 + db); return [db, r.errors > 0 ? r.ber : 1 / (r.bits * 3)]; });
  berCache = { soft, hard };
  return berCache;
}

// ---------- Sahne 1: Hafızalı Kodlayıcı ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Hafızalı Kodlayıcı', 'K = 3, oran 1/2, G₁ = 7₈ (111), G₂ = 5₈ (101): her giriş biti 2 çıkış üretir, hafıza son 2 biti tutar.');
  const step = Math.floor((t * 0.7) % MSG5.length);
  const L = { x: 52, y: 170, w: 1006, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KAYDIRMALI YAZMAÇLI KODLAYICI — ADIM ADIM', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, `t = ${step} · girdi u[${step}] = ${MSG5[step]}`, L.x + L.w - 24, L.y + 32, { size: 12, family: 'mono', weight: 600, color: AM, align: 'right' });
  // girdi şeridi
  text(ctx, 'GİRDİ u (8 bit)', L.x + 44, L.y + 78, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  const inCells = bitRow(ctx, L.x + 44, L.y + 94, MSG5, { cell: 48, gap: 12, color: a, size: 22, r: 11, active: step, activeColor: AM, glow: 8 });
  // bellek kutuları (son 2 bit: u[t-1], u[t-2])
  const rx = L.x + 690, ry = L.y + 86;
  const prev1 = step > 0 ? MSG5[step - 1] : 0;
  const prev2 = step > 1 ? MSG5[step - 2] : 0;
  text(ctx, 'BELLEK  [ u[t−1] | u[t−2] ]', rx, ry - 14, { size: 11, family: 'mono', weight: 600, color: b, ls: 0.8 });
  [prev1, prev2].forEach((v, i) => {
    const x = rx + 10 + i * 66;
    bitCell(ctx, x, ry, 54, 54, v, { color: b, size: 24, r: 13, glow: 10, fill: withAlpha(b, 0.14) });
    text(ctx, i === 0 ? 's₁' : 's₂', x + 27, ry + 72, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });
  });
  // kablolama: u ve bellekten iki XOR'a
  const curX = inCells[step].x, curY = inCells[step].y;
  const inputs = [
    { x: curX, y: curY, v: MSG5[step], lb: 'u' },
    { x: rx + 37, y: ry + 27, v: prev1, lb: 's₁' },
    { x: rx + 103, y: ry + 27, v: prev2, lb: 's₂' },
  ];
  const xor1 = { x: L.x + 250, y: L.y + 232 }, xor2 = { x: L.x + 500, y: L.y + 232 };
  // g1=111: u,s1,s2 → xor1 ; g2=101: u,s2 → xor2
  const links = [
    [inputs[0], xor1, true], [inputs[1], xor1, false], [inputs[2], xor1, false],
    [inputs[0], xor2, true], [inputs[2], xor2, false],
  ];
  links.forEach(([inp, target, on], li) => {
    ctx.save();
    ctx.strokeStyle = withAlpha(on ? a : (li === 1 ? b : VI), on ? 0.45 : 0.22); ctx.lineWidth = on ? 2 : 1.5; ctx.setLineDash(on ? [6, 5] : [3, 5]);
    ctx.beginPath(); ctx.moveTo(inp.x, inp.y + 26);
    ctx.bezierCurveTo(inp.x, inp.y + 95, target.x - (on ? 60 : 0), target.y - 80, target.x, target.y);
    ctx.stroke(); ctx.restore();
    flowDots(ctx, (s) => {
      const m = 1 - s;
      const c1x = inp.x, c1y = inp.y + 95, c2x = target.x - (on ? 60 : 0), c2y = target.y - 80;
      return [m * m * m * inp.x + 3 * m * m * s * c1x + 3 * m * s * s * c2x + s * s * s * target.x,
        m * m * m * (inp.y + 26) + 3 * m * m * s * c1y + 3 * m * s * s * c2y + s * s * s * target.y];
    }, t, { count: on ? 2 : 1, speed: 0.4, color: on ? AM : b, r: 2.2, alpha: on ? 0.85 : 0.35, offset: li * 0.17 });
  });
  // XOR düğümleri
  const outNow = [ENC5.coded[2 * step], ENC5.coded[2 * step + 1]];
  [{ ...xor1, g: 'g₁ = 7₈ = 111', taps: 'u ⊕ s₁ ⊕ s₂', out: outNow[0], col: a }, { ...xor2, g: 'g₂ = 5₈ = 101', taps: 'u ⊕ s₂', out: outNow[1], col: VI }].forEach((xr, i) => {
    // giriş bağlantı uçları
    D.circle(ctx, xr.x, xr.y, 26, { fill: 'rgba(8,15,27,0.95)', stroke: withAlpha(xr.col, 0.8), lw: 2 });
    text(ctx, '+', xr.x, xr.y + 2, { size: 26, family: 'mono', weight: 600, color: xr.col, align: 'center', baseline: 'middle' });
    text(ctx, xr.g, xr.x, xr.y + 50, { size: 11, family: 'mono', weight: 600, color: xr.col, align: 'center' });
    text(ctx, xr.taps, xr.x, xr.y + 68, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
    D.arrow(ctx, xr.x + 28, xr.y, xr.x + 84, xr.y, { color: xr.col, lw: 2, head: 9 });
    bitCell(ctx, xr.x + 92, xr.y - 20, 40, 40, xr.out, { color: xr.col, size: 19, r: 10, glow: 12, fill: withAlpha(xr.col, 0.18) });
  });
  // çıkış şeridi
  const oy = L.y + 350;
  text(ctx, 'KOD ÇIKIŞI v = [ v₁(0), v₂(0), v₁(1), v₂(1), … ] — 16 bit', L.x + 44, oy - 12, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, L.x + 44, oy + 6, ENC5.coded, { cell: 46, gap: 8, color: a, size: 20, r: 10, active: 2 * step, glow: 10 });
  ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.8); ctx.lineWidth = 2; D.roundRect(ctx, L.x + 44 + (2 * step) * 54 - 4, oy + 2, 46 * 2 + 8 + 8, 54, 12); ctx.stroke(); ctx.restore();
  text(ctx, 't bloğu', L.x + 44 + (2 * step) * 54 + 50, oy + 76, { size: 10.4, family: 'mono', weight: 600, color: AM, align: 'center' });
  // alt kartlar
  D.roundRect(ctx, L.x + 44, L.y + 452, L.w - 88, 98, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Her saat vuruşu: yeni bit belleğe girer, en eski bit düşer; çıkışlar giriş ve belleğin doğrusal birleşimidir.', L.x + 62, L.y + 480, { size: 12.6, family: 'body', color: 'rgba(220,232,248,0.78)' });
  text(ctx, `Örnek: u[0..3] = ${MSG5.slice(0, 4).join('')} → v = ${ENC5.coded.slice(0, 8).join('')} · bellek durumları: ${ENC5.states.slice(0, 5).map((st) => st.toString(2).padStart(2, '0')).join(' → ')}`, L.x + 62, L.y + 512, { size: 12, family: 'mono', weight: 600, color: withAlpha(a, 0.9) });

  // Sağ panel: polinomlar ve d_free karşılaştırması
  const R = { x: 1078, y: 170, w: 470, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ÜRETİCİ POLİNOMLAR VE SERBEST MESAFE', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  text(ctx, 'g₁(D) = 1 + D + D² = 111₂ = 7₈', R.x + 24, R.y + 68, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'g₂(D) = 1 + D²      = 101₂ = 5₈', R.x + 24, R.y + 94, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'kısıt uzunluğu K = 3 · bellek m = K−1 = 2', R.x + 24, R.y + 124, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  const cards = [
    ['K = 3', '(7, 5)₈', '4 durum', 'd_free = 5', a],
    ['K = 5', '(23, 35)₈', '16 durum', 'd_free = 7', b],
    ['K = 7', '(171, 133)₈', '64 durum', 'd_free = 10', AM],
  ];
  cards.forEach(([k, g, st, df, c], i) => {
    const y = R.y + 154 + i * 94;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 82, 13); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.28); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 40, y + 30, { size: 19, family: 'display', weight: 600, color: c });
    text(ctx, g, R.x + 40, y + 56, { size: 13.4, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, st, R.x + R.w - 40, y + 30, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.68)', align: 'right' });
    text(ctx, df, R.x + R.w - 40, y + 58, { size: 13, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  // küçük iz
  D.roundRect(ctx, R.x + 24, R.y + 444, R.w - 48, 108, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'BELLEK = KANAL HAFIZASI', R.x + 40, R.y + 470, { size: 10.4, family: 'mono', weight: 600, color: AM, ls: 1.05 });
  text(ctx, 'K büyüdükçe serbest mesafe artar, düzeltme güçlenir;', R.x + 40, R.y + 496, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.72)' });
  text(ctx, 'bedeli çözücüde 2^(K−1) durum ve hesap yükü olur.', R.x + 40, R.y + 518, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.72)' });
  text(ctx, 'Turbo, LDPC ve Polar bile bu hafıza kavramından beslendi.', R.x + 40, R.y + 540, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.56)' });
}

// ---------- Sahne 2: Kafes (Trellis) Diyagramı ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kafes (Trellis) Diyagramı', 'Zaman içinde açılan durum makinesi. İki yolun ayrılıp birleştiği en hafif döngü serbest mesafeyi verir: d_free = 5.');
  const { S, trans } = buildTrellis(3, 0o7, 0o5);
  const L = { x: 52, y: 170, w: 1496, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KAFES: 4 DURUM × 7 ADIM — ayrışan iki yol ve 11 10 11 döngüsü', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const dF = 5;
  const steps = 7, gx0 = L.x + 92, gx1 = L.x + L.w - 60, gy0 = L.y + 74, gy1 = L.y + 470;
  const rowY = (s) => gy1 - (s / 3) * (gy1 - gy0);
  const stageW = (gx1 - gx0) / steps;
  // ızgara
  for (let k = 0; k <= steps; k++) {
    const x = gx0 + k * stageW;
    D.line(ctx, x, gy0 - 10, x, gy1 + 14, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, `t${k}`, x, gy1 + 34, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
  }
  [0, 1, 2, 3].forEach((s) => text(ctx, s.toString(2).padStart(2, '0'), gx0 - 26, rowY(s), { size: 12.4, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.7)', align: 'right', baseline: 'middle' }));
  text(ctx, 'durum', gx0 - 26, gy0 - 22, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.45)', align: 'right' });
  // d_free'yi veren yol: 00 --1--> 10 --0--> 01 --0--> 00, çıkışlar 11 10 11 (ağırlık 5)
  const pathStates = [0, 2, 1, 0];
  const pathInputs = [1, 0, 0];
  const pathOuts = ['11', '10', '11'];
  const activeK = Math.floor((t * 0.55) % 6);
  // tüm geçişler
  for (let k = 0; k < steps; k++) {
    const x0 = gx0 + k * stageW, x1 = gx0 + (k + 1) * stageW;
    for (let s = 0; s < S; s++) {
      for (let ui = 0; ui < 2; ui++) {
        const tr = trans[s][ui];
        const isPath = k < 3 && s === pathStates[k] && ui === pathInputs[k];
        const on = k === activeK && k < 3;
        ctx.save();
        ctx.strokeStyle = isPath ? withAlpha(a, on ? 1 : 0.68) : withAlpha(b, on ? 0.3 : 0.12);
        ctx.lineWidth = isPath ? 3 : 1.1;
        if (isPath) { ctx.shadowColor = a; ctx.shadowBlur = on ? 14 : 6; }
        ctx.beginPath(); ctx.moveTo(x0, rowY(s));
        ctx.bezierCurveTo(x0 + stageW * 0.42, rowY(s), x1 - stageW * 0.42, rowY(tr.next), x1, rowY(tr.next));
        ctx.stroke(); ctx.restore();
        // dal etiketi (ilk 3 adımda tüm, sonra sadece seçili)
        if (k < 3) {
          const mx = x0 + stageW * 0.5, my = (rowY(s) + rowY(tr.next)) / 2 + (tr.next === s ? (ui ? -6 : 6) : (ui ? 12 : -12));
          text(ctx, tr.out.join(''), mx, my, { size: 9.4, family: 'mono', weight: isPath ? 700 : 500, color: isPath ? a : 'rgba(214,228,246,0.46)', align: 'center' });
        }
      }
    }
  }
  // düğümler
  for (let k = 0; k <= steps; k++) {
    for (let s = 0; s < S; s++) {
      const isPath = k < 4 && s === pathStates[k];
      D.circle(ctx, gx0 + k * stageW, rowY(s), isPath ? 7 : 5, { fill: isPath ? a : 'rgba(8,15,27,0.95)', stroke: isPath ? '#fff' : withAlpha(b, 0.55), lw: isPath ? 1.8 : 1.3 });
    }
  }
  // d_free vurgusu
  const hx = gx0 + stageW * 3;
  text(ctx, 'ayrıl • birleş', hx, rowY(0) - 24, { size: 11.4, family: 'mono', weight: 600, color: AM, align: 'center' });
  text(ctx, 'u = 1 0 0  →  çıkış 11 10 11 (ağırlık 5)', gx0 + stageW * 1.5, rowY(2) + 44, { size: 12.4, family: 'mono', weight: 600, color: a, align: 'center' });
  // özet kartları alt
  const cards = [
    ['DURUMLAR', '2^(K−1) = 4', 'K=7 için 64', b],
    ['SERBEST MESAFE', 'd_free = 5', 'K=7 (171,133): 10', a],
    ['KATILANMA', '2^(K−1) ≈ K·2^K', 'Viterbi tarihsel hızlandırıcı', AM],
  ];
  cards.forEach(([k, v, sub, c], i) => {
    const x = L.x + L.w - 690 + i * 226, y = L.y + 512;
    D.roundRect(ctx, x, y, 214, 44, 10); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 12, y + 17, { size: 8.8, family: 'mono', weight: 600, color: withAlpha(c, 0.85), ls: 0.8 });
    text(ctx, `${v} · ${sub}`, x + 12, y + 34, { size: 10.6, family: 'mono', color: 'rgba(232,240,252,0.86)' });
  });
  flowDots(ctx, (s) => [gx0 + s * 3 * stageW, rowY(0) - 10 - Math.sin(s * Math.PI) * 70], t, { count: 3, speed: 0.2, color: AM, r: 2.4 });
}

// ---------- Sahne 3: Viterbi Algoritması ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Viterbi Algoritması (1967)', 'Her katmanda her duruma yalnızca en iyi yol kalır: topla, karşılaştır, seç. Üstel arama, doğrusal hale gelir.');
  const msg = [1, 0, 1, 1, 0, 1];
  const { coded } = convEncode(msg, 3, 0o7, 0o5, { terminate: true });
  // gerçek bir hata enjekte et (2. kod biti)
  const rx = coded.slice(); rx[1] ^= 1; rx[6] ^= 1;
  const dec = viterbiDecode(rx, 3, 0o7, 0o5, { terminated: true, hard: true });
  const L = { x: 52, y: 170, w: 1030, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'VİTERBİ — TOPLA · KARŞILAŞTIR · SEÇ (ACS)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, 'gönderilen u = 101101 · kuyruk 00 · alınan 2 bit bozuk', L.x + L.w - 24, L.y + 32, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
  const Ls = dec.bits.length; // 8 info+tail
  const S = 4, gx0 = L.x + 96, gx1 = L.x + L.w - 44, gy0 = L.y + 96, gy1 = L.y + 422;
  const stageW = (gx1 - gx0) / Ls;
  const rowY = (s) => gy1 - (s / 3) * (gy1 - gy0);
  const TR = buildTrellis(3, 0o7, 0o5);
  const curStage = Math.floor((t * 0.75) % Ls);
  // ızgara
  for (let k = 0; k <= Ls; k++) {
    const x = gx0 + k * stageW;
    D.line(ctx, x, gy0 - 8, x, gy1 + 12, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    if (k % 1 === 0) text(ctx, String(k), x, gy1 + 30, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.46)', align: 'center' });
  }
  [0, 1, 2, 3].forEach((s) => text(ctx, s.toString(2).padStart(2, '0'), gx0 - 22, rowY(s), { size: 11.6, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.68)', align: 'right', baseline: 'middle' }));
  // tüm dallar (seçilenler kalın)
  for (let k = 0; k < Ls; k++) {
    const x0 = gx0 + k * stageW, x1 = gx0 + (k + 1) * stageW;
    const surv = dec.steps[k].survivors;
    for (let s = 0; s < S; s++) {
      for (let ui = 0; ui < 2; ui++) {
        const tr = TR.trans[s][ui];
        const picked = surv[tr.next] && surv[tr.next].prev === s && surv[tr.next].u === ui;
        const best = dec.bestPath[k] === s && dec.bestPath[k + 1] === tr.next && dec.bits[k] === ui;
        const on = k === curStage;
        ctx.save();
        ctx.strokeStyle = best ? withAlpha(a, on ? 1 : 0.72) : picked ? withAlpha(b, on ? 0.65 : 0.24) : withAlpha(b, on ? 0.18 : 0.07);
        ctx.lineWidth = best ? 3 : picked ? 1.7 : 0.9;
        if (best && on) { ctx.shadowColor = a; ctx.shadowBlur = 12; }
        ctx.beginPath(); ctx.moveTo(x0, rowY(s)); ctx.bezierCurveTo(x0 + stageW * 0.42, rowY(s), x1 - stageW * 0.42, rowY(tr.next), x1, rowY(tr.next)); ctx.stroke(); ctx.restore();
      }
    }
    // düğümler + ölçütler
    for (let s = 0; s < S; s++) {
      const m = dec.steps[k].metrics[s];
      const on = k === curStage;
      const isBest = dec.bestPath[k] === s;
      D.circle(ctx, x0, rowY(s), on ? 7 : 4.6, { fill: isBest ? a : (on ? withAlpha(b, 0.9) : 'rgba(8,15,27,0.95)'), stroke: isBest ? '#fff' : withAlpha(b, 0.5), lw: 1.3 });
      if (Number.isFinite(m) && m < 100) text(ctx, String(m), x0 + 6, rowY(s) - 9, { size: 9.4, family: 'mono', weight: on ? 600 : 500, color: on ? '#f4f9fe' : 'rgba(206,222,244,0.55)' });
    }
  }
  // son düğüm
  D.circle(ctx, gx1, rowY(0), 6.5, { fill: a, stroke: '#fff', lw: 1.5 });
  // geri izleme oku
  const p = (t * 0.5) % 1;
  flowDots(ctx, (s) => { const idx = Math.min(Ls, Math.floor(s * Ls)); const k1 = dec.bestPath[idx]; const x = gx0 + idx * stageW; return [x, rowY(k1)]; }, t, { count: 5, speed: 0.24, color: AM, r: 2.6 });
  // alınan kod bitleri
  text(ctx, 'Alınan çift kod bitleri (bozuklar kırmızı):', L.x + 40, L.y + 456, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, L.x + 40, L.y + 470, rx, { cell: 26, gap: 5, color: b, error: new Set(rx.map((v, i) => (v !== coded[i] ? i : -1)).filter((i) => i >= 0)), size: 13, r: 6 });
  text(ctx, 'Her katman: 4 durum × 2 aday = 8 dal ölçütü; yalnız 4 hayatta kalır.', L.x + 40, L.y + 528, { size: 12, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: çözüm
  const R = { x: 1102, y: 170, w: 446, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ML DİZİ ÇÖZÜMÜ — GERİ İZLEME', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  text(ctx, 'Gönderilen mesaj', R.x + 24, R.y + 68, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.56)' });
  bitRow(ctx, R.x + 24, R.y + 80, msg, { cell: 34, gap: 6, color: a, size: 16, r: 8 });
  text(ctx, 'Viterbi çıktısı (ilk 6)', R.x + 24, R.y + 136, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.56)' });
  const decMsg = dec.bits.slice(0, 6);
  const errs = new Set(); decMsg.forEach((v, i) => { if (v !== msg[i]) errs.add(i); });
  bitRow(ctx, R.x + 24, R.y + 148, decMsg, { cell: 34, gap: 6, color: a, size: 16, r: 8, error: errs });
  text(ctx, errs.size ? `${errs.size} hata` : 'Kusursuz çözüm ✓', R.x + 24, R.y + 206, { size: 14, family: 'mono', weight: 600, color: errs.size ? RO : a });
  D.line(ctx, R.x + 24, R.y + 228, R.x + R.w - 24, R.y + 228, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  const facts = [
    ['Arama', 'Naif 2ᴸ yol → Viterbi 2^(K−1)·L'],
    ['Karmaşıklık', 'Durum sayısıyla doğrusal: O(2ᴷ)'],
    ['Çıkış', 'En olası (ML) girdi dizisi'],
    ['Kuyruk', 'K−1 sıfır bit → bilinen 00 son durum'],
    ['Gecikme', 'Geri izleme için tüm çerçeve/derinlik'],
  ];
  facts.forEach(([k, v], i) => {
    const y = R.y + 252 + i * 48;
    text(ctx, k, R.x + 24, y, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(AM, 0.85), ls: 0.6 });
    text(ctx, v, R.x + 24, y + 19, { size: 12, family: 'body', color: 'rgba(216,229,245,0.76)' });
  });
  D.roundRect(ctx, R.x + 24, R.y + 498, R.w - 48, 56, 12); ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Add–Compare–Select: donanımda paralel çalışır', R.x + 38, R.y + 524, { size: 11.8, family: 'mono', weight: 600, color: a });
  text(ctx, 'Viterbi, 1967’de bu algoritmayı yayımladı.', R.x + 38, R.y + 542, { size: 10.8, family: 'body', color: 'rgba(214,228,246,0.62)' });
}

// ---------- Sahne 4: Sert Karar vs Yumuşak Karar ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sert Karar ve Yumuşak Karar', 'Sert karar biti 0/1’e yuvarlar; yumuşak karar güveni (LLR) korur. Viterbi’de ~2 dB kod kazancı.');
  const am = '#fbbf24', ro = '#fb7185', vi = '#a78bfa';
  // Sol panel: karar bölgesi
  const L = { x: 52, y: 170, w: 700, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BPSK ALICISI — YUMUŞAK DEĞERDEN KARARA', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // y ekseni: rx = +1 (bit 0), -1 (bit 1)
  const gx0 = L.x + 70, gx1 = L.x + L.w - 40, gy0 = L.y + 84, gy1 = L.y + 340;
  const mapY = (v) => (gy1 + gy0) / 2 - (v / 1.9) * ((gy1 - gy0) / 2);
  // +1 / -1 referans çizgileri
  [[1, '+1 → bit 0', a], [-1, '−1 → bit 1', ro], [0, '0 → karar eşiği (güven sıfır)', 'rgba(255,255,255,0.3)']].forEach(([v, lb, c]) => {
    const y = mapY(v);
    D.line(ctx, gx0, y, gx1, y, { color: withAlpha(c, 0.45), lw: v === 0 ? 1.4 : 1.2, dash: v === 0 ? [5, 5] : null });
    text(ctx, lb, gx1, y - 8, { size: 10.6, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  // örnek alınan değerler (animasyonlu hafif)
  const samples = [
    { x: 0.18, true: 0, v: 0.86, label: 'güçlü 0' },
    { x: 0.36, true: 0, v: 0.34, label: 'zayıf 0' },
    { x: 0.54, true: 1, v: -0.52, label: 'orta 1' },
    { x: 0.72, true: 1, v: -0.92, label: 'güçlü 1' },
    { x: 0.86, true: 0, v: 0.16, label: 'sınırda 0' },
  ];
  samples.forEach((sp, i) => {
    const v = clamp(sp.v + Math.sin(t * 1.4 + i * 1.3) * 0.08, -1.6, 1.6);
    const x = gx0 + sp.x * (gx1 - gx0), y = mapY(v);
    D.line(ctx, x, gy0, x, gy1, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    const bit = v < 0 ? 1 : 0;
    const col = bit === 0 ? a : ro;
    D.glowDot(ctx, x, y, 6.5, col, 14, 1);
    // yumuşak çubuk (güven)
    D.line(ctx, x, mapY(0), x, y, { color: withAlpha(col, 0.6), lw: 4 });
    D.roundRect(ctx, x - 24, gy1 + 14, 48, 26, 7); ctx.fillStyle = withAlpha(col, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.4); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, `b=${bit}`, x, gy1 + 31, { size: 11, family: 'mono', weight: 600, color: col, align: 'center' });
    text(ctx, sp.label, x, gy1 + 58, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
  });
  // alt: metrik formülleri
  const ky = L.y + 432;
  D.roundRect(ctx, L.x + 24, ky, L.w - 48, 116, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'SERT KARAR — Hamming ölçütü', L.x + 44, ky + 30, { size: 12, family: 'mono', weight: 600, color: ro });
  text(ctx, 'beklenen çıkış ≠ rx_bit sayısı (0, 1, 2)', L.x + 44, ky + 52, { size: 11.6, family: 'mono', color: 'rgba(222,234,248,0.78)' });
  text(ctx, 'YUMUŞAK KARAR — korelasyon ölçütü', L.x + 44, ky + 82, { size: 12, family: 'mono', weight: 600, color: a });
  text(ctx, 'metrik = (1−2v₁)·y₁ + (1−2v₂)·y₂   (iç çarpım)', L.x + 44, ky + 104, { size: 11.6, family: 'mono', color: 'rgba(222,234,248,0.78)' });

  // Sağ panel: gerçek mini benzetim eğrisi
  const R = { x: 776, y: 170, w: 772, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'K=3, (7,5)₈ VİTERBİ — GERÇEK BİT BENZETİMİ', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  text(ctx, '9 bin bilgi biti/nokta · sabit tohum', R.x + R.w - 24, R.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'right' });
  const cv = getViterbiBer();
  const rev = clamp((u - 0.1) / 0.35, 0, 1);
  const chart = berChart(ctx, R.x + 18, R.y + 52, R.w - 36, 390, {
    xMin: 2, xMax: 6, yTop: -1, yBot: -5, pad: { l: 58, r: 20, t: 26, b: 46 }, gridX: 1, gridY: 1,
    curves: [
      { pts: cv.hard, color: ro, lw: 2.6, reveal: rev, points: true },
      { pts: cv.soft, color: a, lw: 3.2, glow: 12, reveal: rev, points: true },
    ],
    markers: rev > 0.95 ? [
      { x: 5, ber: cv.soft[3][1], color: a, label: 'yumuşak', dx: 8, dy: -14, r: 4.6 },
      { x: 5, ber: cv.hard[3][1], color: ro, label: 'sert', dx: 8, dy: 16, r: 4.6 },
    ] : [],
    showFrame: false, xLabel: 'Eb/N₀ (dB)', yLabel: '',
  });
  if (chart) {
    text(ctx, 'BER (log)', chart.plot.x - 46, chart.plot.y - 10, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    const arrow = u > 0.45 ? appear(u, 0.45, 0.08) : 0;
    if (arrow > 0.01) {
      // yatay kazanç oku (aynı BER'de sert → yumuşak)
      const yBer = Math.max(cv.soft[3][1], 1e-4);
      const yx = 6;
      // kaba: aynı çizgi seviyesinde iki eğri arası mesafe görsel
      const xHard = 5.55, xSoft = 3.25;
      D.arrow(ctx, chart.px(xHard), chart.py(4e-3), chart.px(xSoft), chart.py(4e-3), { color: am, lw: 2.4, head: 10, double: true, alpha: arrow });
      text(ctx, '~2 dB kazanç', (chart.px(xHard) + chart.px(xSoft)) / 2, chart.py(4e-3) - 12, { size: 11.6, family: 'mono', weight: 600, color: am, align: 'center', alpha: arrow });
    }
  }
  D.paragraph(ctx, 'Yumuşak karar, demodülatörün güven bilgisini dal ölçütüne taşır. Aynı hata oranı için güç ihtiyacı tipik olarak ~2 dB (yaklaşık yarı güç) azalır. Bedeli: demodülatör çıkışında birkaç bitlik niceleme (örn. 3–4 bit) ve biraz daha geniş metrik aritmetiği.', R.x + 26, R.y + 456, R.w - 52, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.5, maxLines: 4 });
}

// ---------- Sahne 5: Voyager Mirası ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Voyager Mirası: K = 7, (171, 133)₈', 'Uzayın kanalı çok gürültülü: içte K=7 evrişimli kod + yumuşak Viterbi, dışta RS(255,223). 1986 Uranüs’ten 1989 Neptün’e.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  // Sol: zigzag zincir
  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'VOYAGER / CCSDS TELEMETRİ ZİNCİRİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  const boxes = [
    { t: 'BİLGİ + GÖRÜNTÜ', s: 'bilgi bitleri', c: a, w: 154 },
    { t: 'RS(255,223)', s: 'dış kod · 16 bayt', c: vi, w: 142 },
    { t: 'SERPLİŞTİRİCİ', s: 'derinlik 4 sembol', c: b, w: 150 },
    { t: 'K=7 EVRİŞİMLİ', s: '(171,133)₈ · R=1/2', c: am, w: 172 },
    { t: 'KANAL', s: 'AWGN · derin uzay', c: ro, w: 124 },
  ];
  const rowY = L.y + 100, bh = 128;
  let bx = L.x + 34;
  boxes.forEach((bx1, i) => {
    D.roundRect(ctx, bx, rowY, bx1.w, bh, 15); ctx.fillStyle = withAlpha(bx1.c, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(bx1.c, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, bx1.t, bx + bx1.w / 2, rowY + 54, { size: 12.6, family: 'display', weight: 600, color: bx1.c, align: 'center' });
    text(ctx, bx1.s, bx + bx1.w / 2, rowY + 80, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
    if (i < boxes.length - 1) {
      D.arrow(ctx, bx + bx1.w + 1, rowY + bh / 2, bx + bx1.w + 18, rowY + bh / 2, { color: 'rgba(214,228,246,0.4)', lw: 1.8, head: 7 });
    }
    bx += bx1.w + 20;
  });
  // akış noktaları zincir boyunca
  flowDots(ctx, (s) => [L.x + 40 + s * (L.w - 80), rowY + bh + 16], t, { count: 6, speed: 0.13, color: am, r: 2.8 });
  // dönüş: alıcı
  const ry = rowY + bh + 70;
  D.roundRect(ctx, L.x + 140, ry, L.w - 280, 112, 16); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'YER İSTASYONU — DSN / CCSDS ALICISI', L.x + 164, ry + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const rxSteps = ['yumuşak Viterbi çözer', 'serpiştiriciyi açar', 'RS(255,223) 16 bayta kadar düzeltir', 'fotoğraf / telemetri'];
  rxSteps.forEach((s, i) => {
    const sx = L.x + 164 + i * 176;
    text(ctx, `${i + 1}. ${s}`, sx, ry + 58, { size: 11, family: 'body', color: 'rgba(222,234,248,0.78)', maxWidth: 168 });
  });
  text(ctx, 'Yumuşak Viterbi hatayı seyreltir; RS patlama ve kalan hataları süpürür.', L.x + 164, ry + 90, { size: 12, family: 'mono', weight: 600, color: withAlpha(a, 0.86) });
  // Alt: parametre kartları
  const specs = [
    ['K = 7', '64 durum · bellek 6', a],
    ['(171, 133)₈', 'g₁=1111001 · g₂=1011011', b],
    ['d_free = 10', '≈ 4 hata düzeltme gücü', am],
    ['Delme', '1/2, 2/3, 3/4, 5/6, 7/8', vi],
  ];
  specs.forEach(([k, v, c], i) => {
    const x = L.x + 34 + i * 214, y = L.y + 470, w = 200, h = 76;
    D.roundRect(ctx, x, y, w, h, 12); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.25); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 14, y + 30, { size: 17, family: 'display', weight: 600, color: c });
    text(ctx, v, x + 14, y + 54, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  });
  // Sağ: Voyager foto + not
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/voyager.webp', R.x + 22, R.y + 22, R.w - 44, 230, {
    accent: b, t, badge: 'ARŞİV · 1977', caption: 'Voyager uzay aracı modeli (Foto: Wikimedia Commons · NASA/PD)',
  });
  text(ctx, 'NEDEN KAFES? NEDEN 64 DURUM?', R.x + 24, R.y + 286, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.paragraph(ctx, 'K = 7 kafesinde 64 durum vardır; her durumda 2 dal. Viterbi çözücü yumuşak kararla çalışır ve d_free = 10 sayesinde gürültünün açtığı küçük hataları ezer. Oran yetmezse delme kalıpları ile 2/3, 3/4, 5/6 ve 7/8 oranlarına çıkılır; bu, mesafe kaybı karşılığında daha yüksek hız demektir.', R.x + 24, R.y + 308, R.w - 48, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.5, maxLines: 6 });
  D.roundRect(ctx, R.x + 24, R.y + 448, R.w - 48, 102, 14); ctx.fillStyle = withAlpha(am, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(am, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Kuyruk bitli evrişimli kodlar bugün:', R.x + 40, R.y + 474, { size: 11, family: 'mono', weight: 600, color: am });
  D.paragraph(ctx, 'LTE’de PBCH ve PDCCH gibi küçük kontrol bloklarında kullanıldı. 5G NR bu görevleri Polar koda devretti; Viterbi ise uydu modemlerinde, manyetik kayıtlarda ve araştırmada yaşamaya devam ediyor.', R.x + 40, R.y + 496, R.w - 80, { size: 11.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.7)', lh: 1.46, maxLines: 3 });
}

export function renderCh05(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
