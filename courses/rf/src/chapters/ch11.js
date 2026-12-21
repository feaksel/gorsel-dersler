// Bölüm 11 — RF Ölçümü: VNA, Spektrum, Saha (4 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, photoWithCredit,
} from './rf-common.js';
import { resonatorResponseDb, gammaOfVswr, returnLossDb, rand } from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — VNA ile Ölçüm: S11, S21 ve Smith İzi
// ===========================================================================
function s11DbOf(fGHz) {
  // 2,4 GHz merkezli rezonans: merkezde −16 dB, uzaklaşınca artar
  return -16 + 10 * Math.log10(1 + Math.pow((fGHz - 2.4) / 0.035, 2) * 4);
}
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('VNA ile Ölçüm: S11, S21 ve Smith İzi', 'Ekranda log-mag, faz ve Smith izi. −16 dB S11 → |Γ| = 0,158, VSWR 1,38; S21 −1,2 dB ekleme kaybı.');
  const px = mod(t, 9) / 9;
  const f = lerp(2.2, 2.6, px);
  const s21 = resonatorResponseDb(f, 2.4, 60, 1.2);
  const s11 = Math.min(-0.5, s11DbOf(f));
  const g = Math.pow(10, Math.min(0, s11) / 20);
  const vswr = (1 + g) / (1 - g);
  // Sol: VNA ekranı
  const S = { x: 80, y: 212, w: 900, h: 408 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(6,11,21,0.9)', stroke: withAlpha(a, 0.25), r: 20 });
  text(ctx, 'VNA EKRANI  ·  2,2 – 2,6 GHz  ·  IFBW 10 kHz · ORTALAMA 8', S.x + 22, S.y + 28, { size: 10, family: 'mono', weight: 600, color: a, ls: 0.6 });
  // S21 panel
  const p1 = { x: S.x + 60, y: S.y + 48, w: S.w - 100, h: 142 };
  line(ctx, p1.x, p1.y + p1.h, p1.x + p1.w, p1.y + p1.h, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  line(ctx, p1.x, p1.y, p1.x, p1.y + p1.h, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  for (let db = 0; db >= -40; db -= 20) {
    const yy = p1.y + (-db / 40) * p1.h;
    line(ctx, p1.x, yy, p1.x + p1.w, yy, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, db === 0 ? '0' : `−${Math.abs(db)}`, p1.x - 8, yy + 4, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  text(ctx, 'S₂₁ LOG-MAG (dB)', p1.x + 8, p1.y + 16, { size: 9.8, family: 'mono', weight: 600, color: '#34d399' });
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const ff = lerp(2.2, 2.6, i / 180);
    const db = Math.max(-40, resonatorResponseDb(ff, 2.4, 60, 1.2));
    const qx = p1.x + (i / 180) * p1.w, qy = p1.y + (-db / 40) * p1.h;
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.4; ctx.stroke();
  const mx = p1.x + px * p1.w, my = p1.y + (-Math.max(-40, s21) / 40) * p1.h;
  line(ctx, mx, p1.y, mx, p1.y + p1.h, { color: 'rgba(255,255,255,0.4)', lw: 1, dash: [3, 4] });
  glowDot(ctx, mx, my, 4, '#fff', 8, 1);
  tag(ctx, clamp(mx - 60, p1.x + 4, p1.x + p1.w - 150), p1.y + 26, `S₂₁ ${fmt(s21, 2)} dB · IL ${fmt(-Math.max(-40, s21), 2)} dB`, { color: '#062014', bg: '#34d399', size: 9.4, weight: 700, upper: false, padX: 7, padY: 3.5 });
  // S11 panel
  const p2 = { x: S.x + 60, y: S.y + 222, w: S.w - 100, h: 142 };
  line(ctx, p2.x, p2.y + p2.h, p2.x + p2.w, p2.y + p2.h, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  line(ctx, p2.x, p2.y, p2.x, p2.y + p2.h, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  for (let db = 0; db >= -30; db -= 10) {
    const yy = p2.y + (-db / 30) * p2.h;
    line(ctx, p2.x, yy, p2.x + p2.w, yy, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, db === 0 ? '0' : `−${Math.abs(db)}`, p2.x - 8, yy + 4, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  text(ctx, 'S₁₁ LOG-MAG (dB)  ·  dönüş kaybı', p2.x + 8, p2.y + 16, { size: 9.8, family: 'mono', weight: 600, color: a });
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const ff = lerp(2.2, 2.6, i / 180);
    const db = Math.min(-0.5, s11DbOf(ff));
    const qx = p2.x + (i / 180) * p2.w, qy = p2.y + (-Math.min(0, db) / 30) * p2.h;
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.stroke();
  const my2 = p2.y + (-Math.min(0, s11) / 30) * p2.h;
  line(ctx, mx, p2.y, mx, p2.y + p2.h, { color: 'rgba(255,255,255,0.4)', lw: 1, dash: [3, 4] });
  glowDot(ctx, mx, my2, 4, '#fff', 8, 1);
  tag(ctx, clamp(mx - 60, p2.x + 4, p2.x + p2.w - 190), p2.y + 26, `S₁₁ ${fmt(s11, 1)} dB · VSWR ${fmt(vswr, 2)}`, { color: '#07101a', bg: a, size: 9.4, weight: 700, upper: false, padX: 7, padY: 3.5 });
  // frekans tikleri
  [2.2, 2.3, 2.4, 2.5, 2.6].forEach((ff) => {
    const qx = p1.x + ((ff - 2.2) / 0.4) * p1.w;
    text(ctx, fmt(ff, 1), qx, p2.y + p2.h + 20, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  text(ctx, 'GHz', p2.x + p2.w, p2.y + p2.h + 20, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  // okuma şeridi
  const ro = [['f', `${fmt(f, 3)} GHz`], ['|S₁₁|', fmt(g, 3)], ['VSWR', fmt(vswr, 2)], ['RL', `${fmt(-s11, 1)} dB`]];
  ro.forEach(([k, v], i) => {
    const bx = S.x + 24 + i * 214, by = S.y + S.h - 26;
    text(ctx, k, bx, by, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    text(ctx, v, bx + 190, by, { size: 11.4, family: 'mono', weight: 600, color: i === 2 ? '#fbbf24' : '#f4f8fd', align: 'right' });
  });

  // Sağ: foto + notlar
  photoWithCredit(ctx, 'img/history/vna.webp', 1000, 212, 520, 220, 'Rohde & Schwarz · CC BY 3.0', {
    accent: a, t, alignY: 0.45, kenBurns: 0.04, badge: 'VNA', caption: 'Kalibre edilmiş ölçüm: referans düzlemi konektörde',
  });
  const R = { x: 1000, y: 448, w: 520, h: 284 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'DOĞRU VNA ÖLÇÜMÜ İÇİN', R.x + 22, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const tips = [
    ['Kalibrasyon düzlemi', 'SOLT/TRL ile konektör yüzüne taşınır; kablo ve adaptör fikstürden önce.'],
    ['IFBW ve ortalama', 'Dar IFBW + ortalama gürültüyü düşürür; süpürme süresi uzar.'],
    ['Seviye ve güç', 'Kaynak gücü DUT’u sıkıştırmayacak kadar düşük, gürültüyü yenecek kadar yüksek.'],
    ['Zaman alanı geçitleme', 'Konnektör yansımasını DUT yansımasından ayırmak için TDR kapısı.'],
  ];
  tips.forEach(([k, v], i) => {
    const yy = R.y + 58 + i * 56;
    roundRect(ctx, R.x + 22, yy + 2, 4, 36, 2); ctx.fillStyle = i === 0 ? a : b; ctx.fill();
    text(ctx, k, R.x + 38, yy + 12, { size: 10.8, family: 'body', weight: 700, color: '#f4f8fd' });
    D.paragraph(ctx, v, R.x + 38, yy + 30, R.w - 64, { size: 10.4, weight: 500, color: 'rgba(212,226,246,0.72)', lh: 1.4, maxLines: 2 });
  });
  void u; void gammaOfVswr; void returnLossDb;
}

// ===========================================================================
// SAHNE 2 — Spektrum Analizörü ve Sinyal İzleme
// ===========================================================================
const RBWS = [1e3, 1e4, 1e5, 1e6];
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Spektrum Analizörü ve Sinyal İzleme', 'RBW 10 kat küçülünce gürültü tabanı 10 dB düşer: N ≈ −174 + 10log RBW + NF. 10 kHz RBW, NF 20 dB → −114 dBm.');
  const idx = Math.floor(t / 2.6) % RBWS.length;
  const rbw = RBWS[idx];
  const nf = 20;
  const floor = -174 + 10 * Math.log10(rbw) + nf; // -144,-134,-124,-114
  // Sol üst: foto
  photoWithCredit(ctx, 'img/history/spectrum-analyzer.webp', 80, 212, 340, 228, 'Rohde & Schwarz · CC BY 3.0', {
    accent: a, t, alignY: 0.5, kenBurns: 0.045, badge: 'SPEKTRUM ANALİZÖRÜ', caption: 'Süpürmeli alıcı: frekans → genlik',
  });
  // Sol alt: RBW kartları
  const L = { x: 80, y: 460, w: 340, h: 272 };
  panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 18 });
  text(ctx, 'GÜRÜLTÜ TABANI  ·  RBW ETKİSİ', L.x + 18, L.y + 28, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.5 });
  RBWS.forEach((rw, i) => {
    const fl = -174 + 10 * Math.log10(rw) + nf;
    const act = i === idx;
    const yy = L.y + 54 + i * 42;
    panel(ctx, L.x + 16, yy, L.w - 32, 34, { fill: act ? withAlpha(b, 0.16) : 'rgba(255,255,255,0.03)', stroke: withAlpha(b, act ? 0.65 : 0.12), r: 9 });
    text(ctx, rw >= 1e6 ? 'RBW 1 MHz' : rw >= 1e3 ? `RBW ${rw / 1e3} kHz` : `RBW ${rw} Hz`, L.x + 28, yy + 22, { size: 10.8, family: 'mono', weight: 600, color: act ? '#fff' : 'rgba(214,228,247,0.7)' });
    text(ctx, `${fmt(fl, 0)} dBm`, L.x + L.w - 28, yy + 22, { size: 11.4, family: 'mono', weight: 600, color: act ? '#fb7185' : 'rgba(214,228,247,0.65)', align: 'right' });
  });
  text(ctx, 'RBW ↓ → taban ↓, süpürme ↑', L.x + 18, L.y + 236, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  text(ctx, 'VBW: ortalama / görüntü yumuşatma', L.x + 18, L.y + 256, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Sağ: spektrum ekranı
  const S = { x: 440, y: 212, w: 1080, h: 520 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(6,11,21,0.9)', stroke: withAlpha(a, 0.25), r: 20 });
  text(ctx, 'SPEKTRUM  ·  MERKEZ 2,40 GHz  ·  SPAN 200 MHz  ·  RBW OTOMATİK', S.x + 24, S.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const gx0 = S.x + 76, gx1 = S.x + S.w - 44, gy0 = S.y + 58, gy1 = S.y + S.h - 118;
  const px = (f) => gx0 + ((f - 2.3) / 0.2) * (gx1 - gx0); // 2.30–2.50 GHz
  const py = (dbm) => gy1 - clamp((dbm + 150) / 130, 0, 1) * (gy1 - gy0);
  for (let dbm = -150; dbm <= -30; dbm += 20) {
    line(ctx, gx0, py(dbm), gx1, py(dbm), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, dbm, gx0 - 10, py(dbm) + 4, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  for (let ff = 2.30; ff <= 2.5001; ff += 0.025) {
    line(ctx, px(ff), gy0, px(ff), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `${fmt(ff * 1000, 0)}`, px(ff), gy1 + 18, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  text(ctx, 'MHz', gx1, gy1 + 34, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  // gürültü tabanı çizgisi
  const fy = py(floor);
  line(ctx, gx0, fy, gx1, fy, { color: withAlpha('#fb7185', 0.5), lw: 1.2, dash: [5, 4] });
  tag(ctx, gx1 - 8, fy - 16, `görünen taban ≈ ${fmt(floor, 0)} dBm`, { color: '#3b0a10', bg: '#fda4af', size: 9.8, weight: 700, upper: false, padX: 7, padY: 3.5, align: 'right' });
  // iz: taşıyıcı + yan bantlar + harmonik/spur + gürültü
  const sweepX = gx0 + mod(t * 0.35, 1) * (gx1 - gx0);
  ctx.beginPath();
  const N = 300;
  for (let i = 0; i <= N; i++) {
    const ff = lerp(2.3, 2.5, i / N);
    let dbm = floor + 3 + (rand(i * 1.7 + Math.floor(t * 8) * 0.31) - 0.5) * 7;
    // modüle taşıyıcı: kosinüs kenarlı, 40 MHz bant
    const carrier = -20 - 22 * Math.pow(Math.abs(ff - 2.4) / 0.022, 2.4);
    dbm = 10 * Math.log10(Math.pow(10, dbm / 10) + Math.pow(10, carrier / 10));
    // komşu kanal omuzları
    [-0.032, 0.032].forEach((off) => { const sh = -52 - 34 * Math.pow(Math.abs(ff - (2.4 + off)) / 0.012, 2); dbm = Math.max(dbm, sh); });
    // spur / harmonik
    [[2.325, -66], [2.475, -72], [2.405, -58]].forEach(([f0, amp]) => { dbm = Math.max(dbm, amp - 260 * Math.pow(ff - f0, 2)); });
    const qx = px(ff), qy = py(dbm);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.stroke();
  // süpürme çizgisi
  line(ctx, sweepX, gy0, sweepX, gy1, { color: withAlpha('#fff', 0.25), lw: 1.2 });
  // marker
  const mkX = px(2.4), mkY = py(-20);
  glowDot(ctx, mkX, mkY, 5, '#fbbf24', 12, 1);
  tag(ctx, mkX + 10, mkY - 20, 'M1  2,4000 GHz  −20,0 dBm', { color: '#1b1303', bg: '#fbbf24', size: 10, weight: 700, upper: false, padX: 8, padY: 4 });
  // spur etiketleri
  tag(ctx, px(2.405) + 6, py(-58) - 12, 'spur', { color: '#3b0a10', bg: '#fb7185', size: 9.2, weight: 700, upper: false, padX: 6, padY: 3 });
  tag(ctx, px(2.325) + 4, py(-66) - 12, 'spur', { color: '#3b0a10', bg: '#fb7185', size: 9.2, weight: 700, upper: false, padX: 6, padY: 3 });
  // waterfall şeridi
  const wy0 = gy1 + 44, wyH = 44;
  text(ctx, 'WATERFALL (su düşümü)', gx0, wy0 + 12, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 60; c++) {
    const amp = Math.exp(-Math.pow((c - 30 + r * 1.5 * Math.sin(t + r)) / 8, 2)) * 0.6 + 0.08 * rand(c * 1.3 + r * 7 + Math.floor(t * 2));
    ctx.fillStyle = withAlpha(c === 30 || Math.abs(c - 30) < 7 ? a : b, amp * (0.85 - r * 0.2));
    ctx.fillRect(gx0 + c * ((gx1 - gx0) / 60), wy0 + 18 + r * 9, (gx1 - gx0) / 60 - 1, 7);
  }
  // okuma çipleri
  const chips = [['RBW', rbw >= 1e6 ? '1 MHz' : `${rbw / 1e3} kHz`], ['VBW', '10 kHz'], ['DANL', '−160 dBm/Hz'], ['Taşıyıcı', '−20,0 dBm']];
  chips.forEach(([k, v], i) => {
    const bx = S.x + 24 + i * 176, by = S.y + S.h - 28;
    text(ctx, k, bx, by, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    text(ctx, v, bx + 150, by, { size: 11.4, family: 'mono', weight: 600, color: i === 0 ? '#fbbf24' : '#f4f8fd', align: 'right' });
  });

  // Alt şerit
  const B = { x: 80, y: 644, w: 1440, h: 76 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(b, 0.15), r: 16 });
  const items = [['HARMONİK & SPUR', 'Taşıyıcının katları ve istenmeyen yayınlar; sınır değerlerin altında olmalı.'], ['ACPR / OBW', 'Komşu kanal sızıntısı ve işgal edilen bant genişliği; modülasyon kalitesini gösterir.'], ['FAZ GÜRÜLTÜSÜ', 'Taşıyıcı yanında dBc/Hz; osilatör ve sentezleyici kalitesi.']];
  items.forEach(([k, v], i) => {
    const bx = B.x + 24 + i * 476;
    text(ctx, k, bx, B.y + 28, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.4 });
    text(ctx, v, bx, B.y + 50, { size: 10.4, family: 'body', weight: 500, color: 'rgba(214,228,247,0.72)', maxWidth: 440 });
  });
  void u; void ep;
}

// ===========================================================================
// SAHNE 3 — SDR, Sinyal Jeneratörü ve Dijital Ölçüm
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('SDR, Sinyal Jeneratörü ve Dijital Ölçüm', 'SDR: anten → tuner/LNA → ADC → IQ → DSP. Jeneratörle −20 dBm verip 0 dBm ölçmek 20 dB kazanç demektir; belirsizlik raporlanır.');
  // Sol üst: SDR zinciri
  const P = { x: 80, y: 212, w: 800, h: 238 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'YAZILIM TANIMLI RADYO (SDR)  ·  SİNYAL ZİNCİRİ', P.x + 22, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const blocks = [['ANTEN', a], ['ÖN SEÇİCİ', b], ['LNA', '#34d399'], ['KARIŞTIRICI', '#fbbf24'], ['IF + BPF', b], ['ADC', '#f472b6'], ['IQ + DSP', '#34d399']];
  const bw = 98, gap = 12, x0 = P.x + 22;
  blocks.forEach(([ti, col], i) => {
    const bx = x0 + i * (bw + gap), by = P.y + 62, bh = 66;
    const act = mod(t * 0.28 - i * 0.08, 1) < 0.3;
    roundRect(ctx, bx, by, bw, bh, 11); ctx.fillStyle = act ? D.mix('#0b1424', col, 0.16) : 'rgba(9,15,27,0.8)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, act ? 0.8 : 0.32); ctx.lineWidth = act ? 2 : 1.3; ctx.stroke();
    text(ctx, ti, bx + bw / 2, by + 37, { size: 10.4, family: 'mono', weight: 700, color: '#f7fafe', align: 'center' });
    if (i < blocks.length - 1) arrow(ctx, bx + bw + 1, by + bh / 2, bx + bw + gap - 2, by + bh / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.6, head: 5 });
  });
  flowDots(ctx, (s) => [lerp(x0 + 4, x0 + 7 * bw + 6 * gap - 4, s), P.y + 95], t, { count: 6, speed: 0.3, size: 3, color: a, tail: 2 });
  // IQ takımyıldızı + FFT barları
  const cxx = P.x + 86, cyy = P.y + 178;
  panel(ctx, P.x + 22, P.y + 144, 128, 76, { fill: 'rgba(5,10,20,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  for (let i = 0; i < 24; i++) {
    const ang = rand(i * 3.7) * TAU, rr = 8 + rand(i * 5.1) * 24;
    circle(ctx, cxx + Math.cos(ang) * rr * 1.2, cyy + Math.sin(ang) * rr * 0.55, 2, { fill: i % 3 ? a : '#fff', alpha: 0.8 });
  }
  text(ctx, 'I/Q', P.x + 32, P.y + 162, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  // FFT barları
  const fx0 = P.x + 176, fy0 = P.y + 208;
  panel(ctx, fx0, P.y + 144, P.w - 218, 76, { fill: 'rgba(5,10,20,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  for (let k = 0; k < 34; k++) {
    const amp = Math.exp(-Math.pow((k - 12) / 5, 2)) * 0.8 + Math.exp(-Math.pow((k - 24) / 3, 2)) * 0.5 + 0.12 * rand(k * 2.1 + Math.floor(t * 6));
    roundRect(ctx, fx0 + 12 + k * 12, fy0 - amp * 44, 8, amp * 44, 2); ctx.fillStyle = withAlpha(k === 12 ? '#fbbf24' : a, 0.75); ctx.fill();
  }
  text(ctx, 'FFT / kanal filtreleme', fx0 + 12, P.y + 160, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  // sağ üst: foto (amatör telsiz)
  photoWithCredit(ctx, 'img/history/amateur-radio.webp', 900, 212, 620, 238, 'Emil Neuerer, DJ4PI · CC BY-SA 3.0', {
    accent: b, t, alignY: 0.45, kenBurns: 0.045, badge: 'AMATÖR TELSİZ İSTASYONU', caption: 'SDR, anten tuner, güç kaynağı ve ölçüm cihazları',
  });

  // Alt sol: jeneratör + DUT + ölçüm
  const T = { x: 80, y: 468, w: 800, h: 254 };
  panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'KAZANÇ ÖLÇÜMÜ  ·  JENERATÖR → DUT → SPEKTRUM ANALİZÖRÜ', T.x + 22, T.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.4 });
  const cy = T.y + 118;
  const gx = [T.x + 64, T.x + 300, T.x + 560];
  const labels = [['SİNYAL JENERATÖRÜ', '−20,0 dBm · CW'], ['DUT (LNA / FİLTRE)', '+20,0 dB kazanç'], ['SPEKTRUM ANALİZÖRÜ', '0,00 dBm okuma']];
  labels.forEach(([ti, sub], i) => {
    const bw2 = i === 2 ? 200 : 180, bx = gx[i] - bw2 / 2;
    const act = mod(t * 0.36 - i * 0.14, 1) < 0.36;
    roundRect(ctx, bx, cy - 38, bw2, 76, 12); ctx.fillStyle = act ? D.mix('#0b1424', i === 1 ? b : a, 0.14) : 'rgba(9,15,27,0.82)'; ctx.fill();
    ctx.strokeStyle = withAlpha(i === 1 ? b : a, act ? 0.8 : 0.35); ctx.lineWidth = act ? 2 : 1.3; ctx.stroke();
    text(ctx, ti, bx + bw2 / 2, cy - 6, { size: 9.8, family: 'mono', weight: 700, color: i === 1 ? b : a, align: 'center' });
    text(ctx, sub, bx + bw2 / 2, cy + 18, { size: 10.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  });
  line(ctx, gx[0] + 92, cy, gx[1] - 92, cy, { color: 'rgba(226,238,254,0.45)', lw: 3 });
  line(ctx, gx[1] + 92, cy, gx[2] - 102, cy, { color: 'rgba(226,238,254,0.45)', lw: 3 });
  flowDots(ctx, (s) => [lerp(gx[0] + 94, gx[2] - 104, s), cy], t, { count: 5, speed: 0.4, size: 3.4, color: '#fff', tail: 2 });
  // okumalar
  const ro = [['Giriş', '−20,0 dBm'], ['Çıkış', '0,00 dBm'], ['Kazanç', '20,0 dB'], ['Belirsizlik', '±0,4 dB']];
  ro.forEach(([k, v], i) => {
    const bx = T.x + 23 + i * 190, by = T.y + T.h - 74;
    panel(ctx, bx, by, 178, 54, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(i === 2 ? '#34d399' : a, 0.24), r: 10 });
    text(ctx, k, bx + 12, by + 20, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, bx + 12, by + 42, { size: 14, family: 'mono', weight: 600, color: i === 2 ? '#34d399' : '#f5f9fe' });
  });

  // Alt sağ: notlar
  const R = { x: 900, y: 468, w: 620, h: 254 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 20 });
  text(ctx, 'DİJİTAL ÖLÇÜMÜN TEMEL PARAMETRELERİ', R.x + 22, R.y + 30, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const items = [
    ['Dinamik aralık & IIP3', 'Güçlü bir engelleyici varken zayıf sinyali görebilme; SDR’de ADC ve ön uç ortak belirler.'],
    ['Örnekleme & saat jitteri', 'ADC bit sayısı, SNR ve örnekleme saatinin faz gürültüsü; bant içi SNR’yi doğrudan etkiler.'],
    ['Jeneratör modları', 'CW, süpürme, AWGN, iki tonlu IMD testi ve modülasyonlu çerçeve üretimi.'],
    ['Bağımsız doğrulama', 'Güç ölçer ve frekans sayacı; kablo/adaptör kaybı ve belirsizlik bütçesiyle birlikte rapor.'],
  ];
  items.forEach(([k, v], i) => {
    const yy = R.y + 56 + i * 48;
    roundRect(ctx, R.x + 22, yy + 2, 4, 32, 2); ctx.fillStyle = i % 2 ? b : a; ctx.fill();
    text(ctx, k, R.x + 38, yy + 12, { size: 10.6, family: 'body', weight: 700, color: '#f4f8fd' });
    text(ctx, v, R.x + 38, yy + 29, { size: 10.2, family: 'body', weight: 500, color: 'rgba(212,226,246,0.72)', maxWidth: R.w - 64 });
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Saha Ölçümü, EMC Ön Uyum ve Standartlar
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Saha Ölçümü, EMC Ön Uyum ve Standartlar', 'CISPR 32 Class B (10 m): 30 dBµV/m (30–230 MHz), 37 dBµV/m (230–1000 MHz). ESD ±8 kV temas, ışıyan RF bağışıklık 3 V/m.');
  // Sol: foto anechoic
  photoWithCredit(ctx, 'img/history/anechoic.webp', 80, 212, 740, 300, 'Daniel Wong-McSweeney · CC BY 4.0', {
    accent: a, t, alignY: 0.5, kenBurns: 0.045, badge: 'YARIM YANKISIZ ODA', caption: 'CISPR 32 emisyon ölçümü soğurucu odada yapılır',
  });
  // Sol alt: yakın alan probu taraması
  const P = { x: 80, y: 530, w: 740, h: 192 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 18 });
  text(ctx, 'YAKIN ALAN PROBU  ·  EMİSYON KAYNAĞINI BUL', P.x + 20, P.y + 28, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const bx = P.x + 46, by = P.y + 66, bw = 300, bh = 96;
  roundRect(ctx, bx, by, bw, bh, 8); ctx.fillStyle = 'rgba(14,38,30,0.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(52,211,153,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  // PCB izleri ve elemanlar
  for (let k = 0; k < 7; k++) { line(ctx, bx + 20, by + 14 + k * 12, bx + bw - 30, by + 14 + k * 12, { color: 'rgba(52,211,153,0.22)', lw: 1.2 }); }
  [[bx + 60, by + 30, '#fbbf24'], [bx + 120, by + 46, '#94a3b8'], [bx + 190, by + 34, '#94a3b8'], [bx + 230, by + 64, '#fb7185']].forEach(([ex, ey, col], i) => {
    roundRect(ctx, ex, ey, 34, 22, 4); ctx.fillStyle = 'rgba(8,14,26,0.9)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.stroke();
    if (i === 3) {
      // sıcak nokta
      for (let k = 0; k < 3; k++) { const rp = mod(t * 0.8 + k / 3, 1); circle(ctx, ex + 17, ey + 11, 6 + rp * 30, { stroke: withAlpha('#fb7185', (1 - rp) * 0.6), lw: 2 }); }
    }
  });
  // prob hareketi
  const prX = bx + 60 + mod(t * 0.16, 1) * 220, prY = by + 14 + Math.sin(t * 1.2) * 22;
  line(ctx, prX, prY, prX - 22, prY - 30, { color: b, lw: 2.4 });
  circle(ctx, prX, prY, 6, { fill: withAlpha(b, 0.3), stroke: b, lw: 2 });
  text(ctx, 'prob', prX - 44, prY - 34, { size: 9, family: 'mono', color: b });
  text(ctx, 'sıcak nokta: 240 MHz spur', bx + 196, by + bh + 18, { size: 9.4, family: 'mono', color: 'rgba(251,113,133,0.85)' });
  // sağ mini kartlar
  const tips = [
    ['Yakın alan probu', 'Hangi bileşen/iz ışıyor?'],
    ['LISN', 'Güç hattı iletken emisyonu'],
    ['Ferrit + ekran', 'Kablo ve muhafaza düzeltmesi'],
  ];
  tips.forEach(([k, v], i) => {
    const tx = P.x + 386, ty = P.y + 62 + i * 38;
    circle(ctx, tx + 6, ty, 3, { fill: [a, '#fbbf24', '#34d399'][i] });
    text(ctx, k, tx + 18, ty + 4, { size: 11, family: 'body', weight: 700, color: '#f4f8fd' });
    text(ctx, v, tx + 136, ty + 4, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  });

  // Sağ: EMC spektrum + limit
  const S = { x: 840, y: 212, w: 680, h: 338 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(6,11,21,0.9)', stroke: withAlpha(b, 0.25), r: 20 });
  text(ctx, 'CISPR 32 CLASS B  ·  IŞIYAN EMİSYON (10 m, QP)', S.x + 22, S.y + 28, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const gx0 = S.x + 62, gx1 = S.x + S.w - 30, gy0 = S.y + 54, gy1 = S.y + S.h - 52;
  const px = (fMHz) => gx0 + (Math.log10(fMHz / 30) / Math.log10(1000 / 30)) * (gx1 - gx0);
  const py = (v) => gy1 - clamp((v - 10) / 55, 0, 1) * (gy1 - gy0);
  [30, 50, 100, 230, 500, 1000].forEach((ff) => {
    line(ctx, px(ff), gy0, px(ff), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, ff >= 1000 ? '1 GHz' : `${ff}`, px(ff), gy1 + 18, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  [20, 30, 40, 50, 60].forEach((v) => {
    line(ctx, gx0, py(v), gx1, py(v), { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, v, gx0 - 10, py(v) + 4, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  });
  text(ctx, 'dBµV/m', gx0 - 10, gy0 - 12, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  text(ctx, 'MHz', gx1, gy1 + 34, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  // limit çizgisi
  ctx.beginPath(); ctx.moveTo(px(30), py(30)); ctx.lineTo(px(230), py(30)); ctx.lineTo(px(230), py(37)); ctx.lineTo(px(1000), py(37));
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'CISPR 32 Class B sınırı (30 / 37 dBµV/m)', px(1000) - 4, py(37) - 10, { size: 9.4, family: 'mono', weight: 600, color: '#fb7185', align: 'right' });
  // emisyon izi (tepe + gürültü)
  const peaks = [[48, 25], [96, 22], [144, 26.5], [192, 21], [238, 27.5], [288, 29.5], [320, 24], [480, 26], [600, 28.2], [720, 25], [850, 23]];
  const sweepX = gx0 + mod(t * 0.3, 1) * (gx1 - gx0);
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const ff = 30 * Math.pow(1000 / 30, i / 240);
    let v = 18 + 3 * (rand(i * 1.3 + Math.floor(t * 6) * 0.23) - 0.5);
    peaks.forEach(([f0, amp]) => { v = Math.max(v, amp - 6.5 * Math.pow(Math.log2(ff / f0) * 9, 2)); });
    const qx = px(ff), qy = py(v);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 1.8; ctx.stroke();
  line(ctx, sweepX, gy0, sweepX, gy1, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
  glowDot(ctx, px(288), py(29.5), 4.5, '#fbbf24', 10, 1);
  tag(ctx, px(288) + 8, py(29.5) - 18, '288 MHz · 29,5 (pay 0,5 dB)', { color: '#1b1303', bg: '#fbbf24', size: 9.4, weight: 700, upper: false, padX: 7, padY: 3.5 });
  // eşik altı
  text(ctx, 'Ön uyumlulukta en yakın tepe sınırın 3–6 dB altında olmalı; ölçüm belirsizliği ±3–4 dB.', S.x + 22, S.y + S.h - 16, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ alt: bağışıklık standartları
  const B = { x: 840, y: 570, w: 680, h: 152 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 18 });
  text(ctx, 'BAĞIŞIKLIK TESTLERİ  ·  IEC 61000-4 SERİSİ', B.x + 20, B.y + 28, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.5 });
  const std = [
    ['IEC 61000-4-2', 'ESD: ±4/±8 kV temas, ±8/±15 kV hava (seviye 2–4)'],
    ['IEC 61000-4-3', 'Işıyan RF alan: 80 MHz–6 GHz, 3 V/m (tipik seviye 2–3)'],
    ['IEC 61000-4-4', 'EFT: güç hattı ±1 kV, sinyal ±0,5 kV (tipik)'],
  ];
  std.forEach(([k, v], i) => {
    const yy = B.y + 56 + i * 30;
    text(ctx, k, B.x + 20, yy, { size: 10.4, family: 'mono', weight: 700, color: i === 0 ? '#fb7185' : i === 1 ? '#fbbf24' : b });
    text(ctx, v, B.x + 150, yy, { size: 10.4, family: 'body', weight: 500, color: 'rgba(214,228,247,0.78)', maxWidth: B.w - 172 });
  });
  void u;
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
