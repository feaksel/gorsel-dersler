// Bölüm 02 — Doğrultucular ve Güç Faktörü (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh02(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

function diodeBridge(ctx, x, y, w, h, t, opts = {}) {
  // Basit köprü: 4 diyot elmas + AC giriş + DC çıkış; iletimdeki çift vurgulanır
  const { color = '#ffd166', color2 = '#ff7a4d', alpha = 1 } = opts;
  ctx.save(); ctx.globalAlpha *= alpha;
  const cx = x + w * 0.5, cy = y + h * 0.5;
  const s = Math.min(w, h) * 0.26;
  const pts = [[cx, cy - s], [cx + s, cy], [cx, cy + s], [cx - s, cy]];
  // bağlantı hattı
  line(ctx, x + 16, cy, pts[0][0], cy, { color: 'rgba(190,208,230,0.35)', lw: 1.6 });
  line(ctx, pts[2][0], cy, x + w - 16, cy, { color: 'rgba(190,208,230,0.35)', lw: 1.6 });
  line(ctx, pts[3][0], cy, pts[3][0], cy - s - 22, { color: 'rgba(190,208,230,0.35)', lw: 1.6 });
  line(ctx, pts[3][0], cy - s - 22, pts[3][0] - 14, cy - s - 22, { color: 'rgba(190,208,230,0.35)', lw: 1.6 });
  line(ctx, pts[1][0], cy, pts[1][0], cy + s + 22, { color: 'rgba(190,208,230,0.35)', lw: 1.6 });
  line(ctx, pts[1][0], cy + s + 22, pts[1][0] + 14, cy + s + 22, { color: 'rgba(190,208,230,0.35)', lw: 1.6 });
  // 4 diyot: üst-sol, üst-sağ, alt-sol, alt-sağ kenarların ortası
  const edges = [[pts[0], pts[3]], [pts[0], pts[1]], [pts[3], pts[2]], [pts[1], pts[2]]];
  const phase = mod(t * 0.35, 1);
  const pos = phase < 0.5;
  const onSet = pos ? [1, 2] : [0, 3];
  edges.forEach(([a, b], i) => {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    ctx.save(); ctx.translate(mx, my); ctx.rotate(ang);
    diode(ctx, 0, 0, 9, { on: onSet.includes(i) ? 1 : 0.15, color: onSet.includes(i) ? color2 : '#9fb2ca' });
    ctx.restore();
    line(ctx, a[0], a[1], mx - Math.cos(ang) * 13, my - Math.sin(ang) * 13, { color: 'rgba(190,208,230,0.3)', lw: 1.5 });
    line(ctx, mx + Math.cos(ang) * 13, my + Math.sin(ang) * 13, b[0], b[1], { color: 'rgba(190,208,230,0.3)', lw: 1.5 });
  });
  // AC kaynak sembolü (sol)
  circle(ctx, x + 16, cy, 16, { stroke: withAlpha(color, 0.7), lw: 2 });
  for (let k = 0; k <= 20; k++) { const a2 = (k / 20) * TAU; const r = 8; glowDot(ctx, x + 16 + Math.cos(a2) * r, cy + Math.sin(a2) * r * 0.6, 1.3, color, 6, 0.55); }
  text(ctx, 'AC', x + 16, cy + 34, { size: 10, family: 'mono', weight: 700, color, align: 'center' });
  text(ctx, '+', cx + s + 24, cy + s + 16, { size: 14, family: 'mono', weight: 700, color: '#86efac' });
  text(ctx, '−', cx + s + 24, cy - s - 22, { size: 15, family: 'mono', weight: 700, color: '#fca5a5' });
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 02-1 Yarım Dalga ve Tam Dalga
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Yarım Dalga ve Tam Dalga', 'Tek diyot yarının yarısını, köprü ise her iki yarıyı yüke aktarır; ortalama 2V_m/π ≈ 0,637 V_m.');
  const sc = scope(ctx, { x: 70, y: 196, w: 960, h: 390, cols: 12, rows: 8, t, reduced, title: 'DOĞRULTMA OSİLOSKOBU · 230 V / 50 Hz', sub: 'V_m = 325 V', accent, accent2, chans: [{ label: 'V_S', color: '#e2e8f0' }, { label: 'V_HALF', color: '#fb923c' }, { label: 'V_FULL', color: accent }] });
  const cyc = 1.5, ph = (t * 0.08) % 1;
  const vs = (uu) => Math.sin(TAU * (uu * cyc - ph));
  // yarım dalga (üstte +0.45 offset civarı)
  trace(sc, (uu) => Math.max(0, vs(uu)) * 0.72, { color: '#fb923c', lw: 2.6, glow: 10, yOffset: 0.42 });
  trace(sc, (uu) => vs(uu), { color: 'rgba(226,232,240,0.55)', lw: 1.8, dash: [6, 5] });
  // tam dalga (altta −0.55 offset)
  trace(sc, (uu) => Math.abs(vs(uu)) * 0.72, { color: accent, lw: 2.8, glow: 12, yOffset: -0.62, fill: withAlpha(accent, 0.1) });
  refLine(sc, 0.42 + 0.72 * 0.6366, 'yarım dalga ort. = V_m/π ≈ 103 V', withAlpha('#fb923c', 0.75));
  refLine(sc, -0.62 + 0.72 * 0.6366, 'tam dalga ort. = 2V_m/π ≈ 207 V', withAlpha(accent, 0.8));
  refLine(sc, 0, '0 V', 'rgba(255,255,255,0.35)');
  text(ctx, 'Tepe 325 V · yarım dalgada iletim yok → 50 Hz dalgalanma · tam dalgada 100 Hz', 100, 546, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // SAĞ: karşılaştırma kartları
  const cards = [
    ['YARIM DALGA', '1 diyot', ['V_dc = V_m/π ≈ 0,318 V_m ≈ 103 V', 'f_dalga = 50 Hz', 'Diyot PIV = V_m ≈ 325 V', 'Basit ama verimsiz'], '#fb923c'],
    ['TAM DALGA KÖPRÜ', '4 diyot', ['V_dc = 2V_m/π ≈ 0,637 V_m ≈ 207 V', 'f_dalga = 100 Hz', 'PIV = V_m ≈ 325 V · iki diyot seri', 'Transformatörü iyi kullanır'], accent],
  ];
  cards.forEach(([ttl, sub, rows, col], i) => {
    const y = 196 + i * 198;
    panel(ctx, 1060, y, 470, 184, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(col, 0.22), r: 16 });
    text(ctx, ttl, 1082, y + 30, { size: 15, family: 'display', weight: 600, color: '#f7fafd' });
    tag(ctx, 1508, y + 24, sub, { color: col, bg: withAlpha(col, 0.1), border: withAlpha(col, 0.3), size: 10, align: 'right', family: 'mono', weight: 700 });
    rows.forEach((r, k) => {
      circle(ctx, 1088, y + 60 + k * 28, 3, { fill: col });
      text(ctx, r, 1100, y + 64 + k * 28, { size: 11.8, family: 'mono', color: 'rgba(220,232,247,0.78)' });
    });
  });

  // ALT: köprü şeması + canlı ortalama
  panel(ctx, 70, 606, 700, 156, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  text(ctx, 'KÖPRÜ DOĞRULTUCU · İLETİM ÇİFTİ', 92, 632, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  diodeBridge(ctx, 280, 650, 300, 92, t, { color: accent, color2: accent2 });
  const t1 = mod(t * 0.35, 1) < 0.5;
  text(ctx, t1 ? 'pozitif yarı: D1 + D4 iletimde' : 'negatif yarı: D2 + D3 iletimde', 610, 676, { size: 12, family: 'mono', weight: 600, color: '#fde68a' });
  text(ctx, 'Her an iki diyot seri → 1,6 V düşüm', 610, 704, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'AC', 120, 720, { size: 11, family: 'mono', weight: 700, color: accent });
  // ortalama vurgusu
  const a = ep(u, 0.2, 0.5);
  panel(ctx, 790, 606, 740, 156, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16, alpha: 0.5 + 0.5 * a });
  text(ctx, 'RTİK ORTALAMA · 230 V ŞEBEKE (V_m = 325,3 V)', 812, 632, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1, alpha: a });
  text(ctx, '103,5 V', 812, 700, { size: 34, family: 'display', weight: 600, color: '#fb923c', alpha: a });
  text(ctx, 'yarım dalga', 812, 724, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)', alpha: a });
  arrow(ctx, 1010, 686, 1060, 686, { color: withAlpha(accent, 0.7), lw: 2.4, head: 10, alpha: a });
  text(ctx, '207,0 V', 1090, 700, { size: 34, family: 'display', weight: 600, color: accent, alpha: a });
  text(ctx, 'tam dalga köprü', 1090, 724, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)', alpha: a });
  text(ctx, '×2', 1350, 682, { size: 18, family: 'display', weight: 600, color: '#86efac', alpha: a });
  text(ctx, 'ortalama gerilim', 1350, 704, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.55)', alpha: a });
}

