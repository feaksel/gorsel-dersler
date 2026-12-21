// Bölüm 01 — Bilgi, Entropi ve Kapasite (4 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, flowDots, qbez, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';

const { ease, prog, appear } = D;
const H2 = (p) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

function formulaBox(ctx, x, y, w, label, expr, color) {
  D.roundRect(ctx, x, y, w, 58, 12); ctx.fillStyle = 'rgba(8,15,27,0.78)'; ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.3); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, label, x + 16, y + 20, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(color, 0.82), ls: 1.1 });
  text(ctx, expr, x + 16, y + 44, { size: 17, family: 'mono', weight: 600, color: '#f4f8fd' });
}

// ---------- Sahne 1: Sürpriz Ölçüsü — Entropi ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sürpriz Ölçüsü: Entropi', 'Bilgi, belirsizliğin azalmasıdır: sürpriz = −log₂ p, ortalama sürpriz = entropi.');
  const am = '#fbbf24', vi = '#a78bfa';
  // Sol: 4 sembollü kaynak
  const L = { x: 52, y: 170, w: 716, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KAYNAK — DÖRT SEMBOL, SÜRPRİZLERİ FARKLI', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const syms = [
    { s: 'A', p: 0.5, c: a }, { s: 'B', p: 0.25, c: b }, { s: 'C', p: 0.125, c: vi }, { s: 'D', p: 0.125, c: am },
  ];
  const H = syms.reduce((acc, it) => acc - it.p * Math.log2(it.p), 0);
  const cardsX = L.x + 24, cardsY = L.y + 60, cw = 160, cgap = 12, ch = 300;
  syms.forEach((it, i) => {
    const x = cardsX + i * (cw + cgap);
    const al = appear(u, 0.04 + i * 0.06, 0.06);
    const sur = -Math.log2(it.p);
    D.panel(ctx, x, cardsY, cw, ch, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(it.c, 0.22), r: 14, alpha: al });
    text(ctx, it.s, x + 16, cardsY + 42, { size: 30, family: 'display', weight: 600, color: it.c, alpha: al });
    text(ctx, `p = ${it.p.toString().replace('.', ',')}`, x + cw - 14, cardsY + 40, { size: 12, family: 'mono', weight: 600, color: 'rgba(222,234,248,0.8)', align: 'right', alpha: al });
    // olasılık çubuğu
    const bx = x + 16, bw = cw - 32;
    text(ctx, 'OLASILIK', bx, cardsY + 74, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.48)', ls: 0.8 });
    D.roundRect(ctx, bx, cardsY + 82, bw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, bx, cardsY + 82, bw * it.p, 12, 6); ctx.fillStyle = withAlpha(it.c, 0.9); ctx.fill();
    // sürpriz çubukları
    const barsY = cardsY + 142, barH = 120;
    text(ctx, 'SÜRPRİZ  −log₂p', bx, barsY - 10, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.48)', ls: 0.8 });
    for (let k = 1; k <= 3; k++) {
      D.line(ctx, bx, barsY + barH - (k / 3) * barH, bx + bw, barsY + barH - (k / 3) * barH, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    }
    const pul = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.1);
    const bh = (sur / 3) * barH;
    ctx.save(); ctx.shadowColor = it.c; ctx.shadowBlur = 10 + 6 * pul;
    D.roundRect(ctx, bx + 28, barsY + barH - bh, bw - 56, bh, 8); ctx.fillStyle = withAlpha(it.c, 0.78); ctx.fill(); ctx.restore();
    text(ctx, `${sur} bit`, bx + bw / 2, barsY + barH - bh - 10, { size: 14, family: 'mono', weight: 700, color: it.c, align: 'center' });
    text(ctx, `p · log₂(1/p) = ${(it.p * sur).toFixed(3).replace('.', ',')}`, x + cw / 2, cardsY + ch - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  });
  // Alt: entropi toplamı
  const bx = L.x + 24, by = L.y + 386, bw = L.w - 48;
  D.roundRect(ctx, bx, by, bw, 136, 16); ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.28); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'H(X) = − Σ pᵢ · log₂ pᵢ', bx + 22, by + 36, { size: 18, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, '= 0,5·1 + 0,25·2 + 0,125·3 + 0,125·3', bx + 22, by + 66, { size: 14, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  text(ctx, `${H.toFixed(2).replace('.', ',')} bit / sembol`, bx + 22, by + 108, { size: 34, family: 'display', weight: 600, color: a, ls: -0.6 });
  text(ctx, '≈ 1,75', bx + bw - 22, by + 86, { size: 13, family: 'mono', weight: 600, color: am, align: 'right' });
  text(ctx, '4 sembol eşit olsaydı log₂4 = 2 bit olurdu', bx + bw - 22, by + 110, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.62)', align: 'right' });
  // Sağ: ikili entropi eğrisi
  const R = { x: 800, y: 170, w: 748, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'İKİLİ ENTROPİ  H(p) = −p log₂p − (1−p) log₂(1−p)', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const gx0 = R.x + 70, gx1 = R.x + R.w - 36, gy0 = R.y + 82, gy1 = R.y + 372;
  // ızgara
  for (let k = 0; k <= 4; k++) {
    const y = gy0 + (k / 4) * (gy1 - gy0);
    D.line(ctx, gx0, y, gx1, y, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, (1 - k / 4).toFixed(2).replace('.', ','), gx0 - 12, y + 4, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'right' });
  }
  for (let k = 0; k <= 5; k++) {
    const x = gx0 + (k / 5) * (gx1 - gx0);
    D.line(ctx, x, gy0, x, gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, (k / 5).toFixed(1).replace('.', ','), x, gy1 + 22, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  // eğri
  const px = (p) => gx0 + p * (gx1 - gx0), py = (h) => gy1 - (h / 1.0) * (gy1 - gy0);
  ctx.save(); ctx.beginPath(); ctx.moveTo(px(0), py(0));
  for (let i = 1; i <= 160; i++) { const p = i / 160; ctx.lineTo(px(p), py(H2(p))); }
  ctx.lineTo(px(1), py(0)); ctx.closePath();
  const fg = ctx.createLinearGradient(0, gy0, 0, gy1); fg.addColorStop(0, withAlpha(b, 0.22)); fg.addColorStop(1, withAlpha(b, 0.02)); ctx.fillStyle = fg; ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const p = i / 160; const X = px(p), Y = py(H2(p)); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // tepe işareti
  D.line(ctx, px(0.5), gy0, px(0.5), gy1, { color: withAlpha(am, 0.35), lw: 1.3, dash: [4, 5] });
  text(ctx, 'maksimum H = 1 bit', px(0.5), gy0 - 8, { size: 10.8, family: 'mono', weight: 600, color: am, align: 'center' });
  // hareketli p işaretçisi
  const pNow = 0.5 + 0.42 * Math.sin(t * 0.42);
  const hNow = H2(pNow);
  const mx = px(pNow), my = py(hNow);
  D.line(ctx, mx, my, mx, gy1, { color: withAlpha(a, 0.35), lw: 1.4, dash: [3, 4] });
  D.glowDot(ctx, mx, my, 7.5, '#ffffff', 18, 1);
  D.circle(ctx, mx, my, 11, { stroke: withAlpha('#fff', 0.55), lw: 1.4 });
  D.roundRect(ctx, clamp(mx - 92, gx0 + 4, gx1 - 188), Math.max(gy0 + 4, my - 54), 184, 34, 9);
  ctx.fillStyle = 'rgba(6,11,22,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, `p = ${pNow.toFixed(2).replace('.', ',')} → H = ${hNow.toFixed(3).replace('.', ',')} bit`, clamp(mx - 92, gx0 + 4, gx1 - 188) + 92, Math.max(gy0 + 4, my - 54) + 22, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  text(ctx, 'p (1 olma olasılığı)', gx1, gy1 + 44, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  text(ctx, 'H(p) bit', gx0, gy0 - 14, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // 3 kart
  const notes = [
    ['YAZI TURA', 'p = 0,5', 'H = 1 bit', a],
    ['4 EŞİT SEMBOL', 'p = 0,25', 'H = 2 bit', b],
    ['BASKI ALTINDA', 'Örneğin p = 0,25 → 0,5', 'H = 0,811 bit', am],
  ];
  notes.forEach(([k, mid, val, c], i) => {
    const nx = R.x + 24 + i * 238, ny = R.y + 428, nw = 224, nh = 88;
    D.roundRect(ctx, nx, ny, nw, nh, 13); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, nx + 14, ny + 20, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(c, 0.85), ls: 1 });
    text(ctx, mid, nx + 14, ny + 41, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.7)' });
    text(ctx, val, nx + 14, ny + 70, { size: 18, family: 'display', weight: 600, color: c });
  });
  flowDots(ctx, (s) => [px(s), py(H2(s))], t, { count: 4, speed: 0.18, color: '#ffffff', r: 2.2, alpha: 0.5 });
  D.paragraph(ctx, 'Entropi kaynağın sıkıştırılamaz çekirdeğidir: ortalama olarak bundan daha az bitle kayıpsız temsil edilemez. Eşit olasılık belirsizliği maksimize eder; bir olasılık 0 veya 1’e yaklaştıkça entropi sıfıra düşer.', R.x + 26, R.y + 530, R.w - 52, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.4, maxLines: 2 });
}

