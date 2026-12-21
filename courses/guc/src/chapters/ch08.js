// Bölüm 08 — AC Motor Sürücüleri ve FOC (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, motor, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh08(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 08-1 DC motordan AC motora
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('DC Motordan AC Motora', 'DC motoru akı ve akımla kolay sürülür; asenkron motorda tork, döner alan ve kaymayla doğar.');
  // SOL: DC motor
  panel(ctx, 70, 196, 470, 344, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'DC MOTOR · ARMATÜR GERİLİMİ VE AKIMI', 92, 226, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const ang = t * 2.2;
  motor(ctx, 250, 346, 92, { angle: ang, color: accent, color2: '#94a3b8', torque: 0.7, label: 'M', t, fieldAngle: 0, alpha: 0.9 });
  // fırça + armatür devresi
  line(ctx, 120, 448, 200, 448, { color: withAlpha(accent, 0.6), lw: 2.2 });
  text(ctx, 'V_a → hız', 96, 420, { size: 10.6, family: 'mono', weight: 700, color: accent });
  text(ctx, 'I_a → tork', 96, 440, { size: 10.6, family: 'mono', weight: 700, color: accent2 });
  roundRect(ctx, 330, 300, 180, 64, 12); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'T = k_T · Φ · I_a', 344, 328, { size: 14.5, family: 'mono', weight: 600, color: '#f7fafd' });
  text(ctx, 'E = k_E · Φ · ω', 344, 350, { size: 12, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  D.paragraph(ctx, 'Tork ve akı doğal olarak diktir; hız gerilimle, tork akımla ayarlanır. Fırça ve komütatör bakım ister, kıvılcım ve hız sınırı vardır.', 92, 482, 426, { size: 11, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5, maxLines: 3 });

  // ORTA: AC asenkron motor
  panel(ctx, 560, 196, 480, 344, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ASENKRON MOTOR · DÖNER ALAN VE KAYMA', 582, 226, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const fieldA = t * 1.5;
  const slipFrac = 0.02 + 0.025 * (0.5 + 0.5 * Math.sin(t * 0.6));
  motor(ctx, 800, 350, 86, { angle: fieldA * (1 - slipFrac), color: accent2, color2: '#4ade80', torque: 0.7, label: '', t, fieldAngle: fieldA });
  // döner alan hızı ve rotor hızı okları
  text(ctx, 'döner alan n_s = 1500 d/d', 744, 468, { size: 10.4, family: 'mono', weight: 600, color: '#93e4f0', align: 'center' });
  text(ctx, `rotor n_r = ${(1500 * (1 - slipFrac)).toFixed(0)} d/d`, 744, 488, { size: 10.4, family: 'mono', weight: 600, color: '#86efac', align: 'center' });
  text(ctx, `kayma s = %${(slipFrac * 100).toFixed(1)} → f_r = s·f_s = ${(slipFrac * 50).toFixed(2)} Hz`, 744, 510, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'center' });
  // 3 faz etiketi
  ['a', 'b', 'c'].forEach((l, i) => { const a = (i / 3) * TAU - Math.PI / 2; text(ctx, l, 800 + Math.cos(a) * 106, 350 + Math.sin(a) * 106, { size: 10, family: 'mono', weight: 700, color: [accent, accent2, '#f472b6'][i], align: 'center' }); });

  // SAĞ: gerçek fotoğraf
  photo(ctx, 'img/history/electric-motor.webp', 1060, 196, 470, 344, { badge: 'ENDÜSTRİYEL MOTOR', caption: 'Elektrik motoru ve tahrik düzeneği · Wikimedia Commons', accent, t, alignY: 0.45 });

  // ALT SOL: tork-hız eğrileri
  panel(ctx, 70, 556, 920, 206, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TORK–HIZ EĞRİLERİ · DC vs V/f vs FOC', 92, 586, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const gx = 130, gy = 604, gw = 830, gh = 118;
  const mapX = (n) => gx + (n / 1800) * gw, mapY = (T) => gy + gh - (Math.min(T, 1.25) / 1.25) * gh;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  [0, 500, 1000, 1500, 1800].forEach((n) => text(ctx, `${n}`, mapX(n), gy + gh + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }));
  text(ctx, 'hız (d/d)', gx + gw, gy + gh + 32, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
  text(ctx, 'tork', gx - 8, gy + 10, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
  // eğriler
  const curves = [
    { name: 'DC serisi / bağımsız uyarma', c: '#94a3b8', f: (n) => Math.max(0.05, 1.05 - 0.25 * (n / 1500)) },
    { name: 'Asenkron V/f (sabit tork)', c: accent, f: (n) => n < 1500 ? 0.92 : Math.max(0.1, 0.92 * (1500 / n)) },
    { name: 'FOC + alan zayıflatma', c: accent2, f: (n) => n <= 1500 ? 1.0 : Math.max(0.25, 0.32 + 0.68 * (1500 / n)) },
  ];
  curves.forEach((c, i) => {
    ctx.save(); ctx.strokeStyle = c.c; ctx.lineWidth = i === 2 ? 3 : 2.2; ctx.lineJoin = 'round'; if (i === 2) { ctx.shadowColor = c.c; ctx.shadowBlur = 10; }
    ctx.beginPath();
    for (let k = 0; k <= 100; k++) { const n = (k / 100) * 1800; const X = mapX(n), Y = mapY(c.f(n)); if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.restore();
  });
  text(ctx, 'V/f: 1500 d/d üzerinde gerilim sınırı → alan zayıflar', mapX(1500) + 10, mapY(0.44), { size: 9.8, family: 'mono', weight: 600, color: accent });
  text(ctx, 'FOC: hızlı tork, geniş hız aralığı', mapX(1500) + 10, mapY(0.97), { size: 9.8, family: 'mono', weight: 600, color: accent2 });
  legend(ctx, 140, 750, curves.map((c) => ({ l: c.name, c: c.c })), { size: 10.2 });

  // ALT SAĞ: formüller
  panel(ctx, 1010, 556, 520, 206, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SENKRON HIZ VE KAYMA', 1032, 586, { size: 10.6, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  text(ctx, 'n_s = 120·f_s / p_kutup', 1032, 622, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 's = (n_s − n_r) / n_s', 1032, 658, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, '4 kutuplu, 50 Hz → n_s = 1500 d/d; s = %2 → 1470 d/d', 1032, 694, { size: 11, family: 'mono', weight: 600, color: '#fde68a' });
  text(ctx, 'f_r = s·f_s = 1 Hz · rotor bakır kaybı = s · hava aralığı gücü', 1032, 720, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Kalkışta s = 1: büyük akım, düşük tork → yumuşak başlatma gerekir.', 1032, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.5)' });
}

// ---------------------------------------------------------------------------
// 08-2 V/f kontrolü ve alan zayıflatma
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('V/f Kontrolü ve Alan Zayıflatma', 'V/f sabit → akı sabit; düşük hızda IR telafisi, anma hızı üstünde alan zayıflatma.');
  // SOL: tork & güç zarfı
  panel(ctx, 70, 196, 730, 420, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TORK VE GÜÇ ZARFI · 400 V / 50 Hz MOTOR', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const gx = 140, gy = 256, gw = 620, gh = 270;
  const mapX = (f) => gx + (f / 100) * gw, mapY = (v) => gy + gh - (v / 1.25) * gh;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  [0, 25, 50, 75, 100].forEach((f) => { D.line(ctx, mapX(f), gy, mapX(f), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${f} Hz`, mapX(f), gy + gh + 18, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  [0.5, 1.0].forEach((v) => D.line(ctx, gx, mapY(v), gx + gw, mapY(v), { color: 'rgba(160,205,220,0.08)', lw: 1 }));
  // bölgeler: sabit tork 0-50Hz, sabit güç 50-100Hz
  ctx.fillStyle = withAlpha(accent, 0.06); ctx.fillRect(gx, gy, mapX(50) - gx, gh);
  ctx.fillStyle = withAlpha(accent2, 0.07); ctx.fillRect(mapX(50), gy, mapX(100) - mapX(50), gh);
  D.line(ctx, mapX(50), gy, mapX(50), gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4, dash: [5, 5] });
  // tork zarfı: nominal 1.0 (0-50Hz), sonra 1/f (50-100Hz) ve max 1.1 lineer bölge
  ctx.strokeStyle = accent; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let k = 0; k <= 200; k++) { const f = (k / 200) * 100; const T = f <= 50 ? 1.0 : 50 / f; const X = mapX(f), Y = mapY(T); if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.shadowBlur = 0;
  // güç eğrisi (kırpılmış ölçek: P/P_nom 1.25'e kadar)
  ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.setLineDash([7, 5]); ctx.beginPath();
  for (let k = 0; k <= 200; k++) { const f = (k / 200) * 100; const P = f <= 50 ? f / 50 : 1.0; const X = mapX(f), Y = mapY(P); if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.setLineDash([]);
  // çalışma noktası: 0..100 Hz arasında gidip gelen
  const fOp = 35 + 50 * (0.5 + 0.5 * Math.sin(t * 0.45));
  const tOp = fOp <= 50 ? 0.85 : Math.max(0.3, 0.85 * 50 / fOp);
  const ox = mapX(fOp), oy = mapY(tOp);
  D.line(ctx, ox, gy, ox, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, ox, oy, 6.2, '#fff', 16, 1);
  const flux = fOp <= 50 ? 1 : 50 / fOp;
  tag(ctx, ox > gx + gw * 0.6 ? ox - 12 : ox + 12, Math.max(gy + 18, oy - 26), `f = ${fOp.toFixed(0)} Hz · akı ${(flux * 100).toFixed(0)}% · tork ${(tOp * 100).toFixed(0)}%`, { color: '#07101a', bg: '#fde68a', size: 9.8, align: ox > gx + gw * 0.6 ? 'right' : 'left', family: 'mono', weight: 700 });
  text(ctx, 'SABİT TORK BÖLGESİ · V/f = sabit', gx + 12, gy + 24, { size: 10.4, family: 'mono', weight: 700, color: accent });
  text(ctx, 'SABİT GÜÇ · ALAN ZAYIFLATMA', mapX(50) + 12, gy + 24, { size: 10.4, family: 'mono', weight: 700, color: accent2 });
  text(ctx, 'tork zarfı (T)', gx - 10, mapY(1.0), { size: 9.4, family: 'mono', color: accent, align: 'right' });
  text(ctx, 'güç (P/P_nom)', gx - 10, mapY(1.0) + 14, { size: 9.2, family: 'mono', color: accent2, align: 'right' });
  ctx.restore();
  text(ctx, 'Anma hızı (50 Hz) üzerinde gerilim 400 V’ta kalır; frekans artarken akı V/f oranıyla azalır → tork 1/f, güç sabit.', 92, 584, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // SOL ALT: V/f eğrisi
  panel(ctx, 70, 632, 730, 130, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'V/f ORANI VE DÜŞÜK HIZ IR TELAFİSİ', 92, 660, { size: 10.6, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const vx = 112, vy = 672, vw = 660, vh = 68;
  D.line(ctx, vx, vy + vh, vx + vw, vy + vh, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  // ideal V=8f lineer; IR telafisi düşük f'te eklenir; 50Hz üstünde 400V tavan
  ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.beginPath();
  for (let k = 0; k <= 100; k++) { const f = (k / 100) * 75; const base = Math.min(400, 8 * f); const boost = f < 25 ? 18 * (1 - f / 25) : 0; const V = Math.min(400, base + boost); const X = vx + (f / 75) * vw, Y = vy + vh - (V / 440) * vh; if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke();
  D.line(ctx, vx + (50 / 75) * vw, vy, vx + (50 / 75) * vw, vy + vh, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  text(ctx, '50 Hz · 400 V', vx + (50 / 75) * vw, vy + 12, { size: 9.2, family: 'mono', color: '#fde68a', align: 'center' });
  text(ctx, 'IR telafisi', vx + 26, vy + 22, { size: 9.2, family: 'mono', weight: 600, color: '#86efac' });
  text(ctx, 'V = 400 V tavanı (alan zayıflatma)', vx + vw - 4, vy + 20, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.58)', align: 'right' });

  // SAĞ ÜST: foto + hesap
  photo(ctx, 'img/history/power-lab.webp', 830, 196, 700, 260, { badge: 'SÜRÜCÜ LABORATUVARI', caption: 'Güç elektroniği ve sürücüler laboratuvarı · Wikimedia Commons', accent: accent2, t, alignY: 0.42 });
  panel(ctx, 830, 468, 700, 294, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'V/f KONTROLÜ · ÖRNEK HESAP', 852, 498, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  text(ctx, 'V/f = 400 V / 50 Hz = 8 V/Hz', 852, 536, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
  [['30 Hz', '8 × 30 = 240 V', 'akı %100'], ['10 Hz', '80 V + IR ≈ 86 V', 'akı %100'], ['75 Hz', '400 V (tavan)', 'akı %67 · tork %67']].forEach(([f, v, note], i) => {
    const y = 576 + i * 38;
    text(ctx, f, 852, y, { size: 12.6, family: 'mono', weight: 700, color: accent2 });
    text(ctx, v, 966, y, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, note, 1508, y, { size: 10.4, family: 'mono', color: i === 2 ? '#f9a8d4' : 'rgba(204,222,244,0.58)', align: 'right' });
    D.line(ctx, 852, y + 12, 1508, y + 12, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  text(ctx, 'V/f sabit tutmak akıyı sabit tutar; akı doyarsa mıknatıslanma akımı ve kayıplar hızla artar.', 852, 710, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'Skaler V/f basit ve dayanıklıdır; hızlı tork ve hassas kontrol için vektör kontrol gerekir.', 852, 736, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.5)' });
}

// ---------------------------------------------------------------------------
// 08-3 Clarke ve Park
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Vektör Kontrol: Clarke ve Park', 'Üç faz akımı → αβ (Clarke) → dönen dq (Park): AC motor DC motor gibi denetlenir.');
  // SOL: vektör diyagramı
  panel(ctx, 70, 196, 730, 420, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÜÇ FAZ → αβ → dq DÖNÜŞÜMLERİ', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const cx = 350, cy = 420, R = 168;
  // stator manyetik eksenleri a,b,c 120°
  const axes = [['a', -Math.PI / 2, accent], ['b', -Math.PI / 2 + TAU / 3, accent2], ['c', -Math.PI / 2 - TAU / 3, '#f472b6']];
  axes.forEach(([l, a, c]) => {
    line(ctx, cx - Math.cos(a) * R, cy - Math.sin(a) * R, cx + Math.cos(a) * R, cy + Math.sin(a) * R, { color: withAlpha(c, 0.32), lw: 1.8 });
    text(ctx, l, cx + Math.cos(a) * (R + 18), cy + Math.sin(a) * (R + 18), { size: 12, family: 'mono', weight: 700, color: c, align: 'center' });
  });
  // α-β durağan eksenler
  D.arrow(ctx, cx - R - 20, cy, cx + R + 20, cy, { color: 'rgba(226,232,240,0.45)', lw: 1.8, head: 9 });
  D.arrow(ctx, cx, cy + R + 20, cx, cy - R - 20, { color: 'rgba(226,232,240,0.45)', lw: 1.8, head: 9 });
  text(ctx, 'α', cx + R + 30, cy + 5, { size: 11, family: 'mono', weight: 700, color: 'rgba(226,232,240,0.7)' });
  text(ctx, 'β', cx + 4, cy - R - 26, { size: 11, family: 'mono', weight: 700, color: 'rgba(226,232,240,0.7)' });
  // dönen d-q eksenleri
  const th = t * 1.15;
  const dx = cx + Math.cos(th) * R, dy = cy - Math.sin(th) * R;
  const qx = cx - Math.sin(th) * R, qy = cy - Math.cos(th) * R;
  D.arrow(ctx, cx - Math.cos(th) * R * 0.94, cy + Math.sin(th) * R * 0.94, cx + Math.cos(th) * R * 0.94, cy - Math.sin(th) * R * 0.94, { color: withAlpha(accent, 0.7), lw: 2.2, head: 9 });
  D.arrow(ctx, cx + Math.sin(th) * R * 0.94, cy + Math.cos(th) * R * 0.94, cx - Math.sin(th) * R * 0.94, cy - Math.cos(th) * R * 0.94, { color: withAlpha(accent2, 0.7), lw: 2.2, head: 9 });
  text(ctx, 'd (akı)', cx + Math.cos(th) * (R + 16), cy - Math.sin(th) * (R + 16), { size: 10.6, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, 'q (tork)', cx - Math.sin(th) * (R + 18), cy - Math.cos(th) * (R + 18), { size: 10.6, family: 'mono', weight: 700, color: accent2, align: 'center' });
  // akım vektörü: id=0.55R, iq=0.42R (dq'da sabit)
  const idLen = 0.52 * R, iqLen = 0.42 * R;
  const vx = cx + Math.cos(th) * idLen - Math.sin(th) * iqLen;
  const vy = cy - Math.sin(th) * idLen - Math.cos(th) * iqLen;
  D.arrow(ctx, cx, cy, vx, vy, { color: '#fde68a', lw: 3.4, head: 11 });
  glowDot(ctx, vx, vy, 5, '#fff', 12, 1);
  text(ctx, 'i_s', vx + 10, vy - 8, { size: 12, family: 'mono', weight: 700, color: '#fde68a' });
  // dq bileşen izdüşümleri (kesikli)
  const pxd = cx + Math.cos(th) * idLen, pyd = cy - Math.sin(th) * idLen;
  const pxq = cx - Math.sin(th) * iqLen, pyq = cy - Math.cos(th) * iqLen;
  D.line(ctx, vx, vy, pxd, pyd, { color: withAlpha(accent2, 0.55), lw: 1.6, dash: [4, 4] });
  D.line(ctx, vx, vy, pxq, pyq, { color: withAlpha(accent, 0.55), lw: 1.6, dash: [4, 4] });
  text(ctx, 'i_q', (vx + pxq) / 2 + 10, (vy + pyq) / 2 - 4, { size: 10.4, family: 'mono', weight: 700, color: accent2 });
  text(ctx, 'i_d', (vx + pxd) / 2 + 4, (vy + pyd) / 2 - 8, { size: 10.4, family: 'mono', weight: 700, color: accent });
  // rotor konumu
  const rAng = th + 0.2;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rAng); roundRect(ctx, -18, -9, 36, 18, 5); ctx.fillStyle = withAlpha('#4ade80', 0.5); ctx.fill(); ctx.restore();
  text(ctx, `θ = ${(((th * 180 / Math.PI) % 360 + 360) % 360).toFixed(0)}°`, cx, cy + R + 48, { size: 11, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  text(ctx, 'Clarke: i_a+i_b+i_c=0 → iki bağımsız eksen', 92, 594, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // ORTA ALT: dönüşüm denklemleri
  panel(ctx, 70, 632, 730, 130, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'GENLİK KORUYUMLU DÖNÜŞÜMLER', 92, 660, { size: 10.6, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  text(ctx, 'i_α = ⅔ (i_a − ½i_b − ½i_c)      i_β = (⅔)(√3/2)(i_b − i_c)', 92, 692, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'i_d = i_α cosθ + i_β sinθ         i_q = −i_α sinθ + i_β cosθ', 92, 722, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'i_d: akı bileşeni · i_q: tork bileşeni · θ: rotor akı açısı (enkoder veya gözlemci)', 92, 748, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // SAĞ ÜST: 3 faz → dq osiloskobu
  const sc = scope(ctx, { x: 830, y: 196, w: 700, h: 306, cols: 10, rows: 8, t, reduced, title: 'ÜÇ FAZ AKIMI → d−q BİLEŞENLERİ', sub: '16 A tepe · 50 Hz elektriksel', accent, accent2, chans: [{ label: 'i_a i_b i_c', color: accent }, { label: 'i_d', color: '#4ade80' }, { label: 'i_q', color: accent2 }] });
  const iAmp = 1.0, ph2 = (t * 0.12) % 1, elec = TAU * (0.5);
  for (let k = 0; k < 3; k++) {
    trace(sc, (uu) => 0.62 * Math.sin(TAU * (uu * 1.5 - ph2) - (k * TAU) / 3), { color: [accent, '#93c5fd', '#f472b6'][k], lw: 2.2, glow: 8, yOffset: 0.58, alpha: 0.85 });
  }
  trace(sc, (uu) => 0.5, { color: '#4ade80', lw: 2.8, glow: 10, yOffset: -0.6 });
  trace(sc, (uu) => 0.36, { color: accent2, lw: 2.8, glow: 10, yOffset: -0.6 });
  refLine(sc, -0.6 + 0.5 * 0.62, 'i_d = 8 A (akı)', withAlpha('#4ade80', 0.65));
  refLine(sc, -0.6 + 0.36 * 0.62, 'i_q = 6 A (tork)', withAlpha(accent2, 0.65));
  text(ctx, 'Park dönüşümünden sonra sinüzoidler DC’ye dönüşür: PI denetleyici sıfır hata ile izler.', 852, 474, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ ALT: tork denklemi ve sayısal örnek
  panel(ctx, 830, 516, 700, 246, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TORK DENKLEMİ · IPM MOTOR', 852, 546, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  text(ctx, 'T_e = 1,5·p·[λ_m·i_q + (L_d − L_q)·i_d·i_q]', 852, 586, { size: 19, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'p = 4 kutup çifti · λ_m = 0,08 Wb · L_d = 0,25 mH · L_q = 0,55 mH', 852, 616, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  const rows = [
    ['i_d = 0, i_q = 50 A', 'T = 1,5×4×0,08×50 = 24,0 N·m'],
    ['i_d = −30 A, i_q = 50 A', 'T = 24,0 + 1,5×4×(−0,3 mH)×(−30)×50 = 26,7 N·m'],
    ['MTPA', 'i_d<0 relüktans torku ekler; aynı akımla daha çok tork'],
  ];
  rows.forEach(([l, v], i) => {
    const y = 648 + i * 32;
    text(ctx, l, 852, y, { size: 10.8, family: 'mono', weight: 700, color: accent2 });
    text(ctx, v, 1050, y, { size: 10.2, family: 'mono', color: 'rgba(226,236,248,0.82)' });
    if (i < 2) D.line(ctx, 852, y + 11, 1508, y + 11, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
}

// ---------------------------------------------------------------------------
// 08-4 FOC döngüsü ve sensörsüz
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('FOC Döngüsü ve Sensörsüz Kontrol', 'Hız → i_q* → akım PI → ters Park → SVPWM: iç halka mikrosaniyelerde, dış halka milisaniyelerde.');
  // SOL ÜST: FOC blok diyagramı
  panel(ctx, 70, 196, 940, 396, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ALAN YÖNLENDİRMELİ KONTROL · KASKAD DÖNGÜ', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  // bloklar
  block(ctx, 92, 260, 112, 56, { label: 'n* − n', sub: 'hız hatası', color: '#94a3b8', on: 1, r: 11, labelSize: 12 });
  block(ctx, 230, 260, 112, 56, { label: 'PI hız', sub: 'i_q* üretir', color: '#fde68a', on: 1, r: 11, labelSize: 12 });
  block(ctx, 368, 260, 112, 56, { label: 'i_q* − i_q', sub: 'PI akım', color: accent2, on: 1, r: 11, labelSize: 12 });
  block(ctx, 506, 260, 112, 56, { label: 'v_q*', sub: 'ters Park', color: '#c084fc', on: 1, r: 11, labelSize: 12 });
  block(ctx, 644, 260, 112, 56, { label: 'SVPWM', sub: 'inverter', color: accent, on: 1, r: 11, labelSize: 12 });
  block(ctx, 782, 260, 112, 56, { label: 'PMSM', sub: 'motor', color: '#86efac', on: 1, r: 11, labelSize: 12 });
  // id yolu (alt sıra)
  block(ctx, 230, 356, 112, 56, { label: 'i_d* = 0', sub: 'alan zayıflatma', color: '#4ade80', on: 1, r: 11, labelSize: 12 });
  block(ctx, 368, 356, 112, 56, { label: 'i_d* − i_d', sub: 'PI akım → v_d*', color: '#4ade80', on: 1, r: 11, labelSize: 12 });
  // akım geri besleme
  block(ctx, 782, 356, 112, 56, { label: 'Clarke/Park', sub: 'i_a,b,c → d,q', color: '#38bdf8', on: 1, r: 11, labelSize: 11.5 });
  block(ctx, 560, 356, 128, 56, { label: 'θ (enkoder)', sub: 'veya gözlemci', color: '#fde68a', on: 1, r: 11, labelSize: 11.5 });
  // oklar
  arrow(ctx, 206, 288, 226, 288, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  arrow(ctx, 344, 288, 364, 288, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  arrow(ctx, 482, 288, 502, 288, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  arrow(ctx, 620, 288, 640, 288, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  arrow(ctx, 758, 288, 778, 288, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  arrow(ctx, 344, 384, 364, 384, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  // ters Park'a v_d ve v_q girişi
  D.line(ctx, 424, 356, 424, 318, { color: 'rgba(204,222,244,0.4)', lw: 1.8, dash: [4, 4] });
  D.line(ctx, 478, 356, 542, 310, { color: 'rgba(204,222,244,0.4)', lw: 1.8, dash: [4, 4] });
  arrow(ctx, 478, 356, 536, 314, { color: 'rgba(204,222,244,0.5)', lw: 1.8, head: 7 });
  // geri besleme akım yolu
  ctx.save(); ctx.strokeStyle = withAlpha(accent2, 0.6); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(838, 318); ctx.quadraticCurveTo(840, 396, 900, 384); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(780, 384); ctx.lineTo(692, 384); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(560, 384); ctx.lineTo(500, 384); ctx.lineTo(500, 330); ctx.stroke(); ctx.restore();
  // θ açısı motora ve Park'a
  D.line(ctx, 624, 356, 624, 322, { color: 'rgba(253,230,138,0.45)', lw: 1.8, dash: [4, 4] });
  D.line(ctx, 562, 356, 562, 322, { color: 'rgba(253,230,138,0.45)', lw: 1.8, dash: [4, 4] });
  D.line(ctx, 838, 288, 838, 356, { color: 'rgba(253,230,138,0.45)', lw: 1.8, dash: [4, 4] });
  text(ctx, 'ölçülen akımlar', 720, 404, { size: 9.4, family: 'mono', color: 'rgba(147,197,253,0.8)' });
  // akan sinyal noktaları
  flow(ctx, 212, 288, 224, 288, { color: '#fde68a', t, count: 2, speed: 1.2, size: 3 });
  flow(ctx, 462, 288, 500, 288, { color: accent2, t, count: 2, speed: 1.2, size: 3 });
  flow(ctx, 760, 288, 778, 288, { color: accent, t, count: 2, speed: 1.4, size: 3 });
  flow(ctx, 784, 384, 700, 384, { color: '#93c5fd', t, count: 3, speed: 0.9, size: 3 });
  text(ctx, 'İç akım halkası: bant genişliği ≈ 1–2 kHz · dış hız halkası ≈ 50–150 Hz · örnekleme PWM’ye senkron', 92, 456, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'i_d = 0 (SPM) → tork ≈ 1,5·p·λ_m·i_q: tork, q ekseni akımıyla doğrudan denetlenir.', 92, 480, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.52)' });

  // SAĞ ÜST: tork adım yanıtı
  panel(ctx, 1030, 196, 500, 290, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TORK ADIM YANITI · i_q* 5 → 25 A', 1052, 226, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 1056, gy = 248, gw = 450, gh = 176;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  const mid = gy + gh * 0.62;
  D.line(ctx, gx, mid, gx + gw, mid, { color: 'rgba(255,255,255,0.16)', lw: 1.1, dash: [4, 5] });
  // tork: hızlı yükseliş, hafif aşım, oturma
  ctx.strokeStyle = accent2; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const uu = i / 260;
    let yv = 0.12;
    if (uu > 0.25) { const d = (uu - 0.25) * 12; yv = 0.12 + 0.66 * (1 - Math.exp(-d / 0.16) * Math.cos(d * 2.6)); }
    const X = gx + uu * gw, Y = mid - (yv - 0.12) * gh * 0.86;
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  // i_q takip
  ctx.strokeStyle = withAlpha(accent, 0.75); ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
  for (let i = 0; i <= 260; i++) { const uu = i / 260; const yv = uu > 0.25 ? 0.78 : 0.12; const X = gx + uu * gw, Y = mid - (yv - 0.12) * gh * 0.86; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  text(ctx, 'i_q* (komut)', gx + 8, gy + 18, { size: 9.6, family: 'mono', weight: 700, color: accent });
  text(ctx, 'T_e (gerçek)', gx + 150, gy + 18, { size: 9.6, family: 'mono', weight: 700, color: accent2 });
  text(ctx, 'yerleşme ≈ 2–4 ms · akım halkası bant genişliği yanıtı belirler', 1052, 466, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ ORTA: sensörsüz gözlemci
  panel(ctx, 1030, 506, 500, 256, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SENSÖRSÜZ KESTİRİM · GÖZLEMCİ', 1052, 536, { size: 10.8, family: 'mono', weight: 700, color: '#c084fc', ls: 1.1 });
  block(ctx, 1052, 558, 132, 56, { label: 'v_dq, i_dq', sub: 'ölçüm', color: '#38bdf8', on: 1, r: 11, labelSize: 12 });
  block(ctx, 1210, 558, 140, 56, { label: 'MODEL', sub: 'R_s, L_d, L_q, λ_m', color: '#c084fc', on: 1, r: 11, labelSize: 12 });
  block(ctx, 1376, 558, 132, 56, { label: 'θ̂, ω̂', sub: 'kestirim', color: '#86efac', on: 1, r: 11, labelSize: 12 });
  arrow(ctx, 1188, 586, 1206, 586, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  arrow(ctx, 1354, 586, 1372, 586, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 8 });
  flow(ctx, 1190, 586, 1204, 586, { color: '#c084fc', t, count: 2, speed: 1.1, size: 3 });
  // zıt EMK eğrisi (hıza bağlı)
  const ex = 1060, ey = 636, ew = 436, eh = 72;
  roundRect(ctx, ex, ey, ew, eh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  D.plot(ctx, (uu) => 0.6 * uu * Math.sin(TAU * uu * 5 + t * 2), { x: ex + 8, y: ey + eh / 2, w: ew - 16, amp: -eh * 0.42, color: '#86efac', lw: 2, samples: 140 });
  text(ctx, 'zıt EMK ∝ hız: düşük hızda çok küçük, kestirim zorlaşır', 1060, 730, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.56)' });
  text(ctx, 'Sıfır hızda açık çevrim tavsiye edilmez; I/f kaldırma veya sinyal enjeksiyonu gerekir.', 1060, 748, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  // ALT: uygulama kartları
  const apps = [
    ['ELEKTRİKLİ ARAÇ', 'Çekiş inverteri · 400/800 V · 150–500 kW', accent],
    ['ROBOT KOLLARI', 'Yüksek tork yoğunluğu, hızlı ve hassas konum', accent2],
    ['DRONLAR', 'Yüksek devir, düşük ağırlık, hızlı tork yanıtı', '#f472b6'],
    ['POMPA & KOMPRESÖR', 'Yüksek verim, geniş hız aralığı, enerji tasarrufu', '#4ade80'],
  ];
  apps.forEach(([ttl, desc, c], i) => {
    const x = 70 + i * 233, y = 606, w = 221, h = 156;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c, 0.22), r: 16 });
    text(ctx, ttl, x + 14, y + 26, { size: 10.2, family: 'mono', weight: 700, color: c, ls: 0.6 });
    D.paragraph(ctx, desc, x + 14, y + 52, w - 28, { size: 10.2, weight: 500, color: 'rgba(226,236,248,0.8)', lh: 1.42, maxLines: 3 });
    // mini animasyon: dönen vektör
    const cx2 = x + w - 32, cy2 = y + 112;
    circle(ctx, cx2, cy2, 19, { stroke: withAlpha(c, 0.3), lw: 1.4 });
    const a2 = t * 1.6 + i;
    D.arrow(ctx, cx2, cy2, cx2 + Math.cos(a2) * 16, cy2 + Math.sin(a2) * 16, { color: c, lw: 2.2, head: 6 });
    text(ctx, 'FOC', x + 14, y + 136, { size: 9.2, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.5)' });
  });
}
