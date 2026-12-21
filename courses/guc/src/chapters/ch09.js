// Bölüm 09 — Şebeke Bağlantılı İnverterler (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh09(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 09-1 PLL
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Şebeke Senkronizasyonu ve PLL', 'SRF-PLL: q ekseni gerilimini sıfıra sürer; kilitliyken v_q = 0, v_d = V_tepe.');
  // SOL ÜST: blok diyagram
  panel(ctx, 70, 196, 880, 276, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SENKRON REFERANS ÇERÇEVELİ PLL', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  block(ctx, 92, 268, 130, 64, { label: 'v_abc', sub: '3 faz şebeke', color: '#94a3b8', on: 1, r: 12, labelSize: 13 });
  block(ctx, 254, 268, 130, 64, { label: 'Clarke', sub: 'αβ', color: '#38bdf8', on: 1, r: 12, labelSize: 13 });
  block(ctx, 416, 268, 142, 64, { label: 'Park', sub: 'θ̂ ile döndür', color: '#c084fc', on: 1, r: 12, labelSize: 13 });
  block(ctx, 590, 268, 140, 64, { label: 'PI', sub: 'v_q → ω', color: accent, on: 1, r: 12, labelSize: 13 });
  block(ctx, 762, 268, 146, 64, { label: '∫', sub: 'ω → θ̂', color: '#86efac', on: 1, r: 12, labelSize: 16 });
  arrow(ctx, 226, 300, 250, 300, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  arrow(ctx, 388, 300, 412, 300, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  arrow(ctx, 562, 300, 586, 300, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  arrow(ctx, 734, 300, 758, 300, { color: 'rgba(204,222,244,0.6)', lw: 2, head: 9 });
  // v_d, v_q çıkışları
  text(ctx, 'v_d = V_m·cosΔθ ≈ V_m', 416, 356, { size: 10.4, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'v_q = V_m·sinΔθ ≈ V_m·Δθ  → hata', 416, 376, { size: 10.4, family: 'mono', weight: 600, color: accent });
  // geri besleme
  ctx.save(); ctx.strokeStyle = withAlpha('#86efac', 0.65); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(838, 332); ctx.lineTo(838, 404); ctx.lineTo(482, 404); ctx.lineTo(482, 336); ctx.stroke(); ctx.restore();
  text(ctx, 'θ̂ geri besleme', 660, 422, { size: 9.8, family: 'mono', weight: 600, color: '#86efac', align: 'center' });
  flow(ctx, 834, 400, 488, 400, { color: '#86efac', t, count: 4, speed: 0.6, size: 3 });
  text(ctx, 'ω_ff = 2π·50 Hz ileri besleme + PI düzeltmesi', 92, 450, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SOL ALT: kilitlenme osiloskobu
  const sc = scope(ctx, { x: 70, y: 486, w: 880, h: 304, cols: 12, rows: 8, t, reduced, title: 'PLL KİLİTLENME · AÇI TAKİBİ', sub: '50 Hz → 52 Hz basamak', accent, accent2, chans: [{ label: 'θ_grid', color: '#e2e8f0' }, { label: 'θ_PLL', color: accent }, { label: 'v_q', color: accent2 }] });
  const ph = (t * 0.06) % 1;
  // testere dişi açılar (grid ve PLL hafif farklı)
  const sawGrid = (uu) => { const p = mod(uu * 2 + ph, 1); return (p - 0.5) * 1.4; };
  const sawPll = (uu) => { const p = mod(uu * 2 + ph + 0.012 * Math.sin(t * 0.8), 1); return (p - 0.5) * 1.4; };
  trace(sc, sawGrid, { color: 'rgba(226,232,240,0.6)', lw: 2, glow: 6, yOffset: 0.52, dash: [6, 4] });
  trace(sc, sawPll, { color: accent, lw: 2.6, glow: 10, yOffset: 0.52 });
  trace(sc, (uu) => 0.5 * Math.sin(TAU * (uu * 2 + ph * 0.5)) * (0.25 + 0.2 * Math.sin(t * 0.8)), { color: accent2, lw: 2.6, glow: 10, yOffset: -0.76 });
  refLine(sc, -0.76, 'v_q → 0 (kilitli)', withAlpha(accent2, 0.7));
  text(ctx, 'Kilitli: θ̂ = θ_grid + 2πk → v_q = 0 · v_d = 325 V', 100, 750, { size: 10.6, family: 'mono', weight: 600, color: '#86efac' });

  // SAĞ ÜST: foto
  photo(ctx, 'img/history/transformer.webp', 980, 196, 560, 236, { badge: '750 kV · ARŞİV', caption: 'Şebeke transformatörü · Wikimedia Commons', accent, t, alignY: 0.34 });
  // SAĞ ORTA: v_q hata grafiği
  panel(ctx, 980, 444, 560, 218, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'HATA v_q(t) · FREKANS BASAMAĞI', 1002, 474, { size: 10.6, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 1018, gy = 490, gw = 500, gh = 112;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  D.line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.2)', lw: 1.1, dash: [4, 4] });
  const cyc = mod(t / 4.5, 1);
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const uu = i / 240;
    let v = 0;
    if (uu > 0.3) { const d = (uu - 0.3) * 12; v = 0.72 * Math.exp(-d * 1.25) * Math.cos(d * 3.4); }
    const X = gx + uu * gw, Y = gy + gh / 2 - v * gh * 0.42;
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  D.line(ctx, gx + gw * 0.3, gy, gx + gw * 0.3, gy + gh, { color: 'rgba(253,230,138,0.5)', lw: 1.4, dash: [4, 4] });
  text(ctx, '50 Hz', gx + gw * 0.16, gy + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  text(ctx, '52 Hz basamağı', gx + gw * 0.6, gy + 16, { size: 9.2, family: 'mono', weight: 600, color: '#fde68a', align: 'center' });
  text(ctx, 'PI yeniden kilitlenir: ω → 2π·52, v_q → 0; doğal frekans f_n ≈ 20 Hz, ζ ≈ 0,707', 1002, 630, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ ALT: kazanç örneği
  panel(ctx, 980, 678, 560, 112, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'K_p = 2ζω_n / V_m = 0,547   ·   K_i = ω_n² / V_m = 48,6', 1002, 708, { size: 10.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'V_m = 325 V, f_n = 20 Hz, ζ = 0,707 → 5° faz hatası: v_q = 28,3 V', 1002, 732, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'Yüksek f_n hızlı kilit, düşük gürültü bağışıklığı; ön filtre / DSOGI gerekir.', 1002, 754, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.5)' });
}

// ---------------------------------------------------------------------------
// 09-2 Aktif / reaktif güç
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Aktif ve Reaktif Güç Kontrolü', 'd ekseni gerilime hizalı: P = 1,5·v_d·i_d, Q = −1,5·v_d·i_q; akım vektörü daire içinde kalır.');
  // SOL: fazör düzlemi
  panel(ctx, 70, 196, 760, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'd−q FAZÖR DÜZLEMİ · GERİLİM VE AKIM', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const cx = 400, cy = 492, R = 186;
  // d,q eksenleri
  D.arrow(ctx, cx - R - 34, cy, cx + R + 34, cy, { color: 'rgba(226,232,240,0.5)', lw: 2, head: 10 });
  D.arrow(ctx, cx, cy + R + 34, cx, cy - R - 34, { color: 'rgba(226,232,240,0.5)', lw: 2, head: 10 });
  text(ctx, 'd (gerilim yönü)', cx + R + 30, cy + 40, { size: 10.4, family: 'mono', weight: 700, color: 'rgba(226,232,240,0.75)', align: 'right' });
  text(ctx, 'q', cx + 12, cy - R - 26, { size: 11, family: 'mono', weight: 700, color: 'rgba(226,232,240,0.75)' });
  // akım sınırı dairesi
  circle(ctx, cx, cy, R, { stroke: withAlpha('#4ade80', 0.6), lw: 2.2, dash: [8, 6] });
  text(ctx, 'akım sınırı |i| ≤ I_max', 102, 300, { size: 10, family: 'mono', weight: 600, color: '#86efac' });
  // gerilim vektörü d ekseninde
  D.arrow(ctx, cx, cy, cx + R, cy, { color: '#fde68a', lw: 3.4, head: 12 });
  text(ctx, 'v (325 V tepe)', cx + R * 0.46, cy - 13, { size: 10.6, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  // çalışma noktası: P, Q komutları zamanla değişsin
  const Ph = 8 + 4.5 * Math.sin(t * 0.5), Qh = 3.5 * Math.sin(t * 0.37 + 1.2);
  const Vm = 325.27, id = (2 * Ph * 1000) / (3 * Vm), iq = (-2 * Qh * 1000) / (3 * Vm);
  const Imax = 35;
  const ix = cx + (id / Imax) * R, iy = cy - (iq / Imax) * R; // iq negatif → yukarı
  // izdüşümler
  D.line(ctx, ix, iy, ix, cy, { color: withAlpha(accent2, 0.5), lw: 1.6, dash: [4, 4] });
  D.line(ctx, ix, iy, cx, iy, { color: withAlpha('#fde68a', 0.5), lw: 1.6, dash: [4, 4] });
  D.arrow(ctx, cx, cy, ix, iy, { color: accent2, lw: 3.4, head: 11 });
  glowDot(ctx, ix, iy, 5.6, '#fff', 14, 1);
  text(ctx, 'i', ix + 10, iy + 20, { size: 12, family: 'mono', weight: 700, color: accent2 });
  // formüller
  text(ctx, 'P = 1,5·(v_d·i_d + v_q·i_q)', 92, 686, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Q = 1,5·(v_q·i_d − v_d·i_q)', 92, 712, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'v_q = 0 iken: P = 1,5·v_d·i_d · Q = −1,5·v_d·i_q', 92, 740, { size: 11.4, family: 'mono', weight: 600, color: '#fde68a' });
  // sağ üst okuma kutuları (panel içi)
  const ro = [['P', `${Ph.toFixed(1)} kW`, accent2], ['Q', `${Qh.toFixed(1)} kvar`, '#f472b6'], ['|i|', `${Math.hypot(id, iq).toFixed(1)} A`, '#86efac'], ['i_d', `${id.toFixed(1)} A`, accent2], ['i_q', `${iq.toFixed(1)} A`, '#fde68a']];
  ro.forEach(([l, v, c], i) => {
    const x = 620, y = 250 + i * 54;
    text(ctx, l, x, y, { size: 10, family: 'mono', weight: 700, color: c, ls: 1 });
    text(ctx, v, x, y + 22, { size: 18, family: 'display', weight: 600, color: '#f7fafd' });
  });

  // SAĞ ÜST: gerilim & akım dalgaları
  const sc = scope(ctx, { x: 850, y: 196, w: 680, h: 286, cols: 10, rows: 6, t, reduced, title: 'ŞEBEKE GERİLİMİ v_a VE AKIM i_a', sub: 'PF ≈ 0,95 endüktif', accent, accent2, chans: [{ label: 'v_a', color: '#e2e8f0' }, { label: 'i_a', color: accent2 }] });
  const ph = (t * 0.1) % 1, phi = Math.atan2(-iq, id);
  trace(sc, (uu) => Math.sin(TAU * (uu * 1.5 - ph)), { color: 'rgba(226,232,240,0.7)', lw: 2.4, glow: 8 });
  trace(sc, (uu) => 0.84 * Math.sin(TAU * (uu * 1.5 - ph) - phi) * (Math.hypot(id, iq) / Imax * 0.95 + 0.05), { color: accent2, lw: 2.8, glow: 12 });
  refLine(sc, 0, '', 'rgba(255,255,255,0.25)');
  text(ctx, 'i_a, v_a ile aynı fazda (P) ya da ±90° kaymış (Q) → akım vektörü d−q’da iki bileşene ayrılır', 872, 462, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ ORTA: P/Q basamak yanıtı
  panel(ctx, 850, 502, 680, 260, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'P VE Q KOMUT TAKİBİ · AKIM HALKASI', 872, 532, { size: 10.6, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const gx = 890, gy = 552, gw = 600, gh = 168;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  D.line(ctx, gx, gy + gh * 0.55, gx + gw, gy + gh * 0.55, { color: 'rgba(255,255,255,0.16)', lw: 1.1, dash: [4, 4] });
  const t1 = 0.28;
  // P: 8 → 11 kW; Q: 0 → 2 kvar
  const Pnow = (uu) => 0.35 + (uu > t1 ? 0.34 * (1 - Math.exp(-(uu - t1) * 40)) : 0);
  const Qnow = (uu) => (uu > 0.62 ? 0.2 + 0.14 * (1 - Math.exp(-(uu - 0.62) * 40)) : 0.2);
  ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let i = 0; i <= 240; i++) { const uu = i / 240; const X = gx + uu * gw, Y = gy + gh - Pnow(uu) * gh; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.6; ctx.beginPath(); for (let i = 0; i <= 240; i++) { const uu = i / 240; const X = gx + uu * gw, Y = gy + gh - Qnow(uu) * gh; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke();
  D.line(ctx, gx + t1 * gw, gy, gx + t1 * gw, gy + gh, { color: 'rgba(253,230,138,0.45)', lw: 1.4, dash: [4, 4] });
  D.line(ctx, gx + 0.62 * gw, gy, gx + 0.62 * gw, gy + gh, { color: 'rgba(253,230,138,0.45)', lw: 1.4, dash: [4, 4] });
  text(ctx, 'P* basamağı', gx + t1 * gw + 8, gy + 18, { size: 9.2, family: 'mono', weight: 600, color: '#fde68a' });
  text(ctx, 'Q* basamağı', gx + 0.62 * gw + 8, gy + 34, { size: 9.2, family: 'mono', weight: 600, color: '#fde68a' });
  ctx.restore();
  text(ctx, 'P (mavi) ve Q (pembe) komutları 1–2 ms içinde izlenir; P/Q halkası, iç akım halkasının (1–2 kHz) üzerine kurulur.', 872, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });
}

// ---------------------------------------------------------------------------
// 09-3 LCL filtre
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('LCL Filtre, THD ve Şebeke Kodları', 'L1–C_f–L2 üçüncü derece alçak geçiren: 10 kHz PWM’i süzer, 1,59 kHz rezonansı sönümlenmeli.');
  // SOL ÜST: LCL şeması
  panel(ctx, 70, 196, 900, 226, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'LCL FİLTRESİ · İNVERTER → PCC → ŞEBEKE', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const y = 318;
  // inverter bloğu
  roundRect(ctx, 92, y - 34, 108, 68, 12); ctx.fillStyle = withAlpha(accent, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'INVERTER', 146, y - 4, { size: 10.6, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, 'PWM 10 kHz', 146, y + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  line(ctx, 200, y, 250, y, { color: 'rgba(204,222,244,0.5)', lw: 2.4 });
  // L1
  coil(ctx, 292, y, 84, { color: '#ffd166', t, amp: 11, turns: 3, lw: 2.6, label: 'L1 = 2 mH' });
  line(ctx, 334, y, 430, y, { color: 'rgba(204,222,244,0.5)', lw: 2.4 });
  // C_f kolu + sönümleme R_d
  const cfx = 470;
  line(ctx, cfx, y, cfx, y + 30, { color: withAlpha(accent2, 0.55), lw: 2.2 });
  ctx.save(); ctx.translate(cfx, y + 62); cap(ctx, 0, 0, 46, { color: accent2, charge: 0.5 + 0.2 * Math.sin(t * 2), label: 'C_f = 10 µF' }); ctx.restore();
  line(ctx, cfx, y + 84, cfx, y + 112, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  // R_d (damping) seri direnç
  roundRect(ctx, cfx - 24, y + 30, 48, 16, 5); ctx.fillStyle = withAlpha('#f472b6', 0.18); ctx.fill(); ctx.strokeStyle = withAlpha('#f472b6', 0.6); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'R_d', cfx + 30, y + 43, { size: 9.2, family: 'mono', weight: 700, color: '#f472b6' });
  // toprak hattı
  line(ctx, 110, y + 112, 820, y + 112, { color: 'rgba(160,180,210,0.25)', lw: 2 });
  line(ctx, cfx, y + 112, cfx, y + 112, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  // L2
  line(ctx, 510, y, 560, y, { color: 'rgba(204,222,244,0.5)', lw: 2.4 });
  coil(ctx, 602, y, 84, { color: '#ffd166', t: t + 0.4, amp: 11, turns: 3, lw: 2.6, label: 'L2 = 2 mH' });
  line(ctx, 644, y, 720, y, { color: 'rgba(204,222,244,0.5)', lw: 2.4 });
  // PCC noktası + şebeke
  circle(ctx, 720, y, 5, { fill: '#fff', stroke: accent2, lw: 2 });
  text(ctx, 'PCC', 720, y - 16, { size: 10, family: 'mono', weight: 700, color: accent2, align: 'center' });
  circle(ctx, 780, y, 24, { stroke: withAlpha('#86efac', 0.7), lw: 2 });
  for (let k = 0; k <= 24; k++) { const a = (k / 24) * TAU; glowDot(ctx, 780 + Math.cos(a) * 12, y + Math.sin(a) * 8, 1.4, '#86efac', 5, 0.65); }
  text(ctx, 'ŞEBEKE', 780, y + 44, { size: 9.4, family: 'mono', weight: 700, color: '#86efac', align: 'center' });
  text(ctx, '230 V · 50 Hz', 840, y + 30, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  // akım parçacıkları
  flow(ctx, 206, y, 330, y, { color: accent, t, count: 5, speed: 1.0, size: 3.4 });
  flow(ctx, 512, y, 644, y, { color: accent2, t, count: 4, speed: 0.8, size: 3.2 });
  flow(ctx, 648, y, 754, y, { color: '#86efac', t, count: 3, speed: 0.7, size: 3 });
  text(ctx, 'f_res = 1,59 kHz · 10·f_şebeke < f_res < f_sw/2', 92, 458, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // SOL ALT: akım dalgaları
  const sc = scope(ctx, { x: 70, y: 444, w: 900, h: 346, cols: 12, rows: 8, t, reduced, title: 'İNVERTER TARAFI ↔ ŞEBEKE TARAFI AKIM', sub: 'LCL öncesi/sonrası', accent, accent2, chans: [{ label: 'i_L1', color: accent }, { label: 'i_grid', color: accent2 }] });
  const ph = (t * 0.07) % 1;
  // inverter tarafı: sinüs + testere ripple
  trace(sc, (uu) => 0.55 * Math.sin(TAU * (uu * 1.5 - ph)) + 0.14 * (mod(uu * 30 + t * 0.6, 1) - 0.5), { color: accent, lw: 2.2, glow: 8, yOffset: 0.46 });
  // şebeke tarafı: neredeyse temiz sinüs
  trace(sc, (uu) => 0.55 * Math.sin(TAU * (uu * 1.5 - ph)), { color: accent2, lw: 3, glow: 12, yOffset: -0.58 });
  text(ctx, 'LCL sonrası 10 kHz ripple bastırılır: genlik oranı ≈ (f_res/f_sw)² = (1591/10000)² = %2,5', 100, 748, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.62)' });

  // SAĞ ÜST: Bode genlik
  panel(ctx, 990, 196, 540, 290, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'LCL GENLİK YANITI · SÖNÜMLEMELİ', 1012, 226, { size: 10.6, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 1030, gy = 246, gw = 480, gh = 178;
  const mapX = (f) => gx + (Math.log10(f / 10) / Math.log10(1e5 / 10)) * gw;
  const mapY = (db) => gy + gh - ((clamp(db, -80, 60) + 80) / 140) * gh;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  const resMag = (f, Q = 8, fres = 1591.5) => {
    // normalize: 1/[j w (L1+L2)(1 - f²/fres²) esnek sönüm: 1/sqrt((1-(f/fres)²)² + (f/(Q fres))²)
    const r = f / fres;
    return 1 / Math.sqrt((1 - r * r) ** 2 + (r / Q) ** 2) * (fres / f);
  };
  const g0 = resMag(50, 8);
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) { const f = 10 ** (1 + (4 * i) / 240); const db = 20 * Math.log10(resMag(f, 8) / g0); const X = mapX(f), Y = mapY(db); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.shadowBlur = 0;
  // sönümlü (Q=1.5)
  ctx.strokeStyle = withAlpha(accent2, 0.8); ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); ctx.beginPath();
  for (let i = 0; i <= 240; i++) { const f = 10 ** (1 + (4 * i) / 240); const db = 20 * Math.log10(resMag(f, 1.5) / g0); const X = mapX(f), Y = mapY(db); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  D.line(ctx, mapX(1591.5), gy, mapX(1591.5), gy + gh, { color: 'rgba(253,230,138,0.55)', lw: 1.5, dash: [4, 4] });
  D.line(ctx, mapX(10000), gy, mapX(10000), gy + gh, { color: 'rgba(251,113,133,0.5)', lw: 1.5, dash: [4, 4] });
  [50, 1e3, 1591.5, 1e4, 1e5].forEach((f) => text(ctx, f === 1591.5 ? '1,59k' : f >= 1e3 ? `${f / 1e3}k` : `${f}`, mapX(f), gy + gh + 16, { size: 8.8, family: 'mono', color: f === 1591.5 ? '#fde68a' : 'rgba(204,222,244,0.5)', align: 'center' }));
  text(ctx, 'sönümlü (Q ≈ 8)', gx + 150, gy + 20, { size: 9.4, family: 'mono', weight: 600, color: accent });
  text(ctx, 'pasif/aktif sönümleme', gx + 150, gy + 38, { size: 9.4, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'f_res: rezonans tepe noktası şebeke harmonikleri veya kontrol gecikmesiyle tetiklenmemeli', 1012, 470, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // SAĞ ALT: standartlar + THD
  panel(ctx, 990, 504, 540, 286, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ŞEBEKE KODLARI VE HARMONİK BÜTÇESİ', 1012, 534, { size: 10.6, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  meter(ctx, 1012, 574, 494, { frac: 0.25, label: 'AKIM THD · hedef < %5 · kestirim %0,25', value: '%0,25', color: '#86efac', h: 11 });
  meter(ctx, 1032, 624, 470, { frac: 0.2, label: '5. harmonik', value: '%1,2', color: '#86efac', h: 7 });
  meter(ctx, 1032, 660, 470, { frac: 0.14, label: '7. harmonik', value: '%0,8', color: '#86efac', h: 7 });
  const stds = [
    ['IEEE 519', 'Harmonik akım sınırları (kısa devre oranına göre)'],
    ['IEC 61727', '10 kVA altı PV şebeke arayüzü: PF, THD, gerilim/frekans arıza sınırları'],
    ['IEEE 1547', 'Dağıtık kaynak bağlantısı: gerilim/frekans dayanımı, anti-adalama'],
  ];
  stds.forEach(([n, d], i) => {
    const y = 694 + i * 30;
    text(ctx, n, 1012, y, { size: 11, family: 'mono', weight: 700, color: accent2 });
    text(ctx, d, 1104, y, { size: 9.8, family: 'body', weight: 500, color: 'rgba(204,222,244,0.6)' });
  });
}

// ---------------------------------------------------------------------------
// 09-4 Ada modu, destek, depolama
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Ada Modu, Şebeke Desteği ve Depolama', 'Şebeke koptuğunda enerjili bölge = ada: anti-adalama şart. Batarya inverteri grid-forming ile şebekeyi destekler.');
  // SOL ÜST: ada modu şeması
  panel(ctx, 70, 196, 760, 300, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ADA MODU (ISLANDING) VE KORUMA', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const y = 330;
  // PV + inverter + yük bölgesi
  roundRect(ctx, 92, y - 40, 140, 80, 12); ctx.fillStyle = withAlpha('#86efac', 0.1); ctx.fill(); ctx.strokeStyle = withAlpha('#86efac', 0.45); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'PV + BATARYA', 162, y - 10, { size: 10.6, family: 'mono', weight: 700, color: '#86efac', align: 'center' });
  text(ctx, 'inverter', 162, y + 12, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'center' });
  line(ctx, 232, y, 330, y, { color: 'rgba(204,222,244,0.45)', lw: 2.4 });
  // yerel yük dalı
  line(ctx, 282, y, 282, y + 46, { color: 'rgba(204,222,244,0.4)', lw: 2 });
  roundRect(ctx, 246, y + 46, 72, 40, 8); ctx.strokeStyle = withAlpha('#ffd166', 0.7); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'YÜK', 282, y + 72, { size: 9.6, family: 'mono', weight: 700, color: '#ffd166', align: 'center' });
  // şalter
  const open = mod(t * 0.35, 1) > 0.35;
  const swX = 372;
  line(ctx, 330, y, swX, y, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  circle(ctx, swX, y, 4, { fill: '#fff' });
  ctx.save(); ctx.translate(swX, y); ctx.rotate(open ? -0.55 : 0);
  line(ctx, 0, 0, 52, 0, { color: open ? '#fb7185' : '#86efac', lw: 3.2 });
  circle(ctx, 52, 0, 4, { fill: open ? '#fb7185' : '#86efac' });
  ctx.restore();
  text(ctx, open ? 'ŞALTER AÇIK: ada!' : 'ŞALTER KAPALI: bağlı', swX + 20, y - 46, { size: 10, family: 'mono', weight: 700, color: open ? '#fca5a5' : '#86efac', align: 'center' });
  line(ctx, swX + 56, y, 540, y, { color: open ? 'rgba(251,113,133,0.35)' : withAlpha('#86efac', 0.6), lw: 2.4, dash: open ? [6, 6] : null });
  // şebeke
  roundRect(ctx, 540, y - 34, 120, 68, 12); ctx.fillStyle = withAlpha(accent2, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.45); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'ŞEBEKE', 600, y - 2, { size: 10.6, family: 'mono', weight: 700, color: accent2, align: 'center' });
  text(ctx, open ? 'gerilim yok' : '50 Hz', 600, y + 18, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.58)', align: 'center' });
  // ada bölgesi vurgusu
  if (open) { ctx.save(); ctx.strokeStyle = withAlpha('#fb7185', 0.5); ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.strokeRect(82, 278, 420, 134); ctx.restore(); }
  flow(ctx, 236, y, 328, y, { color: '#86efac', t, count: 4, speed: 0.8, size: 3.2 });
  text(ctx, open ? '⚠ Ada: inverter şebekeden ayrıldı ama yükü beslemeye devam ediyor → hat bakım ekibi için tehlike' : 'Şebeke bağlı: inverter PLL ile açıyı izler', 92, 434, { size: 10.2, family: 'mono', weight: 600, color: open ? '#fca5a5' : 'rgba(204,222,244,0.58)' });
  // anti-islanding yöntemleri
  text(ctx, 'Anti-adalama: pasif (aşırı/düşük U, f, faz sıçraması) + aktif (frekans kaydırma, empedans ölçümü)', 92, 458, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Algılama süresi: tipik 20–200 ms içinde inverter durdurulmalı', 92, 478, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.48)' });

  // SOL ALT: LVRT zarfı
  panel(ctx, 70, 512, 760, 250, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'LVRT · DÜŞÜK GERİLİMDE DEVREDE KALMA ZARFI', 92, 542, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 126, gy = 562, gw = 670, gh = 138;
  const mapX = (ms) => gx + (clamp(ms, 0, 1000) / 1000) * gw;
  const mapY = (u) => gy + gh - (clamp(u, 0, 1.2) / 1.2) * gh;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  [0, 0.2, 0.5, 0.9, 1.0].forEach((v) => { D.line(ctx, gx, mapY(v), gx + gw, mapY(v), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${(v * 100).toFixed(0)}%`, gx - 8, mapY(v) + 3, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); });
  [150, 300, 500, 1000].forEach((ms) => text(ctx, `${ms} ms`, mapX(ms), gy + gh + 16, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }));
  // zarf: 150 ms'de 0.2 pu, 500 ms'de 0.9 pu, 1000 ms'de 0.9 pu; altı trip (kırmızı tarama), üstü devrede kal
  const env = (ms) => ms <= 150 ? 0.2 : ms <= 500 ? lerp(0.2, 0.9, (ms - 150) / 350) : 0.9;
  ctx.save(); ctx.beginPath(); ctx.moveTo(gx, gy + gh);
  for (let ms = 0; ms <= 1000; ms += 10) ctx.lineTo(mapX(ms), mapY(env(ms)));
  ctx.lineTo(gx + gw, gy + gh); ctx.closePath();
  ctx.fillStyle = withAlpha('#fb7185', 0.14); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#86efac'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = '#86efac'; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let ms = 0; ms <= 1000; ms += 10) { const X = mapX(ms), Y = mapY(env(ms)); if (!ms) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke(); ctx.restore();
  D.tag(ctx, mapX(520), mapY(0.9) - 22, 'devrede kal (ride-through)', { color: '#052e1a', bg: '#86efac', size: 9.6, family: 'mono', weight: 700 });
  D.tag(ctx, mapX(760), mapY(0.42), 'trip bölgesi', { color: '#fee2e2', bg: 'rgba(239,68,68,0.4)', border: 'rgba(248,113,113,0.6)', size: 9.6, family: 'mono', weight: 700 });
  text(ctx, 'Gerilim düştüğünde inverter hemen ayrılmaz; şebekeye reaktif akım enjekte ederek gerilimi destekler.', 92, 742, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ ÜST: foto tristör vanası
  photo(ctx, 'img/history/thyr-valve.webp', 850, 196, 680, 226, { badge: 'HVDC · ARŞİV', caption: 'ABB HVDC tristör vanası · Wikimedia Commons', accent, t, alignY: 0.42 });
  // SAĞ ORTA: frekans-watt & grid-forming
  panel(ctx, 850, 436, 680, 160, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'FREKANS–WATT DESTEĞİ · GRID-FORMING', 872, 466, { size: 10.6, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const g2x = 890, g2y = 482, g2w = 600, g2h = 76;
  roundRect(ctx, g2x, g2y, g2w, g2h, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  const midX = g2x + g2w / 2, midY = g2y + g2h / 2;
  D.line(ctx, g2x, midY, g2x + g2w, midY, { color: 'rgba(255,255,255,0.16)', lw: 1.1 });
  D.line(ctx, midX, g2y, midX, g2y + g2h, { color: 'rgba(255,255,255,0.16)', lw: 1.1 });
  // droop eğrisi: f↓ → P↑
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 3; ctx.shadowColor = accent2; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(g2x + 40, g2y + 16); ctx.lineTo(g2x + g2w - 40, g2y + g2h - 16); ctx.stroke(); ctx.restore();
  const dropPh = 0.5 + 0.35 * Math.sin(t * 1.2);
  glowDot(ctx, g2x + 40 + dropPh * (g2w - 80), g2y + 16 + dropPh * (g2h - 32), 5, '#fff', 12, 1);
  text(ctx, 'f düşerse → P artar', g2x + 44, g2y + 20, { size: 8.8, family: 'mono', color: '#93e4f0' });
  text(ctx, 'P', g2x + g2w - 6, g2y + g2h - 8, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'f', g2x + 8, g2y + 14, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, 'Bataryalı inverter gerilim kaynağı gibi davranır: atalet, volt-var, ada modu.', 872, 582, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ ALT: HVDC ve depolama kartları
  const cards = [
    ['HVDC LCC', 'Tristör vanaları · hat komütasyonlu · GW', accent],
    ['HVDC VSC', 'IGBT/SiC · gerilim kaynaklı · zayıf şebeke & deniz üstü rüzgâr', accent2],
    ['DEPOLAMA (BESS)', 'PCS · frekans-watt · tepe tıraşlama · yedek', '#86efac'],
  ];
  cards.forEach(([n, d, c], i) => {
    const y = 606 + i * 52;
    panel(ctx, 850, y, 680, 46, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c, 0.22), r: 12 });
    roundRect(ctx, 862, y + 8, 4, 30, 2); ctx.fillStyle = c; ctx.fill();
    text(ctx, n, 878, y + 20, { size: 11.2, family: 'mono', weight: 700, color: c });
    text(ctx, d, 878, y + 37, { size: 9.6, family: 'body', weight: 500, color: 'rgba(204,222,244,0.62)' });
  });
}
