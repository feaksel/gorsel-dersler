// ---------------------------------------------------------------------------
// cover.js — Kapak: katmanlı perspektif PCB yığını, akan izler ve sinyal nehri
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

const BOARD = { w: 600, h: 360 };
// Katmanlar (üstten alta): sinyal, toprak, güç, sinyal
const LAYERS = [
  { name: 'L1', role: 'SİNYAL', color: '#a3e635', kind: 'signal', note: '50 Ω · 0,33 mm' },
  { name: 'L2', role: 'TOPRAK', color: '#5ad7e8', kind: 'gnd', note: 'kesintisiz dönüş' },
  { name: 'L3', role: 'GÜÇ', color: '#fbbf24', kind: 'pwr', note: '3V3 / 1V2 düzlem' },
  { name: 'L4', role: 'SİNYAL', color: '#a3e635', kind: 'signal2', note: 'alt yönlendirme' },
];

// İz polylines (tahta koordinatları 0..600, 0..360)
const TRACES_TOP = [
  [[40, 70], [120, 70], [160, 110], [250, 110], [290, 150], [430, 150]],
  [[50, 290], [150, 290], [190, 250], [330, 250], [370, 290], [530, 290]],
  [[280, 40], [280, 95], [320, 135], [320, 200], [360, 240], [470, 240], [500, 270]],
  [[90, 180], [170, 180], [210, 140], [210, 95]],
  [[430, 60], [520, 60], [560, 100]],
  [[450, 200], [450, 175], [525, 175]],
];
const PAIR_TOP = [
  [[390, 110], [470, 110], [500, 140], [560, 140]],
  [[390, 124], [464, 124], [494, 154], [560, 154]],
];
const TRACES_BOT = [
  [[60, 60], [230, 60], [270, 100], [420, 100], [460, 140], [560, 140]],
  [[70, 300], [240, 300], [280, 260], [420, 260]],
  [[300, 50], [300, 160], [340, 200], [340, 300]],
  [[150, 200], [220, 200], [260, 240], [380, 240], [410, 270], [520, 270]],
  [[90, 130], [170, 130], [200, 160], [200, 300]],
];
const PADS_TOP = [
  [40, 70], [120, 70], [150, 290], [430, 150], [530, 290], [560, 100],
  [330, 250], [525, 175], [90, 180], [210, 95], [470, 240], [500, 270],
  [560, 140], [560, 154], [520, 60],
];
const VIAS_TOP = [
  [160, 110], [290, 150], [250, 110], [320, 135], [360, 240], [370, 290],
  [210, 140], [494, 154], [500, 140], [460, 140], [200, 160], [340, 200],
];
const PWR_SPLITS = [
  { x0: 0, x1: 285, label: '3V3', color: '#fbbf24' },
  { x0: 315, x1: 600, label: '1V2', color: '#fb923c' },
];

function drawBackground(ctx, t, accent, accent2) {
  const g = ctx.createLinearGradient(0, 0, W * 0.4, H);
  g.addColorStop(0, '#080e16');
  g.addColorStop(0.55, '#050a11');
  g.addColorStop(1, '#04070c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  let rg = ctx.createRadialGradient(W * 0.72, H * 0.42, 0, W * 0.72, H * 0.42, 760);
  rg.addColorStop(0, withAlpha(accent, 0.13));
  rg.addColorStop(0.55, withAlpha(accent, 0.035));
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 780);
  rg.addColorStop(0, withAlpha(accent2, 0.14));
  rg.addColorStop(0.5, withAlpha(accent2, 0.04));
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);

  // İnce teknik ızgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,225,255,0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // Nokta matrisi
  ctx.fillStyle = 'rgba(215,235,255,0.06)';
  for (let y = 26; y < H; y += 52) for (let x = 26; x < W; x += 52) {
    const ex = Math.abs(x - W * 0.7) / (W * 0.7), ey = Math.abs(y - H * 0.5) / (H * 0.5);
    if (ex * ex + ey * ey < 0.9) { ctx.beginPath(); ctx.arc(x, y, 1, 0, TAU); ctx.fill(); }
  }
  ctx.restore();

  // Okunabilirlik için sol perde
  const lg = ctx.createLinearGradient(0, 0, W * 0.6, 0);
  lg.addColorStop(0, 'rgba(4,7,12,0.92)');
  lg.addColorStop(0.52, 'rgba(4,7,12,0.62)');
  lg.addColorStop(0.78, 'rgba(4,7,12,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, W, H);
}

