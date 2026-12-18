// Bölüm 08 — Işığın Otoyolu (5 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const AM = '#ffb454', GR = '#6ee7a8', CY = '#5fe3ff', VI = '#8b7bff', RED = '#ff7a6b', PK = '#ff6ac1';

// ---------- Sahne 1: TIR & NA ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Işığı Hapseden Cam: TIR & NA', 'Çekirdek n₁ > kılıf n₂. Kritik açıyı aşan ışık sınırda tamamen geri yansır; kabul konisi NA ile tanımlanır.');
  const P = { x: 44, y: 214, w: 1512, h: 342 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FİBER KESİTİ (BOYUNA) — TAM İÇ YANSIMA', P.x + 22, P.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const cy = 414, coreH = 62, cladH = 118, fx0 = 438, fx1 = 1514;
  // kılıf ve çekirdek
  D.roundRect(ctx, fx0, cy - cladH, fx1 - fx0, cladH * 2, 8); ctx.fillStyle = 'rgba(139,123,255,0.10)'; ctx.fill();
  D.roundRect(ctx, fx0, cy - coreH, fx1 - fx0, coreH * 2, 6);
  const cg = ctx.createLinearGradient(0, cy - coreH, 0, cy + coreH); cg.addColorStop(0, 'rgba(95,227,255,0.2)'); cg.addColorStop(0.5, 'rgba(95,227,255,0.1)'); cg.addColorStop(1, 'rgba(95,227,255,0.2)'); ctx.fillStyle = cg; ctx.fill();
  D.line(ctx, fx0, cy - coreH, fx1, cy - coreH, { color: withAlpha(a, 0.75), lw: 2.2 });
  D.line(ctx, fx0, cy + coreH, fx1, cy + coreH, { color: withAlpha(a, 0.75), lw: 2.2 });
  D.line(ctx, fx0, cy - cladH, fx1, cy - cladH, { color: withAlpha(b, 0.55), lw: 2 });
  D.line(ctx, fx0, cy + cladH, fx1, cy + cladH, { color: withAlpha(b, 0.55), lw: 2 });
  D.text(ctx, 'kılıf  n₂ = 1,36', fx1 - 14, cy - cladH + 22, { size: 12, family: 'mono', weight: 600, color: '#c3b9ff', align: 'right' });
  D.text(ctx, 'çekirdek  n₁ = 1,50', fx1 - 14, cy + coreH - 12, { size: 12, family: 'mono', weight: 600, color: a, align: 'right' });
  // kabul konisi (tepe noktası tam fiber çekirdek ağzında, havaya doğru ±39,3° açılır!)
  const coneDx = 148, coneDy = coneDx * Math.tan(39.25 * Math.PI / 180);
  ctx.save(); ctx.beginPath(); ctx.moveTo(fx0, cy); ctx.lineTo(fx0 - coneDx, cy - coneDy); ctx.lineTo(fx0 - coneDx, cy + coneDy); ctx.closePath();
  const cg2 = ctx.createLinearGradient(fx0 - coneDx, 0, fx0, 0); cg2.addColorStop(0, 'rgba(110,231,168,0.02)'); cg2.addColorStop(1, 'rgba(110,231,168,0.24)'); ctx.fillStyle = cg2; ctx.fill();
  ctx.strokeStyle = withAlpha(GR, 0.55); ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
  // optik eksen + havadan giren yeşil ışın (θ_hava = 30,9° < 39,3° → çekirdekte 20°)
  D.line(ctx, fx0 - coneDx - 18, cy, fx0, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 4] });
  const airInDx = 128, airInDy = airInDx * Math.tan(30.9 * Math.PI / 180);
  D.line(ctx, fx0 - airInDx, cy + airInDy, fx0, cy, { color: withAlpha(GR, 0.85), lw: 2.6 });
  D.text(ctx, 'kabul konisi (±θ_a)', fx0 - coneDx - 12, cy - coneDy - 8, { size: 11.8, family: 'mono', weight: 600, color: GR, align: 'left' });
  D.text(ctx, `NA = √(1,50²−1,36²) ≈ 0,633 → θ_a ≈ 39,3°`, 246, cy + cladH + 10, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(198,247,224,0.86)', align: 'center' });
  // yönlendirilen ışın (TIR) — doğru çekirdek sınırları [cy - coreH, cy + coreH] içinde yansır
  const theta = 20 * Math.PI / 180; // eksenden 20° → sınıra gelme açısı 70° > θ_c 65°
  const yTop = cy - coreH + 2, yBot = cy + coreH - 2;
  let px = fx0, py = cy, dirY = -1; // önce üst sınıra gitsin (alttaki kaçan kırmızı ışınla çakışmasın)
  const pts = [[px, py]];
  while (px < fx1 - 1) {
    const targetY = dirY < 0 ? yTop : yBot;
    const dyNeed = targetY - py;
    const dx = Math.abs(dyNeed / Math.tan(theta));
    const nx = Math.min(fx1, px + dx);
    const ny = py + Math.sign(dyNeed) * (nx - px) * Math.tan(theta);
    pts.push([nx, ny]);
    px = nx; py = ny;
    dirY = -dirY;
  }
  ctx.save(); ctx.strokeStyle = GR; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = GR; ctx.shadowBlur = 12;
  ctx.beginPath(); pts.forEach(([xx, yy], i) => (i === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy))); ctx.stroke(); ctx.restore();
  // yansıma noktaları
  pts.slice(1, -1).forEach(([xx, yy]) => { D.glowDot(ctx, xx, yy, 4.2, '#fff', 12, 0.95); });
  // hareketli fotonlar (tüm segmentler boyunca sabit hızda)
  const segLens = []; let totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const Lseg = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLens.push(Lseg); totalLen += Lseg;
  }
  for (let k = 0; k < 6; k++) {
    let dist = mod(t * 0.14 + k / 6, 1) * totalLen, si = 0;
    while (si < segLens.length - 1 && dist > segLens[si]) { dist -= segLens[si]; si++; }
    const fr = dist / Math.max(1, segLens[si]);
    const xx = lerp(pts[si][0], pts[si + 1][0], fr), yy = lerp(pts[si][1], pts[si + 1][1], fr);
    D.glowDot(ctx, xx, yy, 3.8, GR, 12, 0.95);
  }
  // ilk yansıma noktasında normal çizgisi ve gelme/yansıma açısı yayları (üst sınırda, panel içinde)
  const bx = pts[1][0], byy = yTop;
  D.line(ctx, bx, byy - 10, bx, byy + 76, { color: withAlpha(AM, 0.6), lw: 1.4, dash: [4, 4] });
  // gelme açısı yayı (normalden sol-aşağı gelen ışına doğru: 90° → 160°)
  ctx.save(); ctx.strokeStyle = AM; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(bx, byy, 28, Math.PI / 2, Math.PI / 2 + (70 * Math.PI / 180), false); ctx.stroke();
  // yansıma açısı yayı (normalden sağ-aşağı yansıyan ışına doğru: 20° → 90°)
  ctx.strokeStyle = withAlpha(GR, 0.85);
  ctx.beginPath(); ctx.arc(bx, byy, 24, Math.PI / 2 - (70 * Math.PI / 180), Math.PI / 2, false); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'normal', bx + 6, byy + 72, { size: 9.8, family: 'mono', color: withAlpha(AM, 0.72) });
  D.tag(ctx, bx + 12, byy - 30, 'θ_i = 70° > θ_c (65°) → TIR', { color: '#ffe0b5', bg: 'rgba(28,18,6,0.92)', border: withAlpha(AM, 0.4), size: 11.2, align: 'left', upper: false, ls: 0.2 });

  // kaçan ışın (kabul konisi DIŞINDAN θ_hava = 46,7° > 39,3° → çekirdekte 29°, sınıra gelme θ_i = 61° < θ_c 65° → kılıfa kırılır θ_2 ≈ 74,7°!)
  const airOutDx = 96, airOutDy = airOutDx * Math.tan(46.7 * Math.PI / 180);
  const escHitX = fx0 + coreH / Math.tan(29 * Math.PI / 180);
  const theta2 = Math.asin((1.50 / 1.36) * Math.sin(61 * Math.PI / 180)); // ≈ 74.7° normalden
  const cladDy = cladH - coreH;
  const escCladX = Math.min(fx1 - 40, escHitX + cladDy * Math.tan(theta2));
  const escPts = [[fx0 - airOutDx, cy - airOutDy], [fx0, cy], [escHitX, cy + coreH], [escCladX, cy + cladH]];
  // normal (kaçan ışın)
  D.line(ctx, escHitX, cy + coreH - 34, escHitX, cy + coreH + 34, { color: withAlpha(RED, 0.4), lw: 1.2, dash: [3, 3] });
  ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = RED; ctx.shadowBlur = 10;
  ctx.beginPath(); escPts.forEach(([xx, yy], i) => (i === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy))); ctx.stroke(); ctx.restore();
  // zayıf Fresnel kısmi yansıması
  D.line(ctx, escHitX, cy + coreH, escHitX + 64, cy + coreH - 35, { color: withAlpha(RED, 0.28), lw: 1.5, dash: [4, 4] });
  D.circle(ctx, escPts[2][0], escPts[2][1], 4, { fill: '#fff' });
  D.tag(ctx, escCladX + 12, cy + cladH - 22, 'θ_i = 61° < θ_c → kılıfa kırılır ve sönümlenir', { color: '#ffc1ba', bg: 'rgba(30,10,12,0.92)', border: withAlpha(RED, 0.35), size: 11, align: 'left', upper: false, ls: 0.2 });
  D.tag(ctx, 1340, cy - cladH - 18, 'TIR = tam iç yansıma (θ_i = θ_r)', { color: '#c7f7e0', bg: 'rgba(8,24,16,0.92)', border: withAlpha(GR, 0.35), size: 11.4, align: 'center', upper: false, ls: 0.2 });

  // Alt kartlar
  const cards = [
    ['SNELL & KRİTİK AÇI', 'n₁ sin θ₁ = n₂ sin θ₂', 'θ_c = arcsin(n₂ / n₁) = arcsin(1,36/1,50) ≈ 65,0°. Gelme açısı θ_c’yi aşınca ışık kılıfa geçemez, tamamen yansır.', AM],
    ['SAYISAL AÇIKLIK (NA)', 'NA = √(n₁² − n₂²)', 'NA = √(1,50² − 1,36²) ≈ 0,633. Havadan kabul yarım açısı θ_a = arcsin(NA) ≈ 39,3°. Büyük NA → geniş kabul, çok mod.', GR],
    ['CAMDA IŞIK HIZI', 'v = c / n ≈ 2×10⁸ m/s', 'Boşluktakinin ~⅔’ü. Gecikme ≈ 5 µs/km. Fiber kılıfı 125 µm; tek mod çekirdek ~9 µm, çok mod 50/62,5 µm.', a],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 508, y = 578, w = 492, h = 182;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.text(ctx, k, x + 22, y + 30, { size: 10.8, family: 'mono', weight: 600, color: c, ls: 1.0 });
    D.text(ctx, v, x + 22, y + 64, { size: 21, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.paragraph(ctx, s, x + 22, y + 94, w - 44, { size: 13, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.5, maxLines: 3 });
  });
}

