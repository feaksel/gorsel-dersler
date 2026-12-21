// Bölüm 05 — PWM, Kontrol ve Döngü (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, meter, legend, sin, gateBi, tri01 } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh05(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 05-1 PWM'in Grameri
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('PWM’in Grameri', 'Taşıyıcı üçgenle referansın kesişimi darbe kenarlarını belirler: ortalama V = D·V_in.');
  // SOL: üçgen + referans + PWM
  const sc = scope(ctx, { x: 70, y: 196, w: 940, h: 370, cols: 12, rows: 8, t, reduced, title: 'SPWM KARŞILAŞTIRICI · f_c = 20 kHz', sub: 'm_a = 0,80 · m_f = 12', accent, accent2, chans: [{ label: 'V_tri', color: '#c084fc' }, { label: 'V_ref', color: accent2 }, { label: 'V_PWM', color: accent }] });
  const ma = 0.8, mf = 12;
  trace(sc, (uu) => (tri01(uu, 6) * 1.6 - 0.8), { color: '#c084fc', lw: 2.6, glow: 10, yOffset: 0.22 });
  trace(sc, (uu) => ma * Math.sin(TAU * (uu * 1.5 - (t * 0.06) % 1)), { color: accent2, lw: 2.8, glow: 12, yOffset: 0.22 });
  trace(sc, (uu) => { const tri = tri01(uu, 6) * 2 - 1; const ref = ma * Math.sin(TAU * (uu * 1.5 - (t * 0.06) % 1)); return ref > tri ? 0.55 : -0.55; }, { color: accent, lw: 2.8, glow: 10, yOffset: -0.85, samples: 640 });
  refLine(sc, 0.22 + 0.86 * 0, '', 'rgba(255,255,255,0.08)');
  // kesişim noktalarını canlı vurgula
  const refNow = ma * Math.sin(TAU * ((t * 0.06) % 1 === 0 ? 0 : 0));
  text(ctx, 'Referans > taşıyıcı → darbe 1 (Q1 iletim) · Referans < taşıyıcı → darbe 0', 100, 544, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Darbe genişliği referansın o andaki değeriyle belirlenir: D(t) = 0,5 + m_a/2 · sin(ω₁t)', 100, 564, { size: 10.4, family: 'mono', color: withAlpha(accent2, 0.8) });

  // SAĞ: modülasyon indeksi + spektrum
  panel(ctx, 1040, 196, 490, 370, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'MODÜLASYON İNDEKSİ VE SPEKTRUM', 1062, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  // m_a göstergesi 0..1.2
  const mx = 1064, my = 258, mw = 442;
  text(ctx, 'm_a = V_ref / V_tri = 0,80', 1064, 280, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  roundRect(ctx, mx, my + 36, mw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  roundRect(ctx, mx, my + 36, mw * (ma / 1.2), 12, 6); ctx.fillStyle = accent2; ctx.fill();
  D.line(ctx, mx + mw * (1 / 1.2), my + 28, mx + mw * (1 / 1.2), my + 56, { color: '#fca5a5', lw: 2 });
  text(ctx, '1,0 aşırı modülasyon sınırı', mx + mw * (1 / 1.2) - 6, my + 72, { size: 9.6, family: 'mono', color: '#fca5a5', align: 'right' });
  // spektrum: taşıyıcı çevresi kümeler
  const sx = 1064, sy = 388, sw = 442, sh = 154;
  roundRect(ctx, sx, sy, sw, sh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  const f = (hz) => sx + 20 + (hz / 60) * (sw - 36);
  // temel (1 kHz) ve taşıyıcı kümeleri (20 kHz, 40 kHz)
  const barsSpec = [[1, 0.78, accent2], [19, 0.34, '#c084fc'], [20, 0.92, '#c084fc'], [21, 0.34, '#c084fc'], [39, 0.2, '#c084fc'], [40, 0.44, '#c084fc'], [41, 0.2, '#c084fc']];
  barsSpec.forEach(([hz, amp, c], i) => {
    const x = f(hz), pulse = 0.82 + 0.18 * Math.sin(t * 2.2 + i);
    const hgt = amp * (sh - 42) * pulse;
    roundRect(ctx, x - 5, sy + sh - 24 - hgt, 10, hgt, 3); ctx.fillStyle = c; ctx.fill();
    text(ctx, hz === 1 ? 'f₁' : `${hz}k`, x, sy + sh - 8, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  });
  D.line(ctx, sx + 10, sy + sh - 24, sx + sw - 10, sy + sh - 24, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  text(ctx, 'Harmonikler f_c ve yan bantlarda kümelenir → küçük L, C yeterli', sx + sw - 10, sy + 18, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)', align: 'right' });

  // ALT: üç kart
  const cards = [
    ['GÖREV ORANI', 'D = t_on / T_s', 'Ortalama gerilim = D · V_in. Örnek: D = 0,25 → 48 V’tan 12 V ortalama. Darbe çözünürlüğü düşük çıkış geriliminde hatayı belirler.', accent],
    ['MODÜLASYON İNDEKSİ', 'm_a = V_ref / V_tri', 'm_a ≤ 1 doğrusal bölge: temel bileşen m_a ile orantılı. m_a > 1 aşırı modülasyon → doygunluk, düşük harmonikler hızla yükselir.', accent2],
    ['HARMONİKLERİ TAŞIMAK', 'f_sw ↑ → filtre küçülür', 'Anahtarlama kaybı f_sw ile doğru orantılı artar. 20 kHz yerine 300 kHz: filtre belirgin küçülür, kayıp 15 kat artar.', '#f472b6'],
  ];
  cards.forEach(([ttl, f, desc, col], i) => {
    const x = 70 + i * 495, y = 590, w = 470, h = 170;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(col, 0.22), r: 16 });
    text(ctx, ttl, x + 20, y + 30, { size: 10.8, family: 'mono', weight: 700, color: col, ls: 1.1 });
    text(ctx, f, x + 20, y + 62, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
    D.paragraph(ctx, desc, x + 20, y + 86, w - 40, { size: 11.4, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5, maxLines: 4 });
  });
}

// ---------------------------------------------------------------------------
// 05-2 Gerilim Modu / Akım Modu
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Gerilim Modu ve Akım Modu Kontrol', 'İç akım halkası LC’nin ikinci kutbunu kaldırır; ama D > 0,5’te eğim telafisi ister.');
  // SOL: gerilim modu
  panel(ctx, 70, 196, 730, 250, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'GERİLİM MODU KONTROL', 92, 226, { size: 11, family: 'mono', weight: 700, color: '#94a3b8', ls: 1.2 });
  const vy = 336;
  block(ctx, 92, vy - 34, 120, 68, { label: 'V_ref − V_o', sub: 'hata', color: '#94a3b8', on: 1, r: 12, labelSize: 12 });
  block(ctx, 248, vy - 34, 128, 68, { label: 'HATA YÜKS.', sub: 'kompanzatör', color: '#94a3b8', on: 1, r: 12, labelSize: 12 });
  block(ctx, 412, vy - 34, 138, 68, { label: 'PWM KIYAS.', sub: 'V_c ↔ üçgen', color: '#c084fc', on: 1, r: 12, labelSize: 12 });
  block(ctx, 586, vy - 34, 130, 68, { label: 'GÜÇ KATI', sub: 'LC filtre', color: accent, on: 1, r: 12, labelSize: 12 });
  arrow(ctx, 214, vy, 244, vy, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  arrow(ctx, 378, vy, 408, vy, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  arrow(ctx, 552, vy, 582, vy, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  // geri besleme
  ctx.save(); ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(650, vy + 40); ctx.quadraticCurveTo(360, vy + 96, 152, vy + 38); ctx.stroke(); ctx.restore();
  flow(ctx, 640, vy + 48, 170, vy + 46, { color: accent, t, count: 5, speed: 0.6, curve: 0.18, size: 3.2 });
  text(ctx, 'iki kutup (LC) + ESR sıfırı → Tip III kompanzasyon', 92, 428, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // SAĞ: akım modu
  panel(ctx, 820, 196, 710, 250, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TEPE AKIM MODU KONTROL', 842, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  block(ctx, 842, vy - 34, 124, 68, { label: 'V_ref − V_o', sub: 'hata', color: '#94a3b8', on: 1, r: 12, labelSize: 12 });
  block(ctx, 1000, vy - 34, 132, 68, { label: 'V_c', sub: 'akım eşiği', color: accent, on: 1, r: 12, labelSize: 12 });
  block(ctx, 1166, vy - 34, 150, 68, { label: 'I_L ↔ V_c', sub: 'SR latch + eğim', color: accent2, on: 1, r: 12, labelSize: 12 });
  block(ctx, 1346, vy - 34, 156, 68, { label: 'GÜÇ KATI', sub: 'L · R yük', color: accent, on: 1, r: 12, labelSize: 12 });
  arrow(ctx, 966, vy, 996, vy, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  arrow(ctx, 1132, vy, 1162, vy, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  arrow(ctx, 1316, vy, 1342, vy, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  ctx.save(); ctx.strokeStyle = withAlpha(accent2, 0.5); ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(1420, vy + 40); ctx.quadraticCurveTo(1100, vy + 102, 902, vy + 38); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1400, vy + 36); ctx.quadraticCurveTo(1280, vy + 84, 1242, vy + 38); ctx.stroke(); ctx.restore();
  text(ctx, 'i_L ölçümü', 1300, vy + 88, { size: 9.6, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'LC ikinci kutbu bastırılır → tek kutuplu döngü', 842, 428, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // ORTA: karşılaştırma osiloskobu
  const sc = scope(ctx, { x: 70, y: 464, w: 960, h: 296, cols: 12, rows: 6, t, reduced, title: 'TEPE AKIM MODU · EĞİM TELAFİSİ', sub: '48 V → 36 V · D = 0,75 · L = 10 µH', accent, accent2, chans: [{ label: 'I_L', color: accent2 }, { label: 'V_c + rampa', color: accent }] });
  const ph = (t * 0.14) % 1;
  // I_L: D=0.75 yükseliş, 0.25 düşüş; 1.2 A/µs vs 3.6 A/µs → normalize: rise slope 0.55, fall steeper 1.65
  trace(sc, (uu) => {
    const p = mod(uu * 2 + ph, 1);
    if (p < 0.75) return -0.55 + 1.1 * (p / 0.75) * 0.8;
    return 0.33 - 0.88 * ((p - 0.75) / 0.25);
  }, { color: accent2, lw: 2.8, glow: 12, yOffset: 0.36, samples: 640 });
  // eğim telafili eşik: azalan testere V_c + m_a
  trace(sc, (uu) => {
    const p = mod(uu * 2 + ph, 1);
    return 0.35 - 0.45 * p;
  }, { color: accent, lw: 2.6, glow: 10, yOffset: 0.36, dash: [6, 4] });
  refLine(sc, 0.36 - 0.55 * 0.86 * 0.55, 'V_c (sabit)', withAlpha(accent, 0.55));
  text(ctx, 'm_1 = (V_in−V_o)/L = 1,2 A/µs · m_2 = V_o/L = 3,6 A/µs · m_a ≈ 1,8 A/µs > (m_2−m_1)/2', 100, 736, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  // tepe noktaları
  for (let k = 0; k < 2; k++) {
    const p = mod(k / 2 - ph + 0.75 / 2, 1);
    // ikinci periyodun başlangıç noktası: p=0.75
  }

  // SAĞ ALT: eğim telafisi kartı
  panel(ctx, 1050, 464, 480, 296, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'NEDEN EĞİM TELAFİSİ?', 1072, 496, { size: 11, family: 'mono', weight: 700, color: '#fb7185', ls: 1.1 });
  text(ctx, 'm_a > (m_2 − m_1)/2', 1072, 536, { size: 24, family: 'display', weight: 600, color: '#f7fafd' });
  D.paragraph(ctx, 'D > 0,5 iken kesim eğimi m_2 başlangıç eğimi m_1’den büyüktür. Küçük bir bozulma her periyotta büyüyerek f_sw/2’de alt harmonik salınım yaratır. Yapay rampa eklemek döngüyü kararlı kılar.', 1072, 558, 436, { size: 11.4, weight: 500, color: 'rgba(214,227,245,0.7)', lh: 1.52, maxLines: 5 });
  D.line(ctx, 1072, 664, 1508, 664, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  [['Karşılaştırma', 'Tepe akım V_c’ye ulaşınca darbe kapanır'], ['Körleme', 'Leading-edge spike ölçümden önce maskelenir'], ['Kazanç', 'Akım modu: tek kutuplu, kolay kompanzasyon']].forEach(([l, v], i) => {
    text(ctx, l, 1072, 690 + i * 25, { size: 10.2, family: 'mono', weight: 700, color: accent });
    text(ctx, v, 1178, 690 + i * 25, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  });
}

// ---------------------------------------------------------------------------
// 05-3 Geri besleme ve kompanzasyon
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Geri Besleme ve Kompanzasyon', 'LC çift kutbu −180° faz çeker; Tip III kompanzatör kesişimde 50°+ faz payı bırakır.');
  // SOL: Bode
  panel(ctx, 70, 196, 800, 452, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'AÇIK DÖNGÜ BODE · BUCK 10 µH / 470 µF', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const gx = 118, gw = 700, gyG = 252, ghG = 150, gyP = 432, ghP = 132;
  const mapX = (f) => gx + ((Math.log10(f) - 2) / 4) * gw;
  // kazanç ekseni: -40..+40 dB
  const mapG = (db) => gyG + ghG - ((db + 40) / 80) * ghG;
  const mapPh = (deg) => gyP + ghP - ((deg + 270) / 360) * ghP;
  [['KAZANÇ (dB)', gyG, ghG, mapG], ['FAZ (°)', gyP, ghP, mapPh]].forEach(([lab, gy, gh]) => {
    roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    for (let d = 100; d <= 1e6; d *= 10) D.line(ctx, mapX(d), gy, mapX(d), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 });
    text(ctx, lab, gx - 10, gy + 14, { size: 9.4, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.55)', align: 'right' });
  });
  // frekans işaretleri
  [[100, '100'], [1e3, '1k'], [1e4, '10k'], [1e5, '100k'], [1e6, '1M']].forEach(([f, l]) => text(ctx, l, mapX(f), gyP + ghP + 20, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }));
  // kazanç eğrisi: integrator -20dB/dec + LC çift kutbu f0=2.32k (-40dB/dec) + kompanzatör iki sıfır (2.5k, 4k) (+40dB/dec) → sonra kutuplar
  // fiziksel kırılma modeli: integratör + LC çift kutbu + Tip III sıfırları (1,2k / 2,4k) + kompanzatör kutupları (40k / 120k) + ESR sıfırı (159k)
  const f0 = 3250, fz1 = 1200, fz2 = 2400, fp1 = 40000, fp2 = 120000, fesr = 159000;
  const at = (f, fc) => Math.atan(f / fc) / (Math.PI / 2);
  const gainDb = (f) => {
    const L = (r) => 10 * Math.log10(1 + r * r);
    const raw = -20 * Math.log10(f / 100) - 2 * L(f / f0) + L(f / fz1) + L(f / fz2) - L(f / fp1) - L(f / fp2) + L(f / fesr);
    return raw + 40.35;
  };
  const phaseDeg = (f) => -90 - 180 * at(f, f0) + 90 * at(f, fz1) + 90 * at(f, fz2) - 90 * at(f, fp1) - 90 * at(f, fp2) + 90 * at(f, fesr);
  // çizim
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) { const f = 10 ** (2 + (4 * i) / 240); const db = gainDb(f); const X = mapX(f), Y = mapG(db); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) { const f = 10 ** (2 + (4 * i) / 240); const ph = phaseDeg(f); const X = mapX(f), Y = mapPh(ph); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // 0 dB çizgisi ve kesişim
  D.line(ctx, gx, mapG(0), gx + gw, mapG(0), { color: 'rgba(255,255,255,0.22)', lw: 1.3, dash: [5, 5] });
  text(ctx, '0 dB', gx - 10, mapG(0) + 3, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  const fc = 30000;
  D.line(ctx, mapX(fc), gyG, mapX(fc), gyP + ghP, { color: '#fde68a', lw: 1.6, dash: [5, 5] });
  glowDot(ctx, mapX(fc), mapG(0), 5.6, '#fde68a', 14, 1);
  const phAtFc = phaseDeg(fc), margin = 180 + phAtFc;
  glowDot(ctx, mapX(fc), mapPh(phAtFc), 5.6, '#fde68a', 14, 1);
  tag(ctx, mapX(fc) - 14, gyG + 18, 'f_c = 30 kHz = f_sw/10', { color: '#07101a', bg: '#fde68a', size: 9.8, align: 'right', family: 'mono', weight: 700 });
  tag(ctx, mapX(fc) + 14, gyP + 26, `faz payı ≈ ${Math.round(margin)}°`, { color: '#07101a', bg: '#86efac', size: 10, family: 'mono', weight: 700 });
  // f0 işareti
  D.line(ctx, mapX(f0), gyG, mapX(f0), gyG + ghG, { color: 'rgba(244,114,182,0.5)', lw: 1.4, dash: [3, 4] });
  text(ctx, 'f₀ ≈ 2,3 kHz', mapX(f0) + 6, gyG + ghG - 8, { size: 9.4, family: 'mono', color: '#f9a8d4' });
  text(ctx, 'faz payı hedefi 45–60° · kazanç payı ≥ 6–10 dB', 92, 624, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'f₀ = 1/(2π√(LC)) = 2,32 kHz · ESR sıfırı 1/(2π·R_C·C) ≈ 16,9 kHz (R_C=20 mΩ)', 92, 644, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  // SAĞ: yük sıçraması yanıtı
  panel(ctx, 890, 196, 640, 420, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'YÜK SIÇRAMASI · 2 A → 7 A', 912, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const sc = { sx: 922, sy: 250, sw: 578, sh: 190, fx: (x) => 922 + x * 578, fy: (v) => 345 - v * 86 };
  roundRect(ctx, sc.sx, sc.sy, sc.sw, sc.sh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, sc.sx, sc.sy, sc.sw, sc.sh, 8); ctx.clip();
  D.line(ctx, sc.sx, 345, sc.sx + sc.sw, 345, { color: 'rgba(255,255,255,0.18)', lw: 1.2, dash: [4, 5] });
  text(ctx, '12,00 V', sc.sx + 8, 338, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  // gerilim: yük sıçraması anında düşüş ve toparlanma
  ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const uu = i / 260;
    let dv = 0;
    if (uu > 0.36) {
      const d = (uu - 0.36) * 10;
      dv = -0.56 * Math.exp(-d / 0.42) * Math.cos(d * 4.2);
    }
    const X = sc.sx + uu * sc.sw, Y = 345 - dv * 86;
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  // yük akımı adımı
  ctx.strokeStyle = accent2; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.beginPath();
  for (let i = 0; i <= 260; i++) { const uu = i / 260; const I = uu < 0.36 ? 0.12 : 0.72; const X = sc.sx + uu * sc.sw, Y = 432 - I * 100; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  text(ctx, 'i_yük (2 → 7 A)', sc.sx + sc.sw - 8, sc.sy + sc.sh - 24, { size: 10, family: 'mono', weight: 700, color: accent2, align: 'right' });
  text(ctx, 'V_out: ~150 mV sapma, ~3 anahtarlama çevriminde toparlanma', sc.sx + 12, 462, { size: 11, family: 'mono', weight: 600, color: '#fde68a' });
  // sayısal kutular
  const sq = [['Sapma', '≈ 150 mV (%1,25)'], ['Toparlanma', '≈ 3 anahtarlama çevrimi'], ['Aşım', 'tek tepe, sönümlü'], ['Faz payı', `≈ ${Math.round(margin)}° → hedef içinde`]];
  sq.forEach(([l, v], i) => {
    const y = 492 + i * 30;
    text(ctx, l, 912, y, { size: 10.8, family: 'body', weight: 500, color: 'rgba(204,222,244,0.58)' });
    text(ctx, v, 1508, y, { size: 11, family: 'mono', weight: 600, color: i === 3 ? '#86efac' : '#f4f8fd', align: 'right' });
    D.line(ctx, 912, y + 10, 1508, y + 10, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });

  // ALT: kompanzasyon kartları
  const cards = [
    ['ÇİFT KUTUP', 'LC: −40 dB/dekad, −180°', 'f₀ = 1/(2π√(LC)) = 2,32 kHz. Yüksek Q rezonans tepesi yapar; kompanzatör bu tepeyi bastırır.', '#f472b6'],
    ['ESR SIFIRI', 'R_C: +20 dB/dekad, +90°', 'Kondansatör ESR’si f_z = 1/(2π R_C C) sıfırı ekler. Düşük ESR’li polimer/MLCC’de sıfır çok yükseğe kayar.', accent2],
    ['KESİŞİM SEÇİMİ', 'f_c ≈ f_sw / 10', 'f_sw 300 kHz ise f_c ≈ 30 kHz. Daha yüksek f_c hızlı yanıt ama daha az faz payı ve gürültüye duyarlılık demektir.', '#86efac'],
  ];
  cards.forEach(([ttl, f, desc, col], i) => {
    const x = 70 + i * 495, y = 656, w = 470, h = 128;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(col, 0.22), r: 16 });
    text(ctx, ttl, x + 18, y + 28, { size: 10.6, family: 'mono', weight: 700, color: col, ls: 1.1 });
    text(ctx, f, x + 18, y + 54, { size: 17, family: 'display', weight: 600, color: '#f7fafd' });
    D.paragraph(ctx, desc, x + 18, y + 76, w - 36, { size: 10.8, weight: 500, color: 'rgba(214,227,245,0.66)', lh: 1.48, maxLines: 3 });
  });
}

// ---------------------------------------------------------------------------
// 05-4 Ölü zaman, shoot-through ve dijital kontrol
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Ölü Zaman, Shoot-Through ve Dijital Kontrol', 'İki anahtar asla aynı anda iletime girmemeli; dijital denetleyicide örnekleme PWM’ye senkron olmalı.');
  // ÜST: zamanlama osiloskobu
  const sc = scope(ctx, { x: 70, y: 196, w: 1460, h: 316, cols: 16, rows: 8, t, reduced, title: 'YARIM KÖPRÜ · ÖLÜ ZAMAN VE SHOOT-THROUGH', sub: 't_d = 200 ns · f_sw = 20 kHz', accent, accent2, chans: [{ label: 'V_GS,H', color: accent }, { label: 'V_GS,L', color: accent2 }, { label: 'V_PHASE', color: '#fde68a' }] });
  const td = 0.022, dd = 0.45, ph = mod(t * 0.12, 1);
  const gh = (uu) => { const p = mod(uu * 2 + ph, 1); return p < dd ? 1 : 0; };
  const gl = (uu) => { const p = mod(uu * 2 + ph, 1); return p >= dd + td && p < 1 - td ? 1 : 0; };
  trace(sc, (uu) => (gh(uu) ? 0.7 : -0.2) + 0.95, { color: accent, lw: 2.7, glow: 10, samples: 700 });
  trace(sc, (uu) => (gl(uu) ? 0.7 : -0.2) + 0.12, { color: accent2, lw: 2.7, glow: 10, samples: 700 });
  trace(sc, (uu) => (gh(uu) ? 0.52 : gl(uu) ? -0.52 : 0) - 0.82, { color: '#fde68a', lw: 2.7, glow: 10, samples: 700 });
  // ölü zaman bantları + tehlike hayali bandı
  for (let k = 0; k < 2; k++) {
    const c = mod(k / 2 - ph, 1);
    const x1 = sc.sx + c * sc.sw;
    ctx.fillStyle = withAlpha('#4ade80', 0.17); ctx.fillRect(x1, sc.sy, sc.sw * td, sc.sh);
    const xh = sc.sx + c * sc.sw + sc.sw * 0.25;
    ctx.fillStyle = withAlpha('#fb7185', 0.1); ctx.fillRect(xh, sc.sy, sc.sw * 0.025, sc.sh);
    if (k === 0) D.tag(ctx, x1 + (sc.sw * td) / 2, sc.sy + 18, 't_d', { color: '#052e1a', bg: '#86efac', size: 9.8, align: 'center', padX: 6, padY: 3, r: 5, family: 'mono', weight: 700 });
  }
  refLine(sc, 0.95 + 0.7 * 0.9, 'V_GS,H (üst)', withAlpha(accent, 0.7));
  refLine(sc, 0.12 + 0.7 * 0.9, 'V_GS,L (alt)', withAlpha(accent2, 0.7));
  refLine(sc, -0.82 + 0.52 * 0.62, 'V_PHASE (0 / V_bus)', withAlpha('#fde68a', 0.6));
  D.tag(ctx, 96, 492, '⚠ shoot-through’u önle: V_GS,H düşer → ölü zaman → V_GS,L yükselir', { color: '#fee2e2', bg: 'rgba(239,68,68,0.24)', border: 'rgba(248,113,113,0.55)', size: 10, align: 'left', family: 'mono', weight: 700 });

  // ALT SOL: ölü zaman optimumu
  panel(ctx, 70, 520, 700, 242, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÖLÜ ZAMAN ÖDÜNLEŞİMİ · KAYIP', 92, 550, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const gx = 112, gy = 574, gw = 614, gH = 140;
  D.line(ctx, gx, gy + gH, gx + gw, gy + gH, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  D.line(ctx, gx, gy, gx, gy + gH, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  const tdNow = 0.28 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.5));
  D.plot(ctx, (uu) => 0.72 - 0.42 * Math.exp(-((uu - 0.34) ** 2) / 0.018) + 0.3 * uu * uu, { x: gx, y: gy + gH, w: gw, amp: -gH, color: accent, lw: 2.8, samples: 120, glow: 10 });
  D.line(ctx, gx + tdNow * gw, gy, gx + tdNow * gw, gy + gH, { color: '#fde68a', lw: 1.6, dash: [4, 4] });
  glowDot(ctx, gx + tdNow * gw, gy + gH - (0.72 - 0.42 * Math.exp(-((tdNow - 0.34) ** 2) / 0.018) + 0.3 * tdNow * tdNow) * gH, 5.2, '#fde68a', 12, 1);
  text(ctx, 'kısa: shoot-through riski', gx + 4, gy + 16, { size: 9.6, family: 'mono', color: '#fca5a5' });
  text(ctx, 'uzun: gövde diyodu kaybı', gx + gw, gy + 74, { size: 9.6, family: 'mono', color: '#fdba74', align: 'right' });
  text(ctx, 'optimum t_d', gx + 0.34 * gw, gy + gH - 12, { size: 9.4, family: 'mono', weight: 700, color: '#86efac' });
  text(ctx, 't_d: tipik 100–500 ns · SiC/GaN’de daha kısa; sürücü gecikme farkı ve sıcaklık payı eklenir', gx, gy + gH + 34, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // ALT SAĞ: dijital kontrol zamanlaması
  panel(ctx, 790, 520, 740, 242, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'DİJİTAL KONTROL · ÖRNEKLEME VE GECİKME', 812, 550, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const blocks = [['ADC', 'PWM ortası', '#5ad7e8'], ['DSP', 'hesap 1–2 µs', '#c084fc'], ['PWM', 'sonraki periyot', accent]];
  blocks.forEach(([l, s, c], i) => {
    const x = 814 + i * 170;
    block(ctx, x, 576, 146, 60, { label: l, sub: s, color: c, on: 1, r: 12, labelSize: 14 });
    if (i < 2) arrow(ctx, x + 150, 606, x + 166, 606, { color: withAlpha(c, 0.7), lw: 2, head: 8 });
  });
  // PWM çerçeve zaman çizelgesi
  const tx = 814, ty = 660, tw = 692;
  for (let k = 0; k < 4; k++) {
    const x = tx + (k / 4) * tw;
    D.line(ctx, x, ty, x, ty + 26, { color: 'rgba(204,222,244,0.25)', lw: 1.2 });
    D.line(ctx, x, ty - 16, x + tw / 4, ty - 16, { color: k % 2 ? withAlpha(accent, 0.4) : 'rgba(204,222,244,0.2)', lw: 2 });
  }
  // örnekleme oku ortada
  for (let k = 0; k < 4; k++) { const cx = tx + (k + 0.5) * (tw / 4); glowDot(ctx, cx, ty + 8, 4.2, accent2, 12, k === 1 ? 1 : 0.55); }
  D.arrow(ctx, tx + 1.5 * (tw / 4), ty + 22, tx + 2 * (tw / 4), ty + 22, { color: '#fde68a', lw: 2, head: 8 });
  text(ctx, '1,5·T_s', tx + 1.75 * (tw / 4), ty + 38, { size: 9.6, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  text(ctx, 'Örnekleme → hesap → güncelleme gecikmesi ≈ 1,5 T_s; 200 kHz’de 7,5 µs → 20 kHz kesişimde 54° faz kaybı.', 812, 738, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'Çözüm: PWM başında örnekleme, çift güncelleme veya öngörülü kontrol. Çevrim bazlı akım sınırı donanımda kalır.', 812, 754, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.48)' });
}