function makeProj(ox, oy, scale = 1) {
  return (bx, by, z = 0) => [
    ox + (bx * 0.80 - by * 0.50) * scale,
    oy + (bx * 0.165 + by * 0.43) * scale - z,
  ];
}

function polylinePath(ctx, pts, pr) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => {
    const [sx, sy] = pr(x, y);
    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
  });
}

function polylineAt(pts, s) {
  let total = 0;
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(l); total += l;
  }
  let d = mod(s, 1) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = segs[i] ? d / segs[i] : 0;
      return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
    }
    d -= segs[i];
  }
  return pts[0];
}

function drawBoardFace(ctx, x0, y0, x1, y1, pr, fill, stroke) {
  const corners = [pr(x0, y0), pr(x1, y0), pr(x1, y1), pr(x0, y1)];
  ctx.beginPath();
  corners.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
}

function drawLayer(ctx, layer, idx, ox, oy, t, accent, accent2, reduced, sc = 1) {
  const pr = makeProj(ox, oy, sc);
  const { w, h } = BOARD;

  if (layer.kind === 'signal') {
    // Yeşil lehim maskeli yüzey
    drawBoardFace(ctx, 0, 0, w, h, pr, '#0c2418', withAlpha('#a3e635', 0.55));
    // Hafif iç dolgu
    drawBoardFace(ctx, 8, 8, w - 8, h - 8, pr, 'rgba(163,230,53,0.035)', 'rgba(163,230,53,0.12)');
    // İzler
    TRACES_TOP.forEach((pts, ti) => {
      polylinePath(ctx, pts, pr);
      ctx.strokeStyle = withAlpha('#a3e635', 0.26);
      ctx.lineWidth = 7;
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.stroke();
      polylinePath(ctx, pts, pr);
      ctx.strokeStyle = ti % 3 === 0 ? '#c9f77a' : '#8ddb2e';
      ctx.lineWidth = 2.1;
      ctx.stroke();
      // akan akım noktaları
      if (!reduced) {
        const n = 2 + (ti % 2);
        for (let k = 0; k < n; k++) {
          const s = mod(t * (0.085 + ti * 0.006) + k / n + ti * 0.23, 1);
          const [bx, by] = polylineAt(pts, s);
          const [sx, sy] = pr(bx, by);
          D.glowDot(ctx, sx, sy, 2.6, ti % 2 ? '#e6ffb8' : '#a3e635', 12, Math.min(1, s * 8, (1 - s) * 8));
        }
      }
    });
    // Diferansiyel çift
    PAIR_TOP.forEach((pts, pi) => {
      polylinePath(ctx, pts, pr);
      ctx.strokeStyle = 'rgba(90,215,232,0.32)'; ctx.lineWidth = 5.5; ctx.stroke();
      polylinePath(ctx, pts, pr);
      ctx.strokeStyle = '#7fe7f3'; ctx.lineWidth = 1.6; ctx.stroke();
      if (!reduced) {
        for (let k = 0; k < 2; k++) {
          const s = mod(t * 0.12 + k / 2 + pi * 0.02, 1);
          const [bx, by] = polylineAt(pts, s);
          const [sx, sy] = pr(bx, by);
          D.glowDot(ctx, sx, sy, 2.3, '#d9fbff', 10, Math.min(1, s * 8, (1 - s) * 8));
        }
      }
    });
    // Padler (altın)
    PADS_TOP.forEach(([bx, by], i) => {
      const [sx, sy] = pr(bx, by);
      const pulse = 0.72 + 0.28 * Math.sin(t * 2.2 + i * 1.3);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.18);
      D.roundRect(ctx, -4.5, -3, 9, 6, 2);
      ctx.fillStyle = withAlpha('#f6d36b', 0.75 + 0.2 * pulse);
      ctx.fill();
      ctx.restore();
    });
    // Vias
    VIAS_TOP.forEach(([bx, by], i) => {
      const [sx, sy] = pr(bx, by);
      const pulse = 0.6 + 0.4 * Math.sin(t * 1.8 + i * 0.9);
      D.circle(ctx, sx, sy, 4.6, { fill: '#0a1410', stroke: withAlpha('#f6d36b', 0.75 + 0.2 * pulse), lw: 1.6 });
      D.circle(ctx, sx, sy, 1.7, { fill: withAlpha('#5ad7e8', 0.45 + 0.35 * pulse) });
    });
    // Komponentler: MCU + kondansatörler + kristal
    const chip = (bx, by, bw, bh, col, label) => {
      const [sx, sy] = pr(bx, by);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.165);
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 7;
      D.roundRect(ctx, -bw / 2, -bh / 2, bw, bh, 4);
      ctx.fillStyle = '#0a0f16'; ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.strokeStyle = withAlpha(col, 0.65); ctx.lineWidth = 1.2; ctx.stroke();
      // pinler
      ctx.fillStyle = withAlpha('#f6d36b', 0.8);
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(-bw / 2 - 4, -bh / 2 + 4 + i * ((bh - 8) / 4) - 1, 4, 2.2);
        ctx.fillRect(bw / 2, -bh / 2 + 4 + i * ((bh - 8) / 4) - 1, 4, 2.2);
      }
      if (label) {
        ctx.fillStyle = withAlpha('#dff4ff', 0.6);
        ctx.font = '600 6px "JetBrains Mono Variable", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, 0);
      }
      ctx.restore();
    };
    chip(335, 150, 46, 34, '#5ad7e8', 'MCU');
    chip(140, 205, 26, 16, '#a3e635', null);
    chip(470, 215, 20, 12, '#fbbf24', null);
    chip(110, 120, 16, 10, '#fbbf24', null);
    // Kristal
    const [cx0, cy0] = pr(168, 182);
    ctx.save(); ctx.translate(cx0, cy0); ctx.rotate(-0.165);
    D.roundRect(ctx, -11, -5.5, 22, 11, 3); ctx.fillStyle = '#cfd8e3'; ctx.fill();
    ctx.fillStyle = 'rgba(90,215,232,0.5)'; ctx.fillRect(-7, -2.5, 14, 5);
    ctx.restore();
    // Tarama ışığı (dinamik)
    if (!reduced) {
      const sweep = mod(t * 0.1, 1) * (w + 160) - 80;
      const a = pr(clamp(sweep, 0, w), 0), b2 = pr(clamp(sweep, 0, w), h);
      const grad = ctx.createLinearGradient(a[0], a[1], b2[0], b2[1]);
      grad.addColorStop(0, withAlpha(accent, 0.0));
      grad.addColorStop(0.5, withAlpha(accent, 0.16));
      grad.addColorStop(1, withAlpha(accent, 0.0));
      ctx.save();
      ctx.strokeStyle = grad; ctx.lineWidth = 46; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
      ctx.restore();
    }
  } else if (layer.kind === 'gnd') {
    drawBoardFace(ctx, 0, 0, w, h, pr, '#082531', withAlpha('#5ad7e8', 0.6));
    drawBoardFace(ctx, 6, 6, w - 6, h - 6, pr, 'rgba(90,215,232,0.13)', 'rgba(90,215,232,0.2)');
    // Dönüş akımı çizgileri — izlerin hemen altından
    TRACES_TOP.slice(0, 4).forEach((pts, ti) => {
      polylinePath(ctx, pts, pr);
      ctx.strokeStyle = withAlpha('#5ad7e8', 0.2);
      ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.stroke();
      if (!reduced) {
        for (let k = 0; k < 3; k++) {
          const s = mod(t * (0.095 + ti * 0.006) + k / 3 + ti * 0.17, 1);
          const [bx, by] = polylineAt(pts, s);
          const [sx, sy] = pr(bx, by);
          D.glowDot(ctx, sx, sy, 3.3, '#8be9f5', 14, Math.min(1, s * 8, (1 - s) * 8));
        }
      }
    });
    // Anti-pad boşlukları (via clearance)
    VIAS_TOP.forEach(([bx, by]) => {
      const [sx, sy] = pr(bx, by);
      ctx.save(); ctx.translate(sx, sy); ctx.scale(1, 0.35);
      D.circle(ctx, 0, 0, 11, { fill: '#04101a', stroke: 'rgba(90,215,232,0.35)', lw: 1.2 });
      ctx.restore();
      D.circle(ctx, sx, sy, 2.2, { fill: 'rgba(90,215,232,0.7)' });
    });
    // Dikiş via'ları kenar boyunca
    for (let i = 0; i < 10; i++) {
      const [sx, sy] = pr(20 + i * 62, 338);
      D.circle(ctx, sx, sy, 2.4, { fill: withAlpha('#5ad7e8', 0.5 + 0.3 * Math.sin(t * 2 + i)) });
      const [sx2, sy2] = pr(20 + i * 62, 22);
      D.circle(ctx, sx2, sy2, 2.2, { fill: withAlpha('#5ad7e8', 0.36) });
    }
  } else if (layer.kind === 'pwr') {
    drawBoardFace(ctx, 0, 0, w, h, pr, '#1a1408', withAlpha('#fbbf24', 0.55));
    PWR_SPLITS.forEach((sp, si) => {
      drawBoardFace(ctx, sp.x0 + 6, 8, sp.x1 - 6, h - 8, pr, withAlpha(sp.color, 0.16), withAlpha(sp.color, 0.42));
      if (!reduced) {
        const [lx, ly] = pr((sp.x0 + sp.x1) / 2, h / 2);
        ctx.save();
        ctx.globalAlpha = 0.18 + 0.1 * Math.sin(t * 1.4 + si * 1.8);
        D.text(ctx, sp.label, lx, ly + 4, { size: 30, family: 'display', weight: 600, color: sp.color, align: 'center' });
        ctx.restore();
        // akan güç noktaları (yatay)
        for (let k = 0; k < 4; k++) {
          const bx = lerp(sp.x0 + 30, sp.x1 - 30, mod(t * 0.055 + k / 4 + si * 0.2, 1));
          const by = 90 + (k % 2) * 170 + (si ? 46 : 0);
          const [sx, sy] = pr(bx, by);
          D.glowDot(ctx, sx, sy, 2.8, sp.color, 12, 0.8);
        }
      }
    });
    VIAS_TOP.forEach(([bx, by]) => {
      const [sx, sy] = pr(bx, by);
      ctx.save(); ctx.translate(sx, sy); ctx.scale(1, 0.35);
      D.circle(ctx, 0, 0, 10, { fill: '#100c05', stroke: 'rgba(251,191,36,0.35)', lw: 1.2 });
      ctx.restore();
      D.circle(ctx, sx, sy, 2.1, { fill: 'rgba(251,191,36,0.75)' });
    });
  } else if (layer.kind === 'signal2') {
    drawBoardFace(ctx, 0, 0, w, h, pr, '#0c2016', withAlpha('#a3e635', 0.5));
    drawBoardFace(ctx, 8, 8, w - 8, h - 8, pr, 'rgba(163,230,53,0.03)', 'rgba(163,230,53,0.1)');
    TRACES_BOT.forEach((pts, ti) => {
      polylinePath(ctx, pts, pr);
      ctx.strokeStyle = withAlpha('#a3e635', 0.2); ctx.lineWidth = 6.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
      polylinePath(ctx, pts, pr);
      ctx.strokeStyle = ti % 2 ? '#8ddb2e' : '#c9f77a'; ctx.lineWidth = 1.9; ctx.stroke();
      if (!reduced) {
        for (let k = 0; k < 2; k++) {
          const s = mod(t * (0.08 + ti * 0.005) + k / 2 + ti * 0.17, 1);
          const [bx, by] = polylineAt(pts, s);
          const [sx, sy] = pr(bx, by);
          D.glowDot(ctx, sx, sy, 2.5, '#a3e635', 11, Math.min(1, s * 8, (1 - s) * 8));
        }
      }
    });
    [[70, 300], [530, 270], [200, 300], [420, 100], [300, 50], [520, 270], [90, 130]].forEach(([bx, by], i) => {
      const [sx, sy] = pr(bx, by);
      D.circle(ctx, sx, sy, 4.2, { fill: '#0a1410', stroke: withAlpha('#f6d36b', 0.7 + 0.2 * Math.sin(t * 2 + i)), lw: 1.5 });
      D.circle(ctx, sx, sy, 1.5, { fill: 'rgba(163,230,53,0.7)' });
    });
  }

  // Katman kenar kalınlığı (3B hissi) — alt kenara ince şerit
  const side = [pr(0, h), pr(w, h)];
  ctx.save();
  ctx.strokeStyle = withAlpha(layer.color, 0.5);
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(side[0][0], side[0][1] + 2); ctx.lineTo(side[1][0], side[1][1] + 2); ctx.stroke();
  ctx.restore();
}

