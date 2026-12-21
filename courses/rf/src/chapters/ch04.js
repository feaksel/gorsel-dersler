// Bölüm 04 — S-Parametreleri ve Ağ Analizi (4 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, photoWithCredit, responseCurve,
} from './rf-common.js';
import { resonatorResponseDb, gammaOfVswr, returnLossDb, vswrOfGamma } from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — İki Kapılı Ağ ve S-Parametreleri
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('İki Kapılı Ağ ve S-Parametreleri', 'Yüksek frekansta açık/kısa devre güvenilmez. Kapılar 50 Ω ile sonlanır; gelen ve yansıyan güç dalgaları ölçülür.');
  const s11 = -16, s21 = -1.2, s22 = -18;
  const g11 = Math.pow(10, s11 / 20), g21 = Math.pow(10, s21 / 20), g22 = Math.pow(10, s22 / 20);
  // Sol üst: iki kapılı ağ
  const P = { x: 80, y: 212, w: 920, h: 388 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'İKİ KAPILI AĞ  ·  b = S · a', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const cy = P.y + 196;
  // port 1 ve port 2
  const p1x = P.x + 96, d1 = P.x + 300, d2 = P.x + 620, p2x = P.x + 824;
  // DUT kutusu
  roundRect(ctx, d1, cy - 96, d2 - d1, 192, 18); ctx.fillStyle = D.mix('#0b1424', b, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'İKİ KAPILI AĞ', (d1 + d2) / 2, cy - 30, { size: 18, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
  text(ctx, 'S matrisi', (d1 + d2) / 2, cy, { size: 13, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, 'S₁₁ · S₁₂ · S₂₁ · S₂₂', (d1 + d2) / 2, cy + 28, { size: 13, family: 'mono', color: 'rgba(214,228,247,0.75)', align: 'center' });
  // port 1 hattı ve port 2
  line(ctx, p1x, cy, d1, cy, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, d2, cy, p2x, cy, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  circle(ctx, p1x, cy, 7, { fill: a }); circle(ctx, p2x, cy, 7, { fill: '#34d399' });
  text(ctx, 'KAPI 1', p1x, cy + 78, { size: 10.8, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, 'KAPI 2', p2x, cy + 78, { size: 10.8, family: 'mono', weight: 600, color: '#34d399', align: 'center' });
  // 50Ω sonlandırmalar
  roundRect(ctx, p2x - 24, cy + 26, 48, 30, 8); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(52,211,153,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, '50 Ω', p2x, cy + 45, { size: 10, family: 'mono', weight: 600, color: '#34d399', align: 'center' });
  text(ctx, 'a₂ = 0', p2x - 58, cy - 34, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)', align: 'center' });
  // a1 ileri giden dalga (üstte)
  const ax0 = p1x + 10, ax1 = d1 - 6;
  arrow(ctx, ax0, cy - 28, ax1, cy - 28, { color: a, lw: 2.6, head: 10 });
  flowDots(ctx, (s) => [lerp(ax0, ax1, s), cy - 28], t, { count: 4, speed: 0.4, size: 3.8, color: a, tail: 2 });
  text(ctx, 'a₁  gelen', (ax0 + ax1) / 2, cy - 44, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  // b1 yansıyan (altta)
  arrow(ctx, d1 - 6, cy + 28, ax0, cy + 28, { color: '#fb7185', lw: 2.2, head: 9, alpha: 0.35 + 0.55 * g11 * 4 });
  flowDots(ctx, (s) => [lerp(d1 - 6, ax0, s), cy + 28], t, { count: 3, speed: 0.34, size: 2.6, color: '#fb7185', alpha: 0.4 + 0.6 * g11 * 4, tail: 2, offset: 0.3 });
  text(ctx, `b₁  yansıyan  |S₁₁| = ${fmt(g11, 3)}`, (ax0 + ax1) / 2, cy + 46, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185', align: 'center' });
  // b2 iletilen (sağ üst)
  const bx0 = d2 + 6, bx1 = p2x - 10;
  arrow(ctx, bx0, cy - 28, bx1, cy - 28, { color: '#34d399', lw: 2.6, head: 10, alpha: 0.3 + 0.7 * g21 });
  flowDots(ctx, (s) => [lerp(bx0, bx1, s), cy - 28], t, { count: 4, speed: 0.38, size: 3.6, color: '#34d399', alpha: 0.3 + 0.7 * g21, tail: 2 });
  text(ctx, `b₂  iletilen  |S₂₁| = ${fmt(g21, 3)}`, (bx0 + bx1) / 2, cy - 44, { size: 10.5, family: 'mono', weight: 600, color: '#34d399', align: 'center' });
  // formül kutusu içeride alt
  text(ctx, 'S₁₁ = b₁/a₁ |ₐ₂₌₀     S₂₁ = b₂/a₁ |ₐ₂₌₀', P.x + 24, P.y + P.h - 26, { size: 12.5, family: 'mono', color: 'rgba(214,228,247,0.78)' });
  text(ctx, 'Karşılıklı pasif ağ: S₁₂ = S₂₁   ·   Kayıpsız ağ: S†S = I', P.x + P.w - 24, P.y + P.h - 26, { size: 12, family: 'mono', color: withAlpha(b, 0.85), align: 'right' });

  // Sol alt: neden S?
  const cards = [
    ['NEDEN Z/Y DEĞİL?', 'Açık/kısa devre ölçümü yüksek frekansta osilasyona ve parazitik etkiye yol açar; S ölçümü 50 Ω’da yapılır.', '#fb7185'],
    ['KARMAŞIK ORAN', 'S parametreleri genlik ve fazı birlikte taşır: VNA ekranında log-mag, faz ve Smith izi olarak okunur.', a],
    ['ÖRNEK FİLTRE', 'S₁₁ = −16 dB → |Γ| = 0,158 · S₂₁ = −1,2 dB → iletim 0,871 · S₂₂ = −18 dB', '#34d399'],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 80 + i * 312, y = 620, w = 296, h = 100;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 15 });
    text(ctx, ti, x + 16, y + 26, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.5 });
    D.paragraph(ctx, sub, x + 16, y + 46, w - 32, { size: 10.8, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.42, maxLines: 4 });
  });

  // Sağ: foto + okumalar
  photoWithCredit(ctx, 'img/history/vna.webp', 1020, 212, 500, 280, 'Rohde & Schwarz · CC BY 3.0', {
    accent: a, t, alignY: 0.45, kenBurns: 0.04, badge: 'VEKTÖR AĞ ANALİZÖRÜ', caption: 'ZVA40 — S parametrelerini genlik + faz ölçer',
  });
  const R = { x: 1020, y: 508, w: 500, h: 212 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 18 });
  text(ctx, 'ÖRNEK ÖLÇÜM  ·  2,4 GHz BANT GEÇİREN', R.x + 20, R.y + 30, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const rows = [
    ['S₁₁', '−16,0 dB', `|Γ| = ${fmt(g11, 3)} · RL = 16 dB`, '#fb7185'],
    ['S₂₁', '−1,2 dB', `|S₂₁| = ${fmt(g21, 3)} · geçen güç %${fmt(g21 * g21 * 100, 1)}`, '#34d399'],
    ['S₂₂', '−18,0 dB', `|Γ₂| = ${fmt(g22, 3)} · çıkış uyumu`, a],
  ];
  rows.forEach(([k, v, sub, col], i) => {
    const yy = R.y + 58 + i * 46;
    text(ctx, k, R.x + 20, yy + 12, { size: 12, family: 'mono', weight: 700, color: col });
    text(ctx, v, R.x + 76, yy + 12, { size: 14, family: 'mono', weight: 600, color: '#f6f9fe' });
    text(ctx, sub, R.x + 176, yy + 12, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.68)', maxWidth: R.w - 196 });
    line(ctx, R.x + 20, yy + 24, R.x + R.w - 20, yy + 24, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  void u; void s22;
}

// ===========================================================================
// SAHNE 2 — dB, Kayıp, Kazanç ve 50 Ω Referansı
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('dB, Kayıp, Kazanç ve 50 Ω Referansı', 'Desibel bir orandır: 10 dB = 10× güç, 3 dB ≈ 2× güç. dBm ise 1 mW’a göre mutlak güçtür.');
  const dbVal = lerp(30, -40, 0.5 - 0.5 * Math.cos(t * 0.3));
  const powRatio = Math.pow(10, dbVal / 10);
  const volRatio = Math.pow(10, dbVal / 20);
  // Sol panel: dB ölçeği
  const P = { x: 80, y: 212, w: 700, h: 508 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'DESİBEL ÖLÇEĞİ  ·  GÜÇ ORANI', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const sy0 = P.y + 84, sy1 = P.y + P.h - 78, sx = P.x + 90;
  const yOf = (db) => sy0 + ((30 - db) / 70) * (sy1 - sy0);
  line(ctx, sx, sy0, sx, sy1, { color: 'rgba(255,255,255,0.18)', lw: 2 });
  [30, 20, 10, 0, -3, -10, -20, -30, -40].forEach((db) => {
    const yy = yOf(db);
    line(ctx, sx - 10, yy, sx + 10, yy, { color: db === 0 ? '#fbbf24' : 'rgba(255,255,255,0.3)', lw: db === 0 ? 2 : 1.2 });
    text(ctx, db > 0 ? `+${db}` : String(db).replace('-', '−'), sx - 20, yy + 4, { size: 10.6, family: 'mono', weight: db === 0 || db === -3 ? 700 : 500, color: db === 0 ? '#fbbf24' : 'rgba(208,224,246,0.68)', align: 'right' });
    const ratio = Math.pow(10, db / 10);
    const rtxt = ratio >= 1 ? `×${fmt(ratio, ratio >= 100 ? 0 : ratio >= 10 ? 0 : 1)}` : `×${fmt(ratio, ratio >= 0.01 ? 3 : 4)}`;
    text(ctx, rtxt, sx + 24, yy + 4, { size: 10.4, family: 'mono', color: db === 0 ? '#fbbf24' : 'rgba(206,222,244,0.55)' });
  });
  // canlı cursor
  const cyy = yOf(dbVal);
  const ccol = dbVal >= 0 ? '#34d399' : '#fbbf24';
  roundRect(ctx, sx - 7, cyy - 10, 14, 20, 5); ctx.fillStyle = '#f7fafe'; ctx.fill();
  line(ctx, sx + 14, cyy, P.x + P.w - 30, cyy, { color: withAlpha(ccol, 0.45), lw: 1.4, dash: [4, 4] });
  // büyük okuma
  const rx = P.x + 300;
  text(ctx, 'dB', rx, P.y + 96, { size: 12, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 1.2 });
  text(ctx, `${dbVal >= 0 ? '+' : '−'}${fmt(Math.abs(dbVal), 1)} dB`, rx, P.y + 150, { size: 44, family: 'display', weight: 600, color: ccol, ls: -1 });
  text(ctx, 'güç oranı', rx, P.y + 206, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  text(ctx, `× ${fmt(powRatio, powRatio >= 10 ? 1 : powRatio >= 1 ? 2 : 3)}`, rx, P.y + 248, { size: 30, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'gerilim oranı (50 Ω)', rx, P.y + 296, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  text(ctx, `× ${fmt(volRatio, volRatio >= 10 ? 1 : volRatio >= 1 ? 2 : 3)}`, rx, P.y + 334, { size: 24, family: 'mono', weight: 600, color: withAlpha(b, 0.9) });
  // dBm notu
  panel(ctx, P.x + 24, P.y + P.h - 58, P.w - 48, 42, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  text(ctx, '0 dBm = 1 mW   ·   +30 dBm = 1 W   ·   −30 dBm = 1 µW   ·   −90 dBm = 1 pW', P.x + P.w / 2, P.y + P.h - 32, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.78)', align: 'center' });

  // Sağ üst: formüller & örnek
  const F = { x: 800, y: 212, w: 720, h: 250 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'KAYIP, KAZANÇ VE DÖNÜŞ KAYBI', F.x + 24, F.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.0 });
  text(ctx, 'Güç:  dB = 10 log₁₀(P₂/P₁)      Gerilim:  dB = 20 log₁₀(V₂/V₁)', F.x + 24, F.y + 72, { size: 15, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'Ekleme kaybı IL = −20 log|S₂₁|   ·   Dönüş kaybı RL = −20 log|S₁₁|', F.x + 24, F.y + 104, { size: 12.6, family: 'mono', color: 'rgba(214,228,247,0.8)' });
  const ex = [
    ['S₁₁ = −16 dB', '|Γ| = 0,158 → VSWR 1,38', '#fb7185'],
    ['S₂₁ = −2,5 dB', `geçen güç %${fmt(Math.pow(10, -2.5 / 10) * 100, 1)}`, '#34d399'],
    ['Kazanç +22 dB', `0 dBm → +22 dBm = ${fmt(10 * Math.pow(10, 2.2), 1)} mW`, '#fbbf24'],
  ];
  ex.forEach(([k, v, col], i) => {
    const bx = F.x + 24 + i * 226, by = F.y + 132, w = 214, h = 96;
    panel(ctx, bx, by, w, h, { fill: D.mix('#08101d', col, 0.07), stroke: withAlpha(col, 0.26), r: 13 });
    text(ctx, k, bx + 14, by + 28, { size: 12.5, family: 'mono', weight: 700, color: col });
    text(ctx, v, bx + 14, by + 60, { size: 12.2, family: 'mono', weight: 600, color: '#f5f9fe', maxWidth: w - 28 });
  });

  // Sağ alt: filtre S21 eğrisi
  const G = { x: 800, y: 482, w: 720, h: 238 };
  panel(ctx, G.x, G.y, G.w, G.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'S₂₁ LOG-MAG  ·  BANT GEÇİREN FİLTRE (f₀ = 2,4 GHz, Q = 60)', G.x + 24, G.y + 30, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.4 });
  const gx0 = G.x + 64, gx1 = G.x + G.w - 30, gy0 = G.y + 54, gy1 = G.y + G.h - 36;
  const fcx = mod(t, 9) / 9;
  const ff = lerp(2.0, 2.8, fcx);
  const px = (f) => gx0 + ((f - 2.0) / 0.8) * (gx1 - gx0);
  const py = (db) => gy0 + clamp(-db / 40, 0, 1) * (gy1 - gy0);
  for (let db = 0; db >= -40; db -= 10) {
    line(ctx, gx0, py(db), gx1, py(db), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, db === 0 ? '0' : `−${Math.abs(db)}`, gx0 - 10, py(db) + 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  }
  [2.0, 2.2, 2.4, 2.6, 2.8].forEach((f) => {
    line(ctx, px(f), gy0, px(f), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, fmt(f, 1), px(f), gy1 + 18, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  });
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const f = lerp(2.0, 2.8, i / 220);
    const db = resonatorResponseDb(f, 2.4, 60, 1.2);
    const qx = px(f), qy = py(db);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.8; ctx.shadowColor = '#34d399'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
  const dbCur = resonatorResponseDb(ff, 2.4, 60, 1.2);
  line(ctx, px(ff), gy0, px(ff), gy1, { color: 'rgba(255,255,255,0.45)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, px(ff), py(dbCur), 5, a, 14, 1);
  tag(ctx, clamp(px(ff) + 10, gx0, gx1 - 182), gy0 + 28, `${fmt(ff, 2)} GHz · S₂₁ ${fmt(dbCur, 2)} dB`, { color: '#07101a', bg: a, size: 10.2, weight: 700, upper: false, padX: 8, padY: 4 });
  void u; void gammaOfVswr; void returnLossDb; void vswrOfGamma; void responseCurve;
}

// ===========================================================================
// SAHNE 3 — VNA Mimarisi ve SOLT Kalibrasyonu
// ===========================================================================
const CAL_STEPS = [
  { k: 'OPEN', l: 'Açık devre', d: 'Γ ≈ +1' },
  { k: 'SHORT', l: 'Kısa devre', d: 'Γ ≈ −1' },
  { k: 'LOAD', l: '50 Ω yük', d: 'Γ ≈ 0' },
  { k: 'THRU', l: 'Geçiş', d: 'S₂₁ ≈ 1' },
];

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('VNA Mimarisi ve SOLT Kalibrasyonu', 'Kaynak, yönlü kuplörler ve alıcılar gelen/yansıyan dalgaların karmaşık oranını ölçer; SOLT hataları düzeltir.');
  // Sol üst: blok diyagram
  const P = { x: 80, y: 212, w: 880, h: 330 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'VEKTÖR AĞ ANALİZÖRÜ MİMARİSİ', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.0 });
  // bloklar
  const bx = [P.x + 30, P.x + 186, P.x + 356, P.x + 540, P.x + 706];
  const by = P.y + 150, bh = 78;
  const blocks = [
    ['KAYNAK', 'süpürmeli RF', a],
    ['YÖNLÜ KUPLÖR', 'gelen / yansıyan', '#fbbf24'],
    ['DUT', 'iki kapılı ağ', b],
    ['ALICI A/B', 'yansıyan + geçen', '#34d399'],
    ['İŞLEMCİ', 'oran → S(f)', '#f472b6'],
  ];
  blocks.forEach(([ti, sub, col], i) => {
    const act = mod(t * 0.2 - i * 0.1, 1) < 0.3;
    roundRect(ctx, bx[i], by, 138, bh, 13); ctx.fillStyle = act ? D.mix('#0b1424', col, 0.16) : 'rgba(9,15,27,0.8)'; ctx.fill();
    ctx.strokeStyle = withAlpha(col, act ? 0.8 : 0.35); ctx.lineWidth = act ? 2 : 1.4; ctx.stroke();
    text(ctx, ti, bx[i] + 69, by + 30, { size: 13.5, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
    text(ctx, sub, bx[i] + 69, by + 54, { size: 9.6, family: 'mono', color: withAlpha(col, 0.85), align: 'center' });
    if (i < blocks.length - 1) arrow(ctx, bx[i] + 140, by + bh / 2, bx[i + 1] - 4, by + bh / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.8, head: 7 });
  });
  // R alıcı referans dal
  roundRect(ctx, bx[1] + 20, by - 82, 138, 56, 11); ctx.fillStyle = 'rgba(9,15,27,0.85)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'ALICI R', bx[1] + 89, by - 58, { size: 12.5, family: 'display', weight: 600, color: a, align: 'center' });
  text(ctx, 'referans (gelen)', bx[1] + 89, by - 38, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });
  line(ctx, bx[1] + 50, by, bx[1] + 50, by - 26, { color: withAlpha(a, 0.55), lw: 1.6 });
  flowDots(ctx, (s) => [lerp(bx[0] + 118, bx[2] - 8, s), by + 24], t, { count: 5, speed: 0.3, size: 3.4, color: '#fff', tail: 2 });
  flowDots(ctx, (s) => [lerp(bx[2] - 8, bx[1] + 60, s), by + 56], t, { count: 3, speed: 0.25, size: 2.8, color: '#fb7185', tail: 2, offset: 0.2 });
  flowDots(ctx, (s) => [lerp(bx[2] + 138, bx[4] - 8, s), by + 24], t, { count: 4, speed: 0.32, size: 3, color: '#34d399', tail: 2 });
  // LO + karıştırıcı
  roundRect(ctx, bx[3] + 6, by + 132, 250, 48, 10); ctx.fillStyle = 'rgba(9,15,27,0.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(167,139,250,0.4)'; ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'LO + KARIŞTIRICI  →  IF → ADC', bx[3] + 131, by + 161, { size: 10, family: 'mono', weight: 600, color: '#a78bfa', align: 'center' });
  line(ctx, bx[3] + 69, by + bh, bx[3] + 69, by + 132, { color: 'rgba(167,139,250,0.5)', lw: 1.6, dash: [4, 3] });
  // formül
  text(ctx, 'S_ij = b_i / a_j   (50 Ω, karmaşık genlik + faz)', P.x + 24, P.y + P.h - 24, { size: 12.2, family: 'mono', color: 'rgba(214,228,247,0.78)' });

  // Sağ: SOLT adımları
  const R = { x: 980, y: 212, w: 540, h: 508 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'SOLT KALİBRASYONU  ·  DÖNGÜSEL', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const stepIdx = Math.floor(t / 1.6) % 4;
  CAL_STEPS.forEach((st, i) => {
    const active = i === stepIdx, done = i < stepIdx;
    const bx2 = R.x + 24 + (i % 2) * 248, by2 = R.y + 54 + Math.floor(i / 2) * 116;
    panel(ctx, bx2, by2, 236, 102, {
      fill: active ? D.mix('#0b1424', b, 0.16) : done ? 'rgba(52,211,153,0.06)' : 'rgba(255,255,255,0.03)',
      stroke: withAlpha(active ? b : done ? '#34d399' : 'rgba(255,255,255,0.12)', active ? 0.8 : 0.3), r: 14, lw: active ? 2 : 1.3,
    });
    // standart ikonu
    const ix = bx2 + 38, iy = by2 + 42;
    if (st.k === 'OPEN') { circle(ctx, ix, iy, 12, { stroke: active ? b : 'rgba(226,238,254,0.6)', lw: 2.2 }); line(ctx, ix - 18, iy, ix - 10, iy, { color: 'rgba(226,238,254,0.6)', lw: 2 }); }
    else if (st.k === 'SHORT') { line(ctx, ix - 18, iy, ix + 14, iy, { color: active ? b : 'rgba(226,238,254,0.6)', lw: 2.2 }); line(ctx, ix + 14, iy - 12, ix + 14, iy + 12, { color: active ? b : 'rgba(226,238,254,0.6)', lw: 2.4 }); }
    else if (st.k === 'LOAD') { roundRect(ctx, ix - 13, iy - 11, 26, 22, 4); ctx.strokeStyle = active ? b : 'rgba(226,238,254,0.6)'; ctx.lineWidth = 2; ctx.stroke(); text(ctx, '50', ix, iy + 3, { size: 8.5, family: 'mono', color: active ? b : 'rgba(226,238,254,0.7)', align: 'center' }); }
    else { line(ctx, ix - 18, iy, ix + 18, iy, { color: active ? b : 'rgba(226,238,254,0.6)', lw: 2.4 }); circle(ctx, ix - 18, iy, 3, { fill: active ? b : 'rgba(226,238,254,0.6)' }); circle(ctx, ix + 18, iy, 3, { fill: active ? b : 'rgba(226,238,254,0.6)' }); }
    text(ctx, st.k, bx2 + 70, by2 + 34, { size: 16, family: 'display', weight: 600, color: active ? '#f7fafe' : 'rgba(236,244,254,0.82)' });
    text(ctx, `${st.l} · ${st.d}`, bx2 + 70, by2 + 58, { size: 10.4, family: 'mono', color: active ? withAlpha(b, 0.95) : 'rgba(206,222,244,0.6)' });
    text(ctx, active ? 'ölçülüyor…' : done ? '✓ tamam' : '', bx2 + 70, by2 + 82, { size: 10, family: 'mono', weight: 600, color: active ? '#fbbf24' : '#34d399' });
  });
  // ilerleme çubuğu
  const prX = R.x + 24, prY = R.y + 288, prW = R.w - 48;
  roundRect(ctx, prX, prY, prW, 7, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const progFrac = (stepIdx + mod(t, 1.6) / 1.6) / 4;
  roundRect(ctx, prX, prY, Math.max(4, prW * progFrac), 7, 4); ctx.fillStyle = b; ctx.fill();
  // hata terimleri
  text(ctx, 'DÜZELTİLEN HATA TERİMLERİ', R.x + 24, R.y + 328, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const errs = ['Yönlülük (directivity)', 'Kaynak uyumsuzluğu', 'Yansıma izleme', 'İzolasyon', 'Yük uyumsuzluğu', 'İletim izleme'];
  errs.forEach((e, i) => {
    const bx3 = R.x + 24 + (i % 2) * 252, by3 = R.y + 346 + Math.floor(i / 2) * 30;
    circle(ctx, bx3 + 6, by3 + 4, 3, { fill: withAlpha(b, 0.85) });
    text(ctx, e, bx3 + 18, by3 + 8, { size: 11.4, family: 'mono', color: 'rgba(220,234,250,0.82)' });
  });
  text(ctx, 'Kalibrasyon düzlemi konektör yüzüne taşınır · ECal saniyeler içinde tekrarlar', R.x + 24, R.y + R.h - 24, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sol alt: kalibrasyon öncesi/sonrası
  const B = { x: 80, y: 562, w: 880, h: 158 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(a, 0.15), r: 18 });
  text(ctx, 'KALİBRASYONUN ETKİSİ', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  // iki küçük grafik: ham vs düzeltilmiş
  [0, 1].forEach((k) => {
    const gx0 = B.x + 24 + k * 430, gy = B.y + 96, w = 396;
    const col = k === 0 ? '#fb7185' : '#34d399';
    text(ctx, k === 0 ? 'HAM ÖLÇÜM (hatalı)' : 'SOLT SONRASI (düzeltilmiş)', gx0, B.y + 56, { size: 10, family: 'mono', weight: 600, color: col });
    line(ctx, gx0, gy, gx0 + w, gy, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const uu = i / 120, px = gx0 + uu * w;
      const amp = k === 0 ? 0.5 + 0.3 * Math.sin(uu * 9 + 1) : 0.82 + 0.06 * Math.cos(uu * 14);
      const py = gy - 26 * Math.abs(Math.sin(uu * 14 + t * 1.5 + k) * (k === 0 ? 0.9 : 0.45)) * amp;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.stroke();
    text(ctx, k === 0 ? 'yönlülük + izleme hatası → dalgalı, kayık iz' : 'hata terimleri çıkarıldı → 50 Ω merkezde, açık/kısa kenarda', gx0, B.y + B.h - 14, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Ölçüm Hataları, Fixture ve De-embedding
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ölçüm Hataları, Fixture ve De-embedding', 'Kalibrasyon düzleminden sonraki kablo ve fikstür ölçüme faz döndürür. TRL, de-embedding ve zaman geçitleme bunu ayırır.');
  const cableM = lerp(0.2, 2.0, 0.5 - 0.5 * Math.cos(t * 0.28));
  const delayNs = (cableM / 2e8) * 1e9; // VF 0.66 → 2e8 m/s
  const fGHz = 2.4;
  const phaseDeg = mod(-360 * fGHz * delayNs, 360);

  // Sol: kablo + kalibrasyon düzlemi ve faz grafiği
  const P = { x: 80, y: 212, w: 700, h: 508 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'KALİBRASYON DÜZLEMİ VE KABLO GECİKMESİ', P.x + 24, P.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.9 });
  // şema
  const sy = P.y + 108;
  roundRect(ctx, P.x + 24, sy - 24, 88, 48, 10); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'VNA', P.x + 68, sy + 1, { size: 12, family: 'mono', weight: 700, color: a, align: 'center' });
  line(ctx, P.x + 112, sy, P.x + 368, sy, { color: '#fbbf24', lw: 7, alpha: 0.75 });
  text(ctx, `test kablosu ≈ ${fmt(cableM, 2)} m`, P.x + 240, sy - 22, { size: 10.5, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  text(ctx, 'τ = l / (0,66 c)', P.x + 240, sy + 28, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });
  // kalibrasyon düzlemi işareti
  line(ctx, P.x + 118, sy - 46, P.x + 118, sy + 46, { color: '#34d399', lw: 2, dash: [5, 4] });
  text(ctx, 'kal. düzlemi', P.x + 118, sy - 54, { size: 9.6, family: 'mono', weight: 600, color: '#34d399', align: 'center' });
  roundRect(ctx, P.x + 372, sy - 26, 92, 52, 10); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'FİKSTÜR', P.x + 418, sy - 2, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, '+ DUT', P.x + 418, sy + 14, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
  roundRect(ctx, P.x + 500, sy - 22, 160, 44, 10); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha('#34d399', 0.55); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'anten / DUT yüzü', P.x + 580, sy + 2, { size: 10.5, family: 'mono', weight: 600, color: '#34d399', align: 'center' });
  line(ctx, P.x + 372, sy + 34, P.x + 480, sy + 34, { color: withAlpha(b, 0.5), lw: 1.4, dash: [4, 4] });
  text(ctx, 'τ’yi referans düzlemine taşı (de-embed)', P.x + 430, sy + 54, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // faz vs frekans grafiği
  const gx0 = P.x + 78, gx1 = P.x + P.w - 36, gy0 = P.y + 260, gy1 = P.y + P.h - 78;
  text(ctx, 'S₁₁ FAZI  ·  KABLO DÖNDÜRMESİ', P.x + 28, P.y + 222, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 0.6 });
  line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  text(ctx, '0', gx0 - 10, gy0 - 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  text(ctx, 'f →', gx1, gy1 + 20, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  const nWrap = Math.max(1, Math.round(delayNs * 5)); // 1–5 GHz → wraps
  // ham faz (kablo dahil): spiral sarmal
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const uu = i / 200, px = gx0 + uu * (gx1 - gx0);
    const ph = -TAU * (cableM / 2e8) * (lerp(1, 5, uu) * 1e9);
    const py = lerp(gy0 + 20, gy1 - 20, 0.5 - 0.5 * Math.cos(ph + t * 0.6));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha('#fbbf24', 0.85); ctx.lineWidth = 2; ctx.stroke();
  // düzeltilmiş faz (kalibrasyon düzleminde): yavaş değişen
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const uu = i / 200, px = gx0 + uu * (gx1 - gx0);
    const py = lerp(gy0 + 20, gy1 - 20, 0.5 - 0.5 * Math.cos(TAU * 0.6 * uu * 8 + t * 0.6));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
  tag(ctx, gx0 + 12, gy0 + 18, 'ham (kablo + fikstür) dalgalanır', { color: '#1b1303', bg: '#fbbf24', size: 9.8, weight: 700, upper: false, padX: 7, padY: 3.5 });
  tag(ctx, gx1 - 12, gy1 - 16, 'de-embed sonrası DUT fazı', { color: '#062014', bg: '#34d399', size: 9.8, weight: 700, upper: false, padX: 7, padY: 3.5, align: 'right' });
  text(ctx, `gecikme τ = ${fmt(delayNs, 2)} ns  ·  2,4 GHz’de dönme ${fmt(Math.abs(phaseDeg), 0)}°`, P.x + P.w - 24, P.y + P.h - 22, { size: 11.2, family: 'mono', weight: 600, color: '#f6f9fe', align: 'right' });

  // Sağ üst: TRL / TDR / De-embed
  const R = { x: 800, y: 212, w: 720, h: 300 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'ZAMAN ALANI GEÇİTLEME (TDR)  ·  FİKSTÜR AYRIMI', R.x + 24, R.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const tx0 = R.x + 64, tx1 = R.x + R.w - 30, ty0 = R.y + 64, ty1 = R.y + 206;
  line(ctx, tx0, ty1, tx1, ty1, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  text(ctx, 'zaman →', tx1, ty1 + 16, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  // iz: 0 çizgi + konnektör spike + DUT yansıması
  const gateX0 = tx0 + (tx1 - tx0) * 0.42, gateX1 = tx0 + (tx1 - tx0) * 0.72;
  ctx.fillStyle = withAlpha('#34d399', 0.1); ctx.fillRect(gateX0, ty0, gateX1 - gateX0, ty1 - ty0);
  line(ctx, gateX0, ty0, gateX0, ty1, { color: withAlpha('#34d399', 0.6), lw: 1.4, dash: [4, 4] });
  line(ctx, gateX1, ty0, gateX1, ty1, { color: withAlpha('#34d399', 0.6), lw: 1.4, dash: [4, 4] });
  text(ctx, 'GEÇİT: DUT', (gateX0 + gateX1) / 2, ty0 + 16, { size: 9.8, family: 'mono', weight: 600, color: '#34d399', align: 'center' });
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const uu = i / 260, px = tx0 + uu * (tx1 - tx0);
    let v = 0.04 * Math.sin(uu * 40 + t * 3);
    v += 0.62 * Math.exp(-Math.pow((uu - 0.16) / 0.018, 2)); // konnektör spike
    v += 0.26 * Math.exp(-Math.pow((uu - 0.24) / 0.028, 2));
    v += 0.34 * Math.exp(-Math.pow((uu - 0.58) / 0.05, 2)); // DUT
    v += 0.08 * Math.exp(-Math.pow((uu - 0.86) / 0.04, 2));
    const py = ty1 - v * (ty1 - ty0 - 14);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke();
  tag(ctx, tx0 + (tx1 - tx0) * 0.16, ty0 + 42, 'konnektör', { color: '#3b0a10', bg: '#fb7185', size: 9.6, weight: 700, upper: false, padX: 6, padY: 3.5, align: 'center' });
  tag(ctx, tx0 + (tx1 - tx0) * 0.24, ty0 + 74, 'kablo', { color: '#2b1d03', bg: '#fbbf24', size: 9.6, weight: 700, upper: false, padX: 6, padY: 3.5, align: 'center' });
  // sağ açıklama kartları
  text(ctx, 'TRL: thru + reflect + line standartlarıyla fikstür düzlemine kadar kalibre et.', R.x + 24, R.y + 238, { size: 11.2, family: 'mono', color: 'rgba(214,228,247,0.8)' });
  text(ctx, 'AFR / port uzatma: kalibrasyonu kabloya kaydırır. De-embedding: fikstürü matematikle çıkarır.', R.x + 24, R.y + 264, { size: 11.2, family: 'mono', color: 'rgba(214,228,247,0.8)' });
  text(ctx, 'Anten ölçerken ferrit boğum / balun: kablo dış yüzeyi akımını bastırır.', R.x + 24, R.y + 288, { size: 10.8, family: 'mono', color: withAlpha(a, 0.82) });

  // Sağ alt: kontrol listesi
  const B = { x: 800, y: 532, w: 720, h: 188 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha('#34d399', 0.16), r: 20 });
  text(ctx, 'GÜVENİLİR ÖLÇÜM İÇİN KONTROL LİSTESİ', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: '#34d399', ls: 0.8 });
  const checks = [
    ['1', 'Kalibrasyon düzlemini bil ve yaz', 'Kablo ve adaptör fikstürden önce mi?'],
    ['2', 'Kabloları sabitle, bükmeyi önle', 'Faz kayması ölçümü sahte dalgalandırır'],
    ['3', 'Bilinen standartla doğrula', '50 Ω yük merkezde, açık +1’de mi?'],
    ['4', 'Belirsizlik bütçesini raporla', 'IFBW, ortalama, güç seviyesi, sıcaklık'],
  ];
  checks.forEach(([n, ti, sub], i) => {
    const bx = B.x + 24 + (i % 2) * 346, by = B.y + 52 + Math.floor(i / 2) * 64;
    circle(ctx, bx + 14, by + 16, 13, { fill: withAlpha('#34d399', 0.14), stroke: withAlpha('#34d399', 0.5), lw: 1.4 });
    text(ctx, n, bx + 14, by + 20, { size: 11, family: 'mono', weight: 700, color: '#34d399', align: 'center' });
    text(ctx, ti, bx + 36, by + 14, { size: 12.2, family: 'body', weight: 700, color: '#f4f8fd' });
    text(ctx, sub, bx + 36, by + 34, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  });
  void u; void nWrap;
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
