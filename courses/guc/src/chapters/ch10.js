// Bölüm 10 — DC-DC Dönüştürücü Tasarımı (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh10(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 10-1 Spesifikasyon
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Spesifikasyon ve Topoloji Seçimi', '48 V → 12 V / 10 A, 300 kHz, η > %94: gereksinimler topolojiyi ve marjları belirler.');
  // SOL: spesifikasyon tablosu
  panel(ctx, 70, 196, 480, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TASARIM SPESİFİKASYONU', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const specs = [
    ['Giriş gerilimi', '36 – 60 V (nom. 48 V)'],
    ['Çıkış', '12 V / 10 A (120 W)'],
    ['Anahtarlama frekansı', '300 kHz'],
    ['Endüktör dalgalanması', '≤ %30 → ΔI ≤ 3 A'],
    ['Çıkış dalgalanması', '< %1 → < 120 mV'],
    ['Hedef verim', '> %94'],
    ['Ortam sıcaklığı', '40 °C'],
    ['Anahtar gerilim marjı', '≥ %30 → 80–100 V'],
  ];
  specs.forEach(([l, v], i) => {
    const y = 262 + i * 54;
    circle(ctx, 100, y - 4, 4.4, { fill: i % 2 ? accent2 : accent, alpha: 0.85 });
    text(ctx, l, 116, y, { size: 11.4, family: 'body', weight: 500, color: 'rgba(204,222,244,0.58)' });
    text(ctx, v, 528, y, { size: 11.8, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    if (i < 7) D.line(ctx, 94, y + 14, 528, y + 14, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  text(ctx, 'Net spesifikasyon → daralan seçenek uzayı', 92, 736, { size: 10.4, family: 'mono', color: withAlpha(accent, 0.85) });

  // ORTA ÜST: topoloji elemesi
  panel(ctx, 570, 196, 520, 258, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TOPOLOJİ ELEMESİ', 592, 226, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
  const cands = [
    ['Lineer regülatör', '21 W ısı · η %42', false],
    ['Boost', 'V_out > V_in ister', false],
    ['Flyback', 'izolasyon gereksiz · daha pahalı', false],
    ['Senkron buck', 'V_in > V_out · η %97+ · 2 FET', true],
  ];
  cands.forEach(([n, d, ok], i) => {
    const y = 256 + i * 48;
    roundRect(ctx, 592, y, 476, 40, 10); ctx.fillStyle = ok ? withAlpha(accent, 0.14) : 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = ok ? withAlpha(accent, 0.65) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = ok ? 1.8 : 1.1; ctx.stroke();
    text(ctx, n, 608, y + 18, { size: 12.4, family: 'display', weight: 600, color: ok ? '#fde68a' : 'rgba(204,222,244,0.55)' });
    text(ctx, d, 608, y + 33, { size: 9.6, family: 'mono', color: ok ? 'rgba(255,236,200,0.72)' : 'rgba(204,222,244,0.42)' });
    text(ctx, ok ? '✓ SEÇİLDİ' : '✕ elendi', 1056, y + 24, { size: 10, family: 'mono', weight: 700, color: ok ? '#86efac' : '#fb7185', align: 'right' });
  });

  // ORTA ALT: görev oranı aralığı
  panel(ctx, 570, 474, 520, 288, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'GÖREV ORANI V_in ARALIĞINDA', 592, 504, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const gx = 622, gy = 534, gw = 438, gh = 150;
  const mapX = (v) => gx + ((v - 36) / 24) * gw;
  const mapY = (d) => gy + gh - (d / 0.5) * gh;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  [36, 42, 48, 54, 60].forEach((v) => { D.line(ctx, mapX(v), gy, mapX(v), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${v} V`, mapX(v), gy + gh + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  [0.1, 0.2, 0.3, 0.4, 0.5].forEach((d) => { D.line(ctx, gx, mapY(d), gx + gw, mapY(d), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `%${(d * 100).toFixed(0)}`, gx - 8, mapY(d) + 3, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); });
  // D=12/Vin eğrisi
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10; ctx.beginPath();
  for (let i = 0; i <= 100; i++) { const v = 36 + (24 * i) / 100; const d = 12 / v; const X = mapX(v), Y = mapY(d); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  glowDot(ctx, mapX(60), mapY(0.2), 5.4, '#fff', 12, 1); glowDot(ctx, mapX(48), mapY(0.25), 5.4, '#fff', 12, 1); glowDot(ctx, mapX(36), mapY(0.333), 5.4, '#fff', 12, 1);
  text(ctx, '60 V → D = 0,200', mapX(60), mapY(0.2) - 12, { size: 9.4, family: 'mono', weight: 600, color: '#fde68a', align: 'right' });
  text(ctx, '48 V → D = 0,250', mapX(48), mapY(0.25) - 14, { size: 9.4, family: 'mono', weight: 600, color: '#fde68a', align: 'center' });
  text(ctx, '36 V → D = 0,333', mapX(36) + 8, mapY(0.333) + 4, { size: 9.4, family: 'mono', weight: 600, color: '#fde68a' });
  text(ctx, 'D = V_out / V_in = 12 / V_in', gx + gw, gy - 8, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });
  text(ctx, 'V_in her zaman V_out üzerinde → yalnızca düşürücü topoloji', 592, 724, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ: blok diyagram + bileşenler
  panel(ctx, 1110, 196, 420, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'MİMARİ · SENKRON BUCK', 1132, 226, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
  // bloklar dikey
  block(ctx, 1236, 252, 168, 56, { label: '48 V (36–60)', sub: 'DC giriş', color: '#94a3b8', on: 1, r: 12, labelSize: 12 });
  arrow(ctx, 1320, 312, 1320, 336, { color: withAlpha(accent, 0.6), lw: 2.2, head: 9 });
  block(ctx, 1216, 340, 208, 62, { label: 'SENKRON BUCK', sub: 'Q1 · Q2 · L=12 µH · C_out', color: accent, on: 1, r: 12, labelSize: 14 });
  arrow(ctx, 1320, 406, 1320, 430, { color: withAlpha(accent, 0.6), lw: 2.2, head: 9 });
  block(ctx, 1226, 434, 188, 54, { label: '12 V / 10 A', sub: '120 W yük', color: '#86efac', on: 1, r: 12, labelSize: 13 });
  // kontrol bloğu
  block(ctx, 1180, 512, 280, 54, { label: 'GERİ BESLEME', sub: 'V_out → Tip III → PWM', color: '#c084fc', on: 1, r: 12, labelSize: 12 });
  ctx.save(); ctx.strokeStyle = withAlpha('#c084fc', 0.5); ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(1460, 461); ctx.lineTo(1490, 461); ctx.lineTo(1490, 539); ctx.lineTo(1464, 539); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1180, 539); ctx.lineTo(1150, 539); ctx.lineTo(1150, 371); ctx.lineTo(1212, 371); ctx.stroke(); ctx.restore();
  text(ctx, 'PWM', 1158, 420, { size: 9.4, family: 'mono', weight: 700, color: '#c084fc' });
  // bileşen listesi
  D.line(ctx, 1132, 586, 1508, 586, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  [['Q1, Q2', '80–100 V MOSFET · 6 mΩ (sıcak)'], ['L', '12 µH · I_sat ≥ 14,2 A · DCR 8 mΩ'], ['C_out', '2×100 µF polimer · ESR 5 mΩ'], ['Sürücü', 'bootstrap veya izole · t_d 50 ns'], ['Kontrol', 'Tip III · f_c = f_sw/10']].forEach(([l, v], i) => {
    const y = 612 + i * 28;
    text(ctx, l, 1132, y, { size: 11, family: 'mono', weight: 700, color: accent2 });
    text(ctx, v, 1508, y, { size: 10.2, family: 'mono', color: 'rgba(222,234,248,0.78)', align: 'right' });
  });
}

// ---------------------------------------------------------------------------
// 10-2 Endüktör seçimi
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Endüktör Seçimi ve Dalga Formu', 'En yüksek giriş gerilimi (60 V) en düşük D’yi verir: L = 10,67 µH → standart 12 µH, I_pk 11,3 A.');
  // SOL ÜST: endüktör akımı osiloskobu
  const sc = scope(ctx, { x: 70, y: 196, w: 940, h: 334, cols: 12, rows: 8, t, reduced, title: 'ENDÜKTÖR AKIMI VE GERİLİMİ · V_in = 60 V (EN ZOR)', sub: 'D = 0,200 · L = 12 µH · f = 300 kHz', accent, accent2, chans: [{ label: 'V_L', color: accent }, { label: 'i_L', color: accent2 }] });
  const ph = (t * 0.12) % 1, Dd = 0.2;
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); return p < Dd ? 0.62 : -0.62; }, { color: accent, lw: 2.6, glow: 10, yOffset: 0.52, samples: 600 });
  // i_L: 10A ort, ±1.33A; normalize ±1.33/3 → 0.44
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); const r = p < Dd ? p / Dd : 1 - (p - Dd) / (1 - Dd); return 0.25 + 0.5 * (r - 0.5); }, { color: accent2, lw: 2.9, glow: 12, yOffset: -0.6, samples: 600 });
  refLine(sc, 0.52 + 0.62 * 0.86, '+48 V (L şarj olur)', withAlpha(accent, 0.7));
  refLine(sc, 0.52 - 0.62 * 0.86, '−12 V (L boşalır)', withAlpha(accent, 0.58));
  refLine(sc, -0.6 + 0.25 * 0.86, 'I_ort = 10 A', withAlpha(accent2, 0.7));
  refLine(sc, -0.6 + 0.5 * 0.86, 'I_pk = 11,33 A', withAlpha('#fde68a', 0.7));
  refLine(sc, -0.6 + 0.0 * 0.86, '0 A', 'rgba(255,255,255,0.35)');
  text(ctx, 'ΔI_L = (V_in − V_out)·D / (L·f) = 48 × 0,20 / (12 µH × 300 kHz) = 2,67 A (I_out’un %26,7’si)', 100, 512, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.66)' });

  // SAĞ ÜST: tasarım kartı
  panel(ctx, 1030, 196, 500, 334, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ENDÜKTÖR ŞARTNAMESİ', 1052, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const spec = [
    ['L', '12 µH (hesap 10,67 µH)'],
    ['ΔI_L', '60 V: 2,67 A · 48 V: 2,50 A'],
    ['I_pk', '10 + 2,67/2 = 11,33 A'],
    ['I_sat', '≥ 1,25 × 11,33 ≈ 14,2 A'],
    ['I_rms', '√(10² + 2,67²/12) = 10,03 A'],
    ['DCR', '8 mΩ → P_cu = 0,80 W'],
    ['N / A_e', '10 sarım · 100 mm²'],
    ['B_pk', '0,136 T (< 0,3 T ferrit)'],
  ];
  spec.forEach(([l, v], i) => {
    const y = 266 + i * 31;
    text(ctx, l, 1052, y, { size: 11, family: 'mono', weight: 700, color: accent2 });
    text(ctx, v, 1508, y, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    if (i < 7) D.line(ctx, 1052, y + 11, 1508, y + 11, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });

  // SOL ALT: L–ripple eğrisi
  panel(ctx, 70, 546, 700, 216, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ENDÜKTANS ↔ AKIM DALGALANMASI · 60 V GİRİŞ', 92, 576, { size: 10.6, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 132, gy = 594, gw = 566, gh = 122;
  const mapX = (L) => gx + ((L - 4) / 26) * gw;
  const mapY = (di) => gy + gh - (clamp(di, 0, 6) / 6) * gh;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  [4, 10, 16, 22, 30].forEach((L) => { D.line(ctx, mapX(L), gy, mapX(L), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${L} µH`, mapX(L), gy + gh + 16, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  [2, 4, 6].forEach((d) => { D.line(ctx, gx, mapY(d), gx + gw, mapY(d), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${d} A`, gx - 8, mapY(d) + 3, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); });
  // 3 A hedef çizgisi
  D.line(ctx, gx, mapY(3), gx + gw, mapY(3), { color: 'rgba(253,230,138,0.6)', lw: 1.5, dash: [5, 4] });
  text(ctx, 'hedef ΔI ≤ 3 A', gx + gw - 8, mapY(3) - 7, { size: 9.4, family: 'mono', weight: 600, color: '#fde68a', align: 'right' });
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const L = 4 + (26 * i) / 160; const di = (48 * 0.2 * 1000) / (L * 300); const X = mapX(L), Y = mapY(di); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // 10,67 ve 12 işaretleri
  glowDot(ctx, mapX(10.67), mapY(3), 5.6, '#fff', 12, 1);
  text(ctx, '10,67 µH', mapX(10.67), mapY(3) + 20, { size: 9.4, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  glowDot(ctx, mapX(12), mapY(2.67), 5.6, accent2, 12, 0.9 + 0.1 * Math.sin(t * 3));
  text(ctx, '12 µH → 2,67 A', mapX(12) + 10, mapY(2.67) - 10, { size: 9.4, family: 'mono', weight: 700, color: accent2 });
  text(ctx, 'L = (V_in−V_out)·D/(ΔI·f)  →  48×0,2/(3×300k) = 10,67 µH', 92, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ ALT: manyetik kontrol
  panel(ctx, 790, 546, 740, 216, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'MANYETİK KONTROL · N = 10, A_e = 100 mm²', 812, 576, { size: 10.6, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  // akı yoğunluğu göstergesi
  meter(ctx, 812, 622, 300, { frac: 0.136 / 0.3, label: 'B_pk / 0,3 T ferrit sınırı', value: '0,136 T', color: '#86efac', h: 11 });
  meter(ctx, 1140, 622, 366, { frac: 11.33 / 14.2, label: 'I_pk / I_sat (14,2 A)', value: '11,33 / 14,2 A', color: accent2, h: 11 });
  text(ctx, 'B_pk = L·I_pk/(N·A_e) = 12 µH × 11,33 A / (10 × 100 mm²) = 0,136 T', 812, 676, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'l_g ≈ μ₀·N²·A_e/L = 4π×10⁻⁷ × 100 × 100 mm² / 12 µH ≈ 1,05 mm (çekirdek direnci ihmal)', 812, 702, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'E = ½LI_pk² = 0,77 mJ · çekirdek kaybı 300 kHz’de ≈ 0,3 W (üretici eğrisinden okunur)', 812, 726, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.54)' });
  text(ctx, 'Hava aralığı enerjiyi boşlukta saklar; sıcakta B_sat düşüşüne karşı marj korunur.', 812, 748, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.48)' });
}

// ---------------------------------------------------------------------------
// 10-3 Anahtar, sürücü, snubber
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Anahtar, Sürücü ve Snubber', '6 mΩ sıcak iletim, 0,72 W anahtarlama, 0,18 W kapı: toplam 2,85 W → η %97,7.');
  // SOL ÜST: osiloskop — halkalanma ve snubber
  const sc = scope(ctx, { x: 70, y: 196, w: 910, h: 314, cols: 12, rows: 8, t, reduced, title: 'V_DS AÇILMA HALKALANMASI · SNUBBER ETKİSİ', sub: '48 V · 10 A · 300 kHz', accent, accent2, chans: [{ label: 'V_DS (snubbersız)', color: '#fb7185' }, { label: 'V_DS (RC snubber)', color: accent2 }] });
  const ph = (t * 0.12) % 1, Dd = 0.25;
  const ring = (uu, damp) => {
    const p = mod(uu * 2 + ph, 1);
    if (p < Dd) return 0.05;
    if (p < Dd + 0.04) return 0.05 + (0.55) * ((p - Dd) / 0.04);
    const d = p - Dd - 0.04;
    const osc = Math.exp(-d * 38 / damp) * Math.cos(d * 190 / Math.sqrt(damp));
    return 0.6 + osc * 0.86 * 0.55;
  };
  trace(sc, (uu) => ring(uu, 1.0), { color: '#fb7185', lw: 2.4, glow: 8, yOffset: 0.32, samples: 800, alpha: 0.85 });
  trace(sc, (uu) => ring(uu, 3.2), { color: accent2, lw: 2.8, glow: 12, yOffset: -0.62, samples: 800 });
  refLine(sc, 0.32 + 0.6 * 0.86, 'V_in = 48 V', 'rgba(204,222,244,0.45)');
  refLine(sc, -0.62 + 0.6 * 0.86, 'snubbersız tepe ≈ 75 V', withAlpha('#fb7185', 0.65));
  D.tag(ctx, sc.sx + 220, sc.sy + 18, '75 V < 80 V sınıfı — ama marj dar', { color: '#fee2e2', bg: 'rgba(239,68,68,0.26)', border: 'rgba(248,113,113,0.55)', size: 9.6, family: 'mono', weight: 700 });
  text(ctx, 'C_oss + L_loop rezonansı ≈ 106 MHz; RC snubber (10 Ω + 470 pF) tepeyi 55 V’a indirir, 0,16 W harcar.', 100, 492, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // SOL ALT: kayıp bütçesi
  panel(ctx, 70, 526, 910, 236, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KAYIP BÜTÇESİ · 48 V → 12 V / 10 A (120 W)', 92, 556, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const losses = [
    ['İletim', 0.60, accent, 'I_rms²·R_DS(on), sıcak 6 mΩ'],
    ['Anahtarlama', 0.72, '#ff7a4d', '½·V·I·(t_r+t_f)·f'],
    ['Kapı sürme', 0.18, '#c084fc', '2·Q_g·V_GS·f'],
    ['Manyetik', 1.10, '#fde68a', 'DCR 0,80 W + çekirdek 0,30 W'],
    ['Diğer', 0.25, '#60a5fa', 'ESR, kontrol, snubber'],
  ];
  const total = losses.reduce((a, l) => a + l[1], 0);
  const bx = 100, by = 584, bw = 560, bh = 26;
  roundRect(ctx, bx, by, bw, bh, 10); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  let cur = bx;
  losses.forEach(([n, v, c]) => { const w = (v / total) * bw; roundRect(ctx, cur, by, Math.max(2, w - 1.5), bh, 5); ctx.fillStyle = c; ctx.fill(); cur += w; });
  losses.forEach(([n, v, c, f], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 100 + col * 224, y = 638 + row * 52;
    D.circle(ctx, x + 6, y - 4, 5, { fill: c });
    text(ctx, n, x + 18, y, { size: 11, family: 'body', weight: 600, color: 'rgba(226,236,248,0.86)' });
    text(ctx, `${v.toFixed(2)} W`, x + 206, y, { size: 11.4, family: 'mono', weight: 700, color: c, align: 'right' });
    text(ctx, f, x + 18, y + 15, { size: 8.4, family: 'mono', color: 'rgba(204,222,244,0.45)' });
  });
  // toplam & verim (sağ sütun)
  D.line(ctx, 784, 578, 784, 746, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'TOPLAM KAYIP', 802, 586, { size: 9.6, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.5)', ls: 1 });
  text(ctx, `${total.toFixed(2)} W`, 802, 618, { size: 24, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'VERİM η', 802, 648, { size: 9.6, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.5)', ls: 1 });
  text(ctx, `%${(100 * 120 / (120 + total)).toFixed(1)}`, 802, 680, { size: 24, family: 'display', weight: 600, color: '#86efac' });
  text(ctx, `P_out 120 W → P_in ${(120 + total).toFixed(2)} W`, 802, 706, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Hedef %94’ün 3,7 puan üzerinde', 802, 728, { size: 9, family: 'mono', weight: 600, color: '#86efac' });

  // SAĞ ÜST: anahtar seçimi kartı
  panel(ctx, 1000, 196, 530, 280, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ANAHTAR VE SÜRÜCÜ SEÇİMİ', 1022, 226, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  // devre: sürücü → Rg → Q1/Q2
  block(ctx, 1022, 252, 118, 56, { label: 'SÜRÜCÜ', sub: 'bootstrap 10 V', color: '#c084fc', on: 1, r: 11, labelSize: 12 });
  roundRect(ctx, 1168, 270, 60, 20, 5); ctx.fillStyle = 'rgba(253,230,138,0.15)'; ctx.fill(); ctx.strokeStyle = 'rgba(253,230,138,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'R_g 2,2 Ω', 1246, 284, { size: 9.4, family: 'mono', weight: 600, color: '#fde68a' });
  line(ctx, 1140, 280, 1168, 280, { color: 'rgba(204,222,244,0.5)', lw: 2 });
  line(ctx, 1228, 280, 1280, 280, { color: 'rgba(204,222,244,0.5)', lw: 2 });
  ctx.save(); P.mosfet(ctx, 1310, 286, 58, { on: mod(t * 0.9, 1) < 0.25, color: accent, sub: 'Q1', t }); ctx.restore();
  text(ctx, '80 V MOSFET · 6 mΩ (100 °C) · Q_g 30 nC', 1022, 340, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'R_DS(on)(100 °C) = 4 mΩ × [1 + 0,0065×75] = 5,95 mΩ', 1022, 364, { size: 10.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'İletim kaybı: I_rms² × R_hot = 10,03² × 5,95 mΩ ≈ 0,60 W (iki anahtar)', 1022, 388, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Anahtarlama: ½×48×10×10 ns×300 kHz = 0,72 W + C_oss payı', 1022, 412, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Kapı: Q_g×V_GS×f = 30 nC×10 V×300 kHz = 0,09 W ×2 = 0,18 W', 1022, 436, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Tek koşul: V_DS marjı ≥ %30 → 48 V için 80 V sınıfı yeterli', 1022, 460, { size: 10, family: 'mono', color: withAlpha(accent2, 0.85) });

  // SAĞ ALT: snubber + termal
  panel(ctx, 1000, 492, 530, 270, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SNUBBER VE TERMAL KONTROL', 1022, 522, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  text(ctx, 'R_s ≈ √(L_loop/C_oss) = √(15 nH / 150 pF) = 10 Ω', 1022, 558, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'C_s ≈ (2–3)·C_oss = 470 pF → P_s = ½·C_s·V²·f = 0,16 W', 1022, 584, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.line(ctx, 1022, 600, 1508, 600, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  // termal bar
  const tj = 74, tjmax = 150;
  meter(ctx, 1022, 634, 486, { frac: tj / tjmax, label: 'T_j tahmini = T_a + P_toplam · R_θ = 40 + 2,85×12 = 74 °C', value: `${tj} °C`, color: '#4ade80', h: 11 });
  text(ctx, 'T_j,max = 150 °C → 76 °C marj · soğutucu gerekmez, PCB bakır alanı yeterli', 1022, 676, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Ölü zaman 50 ns: gövde diyodu iletimi ~0,05 W; çok uzun olursa kayıp artar', 1022, 702, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Snubber gerilim stresini düşürür, karşılığında küçük bir kayıp ekler', 1022, 728, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.48)' });
}

// ---------------------------------------------------------------------------
// 10-4 Çıkış filtresi, geri besleme, Bode
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Çıkış Filtresi, Geri Besleme ve Bode', 'ΔV = ΔI/(8fC) + ΔI·ESR = 5,6 + 13,3 = 18,9 mV; f₀ = 3,25 kHz, ESR sıfırı 159 kHz, f_c = 30 kHz.');
  // SOL ÜST: çıkış dalgalanması osiloskobu
  const sc = scope(ctx, { x: 70, y: 196, w: 730, h: 282, cols: 10, rows: 6, t, reduced, title: 'ÇIKIŞ DALGALANMASI · 12 V ÜZERİNDE', sub: '12 µH · 2×100 µF · ESR 5 mΩ', accent, accent2, chans: [{ label: 'V_out AC', color: accent2 }] });
  const ph = (t * 0.14) % 1;
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); const r = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8; // kapasitif üçgen
    const cap = (r - 0.5) * 0.5; const esr = (p < 0.2 ? 1 : -1) * 0.08; return cap + esr; }, { color: accent2, lw: 2.8, glow: 12, samples: 700 });
  refLine(sc, 0, '0 V AC', 'rgba(255,255,255,0.25)');
  D.tag(ctx, sc.sx + 100, sc.sy + 20, 'ΔI = 2,67 A → 18,9 mV tepe-tepe', { color: '#07101a', bg: '#fde68a', size: 10, family: 'mono', weight: 700 });
  text(ctx, 'Kapasitif üçgen + ESR basamakları; düşük ESR’li polimer/MLCC şart', 92, 458, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SOL ALT: çıkış filtresi + bileşen dökümü
  panel(ctx, 70, 494, 730, 268, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÇIKIŞ FİLTRESİ VE DALGALANMA BİLEŞENLERİ', 92, 524, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  // filtre şeması mini
  coil(ctx, 190, 572, 84, { color: '#ffd166', t, amp: 10, turns: 3, lw: 2.5, label: 'L = 12 µH' });
  line(ctx, 232, 572, 330, 572, { color: 'rgba(204,222,244,0.5)', lw: 2.2 });
  ctx.save(); ctx.translate(340, 572); ctx.rotate(Math.PI / 2); cap(ctx, 0, 0, 44, { color: accent2, charge: 0.7 }); ctx.restore();
  line(ctx, 340, 594, 340, 612, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  line(ctx, 364, 572, 470, 572, { color: withAlpha('#ffd166', 0.6), lw: 2.2 });
  roundRect(ctx, 470, 548, 58, 48, 8); ctx.strokeStyle = 'rgba(255,209,102,0.7)'; ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'YÜK', 499, 576, { size: 9.4, family: 'mono', weight: 700, color: '#ffd166', align: 'center' });
  text(ctx, '2×100 µF', 390, 590, { size: 9.6, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'ESR 5 mΩ', 390, 608, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  // barlar
  const bars = [
    ['Kapasitif: ΔI/(8fC)', 5.6, accent2],
    ['ESR: ΔI·R_C', 13.3, '#f472b6'],
    ['Toplam', 18.9, '#86efac'],
  ];
  bars.forEach(([l, v, c], i) => {
    const y = 636 + i * 36;
    text(ctx, l, 100, y, { size: 10.8, family: 'body', weight: 500, color: 'rgba(214,227,245,0.72)' });
    roundRect(ctx, 330, y - 11, 300, 11, 5.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 330, y - 11, 300 * (v / 25), 11, 5.5); ctx.fillStyle = c; ctx.fill();
    text(ctx, `${v.toFixed(1)} mV`, 720, y, { size: 11.4, family: 'mono', weight: 700, color: c, align: 'right' });
  });
  text(ctx, '18,9 mV = %0,16 < hedef %1 (120 mV) ✓', 100, 742, { size: 10.4, family: 'mono', weight: 600, color: '#86efac' });

  // SAĞ ÜST: Bode
  panel(ctx, 820, 196, 710, 330, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'AÇIK DÖNGÜ BODE · TİP III KOMPANZASYON', 842, 226, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 884, gy = 250, gw = 600, gh = 108, ghP = 80, gyP = 396;
  const mapX = (f) => gx + ((Math.log10(f) - 2) / 4) * gw;
  const mapG = (db) => gy + gh - ((clamp(db, -40, 60) + 40) / 100) * gh;
  const mapPh = (deg) => gyP + ghP - ((clamp(deg, -270, 30) + 270) / 300) * ghP;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  roundRect(ctx, gx, gyP, gw, ghP, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  [100, 1e3, 1e4, 1e5, 1e6].forEach((f) => { D.line(ctx, mapX(f), gy, mapX(f), gy + gh, { color: 'rgba(160,205,220,0.07)', lw: 1 }); D.line(ctx, mapX(f), gyP, mapX(f), gyP + ghP, { color: 'rgba(160,205,220,0.07)', lw: 1 }); text(ctx, f >= 1e6 ? '1M' : f >= 1e3 ? `${f / 1e3}k` : `${f}`, mapX(f), gyP + ghP + 16, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  // kırılma modeli: 60 dB @100Hz, -20 dB/dec integrator; LC çift kutup f0=3.25k; komp sıfırları 3k & 8k (tip III) telafi; kutuplar 30k civarı? Basit: net eğri fc=30k'da 0 dB
  // fiziksel kırılma modeli: integratör + LC çift kutbu (3,25 kHz) + Tip III sıfırları (1,6k / 3,2k) + kutuplar (45k / 150k) + ESR sıfırı (159k)
  const fz1b = 1600, fz2b = 3200, fp1b = 45000, fp2b = 150000, fesrb = 159000;
  const atb = (f, fc) => Math.atan(f / fc) / (Math.PI / 2);
  const Lb = (r2) => 10 * Math.log10(1 + r2 * r2);
  const gainDb = (f) => 44.91 - 20 * Math.log10(f / 100) - 2 * Lb(f / 3250) + Lb(f / fz1b) + Lb(f / fz2b) - Lb(f / fp1b) - Lb(f / fp2b) + Lb(f / fesrb);
  const phaseDeg = (f) => -90 - 180 * atb(f, 3250) + 90 * atb(f, fz1b) + 90 * atb(f, fz2b) - 90 * atb(f, fp1b) - 90 * atb(f, fp2b) + 90 * atb(f, fesrb);
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let i = 0; i <= 240; i++) { const f = 10 ** (2 + (4 * i) / 240); const X = mapX(f), Y = mapG(gainDb(f)); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let i = 0; i <= 240; i++) { const f = 10 ** (2 + (4 * i) / 240); const X = mapX(f), Y = mapPh(phaseDeg(f)); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke(); ctx.restore();
  D.line(ctx, gx, mapG(0), gx + gw, mapG(0), { color: 'rgba(255,255,255,0.25)', lw: 1.3, dash: [5, 5] });
  D.line(ctx, mapX(30000), gy, mapX(30000), gyP + ghP, { color: '#fde68a', lw: 1.5, dash: [5, 5] });
  glowDot(ctx, mapX(30000), mapG(0), 5.8, '#fde68a', 14, 1);
  const phFc = phaseDeg(30000);
  glowDot(ctx, mapX(30000), mapPh(phFc), 5.8, '#fde68a', 14, 1);
  D.tag(ctx, mapX(30000) - 12, gy + 18, 'f_c = 30 kHz = f_sw/10', { color: '#07101a', bg: '#fde68a', size: 9.6, family: 'mono', weight: 700, align: 'right' });
  D.tag(ctx, mapX(30000) + 12, gyP + 20, `faz payı ≈ ${Math.round(180 + phFc)}°`, { color: '#07101a', bg: '#86efac', size: 9.6, family: 'mono', weight: 700 });
  // işaretler
  [[3250, 'f₀ = 3,25 kHz'], [159000, 'ESR sıfırı 159 kHz']].forEach(([f, l]) => {
    D.line(ctx, mapX(f), gy, mapX(f), gy + gh, { color: 'rgba(244,114,182,0.45)', lw: 1.3, dash: [3, 4] });
    text(ctx, l, mapX(f) + 6, gy + gh - 8, { size: 8.8, family: 'mono', color: '#f9a8d4' });
  });
  text(ctx, 'faz (°)', gx - 8, gyP + 12, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'kazanç (dB)', gx - 8, gy + 12, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'Tip III: iki sıfır (≈1,6 ve 3,2 kHz) LC faz düşüşünü telafi eder; kutuplar ESR sıfırı ve f_sw/2 çevresine konur.', 842, 512, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ ALT: yük sıçraması
  panel(ctx, 820, 542, 710, 220, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'YÜK SIÇRAMASI · 5 A ADIM · TEPKİ', 842, 572, { size: 10.6, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const gx2 = 852, gy2 = 590, gw2 = 646, gh2 = 120;
  roundRect(ctx, gx2, gy2, gw2, gh2, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx2, gy2, gw2, gh2, 10); ctx.clip();
  const mid = gy2 + gh2 * 0.34;
  D.line(ctx, gx2, mid, gx2 + gw2, mid, { color: 'rgba(255,255,255,0.2)', lw: 1.1, dash: [4, 5] });
  text(ctx, '12,00 V', gx2 + 8, mid - 6, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 280; i++) {
    const uu = i / 280;
    let dv = 0;
    if (uu > 0.22 && uu < 0.72) { const d = (uu - 0.22) * 14; dv = -0.62 * Math.exp(-d / 0.32) * Math.cos(d * 4.6); }
    else if (uu >= 0.72) { const d = (uu - 0.72) * 14; dv = 0.4 * Math.exp(-d / 0.26) * Math.cos(d * 5.2); }
    const X = gx2 + uu * gw2, Y = mid - dv * 70;
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  // yük akımı
  D.line(ctx, gx2 + 0.22 * gw2, gy2 + gh2 - 6, gx2 + 0.72 * gw2, gy2 + gh2 - 6, { color: 'rgba(134,239,172,0.7)', lw: 2 });
  text(ctx, 'i_yük 1 A → 6 A → 1 A', gx2 + 0.72 * gw2 + 8, gy2 + gh2 - 8, { size: 9, family: 'mono', color: '#86efac' });
  text(ctx, 'Tepe sapma ≈ 150 mV (%1,25) · toparlanma ≈ 3 çevrim · kararlı, sönümlü', 842, 738, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.66)' });
}
