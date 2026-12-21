// Bölüm 03 — Buck, Boost, Buck-Boost (5 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh03(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else if (s === 3) scene4(E);
  else scene5(E);
}

// ---------------------------------------------------------------------------
// 03-1 Buck: Volt-Saniye Dengesi
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Buck: Volt-Saniye Dengesi', '48 V → 12 V, D = 0,25: endüktörün +V·s ve −V·s alanları eşitlenince V_out = D·V_in.');
  const Dd = 0.25, ph = (t * 0.18) % 1;
  const sc = scope(ctx, { x: 70, y: 196, w: 900, h: 336, cols: 10, rows: 8, t, reduced, title: 'BUCK · 48 V → 12 V / 5 A', sub: 'f = 250 kHz · L = 22 µH', accent, accent2, chans: [{ label: 'V_SW', color: accent }, { label: 'I_L', color: accent2 }] });
  // V_SW: 0 / 48 V; I_L: 5 A ± 0.82 A testere
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); return p < Dd ? 0.75 : -0.72; }, { color: accent, lw: 3, glow: 12, yOffset: 0.45, samples: 520 });
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); const ramp = p < Dd ? p / Dd : 1 - (p - Dd) / (1 - Dd); return -0.25 + 0.42 * (ramp - 0.5); }, { color: accent2, lw: 3, glow: 12, yOffset: -0.6, samples: 520 });
  refLine(sc, 0.45 + 0.75 * 0.86, '+48 V (Q1 iletimde)', withAlpha(accent, 0.7));
  refLine(sc, 0.45 - 0.72 * 0.86, '0 V (diyot iletimde)', withAlpha(accent, 0.55));
  refLine(sc, -0.6 - 0.25 * 0.86, 'I_ort = 5 A', withAlpha(accent2, 0.7));
  // iletim / kesim bölgeleri
  const xOn = sc.sx + D.mod(0.0 - ph, 1) * sc.sw;
  text(ctx, 'Q1 İLETİM', sc.sx + 16, sc.sy + 18, { size: 10.5, family: 'mono', weight: 700, color: '#fde68a' });
  text(ctx, 'Q1 KESİM · diyot', sc.sx + sc.sw - 16, sc.sy + 18, { size: 10.5, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.65)', align: 'right' });
  text(ctx, 'ΔI_L = (V_in − V_out)·D / (L·f) = 36×0,25 / (22 µH × 250 kHz) = 1,64 A', 100, 512, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.62)' });

  // ALT SOL: buck devresi
  panel(ctx, 70, 554, 900, 208, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'BUCK GÜÇ KATI · AKIM YOLU', 92, 582, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const p = mod(t * 0.18, 1), on = p < Dd;
  const y1 = 654, y2 = 716;
  line(ctx, 110, y1, 760, y1, { color: withAlpha(accent, 0.45), lw: 2.2 });
  line(ctx, 110, y2, 760, y2, { color: 'rgba(160,180,210,0.3)', lw: 2.2 });
  text(ctx, '48 V', 110, y1 - 12, { size: 11.5, family: 'mono', weight: 700, color: accent });
  // Q1
  roundRect(ctx, 190, y1 - 16, 70, 32, 8); ctx.fillStyle = on ? withAlpha(accent, 0.32) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, on ? 0.95 : 0.35); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'Q1', 225, y1 + 5, { size: 12, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
  text(ctx, on ? 'D = 0,25 → iletim' : 'kesim', 225, y1 + 42, { size: 10, family: 'mono', weight: 600, color: on ? '#86efac' : 'rgba(204,222,244,0.5)', align: 'center' });
  // switch node + diyot aşağı
  const nx = 340;
  line(ctx, 260, y1, nx, y1, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  line(ctx, nx, y1, nx, y1 + 22, { color: withAlpha(accent2, 0.5), lw: 2.2 });
  ctx.save(); ctx.translate(nx, y1 + 42); ctx.rotate(-Math.PI / 2); diode(ctx, 0, 0, 11, { on: on ? 0.1 : 1, color: '#fb923c' }); ctx.restore();
  line(ctx, nx, y1 + 60, nx, y2, { color: 'rgba(160,180,210,0.35)', lw: 2.2 });
  text(ctx, 'D', nx - 26, y1 + 46, { size: 11, family: 'mono', weight: 700, color: '#fb923c' });
  // L + C + yük
  line(ctx, nx, y1, 390, y1, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  coil(ctx, 450, y1, 110, { color: '#ffd166', t, amp: 12, turns: 4, lw: 2.6, label: '22 µH' });
  line(ctx, 510, y1, 660, y1, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  ctx.save(); ctx.translate(660, y1 + 44); cap(ctx, 0, 0, 58, { color: accent2, charge: 0.8, label: '100 µF' }); ctx.restore();
  line(ctx, 660, y1, 760, y1, { color: withAlpha('#ffd166', 0.6), lw: 2.4 });
  roundRect(ctx, 742, y1 + 10, 44, 42, 8); ctx.strokeStyle = withAlpha('#ffd166', 0.7); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'YÜK', 764, y1 + 36, { size: 9.5, family: 'mono', weight: 700, color: '#ffd166', align: 'center' });
  text(ctx, '12 V · 5 A', 820, y1 + 38, { size: 12, family: 'mono', weight: 700, color: '#fde68a' });
  // akım yolu vurgusu
  const pathPts = on
    ? [[130, y1], [340, y1], [500, y1], [740, y1]]
    : [[340, y2], [340, y1 + 46], [340, y1], [500, y1], [740, y1]];
  for (let k = 0; k < pathPts.length - 1; k++) {
    flow(ctx, pathPts[k][0], pathPts[k][1], pathPts[k + 1][0], pathPts[k + 1][1], { color: on ? accent : '#fb923c', t, count: 3, speed: 0.9, size: 3.4 });
  }
  text(ctx, on ? 'Q1 iletimde: L şarj olur (V_L = +36 V)' : 'Q1 kesimde: L boşalır (V_L = −12 V)', 92, 744, { size: 10.6, family: 'mono', weight: 600, color: on ? '#fde68a' : '#fdba74' });

  // SAĞ: volt-saniye dengesi ve denklem
  panel(ctx, 990, 196, 540, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'VOLT-SANİYE DENGESİ', 1014, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const gx = 1030, gy = 262, gw = 460, gh = 172, midY = gy + gh / 2;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  line(ctx, gx, midY, gx + gw, midY, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  const xD = gx + gw * 0.25;
  // +36V alanı (D aralığı) ve −12V alanı (1−D aralığı)
  D.polygon(ctx, [[gx, midY], [xD, midY], [xD, gy + 34], [gx, gy + 34]], { fill: withAlpha(accent, 0.22), stroke: withAlpha(accent, 0.7), lw: 1.8 });
  D.polygon(ctx, [[xD, midY], [gx + gw, midY], [gx + gw, gy + gh - 8], [xD, gy + gh - 8]], { fill: withAlpha('#fb923c', 0.2), stroke: withAlpha('#fb923c', 0.7), lw: 1.8 });
  text(ctx, '+36 V', gx + gw * 0.125, gy + 64, { size: 15, family: 'display', weight: 600, color: accent, align: 'center' });
  text(ctx, '× 0,25 = +9 V·s', gx + gw * 0.125, gy + 86, { size: 10.4, family: 'mono', color: 'rgba(255,226,184,0.75)', align: 'center' });
  text(ctx, '−12 V', gx + gw * 0.62, gy + gh - 44, { size: 15, family: 'display', weight: 600, color: '#fb923c', align: 'center' });
  text(ctx, '× 0,75 = −9 V·s', gx + gw * 0.62, gy + gh - 22, { size: 10.4, family: 'mono', color: 'rgba(255,200,160,0.75)', align: 'center' });
  text(ctx, 'V_L (V)', gx - 6, gy + 12, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'D·T_s', xD, gy + gh + 18, { size: 10, family: 'mono', color: accent, align: 'center' });
  text(ctx, '(1−D)·T_s', xD + (gx + gw - xD) / 2, gy + gh + 18, { size: 10, family: 'mono', color: '#fb923c', align: 'center' });
  text(ctx, 'net alan = 0', gx + gw - 4, gy - 8, { size: 10.4, family: 'mono', weight: 700, color: '#86efac', align: 'right' });

  text(ctx, 'V_out = D · V_in', 1014, 486, { size: 28, family: 'display', weight: 600, color: '#f7fafd' });
  const rows = [
    ['Görev oranı D', '0,250'],
    ['Çıkış gerilimi', '12,0 V'],
    ['ΔI_L', '1,64 A (5 A’in %32,7’si)'],
    ['L_sınır', '3,6 µH → 22 µH CCM’de'],
    ['ΔV_out', '16,4 mV (%0,14)'],
  ];
  rows.forEach(([l, v], i) => {
    const y = 508 + i * 38;
    D.line(ctx, 1014, y, 1506, y, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, l, 1014, y + 25, { size: 11.2, family: 'body', weight: 500, color: 'rgba(204,222,244,0.58)' });
    text(ctx, v, 1506, y + 25, { size: 11.4, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  });
  text(ctx, 'D = 0,25 → çıkış girişin dörtte biri', 1014, 736, { size: 10.8, family: 'mono', color: withAlpha(accent, 0.85) });
}

// ---------------------------------------------------------------------------
// 03-2 Boost
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Boost: Gerilimi Yukarı Çekmek', '12 V → 48 V, D = 0,75: çıkış V_in/(1−D); giriş akımı süreklidir, kontrol RHPZ ile zorlaşır.');
  const Dd = 0.75, ph = (t * 0.18) % 1;
  const sc = scope(ctx, { x: 70, y: 196, w: 900, h: 336, cols: 10, rows: 8, t, reduced, title: 'BOOST · 12 V → 48 V / 2 A', sub: 'f = 200 kHz · L = 47 µH', accent, accent2, chans: [{ label: 'V_L', color: accent }, { label: 'I_L', color: accent2 }] });
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); return p < Dd ? 0.34 : -0.56; }, { color: accent, lw: 3, glow: 12, yOffset: 0.38, samples: 520 });
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); const ramp = p < Dd ? p / Dd : 1 - (p - Dd) / (1 - Dd); return -0.3 + 0.38 * (ramp - 0.5); }, { color: accent2, lw: 3, glow: 12, yOffset: -0.62, samples: 520 });
  refLine(sc, 0.38 + 0.34 * 0.86, '+V_in = +12 V', withAlpha(accent, 0.7));
  refLine(sc, 0.38 - 0.56 * 0.86, 'V_in − V_out = −36 V', withAlpha(accent, 0.6));
  refLine(sc, -0.62 - 0.3 * 0.86, 'I_L ort. = 8 A', withAlpha(accent2, 0.75));
  text(ctx, 'Anahtar iletimde (D=0,75): endüktör 12 V ile şarj • kesimde: 12 V + kendi gerilimi = 48 V', 100, 512, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });

  // ALT SOL: boost devresi
  panel(ctx, 70, 554, 900, 208, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'BOOST GÜÇ KATI · ENERJİ AKIŞI', 92, 582, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const p = mod(t * 0.18, 1), on = p < Dd;
  const y1 = 654, y2 = 716;
  line(ctx, 110, y1, 760, y1, { color: withAlpha(accent, 0.45), lw: 2.2 });
  line(ctx, 110, y2, 760, y2, { color: 'rgba(160,180,210,0.3)', lw: 2.2 });
  text(ctx, '12 V', 110, y1 - 12, { size: 11.5, family: 'mono', weight: 700, color: accent });
  coil(ctx, 210, y1, 100, { color: '#ffd166', t, amp: 12, turns: 4, lw: 2.6, label: '47 µH' });
  line(ctx, 260, y1, 360, y1, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  const nx = 360;
  circle(ctx, nx, y1, 4.5, { fill: '#fff', stroke: accent, lw: 2 });
  line(ctx, nx, y1, nx, y1 + 30, { color: withAlpha(accent, 0.7), lw: 2.2 });
  roundRect(ctx, nx - 28, y1 + 30, 56, 34, 8); ctx.fillStyle = on ? withAlpha(accent, 0.35) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, on ? 0.95 : 0.38); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'Q', nx, y1 + 52, { size: 12, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
  line(ctx, nx, y1 + 64, nx, y2, { color: 'rgba(160,180,210,0.35)', lw: 2.2 });
  // diyot (sağa) + C + yük
  line(ctx, nx, y1, 420, y1, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  ctx.save(); ctx.translate(446, y1); diode(ctx, 0, 0, 12, { on: on ? 0.1 : 1, color: accent2 }); ctx.restore();
  line(ctx, 468, y1, 660, y1, { color: withAlpha(accent2, 0.7), lw: 2.5 });
  ctx.save(); ctx.translate(600, y1 + 44); cap(ctx, 0, 0, 58, { color: accent2, charge: 0.85, label: '220 µF' }); ctx.restore();
  line(ctx, 600, y1, 760, y1, { color: withAlpha('#ffd166', 0.6), lw: 2.4 });
  roundRect(ctx, 742, y1 + 10, 44, 42, 8); ctx.strokeStyle = withAlpha('#ffd166', 0.7); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'YÜK', 764, y1 + 36, { size: 9.5, family: 'mono', weight: 700, color: '#ffd166', align: 'center' });
  text(ctx, '48 V · 2 A', 820, y1 + 38, { size: 12, family: 'mono', weight: 700, color: '#fde68a' });
  flow(ctx, 120, y1, 340, y1, { color: accent, t, count: 5, speed: 0.8, size: 3.4 });
  if (on) { flow(ctx, nx, y1 + 4, nx, y2 - 4, { color: accent, t, count: 2, speed: 0.9, size: 3 }); }
  else { flow(ctx, 380, y1, 740, y1, { color: accent2, t, count: 5, speed: 0.85, size: 3.4 }); }
  text(ctx, on ? 'Q iletimde: L şarj olur, diyot kapalı, yükü C besler' : 'Q kesimde: L + V_in birlikte C’yi ve yükü besler', 92, 744, { size: 10.6, family: 'mono', weight: 600, color: on ? '#fde68a' : '#93e4f0' });

  // SAĞ: denklem ve sayılar
  panel(ctx, 990, 196, 540, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'BOOST DENKLEMLERİ', 1014, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'V_out = V_in / (1 − D)', 1014, 276, { size: 25, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'I_L = I_out / (1 − D)', 1014, 316, { size: 25, family: 'display', weight: 600, color: accent2 });
  // akım karşılaştırma çubukları
  text(ctx, 'AKIM STRESİ (2 A çıkış için)', 1014, 362, { size: 10.2, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.56)', ls: 1 });
  const bars = [['Giriş / endüktör akımı', 8.0, accent2, 8 / 12], ['Çıkış (diyot) akımı', 2.0, '#fde68a', 2 / 12], ['Diyot tepe akımı', 8.64, '#fb923c', 8.64 / 12]];
  bars.forEach(([l, v, c, f], i) => {
    const y = 386 + i * 46;
    text(ctx, l, 1014, y + 12, { size: 11.2, family: 'body', weight: 500, color: 'rgba(214,227,245,0.72)' });
    text(ctx, `${v.toFixed(2)} A`, 1506, y + 12, { size: 11.4, family: 'mono', weight: 600, color: c, align: 'right' });
    roundRect(ctx, 1014, y + 20, 492, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, 1014, y + 20, 492 * f * ep(u, 0.15 + i * 0.06, 0.4 + i * 0.06), 7, 3.5); ctx.fillStyle = c; ctx.fill();
  });
  // RHPZ uyarı kartı
  panel(ctx, 1014, 536, 492, 104, { fill: 'rgba(251,146,60,0.08)', stroke: 'rgba(251,146,60,0.28)', r: 14 });
  text(ctx, '⚠ SAĞ YARI DÜZLEM SIFIRI (RHPZ)', 1032, 566, { size: 11, family: 'mono', weight: 700, color: '#fdba74', ls: 1 });
  D.paragraph(ctx, 'f_RHPZ ≈ R(1−D)² / (2πL) ≈ 20 kHz. Geri besleme kesişimi bunun çok altında tutulmalı; aksi halde yük artınca çıkış önce düşer.', 1032, 590, 456, { size: 11.4, weight: 500, color: 'rgba(255,228,208,0.82)', lh: 1.5, maxLines: 4 });
  text(ctx, 'D → 0,9 sınırı: pratikte görev oranı %90 altında tutulur; çıkış diyot akımı kesintilidir.', 1014, 682, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'D = 0,75 → 12 V / (1 − 0,75) = 48 V', 1014, 724, { size: 12, family: 'mono', weight: 600, color: withAlpha(accent, 0.9) });
}

// ---------------------------------------------------------------------------
// 03-3 Buck-Boost ve dört dönüşüm oranı
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Buck-Boost ve Dört Dönüşüm Oranı', 'Ters polariteli çıkış: |V_o| = V_in·D/(1−D); D=0,5 eşitlik, SEPIC/Cuk pozitif ve sürekli akım sunar.');
  // SOL: dönüşüm oranı grafiği
  panel(ctx, 70, 196, 700, 420, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'DÖNÜŞÜM ORANI M(D) · CCM', 92, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const gx = 118, gy = 252, gw = 478, gh = 300;
  const mapX = (d) => gx + ((d - 0.02) / 0.94) * gw;
  const mapY = (m) => gy + gh - (Math.min(4, Math.max(0, m)) / 4) * gh;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 8); ctx.clip();
  for (let d = 0.1; d < 1; d += 0.1) D.line(ctx, mapX(d), gy, mapX(d), gy + gh, { color: 'rgba(160,205,220,0.07)', lw: 1 });
  for (let m = 1; m <= 4; m++) D.line(ctx, gx, mapY(m), gx + gw, mapY(m), { color: 'rgba(160,205,220,0.07)', lw: 1 });
  D.line(ctx, gx, mapY(1), gx + gw, mapY(1), { color: 'rgba(255,255,255,0.25)', lw: 1.3, dash: [4, 5] });
  D.line(ctx, mapX(0.5), gy, mapX(0.5), gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [4, 5] });
  // eğriler
  const curves = [
    { fn: (d) => d, col: accent, lw: 3, name: 'Buck  D' },
    { fn: (d) => 1 / (1 - d), col: accent2, lw: 3, name: 'Boost  1/(1−D)' },
    { fn: (d) => d / (1 - d), col: '#f472b6', lw: 3, name: 'Buck-Boost  D/(1−D)' },
  ];
  curves.forEach((c) => {
    ctx.save(); ctx.strokeStyle = c.col; ctx.lineWidth = c.lw; ctx.lineJoin = 'round'; ctx.shadowColor = c.col; ctx.shadowBlur = 10;
    ctx.beginPath(); let started = false;
    for (let i = 0; i <= 120; i++) {
      const d = 0.02 + (0.94 * i) / 120; const m = c.fn(d);
      if (m > 4) { started = false; continue; }
      const X = mapX(d), Y = mapY(m);
      if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
    }
    ctx.stroke(); ctx.restore();
  });
  // D=0.5 işaretleri: buck 0.5, boost 2, bb 1
  [[0.5, accent, 0.5], [1, '#f472b6', 1], [2, accent2, 2]].forEach(([m, c], i) => {
    const x = mapX(0.5), y = mapY(m);
    glowDot(ctx, x, y, 4.6 + 0.8 * Math.sin(t * 3 + i), c, 12, 0.95);
  });
  tag(ctx, mapX(0.5), gy + 18, 'D = 0,50', { color: '#07101a', bg: '#e2e8f0', size: 10, align: 'center', family: 'mono', weight: 700 });
  ctx.restore();
  [0.25, 0.5, 0.75].forEach((d) => text(ctx, `${Math.round(d * 100)}%`, mapX(d), gy + gh + 20, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' }));
  [1, 2, 3, 4].forEach((m) => text(ctx, `${m}×`, gx - 10, mapY(m), { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right', baseline: 'middle' }));
  text(ctx, 'görev oranı D', gx + gw, gy + gh + 38, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
  // lejant
  curves.forEach((c, i) => {
    const ly = 272 + i * 26;
    D.line(ctx, 620, ly - 4, 648, ly - 4, { color: c.col, lw: 3 });
    text(ctx, c.name, 656, ly, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(224,234,248,0.82)' });
  });
  // D<0.5 / D>0.5 bölge notu
  text(ctx, 'D < 0,5: düşürür', mapX(0.25), gy + 224, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
  text(ctx, 'D > 0,5: yükseltir', mapX(0.78), gy + 224, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });

  // SAĞ: inverting buck-boost şeması + örnek
  panel(ctx, 800, 196, 740, 270, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TERS POLARİTELİ BUCK-BOOST · 12 V → −5 V (D = 0,294)', 822, 228, { size: 10.8, family: 'mono', weight: 700, color: '#f472b6', ls: 1.1 });
  const t1 = mod(t * 0.2, 1), on = t1 < 0.294;
  const y1 = 306, y2 = 366;
  line(ctx, 840, y1, 1180, y1, { color: withAlpha(accent, 0.5), lw: 2.2 });
  text(ctx, '12 V', 840, y1 - 10, { size: 11, family: 'mono', weight: 700, color: accent });
  roundRect(ctx, 900, y1 - 16, 64, 30, 8); ctx.fillStyle = on ? withAlpha(accent, 0.32) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, on ? 0.95 : 0.36); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'Q', 932, y1 + 5, { size: 12, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
  line(ctx, 964, y1, 1010, y1, { color: withAlpha(accent2, 0.55), lw: 2.2 });
  coil(ctx, 1052, y1, 84, { color: '#ffd166', t, amp: 11, turns: 3, lw: 2.6 });
  line(ctx, 1094, y1, 1094, y1 + 22, { color: withAlpha('#f472b6', 0.6), lw: 2.2 });
  ctx.save(); ctx.translate(1094, y1 + 42); ctx.rotate(-Math.PI / 2); diode(ctx, 0, 0, 10, { on: on ? 0.1 : 1, color: '#f472b6' }); ctx.restore();
  line(ctx, 1094, y1, 1230, y1, { color: withAlpha('#f472b6', 0.6), lw: 2.2 });
  ctx.save(); ctx.translate(1230, y1 + 28); cap(ctx, 0, 0, 46, { color: '#f472b6', charge: 0.75 }); ctx.restore();
  line(ctx, 1094, y1 + 60, 1230, y1 + 60, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  line(ctx, 1230, y1 + 52, 1230, y1 + 60, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  roundRect(ctx, 1264, y1 + 14, 44, 40, 8); ctx.strokeStyle = 'rgba(244,114,182,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'YÜK', 1286, y1 + 39, { size: 9.2, family: 'mono', weight: 700, color: '#f472b6', align: 'center' });
  text(ctx, '−5 V', 1330, y1 + 40, { size: 14, family: 'mono', weight: 700, color: '#f9a8d4' });
  text(ctx, '0 V', 840, y1 + 54, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.45)' });
  flow(ctx, 850, y1, 1080, y1, { color: on ? accent : '#f472b6', t, count: 4, speed: 0.85, size: 3.2 });
  // örnek hesap
  [['D', '5 / (12 + 5) = 0,294'], ['|V_o|', '12 × 0,294 / 0,706 = 5,0 V'], ['I_L', '2 / (1 − 0,294) = 2,83 A']].forEach(([l, v], i) => {
    const y = 286 + i * 50;
    text(ctx, l, 1400, y, { size: 11, family: 'mono', weight: 700, color: '#f472b6' });
    text(ctx, v, 1400, y + 18, { size: 10.8, family: 'mono', color: 'rgba(226,236,248,0.8)' });
  });

  // ALT: aile kartları
  const fam = [
    ['Buck-Boost', 'ters polarite · D/(1−D)', 'Giriş ve çıkış akımı kesintili; en basit düşür-yükselt.', '#f472b6'],
    ['SEPIC', 'pozitif · D/(1−D)', 'İki endüktör + seri C; giriş akımı sürekli, çıkış kesintili.', accent],
    ['Cuk', 'ters · D/(1−D)', 'Kondansatörle enerji aktarımı; giriş ve çıkış akımı sürekli.', accent2],
    ['Zeta', 'pozitif · D/(1−D)', 'Cuk’un pozitif çıkışlı ikizi; çıkış akımı sürekli.', '#86efac'],
  ];
  fam.forEach(([ttl, sub, desc, col], i) => {
    const x = 70 + i * 364, y = 634, w = 344, h = 128;
    const al = ep(u, 0.15 + i * 0.07, 0.35 + i * 0.07);
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(col, 0.22), r: 16, alpha: 0.45 + 0.55 * al });
    text(ctx, ttl, x + 18, y + 30, { size: 15, family: 'display', weight: 600, color: col, alpha: al });
    text(ctx, sub, x + w - 18, y + 30, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right', alpha: al });
    D.paragraph(ctx, desc, x + 18, y + 58, w - 36, { size: 11.3, weight: 500, color: 'rgba(212,226,244,0.68)', lh: 1.5, maxLines: 3, alpha: al });
  });
}

// ---------------------------------------------------------------------------
// 03-4 CCM, DCM ve Sınır
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('CCM, DCM ve Sınır', 'Hafif yükte endüktör akımı sıfıra değer: çıkış gerilimi D’den kopar, kazanç yüke ve L’ye bağlanır.');
  const Dd = 0.4, ph = (t * 0.16) % 1;
  const sc = scope(ctx, { x: 70, y: 196, w: 900, h: 360, cols: 10, rows: 8, t, reduced, title: 'ENDÜKTÖR AKIMI · AYNI L, İKİ YÜK', sub: '24 V → 12 V · 100 kHz · L = 47 µH', accent, accent2, chans: [{ label: 'CCM  R=6 Ω', color: accent }, { label: 'DCM  R=30 Ω', color: accent2 }] });
  // CCM: 2 A ortalama, ±0.32 A
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); const ramp = p < 0.5 ? p / 0.5 : 1 - (p - 0.5) / 0.5; return 0.55 + 0.24 * (ramp - 0.5); }, { color: accent, lw: 3, glow: 12, yOffset: 0.26, samples: 520 });
  // DCM: 0.4 A ort, tepe ~1.3 A, D2 = (24-12)*0.4/(Vout DCM)? Vout DCM > 12; compute DCM M with K=2Lf/R=2*47e-6*1e5/30=0.3133; D=0.4: M=2/(1+sqrt(1+4K/D²))=2/(1+sqrt(1+4*0.3133/0.16))=2/(1+sqrt(8.83))=2/3.97=0.504 → Vout=12.1? Hmm K=0.313 > 1-D=0.6? No K=0.313 < 0.6 → DCM, M=0.504; Vout≈12.1V coincidentally. To make DCM obvious choose R=60Ω: K=0.1567; M=2/(1+sqrt(1+4*0.1567/0.16))=2/(1+sqrt(4.917))=2/3.217=0.622; Vout=14.9V. Iout=0.249A; peak current=(Vin−Vout)D/(Lf)=9.1*0.4/(4.7)=0.775A; D2=(Vin−Vout)D/Vout=9.1*0.4/14.9=0.244. Good. Let's use R=60 Ω label "DCM R=60 Ω".
  const dcmWave = (uu) => {
    const p = mod(uu * 2 + ph, 1);
    if (p < Dd) return 0.12 + 0.62 * (p / Dd);
    if (p < Dd + 0.244) return 0.74 * (1 - (p - Dd) / 0.244);
    return 0.04;
  };
  trace(sc, dcmWave, { color: accent2, lw: 3, glow: 12, yOffset: -0.78, samples: 520 });
  refLine(sc, 0.26 + 0.62 * 0.86, 'CCM: I_L hiç sıfıra inmez', withAlpha(accent, 0.7));
  refLine(sc, -0.78 + 0.04 * 0.86, '0 A', withAlpha(accent2, 0.55));
  D.tag(ctx, sc.sx + 16, sc.sy + sc.sh - 20, 'DCM: sıfırda bekleme → çıkış 14,9 V', { color: '#07101a', bg: accent2, size: 10, family: 'mono', weight: 700 });
  text(ctx, 'K = 2Lf/R: CCM için K ≥ 1−D  ·  Buck sınırı L_crit = (1−D)·R / (2f)', 100, 538, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.62)' });

  // ALT SOL: yük direnci / K ekseni
  panel(ctx, 70, 570, 500, 192, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  text(ctx, 'YÜK AZALDIKÇA SINIRA', 92, 598, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const bx = 100, by = 640, bw = 430;
  text(ctx, 'R = 6 Ω → K = 1,57', bx, by + 2, { size: 10.6, family: 'mono', weight: 600, color: accent });
  roundRect(ctx, bx, by + 12, bw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  roundRect(ctx, bx, by + 12, bw * 0.9, 10, 5); ctx.fillStyle = accent; ctx.fill();
  text(ctx, 'R = 60 Ω → K = 0,157', bx, by + 50, { size: 10.6, family: 'mono', weight: 600, color: accent2 });
  roundRect(ctx, bx, by + 60, bw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  roundRect(ctx, bx, by + 60, bw * 0.09, 10, 5); ctx.fillStyle = accent2; ctx.fill();
  // sınır çizgisi (K=1-D=0.6 → barın %34'ü?)
  const critX = bx + bw * 0.34;
  D.line(ctx, critX, by + 4, critX, by + 96, { color: '#fde68a', lw: 1.8, dash: [5, 5] });
  text(ctx, 'CCM', bx + 6, by + 108, { size: 10.4, family: 'mono', weight: 700, color: '#86efac' });
  text(ctx, 'sınır K = 1−D = 0,60', critX + 6, by + 96, { size: 9.8, family: 'mono', color: '#fde68a' });
  text(ctx, 'DCM', bx + bw - 6, by + 108, { size: 10.4, family: 'mono', weight: 700, color: '#fca5a5', align: 'right' });
  text(ctx, '24 V → 12 V, 6 Ω yük, 100 kHz: L_crit = 0,5×6/(2×100 kHz) = 15 µH', bx, by + 134, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, '47 µH > 15 µH → nominal yükte CCM; 60 Ω’ta DCM', bx, by + 154, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // ALT SAĞ: DCM kazancı + sonuçlar
  panel(ctx, 590, 570, 950, 192, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  text(ctx, 'DCM KAZANCI VE KONTROL SONUÇLARI', 612, 598, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  text(ctx, 'M = 2 / (1 + √(1 + 4K/D²))', 612, 638, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
  [['K = 0,157 · D = 0,4', 'M = 0,622 → V_out = 14,9 V'], ['CCM’de olsaydı', 'M = 0,400 → 9,6 V'], ['Sonuç', 'Hafif yükte gerilim yükselir; kazanç D’den koptu']].forEach(([l, v], i) => {
    const y = 662 + i * 30;
    text(ctx, l, 612, y, { size: 10.8, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, 1060, y, { size: 11.2, family: 'mono', weight: 600, color: i === 2 ? '#fde68a' : '#f4f8fd' });
  });
  D.paragraph(ctx, 'Hafif yükte verim için darbe atlama (PFM) veya zorunlu DCM benzetimi kullanılır; tasarımda nominal yükün biraz altında CCM’de kalmak hedeflenir.', 612, 748, 900, { size: 10.6, weight: 500, color: 'rgba(204,222,244,0.58)', lh: 1.4, maxLines: 2 });
}

// ---------------------------------------------------------------------------
// 03-5 Senkron Doğrultma ve Pratik Kayıplar
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Senkron Doğrultma ve Pratik Kayıplar', 'Diyot yerine düşük dirençli MOSFET: 5 V / 3 A çıkışta kayıp 1,2 W’tan 0,09 W’a iner.');
  // ÜST SOL: diyot vs senkron karşılaştırma şeması
  const cards = [
    { ttl: 'ASENKRON (DİYOT)', sub: 'V_F ≈ 0,40 V · 3 A', p: '1,20 W', eff: '%80,0', col: '#fb923c', kind: 'diode', x: 70 },
    { ttl: 'SENKRON (MOSFET)', sub: 'R_DS(on) ≈ 10 mΩ · 3 A', p: '0,09 W', eff: '%97,1', col: accent2, kind: 'sync', x: 520 },
  ];
  cards.forEach((c, i) => {
    const Y0 = 196;
    panel(ctx, c.x, Y0, 430, 250, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c.col, 0.22), r: 18 });
    text(ctx, c.ttl, c.x + 20, Y0 + 30, { size: 11.5, family: 'mono', weight: 700, color: c.col, ls: 1.1 });
    text(ctx, c.sub, c.x + 20, Y0 + 52, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });
    // devre parçası: düşüren anahtar + serbest dolaşım elemanı
    const y1 = Y0 + 104;
    circle(ctx, c.x + 46, y1, 3.6, { fill: '#fff' });
    line(ctx, c.x + 46, y1, c.x + 92, y1, { color: 'rgba(190,208,230,0.4)', lw: 2.2 });
    if (c.kind === 'diode') {
      const on = mod(t * 0.25 + 0.5, 1) > 0.45;
      ctx.save(); ctx.translate(c.x + 110, y1); ctx.rotate(-Math.PI / 2); diode(ctx, 0, 0, 11, { on: on ? 1 : 0.1, color: c.col }); ctx.restore();
      text(ctx, 'D: V_F·I = 0,4 × 3 = 1,2 W', c.x + 136, y1 + 5, { size: 11, family: 'mono', weight: 600, color: '#fdba74' });
    } else {
      const on = mod(t * 0.25 + 0.5, 1) > 0.42;
      roundRect(ctx, c.x + 82, y1 - 15, 56, 30, 7); ctx.fillStyle = on ? withAlpha(accent2, 0.32) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, on ? 0.95 : 0.35); ctx.lineWidth = 1.8; ctx.stroke();
      text(ctx, 'Q2', c.x + 110, y1 + 5, { size: 11, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
      text(ctx, 'I²·R = 3² × 0,01 = 0,09 W', c.x + 152, y1 + 5, { size: 11, family: 'mono', weight: 600, color: accent2 });
    }
    // büyük kayıp değeri
    text(ctx, c.p, c.x + 20, Y0 + 182, { size: 36, family: 'display', weight: 600, color: '#f7fafd', ls: -0.6 });
    text(ctx, 'kayıp', c.x + 144, Y0 + 180, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    tag(ctx, c.x + 408, Y0 + 170, `η ${c.eff}`, { color: c.col, bg: withAlpha(c.col, 0.12), border: withAlpha(c.col, 0.32), size: 11.5, align: 'right', family: 'mono', weight: 700 });
    // mini kayıp çubuğu
    roundRect(ctx, c.x + 20, Y0 + 212, 390, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, c.x + 20, Y0 + 212, 390 * (i === 0 ? 0.92 : 0.14), 9, 4.5); ctx.fillStyle = c.col; ctx.fill();
  });

  // ÜST SAĞ: ölü zaman ve gövde diyodu osiloskobu
  const sc = scope(ctx, { x: 970, y: 196, w: 560, h: 250, cols: 8, rows: 6, t, reduced, title: 'SENKRON BUCK · ÖLÜ ZAMAN', sub: 'V_GS,L ve V_SW', accent, accent2, chans: [{ label: 'V_GS,L', color: accent }, { label: 'V_SW', color: accent2 }] });
  const ph = mod(t * 0.2, 1), dt = 0.06, dd = 0.42;
  const gL = (uu) => { const p = mod(uu * 2 + ph, 1); return p >= dd + dt && p < 1 - dt ? 1 : 0; };
  trace(sc, (uu) => (gL(uu) ? 0.65 : -0.25) + 0.75, { color: accent, lw: 2.6, glow: 10 });
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); return p < dd ? 0.5 : p < dd + dt ? -0.5 : p < 1 - dt ? -0.5 : -0.3; }, { color: accent2, lw: 2.6, glow: 10, yOffset: -0.75 });
  const dx0 = sc.sx + D.mod(dd - ph, 1) * sc.sw;
  ctx.fillStyle = withAlpha('#4ade80', 0.18); ctx.fillRect(dx0, sc.sy, sc.sw * dt, sc.sh);
  D.tag(ctx, dx0 + sc.sw * dt / 2, sc.sy + 16, 'ölü zaman: gövde D', { color: '#052e1a', bg: '#86efac', size: 9.4, align: 'center', padX: 6, padY: 3, r: 5, family: 'mono', weight: 700 });
  text(ctx, 'Ölü zaman kısa: shoot-through · uzun: gövde diyodu iletim kaybı', 992, 430, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // ALT SOL: verim eğrisi vs yük (diyot vs senkron)
  panel(ctx, 70, 466, 760, 296, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'VERİM EĞRİSİ · 12 V → 5 V BUCK', 92, 496, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const gx = 130, gy = 518, gw = 650, gh = 190;
  // Eksenler
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  const mapX = (I) => gx + (I / 4) * gw, mapY = (e) => gy + gh - ((e - 50) / 50) * gh;
  for (let e = 50; e <= 100; e += 10) { D.line(ctx, gx, mapY(e), gx + gw, mapY(e), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `%${e}`, gx - 10, mapY(e), { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right', baseline: 'middle' }); }
  [1, 2, 3, 4].forEach((I) => { D.line(ctx, mapX(I), gy, mapX(I), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${I} A`, mapX(I), gy + gh + 18, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  ctx.save(); ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2.8; ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let I = 0.1; I <= 4; I += 0.1) { const e = 100 * (5 * I) / (5 * I + 0.4 * I + 0.08 + 0.004 * I * I); const X = mapX(I), Y = mapY(e); if (I === 0.1) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let I = 0.1; I <= 4; I += 0.1) { const e = 100 * (5 * I) / (5 * I + 0.01 * I * I + 0.08 + 0.004 * I * I); const X = mapX(I), Y = mapY(e); if (I === 0.1) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // 3 A noktası
  const eDiode3 = 100 * 15 / (15 + 1.2 + 0.08 + 0.036), eSync3 = 100 * 15 / (15 + 0.09 + 0.08 + 0.036);
  D.line(ctx, mapX(3), gy, mapX(3), gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, mapX(3), mapY(eDiode3), 5.2, '#fb923c', 12, 1); glowDot(ctx, mapX(3), mapY(eSync3), 5.2, accent2, 12, 1);
  text(ctx, 'diyot', mapX(3) + 10, mapY(eDiode3) + 16, { size: 10.4, family: 'mono', weight: 700, color: '#fb923c' });
  text(ctx, 'senkron', mapX(3) - 10, mapY(eSync3) - 10, { size: 10.4, family: 'mono', weight: 700, color: accent2, align: 'right' });
  D.line(ctx, 556, gy + 18, 586, gy + 18, { color: '#fb923c', lw: 3 }); text(ctx, 'diyot', 594, gy + 22, { size: 10.4, family: 'mono', color: 'rgba(226,236,248,0.78)' });
  D.line(ctx, 646, gy + 18, 676, gy + 18, { color: accent2, lw: 3 }); text(ctx, 'senkron', 684, gy + 22, { size: 10.4, family: 'mono', color: 'rgba(226,236,248,0.78)' });
  text(ctx, 'Hafif yükte darbe atlama (PFM) / DCM benzetimi', 92, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.54)' });

  // ALT SAĞ: pratik kayıp kalemleri
  panel(ctx, 850, 466, 680, 296, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, '5 V / 3 A SENKRON BUCK · KAYIP DÖKÜMÜ', 872, 496, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const losses = [
    ['Anahtarlar (iletim)', 'I²·R_DS(on)·D', '0,14 W', accent],
    ['Anahtarlama', '½·V·I·(t_r+t_f)·f', '0,22 W', '#ff7a4d'],
    ['Kapı sürme', '2·Q_g·V_GS·f', '0,05 W', '#c084fc'],
    ['Endüktör DCR + çekirdek', 'I²·DCR + P_core', '0,26 W', '#fde68a'],
    ['Çıkış C ESR', 'I_ripple²·ESR', '0,03 W', '#60a5fa'],
  ];
  losses.forEach(([l, f, v, c], i) => {
    const y = 528 + i * 34;
    D.circle(ctx, 880, y - 4, 5, { fill: c });
    text(ctx, l, 894, y, { size: 12, family: 'body', weight: 600, color: 'rgba(226,236,248,0.86)' });
    text(ctx, f, 894, y + 15, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.46)' });
    text(ctx, v, 1508, y + 6, { size: 12, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  const total = 0.14 + 0.22 + 0.05 + 0.26 + 0.03;
  D.line(ctx, 872, 706, 1508, 706, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, `Toplam kayıp: ${total.toFixed(2)} W → η = 15 / 15,70 = %95,5`, 872, 734, { size: 11.4, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'P_out 15 W · P_in 15,70 W · hedef %94 üzerinde', 872, 754, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, '%95,5', 1508, 746, { size: 22, family: 'display', weight: 600, color: '#86efac', align: 'right' });
}