// ---------- Sahne 2: Gürültü ve Çapraz Olasılık (BSC) ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Gürültü ve Çapraz Olasılık', 'İkili simetrik kanalda her bit p olasılıkla ters döner; kapasite C = 1 − H(p) kadardır.');
  const am = '#fbbf24', ro = '#fb7185';
  // sol: BSC diyagramı
  const L = { x: 52, y: 170, w: 780, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'İKİLİ SİMETRİK KANAL (BSC)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  text(ctx, 'gönderilen X → alınan Y', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  // p canlı: 0.01 → 0.11 → 0.5 döngüsü (2 periyot)
  const pNow = 0.01 + 0.49 * (0.5 - 0.5 * Math.cos(t * 0.38));
  const ix = L.x + 150, iy0 = L.y + 128, iy1 = L.y + 300, ox = L.x + 610, oy0 = L.y + 152, oy1 = L.y + 276;
  // düğümler
  [[ix, iy0, '0'], [ix, iy1, '1'], [ox, oy0, '0'], [ox, oy1, '1']].forEach(([x, y, lb]) => {
    D.circle(ctx, x, y, 30, { fill: 'rgba(10,18,32,0.95)', stroke: withAlpha(a, 0.75), lw: 2.2 });
    text(ctx, lb, x, y + 2, { size: 24, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', baseline: 'middle' });
  });
  text(ctx, 'X (giriş)', ix, iy1 + 58, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'center' });
  text(ctx, 'Y (çıkış)', ox, oy1 + 52, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'center' });
  // bağlantılar
  const links = [
    { from: [ix + 30, iy0], to: [ox - 30, oy0], prob: 1 - pNow, col: a, label: '1 − p', flip: false, c1: [ix + 210, iy0 - 16], c2: [ox - 210, oy0 - 16] },
    { from: [ix + 30, iy1], to: [ox - 30, oy1], prob: 1 - pNow, col: a, label: '1 − p', flip: false, c1: [ix + 210, iy1 + 16], c2: [ox - 210, oy1 + 16] },
    { from: [ix + 30, iy0], to: [ox - 30, oy1], prob: pNow, col: ro, label: 'p', flip: true, c1: [ix + 230, iy0 + 110], c2: [ox - 230, oy1 - 110] },
    { from: [ix + 30, iy1], to: [ox - 30, oy0], prob: pNow, col: ro, label: 'p', flip: true, c1: [ix + 230, iy1 - 110], c2: [ox - 230, oy0 + 110] },
  ];
  links.forEach((lk, li) => {
    const lw = 1.6 + lk.prob * 5;
    ctx.save(); ctx.strokeStyle = withAlpha(lk.col, 0.28 + lk.prob * 0.55); ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lk.from[0], lk.from[1]); ctx.bezierCurveTo(lk.c1[0], lk.c1[1], lk.c2[0], lk.c2[1], lk.to[0], lk.to[1]); ctx.stroke(); ctx.restore();
    const bx = li < 2 ? L.x + 380 : L.x + 348, by = li === 0 ? iy0 - 34 : li === 1 ? iy1 + 46 : (iy0 + iy1) / 2 - 4;
    text(ctx, `${lk.label} = ${lk.prob.toFixed(2).replace('.', ',')}`, bx, by, { size: 12, family: 'mono', weight: 600, color: lk.col, align: 'center' });
  });
  // akan paketler: olasılığa göre çapraz yola sapma (deterministik zamanlama)
  for (let i = 0; i < 10; i++) {
    const s = mod(t * 0.16 + i / 10, 1);
    const startBit = i % 2;
    const flipChance = (Math.sin(i * 12.9898 + Math.floor(t * 0.16 + i / 10) * 78.233) * 43758.5453) % 1;
    const flipped = Math.abs(flipChance) < pNow;
    const lk = links[flipped ? 2 + startBit : startBit];
    const m = 1 - s;
    const qx = m * m * m * lk.from[0] + 3 * m * m * s * lk.c1[0] + 3 * m * s * s * lk.c2[0] + s * s * s * lk.to[0];
    const qy = m * m * m * lk.from[1] + 3 * m * m * s * lk.c1[1] + 3 * m * s * s * lk.c2[1] + s * s * s * lk.to[1];
    const fade = Math.min(1, s * 9, (1 - s) * 9);
    D.glowDot(ctx, qx, qy, 4.6, lk.col, 14, fade * 0.95);
    text(ctx, String(startBit ^ (flipped ? 1 : 0)), qx, qy - 12, { size: 12, family: 'mono', weight: 700, color: lk.col, align: 'center', alpha: fade });
  }
  // p göstergesi
  const gy = L.y + 430;
  text(ctx, 'HATA OLASILIĞI p', L.x + 36, gy - 14, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(ro, 0.85), ls: 1.1 });
  D.roundRect(ctx, L.x + 36, gy, L.w - 72, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  D.roundRect(ctx, L.x + 36, gy, (L.w - 72) * (pNow / 0.5), 16, 8); ctx.fillStyle = withAlpha(ro, 0.82); ctx.fill();
  D.circle(ctx, L.x + 36 + (L.w - 72) * (pNow / 0.5), gy + 8, 7, { fill: '#fff', stroke: ro, lw: 2 });
  text(ctx, '0', L.x + 36, gy + 36, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)' });
  text(ctx, '0,5', L.x + 36 + (L.w - 72) * 0.5, gy + 36, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
  text(ctx, 'p = 1 → çıktı girişten bağımsız', L.x + L.w - 36, gy + 36, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  text(ctx, `p = ${pNow.toFixed(2).replace('.', ',')}   ·   H(p) = ${H2(pNow).toFixed(3).replace('.', ',')} bit   ·   C = 1 − H(p) = ${(1 - H2(pNow)).toFixed(3).replace('.', ',')} bit/kanal kullanımı`, L.x + 36, gy + 72, { size: 14.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  // sağ: kapasite eğrisi
  const R = { x: 860, y: 170, w: 688, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BSC KAPASİTESİ  C(p) = 1 − H(p)', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const gx0 = R.x + 70, gx1 = R.x + R.w - 34, gy0 = R.y + 84, gy1 = R.y + 410;
  const px = (p) => gx0 + p * (gx1 - gx0), py = (c) => gy1 - c * (gy1 - gy0);
  for (let k = 0; k <= 4; k++) {
    D.line(ctx, gx0, gy0 + (k / 4) * (gy1 - gy0), gx1, gy0 + (k / 4) * (gy1 - gy0), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, (1 - k / 4).toFixed(2).replace('.', ','), gx0 - 12, gy0 + (k / 4) * (gy1 - gy0) + 4, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'right' });
  }
  for (let k = 0; k <= 5; k++) {
    D.line(ctx, px(k / 10), gy0, px(k / 10), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, (k / 10).toFixed(1).replace('.', ','), px(k / 10), gy1 + 22, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(px(0), py(1));
  for (let i = 1; i <= 150; i++) { const p = i / 150; ctx.lineTo(px(p), py(1 - H2(p))); }
  ctx.strokeStyle = b; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  // işaretli noktalar
  [[0.01, 'p=0,01', '0,92 bit'], [0.11, 'p=0,11', '0,50 bit'], [0.5, 'p=0,5', '0 bit']].forEach(([pp, l1, l2]) => {
    D.circle(ctx, px(pp), py(1 - H2(pp)), 5, { fill: '#08101d', stroke: am, lw: 2 });
  });
  text(ctx, 'p = 0,01 → C ≈ 0,92', px(0.01) + 12, py(1 - H2(0.01)) - 14, { size: 11, family: 'mono', weight: 600, color: am });
  text(ctx, 'p = 0,11 → C = 0,50', px(0.11) + 12, py(1 - H2(0.11)) - 16, { size: 11, family: 'mono', weight: 600, color: am });
  text(ctx, 'p = 0,5 → C = 0', px(0.5), py(0) - 16, { size: 11, family: 'mono', weight: 600, color: ro, align: 'center' });
  // canlı işaretçi
  D.line(ctx, px(pNow), py(1 - H2(pNow)), px(pNow), gy1, { color: withAlpha(a, 0.35), lw: 1.3, dash: [3, 4] });
  D.line(ctx, gx0, py(1 - H2(pNow)), px(pNow), py(1 - H2(pNow)), { color: withAlpha(a, 0.35), lw: 1.3, dash: [3, 4] });
  D.glowDot(ctx, px(pNow), py(1 - H2(pNow)), 7, '#fff', 18, 1);
  text(ctx, 'p (çapraz olasılık)', gx1, gy1 + 44, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  text(ctx, 'C (bit / kanal kullanımı)', gx0, gy0 - 14, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // alt not kartı
  D.roundRect(ctx, R.x + 24, R.y + 468, R.w - 48, 82, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  D.paragraph(ctx, 'p = 0,11’de H(p) ≈ 0,50 bit olduğundan kapasite yarıya iner. p = 0,5’te çıktı girişten tamamen bağımsızdır: kanal bilgi taşıyamaz. Gürültü arttıkça kapasite azalır ama sıfır olana dek kullanılabilir bir alan kalır.', R.x + 40, R.y + 490, R.w - 80, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.48, maxLines: 3 });
  flowDots(ctx, (s) => [R.x + 24 + s * (R.w - 48), R.y + 566], t, { count: 4, speed: 0.14, color: am, r: 2.2, alpha: 0.5 });
}

// ---------- Sahne 3: Shannon Sınırı — AWGN ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Shannon Sınırı: AWGN ve Kapasite', 'C = B·log₂(1+SNR): bant genişliği doğrusal çarpar, SNR logaritmik kazandırır. Sonsuz bantta sınır −1,59 dB.');
  const am = '#fbbf24', vi = '#a78bfa';
  // Sol: spektral verim eğrisi
  const L = { x: 52, y: 170, w: 720, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SHANNON–HARTLEY: η = C/B = log₂(1 + SNR)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx0 = L.x + 72, gx1 = L.x + L.w - 36, gy0 = L.y + 96, gy1 = L.y + 404;
  const px = (db) => gx0 + (db / 30) * (gx1 - gx0);
  const eta = (db) => Math.log2(1 + Math.pow(10, db / 10));
  const py = (e) => gy1 - (e / 10) * (gy1 - gy0);
  for (let k = 0; k <= 5; k++) {
    D.line(ctx, gx0, gy0 + (k / 5) * (gy1 - gy0), gx1, gy0 + (k / 5) * (gy1 - gy0), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, String(10 - k * 2), gx0 - 12, gy0 + (k / 5) * (gy1 - gy0) + 4, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'right' });
  }
  for (let db = 0; db <= 30; db += 5) {
    D.line(ctx, px(db), gy0, px(db), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, String(db), px(db), gy1 + 22, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  // eğri
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= 140; i++) { const db = (i / 140) * 30; const X = px(db), Y = py(eta(db)); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // 20 dB noktası
  const dbNow = 5 + 25 * (0.5 + 0.5 * Math.sin(t * 0.36 - 1.2));
  const eNow = eta(dbNow);
  D.line(ctx, px(dbNow), py(eNow), px(dbNow), gy1, { color: withAlpha(am, 0.35), lw: 1.3, dash: [3, 4] });
  D.line(ctx, gx0, py(eNow), px(dbNow), py(eNow), { color: withAlpha(am, 0.35), lw: 1.3, dash: [3, 4] });
  D.glowDot(ctx, px(dbNow), py(eNow), 7, '#fff', 18, 1);
  D.roundRect(ctx, clamp(px(dbNow) + 14, gx0 + 4, gx1 - 224), clamp(py(eNow) - 48, gy0 + 4, gy1 - 46), 212, 36, 9);
  ctx.fillStyle = 'rgba(6,11,22,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(am, 0.45); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, `SNR ${dbNow.toFixed(0)} dB → η ${eNow.toFixed(2).replace('.', ',')} bit/s/Hz`, clamp(px(dbNow) + 14, gx0 + 4, gx1 - 224) + 106, clamp(py(eNow) - 48, gy0 + 4, gy1 - 46) + 23, { size: 11.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  // 20 dB vurgusu
  D.circle(ctx, px(20), py(eta(20)), 5.5, { fill: '#08101d', stroke: am, lw: 2 });
  text(ctx, '20 dB → log₂(101) ≈ 6,66 bit/s/Hz', px(20) + 12, py(eta(20)) - 12, { size: 11.4, family: 'mono', weight: 600, color: am });
  text(ctx, 'SNR (dB) — doğrusal SNR = 10^(SNR/10)', gx1, gy1 + 44, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  text(ctx, 'η = C/B (bit/s/Hz)', gx0, gy0 - 14, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // alt: formül ve örnek
  D.roundRect(ctx, L.x + 24, L.y + 470, L.w - 48, 82, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'C = B·log₂(1+SNR)  ·  B=20 MHz, SNR=20 dB → ≈133 Mbit/s', L.x + 40, L.y + 502, { size: 12.6, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Bant iki katına → kapasite iki katına. SNR’yi iki katına çıkarmak (≈3 dB) yüksek SNR’da yalnızca ~1 bit/s/Hz ekler.', L.x + 40, L.y + 528, { size: 12, family: 'body', color: 'rgba(214,228,246,0.7)' });
  // Sağ: Eb/N0 sınırı
  const R = { x: 796, y: 170, w: 752, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ENERJİ SINIRI — SPEKTRAL VERİM İLE Eb/N₀', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: vi, ls: 1.2 });
  const ex0 = R.x + 78, ex1 = R.x + R.w - 36, ey0 = R.y + 92, ey1 = R.y + 408;
  const rho = (v) => ex0 + (v / 4.5) * (ex1 - ex0);
  const minEbDb = (etaV) => 10 * Math.log10((Math.pow(2, etaV) - 1) / etaV);
  const ey = (db) => ey1 - ((db + 2.5) / 10) * (ey1 - ey0); // −2.5 … 7.5 dB
  for (let k = 0; k <= 5; k++) {
    const db = 7.5 - k * 2;
    D.line(ctx, ex0, ey(db), ex1, ey(db), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, `${db.toString().replace('.', ',')} dB`, ex0 - 12, ey(db) + 4, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'right' });
  }
  for (let k = 0; k <= 4; k++) {
    D.line(ctx, rho(k), ey0, rho(k), ey1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, String(k), rho(k), ey1 + 22, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'center' });
  }
  D.line(ctx, ex0, ey1, ex1, ey1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, ex0, ey0, ex0, ey1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  // asimptot −1,59 dB
  const limDb = 10 * Math.log10(Math.LN2);
  D.line(ctx, ex0, ey(limDb), ex1, ey(limDb), { color: withAlpha(am, 0.55), lw: 1.5, dash: [6, 6] });
  text(ctx, '−1,59 dB = 10·log₁₀(ln 2) · sonsuz bant sınırı', ex1, ey(limDb) + 20, { size: 11, family: 'mono', weight: 600, color: am, align: 'right' });
  ctx.save(); ctx.beginPath();
  for (let i = 1; i <= 150; i++) { const e = 0.08 + (i / 150) * 4.3; const X = rho(e), Y = ey(minEbDb(e)); if (i === 1) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.strokeStyle = vi; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = vi; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  // işaretli noktalar
  [[0.5, 'η=0,5 → 0 dB'], [1, 'η=1 → 0 dB'], [2, 'η=2 → 1,76 dB'], [3, 'η=3 → 3,68 dB']].forEach(([e, lb]) => {
    D.circle(ctx, rho(e), ey(minEbDb(e)), 5.2, { fill: '#08101d', stroke: am, lw: 2 });
    text(ctx, lb, rho(e) + 10, ey(minEbDb(e)) - 12, { size: 10.6, family: 'mono', weight: 600, color: '#f4f8fd' });
  });
  const eM = 0.4 + 3.4 * (0.5 + 0.5 * Math.sin(t * 0.32));
  D.glowDot(ctx, rho(eM), ey(minEbDb(eM)), 7, '#fff', 18, 1);
  text(ctx, 'spektral verim η = R/B (bit/s/Hz)', ex1, ey1 + 44, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  text(ctx, 'minimum Eb/N₀ (dB)', ex0, ey0 - 14, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // canlı okuma
  D.roundRect(ctx, R.x + 24, R.y + 466, R.w - 48, 86, 14); ctx.fillStyle = withAlpha(vi, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(vi, 0.26); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, `η = ${eM.toFixed(2).replace('.', ',')} bit/s/Hz için sonsuz bant sınırı: Eb/N₀ ≥ (2^η − 1)/η = ${minEbDb(eM).toFixed(2).replace('.', ',')} dB`, R.x + 40, R.y + 498, { size: 12.6, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.paragraph(ctx, 'Bant genişliği sonsuza giderken (η → 0) her bilgi bitine düşen enerji ln 2’nin, yani 0,693’ün altına inemez: −1,59 dB. Bu mutlak taban, bütün kodların yarıştığı sınırdır.', R.x + 40, R.y + 522, R.w - 80, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.46, maxLines: 2 });
  flowDots(ctx, (s) => [ex0 + s * (ex1 - ex0), ey(limDb)], t, { count: 5, speed: 0.12, color: am, r: 2.2, alpha: 0.55 });
}

// ---------- Sahne 4: Kod Oranı ve Sınırın Anlamı ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kod Oranı ve Sınırın Anlamı', 'R = k/n: oran düştükçe blok uzar, hata olasılığı sıfıra yaklaşır. Kod kazancı, sınıra doğru yatay mesafedir.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  // Sol: Eb/N0 vs R grafiği
  const L = { x: 52, y: 170, w: 860, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ORAN–ENERJİ DÜZLEMİ: HEDEF 10⁻⁵ BER', L.x + 24, L.y + 30, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const gx0 = L.x + 74, gx1 = L.x + L.w - 32, gy0 = L.y + 78, gy1 = L.y + 392;
  const rMin = 0.08, rMax = 0.95;
  const px = (r) => gx0 + ((r - rMin) / (rMax - rMin)) * (gx1 - gx0);
  const dbTop = 11, dbBot = -2;
  const py = (db) => gy1 - ((db - dbBot) / (dbTop - dbBot)) * (gy1 - gy0);
  for (let db = -2; db <= 11; db += 1) {
    D.line(ctx, gx0, py(db), gx1, py(db), { color: db === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.055)', lw: db === 0 ? 1.3 : 1 });
    if (db % 2 === 0) text(ctx, `${db}`, gx0 - 12, py(db) + 4, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'right' });
  }
  for (let r = 0.1; r <= 0.95; r += 0.1) {
    D.line(ctx, px(r), gy0, px(r), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, r.toFixed(1).replace('.', ','), px(r), gy1 + 22, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  // Shannon sınırı: Eb/N0_min = (2^{2R}−1)/(2R)
  const shDb = (R) => 10 * Math.log10((Math.pow(2, 2 * R) - 1) / (2 * R));
  ctx.save(); ctx.beginPath();
  let first = true;
  for (let i = 0; i <= 160; i++) { const R = rMin + (i / 160) * (rMax - rMin); const Y = py(shDb(R)); const X = px(R); if (first) { ctx.moveTo(X, Y); first = false; } else ctx.lineTo(X, Y); }
  ctx.strokeStyle = vi; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = vi; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  // 0 dB üstü bölge (ulaşılamaz)
  ctx.save(); ctx.beginPath(); ctx.moveTo(px(rMin), py(0)); ctx.lineTo(px(rMin), py(shDb(rMin)));
  for (let i = 0; i <= 100; i++) { const R = rMin + (i / 100) * (rMax - rMin); ctx.lineTo(px(R), py(shDb(R))); }
  ctx.lineTo(px(rMax), py(0)); ctx.closePath(); ctx.fillStyle = withAlpha(vi, 0.09); ctx.fill(); ctx.restore();
  // ulaşılamaz etiketi
  text(ctx, 'Shannon sınırının altı: bu bölgede hatasız iletim imkânsız', px(0.6), py(4.7), { size: 12.6, family: 'display', weight: 600, color: withAlpha('#c4b5fd', 0.9), align: 'center' });
  // kodlanmamış BPSK 1e-5: 9.59 dB yatay
  D.line(ctx, gx0, py(9.59), gx1, py(9.59), { color: withAlpha(am, 0.85), lw: 2.2, dash: [8, 6] });
  text(ctx, 'Kodlanmamış BPSK, BER = 10⁻⁵ → 9,59 dB', gx0 + 12, py(9.59) - 12, { size: 12, family: 'mono', weight: 600, color: am });
  // R=1/2 dikey kazanç oku
  const rMark = 0.5;
  const xm = px(rMark);
  D.line(ctx, xm, py(9.59), xm, py(0.19), { color: withAlpha(a, 0.4), lw: 1.4, dash: [4, 5] });
  D.circle(ctx, xm, py(9.59), 6, { fill: '#08101d', stroke: am, lw: 2 });
  D.circle(ctx, xm, py(shDb(0.5)), 6, { fill: '#08101d', stroke: vi, lw: 2 });
  // gerçek kod noktaları
  [[0.5, 1.0, 'LDPC (uzun blok) ≈ 1 dB', a, 12], [0.5, 0.7, 'Turbo ≈ 0,7 dB', ro, -34], [0.5, 1.6, 'Polar CA-SCL ≈ 1,5 dB', b, 34]].forEach(([R, db, lb, c, dy]) => {
    D.glowDot(ctx, px(R), py(db), 5.6, c, 14, 1);
    text(ctx, lb, px(R) + 14, py(db) + dy, { size: 11, family: 'mono', weight: 600, color: c });
  });
  // kazanç oku (canlı nabız)
  const pul = 0.5 + 0.5 * Math.sin(t * 2.2);
  D.arrow(ctx, xm + 34, py(9.59) - 0, xm + 34, py(1.0), { color: withAlpha(a, 0.75 + 0.25 * pul), lw: 2.4, head: 11, double: true });
  D.roundRect(ctx, xm + 50, py(5.3) - 20, 248, 40, 10); ctx.fillStyle = 'rgba(6,11,22,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.stroke();
  text(ctx, 'KOD KAZANCI ≈ 8,6 dB', xm + 174, py(5.3) + 5, { size: 13, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, 'R (kod oranı) = k/n', gx1, gy1 + 44, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  text(ctx, 'Eb/N₀ (dB)', gx0, gy0 - 14, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // Alt: üç kural
  const rules = [
    ['R = k / n', 'Yarım oranlı kod: her bilgi bitine 2 kanal biti. Oran düşerse düzeltme artar, hız düşer.', a],
    ['Blok uzar → hata → 0', 'Kapasitenin altında R < C için blok uzunluğu büyüdükçe hata olasılığı istenildiği kadar küçülür.', b],
    ['Kod kazancı', 'Aynı BER ve aynı bilgi hızında kodlu–kodlanmamış Eb/N₀ farkı (dB).', am],
  ];
  rules.forEach(([k, d, c], i) => {
    const nx = L.x + 24 + i * 274, ny = L.y + 456, nw = 258, nh = 96;
    D.roundRect(ctx, nx, ny, nw, nh, 13); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.25); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, nx + 14, ny + 24, { size: 13.4, family: 'display', weight: 600, color: c });
    D.paragraph(ctx, d, nx + 14, ny + 44, nw - 28, { size: 10.8, family: 'body', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.38, maxLines: 3 });
  });
  // Sağ panel: blok büyümesi ve vaat
  const R = { x: 936, y: 170, w: 612, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KAPASİTE BİR VAATTİR: KOD YOK, VARLIK KANITI VAR', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  // blok uzunluğu animasyonu: 3 aşama
  const stage = Math.floor((t * 0.28) % 3);
  const blocks = [
    { n: 8, k: 4, t: 'kısa blok', p: 'hata olasılığı yüksek' },
    { n: 32, k: 16, t: 'orta blok', p: 'daha düşük hata' },
    { n: 128, k: 64, t: 'uzun blok', p: 'hata → 0’a yakın' },
  ];
  blocks.forEach((bl, bi) => {
    const y = R.y + 64 + bi * 94;
    const active = bi === stage;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 78, 13);
    ctx.fillStyle = active ? withAlpha(a, 0.09) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = active ? withAlpha(a, 0.45) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = active ? 1.4 : 1; ctx.stroke();
    text(ctx, `${bl.t} · n = ${bl.n}, k = ${bl.k}`, R.x + 40, y + 26, { size: 12.4, family: 'mono', weight: 600, color: active ? '#f5f9ff' : 'rgba(222,234,248,0.76)' });
    text(ctx, `R = ${bl.k}/${bl.n} = 0,5`, R.x + R.w - 40, y + 26, { size: 11.4, family: 'mono', color: withAlpha(a, 0.85), align: 'right' });
    // hücre şeridi: k veri (yeşil) + n−k parite (mavi)
    const stripX = R.x + 40, stripW = R.w - 80, cellW = stripW / bl.n - 1.5;
    for (let i = 0; i < bl.n; i++) {
      const bx = stripX + i * (stripW / bl.n);
      D.roundRect(ctx, bx, y + 38, Math.max(2, cellW), 16, 2);
      ctx.fillStyle = i < bl.k ? withAlpha(a, 0.82) : withAlpha(b, 0.55 + 0.25 * (active ? Math.sin(t * 4 + i * 0.4) : 0)); ctx.fill();
    }
    text(ctx, bl.p, R.x + 40, y + 70, { size: 10.6, family: 'body', color: 'rgba(214,228,246,0.62)' });
    if (active) flowDots(ctx, (s) => [R.x + 40 + s * (R.w - 80), y + 46], t, { count: 4, speed: 0.6, color: '#fff', r: 2, alpha: 0.7 });
  });
  // tarih şeridi
  const ty = R.y + 372;
  text(ctx, 'Kırk yılı aşkın arayış: 1948 → 1993 → 1996 → 2009', R.x + 24, ty, { size: 10.6, family: 'mono', weight: 600, color: am, ls: 1 });
  D.line(ctx, R.x + 30, ty + 64, R.x + R.w - 30, ty + 64, { color: withAlpha(a, 0.35), lw: 2.4 });
  const mile = [['1948', 'Shannon sınırı'], ['1993', 'Turbo kodlar'], ['1996', 'LDPC yeniden'], ['2009', 'Polar kodlar']];
  mile.forEach(([yr, lb], i) => {
    const x = R.x + 44 + i * ((R.w - 88) / 3);
    const nx = R.x + 30 + (((t * 0.08) % 1) * (R.w - 60));
    const on = Math.abs(nx - x) < 34;
    D.circle(ctx, x, ty + 64, 16, { fill: on ? withAlpha(a, 0.3) : 'rgba(8,15,27,0.95)', stroke: withAlpha(a, 0.8), lw: 2 });
    text(ctx, String(i + 1), x, ty + 65, { size: 12, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', baseline: 'middle' });
    text(ctx, yr, x, ty + 32, { size: 15, family: 'display', weight: 600, color: on ? '#ffffff' : a, align: 'center' });
    text(ctx, lb, x, ty + 104, { size: 11, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.7)', align: 'center' });
  });
  flowDots(ctx, (s) => [R.x + 30 + s * (R.w - 60), ty + 64], t, { count: 5, speed: 0.1, color: am, r: 2.2 });
  D.paragraph(ctx, 'Shannon 1948’de kodun var olabileceğini kanıtladı ama açık bir kurulum vermedi. 1993 Turbo, 1996 LDPC ve 2009 Polar kodlarıyla sınır, mühendislik masasına indi.', R.x + 26, R.y + 522, R.w - 52, { size: 11.8, family: 'body', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.45, maxLines: 3 });
}

export function renderCh01(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
