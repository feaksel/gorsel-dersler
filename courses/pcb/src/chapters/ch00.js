// Bölüm 00 — Kartın Anatomisi (3 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Katmanlı Bir Şehir Planı
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Katmanlı Bir Şehir Planı', 'Çıplak bir kart; substrat, bakır, lehim maskesi ve ipek baskıdan oluşan katmanlı bir şehir planıdır.');
  const c = clock;

  // --- Sol: izometrik ayrıştırılmış kesit (alttan üste) ---
  const bx = 150, bw = 610, bd = 250;
  const layers = [
    { key: 'sub', y: 600, label: 'SUBSTRAT', sub: 'FR-4 · cam elyafı + epoksi · 1,6 mm', col: '#c9a66b', face: '#3a2c18', edge: '#241a0d', th: 26 },
    { key: 'cu', y: 500, label: 'BAKIR', sub: '35 µm (1 oz) folyo · izler, pedler, düzlemler', col: '#f6b64e', face: '#8a5417', edge: '#4a2c0a', th: 9 },
    { key: 'mask', y: 410, label: 'LEHİM MASKESİ', sub: 'izleri korur; yalnızca pedler açıkta kalır', col: a, face: '#1f5a33', edge: '#0d2a17', th: 8 },
    { key: 'silk', y: 322, label: 'SILKSCREEN', sub: 'bileşen yerleri, polarite, referans kodları', col: '#f2f6fc', face: '#16202c', edge: '#0b1016', th: 5 },
  ];

  // Çizim sırası: alttan üste; her katman biraz yukarı kalkık
  const maps = {};
  layers.forEach((L, i) => {
    const off = Math.sin(c * 0.9 + i * 1.1) * 3;
    const y = L.y - ep(u, 0.02 + i * 0.09, 0.2 + i * 0.09) * 14 + off;
    const map = P.isoSlab(ctx, bx, y, bw, bd, L.th, {
      face: L.face, edge: L.edge, stroke: withAlpha(L.col, 0.75), lw: 1.6, alpha: 0.35 + 0.65 * ep(u, 0.02 + i * 0.08, 0.22 + i * 0.08),
    });
    maps[L.key] = map;
    // ışıma gölgesi (yalnızca dekoratif zemin)
    ctx.save();
    ctx.strokeStyle = withAlpha(L.col, 0.16);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 6]);
    const p0 = map(1.0, 0.0), p1 = map(1.0, 1.0);
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1] + L.th + 8); ctx.stroke();
    ctx.restore();
  });

  // Substrat dokusu: çapraz cam elyafı
  {
    const map = maps.sub;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,235,190,0.16)';
    ctx.lineWidth = 1;
    for (let k = 0.06; k < 1; k += 0.085) {
      let p0 = map(k, 0.04), p1 = map(k, 0.96);
      ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
      p0 = map(0.04, k); p1 = map(0.96, k);
      ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
    }
    ctx.restore();
  }

  // Bakır katmanı: izler, pedler, vias
  const traceUV = [
    [[0.06, 0.25], [0.24, 0.25], [0.31, 0.38], [0.54, 0.38], [0.61, 0.5], [0.86, 0.5]],
    [[0.08, 0.78], [0.28, 0.78], [0.35, 0.65], [0.62, 0.65], [0.69, 0.78], [0.9, 0.78]],
    [[0.5, 0.1], [0.5, 0.27], [0.57, 0.34], [0.57, 0.56]],
    [[0.16, 0.52], [0.3, 0.52], [0.36, 0.44]],
    [[0.76, 0.2], [0.88, 0.2], [0.93, 0.3]],
  ];
  {
    const map = maps.cu;
    const alpha = ep(u, 0.28, 0.48);
    traceUV.forEach((pts, ti) => {
      const pix = pts.map(([x, y]) => map(x, y));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      P.strokePolyline(ctx, pix, { color: withAlpha('#f6c45e', 0.9), lw: 5 + (ti === 0 ? 2 : 0), glow: ti === 0 ? 10 : 0 });
      P.strokePolyline(ctx, pix, { color: '#ffe2a1', lw: 1.6 });
      P.flowAlong(ctx, pix, c, { count: 3, speed: 0.14 + ti * 0.01, color: '#fff3c8', size: 3.2, offset: ti * 0.21, tail: 2 });
      ctx.restore();
    });
    // pedler
    [[0.06, 0.25], [0.86, 0.5], [0.08, 0.78], [0.9, 0.78], [0.16, 0.52], [0.76, 0.2], [0.93, 0.3]].forEach(([x, y], i) => {
      const [px, py] = map(x, y);
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(px, py); ctx.rotate(-0.26);
      D.roundRect(ctx, -8, -5, 16, 10, 2.5); ctx.fillStyle = '#f6c45e'; ctx.fill();
      D.circle(ctx, -3.5, 0, 1.6, { fill: '#5a340a' });
      ctx.restore();
    });
    // vias
    [[0.31, 0.38], [0.54, 0.38], [0.57, 0.34], [0.35, 0.65], [0.62, 0.65]].forEach(([x, y], i) => {
      const [px, py] = map(x, y);
      ctx.save(); ctx.globalAlpha = alpha;
      P.via(ctx, px, py, { r: 6.5, t: c + i, color: '#f6d36b', cross: 0 });
      ctx.restore();
    });
  }

  // Lehim maskesi: yarı saydam yeşil örtü + ped açıklıkları
  {
    const map = maps.mask;
    const alpha = ep(u, 0.42, 0.6);
    ctx.save();
    ctx.globalAlpha = alpha * 0.92;
    // ped açıklıklarını maskeden kesmek için even-odd: önce katmanı çiz, üzerine ped noktalarını koy
    const corners = [map(0, 0), map(1, 0), map(1, 1), map(0, 1)];
    ctx.beginPath(); corners.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
    ctx.fillStyle = withAlpha('#2f8f4e', 0.22); ctx.fill();
    // izlerin maskenin altından hafif görünümü
    traceUV.forEach((pts) => {
      P.strokePolyline(ctx, pts.map(([x, y]) => map(x, y)), { color: withAlpha('#8ddb2e', 0.35), lw: 4.5 });
    });
    // ped açıklıkları (altın)
    [[0.06, 0.25], [0.86, 0.5], [0.08, 0.78], [0.9, 0.78], [0.16, 0.52], [0.76, 0.2], [0.93, 0.3]].forEach(([x, y]) => {
      const [px, py] = map(x, y);
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.26);
      D.roundRect(ctx, -6.5, -4, 13, 8, 2); ctx.fillStyle = withAlpha('#ffe2a1', 0.95); ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  // Silkscreen: beyaz bileşen çerçeveleri ve yazılar
  {
    const map = maps.silk;
    const alpha = ep(u, 0.56, 0.72);
    ctx.save();
    ctx.globalAlpha = alpha;
    const box = (u0, v0, u1, v1) => {
      const pts = [map(u0, v0), map(u1, v0), map(u1, v1), map(u0, v1)];
      ctx.strokeStyle = 'rgba(245,249,255,0.88)'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round';
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
    };
    box(0.42, 0.24, 0.62, 0.48);
    box(0.18, 0.36, 0.28, 0.44);
    box(0.72, 0.66, 0.84, 0.74);
    const lbl = (txt, uu, vv, size = 12) => {
      const [x, y] = map(uu, vv);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-0.2);
      D.text(ctx, txt, 0, 0, { size, family: 'mono', weight: 700, color: 'rgba(245,249,255,0.9)', align: 'center' });
      ctx.restore();
    };
    lbl('U1', 0.52, 0.37, 15);
    lbl('R1', 0.23, 0.34, 10.5);
    lbl('C7', 0.78, 0.64, 10.5);
    // tarama ışığı
    const sweep = mod(c * 0.18, 1);
    const p0 = map(sweep, 0), p1 = map(sweep, 1);
    const grad = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
    grad.addColorStop(0, 'rgba(163,230,53,0)'); grad.addColorStop(0.5, 'rgba(163,230,53,0.24)'); grad.addColorStop(1, 'rgba(163,230,53,0)');
    ctx.strokeStyle = grad; ctx.lineWidth = 36;
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
    ctx.restore();
  }

  // --- Orta: katman etiketleri ---
  layers.forEach((L, i) => {
    const row = ep(u, 0.1 + i * 0.08, 0.28 + i * 0.08);
    const y = 590 - i * 84;
    ctx.save();
    ctx.globalAlpha = row;
    const map = maps[L.key];
    const pEdge = map(1, 0.72);
    const lx = 866, ly = 236 + (3 - i) * 96;
    ctx.strokeStyle = withAlpha(L.col, 0.55); ctx.lineWidth = 1.4;
    D.circle(ctx, lx - 16, ly, 5, { fill: L.col });
    ctx.beginPath();
    ctx.moveTo(lx - 10, ly);
    ctx.lineTo(lx + 10, ly);
    ctx.setLineDash([]);
    ctx.stroke();
    D.text(ctx, L.label, lx + 22, ly + 5, { size: 15, family: 'mono', weight: 700, color: L.col, ls: 1.4 });
    D.text(ctx, L.sub, lx + 22, ly + 28, { size: 12.5, family: 'body', weight: 500, color: 'rgba(220,232,247,0.72)', maxWidth: 320 });
    ctx.restore();
  });

  // --- Sağ: gerçek kart fotoğrafı + kesit özeti ---
  D.photoCard(ctx, 'img/history/multilayer-8l.webp', 1214, 205, 326, 196, {
    t: c, accent: a, badge: 'GERÇEK KART', caption: '8 katmanlı ENIG kart · Amirecoy, CC BY-SA 4.0', alignY: 0.45, r: 16,
  });
  D.panel(ctx, 1214, 424, 326, 186, { fill: 'rgba(8,14,25,0.8)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'KESİT ÖZETİ', 1234, 452, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const rows = [['Toplam kalınlık', '1,6 mm'], ['Bakır (1 oz)', '35 µm'], ['İz genişliği', '0,20 mm'], ['Yalıtkan', 'FR-4 · Dk 4,3']];
  rows.forEach(([k, v], i) => {
    D.text(ctx, k, 1234, 484 + i * 30, { size: 12.5, body: 500, family: 'body', color: 'rgba(214,228,246,0.62)' });
    D.text(ctx, v, 1520, 484 + i * 30, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  });

  // Alt katman sırası şeridi
  const chips = ['SILKSCREEN', 'LEHİM MASKESİ', 'BAKIR', 'SUBSTRAT'];
  let cx = 80;
  chips.forEach((s, i) => {
    const w = D.measureTag(ctx, s, { size: 11.5, padX: 11, padY: 5.5, ls: 0.8 });
    D.tag(ctx, cx, 704, s, { color: '#06100a', bg: i === 3 ? '#c9a66b' : i === 2 ? '#f6b64e' : i === 1 ? a : '#e9f0fa', size: 11.5, padX: 11, padY: 5.5, upper: true, ls: 0.8, alpha: 0.92 });
    cx += w + 8;
  });
}

// ===========================================================================
// SAHNE 2 — İz, Via ve Pad: Elektronun Yolu
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('İz, Via ve Pad: Elektronun Yolu', 'Sinyal izden akar, via ile katman değiştirir, pad üzerinde bileşene bağlanır.');
  const c = clock;

  // --- Sol: üstten kart ---
  P.board(ctx, 70, 220, 800, 410, { color: a, fill: '#0a1e15', r: 18, holes: true });
  P.miniGrid(ctx, 110, 250, 720, 340, { step: 26, color: 'rgba(163,230,53,0.08)' });

  // iz yolu: pad A → iz → via → (alt katman) → pad B
  const trTop = [[130, 520], [270, 520], [330, 460], [470, 460], [530, 400], [640, 400]];
  const trBot = [[640, 400], [700, 400], [740, 360], [740, 300], [640, 300]];
  // alt katman izi (kesikli, hafif)
  P.strokePolyline(ctx, trBot, { color: withAlpha(b, 0.45), lw: 10, dash: [10, 8] });
  P.strokePolyline(ctx, trBot, { color: withAlpha(b, 0.9), lw: 3, dash: [12, 8] });
  // üst iz
  P.strokePolyline(ctx, trTop, { color: withAlpha(a, 0.22), lw: 16 });
  P.strokePolyline(ctx, trTop, { color: a, lw: 5, glow: 10 });
  P.flowAlong(ctx, trTop, c, { count: 5, speed: 0.22, color: '#f7ffe0', size: 4.4, tail: 3 });

  // pad'ler
  const drawPad = (x, y, label, col = '#f6d36b', w = 34, h = 22) => {
    ctx.save(); ctx.translate(x, y);
    D.roundRect(ctx, -w / 2, -h / 2, w, h, 5);
    ctx.fillStyle = withAlpha(col, 0.95); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
    if (label) D.text(ctx, label, x, y + h / 2 + 20, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(col, 0.9), align: 'center' });
  };
  drawPad(130, 520, 'PAD A · SMD');
  drawPad(640, 300, 'PAD B · SMD');
  // IC pedleri
  P.chip(ctx, 280, 300, 92, 62, { color: b, label: 'U1', pins: 5, pinSide: 'lr', font: 13, sub: null, glow: 10 });
  [[246, 286], [246, 300], [246, 314], [314, 286], [314, 300], [314, 314]].forEach(([x, y], i) => {
    ctx.save(); ctx.translate(x, y); D.roundRect(ctx, -5, -9, 10, 18, 2.5); ctx.fillStyle = '#f6d36b'; ctx.fill(); ctx.restore();
  });
  D.text(ctx, 'U1', 280, 248, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'center' });

  // via: animasyonlu halka
  const viaX = 640, viaY = 400;
  P.via(ctx, viaX, viaY, { r: 15, t: c * 2, color: '#f6d36b', cross: 1 });
  D.text(ctx, 'VIA', viaX + 34, viaY - 12, { size: 13, family: 'mono', weight: 700, color: '#f6d36b', ls: 1 });
  D.text(ctx, 'üst → alt katman', viaX + 34, viaY + 8, { size: 11.5, family: 'body', color: 'rgba(220,232,247,0.7)' });
  D.text(ctx, 'İZ (TRACE)', 360, 430, { size: 13, family: 'mono', weight: 700, color: a, ls: 1 });
  D.text(ctx, 'bakır şerit · sinyal yolu', 360, 448, { size: 11.5, family: 'body', color: 'rgba(220,232,247,0.7)' });
  // yön okları
  P.flowArrow(ctx, 160, 555, 300, 555, c, { color: a, alpha: 0.55, lw: 2, count: 2, dash: [5, 8] });

  // --- Sağ: via kesiti ---
  const px = 930, py = 205, pw = 600, ph = 440;
  E.card(px, py, pw, ph, { fill: 'rgba(8,14,25,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'VIA KESİTİ — MATKAP, CİDAR, YÜZÜK', px + 24, py + 34, { size: 12, family: 'mono', weight: 600, color: b, ls: 1.3 });
  // katmanlar
  const sx = px + 130, sw = 330;
  const layers = [
    { y: 290, h: 22, col: '#f6b64e', label: 'Üst bakır' },
    { y: 312, h: 150, col: '#3a2c18', label: 'FR-4 substrat' },
    { y: 462, h: 22, col: '#f6b64e', label: 'Alt bakır' },
  ];
  layers.forEach((L) => {
    ctx.save();
    D.roundRect(ctx, sx, L.y, sw, L.h, 4); ctx.fillStyle = L.col; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
    if (L.label === 'FR-4 substrat') {
      ctx.strokeStyle = 'rgba(255,235,190,0.14)';
      for (let yy = L.y + 14; yy < L.y + L.h; yy += 16) { ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx + sw, yy); ctx.stroke(); }
    }
    ctx.restore();
    D.text(ctx, L.label, sx + sw + 16, L.y + L.h / 2 + 4, { size: 11.5, family: 'mono', color: 'rgba(220,232,247,0.72)' });
  });
  // delik + bakır cidar
  const hx = sx + sw / 2 - 56, hw = 112;
  ctx.save();
  // pad halkaları (üst ve alt)
  D.roundRect(ctx, hx - 46, 278, hw + 92, 16, 5); ctx.fillStyle = '#f6d36b'; ctx.fill();
  D.roundRect(ctx, hx - 46, 470, hw + 92, 16, 5); ctx.fillStyle = '#f6d36b'; ctx.fill();
  // matkap boşluğu
  D.roundRect(ctx, hx, 282, hw, 200, 4); ctx.fillStyle = '#050b11'; ctx.fill();
  // bakır cidar
  ctx.strokeStyle = '#f6b64e'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(hx, 282); ctx.lineTo(hx, 482); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx + hw, 282); ctx.lineTo(hx + hw, 482); ctx.stroke();
  ctx.restore();
  // akan elektronlar cidardan
  for (let k = 0; k < 5; k++) {
    const s = mod(c * 0.45 + k / 5, 1);
    const yy = 286 + s * 192;
    D.glowDot(ctx, hx, yy, 3.2, '#fff1c2', 12, 0.9);
    D.glowDot(ctx, hx + hw, 482 - s * 192, 3.2, '#fff1c2', 12, 0.9);
  }
  // ölçü çizgileri
  const dimY = 520;
  P.dimBar(ctx, hx, hx + hw, dimY, 'matkap çapı 0,30 mm', { color: b, size: 11 });
  P.dimBar(ctx, hx - 46, hx, 548, 'yüzük 0,15 mm', { color: a, size: 10.5 });
  P.dimBar(ctx, hx + hw, hx + hw + 46, 548, 'yüzük 0,15 mm', { color: a, size: 10.5 });
  D.text(ctx, 'pad çapı 0,60 mm → yüzük = (0,60 − 0,30) / 2 = 0,15 mm', px + 24, 606, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fd' });

  // --- Alt bilgi kartları ---
  const cards = [
    ['İZ · TRACE', 'Sinyali taşır', 'genişlik → akım + Z₀', a, ep(u, 0.05, 0.22)],
    ['PAD · LAND', 'Lehim adası', 'SMD: düz · THT: halka', '#f6d36b', ep(u, 0.22, 0.4)],
    ['VIA · GEÇİŞ', 'Katman tüneli', 'cidar bakırı iletir', b, ep(u, 0.4, 0.58)],
  ];
  cards.forEach(([k, v, s, col, al], i) => {
    const x = 70 + i * 276;
    D.panel(ctx, x, 646, 258, 74, { fill: D.mix('#08101c', col, 0.07), stroke: withAlpha(col, 0.4), r: 14, alpha: 0.4 + 0.6 * al });
    D.text(ctx, k, x + 16, 672, { size: 11, family: 'mono', weight: 700, color: col, ls: 1 });
    D.text(ctx, v, x + 16, 694, { size: 14.5, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, s, x + 16, 712, { size: 10.8, family: 'mono', color: 'rgba(210,226,246,0.6)' });
  });
}

// ===========================================================================
// SAHNE 3 — Milimetre, Mikron ve Mil
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Milimetre, Mikron ve Mil', 'Kart 1,6 mm, bakır 35 µm, iz 200 µm, mil ise 25,4 µm: ölçekler tasarımın dilidir.');
  const c = clock;

  // --- Sol: merdiven ölçek (logaritmik) ---
  const lx = 80, ly = 300, lw = 900;
  const items = [
    { name: 'Kart kalınlığı', val: 1600, unit: '1,60 mm', col: '#e9f0fa' },
    { name: 'İz genişliği', val: 200, unit: '200 µm = 0,20 mm', col: a },
    { name: 'Saç teli (ref.)', val: 70, unit: '≈ 70 µm', col: '#94a3b8' },
    { name: '2 oz bakır', val: 70, unit: '70 µm', col: '#fb923c' },
    { name: '1 oz bakır', val: 35, unit: '35 µm', col: '#f6b64e' },
    { name: '1 mil', val: 25.4, unit: '25,4 µm', col: b },
  ];
  const lo = Math.log10(10), hi = Math.log10(2500);
  const mapX = (v) => lx + ((Math.log10(v) - lo) / (hi - lo)) * lw;

  // eksen
  D.line(ctx, lx, 560, lx + lw, 560, { color: 'rgba(255,255,255,0.25)', lw: 1.5 });
  [10, 25.4, 35, 70, 200, 1600].forEach((v) => {
    const x = mapX(v);
    D.line(ctx, x, 552, x, 568, { color: 'rgba(255,255,255,0.35)', lw: 1.3 });
    D.text(ctx, v >= 1000 ? `${v / 1000} mm` : v === 25.4 ? '25,4' : `${v}`, x, 588, { size: 10.5, family: 'mono', color: 'rgba(206,224,244,0.55)', align: 'center' });
  });
  D.text(ctx, 'µm (log ölçek)', lx + lw, 612, { size: 11, family: 'mono', color: 'rgba(206,224,244,0.5)', align: 'right' });

  // kıyaslama çubukları (yatay)
  items.forEach((it, i) => {
    const ap = ep(u, 0.04 + i * 0.06, 0.2 + i * 0.06);
    const y = 238 + i * 46;
    const x1 = mapX(10), x2 = mapX(it.val);
    const xx = lerp(x1, x2, ap);
    D.text(ctx, it.name, lx, y - 3, { size: 11.5, family: 'body', weight: 600, color: 'rgba(214,228,246,0.72)' });
    D.roundRect(ctx, x1, y + 4, lw, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill();
    ctx.save();
    ctx.shadowColor = it.col; ctx.shadowBlur = 10;
    D.roundRect(ctx, x1, y + 4, Math.max(5, xx - x1), 8, 4); ctx.fillStyle = withAlpha(it.col, 0.9); ctx.fill();
    ctx.restore();
    D.text(ctx, it.unit, Math.min(xx + 10, lx + lw), y + 12, { size: 10.6, family: 'mono', weight: 600, color: it.col, align: xx > lx + lw - 150 ? 'right' : 'left' });
  });
  // akan ölçüm işaretçisi
  const mx = lerp(mapX(15), mapX(2200), mod(c * 0.09, 1));
  D.line(ctx, mx, 222, mx, 566, { color: withAlpha(a, 0.35), lw: 1.2, dash: [3, 5] });
  D.glowDot(ctx, mx, 560, 4, a, 12, 0.9);

  // --- Sağ: dönüşüm kartları ---
  const facts = [
    { big: '1 oz', eq: '≈ 35 µm', note: '1 ft² alana yayılan bakır · 34,8 µm', col: '#f6b64e' },
    { big: '1 mil', eq: '25,4 µm', note: 'inçin binde biri · 0,0254 mm', col: b },
    { big: '1,6 mm', eq: '≈ 63 mil', note: 'standart kart kalınlığı', col: a },
    { big: '200 µm', eq: '0,20 mm', note: 'tipik sinyal izi · saç telinin ~3 katı', col: '#e9f0fa' },
  ];
  facts.forEach((f, i) => {
    const ap = ep(u, 0.1 + i * 0.08, 0.26 + i * 0.08);
    const y = 212 + i * 108;
    D.panel(ctx, 1040, y, 490, 92, { fill: 'rgba(8,14,25,0.8)', stroke: withAlpha(f.col, 0.3), r: 16, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, f.big, 1064, y + 44, { size: 29, family: 'display', weight: 600, color: f.col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, '=', 1064 + D.measureText(ctx, f.big, { size: 29, family: 'display', weight: 600 }) + 12, y + 42, { size: 22, family: 'mono', color: 'rgba(214,228,246,0.55)', alpha: ap });
    D.text(ctx, f.eq, 1064 + D.measureText(ctx, f.big, { size: 29, family: 'display', weight: 600 }) + 40, y + 43, { size: 20, family: 'mono', weight: 600, color: '#f5f9fe', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, f.note, 1064, y + 72, { size: 11.6, family: 'body', color: 'rgba(210,226,246,0.64)', alpha: 0.35 + 0.65 * ap });
    // ilerleme çubuğu
    const barW = 120 * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(c * 1.4 + i)));
    D.roundRect(ctx, 1412, y + 36, 100, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, 1412, y + 36, Math.max(6, barW * 0.8), 5, 2.5); ctx.fillStyle = withAlpha(f.col, 0.8); ctx.fill();
  });

  // Alt şerit: hesaplama örneği
  D.panel(ctx, 80, 642, 1450, 68, { fill: 'rgba(8,14,25,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 14 });
  D.tag(ctx, 100, 676, 'ÖRNEK', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.7 });
  D.text(ctx, '2 oz bakır kalınlığı = 2 × 34,8 ≈ 70 µm   ·   0,20 mm iz = 200 µm = 7,9 mil   ·   1,6 mm = 1600 µm', 186, 682, { size: 14.5, family: 'mono', weight: 500, color: 'rgba(236,244,254,0.86)' });
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else scene3(E);
}