function drawBoardStack(ctx, t, accent, accent2, reduced) {
  const ox = 1000, oy = 204, sc = 0.76;
  const gap = 57 + Math.sin(t * 0.55) * 3;
  // Arka ışıma
  const halo = ctx.createRadialGradient(ox + 110, oy + 200, 20, ox + 110, oy + 200, 400);
  halo.addColorStop(0, withAlpha(accent, 0.16));
  halo.addColorStop(0.5, withAlpha(accent2, 0.06));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(ox - 420, oy - 220, 1000, 880);

  // Katmanları alttan üste çiz (üstteki alttakini örtsün)
  for (let i = LAYERS.length - 1; i >= 0; i--) {
    const layer = LAYERS[i];
    const z = i * gap;
    // dikey bağlantı gölgesi (via sütunları)
    ctx.save();
    const [vx, vy] = makeProj(ox, oy, sc)(300, 175, z);
    if (i < LAYERS.length - 1) {
      ctx.strokeStyle = withAlpha(accent2, 0.13);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([2, 5]);
      ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx, vy + gap); ctx.stroke();
    }
    ctx.restore();
    drawLayer(ctx, layer, i, ox, oy - z, t, accent, accent2, reduced, sc);
  }

  // Katman etiketleri (sağda, kartların dışında)
  const labelsX = 1412;
  LAYERS.forEach((layer, i) => {
    const z = i * gap;
    const y = oy + 108 - z;
    const pulse = 0.7 + 0.3 * Math.sin(t * 1.3 - i * 0.9);
    ctx.save();
    ctx.strokeStyle = withAlpha(layer.color, 0.4);
    ctx.lineWidth = 1.1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.moveTo(labelsX - 14, y); ctx.lineTo(labelsX - 40, y); ctx.stroke();
    ctx.restore();
    D.circle(ctx, labelsX - 42, y, 3.2, { fill: layer.color, alpha: 0.75 + 0.25 * pulse });
    D.text(ctx, layer.name, labelsX, y - 2, { size: 11.5, family: 'mono', weight: 700, color: layer.color, ls: 1.2 });
    D.text(ctx, layer.role, labelsX + 34, y - 2, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,242,255,0.84)', ls: 0.8 });
    D.text(ctx, layer.note, labelsX, y + 14, { size: 9.6, family: 'mono', color: 'rgba(206,224,244,0.56)' });
  });
}

