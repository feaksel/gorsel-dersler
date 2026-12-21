// Bölüm 07 — Anten Aileleri (5 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, drawPolarPattern, photoWithCredit, gammaOfZ,
} from './rf-common.js';
import {
  arrayPatternDb, arrayHpbwDeg, dishGainDbi, parabolHpbwDeg, gratingLobeLimitD, C0,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// Yagi-Uda yaklaşık deseni (5 eleman, uçtan uca): ağırlıklı dizi faktörü
function yagiDb(phiDeg) {
  const N = 5, d = 0.2; // dalga boyu cinsinden aralık
  const kd = TAU * d;
  const th = (phiDeg * Math.PI) / 180; // 0 = ileri (yukarı)
  const psi = kd * Math.cos(th) - kd; // uçtan uca faz
  const w = [0.55, 1, 0.8, 0.65, 0.5];
  let re = 0, im = 0;
  for (let n = 0; n < N; n++) { re += w[n] * Math.cos(n * psi); im += w[n] * Math.sin(n * psi); }
  const sum = w.reduce((a, b) => a + b, 0);
  const mag = Math.hypot(re, im) / sum;
  // eleman deseni etkisi (küçük)
  const ef = 0.55 + 0.45 * Math.abs(Math.sin(th));
  return Math.max(-40, 20 * Math.log10(Math.max(1e-4, mag * ef)));
}

// ===========================================================================
// SAHNE 1 — Monopol, Dipol ve Yagi-Uda
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Monopol, Dipol ve Yagi-Uda', 'Monopol görüntü yöntemiyle yarım dalga dipolün yarısıdır (36,5 Ω). Yagi-Uda yansıtıcı + yönlendiricilerle 6–20 dBi kazanç verir.');
  // Sol üst: foto (Yagi)
  photoWithCredit(ctx, 'img/history/yagi.webp', 80, 212, 400, 238, 'Wikimedia Commons · Public domain', {
    accent: a, t, alignY: 0.5, kenBurns: 0.045, badge: 'YAGI · 1954', caption: 'Yagi televizyon anteni',
  });
  // Sol alt: karşılaştırma
  const C = { x: 80, y: 468, w: 400, h: 264 };
  panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'MONOPOL & DİPOL', C.x + 20, C.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const rows = [
    ['Monopol (λ/4)', '36,5 Ω', 'Görüntü = yarım dipol; üst yarı küre'],
    ['Yarım dalga dipol', '≈ 73 Ω', 'D = 2,15 dBi; halka desen'],
    ['Katlanmış dipol', '≈ 300 Ω', 'Geniş bant, 50 Ω hatta kolay uyum'],
  ];
  rows.forEach(([k, v, sub], i) => {
    const yy = C.y + 62 + i * 64;
    text(ctx, k, C.x + 20, yy, { size: 11.4, family: 'body', weight: 600, color: 'rgba(226,238,252,0.88)' });
    text(ctx, v, C.x + C.w - 20, yy, { size: 13.5, family: 'mono', weight: 600, color: i === 2 ? '#fbbf24' : a, align: 'right' });
    text(ctx, sub, C.x + 20, yy + 20, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)', maxWidth: C.w - 40 });
    if (i < 2) line(ctx, C.x + 20, yy + 32, C.x + C.w - 20, yy + 32, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });

  // Orta: Yagi şeması (dikey, yukarı doğru)
  const P = { x: 500, y: 212, w: 500, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'YAGI-UDA  ·  5 ELEMAN', P.x + 22, P.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const bx = P.x + 240;
  line(ctx, bx, P.y + 440, bx, P.y + 100, { color: 'rgba(226,238,254,0.5)', lw: 4 });
  // elemanlar: aşağıdan yukarı reflector, driven, dir1..3
  const els = [
    { y: 420, w: 188, l: 'YANSITICI', col: '#fb7185', wgt: 0.55 },
    { y: 340, w: 164, l: 'TAHRİKLİ', col: a, wgt: 1 },
    { y: 266, w: 142, l: 'YÖNLENDİRİCİ 1', col: b, wgt: 0.8 },
    { y: 198, w: 122, l: 'YÖNLENDİRİCİ 2', col: b, wgt: 0.65 },
    { y: 136, w: 104, l: 'YÖNLENDİRİCİ 3', col: b, wgt: 0.5 },
  ];
  els.forEach((el, i) => {
    const yy = P.y + el.y;
    line(ctx, bx - el.w / 2, yy, bx + el.w / 2, yy, { color: el.col, lw: el.l === 'YANSITICI' ? 5 : 4 });
    // üzerinde akan akım noktaları
    flowDots(ctx, (s) => [bx - el.w / 2 + s * el.w, yy], t, { count: 3, speed: 0.3 + i * 0.04, size: 2.4, color: el.col, alpha: 0.7 * el.wgt, tail: 1, offset: i * 0.17 });
    text(ctx, el.l, bx + el.w / 2 + 14, yy + 4, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(el.col, 0.85) });
  });
  // besleme
  line(ctx, bx, P.y + 340, bx - 70, P.y + 340, { color: 'rgba(226,238,254,0.45)', lw: 2.4 });
  text(ctx, '50 Ω', bx - 86, P.y + 344, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'right' });
  // yayılan dalga okları yukarı
  for (let k = 0; k < 3; k++) {
    const pr = mod(t * 0.45 + k / 3, 1);
    const yy = P.y + 110 - pr * 60;
    ctx.beginPath(); ctx.arc(bx, P.y + 260, 80 + pr * 80, -Math.PI * 0.72, -Math.PI * 0.28);
    ctx.strokeStyle = withAlpha(a, (1 - pr) * 0.6); ctx.lineWidth = 2.2; ctx.stroke();
    void yy;
  }
  arrow(ctx, bx + 130, P.y + 330, bx + 130, P.y + 130, { color: withAlpha('#fbbf24', 0.75), lw: 2.4, head: 10 });
  text(ctx, 'ana hüzme', bx + 146, P.y + 226, { size: 10.5, family: 'mono', weight: 600, color: '#fbbf24' });
  text(ctx, 'yansıtıcı geri lobu bastırır; yönlendiriciler dalgayı öne odaklar', P.x + 22, P.y + P.h - 22, { size: 10.8, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)', maxWidth: P.w - 44 });

  // Sağ: polar desen + okumalar
  const R = { x: 1020, y: 212, w: 500, h: 520 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'YAKLAŞIK DİKEY KESİT DESENİ', R.x + 22, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  drawPolarPattern(ctx, R.x + 250, R.y + 216, 132, yagiDb, { color: a, color2: b, range: 40, rings: [0, -10, -20, -30], stepDeg: 2, lw: 2.4 });
  const ro = [
    ['Kazanç', '6 – 20 dBi', '#fbbf24'],
    ['Eleman', '1 yansıtıcı + 1 tahrikli + n yönlendirici', a],
    ['Bant genişliği', '≈ %10 – 20', b],
    ['Kullanım', 'TV · amatör telsiz · telemetri', '#34d399'],
  ];
  ro.forEach(([k, v, col], i) => {
    const yy = R.y + 378 + i * 34;
    text(ctx, k, R.x + 22, yy, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.56)' });
    text(ctx, v, R.x + R.w - 22, yy, { size: 11.4, family: 'mono', weight: 600, color: col, align: 'right', maxWidth: 290 });
  });
  void u;
}

// ===========================================================================
// SAHNE 2 — Yama (Patch) ve Mikroşerit Antenler
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yama (Patch) ve Mikroşerit Antenler', '2,4 GHz FR-4 üzerinde yama: W ≈ 3,8 cm, L ≈ 2,92 cm. Düşük profil, 5–8 dBi kazanç, %2–5 dar bant.');
  // Sol: 3B yama şeması
  const P = { x: 80, y: 212, w: 780, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'YAMA ANTEN  ·  FRİNGİNG ALANLAR VE BOYUTLAR', P.x + 24, P.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  // izometrik düzlemler
  const ox = P.x + 180, oy = P.y + 236, skew = 0.42;
  const iso = (xx, yy, zz = 0) => [ox + xx + yy * skew, oy - yy * 0.55 - zz];
  // toprak düzlemi (geniş)
  const gW = 250, gH = 200;
  const gPts = [iso(-30, -20), iso(gW, -20), iso(gW, gH), iso(-30, gH)];
  ctx.beginPath(); gPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.closePath();
  ctx.fillStyle = 'rgba(160,175,200,0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,216,240,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  // dielektrik blok
  const h = 26;
  const top = [iso(0, 0, h), iso(220, 0, h), iso(220, 170, h), iso(0, 170, h)];
  const bot = [iso(0, 0, 0), iso(220, 0, 0), iso(220, 170, 0), iso(0, 170, 0)];
  // yan yüzeyler
  ctx.beginPath(); ctx.moveTo(bot[0][0], bot[0][1]); ctx.lineTo(bot[1][0], bot[1][1]); ctx.lineTo(top[1][0], top[1][1]); ctx.lineTo(top[0][0], top[0][1]); ctx.closePath();
  ctx.fillStyle = D.mix('#0d1a30', b, 0.22); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bot[1][0], bot[1][1]); ctx.lineTo(bot[2][0], bot[2][1]); ctx.lineTo(top[2][0], top[2][1]); ctx.lineTo(top[1][0], top[1][1]); ctx.closePath();
  ctx.fillStyle = D.mix('#0d1a30', b, 0.12); ctx.fill(); ctx.stroke();
  // üst yüzey
  ctx.beginPath(); top.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.closePath();
  ctx.fillStyle = D.mix('#0d1a30', b, 0.28); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 1.4; ctx.stroke();
  // yama (üstte 180×130)
  const patchTop = [iso(20, 22, h + 5), iso(200, 22, h + 5), iso(200, 148, h + 5), iso(20, 148, h + 5)];
  ctx.beginPath(); patchTop.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.closePath();
  const pg = ctx.createLinearGradient(patchTop[0][0], patchTop[0][1], patchTop[2][0], patchTop[2][1]);
  pg.addColorStop(0, D.mix('#2a4d7a', a, 0.45)); pg.addColorStop(1, D.mix('#1a3355', a, 0.15));
  ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke();
  // fringing alanları (kenarlarda animasyonlu yaylar)
  for (let side = 0; side < 2; side++) {
    const x0 = side === 0 ? 20 : 200;
    for (let k = 0; k < 4; k++) {
      const yy = 34 + k * 34;
      const ph = 0.5 + 0.5 * Math.sin(t * 3 + k + side * 1.4);
      const [px, py] = iso(x0 + (side === 0 ? -10 : 10), yy, h + 5);
      ctx.beginPath(); ctx.arc(px, py - 8, 7 + 4 * ph, -Math.PI * 0.9, Math.PI * 0.3);
      ctx.strokeStyle = withAlpha('#fbbf24', 0.35 + 0.5 * ph); ctx.lineWidth = 1.8; ctx.stroke();
    }
  }
  // besleme noktası
  const [fx, fy] = iso(70, 120, h + 5);
  glowDot(ctx, fx, fy, 4.6, '#fb7185', 10, 1);
  line(ctx, fx, fy, fx + 10, fy + 44, { color: withAlpha('#fb7185', 0.6), lw: 1.6, dash: [3, 3] });
  text(ctx, 'besleme', fx + 16, fy + 52, { size: 9.6, family: 'mono', color: '#fb7185' });
  // ölçü etiketleri
  const [lx1, ly1] = iso(20, 164, h + 5), [lx2, ly2] = iso(200, 164, h + 5);
  line(ctx, lx1, ly1, lx2, ly2, { color: '#fff', lw: 1.2 });
  text(ctx, 'W ≈ 3,8 cm', (lx1 + lx2) / 2, ly2 + 20, { size: 10.6, family: 'mono', weight: 600, color: '#f7fafe', align: 'center' });
  const [dx1, dy1] = iso(-8, 22, h + 5), [dx2, dy2] = iso(-8, 148, h + 5);
  line(ctx, dx1, dy1, dx2, dy2, { color: '#fff', lw: 1.2 });
  text(ctx, 'L ≈ 2,92 cm', dx1 - 14, (dy1 + dy2) / 2, { size: 10.6, family: 'mono', weight: 600, color: '#f7fafe', align: 'right' });
  // sağ taraf formüller
  const tx = P.x + 420;
  text(ctx, 'L ≈ 0,49 · λ₀ / √εr', tx, P.y + 92, { size: 15, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'W ≈ (λ₀/2) · √(2/(εr+1))', tx, P.y + 122, { size: 13, family: 'mono', color: 'rgba(214,228,247,0.82)' });
  text(ctx, 'f = 2,4 GHz · εr = 4,4 · h = 1,6 mm', tx, P.y + 156, { size: 11, family: 'mono', color: withAlpha(a, 0.85) });
  const vals = [['λ₀', '12,50 cm'], ['λd = λ₀/√εr', '5,96 cm'], ['Kazanç', '≈ 6 dBi'], ['HPBW', '≈ 80°'], ['Bant', '≈ %2–5']];
  vals.forEach(([k, v], i) => {
    const yy = P.y + 196 + i * 28;
    text(ctx, k, tx, yy, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, P.x + P.w - 24, yy, { size: 11.8, family: 'mono', weight: 600, color: i === 2 ? '#fbbf24' : '#f4f8fd', align: 'right' });
  });
  // fringing notu
  text(ctx, 'Kenar alanları etkin boyu uzatır; L biraz kısaltılır.', P.x + 24, P.y + P.h - 22, { size: 10.8, family: 'body', weight: 500, color: 'rgba(212,226,246,0.68)' });

  // Sağ üst: polar desen
  const R = { x: 880, y: 212, w: 640, h: 270 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'YAMA DESENİ  ·  GENİŞ HÜZME (≈ 80°)', R.x + 20, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
  drawPolarPattern(ctx, R.x + 150, R.y + 152, 98, (d) => Math.max(-40, -3 * Math.pow(d / 40, 2)), { color: a, color2: b, range: 40, rings: [0, -10, -20, -30], stepDeg: 2, lw: 2.4 });
  text(ctx, 'Tek yama: 5–8 dBi', R.x + 310, R.y + 76, { size: 14, family: 'mono', weight: 600, color: '#fbbf24' });
  text(ctx, '2×2 dizi: +6 dB → ≈ 12 dBi', R.x + 310, R.y + 106, { size: 12.5, family: 'mono', color: a });
  text(ctx, '4×4 dizi: +12 dB → ≈ 18 dBi', R.x + 310, R.y + 134, { size: 12.5, family: 'mono', color: b });
  text(ctx, 'Dizide eleman aralığı ≈ λ/2; besleme ağı kayıp ve desen bozulması ekler.', R.x + 310, R.y + 170, { size: 10.8, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)', maxWidth: 310 });
  text(ctx, 'Köşe kesme / çift besleme → dairesel polarizasyon (GPS, GNSS)', R.x + 310, R.y + 218, { size: 10.4, family: 'mono', color: withAlpha('#34d399', 0.85), maxWidth: 310 });

  // Sağ alt: foto + array mini
  photoWithCredit(ctx, 'img/history/patch.webp', 880, 500, 310, 232, 'Serge Nueffer · CC BY-SA 3.0', {
    accent: a, t, alignY: 0.5, kenBurns: 0.045, badge: '2,4 GHz YAMA', caption: 'Ölçülmüş yama anten',
  });
  const A = { x: 1210, y: 500, w: 310, h: 232 };
  panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 18 });
  text(ctx, '2×2 YAMA DİZİSİ', A.x + 18, A.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.7 });
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
    const px = A.x + 66 + c * 92, py = A.y + 70 + r * 68;
    const ph = 0.5 + 0.5 * Math.sin(t * 2.4 + r + c * 1.2);
    roundRect(ctx, px, py, 64, 46, 6); ctx.fillStyle = D.mix('#12233d', a, 0.2 + 0.25 * ph); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5 + 0.3 * ph); ctx.lineWidth = 1.6; ctx.stroke();
    // besleme ağı çizgileri
    line(ctx, px + 32, py + 46, px + 32, A.y + 206, { color: 'rgba(226,238,254,0.22)', lw: 1.4 });
    line(ctx, px + 32, A.y + 206, A.x + 155, A.y + 206, { color: 'rgba(226,238,254,0.28)', lw: 1.4 });
  }
  text(ctx, '+6 dB kazanç · yarım güç hüzmesi yarıya iner', A.x + 18, A.y + 224, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  void u;
}

