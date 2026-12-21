// Bölüm 04 — Uydu Mimarisi (4 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Platform ve yük ------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Platform ve Yük: Uydunun İki Yarısı', 'Yük görevi yapar; platform onu besler, yönlendirir, soğutur ve yerle konuşturur.');
  const cx = 800, cy = 448;
  // Merkez: yük
  D.panel(ctx, cx - 190, cy - 136, 380, 256, { fill: D.mix('#0a1222', b, 0.12), stroke: withAlpha(b, 0.55), r: 22, shadow: true });
  D.text(ctx, 'YÜK · PAYLOAD', cx, cy - 96, { size: 11.5, family: 'mono', weight: 700, color: b, align: 'center', ls: 1.4 });
  D.text(ctx, 'Haberleşme yükü · kamera · radar · bilim sensörü', cx, cy - 66, { size: 13.5, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  // Yük görseli (anten + sensör)
  D.circle(ctx, cx - 70, cy + 6, 44, { fill: 'rgba(90,215,232,0.1)', stroke: withAlpha(b, 0.6), lw: 2 });
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx - 70, cy + 6, 24, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore();
  D.line(ctx, cx - 70, cy + 6, cx - 70, cy + 34, { color: b, lw: 2 });
  D.roundRect(ctx, cx + 22, cy - 30, 104, 76, 10); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill(); ctx.strokeStyle = 'rgba(226,238,252,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  D.circle(ctx, cx + 74, cy + 8, 18, { fill: 'rgba(7,12,24,0.9)', stroke: withAlpha(a, 0.7), lw: 1.8 });
  D.circle(ctx, cx + 74, cy + 8, 7, { fill: a, alpha: 0.8 });
  D.text(ctx, 'anten + algılayıcı', cx + 74, cy + 30, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });

  // Alt sistemler
  const subs = [
    { x: 96, y: 216, t: 'EPS', n: 'Elektrik Güç', s: 'Güneş paneli · MPPT · batarya', c: '#f6b64e' },
    { x: 96, y: 356, t: 'AOCS', n: 'Tutum ve Yörünge Kontrol', s: 'Yıldız izleyici · tepki çarkı', c: '#8fb4ff' },
    { x: 96, y: 496, t: 'TCS', n: 'Termal Kontrol', s: 'Radyatör · MLI · ısıtıcı', c: '#ff9b6a' },
    { x: 1210, y: 216, t: 'C&DH', n: 'Komut ve Veri İşleme', s: 'OBC · veri yolu · telemetri', c: '#6c8cff' },
    { x: 1210, y: 356, t: 'TT&C', n: 'Telemetri, Takip, Komut', s: 'Alıcı-verici · yer bağlantısı', c: '#5ad7e8' },
    { x: 1210, y: 496, t: 'YAPI', n: 'Yapı ve İtki', s: 'Petek panel · itici · ısı yolu', c: '#a78bfa' },
  ];
  subs.forEach((s, i) => {
    const w = 300, h = 102;
    const left = s.x < 800;
    D.panel(ctx, s.x, s.y, w, h, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(s.c, 0.32), r: 16 });
    D.roundRect(ctx, s.x + 14, s.y + 16, 4, h - 32, 2); ctx.fillStyle = s.c; ctx.fill();
    D.text(ctx, s.t, s.x + 30, s.y + 34, { size: 13, family: 'mono', weight: 700, color: s.c });
    D.text(ctx, s.n, s.x + 30, s.y + 58, { size: 16, family: 'display', weight: 600, color: '#f5f9fe', ls: -0.2 });
    D.text(ctx, s.s, s.x + 30, s.y + 80, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    // Bağlantı çizgisi (yük'e doğru)
    const sx = left ? s.x + w : s.x;
    const sy = s.y + h / 2;
    const ex = left ? cx - 190 : cx + 190;
    const ey = cy + (i < 3 ? (i - 1) * 54 : (i - 4) * 54);
    const mx = (sx + ex) / 2;
    ctx.save();
    ctx.strokeStyle = withAlpha(s.c, 0.28); ctx.lineWidth = 1.6; ctx.setLineDash([5, 6]);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(mx, sy, mx, ey, ex, ey); ctx.stroke();
    ctx.restore();
    for (let k = 0; k < 3; k++) {
      const p = mod(t * 0.28 + k / 3 + i * 0.17, 1);
      const uu = 1 - p;
      const px = (1 - uu) ** 3 * sx + 3 * (1 - uu) ** 2 * uu * mx + 3 * (1 - uu) * uu ** 2 * mx + uu ** 3 * ex;
      const py = (1 - uu) ** 3 * sy + 3 * (1 - uu) ** 2 * uu * sy + 3 * (1 - uu) * uu ** 2 * ey + uu ** 3 * ey;
      D.glowDot(ctx, px, py, 3, s.c, 10, Math.min(1, p * 6, (1 - p) * 6) * 0.9);
    }
  });
  // Alt arayüz notu
  D.panel(ctx, 430, 650, 740, 72, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'ARAYÜZ SÖZLEŞMELERİ', 450, 676, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 1 });
  D.text(ctx, 'Güç rayı (28 V / 5 V)  ·  veri yolu (CAN / SpaceWire)  ·  kütle & ısı yolu  ·  mekanik montaj', 450, 702, { size: 12.2, family: 'mono', color: 'rgba(226,238,252,0.8)' });
  D.text(ctx, 'Yük ne kadar güç çekerse platformun panelleri, radyatörleri ve bataryası o ölçüde büyür.', 80, 706, { size: 11.4, family: 'body', color: 'rgba(212,226,246,0.62)' });
}

