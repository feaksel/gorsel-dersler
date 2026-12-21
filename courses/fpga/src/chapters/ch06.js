// Bölüm 06 — HDL: Sentezlenebilir Verilog (5 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, busWave, rowLabel, meter, led, statCard, pill } = K;

function codeBlock(ctx, x, y, w, h, lines, opts = {}) {
  const { active = -1, color = C.accent, alpha = 1, size = 13.2, lh = 24, title = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = 'rgba(4,8,17,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(color, 0.26); ctx.lineWidth = 1.3; ctx.stroke();
  let top = y + 16;
  if (title) {
    D.circle(ctx, x + 18, y + 18, 4, { fill: withAlpha(C.red, 0.8) }); D.circle(ctx, x + 32, y + 18, 4, { fill: withAlpha(C.amber, 0.8) }); D.circle(ctx, x + 46, y + 18, 4, { fill: withAlpha(C.mint, 0.8) });
    T(ctx, title, x + 62, y + 22, { size: 10.5, family: 'mono', weight: 600, color: C.faint });
    top = y + 40;
  }
  lines.forEach((ln, i) => {
    const yy = top + i * lh;
    if (yy > y + h - 10) return;
    const txt = typeof ln === 'string' ? ln : ln.t, col = typeof ln === 'string' ? '#dce6f8' : (ln.c || '#dce6f8');
    if (i === active) {
      D.roundRect(ctx, x + 6, yy - 16, w - 12, lh - 2, 5); ctx.fillStyle = withAlpha(color, 0.16); ctx.fill();
      D.roundRect(ctx, x + 6, yy - 16, 3, lh - 2, 1.5); ctx.fillStyle = color; ctx.fill();
    }
    T(ctx, String(i + 1).padStart(2, ' '), x + 16, yy, { size: size - 2, family: 'mono', weight: 500, color: i === active ? color : 'rgba(190,208,236,0.32)' });
    T(ctx, txt, x + 44, yy, { size, family: 'mono', weight: i === active ? 600 : 500, color: i === active ? '#ffffff' : col });
  });
  ctx.restore();
}

// ---------------------------------------------------------------------------
// s1 — Modül: Donanımın Tanımı
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Modül: Donanımın Tanımı', 'Verilog satırları sırayla çalışmaz; her biri aynı anda var olan bir donanım parçası tarif eder.');
  const line = Math.floor(clock * 1.25) % 12;
  const code = [
    { t: 'module counter #(', c: C.violet },
    { t: '  parameter int W = 4', c: '#dce6f8' },
    { t: ') (', c: C.violet },
    { t: '  input  logic         clk,', c: b },
    { t: '  input  logic         rst,', c: b },
    { t: '  input  logic         en,', c: b },
    { t: '  output logic [W-1:0] q', c: C.mint },
    { t: ');', c: C.violet },
    { t: '  always_ff @(posedge clk) begin', c: a },
    { t: "    if (rst)      q <= '0;", c: '#dce6f8' },
    { t: "    else if (en)  q <= q + 1'b1;", c: '#dce6f8' },
    { t: '  end', c: a },
    { t: 'endmodule', c: C.violet },
  ];
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  // Sol: kod
  const P = { x: 60, y: 200, w: 820, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'counter.sv — SAYAÇ MODÜLÜ', P.x + 22, P.y + 16, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  codeBlock(ctx, P.x + 20, P.y + 40, P.w - 40, 346, code, { active: line, color: a, title: 'counter.sv' });
  T(ctx, 'Her satır bir yapıya karşılık gelir: port = fiziksel tel, always_ff = flip-flop, + = toplayıcı.', P.x + 22, P.y + P.h - 16, { size: 11.5, color: C.dim });

  // Sağ: modül blok diyagramı
  const R = { x: 904, y: 200, w: 636, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'ELABORASYON — DONANIM KARŞILIĞI', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // blok
  const bx = R.x + 230, by = R.y + 84, bw = 190, bh = 190;
  D.roundRect(ctx, bx, by, bw, bh, 16); ctx.fillStyle = D.mix('#0a1222', a, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 2.2; ctx.stroke();
  T(ctx, 'counter', bx + bw / 2, by + 34, { size: 22, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, '#(W = 4)', bx + bw / 2, by + 56, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // iç: 4 FF + '+' bloğu
  D.roundRect(ctx, bx + 26, by + 82, 138, 40, 8); ctx.fillStyle = withAlpha(C.amber, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.55); ctx.lineWidth = 1.2; ctx.stroke();
  T(ctx, '+ 1', bx + 95, by + 103, { size: 14, family: 'mono', weight: 700, color: C.amber, align: 'center', baseline: 'middle' });
  for (let i = 0; i < 4; i++) {
    const fx = bx + 26 + i * 36;
    D.roundRect(ctx, fx, by + 136, 28, 32, 5); ctx.fillStyle = withAlpha(b, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, `q${i}`, fx + 14, by + 153, { size: 9.5, family: 'mono', weight: 600, color: '#fff', align: 'center', baseline: 'middle' });
  }
  // portlar
  const ports = [['clk', by + 58, b], ['rst', by + 108, C.red], ['en', by + 158, C.amber]];
  ports.forEach(([nm, yy, col], i) => {
    const on = (line === 3 + i);
    D.line(ctx, bx - 76, yy, bx, yy, { color: withAlpha(col, on ? 1 : 0.6), lw: 2.4 });
    pulsesAlong(ctx, [[bx - 76, yy], [bx, yy]], clock, { count: 2, speed: 0.7, size: 3.6, color: col, tail: 0 });
    T(ctx, nm, bx - 90, yy + 4, { size: 12.5, family: 'mono', weight: 600, color: col, align: 'right' });
    if (on) D.glowDot(ctx, bx - 76, yy, 4, col, 12, 1);
  });
  // çıkış q
  for (let i = 0; i < 4; i++) {
    const yy = by + 96 + i * 26;
    D.line(ctx, bx + bw, yy, bx + bw + 70, yy, { color: withAlpha(C.mint, 0.55), lw: 2 });
    T(ctx, `q[${i}]`, bx + bw + 82, yy + 4, { size: 11.5, family: 'mono', weight: 600, color: C.mint });
  }
  // canlı dalga
  const wx = R.x + 60, wy = R.y + 318, ww = R.w - 120;
  clockWave(ctx, wx, wy, ww, 20, 6, { phase: 0.2, color: b, lw: 2.2, glow: 5 });
  T(ctx, 'clk', wx - 10, wy + 1, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'right', baseline: 'middle' });
  const cnt = Math.floor(mod(clock * 0.8, 1) * 16);
  T(ctx, `q = ${cnt.toString(2).padStart(4, '0')}₂ (${cnt})`, wx + ww, wy + 54, { size: 12.5, family: 'mono', weight: 600, color: C.mint, align: 'right' });
  meter(ctx, wx, wy + 66, ww, 12, cnt / 16, { color: a });
  T(ctx, 'her yükselen kenarda +1', wx, wy + 94, { size: 10.5, family: 'mono', color: C.faint });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['MODÜL', 'port listesi + gövde', 'En küçük tasarım birimi; başka modüllerin içine örneklenir', a, ep(u, 0.04, 0.16)],
    ['EŞZAMANLI YAPI', 'satırlar değil, bloklar', 'assign, always_ff, always_comb ve örnekler aynı anda donanımdır', b, ep(u, 0.14, 0.3)],
    ['PARAMETRE', 'W = 4 → 8 → 16', 'Aynı modül farklı genişliklerde yeniden kullanılır', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — always_ff ve always_comb
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('always_ff ve always_comb', 'İki kalıp, iki donanım türü: saatli blok flip-flop, birleşimsel blok LUT bulutu üretir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.12, 0.28);
  const cycle = Math.floor(clock * 0.9) % 4;
  const sel = cycle & 1, av = (cycle >> 1) & 1;
  const q = (sel ? av : 0); // örnek Q: kenarda örneklenen
  const edgeQ = Math.floor(clock * 0.9 + 0.5) % 2;

  // Sol: always_ff
  const P = { x: 60, y: 200, w: 726, h: 314 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'always_ff — SAATLİ (SEKANSİYEL)', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const ffCode = [
    { t: 'always_ff @(posedge clk) begin', c: a },
    { t: '  if (rst) q <= 1\'b0;', c: '#dce6f8' },
    { t: '  else     q <= d;', c: '#dce6f8' },
    { t: 'end', c: a },
  ];
  codeBlock(ctx, P.x + 20, P.y + 44, 384, 146, ffCode, { active: Math.floor(clock * 1.1) % 4, color: a, size: 12.8, lh: 24 });
  // FF kutusu
  const fx = P.x + 452, fy = P.y + 64;
  D.roundRect(ctx, fx, fy, 100, 78, 11); ctx.fillStyle = withAlpha(a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'FF', fx + 50, fy + 36, { size: 22, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  // saat üçgeni
  ctx.beginPath(); ctx.moveTo(fx + 2, fy + 54); ctx.lineTo(fx + 15, fy + 62); ctx.lineTo(fx + 2, fy + 70); ctx.strokeStyle = withAlpha(a, 0.9); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'D', fx - 10, fy + 28, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'right' });
  T(ctx, 'Q', fx + 110, fy + 30, { size: 12, family: 'mono', weight: 600, color: a });
  D.line(ctx, fx - 42, fy + 24, fx, fy + 24, { color: withAlpha(b, 0.8), lw: 2 });
  D.line(ctx, fx + 100, fy + 26, fx + 132, fy + 26, { color: withAlpha(a, edgeQ ? 0.95 : 0.4), lw: 2.2 });
  led(ctx, fx + 152, fy + 26, 10, edgeQ, a);
  // dalga
  const wx = P.x + 36, wy = P.y + 250, ww = P.w - 72;
  clockWave(ctx, wx, wy, ww, 20, 6, { phase: 0.2, color: b, lw: 2.2, glow: 5 });
  T(ctx, 'clk', wx - 10, wy + 1, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'right', baseline: 'middle' });
  bitWave(ctx, wx, wy + 42, ww, 16, [{ from: 0, to: 1.1, v: 0 }, { from: 1.1, to: 2.1, v: 1 }, { from: 2.1, to: 3.1, v: 0 }, { from: 3.1, to: 4.1, v: 1 }, { from: 4.1, to: 6, v: 0 }], 6, { color: a, lw: 2.2, glow: 5 });
  T(ctx, 'Q', wx - 10, wy + 42, { size: 11, family: 'mono', weight: 600, color: a, align: 'right', baseline: 'middle' });
  T(ctx, 'Q yalnız kenarlarda değişir', wx + ww, wy + 68, { size: 10.5, family: 'mono', color: C.faint, align: 'right' });

  // Sağ: always_comb
  const R = { x: 814, y: 200, w: 726, h: 314 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'always_comb — BİRLEŞİMSEL (LUT BULUTU)', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cbCode = [
    { t: 'always_comb begin', c: b },
    { t: "  y = 1'b0;            // varsayılan", c: C.mint },
    { t: '  if (sel) y = a;', c: '#dce6f8' },
    { t: 'end', c: b },
  ];
  codeBlock(ctx, R.x + 20, R.y + 44, 400, 146, cbCode, { active: Math.floor(clock * 1.1 + 1) % 4, color: b, size: 12.6, lh: 24 });
  // LUT cloud
  const cx = R.x + 462, cy = R.y + 100;
  D.roundRect(ctx, cx, cy - 44, 214, 92, 18); ctx.fillStyle = withAlpha(b, 0.09); ctx.fill(); ctx.setLineDash([5, 5]); ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
  [[cx + 34, cy - 14], [cx + 92, cy - 14], [cx + 150, cy - 14], [cx + 63, cy + 22], [cx + 123, cy + 22]].forEach(([bx, by], i) => {
    const on = (i === (sel ? Math.min(4, 1 + Math.floor(clock * 1.3) % 3) : 0));
    D.roundRect(ctx, bx - 22, by - 12, 44, 24, 5); ctx.fillStyle = on ? withAlpha(C.amber, 0.3) : withAlpha(b, 0.12); ctx.fill(); ctx.strokeStyle = on ? C.amber : withAlpha(b, 0.55); ctx.lineWidth = 1.1; ctx.stroke();
    T(ctx, 'LUT', bx, by + 1, { size: 9, family: 'mono', weight: 700, color: on ? '#fff' : b, align: 'center', baseline: 'middle' });
  });
  T(ctx, 'MUX', cx + 188, cy + 40, { size: 9.5, family: 'mono', weight: 600, color: C.faint });
  // girişler
  [['sel', sel, b, cy - 22], ['a', av, C.amber, cy + 20]].forEach(([nm, v, col, yy]) => {
    D.roundRect(ctx, R.x + 502, yy - 13, 30, 26, 6); ctx.fillStyle = v ? withAlpha(col, 0.3) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.7); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, String(v), R.x + 517, yy + 1, { size: 13, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
    T(ctx, nm, R.x + 490, yy + 1, { size: 11, family: 'mono', weight: 600, color: col, align: 'right', baseline: 'middle' });
  });
  // çıkış
  D.line(ctx, cx + 214, cy, cx + 250, cy, { color: withAlpha(C.mint, 0.8), lw: 2.2 });
  led(ctx, cx + 262, cy, 11, q, C.mint);
  T(ctx, `y = ${q}`, cx + 262, cy + 32, { size: 11, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  // alt açıklama
  T(ctx, 'sel = 1 → y = a; sel = 0 → y = 0 (varsayılan atama mandalı önler)', R.x + 36, R.y + 254, { size: 12, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'Giriş değişince çıkış aynı anda değişir; saat beklemez.', R.x + 36, R.y + 280, { size: 11.5, color: C.faint });
  void k1; void k2;

  // Alt şerit: kurallar
  panel(ctx, 60, 528, 1480, 98, { fill: 'rgba(20,10,10,0.55)', stroke: withAlpha(C.red, 0.32), r: 16 });
  T(ctx, '⚠ MANDAL TUZAĞI', 84, 560, { size: 11, family: 'mono', weight: 700, color: C.red, ls: 1.3 });
  T(ctx, 'always_comb içinde bir değişkene bazı yollarda değer atamazsanız sentezci “latch inferred” der: istenmeyen seviye duyarlı hafıza oluşur.', 84, 584, { size: 12.5, color: '#f6d9d6' });
  T(ctx, 'Çözüm: bloğun başında varsayılan atama (y = 0) verin. Saatli blokta ise daima <= kullanın; aynı yazmacı tek bir always_ff sürsün.', 84, 606, { size: 12.5, color: C.dim });
  codeBlock(ctx, 1180, 540, 344, 76, [{ t: "y = 1'b0;   // varsayılan", c: C.mint }, { t: "if (sel) y = a;", c: '#dce6f8' }], { color: C.red, size: 11.8, lh: 22 });
  void tag;

  // Alt kartlar
  const cards = [
    ['always_ff', 'non-blocking <=', 'Yalnızca saat kenarında çalışır; flip-flop üretir', a, ep(u, 0.04, 0.16)],
    ['always_comb', 'blocking =', 'Her giriş değişiminde çalışır; LUT bulutu üretir', b, ep(u, 0.14, 0.3)],
    ['TEK SÜRÜCÜ', 'bir yazmaç = bir blok', 'İki bloktan sürmek çoklu sürücü hatasıdır', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Sentezlenebilir Alt Küme
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sentezlenebilir Alt Küme', 'Verilog’un hangi yapıları donanıma dönüşür, hangileri yalnızca testbench’te kalır?');
  const k1 = ep(u, 0.03, 0.15);
  const good = [
    ['module / port', 'kapı ve tel'], ['assign', 'LUT'], ['always_ff', 'flip-flop'], ['always_comb', 'LUT bulutu'],
    ['for (statik sınır)', 'açılmış mantık'], ['parameter', 'derleme sabiti'], ['generate', 'çoklu örnek'],
  ];
  const bad = [
    ['#10 gecikme', 'zamanlama yok'], ['initial (mantık)', 'yapılandırma değil'], ['$display', 'konsol yok'], ['real / string', 'donanım karşılığı yok'],
  ];
  // Sol: kabul edilenler
  const P = { x: 60, y: 200, w: 650, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h, { stroke: withAlpha(C.mint, 0.34) });
  T(ctx, '✓ SENTEZLENİR — DONANIMA DÖNÜŞÜR', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  good.forEach(([t2, d], i) => {
    const yy = P.y + 52 + i * 48;
    const ph = mod(clock * 0.42 + i * 0.13, 1);
    const hot = ph < 0.3;
    D.roundRect(ctx, P.x + 22, yy, P.w - 44 - 28, 38, 9); ctx.fillStyle = hot ? withAlpha(C.mint, 0.18) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = hot ? withAlpha(C.mint, 0.65) : 'rgba(255,255,255,0.075)'; ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, t2, P.x + 38, yy + 24, { size: 14, family: 'mono', weight: 600, color: hot ? '#fff' : '#e7eefb' });
    D.arrow(ctx, P.x + 300, yy + 19, P.x + 366, yy + 19, { color: withAlpha(C.mint, hot ? 0.9 : 0.35), lw: 2, head: 7 });
    T(ctx, d, P.x + 382, yy + 24, { size: 12.5, family: 'mono', weight: 600, color: hot ? C.mint : C.dim });
    if (hot) pulsesAlong(ctx, [[P.x + 24, yy + 19], [P.x + 280, yy + 19]], clock, { count: 2, speed: 0.8, size: 3.2, color: C.mint, tail: 0.03 });
  });
  // Orta: sentez kapısı (funnel)
  const M = { x: 734, y: 200, w: 220, h: 424 };
  panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(9,15,29,0.5)' });
  T(ctx, 'SENTEZ', M.x + M.w / 2, M.y + 34, { size: 13, family: 'mono', weight: 700, color: a, align: 'center', ls: 2.2 });
  // huni
  ctx.save(); ctx.beginPath();
  ctx.moveTo(M.x + 26, M.y + 74); ctx.lineTo(M.x + M.w - 26, M.y + 74); ctx.lineTo(M.x + M.w / 2 + 28, M.y + 236); ctx.lineTo(M.x + M.w / 2 + 28, M.y + 332); ctx.lineTo(M.x + M.w / 2 - 28, M.y + 332); ctx.lineTo(M.x + M.w / 2 - 28, M.y + 236); ctx.closePath();
  ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 3; i++) D.arrow(ctx, M.x + 52 + i * 48, M.y + 96, M.x + M.w / 2 - 14 + i * 14, M.y + 200, { color: withAlpha([C.mint, b, C.amber][i], 0.5), lw: 2, head: 7 });
  // akan tokenler
  for (let i = 0; i < 8; i++) {
    const ph = mod(clock * 0.52 + i / 8, 1);
    const px = M.x + 30 + K.rand(i * 3.7) * (M.w - 60);
    const py = lerp(M.y + 70, M.y + 260, ph);
    const col = i % 4 === 3 ? C.red : [C.mint, b, C.amber][i % 3];
    D.text(ctx, ['LUT', 'FF', 'ADD', 'DELAY'][i % 4], px, py, { size: 10.5, family: 'mono', weight: 700, color: withAlpha(col, Math.sin(Math.PI * ph) * 0.9), align: 'center' });
  }
  T(ctx, 'RTL', M.x + M.w / 2, M.y + 68, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  // çıktı: netlist
  D.arrow(ctx, M.x + M.w / 2, M.y + 332, M.x + M.w / 2, M.y + 356, { color: a, lw: 2.4, head: 9 });
  D.roundRect(ctx, M.x + 24, M.y + 358, M.w - 48, 44, 10); ctx.fillStyle = withAlpha(a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'teknoloji netlist', M.x + M.w / 2, M.y + 381, { size: 12, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });

  // Sağ: reddedilenler + kural
  const R = { x: 968, y: 200, w: 572, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h, { stroke: withAlpha(C.red, 0.32) });
  T(ctx, '✗ SENTEZLENMEZ — TESTBENCH DÜNYASI', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: C.red, ls: 1.05 });
  bad.forEach(([t2, d], i) => {
    const yy = R.y + 52 + i * 46;
    const ph = mod(clock * 0.5 + i * 0.21, 1);
    const hot = ph < 0.25;
    D.roundRect(ctx, R.x + 22, yy, R.w - 44, 36, 9); ctx.fillStyle = hot ? withAlpha(C.red, 0.18) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = hot ? withAlpha(C.red, 0.65) : 'rgba(255,255,255,0.075)'; ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, t2, R.x + 38, yy + 23, { size: 13.5, family: 'mono', weight: 600, color: hot ? '#fff' : '#e9e2e2' });
    T(ctx, d, R.x + R.w - 38, yy + 23, { size: 11.5, family: 'mono', color: hot ? C.red : C.dim, align: 'right' });
  });
  // kural kutusu
  D.roundRect(ctx, R.x + 22, R.y + 250, R.w - 44, 150, 13); ctx.fillStyle = withAlpha(C.amber, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'HER SATIRA SORUN', R.x + 40, R.y + 280, { size: 11, family: 'mono', weight: 700, color: C.amber, ls: 1.3 });
  T(ctx, '“Bu satır hangi kabloya, hangi LUT’a', R.x + 40, R.y + 310, { size: 14, family: 'display', weight: 500, color: '#f7f9fd' });
  T(ctx, 'veya hangi flip-flopa karşılık geliyor?”', R.x + 40, R.y + 334, { size: 14, family: 'display', weight: 500, color: '#f7f9fd' });
  T(ctx, 'Yanıtı yoksa o satır büyük olasılıkla testbench ya da', R.x + 40, R.y + 362, { size: 11.5, color: C.dim });
  T(ctx, 'sentezlenemeyen bir yapıdır. Sentez logundaki uyarıları okuyun.', R.x + 40, R.y + 382, { size: 11.5, color: C.dim });
  void k1;

  // Alt kartlar
  const cards = [
    ['DONANIM KARŞILIĞI', 'LUT · FF · BRAM · DSP', 'Her yapı bir ilkele eşlenir; gecikme ve alan belirir', C.mint, ep(u, 0.04, 0.16)],
    ['SİMÜLASYON', '#gecikme · initial · $display', 'Yalnızca testbench’te anlamlı; donanımda karşılığı yok', C.red, ep(u, 0.14, 0.3)],
    ['SENTEZ LOGU', 'uyarıları okuyun', 'Latch, çoklu sürücü ve genişlik uyuşmazlığı gerçek hatadır', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — Parametre ve Generate
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Parametre ve Generate', 'Sabitleri parametreye taşıyın; generate döngüsü elaborasyonda donanımı çoğaltsın.');
  const Ns = [4, 8, 16];
  const nIdx = Math.floor(clock * 0.35) % 3;
  const N = Ns[nIdx];
  const kW = 8;
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);
  // Sol: kod
  const P = { x: 60, y: 200, w: 800, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'PARAMETRELİ TOPLAYICI AĞACI', P.x + 22, P.y + 16, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const code = [
    { t: 'module regbank #(', c: C.violet },
    { t: '  parameter int N = 8,', c: C.amber },
    { t: '  parameter int W = 8', c: C.amber },
    { t: ') (', c: C.violet },
    { t: '  input  logic         clk,', c: b },
    { t: '  input  logic [W-1:0] d [N],', c: b },
    { t: '  output logic [W-1:0] q [N]', c: C.mint },
    { t: ');', c: C.violet },
    { t: '  genvar i;', c: '#dce6f8' },
    { t: '  generate for (i = 0; i < N; i++)', c: C.amber },
    { t: '    always_ff @(posedge clk) q[i] <= d[i];', c: a },
    { t: '  endgenerate', c: C.amber },
    { t: 'endmodule', c: C.violet },
  ];
  codeBlock(ctx, P.x + 20, P.y + 40, P.w - 40, 348, code, { active: [1, 2][nIdx], color: a, title: 'regbank.sv' });
  T(ctx, 'Elaborasyonda N ve W sabitlenir; donanımda parametre için ek kapı/MUX harcanmaz.', P.x + 22, P.y + P.h - 16, { size: 11.5, color: C.dim });

  // Sağ: N bankası
  const R = { x: 886, y: 200, w: 654, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'ELABORASYON — N DEĞİŞİNCE DONANIM ÇOĞALIR', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  // N göstergesi
  const nbX = R.x + 24, nbY = R.y + 50, nbW = R.w - 48;
  D.roundRect(ctx, nbX, nbY, nbW, 58, 12); ctx.fillStyle = withAlpha(C.amber, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, `N = ${N}   →   ${N} adet flip-flop bankası × ${kW} bit = ${N * kW} FF`, nbX + 18, nbY + 30, { size: 15, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, `W = ${kW}`, nbX + nbW - 18, nbY + 30, { size: 13, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  // FF bankası ızgarası
  const colsN = 8, rowsN = 2;
  const gx = R.x + 34, gy = R.y + 130, cellW = (R.w - 68) / colsN, cellH = 64;
  for (let i = 0; i < 16; i++) {
    const r = Math.floor(i / colsN), c = i % colsN;
    const x = gx + c * cellW, y = gy + r * (cellH + 22);
    const on = i < N;
    const act = on ? 0.5 + 0.5 * Math.sin(clock * 2.4 + i * 0.6) : 0;
    D.roundRect(ctx, x + 3, y, cellW - 6, cellH, 8);
    ctx.fillStyle = on ? withAlpha(a, 0.12 + 0.2 * act) : 'rgba(255,255,255,0.02)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.7) : 'rgba(255,255,255,0.08)'; ctx.lineWidth = on ? 1.5 : 1; ctx.setLineDash(on ? [] : [4, 4]); ctx.stroke(); ctx.setLineDash([]);
    if (on) {
      T(ctx, `q[${i}]`, x + cellW / 2, y + 20, { size: 10.5, family: 'mono', weight: 700, color: '#fff', align: 'center' });
      T(ctx, '8 FF', x + cellW / 2, y + 40, { size: 9.5, family: 'mono', weight: 600, color: a, align: 'center' });
      D.line(ctx, x + 10, y + cellH - 10, x + cellW - 10, y + cellH - 10, { color: withAlpha(b, 0.4 + 0.4 * act), lw: 2 });
    } else { T(ctx, '—', x + cellW / 2, y + 34, { size: 14, family: 'mono', color: 'rgba(255,255,255,0.14)', align: 'center' }); }
  }
  // parametre seçenekleri
  Ns.forEach((v, i) => {
    const px = R.x + 34 + i * 126, py = R.y + 338;
    const on = i === nIdx;
    D.roundRect(ctx, px, py, 112, 36, 9); ctx.fillStyle = on ? withAlpha(C.amber, 0.24) : 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(C.amber, 0.8) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, `N = ${v}`, px + 56, py + 19, { size: 13, family: 'mono', weight: 600, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
  });
  T(ctx, 'kullanılmayan örnekler boş kalır — generate yalnızca N adet açılır', R.x + 34, R.y + 400, { size: 11.5, color: C.faint });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['PARAMETRE', 'W = 8 · N = 16', 'Genişlik ve derinlik derleme zamanında sabitlenir', C.amber, ep(u, 0.04, 0.16)],
    ['GENERATE', 'elaborasyonda açılır', 'for döngüsü donanım üretir; çalışma zamanı döngüsü değildir', a, ep(u, 0.14, 0.3)],
    ['YENİDEN KULLANIM', 'tek modül, çok boyut', 'Farklı parametrelerle örneklenen modül IP olur', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s5 — Testbench ve İlk Benzetim
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Testbench ve İlk Benzetim', 'Saat üret, sıfırla, etkinleştir ve sayaç sıfırdan on beşe saysın; dalga formu doğrular.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  const line = Math.floor(clock * 0.9) % 11;
  // Sol: testbench kodu
  const P = { x: 60, y: 200, w: 820, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'testbench — SENTEZLENMEZ, SİMÜLATÖRDE ÇALIŞIR', P.x + 22, P.y + 16, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const tb = [
    { t: 'module tb_counter;', c: C.violet },
    { t: '  logic clk = 0, rst, en;', c: b },
    { t: '  logic [3:0] q;', c: C.mint },
    { t: '  counter #(.W(4)) dut (.*);', c: C.amber },
    { t: '  always #5 clk = ~clk;   // 100 MHz', c: a },
    { t: '  initial begin', c: C.violet },
    { t: '    rst = 1; en = 0; repeat (3) @(posedge clk);', c: '#dce6f8' },
    { t: '    rst = 0; en = 1;', c: '#dce6f8' },
    { t: '    repeat (16) begin @(posedge clk); #1;', c: '#dce6f8' },
    { t: '      $display("q=%0d", q);', c: C.amber },
    { t: '    end', c: '#dce6f8' },
    { t: '    if (q == 4\'d0) $display("PASS"); $finish;', c: C.mint },
    { t: '  end', c: C.violet },
    { t: 'endmodule', c: C.violet },
  ];
  codeBlock(ctx, P.x + 20, P.y + 40, P.w - 40, 366, tb, { active: line, color: a, title: 'tb_counter.sv', size: 12.8, lh: 23 });
  T(ctx, 'Testbench kendi başına modül gibidir ama sentezlenmez; uyaranı üretir ve çıkışı denetler.', P.x + 22, P.y + P.h - 14, { size: 11.5, color: C.dim });

  // Sağ: dalga formu görüntüleyici
  const R = { x: 906, y: 200, w: 634, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'DALGA FORMU — clk · rst · en · q[3:0]', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const NC = 20, x0 = R.x + 110, x1 = R.x + R.w - 24, w = x1 - x0;
  const ux = (c) => x0 + (c / NC) * w;
  const rows = { clk: R.y + 74, rst: R.y + 114, en: R.y + 152, q: R.y + 204 };
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 0; i <= NC; i++) { ctx.beginPath(); ctx.moveTo(ux(i), R.y + 52); ctx.lineTo(ux(i), R.y + 248); ctx.stroke(); }
  ctx.restore();
  rowLabel(ctx, 'clk', x0 - 14, rows.clk, { color: b, size: 12 });
  clockWave(ctx, x0, rows.clk, w, 18, NC, { phase: 0.5, color: b, lw: 2.2, glow: 5 });
  rowLabel(ctx, 'rst', x0 - 14, rows.rst, { color: C.red, size: 12 });
  bitWave(ctx, x0, rows.rst, w, 16, [{ from: 0, to: 3, v: 1 }, { from: 3, to: NC, v: 0 }], NC, { color: C.red, lw: 2.2, glow: 5 });
  rowLabel(ctx, 'en', x0 - 14, rows.en, { color: C.amber, size: 12 });
  bitWave(ctx, x0, rows.en, w, 16, [{ from: 0, to: 3, v: 0 }, { from: 3, to: NC, v: 1 }], NC, { color: C.amber, lw: 2.2, glow: 5 });
  rowLabel(ctx, 'q[3:0]', x0 - 14, rows.q, { color: C.mint, size: 12 });
  // q otobüsü: her kenarda (phase 0.5) artar; rst bitince 3. kenardan sonra sayar
  const qSegs = [];
  let cnt = 0;
  for (let c = 0; c < NC; c++) {
    qSegs.push({ from: c, to: c + 1, label: c < 3 ? '0' : String((c - 3) % 16), color: c < 3 ? C.dim : C.mint });
  }
  busWave(ctx, x0, rows.q, w, 26, qSegs, NC, { color: C.mint, size: 10.5, fillAlpha: 0.1 });
  // imleç
  const cur = mod(clock * 0.5, 1) * NC;
  K.cursorLine(ctx, ux(cur), R.y + 52, R.y + 252, { color: '#fff', alpha: 0.55 });
  // durum kartları
  const curC = Math.floor(cur), rstNow = curC < 3, enNow = curC >= 3;
  const qv = rstNow ? 0 : (curC - 3) % 16;
  [['rst', rstNow ? 1 : 0, C.red], ['en', enNow ? 1 : 0, C.amber], ['q', qv, C.mint]].forEach(([nm, v, col], i) => {
    const bx = R.x + 30 + i * 116, by = R.y + 284;
    D.roundRect(ctx, bx, by, 104, 52, 10); ctx.fillStyle = withAlpha(col, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.4); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, nm, bx + 12, by + 20, { size: 10.5, family: 'mono', weight: 600, color: col });
    T(ctx, String(v), bx + 12, by + 42, { size: 16, family: 'mono', weight: 600, color: '#f5f9fe' });
  });
  // PASS / FAIL
  const pass = qv === 15 && cur > 18;
  K.pill(ctx, R.x + R.w - 26, R.y + 310, 'PASS', C.mint, { align: 'right', solid: true, size: 14 });
  T(ctx, '16 vektör sonunda q = 0 beklenir → test kendini denetler', R.x + 24, R.y + 368, { size: 11, family: 'mono', color: C.dim });
  T(ctx, 'Dalga formu, zamanlama ve çevrim sırasını gözle doğrulamanızı sağlar.', R.x + 24, R.y + 392, { size: 11, color: C.faint });
  void pass; void k1; void k2; void cnt;

  // Alt kartlar
  const cards = [
    ['TESTBENCH', 'uyaran + gözlem + karşılaştırma', 'DUT’u dışarıdan sürer; sentezlenmez, simülatörde çalışır', a, ep(u, 0.04, 0.16)],
    ['SAAT ÜRETECİ', 'always #5 → 100 MHz', 'Yarım periyot 5 ns; 10 ns tam periyot', b, ep(u, 0.14, 0.3)],
    ['İLK BENZETİM', 'sayaç 0…15…0', 'Reset 3 çevrim, enable sonrası her kenarda +1', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh06(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else if (s === 3) scene4(E); else scene5(E);
}

