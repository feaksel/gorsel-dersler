// Bölüm 12 — Sentez, STA ve Kart Üzerinde (4 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, busWave, shadeWindow, vLine, cursorLine, rowLabel, meter, led, statCard, pill, fpgaBoard, stagePhoto, sevenSeg } = K;

// ---------------------------------------------------------------------------
// s1 — Sentez ve Yerleştirme-Yönlendirme
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sentez ve Yerleştirme-Yönlendirme', 'RTL’den bit akışına: elaborasyon, sentez, yerleştirme, yönlendirme ve yapılandırma dosyası.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  // Üst: 6 aşamalı akış
  const P = { x: 60, y: 200, w: 1480, h: 140 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'DERLEME HATTI — RTL → BİT AKIŞI', P.x + 22, P.y + 26, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const stages = [
    ['RTL', 'Verilog', C.amber], ['ELAB', 'parameter aç', b], ['SENTEZ', 'LUT/FF eşle', a], ['PLACE', 'konum ata', C.violet], ['ROUTE', 'telleri kur', C.mint], ['BITSTREAM', '.bit üret', C.pink],
  ];
  const sw = 206, gap = 24, sx0 = P.x + 28, sy = P.y + 50;
  const flowPos = mod(clock * 0.35, 1) * (stages.length - 1);
  stages.forEach(([nm, sub, col], i) => {
    const x = sx0 + i * (sw + gap);
    const on = Math.abs(i - flowPos) < 0.6;
    D.roundRect(ctx, x, sy, sw - 8, 64, 11); ctx.fillStyle = on ? withAlpha(col, 0.26) : withAlpha(col, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(col, on ? 0.95 : 0.45); ctx.lineWidth = on ? 2 : 1.3; ctx.stroke();
    T(ctx, nm, x + 16, sy + 27, { size: 15, family: 'mono', weight: 700, color: on ? '#fff' : col });
    T(ctx, sub, x + 16, sy + 48, { size: 10.5, family: 'mono', color: C.dim });
    if (i < stages.length - 1) D.arrow(ctx, x + sw - 8, sy + 32, x + sw + gap - 4, sy + 32, { color: withAlpha(col, 0.6), lw: 2, head: 8 });
  });
  // akan jeton
  const fx = sx0 + flowPos * (sw + gap) + sw * 0.5;
  D.glowDot(ctx, fx, sy + 78, 5, '#ffffff', 14, 0.95);
  T(ctx, 'her aşama bir rapor üretir: kaynak kullanımı · zamanlama · DRC', sx0, P.y + P.h - 14, { size: 11, family: 'mono', color: C.dim });

  // Alt sol: kaynak kullanımı
  const L = { x: 60, y: 356, w: 660, h: 268 };
  panel(ctx, L.x, L.y, L.w, L.h);
  T(ctx, 'KAYNAK KULLANIMI — XC7A35T', L.x + 22, L.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const res = [
    ['LUT6', 6240, 20800, a], ['FF', 7480, 41600, b], ['BRAM (36 Kb)', 25, 50, C.mint], ['DSP48E1', 30, 90, C.amber], ['IO', 18, 106, C.violet],
  ];
  res.forEach(([nm, val, max, col], i) => {
    const yy = L.y + 52 + i * 38;
    const pct = val / max;
    T(ctx, nm, L.x + 22, yy + 14, { size: 12, family: 'mono', weight: 600, color: col });
    meter(ctx, L.x + 176, yy + 4, 330, 12, pct * (0.35 + 0.65 * k2), { color: col });
    T(ctx, `${K.fmtInt(val)} / ${K.fmtInt(max)}  %${K.fmt(pct * 100, 0)}`, L.x + L.w - 22, yy + 14, { size: 11.5, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
  });
  T(ctx, 'XDC kısıtları: saat 10 ns · giriş/çıkış gecikmeleri · pin konumları', L.x + 22, L.y + L.h - 14, { size: 11, family: 'mono', color: C.dim });

  // Alt sağ: yerleştirme & yönlendirme
  const R = { x: 740, y: 356, w: 800, h: 268 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'YERLEŞTİRME VE YÖNLENDİRME — ÇİP KROKİSİ', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  const gx0 = R.x + 38, gy0 = R.y + 46, cols = 18, rows = 5, cell = 40;
  const placeProg = clamp(mod(clock * 0.3, 1) + 0.05, 0, 1);
  const routeProg = clamp((mod(clock * 0.3 + 0.12, 1) - 0.45) / 0.45, 0, 1);
  // çip çerçevesi
  D.roundRect(ctx, gx0 - 6, gy0 - 6, cols * cell + 12, rows * cell + 12, 10); ctx.fillStyle = 'rgba(5,10,20,0.6)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.2; ctx.stroke();
  const items = [
    { r: 1, c: 2, w: 2, h: 1, l: 'CPU', col: a }, { r: 3, c: 1, w: 2, h: 1, l: 'RAM', col: C.mint }, { r: 0, c: 11, w: 2, h: 1, l: 'UART', col: C.amber },
    { r: 2, c: 13, w: 2, h: 2, l: 'FSM', col: b }, { r: 1, c: 6, w: 1, h: 2, l: 'DSP', col: C.violet }, { r: 3, c: 6, w: 3, h: 1, l: 'FIFO', col: C.pink },
  ];
  // ince ızgara
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    D.circle(ctx, gx0 + c * cell + 5, gy0 + r * cell + 5, 1.2, { fill: 'rgba(255,255,255,0.09)' });
  }
  // yönlendirme telleri (yerleştikçe oluşur)
  const placedAll = placeProg > 0.92;
  const el = (i) => [gx0 + (items[i].c + items[i].w / 2) * cell, gy0 + (items[i].r + items[i].h / 2) * cell];
  if (placedAll || placeProg > 0.6) {
    const routes = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 5], [3, 5], [2, 3], [4, 1]];
    routes.forEach(([a1, b1], i) => {
      const p1 = el(a1), p2 = el(b1);
      const mx = (p1[0] + p2[0]) / 2, my = p1[1] + (i % 2 ? 1 : -1) * 12;
      const pts = [[p1[0], p1[1]], [p1[0], my], [p2[0], my], [p2[0], p2[1]]];
      const rp = clamp((routeProg * routes.length) - i, 0, 1);
      if (rp > 0.02) {
        polyline(ctx, pts.slice(0, Math.min(pts.length, 2 + Math.floor(rp * 2))), { color: withAlpha([C.mint, C.amber, a][i % 3], 0.35 + 0.3 * rp), lw: 1.6 });
        if (rp >= 1) pulsesAlong(ctx, pts, clock, { count: 1, speed: 0.5, size: 3, color: [C.mint, C.amber, a][i % 3], tail: 0 });
      }
    });
  }
  items.forEach((it, i) => {
    const appearAt = i / (items.length + 1) * 0.8;
    if (placeProg < appearAt) return;
    const x = gx0 + it.c * cell, y = gy0 + it.r * cell, ww = it.w * cell, hh = it.h * cell;
    const on = Math.abs(placeProg - appearAt) < 0.18;
    D.roundRect(ctx, x + 3, y + 3, ww - 6, hh - 6, 8);
    ctx.fillStyle = on ? withAlpha(it.col, 0.35) : withAlpha(it.col, 0.14); ctx.fill();
    ctx.strokeStyle = withAlpha(it.col, on ? 1 : 0.6); ctx.lineWidth = on ? 2 : 1.3; ctx.stroke();
    T(ctx, it.l, x + ww / 2, y + hh / 2 + 1, { size: Math.min(15, hh * 0.34), family: 'mono', weight: 700, color: '#f5f9ff', align: 'center', baseline: 'middle' });
  });
  T(ctx, placeProg < 0.92 ? `yerleştirme… %${Math.round(placeProg * 100)}` : routeProg < 0.98 ? `yönlendirme… %${Math.round(routeProg * 100)}` : '✓ yönlendirme tamam → bit akışı', R.x + R.w - 24, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: placeProg < 0.92 ? C.amber : routeProg < 0.98 ? b : C.mint, align: 'right' });
  T(ctx, 'Yerleştirme gecikmeyi, yönlendirme yoğunluğu belirler; araç kritik yolu kısaltmak için blokları yakınlaştırır.', R.x + 22, R.y + R.h - 14, { size: 10.8, color: C.dim });
  void k1;

  // Alt kartlar
  const cards = [
    ['SENTEZ', 'RTL → LUT/FF/BRAM/DSP', 'Mantığı ilkellere eşler; sabitleri yayar, optimize eder', a, ep(u, 0.04, 0.16)],
    ['YERLEŞTİRME', 'hücre → fiziksel konum', 'Yoğunluk ve zamanlama için bloklar stratejik yerlere konur', b, ep(u, 0.14, 0.3)],
    ['YÖNLENDİRME + BITSTREAM', 'teller → .bit', 'Anahtarlar programlanır; yapılandırma dosyası karta yüklenir', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Statik Zamanlama Analizi (STA)
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Statik Zamanlama Analizi (STA)', 'Bütün yollar taranır; en negatif zaman payı WNS’tir. Negatifse saat hedefi kapanmaz.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  // senaryo: 9 sn sonra düzeltme (pipeline) geldi
  const fixedPhase = mod(clock * 0.16, 1) > 0.52;
  const paths = [
    ['u_core/u_alu/acc_reg[7] → u_core/u_alu/acc_reg[8]', fixedPhase ? 0.188 : -0.312, C.red],
    ['u_core/u_fifo/mem_reg[3] → u_core/u_fifo/rptr_reg[2]', -0.142, C.amber],
    ['u_uart/baud_cnt_reg[5] → u_uart/baud_cnt_reg[6]', -0.061, C.amber],
    ['u_core/u_ctrl/state_reg[1] → u_core/u_ctrl/state_reg[0]', 0.224, C.mint],
    ['u_core/u_rf/regs_reg[12] → u_core/u_alu/op_a_reg[0]', 0.418, C.mint],
    ['u_spi/sr_reg[6] → u_spi/sr_reg[7]', 0.672, C.mint],
    ['u_gpio/out_reg[0] → u_gpio/out_reg[1]', 1.021, C.mint],
  ];
  const wns = Math.min(...paths.map((p) => p[1]));

  // Sol: zamanlama raporu
  const P = { x: 60, y: 200, w: 800, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'ZAMANLAMA RAPORU — İLK 7 YOL (100 MHz, T = 10 ns)', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.05 });
  T(ctx, 'Yol (kaynak → hedef)', P.x + 24, P.y + 58, { size: 10, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'slack (ns)', P.x + P.w - 24, P.y + 58, { size: 10, family: 'mono', weight: 600, color: C.dim, align: 'right' });
  paths.forEach(([p, sl, col], i) => {
    const yy = P.y + 70 + i * 42;
    const on = i === 0;
    D.roundRect(ctx, P.x + 18, yy, P.w - 36, 34, 8);
    ctx.fillStyle = on ? withAlpha(col, 0.15) : i % 2 ? 'rgba(255,255,255,0.02)' : 'transparent'; ctx.fill();
    if (on) { ctx.strokeStyle = withAlpha(col, 0.55); ctx.lineWidth = 1.3; ctx.stroke(); }
    T(ctx, p, P.x + 30, yy + 22, { size: 11.2, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : C.dim });
    T(ctx, `${sl >= 0 ? '+' : '−'}${K.fmt(Math.abs(sl), 3)}`, P.x + P.w - 30, yy + 22, { size: 12.5, family: 'mono', weight: 700, color: col, align: 'right' });
  });
  // özet
  T(ctx, `WNS = ${wns >= 0 ? '+' : '−'}${K.fmt(Math.abs(wns), 3)} ns`, P.x + 24, P.y + 386, { size: 20, family: 'mono', weight: 600, color: wns >= 0 ? C.mint : C.red });
  T(ctx, wns >= 0 ? '✓ kısıt sağlandı' : '✗ kurulum ihlali', P.x + P.w - 24, P.y + 386, { size: 14, family: 'mono', weight: 700, color: wns >= 0 ? C.mint : C.red, align: 'right' });
  T(ctx, `TNS = ${wns >= 0 ? '+0,000' : '−' + K.fmt(0.312 + 0.142 + 0.061, 3)} ns (negatif toplam)`, P.x + 24, P.y + 410, { size: 11.5, family: 'mono', color: C.dim });

  // Sağ: histogram + düzeltme
  const R = { x: 880, y: 200, w: 660, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'SLACK DAĞILIMI — NEGATİF BÖLGE KIRMIZI', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const gx0 = R.x + 70, gx1 = R.x + R.w - 34, gy0 = R.y + 66, gy1 = R.y + 228, gw = gx1 - gx0, gh = gy1 - gy0;
  const sx = (v) => gx0 + ((clamp(v, -0.5, 1.2) + 0.5) / 1.7) * gw;
  // histogram çubukları (sabit dağılım; düzeltme halinde kritik yol yeşile taşınır)
  const buckets = [-0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
  const counts = [1, 1, 2, 3, 6, 12, 18, 22, 26, 24, 20, 15, 10, 6, 3];
  const zeroX = sx(0);
  ctx.save(); ctx.fillStyle = withAlpha(C.red, 0.07); ctx.fillRect(sx(-0.5), gy0, zeroX - sx(-0.5), gh); ctx.restore();
  D.line(ctx, zeroX, gy0 - 6, zeroX, gy1 + 4, { color: '#ffffff', lw: 1.6, dash: [4, 4] });
  T(ctx, 'slack = 0', zeroX + 6, gy0 + 12, { size: 10, family: 'mono', weight: 600, color: '#fff' });
  const maxC = 26;
  buckets.forEach((b, i) => {
    const cnt = counts[i] * (0.35 + 0.65 * k2);
    const bw = gw / buckets.length * 0.68;
    const bx = sx(b) - bw / 2, bh = (cnt / maxC) * gh;
    const isNeg = b < 0;
    const moved = fixedPhase && i === 2;
    D.roundRect(ctx, bx, gy1 - bh, bw, bh, 4);
    ctx.fillStyle = withAlpha(isNeg ? (moved ? C.mint : C.red) : (b < 0.3 ? C.amber : C.mint), 0.6); ctx.fill();
  });
  [-0.5, 0, 0.5, 1.0].forEach((v) => T(ctx, `${v >= 0 ? '+' : '−'}${K.fmt(Math.abs(v), 1)}`, sx(v), gy1 + 20, { size: 10, family: 'mono', color: C.faint, align: 'center' }));
  T(ctx, 'slack (ns) →', gx1, gy1 + 40, { size: 10.5, family: 'mono', color: C.faint, align: 'right' });
  // düzeltme kutusu
  D.roundRect(ctx, R.x + 22, R.y + 276, R.w - 44, 128, 13); ctx.fillStyle = withAlpha(fixedPhase ? C.mint : C.amber, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(fixedPhase ? C.mint : C.amber, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, fixedPhase ? '✓ DÜZELTME: pipeline ile yol ikiye bölündü' : '⚠ KRİTİK YOL: 10,312 ns varış (hedef 10 ns)', R.x + 40, R.y + 304, { size: 11.5, family: 'mono', weight: 700, color: fixedPhase ? C.mint : C.red });
  T(ctx, fixedPhase ? 'varış 9,812 ns → slack +0,188 ns · WNS pozitif' : 'slack = 10 − 10,312 = −0,312 ns · Fmax = 96,98 MHz', R.x + 40, R.y + 330, { size: 13, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, fixedPhase ? 'Kurulum düzeltildi; tutma denetimi ayrıca doğrulanmalı.' : 'Çözüm: mantığı sadeleştir, yolu pipeline ile böl veya yerleştirmeyi sıkılaştır.', R.x + 40, R.y + 356, { size: 11.5, color: C.dim });
  T(ctx, fixedPhase ? 'WNS = +0,188 ns  ·  Fmax ≈ 101,9 MHz' : 'WNS = −0,312 ns  ·  TNS = −0,515 ns', R.x + 40, R.y + 382, { size: 12, family: 'mono', weight: 600, color: fixedPhase ? C.mint : C.red });
  void k1;

  // Alt kartlar
  const cards = [
    ['STA', 'bütün yollar · kısıtsız simülasyon yok', 'Yazmaçtan yazmaca her yol kurulum ve tutma açısından taranır', a, ep(u, 0.04, 0.16)],
    ['KURULUM', 'slack = gerekli − varış', 'Negatif slack ihlaldir; WNS en kötü yolu gösterir', C.red, ep(u, 0.14, 0.3)],
    ['TUTMA', 'aynı kenarda güvenli yakalama', 'Kısa yollarda kontrol edilir; saat periyodundan bağımsızdır', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — ILA: Çipin İçine Osilaskop
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('ILA: Çipin İçine Osilaskop', 'Tümleşik mantık analizörü, seçili iç sinyalleri gerçek saat hızında yakalar ve JTAG’den bilgisayara verir.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  const trigHits = 512;

  // Sol: kumaş + ILA
  const P = { x: 60, y: 200, w: 700, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'FPGA KUMASI + ILA ÇEKİRDEĞİ — PROBLAR VE TETİKLEME', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.05 });
  // çip çerçevesi
  D.roundRect(ctx, P.x + 24, P.y + 50, P.w - 48, 286, 16); ctx.fillStyle = 'rgba(5,10,20,0.55)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  T(ctx, 'FPGA FABRIC', P.x + 42, P.y + 76, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(a, 0.7), ls: 1.3 });
  // tasarım blokları
  const blocks = [
    ['RTL', 'sayac + FSM', P.x + 56, P.y + 104, 150, 86, C.amber],
    ['FIFO', 'veri tamponu', P.x + 250, P.y + 104, 140, 86, b],
    ['UART', 'çevre birimi', P.x + 432, P.y + 104, 140, 86, C.mint],
  ];
  blocks.forEach(([h, s, x, y, w, hh, col], i) => {
    D.roundRect(ctx, x, y, w, hh, 12); ctx.fillStyle = withAlpha(col, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.55); ctx.lineWidth = 1.5; ctx.stroke();
    T(ctx, h, x + w / 2, y + 34, { size: 19, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
    T(ctx, s, x + w / 2, y + 58, { size: 10.5, family: 'mono', weight: 600, color: col, align: 'center' });
  });
  // prob noktaları
  const probes = [[P.x + 160, P.y + 190, 'state[1:0]'], [P.x + 322, P.y + 190, 'valid'], [P.x + 430, P.y + 190, 'ready'], [P.x + 500, P.y + 190, 'count[7:0]']];
  probes.forEach(([px, py, l], i) => {
    const act = 0.5 + 0.5 * Math.sin(clock * 3 + i * 1.3);
    D.glowDot(ctx, px, py, 4.5 + act, C.red, 12, 0.7 + 0.3 * act);
    D.line(ctx, px, py, px, P.y + 226, { color: withAlpha(C.red, 0.55), lw: 1.8 });
    T(ctx, l, px, py + 17, { size: 9.5, family: 'mono', weight: 600, color: C.red, align: 'center' });
  });
  // ILA çekirdeği
  D.roundRect(ctx, P.x + 58, P.y + 226, 420, 92, 13); ctx.fillStyle = D.mix('#0b1222', C.red, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(C.red, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'ILA ÇEKİRDEĞİ', P.x + 76, P.y + 252, { size: 13, family: 'mono', weight: 700, color: C.red, ls: 1.1 });
  T(ctx, 'tetik: state==3 && valid && ready', P.x + 76, P.y + 278, { size: 11.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, 'tampon: 1024 örnek × 16 bit ≈ 16 Kb (BRAM)', P.x + 76, P.y + 300, { size: 10.5, family: 'mono', color: C.dim });
  // örnekleme göstergesi
  const fill = 0.35 + 0.45 * Math.sin(clock * 2.2) ** 2;
  meter(ctx, P.x + 58, P.y + 330, 420, 9, fill, { color: C.red });
  // JTAG kablosu + PC
  D.line(ctx, P.x + 478, P.y + 272, P.x + 540, P.y + 272, { color: C.amber, lw: 3 });
  T(ctx, 'JTAG', P.x + 508, P.y + 260, { size: 10.5, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  D.roundRect(ctx, P.x + 544, P.y + 244, 124, 60, 10); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'PC', P.x + 606, P.y + 270, { size: 17, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'Vivado / lab', P.x + 606, P.y + 290, { size: 9.5, family: 'mono', color: C.dim, align: 'center' });
  pulsesAlong(ctx, [[P.x + 478, P.y + 272], [P.x + 540, P.y + 272]], clock, { count: 2, speed: 0.8, size: 3.6, color: C.amber, tail: 0.02 });
  // alt bilgi
  T(ctx, 'ILA, gerçek saat hızında örnekler: simülasyonda görünmeyen kart hatalarını yakalar.', P.x + 24, P.y + 368, { size: 12, color: C.dim });
  T(ctx, 'Maliyet: 1 BRAM + karşılaştırıcı mantık; probları seçerek kullanın.', P.x + 24, P.y + 392, { size: 11.5, color: C.faint });
  // çerçeve dışı çizgi yok; alt uyarı
  T(ctx, '⚠ üretimde ILA çekirdeği çıkarılır veya küçültülür', P.x + P.w - 24, P.y + P.h - 14, { size: 10.5, family: 'mono', weight: 600, color: C.amber, align: 'right' });

  // Sağ: yakalanan dalga formu
  const R = { x: 780, y: 200, w: 760, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'YAKALANAN DALGA — TETİKLEYİCİ ÖNCESİ/SONRASI 1024 ÖRNEK', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.02 });
  const x0 = R.x + 128, x1 = R.x + R.w - 26, w = x1 - x0, NC = 16;
  const ux = (c) => x0 + (c / NC) * w;
  const rows = { clk: R.y + 76, state: R.y + 122, valid: R.y + 166, ready: R.y + 200, cnt: R.y + 250 };
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 0; i <= NC; i++) { ctx.beginPath(); ctx.moveTo(ux(i), R.y + 52); ctx.lineTo(ux(i), R.y + 268); ctx.stroke(); }
  ctx.restore();
  rowLabel(ctx, 'clk', x0 - 14, rows.clk, { color: b, size: 11.5 });
  clockWave(ctx, x0, rows.clk, w, 16, NC, { phase: 0.2, color: b, lw: 2.2, glow: 5 });
  // state: 0,1,2,3... state 3 around cycles 4-5 and 12-13; valid high 4..6, 12..14; ready high 3.5..5.5
  rowLabel(ctx, 'state[1:0]', x0 - 14, rows.state, { color: C.amber, size: 11.5 });
  busWave(ctx, x0, rows.state, w, 24, [
    { from: 0, to: 2, label: '0', color: C.dim }, { from: 2, to: 4, label: '1', color: C.amber }, { from: 4, to: 6, label: '2', color: C.amber },
    { from: 6, to: 8, label: '3 · TETİK', color: C.red }, { from: 8, to: 10, label: '0', color: C.dim }, { from: 10, to: 12, label: '1', color: C.amber },
    { from: 12, to: 14, label: '2', color: C.amber }, { from: 14, to: 16, label: '3', color: C.amber },
  ], NC, { color: C.amber, size: 10 });
  rowLabel(ctx, 'valid', x0 - 14, rows.valid, { color: a, size: 11.5 });
  bitWave(ctx, x0, rows.valid, w, 16, [{ from: 0, to: 5, v: 0 }, { from: 5, to: 8, v: 1 }, { from: 8, to: 12, v: 0 }, { from: 12, to: 15, v: 1 }], NC, { color: a, lw: 2.3, glow: 6 });
  rowLabel(ctx, 'ready', x0 - 14, rows.ready, { color: C.mint, size: 11.5 });
  bitWave(ctx, x0, rows.ready, w, 14, [{ from: 0, to: 3, v: 0 }, { from: 3, to: 7, v: 1 }, { from: 7, to: 11, v: 0 }, { from: 11, to: 14, v: 1 }, { from: 14, to: 16, v: 0 }], NC, { color: C.mint, lw: 2.3, glow: 6 });
  rowLabel(ctx, 'count[7:0]', x0 - 14, rows.cnt, { color: C.violet, size: 11.5 });
  busWave(ctx, x0, rows.cnt, w, 24, Array.from({ length: 16 }, (_, i) => ({ from: i, to: i + 1, label: `0x${(0x10 + i).toString(16).toUpperCase()}`, color: C.violet })), NC, { color: C.violet, size: 9.5, fillAlpha: 0.08 });
  // tetikleyici çizgisi: valid & ready & state==3 → cycle 6..? state 3 at 6..8, valid 5..8, ready 3..7 → transfer 6..7 → trigger at ~6.5
  const trigC = 6.4;
  vLine(ctx, ux(trigC), R.y + 48, R.y + 274, { color: C.red, lw: 2.2, dash: [5, 4] });
  T(ctx, '◀ TETİK: state==3 ∧ valid ∧ ready', ux(trigC) + 8, R.y + 54, { size: 11, family: 'mono', weight: 700, color: C.red });
  D.glowDot(ctx, ux(trigC), rows.state, 5, C.red, 14, 1);
  cursorLine(ctx, ux(mod(clock * 0.5, 1) * NC), R.y + 44, R.y + 276, { color: '#fff', alpha: 0.5 });
  // alt: ILA durum kutuları
  [['ÖRNEKLEME', '1024 × 16 bit'], ['TETİK', 'state==3 && valid && ready'], ['PENCERE', 'öncesi %50 / sonrası %50']].forEach(([l, v], i) => {
    const bx = R.x + 22 + i * 240, by = R.y + 298;
    D.roundRect(ctx, bx, by, 226, 54, 10); ctx.fillStyle = withAlpha(i === 1 ? C.red : a, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(i === 1 ? C.red : a, 0.32); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, l, bx + 14, by + 20, { size: 9.8, family: 'mono', weight: 600, color: i === 1 ? C.red : C.dim });
    T(ctx, v, bx + 14, by + 42, { size: 11.2, family: 'mono', weight: 600, color: '#f5f9fe' });
  });
  T(ctx, 'Kartta tekrar üretilemeyen hata: ILA ile gerçek donanımın dalgasını yakalayın.', R.x + 22, R.y + 380, { size: 11.5, color: C.dim });
  T(ctx, 'Simülasyon ↔ gerçek donanım farkını gösteren en güçlü araçtır.', R.x + 22, R.y + 402, { size: 11, color: C.faint });
  void k1; void k2; void trigHits;

  // Alt kartlar
  const cards = [
    ['ILA', 'tümleşik mantık analizörü', 'Seçili iç sinyalleri gerçek saat hızında BRAM’e örnekler', C.red, ep(u, 0.04, 0.16)],
    ['TETİKLEME', 'koşul sağlanınca yakala', 'Öncesi/sonrası penceresiyle dalga formu JTAG’e aktarılır', C.amber, ep(u, 0.14, 0.3)],
    ['MALİYET', '1 BRAM + mantık', 'Yalnızca şüpheli sinyalleri probe edin; üretimde çıkarın', a, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — Basys3’te İlk Işık: Blink ve LED Yolu
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Basys3’te İlk Işık: Blink ve LED Yolu', '100 MHz osilatörden 26 bitlik sayaçla 1,49 Hz LED kalp atışı: ilk donanım merhabası.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);

  // Sol: geliştirme kartı
  const P = { x: 60, y: 200, w: 960, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'BASYS 3 — XC7A35T-1CPG236C · 100 MHz · 16 ANAHTAR · 16 LED · 4 HANE 7-SEG', P.x + 22, P.y + 28, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.98 });
  fpgaBoard(ctx, P.x + 36, P.y + 48, P.w - 72, 336, { t: clock, color: a, accent2: b, ledValue: 0x37, blink: true, label: true });
  T(ctx, 'LD0 (q[25]) 1,49 Hz’de yanıp söner; 7-seg canlı sayacı gösterir; LD1–LD5 0x37 deseniyle sabit yanar.', P.x + 22, P.y + P.h - 16, { size: 11, family: 'mono', color: C.dim });

  // Sağ: sayaç ve foto
  const R = { x: 1044, y: 200, w: 496, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'KALP ATIŞI SAYACI — 2²⁵ ÇEVRİM', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  stagePhoto(E, 'img/history/tangnano.webp', R.x + 22, R.y + 46, R.w - 44, 128, { badge: 'UCUZ FPGA · GOWIN GW1NR-9', caption: 'Sipeed Tang Nano 9K · Popolon · CC0', alpha: k2, alignY: 0.5 });
  // formül ve canlı
  const half = 33554432; // 2^25
  const Tper = 0.67108864;
  T(ctx, '100 MHz ÷ 2²⁶ = 1,4901 Hz', R.x + 22, R.y + 204, { size: 18, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, 'q[25] her 2²⁵ = 33.554.432 çevrimde çevrilir', R.x + 22, R.y + 230, { size: 11.2, family: 'mono', color: C.dim });
  T(ctx, '= 0,3355 s (yarım periyot) · tam periyot 0,6711 s', R.x + 22, R.y + 252, { size: 11.2, family: 'mono', weight: 600, color: C.amber });
  // canlı sayaç çubukları
  const prog = mod(clock * 1.4901 / 2, 1);
  const bY = R.y + 270;
  for (let i = 0; i < 26; i++) {
    const on = i < Math.floor(prog * 26);
    const x = R.x + 22 + i * ((R.w - 44) / 26), cw = (R.w - 44) / 26 - 3;
    D.roundRect(ctx, x, bY, cw, 24, 3); ctx.fillStyle = on ? withAlpha(i === 25 ? C.amber : a, 0.8) : 'rgba(255,255,255,0.055)'; ctx.fill();
    if (i === 25) { ctx.strokeStyle = withAlpha(C.amber, 0.8); ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  T(ctx, 'q[25]', R.x + R.w - 24, bY - 6, { size: 9.8, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  // LED durumu
  const onLed = Math.floor(clock * 1.4901 * 2) % 2 === 0;
  led(ctx, R.x + 48, R.y + 330, 16, onLed, C.amber, 1);
  T(ctx, onLed ? 'LED = 1' : 'LED = 0', R.x + 78, R.y + 336, { size: 18, family: 'mono', weight: 700, color: onLed ? C.amber : C.dim });
  // küçük dalga
  clockWave(ctx, R.x + 196, R.y + 330, 260, 22, 6, { phase: 0.15, color: b, lw: 2, glow: 4 });
  T(ctx, 'hızlı saat 100 MHz; LED insan gözüne yavaş gelir', R.x + 22, R.y + 372, { size: 11, color: C.dim });
  T(ctx, 'Kısıt: create_clock -period 10 [get_ports clk] + pin atamaları', R.x + 22, R.y + 396, { size: 11, family: 'mono', weight: 600, color: C.mint });
  void k1; void half; void Tper;

  // Alt kartlar
  const cards = [
    ['BASYS 3', '33.280 mantık hücresi', '20.800 LUT6 · 41.600 FF · 90 DSP · 50×36 Kb BRAM · 100 MHz', a, ep(u, 0.04, 0.16)],
    ['BÖLÜCÜ', '2²⁶ = 67.108.864', '26 bitlik sayaç; q[25] yarım periyotta çevrilir', b, ep(u, 0.14, 0.3)],
    ['İLK IŞIK', '1,4901 Hz LED', 'Kısıt + sentez + bit akışı: artık FPGA tasarımcısısınız', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh12(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else scene4(E);
}