// --- s2 Güç sistemi ----------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Güç Sistemi: Güneş, Batarya, MPPT', 'Güneşli sürede üret, tutulmada bataryadan harca: enerji yörünge başına hesaplanır.');
  // Sol: güç akış şeması + I-V eğrisi
  const L = { x: 70, y: 186, w: 770, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'GÜÇ AKIŞI · 3U CUBESAT ÖRNEĞİ', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: '#f6b64e', ls: 1.2 });
  // Bloklar
  const blocks = [
    { x: 104, y: 246, w: 148, h: 86, t: 'GÜNEŞ PANELİ', s: 'P = 17,96 W', c: '#f6b64e', icon: 'sun' },
    { x: 296, y: 246, w: 148, h: 86, t: 'MPPT', s: 'en verimli nokta', c: '#ffb454', icon: 'mppt' },
    { x: 488, y: 246, w: 148, h: 86, t: 'BATARYA', s: 'Li-iyon · %40 DoD', c: '#6ee7a8', icon: 'bat' },
    { x: 680, y: 246, w: 130, h: 86, t: 'YÜKLER', s: '6 W ortalama', c: a, icon: 'load' },
  ];
  blocks.forEach((bk, i) => {
    D.panel(ctx, bk.x, bk.y, bk.w, bk.h, { fill: 'rgba(10,18,32,0.9)', stroke: withAlpha(bk.c, 0.42), r: 14 });
    D.text(ctx, bk.t, bk.x + 16, bk.y + 26, { size: 10.2, family: 'mono', weight: 700, color: bk.c, ls: 0.6 });
    D.text(ctx, bk.s, bk.x + 16, bk.y + 54, { size: 13.5, family: 'display', weight: 600, color: '#f5f9fe' });
    if (i < blocks.length - 1) {
      const ax = bk.x + bk.w + 4, ay = bk.y + bk.h / 2, bx = blocks[i + 1].x - 4;
      D.arrow(ctx, ax, ay, bx, ay, { color: withAlpha(bk.c, 0.55), lw: 1.8, head: 7 });
      for (let k = 0; k < 2; k++) {
        const p = mod(t * 0.6 + k * 0.5, 1);
        D.glowDot(ctx, lerp(ax, bx, p), ay, 3, bk.c, 10, Math.min(1, p * 6, (1 - p) * 6));
      }
    }
  });
  // Güneş ikonu ve ışınlar
  const sunX = 116, sunY = 400;
  D.circle(ctx, sunX, sunY, 22, { fill: '#ffd98a' });
  for (let i = 0; i < 10; i++) { const ang = (i / 10) * TAU + t * 0.4; D.line(ctx, sunX + Math.cos(ang) * 28, sunY + Math.sin(ang) * 28, sunX + Math.cos(ang) * 38, sunY + Math.sin(ang) * 38, { color: 'rgba(255,214,140,0.6)', lw: 2 }); }
  D.text(ctx, 'S₀ = 1 361 W/m²', sunX + 36, sunY - 4, { size: 10.8, family: 'mono', color: '#ffd98a' });
  D.text(ctx, 'A = 0,08 m² · η = %30 · k_ill = 0,55', sunX + 36, sunY + 16, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,0.65)' });
  // I-V eğrisi
  const gx = 104, gy = 452, gw = 330, gh = 190;
  D.panel(ctx, gx - 16, gy - 30, gw + 34, gh + 76, { fill: 'rgba(4,8,16,0.52)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, 'AKIM – GERİLİM EĞRİSİ VE MPPT', gx - 2, gy - 10, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)', ls: 0.7 });
  D.arrow(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.2, head: 6 });
  D.arrow(ctx, gx, gy + gh, gx, gy + 4, { color: 'rgba(255,255,255,0.3)', lw: 1.2, head: 6 });
  const mpp = 0.5 + 0.06 * Math.sin(t * 0.7);
  D.plot(ctx, (uu) => {
    if (uu < mpp) return 0.86 - 1.5 * Math.pow(uu / mpp, 5) * 0.12;
    return 0.86 * Math.pow(1 - (uu - mpp) / (1 - mpp), 1.55) * 0.92;
  }, { x: gx + 14, y: gy + gh - 58, w: gw - 28, amp: 118, color: '#ffb454', lw: 2.8, samples: 140 });
  // MPP noktası
  const mpx = gx + 14 + (gw - 28) * mpp, mpy = gy + gh - 58 - 118 * 0.76;
  D.line(ctx, mpx, gy + 10, mpx, gy + gh, { color: withAlpha('#f6b64e', 0.35), lw: 1.1, dash: [3, 4] });
  D.glowDot(ctx, mpx, mpy, 5.2, '#f6b64e', 14, 1);
  D.tag(ctx, mpx + 12, mpy - 18, 'MPP', { color: '#1a1104', bg: '#ffd98a', size: 9.8, weight: 700, upper: true });
  // Yörünge güneş/gölge diyagramı
  const ox = 560, oy = 560, orx = 190, ory = 70;
  D.text(ctx, 'YÖRÜNGE: GÜNEŞLİ %62,8 · GÖLGE %37,2', 488, 424, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 0.7 });
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(ox, oy, orx, ory, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(196,181,253,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(ox, oy, orx, ory, 0, Math.PI * 0.64, Math.PI * 1.22); ctx.stroke();
  ctx.restore();
  const sAng = mod(t * 0.6, TAU);
  const sx = ox + Math.cos(sAng) * orx, sy = oy + Math.sin(sAng) * ory;
  O.drawSat(ctx, sx, sy, 0.44, { color: a, color2: b, rot: sAng + 1, t, panels: true });
  D.text(ctx, 'güneşli: 60,0 dk', ox + 78, oy - 46, { size: 10, family: 'mono', color: 'rgba(110,231,168,0.85)' });
  D.text(ctx, 'gölge: 35,6 dk', ox - 170, oy + 44, { size: 10, family: 'mono', color: 'rgba(196,181,253,0.85)' });

  // Sağ panel: enerji bütçesi
  const P = { x: 880, y: 178, w: 650, h: 560 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'YÖRÜNGE ENERJİ BÜTÇESİ (550 km, β=0)', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'P_sa = S₀ · A · η · k_ill  =  17,97 W', P.x + 26, P.y + 74, { size: 19.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  const rows = [
    ['Yörünge periyodu T', '95,5 dk'],
    ['Tutulma / güneşli süre', '35,6 dk / 60,0 dk'],
    ['Üretim  E_üret', '17,97 W × 0,999 sa = 17,95 Wh'],
    ['Tüketim E_tüket', '6,04 W × 1,592 sa = 9,61 Wh'],
    ['Marj  E_üret − E_tüket', '+8,34 Wh / yörünge'],
    ['Batarya ihtiyacı (DoD %40)', '3,58 / 0,40 = 8,9 Wh'],
  ];
  rows.forEach((r, i) => {
    const yy = P.y + 108 + i * 48;
    D.panel(ctx, P.x + 24, yy, P.w - 48, 40, { fill: i === 4 ? 'rgba(110,231,168,0.07)' : 'rgba(255,255,255,0.028)', stroke: i === 4 ? 'rgba(110,231,168,0.3)' : 'rgba(255,255,255,0.06)', r: 10 });
    D.text(ctx, r[0], P.x + 40, yy + 25, { size: 12.2, family: 'mono', color: 'rgba(212,226,246,0.68)' });
    D.text(ctx, r[1], P.x + P.w - 40, yy + 25, { size: 12.8, family: 'mono', weight: 600, color: i === 4 ? '#6ee7a8' : '#f3f8fd', align: 'right' });
  });
  // Enerji karşılaştırma çubukları
  const bx = P.x + 34, by = P.y + 424, bw = P.w - 68;
  D.text(ctx, 'ÜRETİM vs TÜKETİM (Wh / yörünge)', bx, by, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.7 });
  const bars = [{ l: 'Üretim', v: 17.96, c: '#f6b64e' }, { l: 'Tüketim', v: 9.56, c: a }];
  bars.forEach((bar, i) => {
    const yy = by + 18 + i * 42;
    D.text(ctx, bar.l, bx, yy + 14, { size: 11.4, family: 'mono', weight: 600, color: bar.c });
    D.roundRect(ctx, bx + 76, yy, bw - 150, 20, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, bx + 76, yy, (bw - 150) * (bar.v / 20) * (0.97 + 0.03 * Math.sin(t * 2 + i)), 20, 7); ctx.fillStyle = withAlpha(bar.c, 0.82); ctx.fill();
    D.text(ctx, `${bar.v.toFixed(2)} Wh`, bx + bw, yy + 15, { size: 12, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
  });
  D.text(ctx, 'MPPT, sıcaklık ve ışık açısı değiştikçe kaynak noktasını panelin tepe gücünde tutar.', P.x + 34, P.y + 544, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.6)' });
}

// --- s3 AOCS ----------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('AOCS: Yıldızlardan Yön Bulmak', 'Yıldız izleyici ölçer, kontrol yasası hesaplar, tepki çarkı ve manyetotorquer düzeltir.');
  // Sol: yıldız alanı + izleyici
  const L = { x: 70, y: 186, w: 560, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(4,8,17,0.86)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'YILDIZ İZLEYİCİ GÖRÜŞ ALANI', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // Yıldızlar
  const stars = [];
  for (let i = 0; i < 90; i++) {
    const x = L.x + 24 + rand(i * 3.1 + 2) * (L.w - 48), y = L.y + 54 + rand(i * 5.7 + 4) * (L.h - 84);
    stars.push({ x, y, r: 0.8 + rand(i * 2.3) * 1.6, ph: rand(i * 4.1) * TAU });
  }
  stars.forEach((s) => {
    D.circle(ctx, s.x + Math.sin(t * 0.2 + s.ph) * 2, s.y, s.r, { fill: '#e6f0ff', alpha: 0.4 + 0.4 * Math.sin(t * 1.6 + s.ph) });
  });
  // Takımyıldız deseni (Büyük Ayı benzeri)
  const constPts = [[0.28, 0.32], [0.36, 0.28], [0.44, 0.31], [0.5, 0.37], [0.58, 0.35], [0.66, 0.4], [0.62, 0.48], [0.54, 0.47]];
  const P2 = constPts.map(([u1, v1]) => [L.x + 24 + u1 * (L.w - 48), L.y + 60 + v1 * (L.h - 120)]);
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.3); ctx.lineWidth = 1.2; ctx.setLineDash([3, 5]);
  ctx.beginPath(); P2.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])); ctx.stroke();
  ctx.restore();
  P2.forEach((p) => D.glowDot(ctx, p[0], p[1], 2.8, '#eaf3ff', 10, 0.8));
  // Görüş alanı (FOV) dikdörtgeni — hedefe kilitlenir
  const lockX = P2[3][0] + 16 * Math.sin(t * 0.5), lockY = P2[3][1] + 12 * Math.cos(t * 0.4);
  ctx.save();
  ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 2;
  ctx.strokeRect(lockX - 66, lockY - 52, 132, 104);
  ctx.strokeStyle = withAlpha(a, 0.2); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(lockX - 66, lockY); ctx.lineTo(lockX + 66, lockY); ctx.moveTo(lockX, lockY - 52); ctx.lineTo(lockX, lockY + 52); ctx.stroke();
  ctx.restore();
  D.tag(ctx, lockX, lockY - 72, 'yıldız deseni eşleşti', { color: '#06131c', bg: b, size: 10, weight: 700, upper: false });
  // Hata açısı göstergesi
  const err = 0.012 + 0.46 * Math.pow(0.5 + 0.5 * Math.sin(t * 0.55), 2);
  D.panel(ctx, L.x + 24, L.y + L.h - 100, L.w - 48, 74, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'TUTUM HATASI', L.x + 42, L.y + L.h - 76, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.8 });
  D.text(ctx, `${err.toFixed(3)}°`, L.x + 42, L.y + L.h - 42, { size: 25, family: 'display', weight: 600, color: err < 0.05 ? '#6ee7a8' : '#ffd166' });
  D.text(ctx, `hedef: < 0.05°  ·  yıldız izleyici ~5″ hassasiyet`, L.x + L.w - 42, L.y + L.h - 52, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'right' });

  // Sağ üst: uydu ve tepki çarkları
  const R = { x: 660, y: 178, w: 470, h: 330 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'TEPKİ ÇARKLARI VE MANYETOTORQUER', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const bx = R.x + 170, by = R.y + 172;
  // Uydu gövdesi (izometrik benzeri kutu)
  D.panel(ctx, bx - 62, by - 58, 124, 116, { fill: 'rgba(14,26,46,0.95)', stroke: withAlpha(b, 0.6), r: 12 });
  // 3 tepki çarkı (X, Y, Z)
  const wheels = [
    { x: bx - 34, y: by - 28, c: '#f6b64e', l: 'X' },
    { x: bx + 34, y: by - 28, c: '#ff9b6a', l: 'Y' },
    { x: bx, y: by + 26, c: b, l: 'Z' },
  ];
  wheels.forEach((w, i) => {
    D.circle(ctx, w.x, w.y, 22, { fill: 'rgba(6,11,22,0.9)', stroke: withAlpha(w.c, 0.6), lw: 1.8 });
    const spin = t * (5 + i * 1.7);
    ctx.save(); ctx.strokeStyle = w.c; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const ang = spin + k * (TAU / 3);
      ctx.beginPath(); ctx.moveTo(w.x, w.y); ctx.lineTo(w.x + Math.cos(ang) * 15, w.y + Math.sin(ang) * 15); ctx.stroke();
    }
    ctx.restore();
    D.text(ctx, w.l, w.x, w.y + 36, { size: 10, family: 'mono', weight: 700, color: w.c, align: 'center' });
  });
  // Manyetik alan çizgileri + bobin
  for (let k = 0; k < 3; k++) {
    ctx.save();
    ctx.strokeStyle = withAlpha('#a78bfa', 0.22); ctx.lineWidth = 1.4; ctx.setLineDash([5, 6]);
    ctx.beginPath(); ctx.ellipse(bx, by, 150 + k * 22, 48 + k * 8, -0.3, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  D.text(ctx, 'Dünya manyetik alanı → manyetotorquer', R.x + 270, R.y + 250, { size: 10.2, family: 'mono', color: 'rgba(196,181,253,0.8)' });
  D.text(ctx, 'tepki çarkı momentumu boşaltılır', R.x + 270, R.y + 272, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  // Dönüş oku
  D.arrow(ctx, bx - 100, by - 74, bx - 126, by - 46, { color: withAlpha(a, 0.7), lw: 2.4, head: 8 });

  // Sağ alt: kontrol döngüsü ve tutum açıları
  const B = { x: 660, y: 526, w: 870, h: 198 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'KAPALI ÇEVRİM KONTROL', B.x + 22, B.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const loop = [
    { l: 'Sensör', s: 'yıldız izleyici\njiroskop', c: b },
    { l: 'Kontrol yasası', s: 'PID / LQR\ntork komutu', c: a },
    { l: 'Aktüatör', s: 'tepki çarkı\nmanyetotorquer', c: '#f6b64e' },
    { l: 'Uydu', s: 'tutum dinamiği\nq, ω', c: '#6ee7a8' },
  ];
  loop.forEach((n, i) => {
    const x = B.x + 26 + i * 208, y = B.y + 52;
    D.panel(ctx, x, y, 186, 72, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(n.c, 0.3), r: 12 });
    D.text(ctx, n.l, x + 14, y + 24, { size: 13, family: 'display', weight: 600, color: '#f5f9fe' });
    n.s.split('\n').forEach((ln, k) => D.text(ctx, ln, x + 14, y + 44 + k * 14, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.6)' }));
    if (i < loop.length - 1) D.arrow(ctx, x + 188, y + 36, x + 206, y + 36, { color: withAlpha(n.c, 0.6), lw: 1.8, head: 6 });
  });
  // Geri besleme hattı
  D.line(ctx, B.x + 26 + 3 * 208 + 93, B.y + 126, B.x + 26 + 93, B.y + 126, { color: withAlpha(a, 0.45), lw: 1.6, dash: [5, 5] });
  D.line(ctx, B.x + 26 + 93, B.y + 126, B.x + 26 + 93, B.y + 146, { color: withAlpha(a, 0.45), lw: 1.6, dash: [5, 5] });
  const pulse = mod(t * 0.5, 1);
  D.glowDot(ctx, lerp(B.x + 26 + 3 * 208 + 93, B.x + 26 + 93, pulse), B.y + 126, 3.4, a, 10, 0.9);
  D.text(ctx, 'ölçüm → karşılaştır (hedef − ölçüm) → tork → yeni ölçüm', B.x + 26, B.y + 176, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  D.text(ctx, `yaw ${(0.4 * Math.sin(t * 0.6)).toFixed(2)}°  ·  pitch ${(0.3 * Math.cos(t * 0.5)).toFixed(2)}°  ·  roll ${(0.2 * Math.sin(t * 0.7 + 1)).toFixed(2)}°`, B.x + B.w - 26, B.y + 176, { size: 11, family: 'mono', weight: 600, color: '#f2f7fd', align: 'right' });
}

// --- s4 C&DH, termal, yapı ---------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('C&DH, Termal ve Yapı: Sinir Sistemi ve İskelet', 'OBC veri yollarını yönetir, ısı boruları ve radyatörler ısıyı taşır, petek paneller iskeleti tutar.');
  // Sol: veri yolu
  const L = { x: 70, y: 186, w: 700, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'C&DH VERİ YOLU · OBC MERKEZLİ', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const ox = L.x + 350, oy = L.y + 250;
  D.panel(ctx, ox - 92, oy - 58, 184, 116, { fill: D.mix('#0a1222', a, 0.14), stroke: withAlpha(a, 0.55), r: 16, shadow: true });
  D.text(ctx, 'OBC', ox, oy - 18, { size: 26, family: 'display', weight: 600, color: '#f7f9fd', align: 'center' });
  D.text(ctx, 'uçuş bilgisayarı', ox, oy + 6, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.65)', align: 'center' });
  const hb = 0.5 + 0.5 * Math.sin(t * 5);
  D.circle(ctx, ox, oy + 30, 5, { fill: '#6ee7a8', alpha: 0.4 + 0.6 * hb });
  D.text(ctx, 'heartbeat', ox + 12, oy + 34, { size: 9.4, family: 'mono', color: 'rgba(110,231,168,0.75)' });
  const nodes = [
    { x: L.x + 110, y: L.y + 150, l: 'EPS', s: 'güç', c: '#f6b64e' },
    { x: L.x + 110, y: L.y + 350, l: 'AOCS', s: 'tutum', c: '#8fb4ff' },
    { x: L.x + 540, y: L.y + 150, l: 'RADYO', s: 'TT&C', c: b },
    { x: L.x + 540, y: L.y + 350, l: 'YÜK', s: 'kamera / RF', c: '#a78bfa' },
    { x: L.x + 325, y: L.y + 454, l: 'TERMAL', s: 'sensörler', c: '#ff9b6a' },
  ];
  nodes.forEach((n, i) => {
    D.line(ctx, ox, oy, n.x, n.y, { color: withAlpha(n.c, 0.28), lw: 1.8, dash: [5, 6] });
    D.panel(ctx, n.x - 64, n.y - 32, 128, 64, { fill: 'rgba(10,18,32,0.94)', stroke: withAlpha(n.c, 0.42), r: 12 });
    D.text(ctx, n.l, n.x, n.y - 6, { size: 13.5, family: 'mono', weight: 700, color: n.c, align: 'center' });
    D.text(ctx, n.s, n.x, n.y + 14, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });
    // Gidiş-dönüş paketleri (CAN/SpaceWire)
    for (let k = 0; k < 2; k++) {
      const ph = mod(t * 0.42 + k * 0.5 + i * 0.13, 1);
      const dir = k % 2 === 0 ? ph : 1 - ph;
      const px = lerp(ox, n.x, dir), py = lerp(oy, n.y, dir);
      ctx.save(); ctx.translate(px, py); ctx.fillStyle = withAlpha(n.c, 0.9); ctx.shadowColor = n.c; ctx.shadowBlur = 8;
      ctx.fillRect(-5, -4, 10, 8); ctx.restore();
    }
  });
  D.panel(ctx, L.x + 24, L.y + L.h - 66, L.w - 48, 46, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
  D.text(ctx, 'CAN / RS-485 / SpaceWire · APID ile adresleme · CRC-16/32 · yedekli hat', L.x + 40, L.y + L.h - 38, { size: 11, family: 'mono', color: 'rgba(222,234,248,0.78)' });

  // Sağ üst: termal küp
  const T = { x: 800, y: 178, w: 730, h: 264 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'TERMAL AĞ: ISI YOLU, RADYATÖR, MLI', T.x + 22, T.y + 30, { size: 10.8, family: 'mono', weight: 600, color: '#ff9b6a', ls: 1.1 });
  // Isı gradyanı kutusu
  const bx = T.x + 66, by = T.y + 64, bw = 230, bh = 150;
  const tg = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
  tg.addColorStop(0, 'rgba(255,120,70,0.72)'); tg.addColorStop(0.45, 'rgba(246,182,78,0.32)'); tg.addColorStop(1, 'rgba(90,150,255,0.5)');
  D.roundRect(ctx, bx, by, bw, bh, 12); ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = 'rgba(226,238,252,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'yük + PA', bx + 18, by + 28, { size: 10.4, family: 'mono', weight: 600, color: '#fff1e8' });
  D.text(ctx, '+58 °C', bx + 18, by + 50, { size: 18, family: 'display', weight: 600, color: '#fff' });
  D.text(ctx, 'gölge paneli', bx + bw - 16, by + bh - 34, { size: 10.4, family: 'mono', color: '#d7e8ff', align: 'right' });
  D.text(ctx, '−22 °C', bx + bw - 16, by + bh - 12, { size: 16, family: 'display', weight: 600, color: '#d7e8ff', align: 'right' });
  // Isı borusu okları
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.45 + k / 3, 1);
    D.arrow(ctx, bx + 40 + ph * 140, by + 86 + k * 16, bx + 70 + ph * 140, by + 86 + k * 16, { color: 'rgba(255,214,150,0.72)', lw: 2, head: 6 });
  }
  // Radyatör
  D.roundRect(ctx, bx + bw + 44, by + 20, 64, 112, 8); ctx.fillStyle = 'rgba(140,190,255,0.22)'; ctx.fill(); ctx.strokeStyle = 'rgba(160,205,255,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  for (let k = 0; k < 5; k++) D.line(ctx, bx + bw + 52, by + 32 + k * 20, bx + bw + 100, by + 32 + k * 20, { color: 'rgba(160,205,255,0.4)', lw: 1.4 });
  D.text(ctx, 'RADYATÖR', bx + bw + 76, by + 150, { size: 9.6, family: 'mono', weight: 600, color: '#a9ceff', align: 'center' });
  D.arrow(ctx, bx + bw + 8, by + 76, bx + bw + 38, by + 76, { color: '#ffb18c', lw: 2, head: 7 });
  // Sağ bilgi
  const tx = T.x + 420;
  D.text(ctx, 'MLI: çok katmanlı izolasyon', tx, by + 18, { size: 12.4, family: 'mono', weight: 600, color: '#f2f7fd' });
  D.text(ctx, 'Isı borusu: sıcak uçtan soğuk uca ısı taşır', tx, by + 44, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  D.text(ctx, 'Isıtıcı: gölgede elektroniği sıcak tutar', tx, by + 68, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  const temps = [['YÜK', '+58 °C', '#ff9b6a'], ['BATARYA', '+12 °C', '#6ee7a8'], ['RADYATÖR', '−32 °C', '#9fc6ff']];
  temps.forEach((tp, i) => {
    const xx = tx + i * 104;
    D.panel(ctx, xx, by + 90, 94, 68, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(tp[2], 0.25), r: 10 });
    D.text(ctx, tp[0], xx + 10, by + 110, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.55)', ls: 0.5 });
    D.text(ctx, tp[1], xx + 10, by + 138, { size: 18, family: 'display', weight: 600, color: tp[2] });
  });

  // Sağ alt: yapı (patlatılmış yığın)
  const S = { x: 800, y: 462, w: 730, h: 262 };
  D.panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'YAPI: PETEK PANEL VE KART YIĞINI', S.x + 22, S.y + 30, { size: 10.8, family: 'mono', weight: 600, color: '#a78bfa', ls: 1.1 });
  const layers = [
    { l: 'Yük kartı', c: '#a78bfa' }, { l: 'ADCS sensör', c: '#8fb4ff' }, { l: 'OBC', c: '#6c8cff' },
    { l: 'EPS + batarya', c: '#6ee7a8' }, { l: 'Radyo', c: '#5ad7e8' }, { l: 'Yapı tabanı', c: 'rgba(200,214,238,0.5)' },
  ];
  layers.forEach((ly, i) => {
    const yy = S.y + 218 - i * 30;
    const xx = S.x + 64 + i * 4;
    ctx.save();
    ctx.transform(1, -0.28, 0.55, 0.55, xx, yy);
    D.roundRect(ctx, 0, 0, 156, 28, 5); ctx.fillStyle = 'rgba(10,18,32,0.94)'; ctx.fill(); ctx.strokeStyle = withAlpha(ly.c, 0.6); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
    D.line(ctx, S.x + 64 + i * 4 + 150, yy + 8 - 36, S.x + 318, S.y + 52 + i * 34, { color: withAlpha(ly.c, 0.3), lw: 1.1, dash: [3, 4] });
    D.text(ctx, ly.l, S.x + 330, S.y + 56 + i * 30, { size: 11.4, family: 'mono', weight: 600, color: ly.c });
    const phase = mod(t * 0.4 + i * 0.12, 1);
    D.circle(ctx, S.x + 40 + i * 4 + Math.sin(phase * TAU) * 4, S.y + 218 - i * 30, 2.2, { fill: ly.c, alpha: 0.5 + 0.4 * Math.sin(t * 3 + i) });
  });
  D.text(ctx, 'Alüminyum petek: hafif, rijit, fırlatma yükünü taşır', S.x + 330, S.y + 242 - 3, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
