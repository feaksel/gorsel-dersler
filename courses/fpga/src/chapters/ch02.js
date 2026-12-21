// Bölüm 02 — Birleşimsel Devreler (4 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, gate, polyline, pulsesAlong, led, statCard, pill } = K;

// ---------------------------------------------------------------------------
// s1 — MUX ve Decoder
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('MUX ve Decoder', 'MUX 2^n girişten birini seçer; decoder n biti 2^n tek-sıcak hatta çevirir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.28);
  const sel = Math.floor(clock * 0.62) % 4;
  const s1 = (sel >> 1) & 1, s0 = sel & 1;
  const data = [1, 0, 1, 1];

  // Sol: 4:1 MUX
  const P = { x: 60, y: 200, w: 760, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, '4:1 MUX — VERİ YOLU ANAHTARI', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const mx = P.x + 338, my = P.y + 220, mw = 128, mh = 200;
  // MUX gövdesi (yamuk)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(mx, my - mh / 2); ctx.lineTo(mx + mw, my - mh / 2 - 18); ctx.lineTo(mx + mw, my + mh / 2 + 18); ctx.lineTo(mx, my + mh / 2); ctx.closePath();
  ctx.fillStyle = D.mix('#0a1222', a, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  T(ctx, 'MUX', mx + mw / 2, my - 4, { size: 22, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
  T(ctx, '4 : 1', mx + mw / 2, my + 22, { size: 13, family: 'mono', weight: 600, color: a, align: 'center' });
  // Veri girişleri
  data.forEach((v, i) => {
    const dy = my - mh / 2 + 28 + i * 48;
    const chosen = i === sel;
    const col = chosen ? C.mint : C.dim;
    T(ctx, `D${i}`, P.x + 42, dy + 4, { size: 13, family: 'mono', weight: 600, color: chosen ? C.mint : C.dim });
    D.roundRect(ctx, P.x + 80, dy - 15, 34, 30, 8);
    ctx.fillStyle = v ? withAlpha(chosen ? C.mint : a, chosen ? 0.34 : 0.14) : 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.strokeStyle = v ? withAlpha(chosen ? C.mint : a, chosen ? 0.9 : 0.35) : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.4; ctx.stroke();
    T(ctx, String(v), P.x + 97, dy + 1, { size: 15, family: 'mono', weight: 700, color: v ? '#fff' : C.faint, align: 'center', baseline: 'middle' });
    const wpts = [[P.x + 118, dy], [mx - (i - 1.5) * 16, dy], [mx, my - mh / 2 + 30 + i * 46]];
    polyline(ctx, wpts, { color: withAlpha(chosen ? C.mint : C.dim, chosen ? 0.95 : 0.22), lw: chosen ? 3 : 1.8, glow: chosen ? 8 : 0 });
    if (chosen && v) pulsesAlong(ctx, wpts, clock, { count: 2, speed: 0.7, size: 4.2, color: C.mint, tail: 0.06 });
  });
  // Seçim girişleri (alt)
  const sY = my + mh / 2 + 54;
  [[s1, 'S1', 0], [s0, 'S0', 1]].forEach(([v, nm, i]) => {
    const bx = mx + 18 + i * 62;
    T(ctx, `${nm} = ${v}`, bx + 22, sY + 32, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
    D.roundRect(ctx, bx, sY, 44, 26, 7);
    ctx.fillStyle = v ? withAlpha(b, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, String(v), bx + 22, sY + 14, { size: 14, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    D.line(ctx, bx + 22, sY, bx + 22, my + mh / 2 + (i ? 12 : 0) - 14, { color: withAlpha(b, 0.7), lw: 2 });
  });
  // Çıkış
  const outV = data[sel];
  const outPts = [[mx + mw, my], [mx + mw + 96, my]];
  polyline(ctx, outPts, { color: withAlpha(C.mint, outV ? 0.95 : 0.4), lw: 3, glow: outV ? 10 : 0 });
  if (outV) pulsesAlong(ctx, outPts, clock, { count: 2, speed: 0.7, size: 4.4, color: C.mint, tail: 0.06 });
  led(ctx, mx + mw + 122, my, 15, outV, C.mint, 1);
  T(ctx, 'Y', mx + mw + 122, my - 34, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, `Y = D${sel} = ${outV}`, mx + mw + 122, my + 42, { size: 12.5, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  T(ctx, `seçim = ${s1}${s0}₂ = ${sel}`, mx + 126, sY + 20, { size: 12, family: 'mono', color: C.faint, align: 'center' });

  // Sağ: 2:4 decoder
  const R = { x: 848, y: 200, w: 692, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, '2:4 DECODER — TEK SICAK (ONE-HOT) ÇIKIŞ', R.x + 24, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const dx = R.x + 150, dy = R.y + 252;
  D.roundRect(ctx, dx, dy - 66, 110, 132, 14);
  ctx.fillStyle = D.mix('#0a1222', b, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 2.2; ctx.stroke();
  T(ctx, '2 → 4', dx + 55, dy - 4, { size: 19, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
  T(ctx, 'DECODER', dx + 55, dy + 20, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center', ls: 1.2 });
  // girişler
  [[s1, 'A', dy - 24], [s0, 'B', dy + 24]].forEach(([v, nm, yy], i) => {
    D.roundRect(ctx, R.x + 46, yy - 15, 38, 30, 8);
    ctx.fillStyle = v ? withAlpha(b, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, String(v), R.x + 65, yy + 1, { size: 15, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    T(ctx, nm, R.x + 65, yy - 24, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    polyline(ctx, [[R.x + 84, yy], [dx, yy]], { color: withAlpha(b, v ? 0.9 : 0.4), lw: 2.4 });
  });
  // çıkışlar
  for (let i = 0; i < 4; i++) {
    const yy = dy - 72 + i * 48;
    const on = i === sel;
    const col = on ? C.mint : C.dim;
    const pts = [[dx + 110, dy + (i - 1.5) * 18], [dx + 190, yy], [R.x + R.w - 190, yy]];
    polyline(ctx, pts, { color: withAlpha(col, on ? 0.95 : 0.22), lw: on ? 3 : 1.8, glow: on ? 8 : 0 });
    if (on) pulsesAlong(ctx, pts, clock, { count: 2, speed: 0.65, size: 4, color: C.mint, tail: 0.06 });
    T(ctx, `Y${i}`, R.x + R.w - 170, yy + 1, { size: 13, family: 'mono', weight: 600, color: col, baseline: 'middle' });
    led(ctx, R.x + R.w - 118, yy, 12, on, C.mint, 1);
    T(ctx, on ? '1' : '0', R.x + R.w - 84, yy + 1, { size: 14, family: 'mono', weight: 700, color: on ? C.mint : C.faint, baseline: 'middle' });
  }
  T(ctx, `A B = ${s1}${s0} → yalnızca Y${sel} = 1`, R.x + 24, R.y + R.h - 26, { size: 13, family: 'mono', weight: 600, color: C.mint });
  T(ctx, 'Bellek bankası / kayıtçı seçiminde kullanılır', R.x + R.w - 24, R.y + R.h - 26, { size: 11.5, color: C.faint, align: 'right' });

  // Alt kartlar
  const cards = [
    ['MUX', 'n seçim → 2ⁿ giriş', '4:1 MUX = 2 seçim + 4 veri; seçilen giriş OR’da birleşir', a, k1],
    ['DECODER', 'n → 2ⁿ hat', '2:4 decoder: giriş kodu 00 ise yalnızca Y0 etkin', b, k2],
    ['UYGULAMA', 'Kayıt seçimi', 'ALU girişi, adres çözme, bellek yongası seçimi', C.mint, ep(u, 0.3, 0.46)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Yarım ve Tam Toplayıcı
// ---------------------------------------------------------------------------
function faBits(n) { return [(n >> 2) & 1, (n >> 1) & 1, n & 1]; }

function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Yarım ve Tam Toplayıcı', 'İki bit + elde girişi = toplam ve elde çıkışı; 8 satırlık gerçeğin kapıları.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3), k3 = ep(u, 0.3, 0.46);
  const n = Math.floor(clock * 0.75) % 8;
  const A = (n >> 2) & 1, B2 = (n >> 1) & 1, Cin = n & 1;
  const S = A ^ B2 ^ Cin, Cout = (A & B2) | (Cin & (A ^ B2));

  // Sol: Yarım toplayıcı
  const P = { x: 60, y: 200, w: 460, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'YARIM TOPLAYICI', P.x + 22, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const hgx = P.x + 176;
  const xorG = gate(ctx, 'xor', hgx, P.y + 150, 30, { color: a, lw: 2.4 });
  const andG = gate(ctx, 'and', hgx, P.y + 242, 28, { color: C.amber, lw: 2.4 });
  // giriş rozetleri
  [[A, 'A', P.y + 128], [B2, 'B', P.y + 266]].forEach(([v, nm, by]) => {
    D.roundRect(ctx, P.x + 30, by - 15, 34, 30, 8);
    ctx.fillStyle = v ? withAlpha(a, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, String(v), P.x + 47, by + 1, { size: 15, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    T(ctx, nm, P.x + 47, by - 25, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  });
  // A yolu (x+112 düşey hattı) → XOR.ay ve AND.ay
  const laneA = P.x + 112, laneB = P.x + 124;
  const aTop = [[P.x + 64, P.y + 128], [laneA, P.y + 128], [laneA, xorG.ay], [xorG.ax, xorG.ay]];
  const aBot = [[laneA, andG.ay], [andG.ax, andG.ay]];
  const bTop = [[P.x + 64, P.y + 266], [laneB, P.y + 266], [laneB, xorG.by], [xorG.bx, xorG.by]];
  const bBot = [[laneB, andG.by], [andG.bx, andG.by]];
  polyline(ctx, aTop, { color: withAlpha(a, A ? 0.92 : 0.32), lw: 2.3 });
  polyline(ctx, aBot, { color: withAlpha(a, A ? 0.92 : 0.32), lw: 2.3 });
  polyline(ctx, bTop, { color: withAlpha(a, B2 ? 0.92 : 0.32), lw: 2.3 });
  polyline(ctx, bBot, { color: withAlpha(a, B2 ? 0.92 : 0.32), lw: 2.3 });
  if (A) pulsesAlong(ctx, aTop, clock, { count: 1, speed: 0.7, size: 3.4, color: C.mint, tail: 0.04 });
  if (B2) pulsesAlong(ctx, bTop, clock, { count: 1, speed: 0.7, size: 3.4, color: C.mint, tail: 0.04 });
  // S ve C çıkışları
  polyline(ctx, [[xorG.ox, xorG.oy], [P.x + 392, xorG.oy]], { color: withAlpha(a, S ? 0.95 : 0.32), lw: 2.6, glow: S ? 8 : 0 });
  polyline(ctx, [[andG.ox, andG.oy], [P.x + 392, andG.oy]], { color: withAlpha(C.amber, (A & B2) ? 0.95 : 0.32), lw: 2.6, glow: (A & B2) ? 8 : 0 });
  led(ctx, P.x + 406, xorG.oy, 12, S, a, 1);
  led(ctx, P.x + 406, andG.oy, 12, A & B2, C.amber, 1);
  T(ctx, 'S', P.x + 406, xorG.oy - 28, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, 'C', P.x + 406, andG.oy - 28, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, 'S = A ⊕ B', P.x + 26, P.y + 330, { size: 17, family: 'mono', weight: 600, color: a });
  T(ctx, 'C = A · B', P.x + 26, P.y + 362, { size: 17, family: 'mono', weight: 600, color: C.amber });
  T(ctx, `A=${A}, B=${B2} → S=${S}, C=${A & B2}`, P.x + 26, P.y + 296, { size: 12.5, family: 'mono', weight: 600, color: C.dim });

  // Orta: Tam toplayıcı
  const M = { x: 544, y: 200, w: 620, h: 424 };
  panel(ctx, M.x, M.y, M.w, M.h);
  T(ctx, 'TAM TOPLAYICI — 2 YARIM + OR', M.x + 22, M.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.25 });
  // giriş bitleri
  const inAy = M.y + 84, inBy = M.y + 128, inCy = M.y + 322;
  [[A, 'A', inAy], [B2, 'B', inBy], [Cin, 'Cin', inCy]].forEach(([v, nm, yy]) => {
    D.roundRect(ctx, M.x + 26, yy - 15, 34, 30, 8);
    ctx.fillStyle = v ? withAlpha(b, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, String(v), M.x + 43, yy + 1, { size: 15, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    T(ctx, nm, M.x + 43, yy - 24, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  });
  // HA1
  const hx1 = M.x + 190, hy1 = M.y + 118;
  D.roundRect(ctx, hx1 - 78, hy1 - 44, 156, 88, 12); ctx.fillStyle = 'rgba(143,140,255,0.08)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'Yarım toplayıcı 1', hx1, hy1 - 22, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  const hg1 = gate(ctx, 'xor', hx1 - 28, hy1 + 10, 15, { color: a, lw: 1.8 });
  const hg2 = gate(ctx, 'and', hx1 + 38, hy1 + 10, 13, { color: C.amber, lw: 1.8 });
  polyline(ctx, [[M.x + 60, inAy], [hx1 - 78, inAy], [hx1 - 78, hy1 - 3], [hg1.ax, hy1 - 3]], { color: withAlpha(a, A ? 0.9 : 0.35), lw: 2 });
  polyline(ctx, [[M.x + 60, inBy], [hx1 - 78, inBy], [hx1 - 78, hy1 + 3], [hg1.bx, hy1 + 3]], { color: withAlpha(a, B2 ? 0.9 : 0.35), lw: 2 });
  const axb = A ^ B2, ab = A & B2;
  polyline(ctx, [[hg1.ox, hy1 + 10], [hx1 + 62, hy1 + 10], [hx1 + 62, hy1 - 26], [hx1 + 100, hy1 - 26]], { color: withAlpha(a, axb ? 0.95 : 0.4), lw: 2.2 });
  T(ctx, `A⊕B=${axb}`, hx1 + 84, hy1 - 38, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // HA2
  const hx2 = M.x + 406, hy2 = M.y + 238;
  D.roundRect(ctx, hx2 - 84, hy2 - 50, 168, 100, 12); ctx.fillStyle = 'rgba(90,215,232,0.07)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.45); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'Yarım toplayıcı 2', hx2, hy2 - 28, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
  const hg3 = gate(ctx, 'xor', hx2 - 30, hy2 + 12, 15, { color: b, lw: 1.8 });
  const hg4 = gate(ctx, 'and', hx2 + 38, hy2 + 12, 13, { color: C.mint, lw: 1.8 });
  polyline(ctx, [[hx1 + 100, hy1 - 26], [hx2 - 84, hy1 - 26], [hx2 - 84, hy2 - 4], [hg3.ax, hy2 - 4]], { color: withAlpha(a, axb ? 0.9 : 0.4), lw: 2.2 });
  polyline(ctx, [[M.x + 60, inCy], [hx2 - 84, inCy], [hx2 - 84, hy2 + 4], [hg3.bx, hy2 + 4]], { color: withAlpha(b, Cin ? 0.9 : 0.4), lw: 2.2 });
  polyline(ctx, [[hg3.ox, hy2 + 12], [M.x + M.w - 84, hy2 + 12]], { color: withAlpha(C.mint, S ? 0.95 : 0.35), lw: 2.6, glow: S ? 8 : 0 });
  led(ctx, M.x + M.w - 58, hy2 + 12, 12, S, C.mint);
  T(ctx, 'S', M.x + M.w - 58, hy2 - 18, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  // OR
  const org = gate(ctx, 'or', M.x + 300, M.y + 352, 20, { color: C.amber, lw: 2.2 });
  const carryTopY = org.ay, carryBotY = org.by;
  const p1 = [[hx1 + 62, hy1 + 26], [hx1 + 62, carryTopY], [org.ax, carryTopY]];
  const p2 = [[hg4.ox, hy2 + 12], [hg4.ox + 16, hy2 + 12], [hg4.ox + 16, carryBotY], [org.bx, carryBotY]];
  polyline(ctx, p1, { color: withAlpha(C.amber, ab ? 0.9 : 0.4), lw: 2 });
  polyline(ctx, p2, { color: withAlpha(C.amber, (Cin & axb) ? 0.9 : 0.4), lw: 2 });
  const coutY = org.oy;
  polyline(ctx, [[org.ox, coutY], [M.x + M.w - 84, coutY]], { color: withAlpha(C.amber, Cout ? 0.95 : 0.35), lw: 2.6, glow: Cout ? 8 : 0 });
  led(ctx, M.x + M.w - 58, coutY, 12, Cout, C.amber);
  T(ctx, 'Cout', M.x + M.w - 58, coutY + 30, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, 'Cout = A·B + Cin·(A⊕B)', M.x + 22, M.y + M.h - 16, { size: 12.5, family: 'mono', weight: 600, color: C.amber });
  // Toplama denklemi
  T(ctx, `${A} + ${B2} + ${Cin} = ${(2 * Cout + S).toString(2).padStart(2, '0')}₂`, M.x + M.w - 24, M.y + 72, { size: 19, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
  T(ctx, `= ${A + B2 + Cin} (onluk)`, M.x + M.w - 24, M.y + 98, { size: 12, family: 'mono', color: C.dim, align: 'right' });

  // Sağ: doğruluk tablosu
  const R = { x: 1188, y: 200, w: 352, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'TAM TOPLAYICI TABLOSU', R.x + 22, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  const cx = [R.x + 42, R.x + 92, R.x + 142, R.x + 204, R.x + 266];
  ['A', 'B', 'Cin', 'S', 'Cout'].forEach((h, i) => T(ctx, h, cx[i], R.y + 64, { size: 11.5, family: 'mono', weight: 600, color: i >= 3 ? a : C.dim, align: 'center' }));
  for (let m = 0; m < 8; m++) {
    const yy = R.y + 78 + m * 39;
    const [ra, rb, rc] = faBits(m);
    const rs = ra ^ rb ^ rc, rco = (ra & rb) | (rc & (ra ^ rb));
    const on = m === n;
    D.roundRect(ctx, R.x + 16, yy - 2, R.w - 32, 34, 8);
    ctx.fillStyle = on ? withAlpha(C.mint, 0.18) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(C.mint, 0.6) : 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1; ctx.stroke();
    [ra, rb, rc, rs, rco].forEach((v, i) => T(ctx, String(v), cx[i], yy + 18, { size: 13.5, family: 'mono', weight: i >= 3 ? 700 : 600, color: i >= 3 ? (v ? a : C.faint) : (on ? '#fff' : C.dim), align: 'center' }));
  }
  void k1; void k2; void k3;

  // Alt kartlar
  const cards = [
    ['YARIM TOPLAYICI', 'S = A ⊕ B', 'C = A · B · 2 çıkış, 2 giriş', a, k1],
    ['TAM TOPLAYICI', 'S = A ⊕ B ⊕ Cin', 'Cout = AB + Cin(A ⊕ B)', C.amber, k2],
    ['ÖLÇEK', '4 bit = 4 tam toplayıcı', 'Ripple-carry zinciri ya da CLA', C.mint, k3],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Ripple-Carry'den Carry-Lookahead'a
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header("Ripple-Carry'den Carry-Lookahead'a", "Elde zinciri yavaştır; üretme ve yayma sinyalleri bütün eldeleri paralel hesaplar.");
  const k1 = ep(u, 0.02, 0.15), k2 = ep(u, 0.18, 0.34), k3 = ep(u, 0.36, 0.52);
  const A = [1, 1, 0, 1], B = [0, 1, 1, 0]; // LSB first: A=1011 (11), B=0110 (6) → 10001 (17)
  // Hesapla
  let carry = 0; const sums = [], carries = [];
  for (let i = 0; i < 4; i++) { carries.push(carry); sums.push(A[i] ^ B[i] ^ carry); carry = (A[i] & B[i]) | (carry & (A[i] ^ B[i])); }
  carries.push(carry);

  // Sol: ripple-carry
  const P = { x: 60, y: 200, w: 760, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'RIPPLE-CARRY — ELDE BASAMAK BASAMAK YAYILIR', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const rippleT = mod(clock * 0.55, 1.9); // 0..1.9
  const reached = (i) => rippleT >= 0.25 + i * 0.36;
  for (let i = 0; i < 4; i++) {
    const bx = P.x + 56 + (3 - i) * 168, by = P.y + 150; // MSB solda görünsün: i=3 solda, i=0 sağda
    const arrived = reached(i);
    const col = arrived ? a : C.dim;
    D.roundRect(ctx, bx, by, 120, 96, 14);
    ctx.fillStyle = arrived ? D.mix('#0b1326', a, 0.16) : 'rgba(10,16,30,0.8)'; ctx.fill();
    ctx.strokeStyle = withAlpha(col, arrived ? 0.8 : 0.28); ctx.lineWidth = 1.8; ctx.stroke();
    T(ctx, 'FA', bx + 60, by + 30, { size: 17, family: 'display', weight: 600, color: arrived ? '#fff' : C.dim, align: 'center' });
    T(ctx, `A=${A[i]}  B=${B[i]}`, bx + 60, by + 56, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    T(ctx, `Cin=${carries[i]} → Cout=${carries[i + 1]}`, bx + 60, by + 78, { size: 10.8, family: 'mono', weight: 600, color: arrived ? C.amber : C.faint, align: 'center' });
    // sum çıkışı yukarı
    const sy = by - 44;
    D.line(ctx, bx + 60, by, bx + 60, sy + 14, { color: withAlpha(arrived ? C.mint : C.dim, arrived ? 0.9 : 0.3), lw: 2.4 });
    led(ctx, bx + 60, sy, 10, arrived && sums[i], C.mint, 1);
    T(ctx, `S${i}`, bx + 60, sy - 22, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  }
  // Elde bağlantıları (sağdan sola: bit0 → bit1 → bit2 → bit3 → Cout)
  for (let i = 0; i < 3; i++) {
    const x1 = P.x + 56 + (3 - i) * 168, x2 = x1 - 48;
    const yy = P.y + 150 + 80;
    const pts = [[x1, yy], [x1 - 20, yy], [x1 - 20, yy + 22], [x2, yy + 22], [x2 + 24, yy + 22]];
    polyline(ctx, [[x1, yy], [x1 - 24, yy], [x1 - 24, yy + 20], [x2, yy + 20]], { color: withAlpha(C.amber, reached(i) ? 0.85 : 0.28), lw: 2.4 });
    if (reached(i) && carries[i + 1]) pulsesAlong(ctx, [[x1, yy], [x1 - 24, yy], [x1 - 24, yy + 20], [x2, yy + 20]], clock, { count: 1, speed: 0.8, size: 4, color: C.amber, tail: 0.08 });
    void pts;
  }
  // c0 girişi ve Cout
  D.line(ctx, P.x + 56 + 3 * 168 + 120, P.y + 230, P.x + 56 + 3 * 168 + 148, P.y + 230, { color: withAlpha(C.amber, reached(0) ? 0.85 : 0.3), lw: 2.2 });
  T(ctx, 'Cin=0', P.x + 56 + 3 * 168 + 152, P.y + 234, { size: 11, family: 'mono', color: C.amber });
  const coutX = P.x + 56 - 36;
  D.line(ctx, P.x + 56, P.y + 230, coutX + 18, P.y + 230, { color: withAlpha(C.amber, reached(3) ? 0.9 : 0.3), lw: 2.4 });
  led(ctx, coutX, P.y + 230, 11, reached(3) && carries[4], C.amber);
  T(ctx, 'Cout', coutX, P.y + 258, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  // Sonuç
  const sumStr = [sums[3], sums[2], sums[1], sums[0]].join('');
  T(ctx, `A = 1011₂ (11)   B = 0110₂ (6)   →   S = ${sumStr}₂ (${carries[4] ? 16 : 0} + ${sumStr.length ? parseInt(sumStr.slice(1), 2) : 0} = 17)`, P.x + 24, P.y + P.h - 30, { size: 13.5, family: 'mono', weight: 600, color: reached(3) ? C.mint : C.dim });
  T(ctx, 'En kötü durumda elde 4 basamak boyunca yayılır: 4 × t_carry', P.x + 24, P.y + P.h - 8, { size: 11.5, color: C.faint });

  // Sağ: CLA
  const R = { x: 848, y: 200, w: 692, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, "CARRY-LOOKAHEAD — ÜRET & YAY, PARALEL HESAPLA", R.x + 24, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const g = A.map((ai, i) => ai & B[i]), p = A.map((ai, i) => ai ^ B[i]);
  const claCarry = [0]; for (let i = 0; i < 4; i++) claCarry.push(g[i] | (p[i] & claCarry[i]));
  const claT = mod(clock * 0.55 + 0.7, 1.9);
  const claReady = claT >= 0.28;
  // G/P kutuları
  const gy = R.y + 86;
  for (let i = 0; i < 4; i++) {
    const bx = R.x + 40 + (3 - i) * 156, on = claReady;
    D.roundRect(ctx, bx, gy, 132, 54, 11);
    ctx.fillStyle = on ? withAlpha(b, 0.14) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = withAlpha(b, on ? 0.65 : 0.25); ctx.lineWidth = 1.4; ctx.stroke();
    T(ctx, `G${i}=${g[i]}  P${i}=${p[i]}`, bx + 66, gy + 22, { size: 12.5, family: 'mono', weight: 600, color: on ? '#f4f8ff' : C.dim, align: 'center' });
    T(ctx, `A${i}=${A[i]} B${i}=${B[i]}`, bx + 66, gy + 42, { size: 10.5, family: 'mono', color: C.faint, align: 'center' });
    if (on) D.glowDot(ctx, bx + 10, gy + 10, 2.2, b, 10, 1);
  }
  // Lookahead ağı (paralel oklar) → eldeler
  const ly = R.y + 196;
  for (let i = 1; i <= 4; i++) {
    const yy = ly + (i - 1) * 42;
    const on = claReady && claCarry[i];
    D.arrow(ctx, R.x + 40, gy + 54, R.x + 40, yy, { color: withAlpha(b, claReady ? 0.75 : 0.25), lw: 2.2, head: 8 });
    D.roundRect(ctx, R.x + 54, yy - 15, R.w - 84, 32, 8);
    ctx.fillStyle = on ? withAlpha(C.amber, 0.16) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = withAlpha(C.amber, on ? 0.6 : 0.18); ctx.lineWidth = 1.2; ctx.stroke();
    const expr = i === 1 ? 'C1 = G0 + P0·C0' : i === 2 ? 'C2 = G1 + P1·G0 + P1·P0·C0' : i === 3 ? 'C3 = G2 + P2·G1 + P2·P1·G0 + …' : 'C4 = G3 + P3·G2 + P3·P2·G1 + P3·P2·P1·G0 + …';
    T(ctx, expr, R.x + 70, yy + 1, { size: 12, family: 'mono', weight: 600, color: on ? C.amber : C.dim, baseline: 'middle' });
    T(ctx, `C${i} = ${claCarry[i]}`, R.x + R.w - 42, yy + 1, { size: 13, family: 'mono', weight: 700, color: on ? C.amber : C.faint, align: 'right', baseline: 'middle' });
  }
  T(ctx, `S = ${[sums[3], sums[2], sums[1], sums[0]].join('')}₂ (17) — bütün eldeler aynı anda hazır`, R.x + 24, R.y + R.h - 26, { size: 12.5, family: 'mono', weight: 600, color: C.mint });

  // Alt: gecikme karşılaştırması
  panel(ctx, 60, 636, 1480, 106, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  T(ctx, 'ELDE GECİKMESİ — 4 BİT (örnek: t_kapı = 0,08 ns)', 84, 668, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const bars = [
    ['RIPPLE (4 × t_carry)', 0.48, a, '0,48 ns'],
    ['CLA (2 seviye AND-OR)', 0.30, b, '0,30 ns'],
  ];
  bars.forEach(([l, v, col, lab], i) => {
    const yy = 686 + i * 26;
    T(ctx, l, 84, yy + 11, { size: 11.5, family: 'mono', weight: 600, color: col });
    K.meter(ctx, 330, yy + 2, 480, 12, (v / 0.6) * k2, { color: col });
    T(ctx, lab, 826, yy + 11, { size: 12, family: 'mono', weight: 600, color: '#f4f8ff' });
  });
  T(ctx, '32 bit ripple: 32 × 0,12 = 3,84 ns + XOR', 1516, 678, { size: 11.8, family: 'mono', color: C.dim, align: 'right' });
  T(ctx, '32 bit CLA: log₂(32) = 5 seviye + büyük fan-in', 1516, 702, { size: 11.8, family: 'mono', color: C.dim, align: 'right' });
  T(ctx, 'Alan ↔ gecikme dengesi', 1516, 726, { size: 12, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  void k1; void k3;
}

// ---------------------------------------------------------------------------
// s4 — ALU ve PLA
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('ALU ve PLA', 'ALU işlem seçer, bayrakları üretir; PLA iki düzlemde AND-OR mantığını programlar.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  // Operandlar
  const av = 12, bv = 5; // 1100, 0101
  const ops = [
    { name: 'ADD', code: '000', fn: (x, y) => (x + y) & 15, label: 'x + y' },
    { name: 'SUB', code: '001', fn: (x, y) => (x - y) & 15, label: 'x − y' },
    { name: 'AND', code: '010', fn: (x, y) => x & y, label: 'x & y' },
    { name: 'OR', code: '011', fn: (x, y) => x | y, label: 'x | y' },
    { name: 'XOR', code: '100', fn: (x, y) => x ^ y, label: 'x ^ y' },
    { name: 'SLT', code: '101', fn: (x, y) => (x < y ? 1 : 0), label: 'x < y ?' },
  ];
  const oi = Math.floor(clock * 0.5) % ops.length;
  const op = ops[oi];
  const res = op.fn(av, bv);
  const zero = res === 0, neg = (res & 8) !== 0, carry = (av + bv) > 15, ovf = false;
  const bin4 = (v) => v.toString(2).padStart(4, '0');

  // Sol: ALU
  const P = { x: 60, y: 200, w: 830, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, '4 BİT ALU — SONUÇ VE BAYRAKLAR', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // operandlar
  [['A', av, P.y + 92], ['B', bv, P.y + 152]].forEach(([nm, v, yy]) => {
    D.roundRect(ctx, P.x + 26, yy - 20, 144, 40, 10); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
    T(ctx, nm, P.x + 42, yy + 1, { size: 13, family: 'mono', weight: 600, color: b, baseline: 'middle' });
    T(ctx, `${bin4(v)}`, P.x + 78, yy + 1, { size: 15, family: 'mono', weight: 600, color: '#f4f8ff', baseline: 'middle' });
    T(ctx, `${v}`, P.x + 158, yy + 1, { size: 12, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' });
  });
  // ALU gövdesi
  const ax = P.x + 176, ay = P.y + 122, aw = 150, ah = 168;
  ctx.save(); ctx.beginPath();
  ctx.moveTo(ax, ay); ctx.lineTo(ax + 64, ay - 22); ctx.lineTo(ax + aw + 40, ay - 22); ctx.lineTo(ax + aw + 40, ay + ah + 22); ctx.lineTo(ax + 64, ay + ah + 22); ctx.lineTo(ax, ay + ah); ctx.closePath();
  ctx.fillStyle = D.mix('#0a1222', a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  T(ctx, 'ALU', ax + 100, ay + 70, { size: 27, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, '4 bit', ax + 100, ay + 96, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  // işlem seçme kodu
  D.roundRect(ctx, ax + 32, ay + ah + 38, 150, 34, 9); ctx.fillStyle = withAlpha(C.amber, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.6); ctx.lineWidth = 1.3; ctx.stroke();
  T(ctx, `işlem: ${op.code} = ${op.name}`, ax + 107, ay + ah + 56, { size: 13, family: 'mono', weight: 600, color: C.amber, align: 'center', baseline: 'middle' });
  polyline(ctx, [[ax + 107, ay + ah + 38], [ax + 107, ay + ah + 22]], { color: withAlpha(C.amber, 0.7), lw: 2, dash: [4, 4] });
  // operand kabloları
  polyline(ctx, [[P.x + 170, P.y + 92], [ax + 20, P.y + 92], [ax + 20, ay + 30], [ax, ay + 30]], { color: withAlpha(b, 0.7), lw: 2.4 });
  polyline(ctx, [[P.x + 170, P.y + 152], [ax + 36, P.y + 152], [ax + 36, ay + 52], [ax, ay + 52]], { color: withAlpha(b, 0.7), lw: 2.4 });
  pulsesAlong(ctx, [[P.x + 170, P.y + 92], [ax, ay + 30]], clock, { count: 2, speed: 0.8, size: 3.6, color: b });
  // sonuç
  const rx = ax + aw + 40, ry = ay + ah / 2;
  const outPts = [[rx, ry], [rx + 84, ry]];
  polyline(ctx, outPts, { color: withAlpha(C.mint, 0.9), lw: 2.8, glow: 8 });
  pulsesAlong(ctx, outPts, clock, { count: 2, speed: 0.8, size: 4, color: C.mint });
  T(ctx, 'Y', rx + 84, ry - 30, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, bin4(res), rx + 84, ry + 4, { size: 23, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  T(ctx, `= ${res}`, rx + 84, ry + 30, { size: 13, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  // operasyon tablosu
  const tx = P.x + 548, ty = P.y + 70;
  T(ctx, 'KOD', tx, ty, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'İŞLEM', tx + 58, ty, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'Y', tx + 208, ty, { size: 10.5, family: 'mono', weight: 600, color: C.dim, align: 'right' });
  ops.forEach((o, i) => {
    const yy = ty + 22 + i * 40, on = i === oi;
    D.roundRect(ctx, tx - 8, yy - 4, 248, 34, 8);
    ctx.fillStyle = on ? withAlpha(a, 0.2) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.6) : 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, o.code, tx + 6, yy + 14, { size: 11.5, family: 'mono', weight: 600, color: on ? C.amber : C.dim });
    T(ctx, o.name, tx + 58, yy + 14, { size: 12.5, family: 'mono', weight: 600, color: on ? '#fff' : C.dim });
    T(ctx, on ? String(o.fn(av, bv)) : '—', tx + 208, yy + 14, { size: 13, family: 'mono', weight: 600, color: on ? C.mint : C.faint, align: 'right' });
  });
  // Bayraklar
  [['Z', zero, 'sıfır'], ['N', neg, 'negatif'], ['C', carry, 'elde'], ['V', ovf, 'taşma']].forEach(([nm, on, sub], i) => {
    const fx = P.x + 176 + i * 92, fy = P.y + P.h - 48;
    D.roundRect(ctx, fx, fy, 76, 34, 9); ctx.fillStyle = on ? withAlpha(C.mint, 0.22) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(C.mint, 0.7) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, nm, fx + 16, fy + 18, { size: 13, family: 'mono', weight: 700, color: on ? C.mint : C.dim, baseline: 'middle' });
    T(ctx, on ? '1' : '0', fx + 60, fy + 18, { size: 13, family: 'mono', weight: 700, color: on ? '#fff' : C.faint, baseline: 'middle', align: 'right' });
  });
  T(ctx, 'Bayraklar', P.x + 26, P.y + P.h - 36, { size: 11.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'Z · N · C · V', P.x + 26, P.y + P.h - 14, { size: 12, family: 'mono', color: C.faint });

  // Sağ: PLA
  const R = { x: 918, y: 200, w: 622, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'PLA — PROGRAMLANABİLİR AND-OR DÜZLEMİ', R.x + 24, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.15 });
  // Girişler: A, A', B, B', C, C'
  const inY = R.y + 78, pb = R.y + 310;
  const cols = ['A', "A'", 'B', "B'", 'C', "C'"];
  const gx0 = R.x + 128, gstep = 44;
  cols.forEach((nm, i) => {
    const xx = gx0 + i * gstep;
    T(ctx, nm, xx, inY - 12, { size: 11.5, family: 'mono', weight: 600, color: i % 2 ? C.faint : b, align: 'center' });
    D.line(ctx, xx, inY, xx, pb, { color: 'rgba(255,255,255,0.13)', lw: 1.4 });
  });
  // 4 çarpım terimi (yatay hatlar)
  const terms = [
    { l: 'A·C′', dots: [0, 4], on: true },
    { l: 'B·C', dots: [2, 4], on: false },
    { l: 'A′·B', dots: [1, 2], on: false },
    { l: 'A·B·C', dots: [0, 2, 4], on: false },
  ];
  const ty0 = R.y + 116, tstep = 48;
  const activeTerm = Math.floor(clock * 0.7) % 4;
  terms.forEach((term, ti) => {
    const yy = ty0 + ti * tstep, on = ti === activeTerm;
    D.line(ctx, gx0 - 28, yy, gx0 + 5 * gstep + 90, yy, { color: withAlpha(on ? C.amber : a, on ? 0.95 : 0.35), lw: on ? 2.6 : 1.6, glow: on ? 8 : 0 });
    T(ctx, term.l, R.x + 24, yy + 1, { size: 11.5, family: 'mono', weight: 600, color: on ? C.amber : C.dim, baseline: 'middle' });
    term.dots.forEach((di) => D.circle(ctx, gx0 + di * gstep, yy, 4.4, { fill: on ? C.amber : a, alpha: on ? 1 : 0.75 }));
    if (on) pulsesAlong(ctx, [[gx0, yy], [gx0 + 5 * gstep + 90, yy]], clock, { count: 2, speed: 0.6, size: 3.8, color: C.amber });
  });
  // OR düzlemi
  const ox0 = R.x + 420;
  T(ctx, 'AND düzlemi', gx0, R.y + 62, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  T(ctx, 'OR düzlemi', ox0 + 54, R.y + 62, { size: 10.5, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  [['F1', [0, 2]], ['F2', [1, 3]]].forEach(([nm, tids], oi2) => {
    const ox = ox0 + oi2 * 96;
    D.line(ctx, ox, ty0 - 20, ox, ty0 + 3 * tstep + 12, { color: 'rgba(255,255,255,0.16)', lw: 1.5 });
    terms.forEach((term, ti) => {
      const yy = ty0 + ti * tstep;
      D.line(ctx, gx0 + 5 * gstep + 90, yy, ox, yy, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    });
    tids.forEach((ti) => D.circle(ctx, ox, ty0 + ti * tstep, 4.6, { fill: C.mint, alpha: 0.85 }));
    led(ctx, ox, pb + 8, 11, tids.includes(activeTerm) || tids.includes(activeTerm), C.mint, 1);
    T(ctx, nm, ox, pb + 38, { size: 12.5, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  });
  T(ctx, 'Nokta = bağlantı (sigorta/EEPROM hücresi)', R.x + 24, R.y + R.h - 46, { size: 11.5, color: C.dim });
  T(ctx, 'Her yatay hat bir çarpım terimi; OR düzlemi seçilenleri toplar.', R.x + 24, R.y + R.h - 24, { size: 11.5, color: C.faint });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['ALU', 'ADD · SUB · AND · OR · XOR · SLT', 'Sonuç ve Z/N/C/V bayrakları; dallar bayrağı kullanmaz', a, ep(u, 0.04, 0.18)],
    ['PLA', 'AND düzlemi → OR düzlemi', 'İki seviyeli SOP: düzenli gecikme, programlanabilir terimler', b, ep(u, 0.18, 0.32)],
    ['CPLD ATASI', 'PAL / GAL / PLA', 'Sabit OR’lu PAL, silinebilir GAL; LUT’ların kavramsal dedesi', C.mint, ep(u, 0.3, 0.46)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh02(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else scene4(E);
}