// ===========================================================================
// SAHNE 3 — Horn, Reflektör ve Lens Antenler
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Horn, Reflektör ve Lens Antenler', '1,2 m çanak, 12 GHz, η = 0,65 → G = η(πD/λ)² = 41,7 dBi, HPBW ≈ 1,5°. Besleme yanlış yerdeyse kazanç düşer.');
  // Sol: çanak ışın diyagramı
  const P = { x: 80, y: 212, w: 760, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'PARABOLİK REFLEKTÖR  ·  ODAK VE YANSIMA', P.x + 24, P.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  // çanak: parabol kolu (x = y²/(4f)) solda; ağız sağa bakar
  const vx = P.x + 190, vy = P.y + 188, ap = 122; // yarı açıklık (px)
  const parabola = (yy) => vx + (yy * yy) / 500; // yy -ap..ap → x 0..~59
  ctx.beginPath();
  for (let k = 0; k <= 80; k++) { const yy = lerp(-ap, ap, k / 80); const px = parabola(yy); if (k === 0) ctx.moveTo(px, vy + yy); else ctx.lineTo(px, vy + yy); }
  ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 4; ctx.stroke();
  // odak
  const focusX = vx + 125, fy = vy;
  tag(ctx, focusX + 62, fy - 34, 'besleme (horn)', { color: '#07101a', bg: '#fbbf24', size: 10, weight: 700, upper: false, padX: 7, padY: 3.5 });
  roundRect(ctx, focusX - 8, fy - 12, 26, 24, 5); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.stroke();
  // ışınlar: odaktan çanağa, sonra paralel sağa
  const rayYs = [-96, -48, 0, 48, 96];
  rayYs.forEach((ry, i) => {
    // çanak noktası
    const cxr = parabola(ry), cyr = vy + ry;
    // odak → çanak
    line(ctx, focusX, fy, cxr, cyr, { color: withAlpha('#fbbf24', 0.42), lw: 1.6 });
    // çanak → sağ (paralel)
    const grad = ctx.createLinearGradient(cxr, cyr, P.x + P.w - 30, cyr);
    grad.addColorStop(0, withAlpha(a, 0.6)); grad.addColorStop(1, withAlpha(a, 0.05));
    ctx.save(); ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cxr, cyr); ctx.lineTo(P.x + P.w - 30, cyr); ctx.stroke(); ctx.restore();
    // hareketli foton noktaları
    const s = mod(t * 0.5 + i * 0.17, 1);
    if (s < 0.45) { const e = s / 0.45; glowDot(ctx, lerp(focusX, cxr, e), lerp(fy, cyr, e), 2.6, '#fbbf24', 8, 0.9); }
    else { const e = (s - 0.45) / 0.55; glowDot(ctx, lerp(cxr, P.x + P.w - 30, e), cyr, 2.6, a, 8, 0.9); }
  });
  // düzlem dalga cepheleri
  for (let k = 0; k < 4; k++) {
    const px = P.x + 380 + mod(t * 70 + k * 64, 280);
    line(ctx, px, vy - ap + 10, px, vy + ap - 10, { color: withAlpha(b, 0.24), lw: 1.6 });
  }
  // D ve f/D etiketleri
  line(ctx, parabola(ap) + 20, vy - ap, parabola(ap) + 20, vy + ap, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  text(ctx, 'D = 1,2 m', parabola(ap) + 28, vy - ap + 16, { size: 10.6, family: 'mono', weight: 600, color: '#f7fafe' });
  text(ctx, 'f/D ≈ 0,4', vx + 70, vy + ap + 26, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.66)' });
  text(ctx, 'Raylar odakta toplanır, çanaktan paralel düzlem dalga olarak çıkar.', P.x + 24, P.y + P.h - 22, { size: 10.8, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)' });

  // Sağ üst: foto
  photoWithCredit(ctx, 'img/history/dish.webp', 860, 212, 660, 258, 'Richard Bartz · CC BY-SA 2.5', {
    accent: a, t, alignY: 0.45, kenBurns: 0.045, badge: 'ERDFUNKSTELLE RAISTING', caption: 'Büyük çanak uydu yer istasyonu',
  });

  // Sağ alt: hesaplar
  const R = { x: 860, y: 488, w: 660, h: 244 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'KAZANÇ VE HÜZME', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  text(ctx, 'G = η · (πD / λ)²', R.x + 24, R.y + 72, { size: 21, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'D = 1,2 m · f = 12 GHz → λ = 2,5 cm · η = 0,65', R.x + 24, R.y + 102, { size: 11.8, family: 'mono', color: 'rgba(214,228,247,0.78)' });
  const outs = [
    ['πD/λ', fmt((Math.PI * 1.2) / 0.025, 1)],
    ['G', `${fmt(dishGainDbi(1.2, 12e9, 0.65), 1)} dBi`],
    ['HPBW ≈ 70λ/D', `${fmt(parabolHpbwDeg(1.2, 12e9), 2)}°`],
  ];
  outs.forEach(([k, v], i) => {
    const bx = R.x + 24 + i * 206, by = R.y + 140;
    panel(ctx, bx, by, 194, 74, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    text(ctx, k, bx + 12, by + 22, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    text(ctx, v, bx + 12, by + 52, { size: 19, family: 'mono', weight: 600, color: i === 1 ? '#fbbf24' : '#f6f9fe' });
  });
  text(ctx, 'Cassegrain / ofset: besleme gölgelemez; horn + lens geniş bantta aydınlatmayı düzgünleştirir.', R.x + 24, R.y + R.h - 16, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sol alt: kartlar
  const cards = [
    ['HORN', 'Dalga kılavuzu ağzı açılır; alan yumuşakça serbest uzaya uyumlanır. Geniş bant, orta kazanç, ölçüm standardı.', '#fbbf24'],
    ['REFLEKTÖR', 'Küçük D: geniş hüzme; büyük D/λ: çok yüksek kazanç. Taşma (spillover) ve kenar zayıflaması ödünleşir.', a],
    ['LENS', 'Dielektrik mercek kırılmayla dalgayı odaklar; milimetre dalgada besleme gölgelemesini azaltır.', b],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 80 + i * 256, y = 578, w = 244, h = 154;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 15 });
    roundRect(ctx, x + 16, y + 16, 4, 24, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 28, y + 33, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.5 });
    D.paragraph(ctx, sub, x + 16, y + 62, w - 32, { size: 11.2, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.46, maxLines: 5 });
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Helisel, Spiral ve Geniş Bant Antenler
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Helisel, Spiral ve Geniş Bant Antenler', 'Eksenel mod helisel anten: çevre ≈ λ, adım ≈ λ/4; dairesel polarizasyon, oktavlık bant, 10–15 dBi kazanç.');
  // Sol üst: helisel anten çizimi
  const P = { x: 80, y: 212, w: 760, h: 238 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'HELİSEL ANTEN  ·  EKSENEL MOD', P.x + 22, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const hx = P.x + 170, base = P.y + 196, turns = 4.5, turnH = 30, rad = 36;
  // zemin düzlemi
  line(ctx, hx - 68, base + 8, hx + 68, base + 8, { color: 'rgba(226,238,254,0.55)', lw: 4 });
  for (let k = -4; k <= 4; k++) line(ctx, hx + k * 15, base + 10, hx + k * 15 - 8, base + 20, { color: 'rgba(226,238,254,0.35)', lw: 1.4 });
  // sarmal (sinüs projeksiyonu)
  ctx.beginPath();
  for (let k = 0; k <= 180; k++) {
    const uu = k / 180, ang = uu * turns * TAU, yy = base - uu * turns * turnH;
    const px = hx + Math.cos(ang) * rad, py = yy + Math.sin(ang) * rad * 0.28;
    if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.stroke();
  // sarmal üzerinde akan dalga noktaları
  for (let i = 0; i < 4; i++) {
    const uu = mod(t * 0.22 + i / 4, 1), ang = uu * turns * TAU, yy = base - uu * turns * turnH;
    glowDot(ctx, hx + Math.cos(ang) * rad, yy + Math.sin(ang) * rad * 0.28, 3.6, '#fff', 10, 0.9);
  }
  // dairesel polarizasyon vektörü üstte
  const ty = base - turns * turnH - 14;
  for (let k = 0; k < 3; k++) {
    const e = mod(t * 0.8 + k / 3, 1);
    line(ctx, hx, ty, hx + Math.cos(TAU * e) * 26, ty - 12 + Math.sin(TAU * e) * 10, { color: withAlpha(b, (1 - e) * 0.7), lw: 2 });
  }
  glowDot(ctx, hx + Math.cos(t * 3) * 26, ty - 12 + Math.sin(t * 3) * 10, 4, b, 10, 1);
  // etiketler
  text(ctx, 'C ≈ λ', hx + 66, base - 50, { size: 11.5, family: 'mono', weight: 600, color: '#fbbf24' });
  text(ctx, 'S ≈ λ/4', hx + 66, base - 100, { size: 11.5, family: 'mono', weight: 600, color: '#fbbf24' });
  text(ctx, 'zemin düzlemi', hx, base + 36, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });
  const notes = [['Kazanç', '10 – 15 dBi'], ['Polarizasyon', 'dairesel (RH/LH)'], ['Bant', '≈ 1 oktav'], ['Kullanım', 'uydu · telemetri · GPS']];
  notes.forEach(([k, v], i) => {
    const yy = P.y + 78 + i * 34, nx = P.x + 330;
    text(ctx, k, nx, yy, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, P.x + P.w - 24, yy, { size: 12.4, family: 'mono', weight: 600, color: i === 1 ? b : '#f5f9fe', align: 'right' });
    if (i < 3) line(ctx, nx, yy + 12, P.x + P.w - 24, yy + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });

  // Sağ üst: foto
  photoWithCredit(ctx, 'img/history/helical.webp', 860, 212, 660, 238, 'Kingbastard · CC BY-SA 3.0', {
    accent: b, t, alignY: 0.42, kenBurns: 0.05, badge: 'HELİSEL DİZİ', caption: 'Çatıda helisel anten dizisi',
  });

  // Alt: 4 anten ailesi kartları
  const fam = [
    { n: 'HELİSEL', bw: '1 oktav', col: '#fbbf24', d: 'Eksenel mod: C≈λ, S≈λ/4; dairesel polarizasyon.' },
    { n: 'LOG-PERİYODİK', bw: '10:1', col: a, d: 'Ölçeklenen dipol elemanları; geniş bant, orta kazanç, EMC ölçümü.' },
    { n: 'SPİRAL', bw: '> 10:1', col: b, d: 'Düzlemsel sarmal; çok geniş bantta dairesel polarizasyon.' },
    { n: 'VİVALDİ', bw: '> 10:1', col: '#34d399', d: 'Üstel açılan yarık; yönlü, düzlemsel, UWB ve radar.' },
  ];
  fam.forEach((f, i) => {
    const x = 80 + i * 364, y = 468, w = 348, h = 264;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', f.col, 0.055), stroke: withAlpha(f.col, 0.22), r: 18 });
    roundRect(ctx, x + 18, y + 18, 4, 26, 2); ctx.fillStyle = f.col; ctx.fill();
    text(ctx, f.n, x + 32, y + 36, { size: 12, family: 'mono', weight: 700, color: f.col, ls: 0.6 });
    // mini çizim
    const cx = x + w / 2, cy = y + 108;
    if (i === 0) {
      ctx.beginPath(); for (let k = 0; k <= 70; k++) { const uu = k / 70; const px = cx + Math.cos(uu * 4 * TAU) * 34; const py = cy + 30 - uu * 62 + Math.sin(uu * 4 * TAU) * 9; if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.strokeStyle = f.col; ctx.lineWidth = 2.2; ctx.stroke();
      line(ctx, cx - 48, cy + 36, cx + 48, cy + 36, { color: 'rgba(226,238,254,0.5)', lw: 2.4 });
    } else if (i === 1) {
      line(ctx, cx - 78, cy + 26, cx + 78, cy + 26, { color: 'rgba(226,238,254,0.45)', lw: 2 });
      for (let k = 0; k < 6; k++) { const ww2 = 18 + k * 9; const px = lerp(cx - 68, cx + 68, k / 5); line(ctx, px, cy - 26 + k * 6, px, cy + 26, { color: withAlpha(f.col, 0.55 + k * 0.07), lw: 2 }); void ww2; }
    } else if (i === 2) {
      ctx.beginPath();
      for (let k = 0; k <= 100; k++) { const ang = k / 100 * 3.2 * TAU, rr = 4 + (k / 100) * 42; const px = cx + Math.cos(ang + t * 0.6) * rr, py = cy - 4 + Math.sin(ang + t * 0.6) * rr * 0.8; if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.strokeStyle = f.col; ctx.lineWidth = 2; ctx.stroke();
    } else {
      // vivaldi yarık
      ctx.beginPath(); ctx.moveTo(cx - 66, cy - 6); ctx.lineTo(cx - 30, cy - 10);
      ctx.quadraticCurveTo(cx + 20, cy - 24, cx + 68, cy - 46);
      ctx.moveTo(cx - 66, cy + 6); ctx.lineTo(cx - 30, cy + 10);
      ctx.quadraticCurveTo(cx + 20, cy + 24, cx + 68, cy + 46);
      ctx.strokeStyle = f.col; ctx.lineWidth = 2.4; ctx.stroke();
      const pw = mod(t * 0.7, 1);
      glowDot(ctx, cx - 20 + pw * 80, cy - 10 - pw * 28, 3.2, '#fff', 8, 0.8);
    }
    // bant genişliği barı
    text(ctx, 'bant genişliği', x + 20, y + 172, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.52)' });
    text(ctx, f.bw, x + w - 20, y + 172, { size: 11.4, family: 'mono', weight: 600, color: f.col, align: 'right' });
    roundRect(ctx, x + 20, y + 184, w - 40, 7, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const frac = i === 0 ? 0.32 : i === 1 ? 0.72 : 0.92;
    roundRect(ctx, x + 20, y + 184, (w - 40) * frac, 7, 4); ctx.fillStyle = f.col; ctx.fill();
    D.paragraph(ctx, f.d, x + 20, y + 216, w - 40, { size: 11.2, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.42, maxLines: 3 });
  });
  void u;
}

// ===========================================================================
// SAHNE 5 — Fazlı Diziler ve AESA
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Fazlı Diziler ve AESA', 'Her elemanda kendi T/R modülü: hüzme mikrosaniyeler içinde taranır, çoklu hüzme ve adaptif sıfırlar mümkün olur.');
  const steer = 48 * Math.sin(t * 0.38);
  const N = 16, d = 0.5;
  const pat = (deg) => Math.min(0, arrayPatternDb(N, d, deg, steer));
  // Sol üst: AESA paneli
  const P = { x: 80, y: 212, w: 820, h: 268 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'AKTİF TARAMALI DİZİ (AESA)  ·  8×8 T/R MODÜLÜ', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  text(ctx, `hüzme yönü ${steer >= 0 ? '+' : '−'}${fmt(Math.abs(steer), 0)}°`, P.x + P.w - 24, P.y + 30, { size: 12.5, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });
  const gx0 = P.x + 104, gy0 = P.y + 58, cell = 18, gap = 4;
  const sr = Math.sin((steer * Math.PI) / 180);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const px = gx0 + c * (cell + gap), py = gy0 + r * (cell + gap);
    const phase = (c - 3.5) * sr * 0.5;
    const glow = 0.5 + 0.5 * Math.sin(t * 3 + phase * 4 + r * 0.2);
    roundRect(ctx, px, py, cell, cell, 4);
    ctx.fillStyle = D.mix('#12223b', a, 0.12 + 0.35 * glow); ctx.fill();
    ctx.strokeStyle = withAlpha(a, 0.25 + 0.35 * glow); ctx.lineWidth = 1; ctx.stroke();
  }
  // hüzme oku panelden sağa
  const bx = gx0 + 8 * (cell + gap) + 24, by = gy0 + 4 * (cell + gap);
  const ang = (steer * Math.PI) / 180;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(ang);
  const beamGrad = ctx.createLinearGradient(0, 0, 210, 0);
  beamGrad.addColorStop(0, withAlpha('#fbbf24', 0.65)); beamGrad.addColorStop(1, withAlpha('#fbbf24', 0));
  ctx.fillStyle = beamGrad; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(210, -26); ctx.lineTo(210, 26); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
  arrow(ctx, 10, 0, 206, 0, { color: withAlpha('#fbbf24', 0.7), lw: 2, head: 9 });
  ctx.restore();
  // faz kayması gradyan çubuğu
  text(ctx, 'faz kaydırıcılar: doğrusal faz rampası → hüzme yönü', P.x + 24, P.y + P.h - 22, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  text(ctx, 'Δφ = −kd sinφ₀', P.x + P.w - 24, P.y + P.h - 22, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(a, 0.85), align: 'right' });

  // Sol alt: polar desen (16 eleman)
  const S = { x: 80, y: 498, w: 820, h: 234 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, '16 ELEMANLI DOĞRUSAL DİZİ KESİTİ', S.x + 24, S.y + 28, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
  drawPolarPattern(ctx, S.x + 240, S.y + 118, 84, pat, { color: a, color2: b, range: 40, rings: [0, -10, -20], stepDeg: 1, lw: 2.2, labelEvery: 45, ringLabels: false });
  const rows = [
    ['Tarama', `${steer >= 0 ? '+' : '−'}${fmt(Math.abs(steer), 1)}°`],
    ['HPBW', `${fmt(arrayHpbwDeg(N, d, steer), 1)}°`],
    ['Dizi kazancı', `${fmt(10 * Math.log10(N), 2)} dB`],
    ['Izgara lobu sınırı', `d ≤ ${fmt(gratingLobeLimitD(steer), 2)} λ`],
  ];
  rows.forEach(([k, v], i) => {
    const yy = S.y + 58 + i * 42;
    text(ctx, k, S.x + 420, yy, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, S.x + S.w - 24, yy, { size: 14, family: 'mono', weight: 600, color: i === 0 ? '#fbbf24' : '#f5f9fe', align: 'right' });
  });

  // Sağ: foto + kartlar
  photoWithCredit(ctx, 'img/history/radar-antenna.webp', 920, 212, 600, 232, 'US Army · Public domain', {
    accent: a, t, alignY: 0.45, kenBurns: 0.045, badge: 'RADAR ANTENİ', caption: 'Modern AESA’lar düzlemsel T/R modül dizileridir',
  });
  const R = { x: 920, y: 462, w: 600, h: 270 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'PASİF DİZİ → AESA', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const cols = [
    ['PASİF FAZLI DİZİ', ['Tek merkezi PA + dağıtım ağı', 'Her elemanda faz kaydırıcı', 'Kayıp yüksek, esneklik sınırlı'], '#94a3b8'],
    ['AKTİF AESA', ['Her elemanda T/R modülü', 'GaN/GaAs yüksek güç + düşük NF', 'Çoklu hüzme, adaptif sıfır, LPI'], a],
  ];
  cols.forEach(([ti, items, col], k) => {
    const bx = R.x + 24 + k * 282;
    panel(ctx, bx, R.y + 50, 268, 152, { fill: D.mix('#08101d', col, 0.06), stroke: withAlpha(col, 0.24), r: 13 });
    text(ctx, ti, bx + 14, R.y + 74, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.4 });
    items.forEach((s, j) => {
      circle(ctx, bx + 20, R.y + 98 + j * 28, 2.5, { fill: col });
      text(ctx, s, bx + 30, R.y + 102 + j * 28, { size: 10.6, family: 'body', weight: 500, color: 'rgba(218,232,248,0.8)', maxWidth: 224 });
    });
  });
  text(ctx, 'Bedeli: eleman başına maliyet, güç dağıtımı, ciddi ısı yönetimi ve kalibrasyon.', R.x + 24, R.y + R.h - 22, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  void u; void ep; void gammaOfZ; void C0;
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