function drawSignalRiver(ctx, t, accent, accent2, reduced) {
  const yBase = 852;
  const x0 = 70, x1 = W - 70;
  ctx.save();
  // çift diferansiyel dalga (akan)
  for (let layer = 0; layer < 2; layer++) {
    ctx.beginPath();
    for (let i = 0; i <= 280; i++) {
      const u = i / 280;
      const env = Math.sin(Math.PI * clamp(u)) ** 0.7;
      const ph = u * 26 - t * 2.2 + layer * Math.PI;
      const y = yBase + env * 20 * Math.sin(ph + Math.sin(u * 5 + t * 0.4) * 0.4);
      const x = lerp(x0, x1, u);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    const sg = ctx.createLinearGradient(x0, 0, x1, 0);
    sg.addColorStop(0, withAlpha(accent, 0));
    sg.addColorStop(0.15, withAlpha(layer ? accent2 : accent, 0.8));
    sg.addColorStop(0.5, withAlpha(layer ? accent : accent2, 0.92));
    sg.addColorStop(0.85, withAlpha(layer ? accent2 : accent, 0.8));
    sg.addColorStop(1, withAlpha(accent, 0));
    ctx.strokeStyle = sg;
    ctx.lineWidth = layer ? 1.6 : 2.4;
    ctx.lineJoin = 'round';
    if (!layer) { ctx.shadowColor = accent; ctx.shadowBlur = 14; }
    ctx.stroke();
  }
  // hattın üzerinde parlayan veri noktaları
  if (!reduced) {
    for (let i = 0; i < 8; i++) {
      const u = mod(i / 8 + t * 0.05, 1);
      const env = Math.sin(Math.PI * clamp(u)) ** 0.8;
      const y = yBase + env * 20 * Math.sin(u * 26 - t * 2.2);
      D.glowDot(ctx, lerp(x0, x1, u), y, 2.4, i % 2 ? accent : accent2, 12, 0.8 * Math.min(1, u * 10, (1 - u) * 10));
    }
  }
  ctx.restore();
}

function drawParticles(ctx, t, accent, accent2, reduced) {
  if (reduced) return;
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const px = rand(i * 3.3) * W;
    const py = mod(rand(i * 5.7 + 2) * H - t * (5 + rand(i * 2.1) * 9), H + 20) - 10;
    const tw = 0.45 + 0.55 * Math.sin(t * 1.6 + i);
    ctx.fillStyle = withAlpha(i % 3 === 0 ? accent : i % 3 === 1 ? accent2 : '#ffffff', 0.2 * tw + 0.06);
    ctx.beginPath(); ctx.arc(px, py, 0.9 + rand(i * 7.1) * 1.5, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#a3e635', accent2 = '#5ad7e8', reduced = false } = opts;
  const ctx = canvas.getContext('2d');
  const cw = canvas.clientWidth || 1440, ch = canvas.clientHeight || 900;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const scale = Math.max(cw / W, ch / H);
  const ox = (cw - W * scale) / 2, oy = (ch - H * scale) / 2;
  ctx.fillStyle = '#050a11';
  ctx.fillRect(0, 0, cw, ch);
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  drawBackground(ctx, t, accent, accent2);
  drawBoardStack(ctx, t, accent, accent2, reduced);
  drawSignalRiver(ctx, t, accent, accent2, reduced);
  drawParticles(ctx, t, accent, accent2, reduced);

  // Çerçeve ve köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.6);
  ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();
  // Sağ üst teknik okuma
  D.text(ctx, 'STACKUP · 4 KATMAN', W - 58, 62, { size: 11, family: 'mono', weight: 600, color: withAlpha(accent, 0.78), align: 'right', ls: 1.6 });
  D.text(ctx, '1,6 mm · FR-4 · 50 Ω', W - 58, 80, { size: 10, family: 'mono', color: 'rgba(210,226,246,0.52)', align: 'right', ls: 0.8 });

  ctx.restore();
}
