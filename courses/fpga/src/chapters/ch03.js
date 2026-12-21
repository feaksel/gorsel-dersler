// Bölüm 03 — Ardışıl Devreler ve FSM (5 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, gate, polyline, pulsesAlong, clockWave, bitWave, busWave, shadeWindow, vLine, cursorLine, rowLabel, led, sevenSeg, statCard, pill, stagePhoto } = K;

// ---------------------------------------------------------------------------
// s1 — Latch'ten Flip-Flop'a
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header("Latch'ten Flip-Flop'a", "Çapraz bağlı kapılar hafıza doğurur; iki mandal art arda kenar tetiklemeli flip-flopu verir.");
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3), k3 = ep(u, 0.3, 0.46);

  // SR mandalı (NAND) — sol panel
  const P = { x: 60, y: 200, w: 690, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'SR MANDALI — ÇAPRAZ BAĞLI İKİ NAND', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // Girdi dizisi: (S,R) = (1,0) set, (1,1) tut, (0,1) reset, (1,1) tut  (NAND SR: aktif düşük değil, bu sembolik aktif yüksek S/R)
  const step = Math.floor(clock * 0.7) % 4;
  const seqSR = [[1, 0], [0, 0], [0, 1], [0, 0]];
  let Q = 0;
  for (let i = 0; i <= step; i++) { const [s0, r0] = seqSR[i]; if (s0 === 1 && r0 === 0) Q = 1; else if (s0 === 0 && r0 === 1) Q = 0; }
  const S = seqSR[step][0], R = seqSR[step][1];
  const gx = P.x + 330, gy = P.y + 190;
  const gA = gate(ctx, 'nand', gx, gy - 56, 30, { color: a, lw: 2.4 });
  const gB = gate(ctx, 'nand', gx + 128, gy + 30, 30, { color: C.amber, lw: 2.4 });
  // çapraz geri besleme
  polyline(ctx, [[gA.ox, gy - 56], [gA.ox + 34, gy - 56], [gA.ox + 34, gy + 60], [gB.ax, gy + 60], [gB.ax, gB.by]], { color: withAlpha(C.amber, Q ? 0.9 : 0.4), lw: 2.4 });
  polyline(ctx, [[gB.ox, gy + 30], [gB.ox + 30, gy + 30], [gB.ox + 30, gy - 26], [gA.bx - 36, gy - 26], [gA.bx - 36, gA.by], [gA.bx, gA.by]], { color: withAlpha(a, Q ? 0.9 : 0.4), lw: 2.4 });
  // S, R girişleri
  [[S, 'S', gy - 56 - 9], [R, 'R', gy + 30 + 9]].forEach(([v, nm, yy], i) => {
    const bx = P.x + 46, by = i === 0 ? gy - 65 : gy + 39;
    D.roundRect(ctx, bx, by - 15, 36, 30, 8);
    ctx.fillStyle = v ? withAlpha(i ? C.amber : a, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.strokeStyle = withAlpha(i ? C.amber : a, 0.7); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, String(v), bx + 18, by + 1, { size: 15, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    T(ctx, nm, bx + 18, by - 24, { size: 11.5, family: 'mono', weight: 600, color: i ? C.amber : a, align: 'center' });
    const pts = i === 0 ? [[bx + 36, by], [gx - 100, by], [gx - 100, gA.ay], [gA.ax, gA.ay]] : [[bx + 36, by], [P.x + 260, by], [P.x + 260, gB.by], [gB.bx, gB.by]];
    polyline(ctx, pts, { color: withAlpha(i ? C.amber : a, v ? 0.9 : 0.35), lw: 2.4 });
    if (v) pulsesAlong(ctx, pts, clock, { count: 1, speed: 0.9, size: 3.8, color: i ? C.amber : a, tail: 0.06 });
  });
  void k1;
  // Q ve Q' çıkışları
  const qx = P.x + P.w - 74;
  polyline(ctx, [[gA.ox, gy - 56], [gA.ox + 34, gy - 56], [qx - 30, gy - 56], [qx - 30, gy - 96], [qx, gy - 96]], { color: withAlpha(a, Q ? 0.95 : 0.35), lw: 2.6, glow: Q ? 8 : 0 });
  polyline(ctx, [[gB.ox, gy + 30], [gB.ox + 30, gy + 30], [P.x + P.w - 104, gy + 30], [P.x + P.w - 104, gy + 66], [qx, gy + 66]], { color: withAlpha(C.amber, Q ? 0.35 : 0.95), lw: 2.6, glow: Q ? 0 : 8 });
  led(ctx, qx + 4, gy - 96, 12, Q, a);
  led(ctx, qx + 4, gy + 66, 12, Q ? 0 : 1, C.amber);
  T(ctx, 'Q', qx + 4, gy - 124, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, "Q'", qx + 4, gy + 94, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, 'Geri besleme çıkışı girişe bağlar: bilgi artık saklanır.', P.x + 24, P.y + 334, { size: 12.5, color: C.dim });
  // durum tablosu
  const tx = P.x + 24, ty = P.y + 356;
  const st = [['S', 'R', 'Q+'], ['1', '0', '1'], ['0', '1', '0'], ['0', '0', 'Q (tut)']];
  st.forEach((row, ri) => row.forEach((c, ci) => T(ctx, c, tx + ci * 62, ty + ri * 18, { size: 10.5, family: 'mono', weight: 600, color: ri === 0 ? C.dim : (ci === 2 ? '#f4f8ff' : C.faint) })));
  T(ctx, `şu an: S=${S}, R=${R} → Q=${Q}`, P.x + 250, P.y + 392, { size: 12.5, family: 'mono', weight: 600, color: Q ? a : C.amber });

  // Sağ panel: D flip-flop + fotoğraf + dalga
  const R2 = { x: 774, y: 200, w: 766, h: 424 };
  panel(ctx, R2.x, R2.y, R2.w, R2.h);
  T(ctx, 'D FLIP-FLOPU — KENAR TETİKLEMELİ', R2.x + 22, R2.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  stagePhoto(E, 'img/history/ttl.webp', R2.x + 22, R2.y + 50, 250, 190, { badge: '74LS00 · 4× NAND', caption: 'Mister rf · CC BY-SA 4.0 · Wikimedia', alpha: k2, alignY: 0.5 });
  // FF kutusu
  const fx = R2.x + 322, fy = R2.y + 92;
  D.roundRect(ctx, fx, fy, 132, 108, 12); ctx.fillStyle = D.mix('#0a1222', b, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, 'D', fx - 12, fy + 34, { size: 15, family: 'mono', weight: 600, color: b, align: 'right' });
  T(ctx, 'Q', fx + 144, fy + 58, { size: 15, family: 'mono', weight: 600, color: a });
  T(ctx, 'FF', fx + 66, fy + 50, { size: 22, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
  // saat üçgeni
  ctx.beginPath(); ctx.moveTo(fx, fy + 78); ctx.lineTo(fx + 18, fy + 90); ctx.lineTo(fx, fy + 102); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2; ctx.stroke();
  const Dval = Math.floor(clock * 0.9) % 2, sampled = Math.floor(clock * 0.9 + 0.5) % 2;
  D.line(ctx, fx - 64, fy + 34, fx, fy + 34, { color: withAlpha(b, Dval ? 0.9 : 0.4), lw: 2.4 });
  D.text(ctx, String(Dval), fx - 84, fy + 35, { size: 15, family: 'mono', weight: 700, color: Dval ? '#fff' : C.dim, align: 'center' });
  D.line(ctx, fx + 132, fy + 58, fx + 196, fy + 58, { color: withAlpha(a, sampled ? 0.9 : 0.4), lw: 2.4 });
  D.text(ctx, String(sampled), fx + 212, fy + 60, { size: 15, family: 'mono', weight: 700, color: sampled ? '#fff' : C.dim, align: 'center' });
  T(ctx, 'veri girişi', fx - 64, fy + 14, { size: 10.5, family: 'mono', color: C.faint, align: 'center' });
  T(ctx, 'çıkış', fx + 160, fy + 38, { size: 10.5, family: 'mono', color: C.faint, align: 'center' });
  // küçük CLK/FD dalgası
  const wx = R2.x + 522, ww = 222;
  T(ctx, 'CLK', R2.x + 500, R2.y + 68, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'right' });
  clockWave(ctx, wx, R2.y + 64, ww, 22, 4, { phase: 0.2, color: b, lw: 2.2 });
  T(ctx, 'D', R2.x + 500, R2.y + 108, { size: 10.5, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  bitWave(ctx, wx, R2.y + 104, ww, 18, [{ from: 0, to: 0.8, v: 0 }, { from: 0.8, to: 2.1, v: 1 }, { from: 2.1, to: 3.3, v: 0 }, { from: 3.3, to: 4, v: 1 }], 4, { color: C.amber, lw: 2, glow: 4 });
  T(ctx, 'Q', R2.x + 500, R2.y + 148, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'right' });
  bitWave(ctx, wx, R2.y + 144, ww, 18, [{ from: 0, to: 1.2, v: 0 }, { from: 1.2, to: 2.2, v: 1 }, { from: 2.2, to: 3.2, v: 0 }], 4, { color: a, lw: 2, glow: 4 });
  // FF açıklaması
  T(ctx, 'İki mandal art arda: usta–köle yapısı', R2.x + 22, R2.y + 278, { size: 12.5, color: C.dim });
  T(ctx, 'Kapı (enable) yüksekken usta mandal D’yi izler;', R2.x + 22, R2.y + 302, { size: 12, color: C.faint });
  T(ctx, 'kenar geldiğinde köle mandal değeri kilitler.', R2.x + 22, R2.y + 324, { size: 12, color: C.faint });
  T(ctx, 'Q⁺ = D (yalnızca yükselen kenarda)', R2.x + 22, R2.y + 368, { size: 17, family: 'mono', weight: 600, color: a });
  T(ctx, 'Kenarlar arasında Q değişmez — girişteki gürültü çıkışa geçmez.', R2.x + 22, R2.y + 398, { size: 11.5, color: C.faint });

  // Alt kartlar
  const cards = [
    ['MANDAL (LATCH)', 'Seviye duyarlı', 'Kapı açıkken saydamdır; SR mandalı 2 çapraz NAND', C.amber, k1],
    ['FLIP-FLOP', 'Kenar tetiklemeli', 'Veriyi yalnızca saat kenarında örnekler; 1 bit hafıza', a, k2],
    ['74LS00', '4 × 2-girişli NAND', 'Tek kılıfta dört kapı; mandalı iki NAND ile kurmak yeterli', b, k3],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Kurulum ve Tutma: FF'in Sözleşmesi
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header("Kurulum ve Tutma: FF'in Sözleşmesi", 'Veri, saat kenarından önce hazır ve sonra sabit olmalı; ihlal metastabilite doğurur.');
  const k = ep(u, 0.03, 0.15);
  const P = { x: 60, y: 200, w: 1480, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'GERÇEK ZAMAN EKSENİ — KURULUM / TUTMA PENCERELERİ VE TUTMA İHLALİ', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const x0 = P.x + 150, x1 = P.x + P.w - 34, w = x1 - x0, cycles = 6;
  const ux = (c) => x0 + (c / cycles) * w;
  const rows = { clk: P.y + 92, d: P.y + 186, q: P.y + 286 };
  // Izgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 0; i <= cycles; i++) { ctx.beginPath(); ctx.moveTo(ux(i), P.y + 62); ctx.lineTo(ux(i), P.y + 336); ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < cycles; i++) T(ctx, `T${i + 1}`, (ux(i) + ux(i + 1)) / 2, P.y + 352, { size: 10.5, family: 'mono', color: C.faint, align: 'center' });
  T(ctx, 'saat periyodu T', ux(3), P.y + 376, { size: 11, family: 'mono', color: C.faint, align: 'center' });

  rowLabel(ctx, 'CLK', x0 - 18, rows.clk, { color: b, size: 14 });
  const clk = clockWave(ctx, x0, rows.clk, w, 44, cycles, { phase: 0.25, color: b, lw: 3, glow: 10 });
  rowLabel(ctx, 'D (veri)', x0 - 18, rows.d, { color: C.amber, size: 14 });
  rowLabel(ctx, 'Q (çıkış)', x0 - 18, rows.q, { color: a, size: 14 });

  // Kurulum/tutma pencereleri (D satırı)
  const tSu = 0.25, tH = 0.20;
  for (let i = 0; i < cycles; i++) {
    const e = i + 0.25;
    const bad = i === 2;
    if (e - tSu >= 0) shadeWindow(ctx, ux(e - tSu), ux(e), rows.d - 34, rows.d + 34, bad ? C.red : C.mint, { alpha: bad ? 0.2 : 0.12, label: i === 1 ? 't_su' : null, labelY: rows.d - 40, labelSize: 11 });
    if (e <= cycles) shadeWindow(ctx, ux(e), ux(Math.min(cycles, e + tH)), rows.d - 34, rows.d + 34, bad ? C.red : C.amber, { alpha: bad ? 0.24 : 0.12, label: i === 1 ? 't_h' : null, labelY: rows.d - 40, labelSize: 11 });
  }
  // D dalgası: geçişler
  const dSegs = [
    { from: 0, to: 0.70, v: 0 }, { from: 0.70, to: 1.90, v: 1 }, { from: 1.90, to: 2.30, v: 0 },
    { from: 2.30, to: 3.40, v: 1 }, { from: 3.40, to: 4.60, v: 0 }, { from: 4.60, to: 6, v: 1 },
  ];
  bitWave(ctx, x0, rows.d, w, 34, dSegs, cycles, { color: C.amber, lw: 3, glow: 8 });
  dSegs.forEach((s) => T(ctx, String(s.v), ux((s.from + s.to) / 2), rows.d + 5, { size: 12, family: 'mono', weight: 700, color: C.amber, align: 'center' }));
  // İhlal eden kenar
  const badX = ux(2.25);
  vLine(ctx, badX, P.y + 64, P.y + 338, { color: C.red, lw: 2.2, dash: [5, 4], alpha: 0.9 });
  vLine(ctx, ux(2.30), rows.d - 34, rows.d + 34, { color: C.red, lw: 2, dash: null, alpha: 0.9 });
  tag(ctx, ux(2.3) + 10, rows.d - 48, 'D tutma penceresinde değişti!', { color: '#fff', bg: withAlpha(C.red, 0.9), size: 11, weight: 700, align: 'left', upper: false });
  // t_cq oku
  D.arrow(ctx, ux(1.25), rows.clk + 6, ux(1.41), rows.q - 22, { color: withAlpha(a, 0.8), lw: 2, head: 8, curve: 0.15 });
  T(ctx, 't_cq', ux(1.62), (rows.clk + rows.q) / 2, { size: 11.5, family: 'mono', weight: 600, color: a });

  // Q dalgası: normal kenarlar + metastabil bant
  const qSegs = [{ from: 0, to: 1.41, v: 0 }, { from: 1.41, to: 2.41, v: 1 }, { from: 3.41, to: 4.41, v: 1 }, { from: 4.41, to: 5.41, v: 0 }, { from: 5.41, to: 6, v: 1 }];
  bitWave(ctx, x0, rows.q, w, 34, qSegs, cycles, { color: a, lw: 3, glow: 8 });
  // metastabil bölge: 2.41 → 3.41 arası titreşen bant
  const mx0 = ux(2.25), mx1 = ux(3.25);
  ctx.save();
  ctx.fillStyle = withAlpha(C.red, 0.16); ctx.fillRect(mx0, rows.q - 24, mx1 - mx0, 48);
  ctx.strokeStyle = withAlpha(C.amber, 0.9); ctx.lineWidth = 2.2; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const s = i / 40, px = lerp(mx0, mx1, s);
    const env = Math.sin(Math.PI * s) * 22;
    const py = rows.q + Math.sin(s * 34 + clock * 14) * env * (0.55 + 0.45 * Math.sin(clock * 5 + s * 9));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke(); ctx.restore();
  T(ctx, 'METASTABİL', (mx0 + mx1) / 2, rows.q - 38, { size: 10.5, family: 'mono', weight: 700, color: C.red, align: 'center', ls: 1.1 });
  T(ctx, 'çözülür', mx1 + 6, rows.q + 5, { size: 10.5, family: 'mono', weight: 600, color: C.amber });

  // İmleç (akan zaman)
  const cur = mod(clock * 0.42, 1) * cycles;
  cursorLine(ctx, ux(cur), P.y + 60, P.y + 340, { color: '#ffffff', alpha: 0.65 });
  // Sağ üst lejant
  [['t_su kurulum', C.mint], ['t_h tutma', C.amber], ['t_cq saat→çıkış', a], ['ihlal', C.red]].forEach(([l, col], i) => {
    D.roundRect(ctx, P.x + P.w - 366 + i * 88, P.y + 18, 10, 10, 2); ctx.fillStyle = col; ctx.fill();
    T(ctx, l.replace(' ', '\n'), P.x + P.w - 352 + i * 88, P.y + 28, { size: 9.5, family: 'mono', color: C.dim, maxWidth: 76 });
  });
  void k;

  // Alt kartlar
  const cards = [
    ['KURULUM ZAMANI t_su', '0,25 T', 'Veri, kenardan önce bu kadar süre kararlı olmalı', C.mint, ep(u, 0.04, 0.16)],
    ['TUTMA ZAMANI t_h', '0,20 T', 'Veri, kenardan sonra bu kadar süre değişmemeli', C.amber, ep(u, 0.14, 0.28)],
    ['İHLALİN BEDELİ', 'Metastabilite', 'Çıkış 0 ile 1 arasında asılı kalır; rastgele çözülür', C.red, ep(u, 0.26, 0.42)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Sonlu Durum Makinesi (FSM)
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sonlu Durum Makinesi (FSM)', 'Durum yazmacı + sonraki durum mantığı + çıkış mantığı: otomat üç parçadan oluşur.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);

  // Otomat FSM: S0=0, S1=5, S2=10, S3=15 (kahve)
  const inputs = [5, 5, 10, 5, 5, 5, 10, 5];
  const stepF = clock * 0.72;
  const nSteps = Math.floor(stepF) % 16;
  let state = 0, outCount = 0;
  const trace = [];
  for (let k = 0; k < nSteps; k++) {
    const coin = inputs[k % inputs.length];
    trace.push({ state, coin });
    if (state === 3) { outCount++; state = 0; }
    else if (state === 0) state = coin === 5 ? 1 : 2;
    else if (state === 1) state = coin === 5 ? 2 : 3;
    else if (state === 2) state = 3;
  }
  const curCoin = inputs[nSteps % inputs.length];
  const dispensing = state === 3;

  // Sol: durum diyagramı
  const P = { x: 60, y: 200, w: 800, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'DURUM DİYAGRAMI — OTOMAT (5 · 10 TL)', P.x + 24, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const centers = [
    { x: P.x + 150, y: P.y + 206, l: 'S0', v: '0 TL' },
    { x: P.x + 392, y: P.y + 120, l: 'S1', v: '5 TL' },
    { x: P.x + 630, y: P.y + 180, l: 'S2', v: '10 TL' },
    { x: P.x + 470, y: P.y + 334, l: 'S3', v: '15 TL · KAHVE', out: true },
  ];
  const edge = (from, to, label, col, rad = 0) => {
    const A = centers[from], Bn = centers[to];
    const mx = (A.x + Bn.x) / 2, my = (A.y + Bn.y) / 2 - rad;
    D.arrow(ctx, A.x, A.y, Bn.x, Bn.y, { color: col, lw: 2.2, head: 10, curve: rad ? 0.12 : 0 });
    T(ctx, label, mx + (from < to ? 8 : -8), my - 10, { size: 11.5, family: 'mono', weight: 600, color: col, align: 'center' });
  };
  const colN = 'rgba(214,228,246,0.45)';
  edge(0, 1, '5', colN, -10); edge(0, 2, '10', colN, 24);
  edge(1, 2, '5', colN, -12); edge(1, 3, '10', colN, 26);
  edge(2, 3, '5 / 10', colN, 10);
  // S3 → S0 dönüş (aşağıdan kavisli)
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 2.4; ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.moveTo(centers[3].x - 40, centers[3].y + 46); ctx.quadraticCurveTo(P.x + 190, P.y + 406, centers[0].x - 6, centers[0].y + 48); ctx.stroke(); ctx.restore();
  D.arrow(ctx, P.x + 280, P.y + 382, centers[0].x - 8, centers[0].y + 52, { color: withAlpha(a, 0.8), lw: 2.2, head: 9 });
  T(ctx, 'çıkış: kahve · sonra S0', P.x + 180, P.y + 404, { size: 11.5, family: 'mono', weight: 600, color: a });
  centers.forEach((s, i) => {
    const on = i === state;
    D.circle(ctx, s.x, s.y, 46, { fill: on ? withAlpha(s.out ? C.amber : a, 0.26) : 'rgba(10,16,30,0.9)', stroke: withAlpha(on ? (s.out ? C.amber : a) : C.dim, on ? 0.95 : 0.35), lw: on ? 3 : 1.6 });
    if (on) { D.circle(ctx, s.x, s.y, 56 + 4 * Math.sin(clock * 5), { stroke: withAlpha(s.out ? C.amber : a, 0.35), lw: 1.4 }); }
    T(ctx, s.l, s.x, s.y - 4, { size: 18, family: 'mono', weight: 700, color: on ? '#fff' : C.dim, align: 'center' });
    T(ctx, s.v, s.x, s.y + 16, { size: 10.2, family: 'mono', weight: 600, color: on ? (s.out ? C.amber : a) : C.faint, align: 'center' });
  });
  T(ctx, `Giriş: ${curCoin} TL`, P.x + 24, P.y + 76, { size: 16, family: 'mono', weight: 600, color: C.amber });
  T(ctx, `Durum: S${state}`, P.x + 24, P.y + 102, { size: 14, family: 'mono', weight: 600, color: state === 3 ? C.amber : a });
  T(ctx, `Verilen kahve: ${outCount}`, P.x + 24, P.y + 126, { size: 12, family: 'mono', color: C.dim });
  K.pill(ctx, P.x + P.w - 24, P.y + 74, dispensing ? 'ÇIKIŞ: KAHVE = 1' : 'ÇIKIŞ: 0', dispensing ? C.amber : C.dim, { align: 'right', solid: dispensing, size: 12 });

  // Orta: yapı blokları
  const M = { x: 884, y: 200, w: 330, h: 424 };
  panel(ctx, M.x, M.y, M.w, M.h);
  T(ctx, 'FSM DONANIMI', M.x + 22, M.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const blocks = [
    ['Girişler', 'coin (5 / 10)', 'sonraki durum mantığı δ', C.amber],
    ['Durum yazmacı', `S${state} · 2 FF`, 'saat kenarında güncellenir', a],
    ['Çıkış mantığı λ', dispensing ? '1 — kahve!' : '0', 'Moore: yalnızca duruma bağlı', C.mint],
  ];
  blocks.forEach(([h, v, s, col], i) => {
    const bx = M.x + 22, by = M.y + 56 + i * 114;
    D.roundRect(ctx, bx, by, M.w - 44, 84, 12); ctx.fillStyle = withAlpha(col, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.42); ctx.lineWidth = 1.4; ctx.stroke();
    T(ctx, h, bx + 14, by + 24, { size: 13, family: 'mono', weight: 600, color: col });
    T(ctx, v, bx + 14, by + 50, { size: 16, family: 'display', weight: 600, color: '#f5f9fe' });
    T(ctx, s, bx + 14, by + 70, { size: 10.5, family: 'mono', color: C.dim });
    if (i < 2) D.arrow(ctx, M.x + M.w / 2, by + 84, M.x + M.w / 2, by + 114, { color: withAlpha(b, 0.75), lw: 2.2, head: 9 });
  });

  // Sağ: durum tablosu ve geçmiş
  const R = { x: 1242, y: 200, w: 298, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'DURUM TABLOSU', R.x + 20, R.y + 30, { size: 11.5, family: 'mono', weight: 600, color: C.mint, ls: 1.2 });
  const cols = ['Durum', '5 TL', '10 TL', 'Çıkış'];
  const rowsT = [['S0', 'S1', 'S2', '0'], ['S1', 'S2', 'S3', '0'], ['S2', 'S3', 'S3', '0'], ['S3', 'S0', 'S0', '1']];
  cols.forEach((h, i) => T(ctx, h, R.x + 28 + i * 60, R.y + 62, { size: 10.5, family: 'mono', weight: 600, color: C.dim }));
  rowsT.forEach((row, ri) => {
    const on = ri === state;
    const yy = R.y + 78 + ri * 40;
    D.roundRect(ctx, R.x + 16, yy - 4, R.w - 32, 34, 8);
    ctx.fillStyle = on ? withAlpha(state === 3 ? C.amber : a, 0.2) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(state === 3 ? C.amber : a, 0.6) : 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1; ctx.stroke();
    row.forEach((v, ci) => T(ctx, v, R.x + 28 + ci * 60, yy + 15, { size: 12.5, family: 'mono', weight: ci === 0 || ci === 3 ? 700 : 500, color: on ? '#fff' : C.dim }));
  });
  T(ctx, 'Durum kodlama', R.x + 20, R.y + 266, { size: 11, family: 'mono', weight: 600, color: C.dim });
  [['S0', '00'], ['S1', '01'], ['S2', '10'], ['S3', '11']].forEach(([s, c], i) => {
    const yy = R.y + 282 + i * 24;
    T(ctx, s, R.x + 24, yy + 10, { size: 12, family: 'mono', weight: 600, color: i === state ? (state === 3 ? C.amber : a) : C.dim });
    T(ctx, c, R.x + 100, yy + 10, { size: 12, family: 'mono', weight: 600, color: i === state ? '#fff' : C.faint });
    if (i === state) { D.roundRect(ctx, R.x + 104, yy + 2, 18, 8, 4); ctx.fillStyle = withAlpha('#ffffff', 0.85); ctx.fill(); }
  });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['KODLAMA', '4 durum = 2 bit', 'Binary, one-hot veya Gray; one-hot FPGA’da hızlıdır', a, ep(u, 0.04, 0.16)],
    ['MOORE ÇIKIŞI', 'Yalnızca duruma bağlı', 'Çıkış yazmaçtan gelir; glitch yok, 1 çevrim tepki', C.mint, ep(u, 0.14, 0.28)],
    ['SONRAKİ DURUM', 'δ(durum, giriş)', 'Birleşimsel LUT ağı; saat kenarında yazmaca yüklenir', C.amber, ep(u, 0.26, 0.42)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
  trace.slice(-3);
}

// ---------------------------------------------------------------------------
// s4 — Moore mu, Mealy mi?
// ---------------------------------------------------------------------------
function nextPrefix(state, bit) {
  // 1011 dedektörü: durum = eşleşen önek uzunluğu (0..4 Moore), 0..3 Mealy
  const pat = [1, 0, 1, 1];
  if (state === 4) state = bit === 1 ? 1 : 2; // 1011 sonrası: 1→"1"(S1), 0→"10"(S2)
  else if (state === 0) state = bit === 1 ? 1 : 0;
  else if (state === 1) state = bit === 0 ? 2 : 1;
  else if (state === 2) state = bit === 1 ? 3 : 0;
  else if (state === 3) state = bit === 1 ? 4 : 2;
  return state;
}
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Moore mu, Mealy mi?', 'Aynı 1011 dizisi: Moore çıkışı durumdan, Mealy çıkışı durum ve girişten gelir.');
  const k = ep(u, 0.03, 0.15);
  const NC = 12;
  const stream = [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1];
  // Moore ve Mealy çıktıları (çevrim bazında)
  let stM = 0, stE = 0;
  const mooreOut = [], mealyOut = [], statesM = [], statesE = [];
  for (let i = 0; i < NC; i++) {
    mooreOut.push(stM === 4 ? 1 : 0);                 // Moore: mevcut durum S4 ise çıkış 1
    statesM.push(stM);
    mealyOut.push((stE === 3 && stream[i] === 1) ? 1 : 0); // Mealy: S3'te giriş 1 ise aynı çevrimde 1
    statesE.push(stE);
    stM = nextPrefix(stM, stream[i]);
    stE = stM >= 4 ? nextPrefix(4, stream[i]) : stM; // S4 yalnız Moore'da var; Mealy S3'te sonlanır
    if (stE === 4) stE = 1; // Mealy S3 + 1 → S1
  }
  const curCycle = Math.floor(clock * 0.9) % NC;
  // Üst: iki durum zinciri
  const top = { x: 60, y: 200, w: 730, h: 128 };
  panel(ctx, top.x, top.y, top.w, top.h);
  T(ctx, 'MOORE — 5 DURUM (S0…S4)', top.x + 22, top.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const mC = ['S0', 'S1', 'S2', 'S3', 'S4'];
  mC.forEach((nm, i) => {
    const bx = top.x + 52 + i * 136, by = top.y + 74;
    const on = statesM[curCycle] === i;
    D.circle(ctx, bx, by, 24, { fill: on ? withAlpha(a, 0.3) : 'rgba(10,16,30,0.9)', stroke: withAlpha(on ? a : C.dim, on ? 0.95 : 0.35), lw: on ? 3 : 1.5 });
    if (i === 4) D.circle(ctx, bx, by, 30, { stroke: withAlpha(C.mint, on ? 0.9 : 0.3), lw: on ? 2.4 : 1.2 });
    T(ctx, nm, bx, by + 1, { size: 13, family: 'mono', weight: 700, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
    if (i < 4) D.arrow(ctx, bx + 28, by, bx + 136 - 28, by, { color: 'rgba(214,228,246,0.28)', lw: 1.8, head: 8 });
  });
  T(ctx, 'çıkış = 1 yalnızca S4’te (yazmaçlı)', top.x + top.w - 22, top.y + 30, { size: 11, family: 'mono', color: C.mint, align: 'right' });

  const top2 = { x: 810, y: 200, w: 730, h: 128 };
  panel(ctx, top2.x, top2.y, top2.w, top2.h);
  T(ctx, 'MEALY — 4 DURUM (S0…S3)', top2.x + 22, top2.y + 30, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const eC = ['S0', 'S1', 'S2', 'S3'];
  eC.forEach((nm, i) => {
    const bx = top2.x + 84 + i * 172, by = top2.y + 74;
    const on = statesE[curCycle] === i;
    D.circle(ctx, bx, by, 24, { fill: on ? withAlpha(b, 0.3) : 'rgba(10,16,30,0.9)', stroke: withAlpha(on ? b : C.dim, on ? 0.95 : 0.35), lw: on ? 3 : 1.5 });
    T(ctx, nm, bx, by + 1, { size: 13, family: 'mono', weight: 700, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
    if (i < 3) D.arrow(ctx, bx + 28, by, bx + 172 - 28, by, { color: 'rgba(214,228,246,0.28)', lw: 1.8, head: 8 });
  });
  T(ctx, 'S3’te giriş 1 → çıkış 1 (aynı çevrim)', top2.x + top2.w - 22, top2.y + 30, { size: 11, family: 'mono', color: C.amber, align: 'right' });

  // Ana zamanlama paneli
  const P = { x: 60, y: 344, w: 1480, h: 280 };
  panel(ctx, P.x, P.y, P.w, P.h);
  const x0 = P.x + 180, x1 = P.x + P.w - 30, w = x1 - x0;
  const ux = (c) => x0 + (c / NC) * w;
  const rows = { clk: P.y + 54, bits: P.y + 110, moore: P.y + 168, mealy: P.y + 226 };
  rowLabel(ctx, 'CLK', x0 - 18, rows.clk, { color: b, size: 13.5 });
  clockWave(ctx, x0, rows.clk, w, 30, NC, { phase: 0.15, color: b, lw: 2.6, glow: 8 });
  rowLabel(ctx, 'GİRİŞ (1011…)', x0 - 18, rows.bits, { color: C.amber, size: 13 });
  const inSegs = stream.map((v, i) => ({ from: i, to: i + 1, v }));
  bitWave(ctx, x0, rows.bits, w, 28, inSegs, NC, { color: C.amber, lw: 2.6, glow: 6, fillHi: withAlpha(C.amber, 0.08) });
  stream.forEach((v, i) => T(ctx, String(v), ux(i + 0.5), rows.bits + 4, { size: 12, family: 'mono', weight: 700, color: C.amber, align: 'center' }));
  rowLabel(ctx, 'MOORE ÇIKIŞI', x0 - 18, rows.moore, { color: C.mint, size: 13 });
  const mSegs = []; let start = 0; for (let i = 0; i <= NC; i++) { if (i === NC || mooreOut[i] !== mooreOut[start]) { mSegs.push({ from: start, to: i, v: mooreOut[start] }); start = i; } }
  bitWave(ctx, x0, rows.moore, w, 28, mSegs, NC, { color: C.mint, lw: 2.6, glow: 8, fillHi: withAlpha(C.mint, 0.1) });
  rowLabel(ctx, 'MEALY ÇIKIŞI', x0 - 18, rows.mealy, { color: a, size: 13 });
  const eSegs = []; start = 0; for (let i = 0; i <= NC; i++) { if (i === NC || mealyOut[i] !== mealyOut[start]) { eSegs.push({ from: start, to: i, v: mealyOut[start] }); start = i; } }
  bitWave(ctx, x0, rows.mealy, w, 28, eSegs, NC, { color: a, lw: 2.6, glow: 8, fillHi: withAlpha(a, 0.1) });
  // Çevrim kenarları ve etiketler
  for (let i = 0; i <= NC; i++) D.line(ctx, ux(i), P.y + 28, ux(i), P.y + P.h - 22, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  for (let i = 0; i < NC; i++) T(ctx, String(i + 1), ux(i + 0.5), P.y + P.h - 10, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  // Fark oku: Mealy çevrim 4, Moore çevrim 5 (stream 1 0 1 1 → 3. indeks tamamlanır: Mealy 4. çevrim, Moore 5. çevrim)
  const firstMealy = mealyOut.indexOf(1), firstMoore = mooreOut.indexOf(1);
  if (firstMealy >= 0) {
    D.glowDot(ctx, ux(firstMealy + 0.5), rows.mealy - 18, 4.5, a, 14, 1);
    T(ctx, `Mealy: çevrim ${firstMealy + 1}`, ux(firstMealy + 0.5), rows.mealy + 26, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  }
  if (firstMoore >= 0) {
    D.glowDot(ctx, ux(firstMoore + 0.5), rows.moore - 18, 4.5, C.mint, 14, 1);
    T(ctx, `Moore: çevrim ${firstMoore + 1}`, ux(firstMoore + 0.5), rows.moore - 30, { size: 10.5, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  }
  // İmleç
  cursorLine(ctx, ux((clock * 0.9) % NC), P.y + 30, P.y + P.h - 24, { color: '#fff', alpha: 0.6 });
  // Lejant
  T(ctx, `çevrim ${curCycle + 1} / ${NC} · giriş ${stream[curCycle]}`, P.x + P.w - 30, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'right' });
  void k;

  // Alt şerit
  panel(ctx, 60, 638, 1480, 104, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  const items = [
    ['MOORE', '5 durum · 3 FF', 'Çıkış yalnız durumda → temiz, yazmaçlanabilir; 1 çevrim gecikme', C.mint],
    ['MEALY', '4 durum · 2 FF', 'Çıkış durum + giriş → aynı çevrim tepki; glitch riski', a],
    ['SEÇİM', 'Gecikme ↔ temizlik', 'Saatli ve glitch’siz çıkış: Moore · hızlı tepki: Mealy', C.amber],
  ];
  items.forEach(([tagl, v, s, col], i) => {
    const ix = 84 + i * 490;
    T(ctx, tagl, ix, 676, { size: 11, family: 'mono', weight: 700, color: col, ls: 1.4 });
    T(ctx, v, ix, 700, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    T(ctx, s, ix, 722, { size: 10.8, family: 'mono', color: C.dim });
  });
}

// ---------------------------------------------------------------------------
// s5 — Vardiya Yazmacı ve Sayaç
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Vardiya Yazmacı ve Sayaç', 'Bitler her kenarda kayar; sayaçlar durumları dolaşır ve frekansı böler.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3), k3 = ep(u, 0.28, 0.44);

  // Sol: 8 bit vardiya yazmacı (SIPO)
  const P = { x: 60, y: 200, w: 820, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, '8 BİT VARDİYA YAZMACI — SERİ GİRİŞ, PARALEL ÇIKIŞ (SIPO)', P.x + 22, P.y + 30, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const seq = [1, 0, 1, 1, 0, 0, 1, 0];
  const step = Math.floor(clock * 0.8);
  const bits = []; for (let i = 0; i < 8; i++) bits.push(seq[mod(i - step, 8)]);
  const bw = 78, gap = 16, bx0 = P.x + 116, by = P.y + 116;
  // seri giriş
  const din = bits[7];
  T(ctx, 'D_in', P.x + 22, by + 34, { size: 12, family: 'mono', weight: 600, color: C.amber });
  D.roundRect(ctx, P.x + 22, by + 46, 46, 38, 9); ctx.fillStyle = din ? withAlpha(C.amber, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.7); ctx.lineWidth = 1.3; ctx.stroke();
  T(ctx, String(din), P.x + 45, by + 66, { size: 18, family: 'mono', weight: 700, color: din ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
  D.arrow(ctx, P.x + 74, by + 65, bx0 - 10, by + 65, { color: withAlpha(C.amber, 0.8), lw: 2.2, head: 9 });
  for (let i = 0; i < 8; i++) {
    const x = bx0 + i * (bw + gap);
    const on = bits[i] === 1;
    D.roundRect(ctx, x, by + 24, bw, 78, 12);
    ctx.fillStyle = on ? withAlpha(a, 0.22) : 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.8) : 'rgba(255,255,255,0.12)'; ctx.lineWidth = on ? 2 : 1.2; ctx.stroke();
    if (on) D.glowDot(ctx, x + bw / 2, by + 63, 14, a, 16, 0.35);
    T(ctx, String(bits[i]), x + bw / 2, by + 64, { size: 28, family: 'mono', weight: 700, color: on ? '#fff' : C.faint, align: 'center', baseline: 'middle' });
    T(ctx, `q${7 - i}`, x + bw / 2, by + 118, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    // paralel çıkış LED'leri
    led(ctx, x + bw / 2, by + 152, 11, on, i === 0 ? C.amber : a, 1);
    if (i < 7) D.arrow(ctx, x + bw + 2, by + 63, x + bw + gap - 2, by + 63, { color: withAlpha(b, 0.7), lw: 2, head: 6 });
  }
  T(ctx, 'her saat kenarında sağa kayma → q0 en yeni bit', bx0, by - 14, { size: 11.5, family: 'mono', color: C.faint });
  // saat satırı
  const cwX = bx0, cwY = P.y + P.h - 42, cwW = 8 * (bw + gap) - gap;
  clockWave(ctx, cwX, cwY, cwW, 26, 8, { phase: 0.25, color: b, lw: 2.4, glow: 6 });
  T(ctx, 'CLK', P.x + 84, cwY + 1, { size: 12, family: 'mono', weight: 600, color: b, align: 'right', baseline: 'middle' });
  T(ctx, 'SIPO: 8 saat çevrimi gecikme · 8 FF', P.x + 22, P.y + P.h - 12, { size: 11, family: 'mono', color: C.faint });
  // imleç
  const curSlot = mod(clock * 0.8, 8);
  cursorLine(ctx, bx0 + (curSlot / 8) * cwW, P.y + 48, cwY + 18, { color: '#fff', alpha: 0.45 });

  // Sağ üst: 4 bit sayaç
  const R = { x: 904, y: 200, w: 636, h: 206 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, '4 BİT İKİLİ SAYAÇ — MOD 16', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.15 });
  const cnt = Math.floor(clock * 1.6) % 16;
  // 7-seg display
  D.roundRect(ctx, R.x + 26, R.y + 52, 118, 126, 12); ctx.fillStyle = 'rgba(4,8,15,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.4; ctx.stroke();
  sevenSeg(ctx, R.x + 44, R.y + 66, 82, 98, cnt.toString(16).toUpperCase(), { on: C.amber, off: 'rgba(251,191,36,0.08)', glow: 14 });
  // bit LED'leri
  const bitLabs = ['q3', 'q2', 'q1', 'q0'];
  for (let i = 0; i < 4; i++) {
    const bit = (cnt >> (3 - i)) & 1;
    const cx = R.x + 226 + i * 92, cy = R.y + 100;
    led(ctx, cx, cy, 15, bit, i === 0 ? C.amber : a, 1);
    T(ctx, String(bit), cx, cy + 40, { size: 18, family: 'mono', weight: 700, color: bit ? '#fff' : C.faint, align: 'center' });
    T(ctx, bitLabs[i], cx, cy - 34, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  }
  T(ctx, 'her kenarda +1; 15 → 0', R.x + 226, R.y + 166, { size: 11.5, family: 'mono', color: C.faint });
  T(ctx, `= ${cnt}`, R.x + 84, R.y + 194, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  // mini saat
  clockWave(ctx, R.x + 226, R.y + 48, 360, 20, 6, { phase: 0.2, color: b, lw: 2, glow: 4 });

  // Sağ alt: 26 bit bölücü
  const R2 = { x: 904, y: 420, w: 636, h: 204 };
  panel(ctx, R2.x, R2.y, R2.w, R2.h);
  T(ctx, 'FREKANS BÖLÜCÜ — 26 BİT SAYAÇ', R2.x + 22, R2.y + 28, { size: 11.5, family: 'mono', weight: 600, color: C.mint, ls: 1.15 });
  T(ctx, '100 MHz ÷ 2²⁶ = 1,49 Hz', R2.x + 22, R2.y + 64, { size: 20, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, 'q[25] her 2²⁵ = 33.554.432 çevrimde çevrilir (0,335 s)', R2.x + 22, R2.y + 88, { size: 11.2, family: 'mono', color: C.dim });
  // 26 hücreli bar
  const barsX = R2.x + 26, barsY = R2.y + 112, nb = 26, cellW = (R2.w - 52) / nb;
  const prog = mod(clock * 0.55, 1);
  for (let i = 0; i < nb; i++) {
    const on = i / nb < prog;
    D.roundRect(ctx, barsX + i * cellW + 1, barsY, cellW - 2, 26, 3);
    ctx.fillStyle = on ? withAlpha(i === 25 ? C.amber : a, 0.75) : 'rgba(255,255,255,0.05)'; ctx.fill();
    if (i === 25 && on) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke(); }
  }
  T(ctx, '0', barsX, barsY + 42, { size: 10, family: 'mono', color: C.faint });
  T(ctx, 'q[24]', barsX + 25 * cellW, barsY - 6, { size: 10, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  T(ctx, '2²⁶ − 1', barsX + nb * cellW, barsY + 42, { size: 10, family: 'mono', color: C.faint, align: 'right' });
  // LED blink
  const onLed = Math.floor(clock * 1.4901 * 2) % 2 === 0;
  led(ctx, R2.x + R2.w - 56, R2.y + 62, 17, onLed, C.amber, 1);
  T(ctx, 'LED', R2.x + R2.w - 56, R2.y + 98, { size: 10.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  void k1; void k2; void k3;

  // Alt kartlar
  const cards = [
    ['VARDIYA YAZMACI', 'n FF · n saat gecikme', 'SIPO / PISO / SISO; seri-paralel dönüşüm ve gecikme hattı', a, ep(u, 0.04, 0.16)],
    ['LFSR', '2ⁿ − 1 durum', 'XOR geri beslemeli vardiya yazmacı; yalancı rastgele dizi', b, ep(u, 0.14, 0.28)],
    ['SAYAÇ', 'mod 2ⁿ', 'Her kenarda +1; 26 bit → 100 MHz’den 1,49 Hz LED kalp atışı', C.mint, ep(u, 0.26, 0.42)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh03(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else if (s === 3) scene4(E); else scene5(E);
}