// ---------------------------------------------------------------------------
// 02-2 Köprü Doğrultucu ve Kapasitör Filtresi
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Köprü Doğrultucu ve Kapasitör Filtresi', 'Bara kondansatörü tepeye yakın DC tutar; diyotlar kısa aralıkta devasa darbeler çeker.');
  const sc = scope(ctx, { x: 70, y: 196, w: 1010, h: 340, cols: 12, rows: 8, t, reduced, title: 'KAPASİTÖR FİLTRESİ · 230 V → 400 V BARA', sub: '500 W · C = 470 µF', accent, accent2, chans: [{ label: 'V_CAP', color: accent }, { label: 'I_LINE', color: accent2 }] });
  const ph = (t * 0.1) % 1;
  // kapasitör gerilimi: tepe 325, dalgalanma ~36V pp (300V ort), diyotlar tepeye yakınken şarj
  const vcap = (uu) => {
    const p = mod(uu * 2 + ph, 1);
    // sin yol: diyotlar |vs| > vc iken cap = |vs|, değilse üstel boşalma
    const x = p; // 0..1 bir yarım periyot
    const vs = Math.abs(Math.sin(Math.PI * x));
    const peak = 1.0, valley = 0.89;
    if (vs > valley + (peak - valley) * Math.min(1, x * 6)) return vs;
    // boşalma: x=0.22 tepe civarından x=1'e düşüş
    const d = clamp((x - 0.25) / 0.75, 0, 1);
    return peak - (peak - valley) * d;
  };
  const currentPulse = (uu) => {
    const p = mod(uu * 2 + ph, 1);
    // darbe, |sin| tepe civarında (p ~ 0.42..0.58)
    const d = Math.abs(p - 0.5);
    return d < 0.075 ? Math.cos((d / 0.075) * Math.PI / 2) ** 2 : 0;
  };
  trace(sc, vcap, { color: accent, lw: 3, glow: 12, yOffset: 0.35, samples: 520 });
  trace(sc, currentPulse, { color: accent2, lw: 2.8, glow: 12, yOffset: -0.7, samples: 520 });
  refLine(sc, 0.35 + 0.89 * 0.42, '≈ 300 V DC ortalama', withAlpha(accent, 0.65));
  refLine(sc, 0.35 + 1.0 * 0.42, 'tepe 323 V', 'rgba(255,255,255,0.42)');
  // dalgalanma ölçüsü
  const gx = sc.sx + sc.sw - 96;
  D.line(ctx, gx, sc.fy(0.35 + 0.42), gx, sc.fy(0.35 + 0.42 * 0.89), { color: '#fde68a', lw: 2 });
  D.line(ctx, gx - 6, sc.fy(0.35 + 0.42), gx + 6, sc.fy(0.35 + 0.42), { color: '#fde68a', lw: 2 });
  D.line(ctx, gx - 6, sc.fy(0.35 + 0.42 * 0.89), gx + 6, sc.fy(0.35 + 0.42 * 0.89), { color: '#fde68a', lw: 2 });
  tag(ctx, gx - 12, sc.fy(0.35 + 0.405), 'ΔV ≈ 36 V', { color: '#07101a', bg: '#fde68a', size: 10, align: 'right', family: 'mono', weight: 700 });
  text(ctx, 'Akım yalnızca |v_s| > V_C olduğu kısa aralıkta akar → dar, tepe değeri yüksek darbeler', 100, 512, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // SAĞ: formül + okumalar
  panel(ctx, 1100, 196, 430, 340, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'DALGALANMA HESABI', 1122, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'ΔV_pp ≈ I_dc / (2·f·C)', 1122, 268, { size: 19, family: 'display', weight: 600, color: '#f7fafd' });
  [['Yük', '500 W → I_dc = 1,67 A'], ['Dalgalanma f_r', '2 × 50 = 100 Hz'], ['C', '470 µF'], ['ΔV_pp', '1,67 / (100 × 470 µF) ≈ 35,5 V'], ['Yüzde', '%11,8 (300 V ort.)']].forEach(([l, v], i) => {
    const y = 306 + i * 34;
    text(ctx, l, 1122, y, { size: 11.4, family: 'body', weight: 500, color: 'rgba(204,222,244,0.58)' });
    text(ctx, v, 1508, y, { size: 11.4, family: 'mono', weight: 600, color: i === 3 ? '#fde68a' : '#f4f8fd', align: 'right' });
    if (i < 4) D.line(ctx, 1122, y + 10, 1508, y + 10, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  text(ctx, 'Daha düşük dalgalanma → daha büyük C, daha yüksek tepe akım ve inrush.', 1122, 500, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.52)' });

  // ALT SOL: şematik + inrush
  panel(ctx, 70, 556, 690, 206, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  text(ctx, 'KÖPRÜ + BARA KONDANSATÖRÜ + YÜK', 92, 584, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  diodeBridge(ctx, 140, 606, 250, 110, t, { color: accent, color2: accent2 });
  const bx = 480, by = 618;
  line(ctx, 400, 662, bx, 662, { color: withAlpha(accent, 0.6), lw: 2.4 });
  line(ctx, 400, 700, bx, 700, { color: 'rgba(160,180,210,0.35)', lw: 2.2 });
  line(ctx, bx, 662, bx, 682, { color: withAlpha(accent2, 0.7), lw: 2.2 });
  line(ctx, bx - 20, 682, bx + 20, 682, { color: accent2, lw: 3.2 });
  line(ctx, bx - 20, 694, bx + 20, 694, { color: accent2, lw: 3.2 });
  line(ctx, bx, 694, bx, 700, { color: 'rgba(160,180,210,0.4)', lw: 2.2 });
  text(ctx, 'C', bx + 28, 690, { size: 11, family: 'mono', weight: 700, color: accent2 });
  line(ctx, bx, 662, 640, 662, { color: withAlpha(accent, 0.6), lw: 2.4 });
  line(ctx, 640, 662, 640, 676, { color: withAlpha('#ffd166', 0.7), lw: 2 });
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(640, 692);
  for (let i = 0; i <= 6; i++) ctx.lineTo(640, 692 - i * 0); ctx.stroke();
  roundRect(ctx, 624, 680, 32, 44, 6); ctx.strokeStyle = withAlpha('#ffd166', 0.75); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'YÜK', 640, 706, { size: 9.5, family: 'mono', weight: 700, color: '#ffd166', align: 'center' });
  line(ctx, 640, 724, 640, 730, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  flow(ctx, 410, 662, 470, 662, { color: accent2, t, count: 4, speed: 0.8, size: 3.4 });
  text(ctx, 'Tepe bara ≈ 323 V (325 − 2·V_F)', 92, 738, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // ALT SAĞ: inrush
  panel(ctx, 780, 556, 750, 206, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  text(ctx, 'AÇILIŞ ANI · INRUSH AKIMI', 802, 584, { size: 10.8, family: 'mono', weight: 700, color: '#fb7185', ls: 1.1 });
  const ix = 806, iy = 604, iw = 440, ih = 128;
  roundRect(ctx, ix, iy, iw, ih, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, ix, iy, iw, ih, 8); ctx.clip();
  const env = (uu) => {
    if (uu < 0.08) return 0.05 * Math.sin(uu * 120);
    const base = Math.exp(-(uu - 0.08) * 3.2);
    const amp = 0.08 + 0.82 * base;
    return amp * Math.sin(TAU * uu * 5.5 - 0.8) * (uu > 0.08 ? 1 : 0.2);
  };
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4; ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 320; i++) { const uu = i / 320; const X = ix + uu * iw, Y = iy + ih * 0.58 - env(uu) * 46; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  text(ctx, 'boş C ≈ kısa devre → onlarca/ yüzlerce amper darbe', 1272, 640, { size: 11.5, family: 'body', weight: 600, color: '#f4f8fd' });
  D.paragraph(ctx, 'NTC termistör, röleli ön direnç veya aktif inrush limitleyici yoksa diyotlar ve şebeke gerilimi çöker. Sıcak NTC direnci düşük tutmak için yeniden açılışta bekleme gerekir.', 1272, 664, 238, { size: 11.2, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.52, maxLines: 6 });
}

// ---------------------------------------------------------------------------
// 02-3 Güç Faktörü ve Harmonik Bozulma
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Güç Faktörü ve Harmonik Bozulma', 'Kapasitörlü doğrultucu: akım dar darbelerden ibaret → PF ≈ 0,60, akım THD > %100.');
  const sc = scope(ctx, { x: 70, y: 196, w: 800, h: 350, cols: 12, rows: 8, t, reduced, title: 'ŞEBEKE GERİLİMİ VE AKIMI', sub: 'aynı ölçekte · 230 V / 500 W', accent, accent2, chans: [{ label: 'v_s', color: '#e2e8f0' }, { label: 'i_s', color: accent }] });
  const ph = (t * 0.09) % 1;
  const vFn = (uu) => Math.sin(TAU * (uu * 1.5 - ph));
  const iFn = (uu) => {
    const p = mod(uu * 1.5 - ph, 1);
    // darbe tepe civarında: |sin| yüksekken
    const s = Math.abs(Math.sin(TAU * p));
    return s > 0.86 ? (s - 0.86) / 0.14 * 2.2 - 0.15 : -0.15; // tepelerde büyük darbe
  };
  trace(sc, vFn, { color: 'rgba(226,232,240,0.8)', lw: 2.4, glow: 8 });
  trace(sc, (uu) => clamp(iFn(uu), -1.05, 1.05), { color: accent, lw: 2.8, glow: 14 });
  refLine(sc, 0, '0', 'rgba(255,255,255,0.3)');
  text(ctx, 'v_s sinüzoidal; i_s yalnızca kondansatör şarj aralığında akar → güç faktörü düşer', 100, 520, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // SAĞ: güç üçgeni + karşılaştırma
  panel(ctx, 890, 196, 640, 350, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'GÜÇ ÜÇGENİ · 500 W YÜK', 912, 228, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // üçgen: P yatay 280, S hipotenüs, Q dikey
  const ox = 960, oy = 474;
  D.arrow(ctx, ox, oy, ox + 290, oy, { color: accent, lw: 3, head: 11 });
  D.arrow(ctx, ox, oy, ox + 222, oy - 182, { color: '#f472b6', lw: 3, head: 11 });
  D.arrow(ctx, ox + 222, oy - 182, ox + 222, oy, { color: '#fbbf24', lw: 2.2, head: 9, dash: [5, 5] });
  D.arrow(ctx, ox, oy - 36, ox, oy - 150, { color: '#fbbf24', lw: 0, head: 1 });
  text(ctx, 'P = 500 W', ox + 140, oy + 22, { size: 12.5, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, 'S = 833 VA', ox + 64, oy - 104, { size: 12.5, family: 'mono', weight: 700, color: '#f472b6' });
  text(ctx, 'PF = P/S = 0,60', ox + 250, oy - 70, { size: 13, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'distorsiyon', ox + 250, oy - 46, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'cos φ ≈ 0,95', ox + 250, oy - 24, { size: 10.6, family: 'mono', weight: 600, color: '#fbbf24' });
  // sağ taraf: akımlar
  const ix = 1310;
  text(ctx, '230 V’TA HAT AKIMI', ix, 254, { size: 10.2, family: 'mono', weight: 700, color: accent2, ls: 1 });
  text(ctx, 'PF 0,60 → 3,62 A', ix, 288, { size: 15, family: 'display', weight: 600, color: '#fb7185' });
  text(ctx, 'PF 1,00 → 2,20 A', ix, 320, { size: 15, family: 'display', weight: 600, color: '#86efac' });
  text(ctx, 'I²R kaybı ≈ 2,7 kat', ix, 352, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Akım THD ≈ %122', ix, 392, { size: 15, family: 'display', weight: 600, color: '#f472b6' });
  text(ctx, 'K_d = PF / cos φ ≈ 0,63', ix, 418, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Harmonikler nötrü ve transformatörü ısıtır', ix, 448, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, 'Akım darbeleri → PF düşük, reaktif görünür güç yüksek', 912, 520, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // ALT SOL: harmonik spektrum
  panel(ctx, 70, 566, 760, 196, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  text(ctx, 'AKIM HARMONİKLERİ · DARBE DİZİSİ', 92, 596, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const hx = 104, hy = 618, hw = 690, hh = 112;
  const bars = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  bars.forEach((n, i) => {
    const x = hx + 20 + i * 66;
    const amp = n === 1 ? 0.62 : 0.62 / n * (1 + 0.25 * Math.sin(n));
    const pulse = 0.8 + 0.2 * Math.sin(t * 2.4 + i);
    const bh = Math.max(3, amp * 96);
    const grd = ctx.createLinearGradient(0, hy + hh - bh, 0, hy + hh);
    grd.addColorStop(0, n === 1 ? accent : withAlpha(accent, 0.85 * pulse)); grd.addColorStop(1, withAlpha(accent, 0.22));
    ctx.fillStyle = grd; roundRect(ctx, x, hy + hh - bh, 30, bh, 4); ctx.fill();
    text(ctx, `${n}`, x + 15, hy + hh + 16, { size: 10, family: 'mono', color: n === 1 ? accent : 'rgba(204,222,244,0.55)', align: 'center' });
  });
  D.line(ctx, hx + 6, hy + hh, hx + hw, hy + hh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  text(ctx, 'harmonik mertebesi (50 Hz katları)', hx + hw, hy + hh + 34, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });

  // ALT SAĞ: ayrışım formülü
  panel(ctx, 850, 566, 680, 196, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  text(ctx, 'PF AYRIŞIMI VE STANDART', 872, 596, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  text(ctx, 'PF = cos φ₁ × K_d', 872, 636, { size: 22, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'K_d = I₁,rms / I_rms = 1/√(1+THD²)', 872, 668, { size: 13, family: 'mono', weight: 500, color: 'rgba(220,232,247,0.78)' });
  D.paragraph(ctx, 'IEC 61000-3-2, 16 A’ya kadar cihazların harmonik akım emisyonunu sınırlar. 500 W’lık bir yükün PF’si 0,60 ise şebekeden 833 VA çekilir; PFC ile PF 0,99’a çıkınca aynı iş 505 VA’ya iner.', 872, 694, 636, { size: 11.4, weight: 500, color: 'rgba(214,227,245,0.66)', lh: 1.5, maxLines: 4 });
}

// ---------------------------------------------------------------------------
// 02-4 Aktif PFC
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Aktif PFC: Akımı Şebekeye Benzetmek', 'Boost PFC giriş akımını gerilimle aynı şekle zorlar: PF > 0,99, akım THD < %5.');
  const al = ep(u, 0.04, 0.24);
  // ÜST SOL: sinüs akım osiloskobu
  const sc = scope(ctx, { x: 70, y: 196, w: 740, h: 310, cols: 10, rows: 6, t, reduced, title: 'PFC SONRASI · v_s VE i_s', sub: 'aynı faz, sinüzoidal', accent, accent2, chans: [{ label: 'v_s', color: '#e2e8f0' }, { label: 'i_s', color: accent }] });
  const ph = (t * 0.1) % 1;
  trace(sc, (uu) => Math.sin(TAU * (uu * 1.5 - ph)), { color: 'rgba(226,232,240,0.75)', lw: 2.4, glow: 8 });
  trace(sc, (uu) => 0.82 * Math.sin(TAU * (uu * 1.5 - ph)), { color: accent, lw: 2.8, glow: 14 });
  refLine(sc, 0, '', 'rgba(255,255,255,0.25)');
  text(ctx, 'Akım gerilimle aynı fazda ve sinüzoidal → reaktif/distorsiyon gücü yok', 100, 480, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'PF = 0,99+', 1510 - 0, 228, { size: 12, family: 'mono', weight: 700, color: '#86efac', align: 'right' });

  // ÜST SAĞ: boost PFC güç katı
  panel(ctx, 830, 196, 700, 310, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'BOOST PFC GÜÇ KATI', 852, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // köprü → L → anahtar+diyot → C → yük
  const yb = 380;
  // köprü kutusu
  roundRect(ctx, 856, yb - 44, 96, 88, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'KÖPRÜ', 904, yb - 6, { size: 11, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, '|sin|', 904, yb + 16, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'center' });
  // AC kaynağı
  circle(ctx, 872, yb, 0, {});
  // L bobini
  line(ctx, 952, yb, 1020, yb, { color: 'rgba(190,208,230,0.4)', lw: 2.2 });
  coil(ctx, 1070, yb, 100, { color: '#ffd166', t, amp: 12, turns: 4, lw: 2.6 });
  // anahtar düğümü
  const nx = 1162;
  circle(ctx, nx, yb, 4.5, { fill: '#fff', stroke: accent, lw: 2 });
  line(ctx, nx, yb, nx, yb + 44, { color: withAlpha(accent, 0.7), lw: 2.2 });
  roundRect(ctx, nx - 26, yb + 44, 52, 34, 8); ctx.fillStyle = withAlpha(accent, 0.2 + 0.15 * Math.sin(t * 6)); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.85); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'Q', nx, yb + 66, { size: 12, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  // diyot + C + yük
  line(ctx, nx, yb, 1230, yb, { color: 'rgba(190,208,230,0.4)', lw: 2.2 });
  ctx.save(); ctx.translate(1250, yb); diode(ctx, 0, 0, 11, { on: 1, color: accent2 }); ctx.restore();
  line(ctx, 1266, yb, 1340, yb, { color: withAlpha(accent2, 0.7), lw: 2.4 });
  // 400V bara etiketi
  tag(ctx, 1420, 292, '400 V DC BARA', { color: accent2, bg: withAlpha(accent2, 0.1), border: withAlpha(accent2, 0.35), size: 10.5, align: 'center', family: 'mono', weight: 700 });
  // bara çizgisi
  line(ctx, 1340, yb, 1470, yb, { color: withAlpha(accent2, 0.7), lw: 2.6 });
  circle(ctx, 1470, yb, 4.5, { fill: accent2 });
  // kondansatör
  ctx.save(); ctx.translate(1392, yb + 72); ctx.rotate(Math.PI / 2); cap(ctx, 0, 0, 62, { color: accent2, charge: 0.75, label: 'C_bus' }); ctx.restore();
  line(ctx, 1392, yb, 1392, yb + 40, { color: withAlpha(accent2, 0.5), lw: 2 });
  line(ctx, 1392, yb + 104, 1392, yb + 136, { color: 'rgba(160,180,210,0.35)', lw: 2 });
  // yük kutusu
  roundRect(ctx, 1462, yb + 56, 46, 52, 8); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'YÜK', 1485, yb + 86, { size: 9, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.75)', align: 'center' });
  line(ctx, 1392, yb + 136, 1485, yb + 136, { color: 'rgba(160,180,210,0.28)', lw: 2 });
  line(ctx, 1485, yb + 108, 1485, yb + 136, { color: 'rgba(160,180,210,0.28)', lw: 2 });
  line(ctx, 850, yb + 136, 1392, yb + 136, { color: 'rgba(160,180,210,0.22)', lw: 1.6 });
  // akan parçacıklar
  flow(ctx, 952, yb, 1020, yb, { color: accent, t, count: 3, speed: 0.8, size: 3.2 });
  flow(ctx, 1120, yb, 1158, yb, { color: '#ffd166', t, count: 2, speed: 0.7, size: 3 });
  flow(ctx, 1268, yb, 1470, yb, { color: accent2, t, count: 6, speed: 0.45, size: 3.4 });
  text(ctx, 'L: akımı sinüs zarfına şekillendirir', 852, 476, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Q: yüksek frekansla darbe → i gerilimi izler', 852, 494, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // ALT: kontrol döngüsü + sonuçlar
  panel(ctx, 70, 520, 900, 242, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KONTROL DÖNGÜSÜ · ÇARPAN (MULTIPLIER) FİKRİ', 92, 550, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const blocks = [
    ['V_bus HATA', 'PI denetleyici', accent, 92],
    ['× |sin ωt|', 'şekil şablonu', '#ffd166', 300],
    ['i_ref', 'i_L ile karşılaştır', accent2, 508],
    ['PWM', 'Q anahtarı', '#c084fc', 716],
  ];
  blocks.forEach(([ttl, sub, col, bx], i) => {
    const yy = 584;
    block(ctx, bx, yy, 168, 64, { label: ttl, sub, color: col, on: 1, r: 12, labelSize: 13.5 });
    if (i < blocks.length - 1) arrow(ctx, bx + 172, yy + 32, bx + 202, yy + 32, { color: withAlpha(accent, 0.65), lw: 2.2, head: 9 });
  });
  // geri besleme yayları
  ctx.save(); ctx.strokeStyle = withAlpha(accent2, 0.5); ctx.lineWidth = 1.8; ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.moveTo(800, 648); ctx.quadraticCurveTo(460, 708, 176, 652); ctx.stroke(); ctx.restore();
  text(ctx, 'i_L ve V_bus ölçümü geri besleme', 470, 704, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  // şablon |sin| mini plot
  plot(ctx, (uu) => Math.abs(Math.sin(TAU * uu)) - 0.4, { x: 320, y: 700, w: 120, amp: -14, color: '#ffd166', lw: 2, samples: 80 });
  text(ctx, '|sin ωt| şablonu', 320, 742, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.48)' });
  text(ctx, 'i_ref(t) = k·|sin ωt|·(V_bus* − V_bus)', 92, 742, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(226,236,248,0.75)' });

  // ALT SAĞ: sonuç kartları
  const out = [
    ['PF', '0,60 → 0,99+', accent2],
    ['Akım THD', '> %100 → < %5', '#86efac'],
    ['Bara', '400 V DC (boost)', '#fde68a'],
  ];
  out.forEach(([l, v, c], i) => {
    const y = 520 + i * 84;
    panel(ctx, 990, y, 540, 74, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c, 0.24), r: 14, alpha: 0.45 + 0.55 * al });
    text(ctx, l, 1012, y + 32, { size: 11, family: 'mono', weight: 700, color: withAlpha(c, 0.85), ls: 1.1, alpha: al });
    text(ctx, v, 1012, y + 58, { size: 20, family: 'display', weight: 600, color: '#f7fafd', alpha: al });
    // mini gösterge
    const fw = i === 0 ? 0.99 : 0.95;
    roundRect(ctx, 1300, y + 34, 206, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 1300, y + 34, 206 * fw * al, 8, 4); ctx.fillStyle = c; ctx.fill();
  });
}