// ---------- Sahne 2: Modlar & Dispersiyon ----------
function fiberCard(ctx, x, y, w, h, title, sub, col, kind, t) {
  D.panel(ctx, x, y, w, h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
  D.text(ctx, title, x + 18, y + 28, { size: 10.6, family: 'mono', weight: 600, color: col, ls: 0.95 });
  D.text(ctx, sub, x + 18, y + 48, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.58)' });
  const fx0 = x + 24, fx1 = x + w - 24, fy = y + 112, fw = fx1 - fx0, core = kind === 'smf' ? 10 : 28;
  D.roundRect(ctx, fx0, fy - core * 1.9, fw, core * 3.8, 8); ctx.fillStyle = 'rgba(139,123,255,0.1)'; ctx.fill();
  D.roundRect(ctx, fx0, fy - core, fw, core * 2, 6); ctx.fillStyle = 'rgba(95,227,255,0.12)'; ctx.fill(); ctx.strokeStyle = withAlpha(CY, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
  // ışınlar — tüm yansımalar kesinlikle çekirdek [fy - core + 3, fy + core - 3] içinde kalır
  const maxY = core - 3;
  if (kind === 'graded') {
    // dereceli indis (parabolik profil): tüm ışınlar AYNI uzamsal periyotla odaklanır ve EŞZAMANLI varır!
    [0, 1].forEach((ri) => {
      const freq = 1.5, amp = maxY * (ri ? 0.5 : 0.9), cRay = ri ? VI : GR;
      D.plot(ctx, (uu) => Math.sin(uu * TAU * freq) * (amp / maxY), { x: fx0, y: fy, w: fw, amp: -maxY, color: cRay, lw: 2.1, samples: 160, glow: 5, alpha: 0.9 });
      for (let k = 0; k < 2; k++) {
        const s = mod(t * 0.28 + k * 0.5, 1);
        D.glowDot(ctx, fx0 + s * fw, fy - Math.sin(s * TAU * freq) * amp, 3, cRay, 9, 0.92);
      }
    });
  } else if (kind === 'smf') {
    // tek modlu fiber: eksenel tek temel mod
    D.line(ctx, fx0, fy, fx1, fy, { color: GR, lw: 2.8, alpha: 0.95 });
    for (let k = 0; k < 3; k++) {
      const s = mod(t * 0.32 + k / 3, 1);
      D.glowDot(ctx, lerp(fx0, fx1, s), fy, 3.6, GR, 12, 0.95);
    }
  } else {
    // kademeli indis MMF: eşit c/n₁ optik hızla hareket → v_eksenel = fw / tot (uzun yol geç varır!)
    const rayDefs = [
      { slope: 0, col: GR },
      { slope: 0.24, col: VI },
      { slope: -0.52, col: AM },
    ];
    rayDefs.forEach(({ slope, col: rc }) => {
      const zig = [[fx0, fy]];
      if (slope === 0) {
        zig.push([fx1, fy]);
      } else {
        let px = fx0, relY = 0, dir = slope > 0 ? 1 : -1;
        const absS = Math.abs(slope);
        while (px < fx1 - 0.5) {
          const targetRel = dir * maxY;
          const dy = targetRel - relY;
          const dx = Math.abs(dy) / absS;
          const nx = Math.min(fx1, px + dx);
          relY = relY + Math.sign(dy) * (nx - px) * absS;
          relY = clamp(relY, -maxY, maxY);
          px = nx;
          zig.push([px, fy + relY]);
          dir = -dir;
        }
      }
      ctx.save(); ctx.strokeStyle = rc; ctx.lineWidth = slope === 0 ? 2.2 : 1.9; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.85;
      ctx.beginPath(); zig.forEach(([xx, yy], i) => (i === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy))); ctx.stroke(); ctx.restore();
      let tot = 0; const lens = [];
      for (let i = 0; i < zig.length - 1; i++) { const d = Math.hypot(zig[i + 1][0] - zig[i][0], zig[i + 1][1] - zig[i][1]); lens.push(d); tot += d; }
      const s = mod(t * 0.28 * (fw / tot), 1);
      let rem = s * tot, si = 0;
      while (si < lens.length - 1 && rem > lens[si]) { rem -= lens[si]; si++; }
      const fr = rem / Math.max(1, lens[si]);
      D.glowDot(ctx, lerp(zig[si][0], zig[si + 1][0], fr), lerp(zig[si][1], zig[si + 1][1], fr), 3, rc, 9, 0.92);
    });
    D.text(ctx, 'kısa yol (eksenel)', fx0 + 68, fy - core - 9, { size: 10, family: 'mono', color: GR });
    D.text(ctx, 'uzun yol (yüksek mod)', fx0 + 162, fy + core + 16, { size: 10, family: 'mono', color: AM });
  }
  // çıkış darbesi genişliği (alt şerit — fiber çekirdeğinden tamamen ayrı)
  const pw = kind === 'step' ? 38 : kind === 'graded' ? 18 : 10;
  D.text(ctx, 'çıkış darbesi', x + 22, y + h - 15, { size: 10.2, family: 'mono', color: 'rgba(206,224,244,0.52)' });
  D.roundRect(ctx, x + w - 24 - pw, y + h - 27, pw, 16, 6); ctx.fillStyle = withAlpha(kind === 'step' ? RED : GR, 0.78); ctx.fill();
  D.text(ctx, kind === 'step' ? 'genişledi' : kind === 'graded' ? 'az genişledi' : 'dar kaldı', x + w - 34 - pw, y + h - 15, { size: 10.2, family: 'mono', weight: 600, color: kind === 'step' ? '#ffb1a8' : '#bff7d6', align: 'right' });
  return { fx0, fx1, fy, fw };
}
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Tek Mod, Çok Mod ve Dispersiyon', 'Çok modlu fiberde yollar farklı sürede varır, darbe genişler. Tek modlu fiber tek yol sunar; kromatik ve PMD dispersiyonu kalır.');
  fiberCard(ctx, 44, 214, 496, 190, 'ÇOK MODLU — KADEMELİ İNDİS (50/62,5 µm)', '850 nm VCSEL · kısa mesafe / veri merkezi', AM, 'step', t);
  fiberCard(ctx, 552, 214, 496, 190, 'ÇOK MODLU — DERECELİ İNDİS (OM3–OM5)', 'Dış yollar daha hızlı → modal dispersiyon azalır', CY, 'graded', t);
  fiberCard(ctx, 1060, 214, 496, 190, 'TEK MODLU FİBER (~9 µm çekirdek)', '1310 / 1550 nm · onlarca–binlerce km', GR, 'smf', t);

  // Sağ/orta: zayıflama spektrumu
  const S = { x: 44, y: 420, w: 1000, h: 338 };
  D.panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'CAMIN ZAYIFLAMASI — PENCERELER (dB/km)', S.x + 22, S.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const x0 = S.x + 68, x1 = S.x + S.w - 34, yb = S.y + S.h - 46, yt = S.y + 62, w = x1 - x0, h = yb - yt;
  const lam0 = 750, lam1 = 1700;
  const lx = (lam) => x0 + ((lam - lam0) / (lam1 - lam0)) * w;
  const dbMax = 3.2;
  const ly = (db) => yb - clamp(db / dbMax, 0, 1) * h;
  D.line(ctx, x0, yb, x1 + 6, yb, { color: 'rgba(255,255,255,0.24)', lw: 1.4 }); D.line(ctx, x0, yb, x0, yt - 6, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  [800, 1000, 1200, 1400, 1600].forEach((lam) => { D.line(ctx, lx(lam), yb, lx(lam), yb + 6, { color: 'rgba(255,255,255,0.3)', lw: 1.2 }); D.text(ctx, `${lam}`, lx(lam), yb + 20, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'center' }); });
  [0.5, 1, 2, 3].forEach((db) => D.text(ctx, fmt(db, 1), x0 - 10, ly(db), { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right', baseline: 'middle' }));
  D.text(ctx, 'dalga boyu λ (nm)', x1, yb + 38, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  // eğri: Rayleigh ~1/λ^4 + IR soğurum + OH pik
  const dbAt = (lam) => {
    const ray = 0.34 * Math.pow(1310 / lam, 4.2);
    const ir = 0.04 * Math.exp((lam - 1550) / 48);
    const oh = 0.62 * Math.exp(-Math.pow((lam - 1383) / 19, 2));
    return ray + ir + oh + 0.03;
  };
  ctx.save(); ctx.beginPath(); ctx.moveTo(x0, yb);
  for (let i = 0; i <= 240; i++) { const lam = lam0 + ((lam1 - lam0) * i) / 240; ctx.lineTo(lx(lam), ly(dbAt(lam))); }
  ctx.lineTo(x1, yb); ctx.closePath(); const fg = ctx.createLinearGradient(0, yt, 0, yb); fg.addColorStop(0, withAlpha(a, 0.25)); fg.addColorStop(1, withAlpha(a, 0.02)); ctx.fillStyle = fg; ctx.fill(); ctx.restore();
  // eğri
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 12;
  ctx.beginPath(); for (let i = 0; i <= 260; i++) { const lam = lam0 + ((lam1 - lam0) * i) / 260; const yy = ly(dbAt(lam)); if (i === 0) ctx.moveTo(lx(lam), yy); else ctx.lineTo(lx(lam), yy); } ctx.stroke(); ctx.restore();
  // pencereler — eğriyle çakışmayan temiz konumlar
  const wins = [
    [850, '850 nm', 'MMF · VCSEL', AM, dbAt(850), 14, -14, 'left'],
    [1310, '1310 nm', 'O bandı · ~0,35 dB/km', CY, dbAt(1310), -14, -50, 'right'],
    [1550, '1550 nm', 'C bandı · ~0,2 dB/km', GR, dbAt(1550), 0, -56, 'center'],
  ];
  wins.forEach(([lam, l1, l2, c, db, dx, dy, align]) => {
    const xx = lx(lam), yy = ly(db);
    D.line(ctx, xx, yy, xx, yb, { color: withAlpha(c, 0.4), lw: 1.4, dash: [4, 4] });
    D.glowDot(ctx, xx, yy, 6, c, 16, 1);
    D.text(ctx, l1, xx + dx, yy + dy, { size: 14, family: 'mono', weight: 600, color: c, align });
    D.text(ctx, l2, xx + dx, yy + dy + 17, { size: 10.8, family: 'mono', color: 'rgba(222,236,252,0.72)', align });
  });
  // Rayleigh & kızılötesi etiketleri
  D.text(ctx, 'Rayleigh saçılması ∝ 1/λ⁴', lx(1020), ly(1.85), { size: 11, family: 'mono', color: 'rgba(255,190,140,0.78)' });
  D.text(ctx, 'kızılötesi soğurum', lx(1628), ly(1.48), { size: 11, family: 'mono', color: 'rgba(255,190,140,0.78)', align: 'center' });
  D.text(ctx, 'OH⁻ pik', lx(1383), ly(dbAt(1383)) - 12, { size: 10.2, family: 'mono', color: 'rgba(255,177,168,0.78)', align: 'center' });
  D.text(ctx, 'Zayıflama 1550 nm’de ~0,2 dB/km: 100 km’de yalnızca 20 dB. Işık yine de yükselteçsiz onlarca km’de zayıflar.', S.x + 22, S.y + S.h - 12, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ: dispersiyon türleri & bütçe
  const R = { x: 1064, y: 420, w: 492, h: 338 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'BOZULMALAR — DARBE NEDEN GENİŞLER?', R.x + 20, R.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const items = [
    ['Modal dispersiyon', 'MMF: farklı modlar farklı yol → varış zamanı farkı. Dereceli indis ve tek mod çözer.', AM],
    ['Kromatik dispersiyon (CD)', 'Farklı λ farklı grup hızı. 1310 nm’de sıfıra yakın; 1550 nm’de DSP / CD eşitleme gerekir.', CY],
    ['Kutuplama modu dispersiyonu (PMD)', 'İki dik polarizasyonun rastgele hız farkı. Eşevreli alıcıda DSP ile telafi edilir.', VI],
    ['Bükülme kaybı', 'Makro bükülme ve mikro pürüzler ışığı çekirdekten kaçırır; G.657 bükülmeye dayanıklı (duyarsız) fiber.', GR],
  ];
  items.forEach(([k, v, c], i) => {
    const y = R.y + 44 + i * 66;
    D.circle(ctx, R.x + 30, y + 10, 4.2, { fill: c });
    D.text(ctx, k, R.x + 44, y + 10, { size: 13, family: 'display', weight: 600, color: '#f2f7fd' });
    D.paragraph(ctx, v, R.x + 44, y + 28, R.w - 62, { size: 10.8, weight: 500, color: 'rgba(212,227,246,0.62)', lh: 1.35, maxLines: 2 });
  });
  D.text(ctx, 'Bütçe: +2 dBm − (−28 dBm) = 30 dB; 100 km×0,2 + 0,8 ek = 20,8 dB → 9,2 dB marj.', R.x + 20, R.y + R.h - 8, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.56)', maxWidth: R.w - 40 });
}

// ---------- Sahne 3: Lazer, Dedektör, Coherent ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Lazer, Dedektör ve Eşevreli Işık', 'Önce aç/kapa: lazer + fotodiyot. Sonra ışığın fazı, genliği ve polarizasyonu: DP-QAM, yerel osilatör ve DSP.');
  const AM = '#ffb454', GR = '#6ee7a8', CY = '#5fe3ff';
  // Üst: doğrudan algılama
  const T = { x: 44, y: 214, w: 1512, h: 214 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DOĞRUDAN ALGILAMA (IM-DD) — AÇ/KAPA (OOK) VEYA PAM4', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const blocks = [
    { l: 'VERİ', s: '1011001', c: CY }, { l: 'LAZER', s: 'DFB / EML / VCSEL', c: AM }, { l: 'FİBER', s: 'ışık darbeleri', c: GR },
    { l: 'FOTODİYOT', s: 'PIN / APD', c: a }, { l: 'TIA + KARAR', s: 'eşik → bit', c: VI }, { l: 'BİT', s: '1011001', c: CY },
  ];
  const bbw = 204, bgap = 24, bx0 = T.x + 84, byy = T.y + 70, bhh = 86;
  blocks.forEach((blk, i) => {
    const x = bx0 + i * (bbw + bgap);
    D.panel(ctx, x, byy, bbw, bhh, { fill: 'rgba(8,13,24,0.78)', stroke: withAlpha(blk.c, 0.3 + 0.15 * Math.sin(t * 2 + i)), r: 13 });
    D.text(ctx, blk.l, x + bbw / 2, byy + 30, { size: 12.2, family: 'mono', weight: 600, color: blk.c, align: 'center' });
    D.text(ctx, blk.s, x + bbw / 2, byy + 54, { size: 11.2, family: 'mono', color: 'rgba(212,227,246,0.64)', align: 'center' });
    if (i === 1) { for (let k = 0; k < 3; k++) D.circle(ctx, x + 34 + k * 12, byy + 70, 3, { fill: withAlpha(AM, 0.8), alpha: 0.4 + 0.4 * Math.sin(t * 4 - k) ** 2 }); }
    // soldan sağa akan ışık darbeleri (-k)
    if (i === 2) { for (let k = 0; k < 5; k++) { const on = (mod(Math.floor(t * 2.2) - k, 3)) !== 0; ctx.save(); ctx.strokeStyle = withAlpha(GR, on ? 0.85 : 0.2); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 26 + k * 30, byy + 68); ctx.lineTo(x + 44 + k * 30, byy + 68); ctx.stroke(); ctx.restore(); } }
    if (i < blocks.length - 1) {
      const ax = x + bbw + 2, bx2 = x + bbw + bgap - 2;
      D.arrow(ctx, ax, byy + bhh / 2, bx2, byy + bhh / 2, { color: 'rgba(255,255,255,0.38)', lw: 2, head: 7 });
      D.glowDot(ctx, lerp(ax, bx2, mod(t * 0.8 + i * 0.2, 1)), byy + bhh / 2, 3, blk.c, 8, 0.9);
    }
  });
  D.text(ctx, 'PIN: R ≈ 0,8–1 A/W · duyarlılık tipik −20…−28 dBm · APD iç çarpma kazancıyla daha düşük güçte çalışır ama ek gürültü ve yüksek gerilim ister.', T.x + 22, T.y + T.h - 18, { size: 12, family: 'body', color: 'rgba(212,227,246,0.6)' });

  // Alt: eşevreli optik
  const B = { x: 44, y: 446, w: 1512, h: 312 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(b, 0.25), r: 20 });
  D.text(ctx, 'EŞEVRELİ OPTİK — IŞIĞIN İÇİNDE BİR YAZILIM RADYOSU: DP-QAM + LO + DSP', B.x + 22, B.y + 28, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.95 });
  // iki polarizasyon takımyıldızı
  const miniConst = (cx, cy, col, label) => {
    D.panel(ctx, cx - 84, cy - 74, 168, 162, { fill: 'rgba(4,9,17,0.7)', stroke: withAlpha(col, 0.3), r: 14 });
    D.text(ctx, label, cx, cy - 54, { size: 10.6, family: 'mono', weight: 600, color: col, align: 'center' });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const px = cx - 36 + i * 24, py = cy + 10 + j * 24 - 36;
      D.circle(ctx, px + (rand(i * 3 + j * 7 + Math.floor(t * 5)) - 0.5) * 7, py + (rand(i * 5 + j * 3 + Math.floor(t * 5) + 2) - 0.5) * 7, 2.4, { fill: col, alpha: 0.82 });
      D.circle(ctx, px, py, 1.7, { fill: '#fff' });
    }
    D.text(ctx, '16-QAM', cx, cy + 80, { size: 9.8, family: 'mono', color: 'rgba(212,227,246,0.54)', align: 'center' });
  };
  miniConst(B.x + 112, B.y + 142, CY, 'X POLARİZASYONU');
  miniConst(B.x + 300, B.y + 142, b, 'Y POLARİZASYONU');
  D.text(ctx, 'I/Q × 2 polarizasyon (X ve Y ayrı ayrı 16-QAM)', B.x + 206, B.y + 278, { size: 11, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.7)', align: 'center' });
  // blok zinciri
  const chain = [
    { l: 'DP-IQ MODÜLATÖR', s: 'genlik + faz + pol.', c: b }, { l: 'FİBER', s: 'CD, PMD, gürültü', c: GR },
    { l: '90° KARIŞTIRICI', s: '+ yerel osilatör (LO)', c: AM }, { l: 'DENGELİ PD + ADC', s: 'I/Q örnekleri', c: a }, { l: 'DSP (CMOS)', s: 'faz, pol., CD, PMD', c: CY },
  ];
  const cbx0 = B.x + 452, cw2 = 190, cgap = 20, cy2 = B.y + 82, chh = 94;
  chain.forEach((c, i) => {
    const x = cbx0 + i * (cw2 + cgap);
    D.panel(ctx, x, cy2, cw2, chh, { fill: i === 4 ? D.mix('#081019', CY, 0.12) : 'rgba(8,13,24,0.8)', stroke: withAlpha(c.c, 0.38 + 0.18 * Math.sin(t * 2.2 + i)), r: 14, shadow: i === 4 });
    D.text(ctx, c.l, x + cw2 / 2, cy2 + 34, { size: 12, family: 'mono', weight: 600, color: c.c, align: 'center' });
    D.text(ctx, c.s, x + cw2 / 2, cy2 + 58, { size: 10.8, family: 'mono', color: 'rgba(212,227,246,0.64)', align: 'center' });
    if (i < chain.length - 1) {
      const ax = x + cw2 + 2, bx2 = x + cw2 + cgap - 2;
      D.arrow(ctx, ax, cy2 + chh / 2, bx2, cy2 + chh / 2, { color: 'rgba(255,255,255,0.4)', lw: 2, head: 7 });
      D.glowDot(ctx, lerp(ax, bx2, mod(t * 0.85 + i * 0.22, 1)), cy2 + chh / 2, 2.8, c.c, 8, 0.9);
    }
  });
  // LO osilatör kutusu
  const loX = cbx0 + 2 * (cw2 + cgap) + cw2 / 2;
  D.line(ctx, loX, cy2 + chh, loX, cy2 + chh + 34, { color: AM, lw: 2, dash: [4, 4] });
  D.panel(ctx, loX - 104, cy2 + chh + 36, 208, 44, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(AM, 0.4), r: 11 });
  D.text(ctx, 'YEREL OSİLATÖR (LO LAZER)', loX, cy2 + chh + 62, { size: 10.8, family: 'mono', weight: 600, color: AM, align: 'center' });
  // DSP çıktısı (sağa hizalı, LO kutusuyla çakışmaz)
  D.text(ctx, 'DSP çıktısı: temiz X/Y takımyıldızları → semboller → bitler', B.x + B.w - 22, B.y + B.h - 46, { size: 11.8, family: 'mono', weight: 600, color: 'rgba(232,242,253,0.84)', align: 'right' });
  D.text(ctx, 'Eşevreli alıcı ışığın fazını ve polarizasyonunu ölçer; 100G/400G/800G dalga boyu hızları buradan gelir. Doğrudan algılamada yalnızca güç (zarf) ölçülür.', B.x + 22, B.y + B.h - 16, { size: 12, family: 'body', color: 'rgba(212,227,246,0.6)' });
}

// ---------- Sahne 4: EDFA & WDM ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('EDFA & WDM: Tek Lifte Yüzlerce Nehir', 'Erbiyum katkılı yükselteç, C bandındaki tüm dalga boylarını optik alanda güçlendirir. WDM onlarca kanalı aynı fibere bindirir.');
  const AM = '#ffb454', GR = '#6ee7a8', CY = '#5fe3ff';
  // Üst: WDM spektrum comb
  const T = { x: 44, y: 214, w: 1512, h: 218 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DWDM SPEKTRUMU — ITU-T G.694.1 50 GHz IZGARASI · C BANDI 1530–1565 nm', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const x0 = T.x + 56, x1 = T.x + T.w - 40, nCh = 32, baseY = T.y + 170, w = x1 - x0, chW = w / nCh, maxH = 104;
  D.line(ctx, x0 - 8, baseY, x1 + 8, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  // renk: fiziksel spektrum sırası — kısa λ (1530 nm) mor/mavi → uzun λ (1565 nm) kırmızı!
  const waveCol = (frac) => `hsl(${lerp(274, 8, frac)}, 92%, 66%)`;
  for (let i = 0; i < nCh; i++) {
    const frac = i / (nCh - 1), xx = x0 + i * chW + chW * 0.5, hh = maxH * (0.7 + 0.28 * Math.sin(i * 0.7) ** 2);
    const col = waveCol(frac);
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 10;
    D.roundRect(ctx, xx - chW * 0.28, baseY - hh, chW * 0.56, hh, 4); const gg = ctx.createLinearGradient(0, baseY - hh, 0, baseY); gg.addColorStop(0, col); gg.addColorStop(1, withAlpha(CY, 0.08)); ctx.fillStyle = gg; ctx.fill(); ctx.restore();
    // akan veri noktası
    const s = mod(t * 0.5 + i * 0.17, 1);
    D.glowDot(ctx, xx, baseY - 4 - s * (hh - 10), 2.4, '#ffffff', 6, 0.85 * Math.min(1, s * 6, (1 - s) * 6));
  }
  D.text(ctx, '1530 nm', x0, baseY + 22, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  D.text(ctx, '1565 nm', x1, baseY + 22, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.56)', align: 'right' });
  D.tag(ctx, x1, T.y + 30, '80 kanal × 400 Gbit/s = 32 Tbit/s / fiber çifti (C bandı)', { color: '#f0e7ff', bg: 'rgba(139,123,255,0.13)', border: withAlpha(b, 0.4), size: 12.2, align: 'right', upper: false, ls: 0.2 });
  D.text(ctx, '50 GHz aralık → ~4 THz kullanılabilir bant; C + L bantlarıyla kapasite daha da artar. Her dalga boyu bağımsız bir kanaldır.', x0, T.y + T.h - 8, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Alt sol: EDFA
  const L = { x: 44, y: 450, w: 1000, h: 308 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'EDFA — ERBİYUM KATKILI FİBER YÜKSELTEÇ (OPTİK ALANDA)', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  // bobin — üst başlık ve alt nottan tamamen bağımsız temiz yerleşim
  const loopCx = L.x + 454, loopCy = L.y + 156, loopR = 58;
  ctx.save();
  const rg = ctx.createRadialGradient(loopCx, loopCy, 8, loopCx, loopCy, loopR); rg.addColorStop(0, 'rgba(255,106,193,0.06)'); rg.addColorStop(0.8, 'rgba(255,106,193,0.2)'); rg.addColorStop(1, 'rgba(255,106,193,0.05)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(loopCx, loopCy, loopR, 0, TAU); ctx.fill();
  // çok renkli sinyal yolları spiral
  const colsW = ['#ff5c5c', '#ffb454', '#6ee7a8', '#5fe3ff', '#8b7bff', '#ff6ac1'];
  colsW.forEach((c, i) => {
    ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.shadowColor = c; ctx.shadowBlur = 10; ctx.globalAlpha = 0.6 + 0.35 * Math.sin(t * 2 + i);
    ctx.beginPath(); ctx.arc(loopCx, loopCy, 24 + i * 6.5, -Math.PI * 0.62 + i * 0.08 + t * 0.15, Math.PI * 0.62 + i * 0.08 + t * 0.15 + 0.9); ctx.stroke();
  });
  ctx.restore();
  D.circle(ctx, loopCx, loopCy, loopR + 14, { stroke: withAlpha(PK, 0.35), lw: 2, dash: [6, 6] });
  D.text(ctx, 'Er³⁺ katkılı fiber', loopCx, loopCy + loopR + 30, { size: 11.6, family: 'mono', weight: 600, color: PK, align: 'center' });
  // giriş sinyali (zayıf çok renkli → kuplörle Er³⁺ bobinine tam bağlanır!)
  const inEnd = L.x + 328;
  for (let i = 0; i < 6; i++) {
    const yy = loopCy - 36 + i * 14.5, xStart = L.x + 44;
    D.arrow(ctx, xStart, yy, inEnd, yy, { color: colsW[i], lw: 2.2, alpha: 0.75, head: 7.5 });
    D.line(ctx, inEnd, yy, loopCx - loopR, loopCy, { color: withAlpha(colsW[i], 0.45), lw: 1.5 });
    D.glowDot(ctx, lerp(xStart, inEnd, mod(t * 0.5 + i * 0.16, 1)), yy, 2.5, colsW[i], 8, 0.8);
  }
  D.text(ctx, 'zayıf WDM girişi', L.x + 44, loopCy - 54, { size: 11, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.7)' });
  // pompa lazerleri — bobinin sol üstünden ve sağ üstünden temiz açıyla girer
  D.arrow(ctx, loopCx - 102, L.y + 72, loopCx - 48, loopCy - 46, { color: AM, lw: 2.6, head: 8 });
  D.text(ctx, 'pompa 980 nm', loopCx - 110, L.y + 64, { size: 11, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.arrow(ctx, loopCx + 102, L.y + 72, loopCx + 48, loopCy - 46, { color: AM, lw: 2.6, head: 8 });
  D.text(ctx, 'pompa 1480 nm', loopCx + 112, L.y + 64, { size: 11, family: 'mono', weight: 600, color: AM, align: 'center' });
  // çıkış sinyali (bobinden fan-out ile güçlendirilmiş çıkışa kesintisiz bağlanır!)
  const outStart = L.x + 586;
  for (let i = 0; i < 6; i++) {
    const yy = loopCy - 40 + i * 16, xEnd = L.x + 936;
    D.line(ctx, loopCx + loopR, loopCy, outStart, yy, { color: withAlpha(colsW[i], 0.62), lw: 1.8 });
    D.arrow(ctx, outStart, yy, xEnd, yy, { color: colsW[i], lw: 3.1, alpha: 0.95, head: 10, curve: 0.0 });
    D.glowDot(ctx, lerp(outStart, xEnd, mod(t * 0.5 + i * 0.16, 1)), yy, 3.4, colsW[i], 12, 0.95);
  }
  D.text(ctx, 'güçlendirilmiş çıkış', outStart, loopCy - 58, { size: 11, family: 'mono', weight: 600, color: '#f3f9ff' });
  D.text(ctx, 'O-E-O dönüşümü YOK', L.x + 42, L.y + L.h - 44, { size: 13.5, family: 'mono', weight: 600, color: GR });
  D.text(ctx, 'Tüm dalga boyları aynı anda optik olarak yükselir. Gürültü faktörü (NF) ~4–6 dB; ASE gürültüsü zincir boyunca birikir.', L.x + 42, L.y + L.h - 20, { size: 11.6, family: 'body', color: 'rgba(212,227,246,0.62)' });

  // Alt sağ: ROADM — express hatlar kutunun arkasından geçer, amber DROP'a sapar, yeşil ADD'den girer!
  const R = { x: 1064, y: 450, w: 492, h: 308 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ROADM — DALGA BOYU EKLE / ÇIKAR / GEÇİR', R.x + 20, R.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const ry = R.y + 136, rx0 = R.x + 34, rx1 = R.x + R.w - 34, rBoxX = R.x + 196, rBoxW = 108, rMidX = rBoxX + rBoxW / 2;
  // 1) Sol gelen 3 dalga boyu (kırmızı + amber + camgöbeği) & sağ çıkanlar (kırmızı + yeşil ADD + camgöbeği)
  D.line(ctx, rx0, ry - 14, rx1, ry - 14, { color: '#ff5c5c', lw: 2.4, alpha: 0.78 }); // express kırmızı
  D.line(ctx, rx0, ry + 14, rx1, ry + 14, { color: '#5fe3ff', lw: 2.4, alpha: 0.78 }); // express camgöbeği
  D.line(ctx, rx0, ry, rBoxX, ry, { color: AM, lw: 2.4, alpha: 0.85 }); // amber girer → DROP'a çıkar
  D.line(ctx, rBoxX + rBoxW, ry, rx1, ry, { color: GR, lw: 2.4, alpha: 0.85 }); // yeşil ADD'den girer → sağa devam!
  // 2) Canlı fotonlar (express + DROP + ADD)
  const sf = mod(t * 0.45, 1);
  D.glowDot(ctx, lerp(rx0, rx1, sf), ry - 14, 3, '#ff5c5c', 9, 0.9);
  D.glowDot(ctx, lerp(rx0, rx1, mod(sf + 0.5, 1)), ry + 14, 3, '#5fe3ff', 9, 0.9);
  D.glowDot(ctx, lerp(rx0, rBoxX, mod(t * 0.65, 1)), ry, 3, AM, 9, 0.9);
  D.glowDot(ctx, lerp(rBoxX + rBoxW, rx1, mod(t * 0.65 + 0.5, 1)), ry, 3, GR, 9, 0.9);
  // 3) ROADM kutusu (çizgilerin ÜSTÜNDE — yazı asla kesilmez!)
  D.panel(ctx, rBoxX, ry - 42, rBoxW, 84, { fill: '#0b1426', stroke: withAlpha(b, 0.65), r: 14 });
  D.text(ctx, 'ROADM', rMidX, ry + 1, { size: 13.5, family: 'mono', weight: 700, color: '#e6dfff', align: 'center', baseline: 'middle' });
  // 4) ADD (yeşil yukarı girer) & DROP (amber yukarı çıkar)
  D.arrow(ctx, rMidX, ry + 74, rMidX, ry + 44, { color: GR, lw: 2.4, head: 8 });
  D.glowDot(ctx, rMidX, lerp(ry + 72, ry + 46, mod(t * 0.9, 1)), 2.8, GR, 8, 0.9);
  D.text(ctx, 'ADD (λ_yeni)', rMidX, ry + 88, { size: 10.2, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.arrow(ctx, rMidX, ry - 44, rMidX, ry - 74, { color: AM, lw: 2.4, head: 8 });
  D.glowDot(ctx, rMidX, lerp(ry - 46, ry - 72, mod(t * 0.9, 1)), 2.8, AM, 8, 0.9);
  D.text(ctx, 'DROP (λ_seç)', rMidX, ry - 82, { size: 10.2, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.text(ctx, 'Seçili dalga boyu yön değiştirir; diğerleri O-E-O olmadan geçer.', R.x + 20, R.y + 250, { size: 12.5, family: 'body', color: 'rgba(212,227,246,0.62)' });
  D.tag(ctx, R.x + 20, R.y + 282, 'C + L bantları · 4+ THz', { color: '#e6dfff', bg: 'rgba(139,123,255,0.12)', border: withAlpha(b, 0.34), size: 11.5, upper: false, ls: 0.2 });
  D.tag(ctx, R.x + R.w - 20, R.y + 282, 'Raman: dağıtık kazanç', { color: AM, bg: 'rgba(255,180,84,0.1)', border: withAlpha(AM, 0.3), size: 11.5, align: 'right', upper: false, ls: 0.2 });
}

// ---------- Sahne 5: PON & Denizaltı ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('PON & Denizaltı: Dünyayı Saran Cam', 'Fiber eve kadar gelir: OLT, pasif bölücü ve ONT’ler. Denizaltında ise tekrarlayıcılarla güçlendirilen kablolar kıtaları bağlar.');
  const AM = '#ffb454', GR = '#6ee7a8', CY = '#5fe3ff', PK = '#ff6ac1', RED = '#ff7a6b';
  // Sol: PON
  const L = { x: 44, y: 214, w: 724, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'PON — PASİF OPTİK AĞ (FTTH): OLT → BÖLÜCÜ → ONT', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const oltX = L.x + 82, oltY = L.y + 250;
  D.panel(ctx, oltX - 56, oltY - 76, 112, 152, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.45), r: 14 });
  D.text(ctx, 'OLT', oltX, oltY - 12, { size: 20, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'merkez', oltX, oltY + 12, { size: 11, family: 'mono', color: 'rgba(212,227,246,0.62)', align: 'center' });
  D.text(ctx, '1490 ↓', oltX, oltY + 42, { size: 10.5, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.text(ctx, '1310 ↑', oltX, oltY + 60, { size: 10.5, family: 'mono', weight: 600, color: CY, align: 'center' });
  const spX = L.x + 384, spY = oltY;
  D.circle(ctx, spX, spY, 34, { fill: 'rgba(8,13,24,0.9)', stroke: b, lw: 2.6 });
  D.text(ctx, '1:32', spX, spY - 4, { size: 13, family: 'mono', weight: 600, color: '#e6dfff', align: 'center' });
  D.text(ctx, 'bölücü', spX, spY + 14, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.62)', align: 'center' });
  D.text(ctx, 'PASİF', spX, spY + 58, { size: 10.2, family: 'mono', weight: 600, color: b, align: 'center' });
  // OLT ↔ splitter (1490 nm aşağı yayın + 1310 nm yukarı TDMA patlamaları OLT'ye kadar ulaşır!)
  const slot = Math.floor(mod(t * 0.6, 6));
  const ontCols = [AM, CY, PK, GR, b, AM];
  D.line(ctx, oltX + 58, oltY, spX - 36, spY, { color: 'rgba(230,240,252,0.4)', lw: 3 });
  for (let k = 0; k < 4; k++) { const s = mod(t * 0.38 + k / 4, 1); D.glowDot(ctx, lerp(oltX + 58, spX - 36, s), oltY - 4, 3.8, GR, 12, Math.min(1, s * 6, (1 - s) * 6)); }
  for (let k = 0; k < 2; k++) { const su = mod(t * 0.7 + k / 2, 1); D.glowDot(ctx, lerp(spX - 36, oltX + 58, su), oltY + 5, 3.4, ontCols[slot], 11, Math.min(1, su * 6, (1 - su) * 6)); }
  D.text(ctx, '1490 nm yayın ↓', (oltX + spX) / 2, oltY - 30, { size: 10.5, family: 'mono', weight: 600, color: GR, align: 'center' });
  D.text(ctx, '1310 nm TDMA ↑', (oltX + spX) / 2, oltY + 30, { size: 10.5, family: 'mono', weight: 600, color: CY, align: 'center' });
  // ONT'ler (6 ev)
  const homeY = [L.y + 62, L.y + 126, L.y + 190, L.y + 254, L.y + 318, L.y + 382];
  const hx = L.x + 604;
  homeY.forEach((hy, i) => {
    const col = ontCols[i];
    // splitter → ev (tam ONT kutu kenarına hx-30'a bağlanır, boşluk yok!)
    ctx.save(); ctx.strokeStyle = withAlpha(col, 0.36); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(spX + 34, spY); ctx.bezierCurveTo(spX + 120, spY, spX + 90, hy, hx - 30, hy); ctx.stroke(); ctx.restore();
    const bezPt = (s) => {
      const m = 1 - s;
      const x0b = spX + 34, x1b = spX + 120, x2b = spX + 90, x3b = hx - 30;
      const bx = m * m * m * x0b + 3 * m * m * s * x1b + 3 * m * s * s * x2b + s * s * s * x3b;
      const by = m * m * m * spY + 3 * m * m * s * spY + 3 * m * s * s * hy + s * s * s * hy;
      return [bx, by];
    };
    // Eşfazlı TDM yayın (aynı anda tüm dallara bölünür!)
    const sD = mod(t * 0.42, 1);
    const [dxB, dyB] = bezPt(sD);
    D.glowDot(ctx, dxB, dyB, 3.2, GR, 10, 0.86 * Math.min(1, sD * 8, (1 - sD) * 8));
    // Yukarı yön TDMA patlaması: yalnızca aktif dilimdeki ONT gönderir
    if (slot === i) {
      for (let k = 0; k < 3; k++) {
        const su = mod(t * 1.4 + k / 3, 1);
        const [ux, uy] = bezPt(1 - su);
        D.glowDot(ctx, ux, uy, 3.8, col, 12, 0.95 * Math.min(1, su * 6, (1 - su) * 6));
      }
    }
    // ev + ONT
    D.roundRect(ctx, hx - 30, hy - 22, 64, 44, 9); ctx.fillStyle = 'rgba(8,13,24,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, slot === i ? 0.95 : 0.5); ctx.lineWidth = slot === i ? 2.4 : 1.8; ctx.stroke();
    D.text(ctx, 'ONT', hx + 2, hy - 2, { size: 11.5, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, `ev ${i + 1}`, hx + 2, hy + 14, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.58)', align: 'center' });
  });
  D.text(ctx, 'Aşağı: 1490 nm TDM yayını (her ONT kendi dilimini seçer, AES şifreli). Yukarı: 1310 nm TDMA.', L.x + 22, L.y + L.h - 54, { size: 11.4, family: 'body', color: 'rgba(212,227,246,0.6)', maxWidth: L.w - 44 });
  D.tag(ctx, L.x + 22, L.y + L.h - 22, 'GPON 2,5G/1,25G · XGS-PON 10G/10G · NG-PON2 ~40G', { color: '#dff8ea', bg: 'rgba(110,231,168,0.08)', border: withAlpha(GR, 0.3), size: 11.2, upper: false, ls: 0.15 });

  // Sağ üst: denizaltı kabloları — şematik küre
  const R = { x: 788, y: 214, w: 768, h: 356 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DENİZALTI FİBER OMURGASI — ŞEMATİK KÜRE', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const gcx = R.x + 276, gcy = R.y + 198, GRr = 124;
  // küre ızgara
  D.circle(ctx, gcx, gcy, GRr, { fill: 'rgba(12,24,42,0.5)', stroke: withAlpha(a, 0.45), lw: 2 });
  for (let i = -2; i <= 2; i++) {
    ctx.save(); ctx.strokeStyle = withAlpha(a, 0.16); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(gcx, gcy, Math.abs(i) === 2 ? 100 : Math.abs(i) === 1 ? 50 : 1, GRr, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(gcx, gcy + i * 42, Math.sqrt(Math.max(0, GRr * GRr - (i * 42) ** 2)), 16, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  // kıta benzeri nokta bulutları (dekoratif)
  const blobs = [[-0.42, -0.32, 0.26, 0.2], [-0.16, 0.22, 0.17, 0.3], [0.26, -0.34, 0.28, 0.2], [0.36, 0.2, 0.18, 0.28], [0.58, 0.44, 0.14, 0.12]];
  ctx.save();
  for (let i = 0; i < 420; i++) {
    const b = blobs[i % blobs.length]; const ang = rand(i * 3.3) * TAU, rr = Math.sqrt(rand(i * 7.7)); const bx = b[0] + Math.cos(ang) * rr * b[2], by = b[1] + Math.sin(ang) * rr * b[3];
    if (bx * bx + by * by > 0.86) continue;
    const px = gcx + bx * GRr, py = gcy + by * GRr;
    ctx.fillStyle = withAlpha('#9be7c4', 0.16 + 0.22 * Math.abs(Math.sin(i))); ctx.beginPath(); ctx.arc(px, py, 1.4, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // kablo rotaları (tüm uçlar küre r <= 0.90 içinde!)
  const routes = [
    [[-0.62, -0.3], [-0.05, -0.6], [0.42, -0.32]],
    [[-0.45, -0.1], [0.0, 0.02], [0.52, 0.1]],
    [[-0.25, 0.2], [0.14, 0.52], [0.66, 0.32]],
    [[-0.7, -0.25], [-0.4, 0.36], [0.3, 0.5]],
    [[0.42, -0.32], [0.76, 0.02], [0.56, 0.36]],
    [[-0.5, 0.34], [-0.02, 0.5], [0.48, 0.72]],
  ];
  routes.forEach(([p1, p2, p3], ri) => {
    const A = [gcx + p1[0] * GRr, gcy + p1[1] * GRr], C = [gcx + p2[0] * GRr * 1.15, gcy + p2[1] * GRr * 1.15], Bp = [gcx + p3[0] * GRr, gcy + p3[1] * GRr];
    ctx.save(); ctx.strokeStyle = withAlpha(ri % 2 ? CY : GR, 0.55); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(C[0], C[1], Bp[0], Bp[1]); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 2; k++) {
      const s = mod(t * 0.22 + k / 2 + ri * 0.17, 1), m = 1 - s;
      const px = m * m * A[0] + 2 * m * s * C[0] + s * s * Bp[0], py = m * m * A[1] + 2 * m * s * C[1] + s * s * Bp[1];
      D.glowDot(ctx, px, py, 3, ri % 2 ? CY : AM, 10, 0.92 * Math.min(1, s * 7, (1 - s) * 7));
    }
    D.circle(ctx, A[0], A[1], 4, { fill: '#eaf4ff' }); D.circle(ctx, Bp[0], Bp[1], 4, { fill: '#eaf4ff' });
  });
  D.text(ctx, 'şematik — ölçekli değil', gcx, gcy + GRr + 26, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'center' });
  // sağ bilgi sütunu
  const sx = R.x + 472;
  const facts = [
    ['≈ 1,5 milyon km', 'denizaltı fiber kablo ağı'],
    ['≈ %99', 'uluslararası veri trafiği kablolardan'],
    ['~5 µs/km', 'camda yayılma gecikmesi (n≈1,47)'],
    ['60–100 km', 'optik tekrarlayıcı aralığı'],
    ['8–24 çift', 'modern kablo; çift başına onlarca Tbit/s'],
  ];
  facts.forEach(([v, l], i) => {
    const yy = R.y + 70 + i * 50;
    D.text(ctx, v, sx, yy, { size: 20, family: 'display', weight: 600, color: [a, GR, CY, AM, b][i], ls: -0.4 });
    D.text(ctx, l, sx, yy + 18, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.6)' });
  });

  // Sağ alt: dayanıklılık & karşılaştırma
  const RB = { x: 788, y: 588, w: 768, h: 172 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'NEDEN YEDEKLİLİK? — KABLO KESİNTİLERİ VE ONARIM', RB.x + 22, RB.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const risks = ['çapa / balıkçılık ağı', 'deniz tabanı heyelanı', 'deprem', 'kasıtlı kesme'];
  let rxTag = RB.x + 24;
  risks.forEach((r) => {
    const rw2 = D.measureTag(ctx, r, { size: 10.8, padX: 9, upper: false, ls: 0.1 });
    D.tag(ctx, rxTag, RB.y + 64, r, { color: '#ffd0c7', bg: 'rgba(255,122,107,0.08)', border: withAlpha(RED, 0.28), size: 10.8, upper: false, ls: 0.1, padX: 9 });
    rxTag += rw2 + 12;
  });
  D.paragraph(ctx, 'Onarım gemilerle haftalar sürebilir. Bu yüzden omurga trafiği farklı coğrafi rotalara ve birden çok kabloya dağıtılır; uydular (LEO/GEO) yedeklilik ve ulaşılmayan bölgeler için tamamlayıcıdır.', RB.x + 22, RB.y + 100, RB.w - 44, { size: 12.5, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.52, maxLines: 4 });
  D.text(ctx, 'Yatırım: bir denizaltı kablosu yüz milyonlarca dolar; kapasitesi onlarca Tbit/s.', RB.x + 22, RB.y + RB.h - 12, { size: 11.2, family: 'mono', color: 'rgba(206,224,244,0.52)' });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
