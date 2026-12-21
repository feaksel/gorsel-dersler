// Bölüm 01 — Boolean Cebri ve Kapılar (4 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, bt, withAlpha, mod, clamp, lerp, TAU, gate, polyline, pulsesAlong, led, chip, statCard, kmap, arrows } = K;
void arrows;

function badgeIn(ctx, x, y, label, bit, color) {
  D.roundRect(ctx, x, y - 15, 34, 30, 8);
  ctx.fillStyle = bit ? withAlpha(color, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill();
  ctx.strokeStyle = bit ? withAlpha(color, 0.85) : 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, String(bit), x + 17, y + 1, { size: 17, family: 'mono', weight: 700, color: bit ? '#fff' : C.faint, align: 'center', baseline: 'middle' });
}

// ---------------------------------------------------------------------------
// s1 — Boolean Cebri ve Üç Temel Kapı
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Boolean Cebri ve Üç Temel Kapı', 'AND, OR, NOT: iki değer, üç işlem ve doğruluk tabloları.');
  const step = Math.floor(clock * 0.85) % 4;
  const A = (step >> 1) & 1, B = step & 1;
  const k = ep(u, 0.03, 0.16);

  const defs = [
    { name: 'AND', tr: 'VE', expr: 'F = A · B', color: a, out: A & B, rows: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]] },
    { name: 'OR', tr: 'VEYA', expr: 'F = A + B', color: C.amber, out: A | B, rows: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]] },
    { name: 'NOT', tr: 'DEĞİL', expr: "F = A'", color: b, out: A ^ 1, rows: [[0, null, 1], [1, null, 0]] },
  ];
  defs.forEach((d, i) => {
    const x = 60 + i * 496, y = 200, w = 472, h = 418;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101e', d.color, 0.05), stroke: withAlpha(d.color, 0.28 + 0.14 * k), r: 18 });
    T(ctx, d.name + ' · ' + d.tr, x + 24, y + 36, { size: 24, family: 'display', weight: 600, color: d.color });
    T(ctx, d.expr, x + w - 24, y + 36, { size: 15, family: 'mono', weight: 600, color: '#f4f8ff', align: 'right' });

    // Kapı ve girişler
    const gy = y + 172, gs = 34, gx = x + 120;
    const g = gate(ctx, d.name.toLowerCase(), gx, gy, gs, { color: d.color, lw: 2.8 });
    const ax = x + 26, bx = x + 26;
    const ay = d.name === 'NOT' ? gy : gy - 0.3 * gs, by = gy + 0.3 * gs;
    badgeIn(ctx, ax, ay, 'A', A, d.color);
    if (d.name !== 'NOT') badgeIn(ctx, bx, by, 'B', B, d.color);
    T(ctx, 'A', ax + 17, ay - 25, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    if (d.name !== 'NOT') T(ctx, 'B', bx + 17, by - 25, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    const wireA = [[ax + 34, ay], [g.ax, ay]];
    polyline(ctx, wireA, { color: withAlpha(d.color, A ? 0.9 : 0.3), lw: 2.6 });
    if (A) pulsesAlong(ctx, wireA, clock, { count: 1, speed: 0.9, size: 3.6, color: d.color, tail: 0.05 });
    if (d.name !== 'NOT') {
      const wireB = [[bx + 34, by], [g.bx, by]];
      polyline(ctx, wireB, { color: withAlpha(d.color, B ? 0.9 : 0.3), lw: 2.6 });
      if (B) pulsesAlong(ctx, wireB, clock, { count: 1, speed: 0.9, size: 3.6, color: d.color, tail: 0.05 });
    }
    const wireO = [[g.ox, gy], [x + 182, gy]];
    polyline(ctx, wireO, { color: withAlpha(d.color, d.out ? 0.95 : 0.3), lw: 2.8, glow: d.out ? 8 : 0 });
    if (d.out) pulsesAlong(ctx, wireO, clock, { count: 1, speed: 0.9, size: 4, color: d.color, tail: 0.05 });
    led(ctx, x + 202, gy, 14, d.out, d.color, 1);
    T(ctx, 'F', x + 202, gy - 32, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    T(ctx, String(d.out), x + 202, gy + 38, { size: 19, family: 'mono', weight: 700, color: d.out ? d.color : C.faint, align: 'center' });

    // Doğruluk tablosu (sağ)
    const tx = x + 236, ty = y + 88, tw = 212, rh = 46;
    const cA = tx + 34, cB = tx + 88, cF = tx + 158;
    T(ctx, 'A', cA, ty - 12, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    if (d.name !== 'NOT') T(ctx, 'B', cB, ty - 12, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    T(ctx, 'F', cF, ty - 12, { size: 11.5, family: 'mono', weight: 600, color: d.color, align: 'center' });
    d.rows.forEach(([ra, rb, rf], ri) => {
      const yy = ty + ri * rh;
      const active = d.name === 'NOT' ? ra === A : (ra === A && rb === B);
      D.roundRect(ctx, tx, yy, tw, rh - 7, 9);
      ctx.fillStyle = active ? withAlpha(d.color, 0.2) : 'rgba(255,255,255,0.028)'; ctx.fill();
      ctx.strokeStyle = active ? withAlpha(d.color, 0.65) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = active ? 1.5 : 1; ctx.stroke();
      T(ctx, String(ra), cA, yy + 20, { size: 15, family: 'mono', weight: 600, color: '#f2f6fd', align: 'center' });
      if (d.name !== 'NOT') T(ctx, String(rb), cB, yy + 20, { size: 15, family: 'mono', weight: 600, color: '#f2f6fd', align: 'center' });
      T(ctx, String(rf), cF, yy + 20, { size: 15, family: 'mono', weight: 700, color: rf ? d.color : C.faint, align: 'center' });
    });
    const live = d.name === 'NOT' ? 'A = ' + A + '  →  F = ' + d.out : 'A = ' + A + ', B = ' + B + '  →  F = ' + d.out;
    T(ctx, live, x + 24, y + h - 24, { size: 12.5, family: 'mono', weight: 600, color: withAlpha(d.color, 0.92) });
    T(ctx, `${d.rows.length} satır`, x + w - 24, y + h - 24, { size: 11.5, family: 'mono', color: C.faint, align: 'right' });
  });

  // Alt şerit: girişlerin zaman içinde değişimi
  panel(ctx, 60, 636, 1480, 106, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  T(ctx, 'GİRİŞLERİN TARAMASI', 84, 668, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.4 });
  const bitNames = ['A', 'B'];
  bitNames.forEach((nm, i) => {
    const yy = 696 + i * 22;
    T(ctx, nm, 90, yy + 1, { size: 12, family: 'mono', weight: 600, color: C.dim });
    const segs = [];
    for (let k2 = 0; k2 < 8; k2++) segs.push({ from: k2, to: k2 + 1, v: nm === 'A' ? (k2 >> 1) & 1 : k2 & 1 });
    K.bitWave(ctx, 130, yy, 400, 12, segs, 8, { color: i ? C.amber : a, lw: 2.2, glow: 6 });
  });
  const curX = 130 + ((clock * 0.85) % 8) / 8 * 400;
  K.cursorLine(ctx, curX, 682, 734, { color: '#fff', alpha: 0.6 });
  const combos = ['00', '01', '10', '11'];
  combos.forEach((cb, i) => {
    const on = i === step;
    D.roundRect(ctx, 590 + i * 110, 676, 96, 34, 9);
    ctx.fillStyle = on ? withAlpha(a, 0.24) : 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.7) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, 'A B = ' + cb, 638 + i * 110, 694, { size: 12, family: 'mono', weight: 600, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
  });
  T(ctx, 'Her 2^n giriş bir satır; 3 girişli fonksiyon 8 satır olur.', 1480, 716, { size: 12.5, color: C.dim, align: 'right' });
  T(ctx, `t = ${K.fmt(clock % 10, 1)} s`, 1480, 680, { size: 11, family: 'mono', color: C.faint, align: 'right' });
}

// ---------------------------------------------------------------------------
// s2 — De Morgan ve NAND'ın Evrenselliği
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header("De Morgan ve NAND'ın Evrenselliği", "Tersin tersi, terslerin işlemidir; tek bir NAND kapısı bütün devreyi kurar.");
  const k = ep(u, 0.03, 0.16);
  const step = Math.floor(clock * 0.7) % 4;
  const A = (step >> 1) & 1, B = step & 1;
  // Sol panel: De Morgan
  const P = { x: 60, y: 200, w: 700, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'DE MORGAN — KABARCIĞI KAPIDAN GEÇİR', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  T(ctx, "(A · B)'  =  A' + B'", P.x + 24, P.y + 72, { size: 23, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, "(A + B)'  =  A' · B'", P.x + 24, P.y + 108, { size: 23, family: 'mono', weight: 600, color: '#f5f9fe' });
  // Görsel: NAND = tersli OR (birinci yasa)
  const gy = P.y + 216;
  badgeIn(ctx, P.x + 36, gy - 11.4, 'A', A, a); badgeIn(ctx, P.x + 36, gy + 11.4, 'B', B, a);
  const g1 = gate(ctx, 'nand', P.x + 168, gy, 38, { color: a, lw: 2.6 });
  polyline(ctx, [[P.x + 70, gy - 11.4], [g1.ax, gy - 11.4]], { color: withAlpha(a, A ? 0.9 : 0.3), lw: 2.4 });
  polyline(ctx, [[P.x + 70, gy + 11.4], [g1.bx, gy + 11.4]], { color: withAlpha(a, B ? 0.9 : 0.3), lw: 2.4 });
  const outN = (A & B) ^ 1;
  polyline(ctx, [[g1.ox, gy], [P.x + 258, gy]], { color: withAlpha(a, outN ? 0.95 : 0.35), lw: 2.6 });
  led(ctx, P.x + 276, gy, 10, outN, a);
  T(ctx, `(A·B)' = ${outN}`, P.x + 258, gy - 34, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // Eşit olan: A' + B'
  const gx2 = P.x + 430;
  badgeIn(ctx, gx2 - 98, gy - 28, 'A', A, b); badgeIn(ctx, gx2 - 98, gy + 28, 'B', B, b);
  const nA = gate(ctx, 'not', gx2 - 26, gy - 28, 22, { color: b, lw: 2.2 });
  const nB = gate(ctx, 'not', gx2 - 26, gy + 28, 22, { color: b, lw: 2.2 });
  const oR = gate(ctx, 'or', gx2 + 96, gy, 34, { color: b, lw: 2.4 });
  polyline(ctx, [[gx2 - 64, gy - 28], [nA.ax, gy - 28]], { color: withAlpha(b, 0.7), lw: 2.2 });
  polyline(ctx, [[gx2 - 64, gy + 28], [nB.ax, gy + 28]], { color: withAlpha(b, 0.7), lw: 2.2 });
  polyline(ctx, [[nA.ox, gy - 28], [nA.ox + 12, gy - 28], [nA.ox + 12, oR.ay], [oR.ax, oR.ay]], { color: withAlpha(b, 0.75), lw: 2.2 });
  polyline(ctx, [[nB.ox, gy + 28], [nB.ox + 18, gy + 28], [nB.ox + 18, oR.by], [oR.bx, oR.by]], { color: withAlpha(b, 0.75), lw: 2.2 });
  const outO = (A ^ 1) | (B ^ 1);
  polyline(ctx, [[oR.ox, gy], [gx2 + 196, gy]], { color: withAlpha(b, outO ? 0.95 : 0.35), lw: 2.6 });
  led(ctx, gx2 + 212, gy, 10, outO, b);
  T(ctx, `A' + B' = ${outO}`, gx2 + 106, gy - 66, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'center' });
  // Eşitlik göstergesi
  const eq = outN === outO;
  K.pill(ctx, P.x + P.w - 24, P.y + 92, eq ? '✓ İKİ TARAF EŞİT' : '✗', eq ? C.mint : C.red, { align: 'right', solid: eq, size: 11.5 });
  T(ctx, 'Sağdaki devre, soldaki NAND ile aynı doğruluk tablosunu üretir.', P.x + 24, P.y + 322, { size: 12.5, color: C.dim });
  T(ctx, 'Her iki tarafta da 3 NAND / 3 kapı aynı işi yapar; seçim gecikme, alan ve teknolojiye göre yapılır.', P.x + 24, P.y + 350, { size: 12, color: C.faint });
  // Sembolik kapı hücreleri
  T(ctx, 'NAND = (A·B)′', P.x + P.w - 24, P.y + P.h - 20, { size: 14, family: 'mono', weight: 600, color: a, align: 'right' });

  // Sağ panel: NAND'dan NOT, AND, OR
  const R = { x: 780, y: 200, w: 760, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, "NAND'DAN NOT, AND VE OR — EVRENSEL KAPI", R.x + 24, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const rows = [
    ['NOT', (x, y) => { const g = gate(ctx, 'nand', x, y, 24, { color: b, lw: 2.2 }); polyline(ctx, [[x - 52, y - 8], [g.ax, y - 8], [g.ax, g.ay]], { color: b, lw: 2 }); polyline(ctx, [[x - 52, y + 8], [g.bx, y + 8], [g.bx, g.by]], { color: b, lw: 2 }); led(ctx, g.ox + 18, y, 8, A ^ 1, b); return g.ox + 18; }],
    ['AND', (x, y) => { const n1 = gate(ctx, 'nand', x, y, 22, { color: a, lw: 2.2 }); const n2 = gate(ctx, 'nand', x + 104, y, 22, { color: a, lw: 2.2 }); polyline(ctx, [[n1.ox, y], [n1.ox + 16, y], [n1.ox + 16, n2.ay], [n2.ax, n2.ay]], { color: a, lw: 2 }); polyline(ctx, [[n1.ox + 16, y], [n1.ox + 16, n2.by], [n2.bx, n2.by]], { color: a, lw: 2 }); led(ctx, n2.ox + 16, y, 8, A & B, a); return n2.ox + 16; }],
    ['OR', (x, y) => { const n1 = gate(ctx, 'nand', x, y - 30, 18, { color: C.amber, lw: 2 }); const n2 = gate(ctx, 'nand', x, y + 30, 18, { color: C.amber, lw: 2 }); const n3 = gate(ctx, 'nand', x + 106, y, 22, { color: C.amber, lw: 2.2 }); polyline(ctx, [[n1.ox, y - 30], [n1.ox + 18, y - 30], [n1.ox + 18, n3.ay], [n3.ax, n3.ay]], { color: C.amber, lw: 2 }); polyline(ctx, [[n2.ox, y + 30], [n2.ox + 18, y + 30], [n2.ox + 18, n3.by], [n3.bx, n3.by]], { color: C.amber, lw: 2 }); led(ctx, n3.ox + 16, y, 8, A | B, C.amber); return n3.ox + 16; }],
  ];
  rows.forEach(([nm, fn], ri) => {
    const yy = R.y + 108 + ri * 98;
    D.roundRect(ctx, R.x + 20, yy - 46, R.w - 40, 86, 12); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.065)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, nm, R.x + 40, yy + 4, { size: 17, family: 'display', weight: 600, color: '#f4f8fd' });
    T(ctx, ri === 0 ? '1 NAND' : ri === 1 ? '2 NAND' : '3 NAND', R.x + 40, yy + 24, { size: 10.5, family: 'mono', color: C.dim });
    badgeIn(ctx, R.x + 150, yy - 18, 'A', A, ri === 2 ? C.amber : ri === 1 ? a : b);
    if (ri > 0) badgeIn(ctx, R.x + 150, yy + 18, 'B', B, ri === 2 ? C.amber : ri === 1 ? a : b);
    const outX = fn(R.x + 250, yy);
    T(ctx, `F = ${ri === 0 ? A ^ 1 : ri === 1 ? A & B : A | B}`, outX + 22, yy + 4, { size: 11.5, family: 'mono', weight: 600, color: C.dim });
  });

  // Alt: 7400 çipi
  panel(ctx, 60, 636, 1480, 106, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  chip(ctx, 96, 652, 210, 74, { label: '7400', sub: '4 × 2-girişli NAND', color: a, pins: 6, pulseT: clock });
  T(ctx, 'Bir kılıfta dört bağımsız NAND kapısı: her biri iki giriş, bir çıkış ve ortak besleme.', 336, 692, { size: 13.5, color: C.dim });
  T(ctx, 'Evrensel kapı: AND, OR, NOT ve dolayısıyla her Boolean fonksiyonu yalnız NAND ile kurulur.', 336, 718, { size: 12, color: C.faint });
  ['A', 'B', 'C', 'D'].forEach((ch, i) => K.pill(ctx, 1150 + i * 92, 690, `NAND ${ch}`, i === (Math.floor(clock * 1.2) % 4) ? C.mint : C.dim, { align: 'center', solid: i === (Math.floor(clock * 1.2) % 4), size: 11.5 }));
}

// ---------------------------------------------------------------------------
// s3 — CMOS Kapılarının İçi
// ---------------------------------------------------------------------------
function cmosInverter(ctx, x, y, vin, t, color, accent2) {
  const vddY = y - 150, outY = y - 4, gndY = y + 140;
  // Raylar
  D.line(ctx, x - 130, vddY, x + 150, vddY, { color: withAlpha(C.amber, 0.8), lw: 2.6 });
  T(ctx, 'VDD = 3,3 V', x - 130, vddY - 12, { size: 11.5, family: 'mono', weight: 600, color: C.amber });
  D.line(ctx, x - 130, gndY, x + 150, gndY, { color: 'rgba(214,228,246,0.45)', lw: 2.4 });
  T(ctx, 'GND = 0 V', x - 130, gndY + 22, { size: 11.5, family: 'mono', weight: 600, color: C.dim });

  // PMOS (üst) — kaynak VDD'de, drenaj çıkışta
  const pmY = y - 84;
  D.line(ctx, x, vddY, x, pmY - 26, { color: withAlpha(C.amber, vin ? 0.3 : 0.95), lw: 3.2, glow: vin ? 0 : 8 });
  // gövde: channel bar + gate bar + source/drain
  D.line(ctx, x, pmY - 26, x, pmY + 26, { color: withAlpha('#e7edf8', 0.8), lw: 4.5 });
  D.line(ctx, x + 12, pmY - 20, x + 12, pmY + 20, { color: withAlpha(C.amber, vin ? 0.4 : 0.95), lw: 3.2 });
  D.line(ctx, x, pmY + 26, x, outY, { color: withAlpha(C.amber, vin ? 0.3 : 0.95), lw: 3.2, glow: vin ? 0 : 8 });
  D.circle(ctx, x + 22, pmY, 5.5, { fill: '#0b1224', stroke: C.amber, lw: 2 }); // invertör balonu (PMOS)
  T(ctx, 'PMOS', x - 86, pmY + 4, { size: 12.5, family: 'mono', weight: 600, color: C.amber });
  // NMOS (alt)
  const nmY = y + 66;
  D.line(ctx, x, outY, x, nmY - 26, { color: withAlpha(accent2, vin ? 0.95 : 0.3), lw: 3.2, glow: vin ? 8 : 0 });
  D.line(ctx, x, nmY - 26, x, nmY + 26, { color: withAlpha('#e7edf8', 0.8), lw: 4.5 });
  D.line(ctx, x + 12, nmY - 20, x + 12, nmY + 20, { color: withAlpha(accent2, vin ? 0.95 : 0.4), lw: 3.2 });
  D.line(ctx, x, nmY + 26, x, gndY, { color: withAlpha(accent2, vin ? 0.95 : 0.3), lw: 3.2, glow: vin ? 8 : 0 });
  T(ctx, 'NMOS', x - 86, nmY + 4, { size: 12.5, family: 'mono', weight: 600, color: accent2 });
  // Gate bağlantısı
  const gx = x - 58;
  D.line(ctx, x + 12, pmY, gx, pmY, { color: withAlpha('#e7edf8', 0.5), lw: 2 });
  D.line(ctx, x + 12, nmY, gx, nmY, { color: withAlpha('#e7edf8', 0.5), lw: 2 });
  D.line(ctx, gx, pmY, gx, nmY, { color: withAlpha('#e7edf8', 0.65), lw: 2.4 });
  D.line(ctx, gx, y - 10, gx - 40, y - 10, { color: withAlpha('#e7edf8', 0.75), lw: 2.4 });
  D.glowDot(ctx, gx - 40, y - 10, 4.4, vin ? accent2 : C.amber, 12, 1);
  T(ctx, `Vin = ${vin}`, gx - 46, y - 28, { size: 10.5, family: 'mono', weight: 600, color: vin ? accent2 : C.amber, align: 'right' });
  // Çıkış düğümü
  const outX = x + 116, outVal = vin ? 0 : 1;
  D.line(ctx, x, outY, outX, outY, { color: withAlpha('#ffffff', 0.7), lw: 2.6 });
  D.glowDot(ctx, x, outY, 5, outVal ? C.amber : accent2, 14, vin ? 0 : 1);
  D.glowDot(ctx, x, outY, 5, outVal ? C.amber : accent2, 14, vin ? 1 : 0);
  led(ctx, outX + 8, outY, 15, outVal, outVal ? C.amber : accent2, 1);
  T(ctx, 'Vout', outX + 8, outY - 30, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, outVal ? '≈ 3,3 V' : '≈ 0 V', outX + 8, outY + 38, { size: 13, family: 'mono', weight: 600, color: outVal ? C.amber : accent2, align: 'center' });
  // Akım yolu ok işaretleri
  if (!vin) { pulsesAlong(ctx, [[x, vddY], [x, pmY - 26], [x, pmY], [x, pmY + 26], [x, outY]], t, { count: 2, speed: 0.55, size: 4, color: C.amber, tail: 0.07 }); }
  else { pulsesAlong(ctx, [[x, outY], [x, nmY - 26], [x, nmY], [x, nmY + 26], [x, gndY]], t, { count: 2, speed: 0.55, size: 4, color: accent2, tail: 0.07 }); }
  return { vddY, outY, gndY, nmY, pmY, outVal };
}

function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('CMOS Kapılarının İçi', 'PMOS ve NMOS birbirini tamamlar: mantık seviyesi, iletim yoluyla kurulur.');
  const k = ep(u, 0.03, 0.16);
  const phase = Math.floor(clock * 0.42) % 2;
  const vin = phase;
  const vout = vin ? 0 : 1;

  // Sol panel: CMOS evirici
  const P = { x: 60, y: 200, w: 660, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'CMOS EVİRİCİ — TRANSİSTÖR SEVİYESİ', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const inv = cmosInverter(ctx, P.x + 310, P.y + 178, vin, clock, C.amber, b);
  // alt açıklama
  T(ctx, vin ? 'Vin = 1 → NMOS iletir, PMOS keser → Vout = 0' : "Vin = 0 → PMOS iletir, NMOS keser → Vout = 1", P.x + 24, P.y + P.h - 40, { size: 13, family: 'mono', weight: 600, color: vin ? b : C.amber });
  T(ctx, 'Kararlı durumda akım yolu kapalıdır: statik güç tüketimi yok denecek kadar azdır.', P.x + 24, P.y + P.h - 18, { size: 12, color: C.dim });

  // Orta panel: NAND transistör ağı
  const M = { x: 744, y: 200, w: 390, h: 424 };
  panel(ctx, M.x, M.y, M.w, M.h);
  T(ctx, 'CMOS NAND — 2 GİRİŞ', M.x + 22, M.y + 30, { size: 11.5, family: 'mono', weight: 600, color: C.amber, ls: 1.2 });
  // basitleştirilmiş ağ: paralel PMOS üstte, seri NMOS altta
  const cx = M.x + 168, top = M.y + 74, bot = M.y + 360;
  D.line(ctx, M.x + 36, top, M.x + M.w - 30, top, { color: withAlpha(C.amber, 0.75), lw: 2.4 });
  T(ctx, 'VDD', M.x + 36, top - 10, { size: 10.5, family: 'mono', weight: 600, color: C.amber });
  D.line(ctx, M.x + 36, bot, M.x + M.w - 30, bot, { color: 'rgba(214,228,246,0.4)', lw: 2.2 });
  T(ctx, 'GND', M.x + 36, bot + 18, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  // PMOS paralel: iki yol
  const A = Math.floor(clock * 0.8) % 2, B = Math.floor(clock * 0.8 + 1) % 2;
  const outY = M.y + 168;
  [[cx - 58, A], [cx + 58, B]].forEach(([px, g], i) => {
    const on = g === 0;
    D.line(ctx, px, top, px, outY - 6, { color: withAlpha(C.amber, on ? 0.95 : 0.3), lw: 3 });
    D.line(ctx, px, outY, M.x + 292, outY, { color: 'rgba(255,255,255,0.55)', lw: 2.2 });
    D.line(ctx, px, outY, px, bot, { color: 'rgba(255,255,255,0.16)', lw: 1 });
    D.roundRect(ctx, px - 22, (top + outY) / 2 - 16, 44, 32, 6); ctx.fillStyle = 'rgba(10,17,34,0.94)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, on ? 0.9 : 0.35); ctx.lineWidth = 1.6; ctx.stroke();
    T(ctx, `P${i + 1}`, px, (top + outY) / 2 + 1, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(C.amber, on ? 1 : 0.5), align: 'center', baseline: 'middle' });
    T(ctx, `${i ? "B'" : "A'"}=${g}`, px - 72, (top + outY) / 2 + 1, { size: 10.5, family: 'mono', weight: 600, color: C.dim, align: 'right' });
    if (on) pulsesAlong(ctx, [[px, top], [px, outY]], clock, { count: 1, speed: 0.7, size: 3.4, color: C.amber, tail: 0 });
  });
  D.glowDot(ctx, M.x + 292, outY, 5, (A & B) ^ 1 ? b : '#ffffff', 12, 1);
  T(ctx, `Y = (A·B)' = ${(A & B) ^ 1}`, M.x + 292, outY - 24, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'right' });
  // NMOS seri: N1 (A) üstte, N2 (B) altta
  [[M.x + 150, 'N1', A], [M.x + 150 + 0, 'N2', B]].forEach(([px, nm, g], i) => {
    const yy = outY + 62 + i * 66;
    const on = (A & B) === 1;
    D.roundRect(ctx, px - 26, yy - 22, 52, 44, 7); ctx.fillStyle = 'rgba(10,17,34,0.94)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, on ? 0.95 : 0.35); ctx.lineWidth = 1.6; ctx.stroke();
    T(ctx, `${nm} (${i ? 'B' : 'A'}=${g})`, px + 38, yy + 1, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(b, on ? 1 : 0.6) });
    if (on) pulsesAlong(ctx, [[px, outY + i * 66 + 18], [px, yy + 22]], clock, { count: 1, speed: 0.7, size: 3.2, color: b, tail: 0 });
  });
  D.line(ctx, M.x + 150, outY, M.x + 150, outY + 40, { color: withAlpha(b, (A & B) ? 0.9 : 0.25), lw: 2.6 });
  D.line(ctx, M.x + 150, outY + 106, M.x + 150, bot, { color: withAlpha(b, (A & B) ? 0.9 : 0.25), lw: 2.6 });
  T(ctx, `A = ${A}, B = ${B}  →  A·B = ${A & B}`, M.x + 22, M.y + M.h - 20, { size: 12, family: 'mono', weight: 600, color: C.dim });

  // Sağ panel: VTC eğrisi + dinamik güç
  const R = { x: 1158, y: 200, w: 382, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'GEÇİŞ EĞRİSİ Vout(Vin)', R.x + 22, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const gx0 = R.x + 62, gx1 = R.x + R.w - 34, gy0 = R.y + 60, gy1 = R.y + 250, gw = gx1 - gx0, gh = gy1 - gy0;
  D.axes(ctx, gx0, gy0, gw, gh, { gridX: 4, gridY: 4, xLabel: 'Vin', yLabel: 'Vout', labelColor: C.faint });
  T(ctx, '0', gx0, gy1 + 18, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  T(ctx, '3,3 V', gx1, gy1 + 18, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  T(ctx, '3,3 V', gx0 - 8, gy0 + 4, { size: 10, family: 'mono', color: C.faint, align: 'right' });
  D.plot(ctx, (s) => { const v = 1 / (1 + Math.exp((s - 0.5) * 26)); return -(v * 2 - 1); }, { x: gx0, y: gy0 + gh / 2, w: gw, amp: gh / 2, color: a, lw: 2.8, samples: 120, glow: 10 });
  // Çalışma noktası
  const px = gx0 + (vin ? 0.86 : 0.14) * gw, py = gy0 + (vin ? 0.86 : 0.14) * gh;
  D.line(ctx, px, py, px, gy1, { color: withAlpha(C.amber, 0.5), lw: 1.2, dash: [3, 4] });
  D.line(ctx, gx0, py, px, py, { color: withAlpha(C.amber, 0.5), lw: 1.2, dash: [3, 4] });
  D.glowDot(ctx, px, py, 5.5, C.amber, 14, 1);
  T(ctx, `Vin = ${vin} · Vout = ${vout}`, px > gx0 + gw / 2 ? px - 10 : px + 10, py - 12, { size: 11.5, family: 'mono', weight: 600, color: '#fff', align: px > gx0 + gw / 2 ? 'right' : 'left' });
  T(ctx, 'Geçiş bölgesinde kısa süreli iletim akımı', gx0, gy1 + 42, { size: 10.5, family: 'mono', color: C.faint });
  // Dinamik güç formülü
  D.line(ctx, R.x + 22, R.y + 314, R.x + R.w - 22, R.y + 314, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'P_dinamik = α · C · V² · f', R.x + 22, R.y + 344, { size: 17, family: 'mono', weight: 600, color: a });
  T(ctx, 'α: anahtarlama etkinliği · C: yük kapasitesi', R.x + 22, R.y + 368, { size: 11.5, color: C.dim });
  T(ctx, '3,3 V → 1,8 V: güç ≈ (1,8/3,3)² = %30', R.x + 22, R.y + 390, { size: 11.5, family: 'mono', color: C.mint });

  // Alt kartlar
  const cards = [
    ['PMOS', '0’da iletir', 'yukarı çekme (pull-up) · VDD’ye bağlar', C.amber, ep(u, 0.04, 0.16)],
    ['NMOS', '1’de iletir', 'aşağı çekme (pull-down) · GND’ye bağlar', b, ep(u, 0.14, 0.28)],
    ['STATİK GÜÇ', '≈ 0', 'kararlı durumda akım yolu yok; güç dinamik', C.mint, ep(u, 0.26, 0.4)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — Karnaugh Haritası ve Sadeleştirme
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Karnaugh Haritası ve Sadeleştirme', 'Gray kodlu ızgarada komşu birler gruplanır; her grup bir değişkeni eler.');
  const k = ep(u, 0.03, 0.16);
  // Çoğunluk fonksiyonu: minterm 3,5,6,7
  const values = [0, 0, 0, 1, 0, 1, 1, 1];
  const active= [3, 5, 6, 7][Math.floor(clock * 1.5) % 4];
  const groups = [
    { r0: 0, r1: 0, c0: 2, c1: 3, color: C.amber }, // m3,m7 -> BC
    { r0: 0, r1: 1, c0: 0, c1: 0, color: b },       // m5? wait column 0 is m0/m4; need columns for m5,m7 (col2: m3/m7)...
  ];
  // K-map sütun düzeni: c0=BC00(m0,m4), c1=BC01(m1,m5), c2=BC11(m3,m7), c3=BC10(m2,m6)
  // m7 (r1,c2), m6(r1,c3) -> AB ; m7,m5 (r1,c2 & r1,c1) -> AC ; m3,m7 (r0,c2 & r1,c2) -> BC
  const grps = [
    { r0: 1, r1: 1, c0: 2, c1: 3, color: C.amber }, // AB: m7,m6
    { r0: 1, r1: 1, c0: 1, c1: 2, color: b },       // AC: m5,m7
    { r0: 0, r1: 1, c0: 2, c1: 2, color: C.mint },  // BC: m3,m7
  ];
  void groups;

  // Sol panel: K-map
  const P = { x: 60, y: 200, w: 700, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, '3 DEĞİŞKENLİ KARNAUGH HARİTASI — ÇOĞUNLUK', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  kmap(ctx, P.x + 104, P.y + 112, 128, { values, groups: grps, active, accent: a, accent2: b, alpha: 1 });
  T(ctx, 'Minterimler 3, 5, 6, 7: en az iki giriş 1 iken çıkış 1.', P.x + 24, P.y + P.h - 60, { size: 12.5, color: C.dim });
  T(ctx, 'Kenar komşuluğu ve satır/sütun sırası (00, 01, 11, 10) komşu hücreleri tek bit farklı yapar.', P.x + 24, P.y + P.h - 34, { size: 12, color: C.faint });
  // Aktif minterim göstergesi
  const AB = (active >> 2) & 1, Bv = (active >> 1) & 1, Cv = active & 1;
  T(ctx, `Aktif minterim: m${active}  (A=${AB}, B=${Bv}, C=${Cv})`, P.x + P.w - 24, P.y + 62, { size: 12, family: 'mono', weight: 600, color: C.amber, align: 'right' });

  // Orta panel: doğruluk tablosu
  const M = { x: 784, y: 200, w: 390, h: 424 };
  panel(ctx, M.x, M.y, M.w, M.h);
  T(ctx, 'DOĞRULUK TABLOSU', M.x + 22, M.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const heads = ['A', 'B', 'C', 'F', 'm'];
  const colX = [M.x + 40, M.x + 86, M.x + 132, M.x + 192, M.x + 246];
  heads.forEach((h, i) => T(ctx, h, colX[i], M.y + 62, { size: 11.5, family: 'mono', weight: 600, color: i === 3 ? a : C.dim, align: 'center' }));
  for (let m = 0; m < 8; m++) {
    const yy = M.y + 78 + m * 38;
    const on = m === active;
    D.roundRect(ctx, M.x + 18, yy - 2, M.w - 36, 34, 8);
    ctx.fillStyle = on ? withAlpha(C.amber, 0.18) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(C.amber, 0.55) : 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1; ctx.stroke();
    const v = values[m];
    [String((m >> 2) & 1), String((m >> 1) & 1), String(m & 1)].forEach((d, i) => T(ctx, d, colX[i], yy + 18, { size: 13, family: 'mono', weight: 600, color: on ? '#fff' : C.dim, align: 'center' }));
    T(ctx, String(v), colX[3], yy + 18, { size: 14, family: 'mono', weight: 700, color: v ? a : C.faint, align: 'center' });
    T(ctx, `m${m}`, colX[4], yy + 18, { size: 11, family: 'mono', weight: 500, color: v ? C.amber : C.faint, align: 'left' });
  }

  // Sağ panel: sadeleştirme
  const R = { x: 1198, y: 200, w: 342, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'KANONİK → SADELEŞMİŞ', R.x + 22, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  T(ctx, 'F = Σm(3,5,6,7)', R.x + 22, R.y + 68, { size: 15, family: 'mono', weight: 600, color: C.dim });
  T(ctx, "F = A'BC + AB'C + ABC' + ABC", R.x + 22, R.y + 98, { size: 14, family: 'mono', weight: 600, color: '#f4f8ff' });
  T(ctx, '↓  4 terim · 4 AND + 1 OR (4 girişli)', R.x + 22, R.y + 128, { size: 11, family: 'mono', color: C.faint });
  T(ctx, 'F = AB + AC + BC', R.x + 22, R.y + 168, { size: 20, family: 'mono', weight: 700, color: a });
  T(ctx, '↓  3 terim · 3 AND + 1 OR', R.x + 22, R.y + 192, { size: 11, family: 'mono', color: C.faint });
  // grup açıklamaları
  const gdefs = [
    ['AB', 'm6, m7', C.amber, 'C değişkeni elendi'],
    ['AC', 'm5, m7', b, 'B değişkeni elendi'],
    ['BC', 'm3, m7', C.mint, 'A değişkeni elendi'],
  ];
  gdefs.forEach(([term, ms, col, note], i) => {
    const yy = R.y + 224 + i * 46;
    D.roundRect(ctx, R.x + 22, yy - 16, R.w - 44, 38, 9); ctx.fillStyle = withAlpha(col, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.34); ctx.lineWidth = 1; ctx.stroke();
    T(ctx, term, R.x + 34, yy + 8, { size: 15, family: 'mono', weight: 700, color: col });
    T(ctx, ms, R.x + 96, yy + 8, { size: 11, family: 'mono', color: C.dim });
    T(ctx, note, R.x + R.w - 34, yy + 8, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  });
  T(ctx, 'İki minterim bir bitte farklıysa o değişken elenir.', R.x + 22, R.y + P.h - 30 - 8, { size: 11.5, color: C.dim });
  void k;

  // Alt: devre (AB + AC + BC → OR) canlı
  panel(ctx, 60, 636, 1480, 106, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  T(ctx, 'KAPILARA EŞLEME — 3 AND + 1 OR', 84, 668, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const terms = [['A·B', AB & Bv, b], ['A·C', AB & Cv, C.mint], ['B·C', Bv & Cv, C.amber]];
  const go = gate(ctx, 'or', 700, 698, 22, { color: a, lw: 2.4 });
  terms.forEach(([l, v, col], i) => {
    const bx = 104 + i * 156, by = 678;
    D.roundRect(ctx, bx, by, 132, 40, 10);
    ctx.fillStyle = withAlpha(col, v ? 0.22 : 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(col, v ? 0.75 : 0.3); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, l, bx + 14, by + 25, { size: 14, family: 'mono', weight: 700, color: col });
    T(ctx, String(v), bx + 116, by + 25, { size: 14, family: 'mono', weight: 700, color: v ? '#fff' : C.faint, align: 'right' });
    D.arrow(ctx, bx + 138, by + 20, go.ax - 6, 698 + (i === 0 ? -8 : i === 2 ? 8 : 0), { color: withAlpha(col, v ? 0.85 : 0.25), lw: 2, head: 8 });
  });
  const fx = go.ox + 34;
  D.line(ctx, go.ox, 698, fx - 12, 698, { color: withAlpha(a, values[active] ? 0.95 : 0.35), lw: 2.6 });
  led(ctx, fx, 698, 11, values[active], a, 1);
  T(ctx, 'F', fx, 728, { size: 13, family: 'mono', weight: 700, color: '#f4f8ff', align: 'center' });
  T(ctx, 'Grup boyu 2^k ise k değişken elenir: 2’li grupta 1, 4’lü grupta 2, 8’li grupta 3 değişken.', 1516, 676, { size: 12.5, color: C.dim, align: 'right' });
  T(ctx, 'Daha az terim → daha az LUT ve daha kısa kritik yol.', 1516, 704, { size: 12, color: C.faint, align: 'right' });
  T(ctx, 'F = AB + AC + BC', 1516, 728, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'right' });
}

export function renderCh01(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else scene4(E);
}
