// Bölüm 07 — Harmonikler ve Çok Seviyeli İnverterler (5 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';
import { synthChb } from '../labs/chb.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, motor, hBridge, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
// synthChb pahalı (FFT); kare başına tekrar hesaplamamak için önbellek
const _chbCache = new Map();
const chb = (lv, vdc = 1) => {
  const key = `${lv}:${vdc}`;
  if (!_chbCache.has(key)) _chbCache.set(key, synthChb(lv, vdc));
  return _chbCache.get(key);
};

export function renderCh07(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else if (s === 3) scene4(E);
  else scene5(E);
}

// ---------------------------------------------------------------------------
// 07-1 Tam köprü ve SPWM
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Tam Köprü ve SPWM', 'Bipolar kare dalgada THD %48,3; unipolar SPWM 3 seviye üretip harmonikleri taşıyıcıya taşır.');
  const sc = scope(ctx, { x: 70, y: 196, w: 940, h: 356, cols: 12, rows: 8, t, reduced, title: 'TEK FAZLI TAM KÖPRÜ · BIPOLAR KARE ↔ UNIPOLAR SPWM', sub: 'V_dc = 400 V', accent, accent2, chans: [{ label: 'V_AB (kare)', color: accent }, { label: 'V_AB (SPWM)', color: accent2 }] });
  const ph = (t * 0.1) % 1, mf = 6, ma = 0.85;
  // bipolar kare (üst bant yOffset 0.55)
  trace(sc, (uu) => (Math.sin(TAU * (uu * 1.5 - ph)) >= 0 ? 0.72 : -0.72), { color: accent, lw: 2.8, glow: 12, yOffset: 0.5, samples: 600 });
  // unipolar SPWM (alt bant): üç seviye
  trace(sc, (uu) => {
    const th = TAU * (uu * 1.5 - ph);
    const ref = ma * Math.sin(th);
    const tri = P.tri01(uu * 1.5, mf * 1.5) * 2 - 1;
    return ref > tri ? 0.55 : ref < -tri ? -0.55 : 0;
  }, { color: accent2, lw: 2.6, glow: 10, yOffset: -0.62, samples: 900 });
  // temel sinüs overlay (alt bant)
  trace(sc, (uu) => 0.55 * Math.sin(TAU * (uu * 1.5 - ph)), { color: 'rgba(255,255,255,0.38)', lw: 1.6, dash: [5, 5], yOffset: -0.62 });
  refLine(sc, 0.5 + 0.72 * 0.82, '+V_dc = +400 V', withAlpha(accent, 0.75));
  refLine(sc, 0.5 - 0.72 * 0.82, '−V_dc = −400 V', withAlpha(accent, 0.6));
  text(ctx, 'Bipolar: +V_dc ve −V_dc → 2 seviye, kare dalga', 100, 528, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(accent, 0.9) });
  text(ctx, 'Unipolar SPWM: +V_dc, 0, −V_dc → 3 seviye; etkin çıkış frekansı 2·f_c', 100, 546, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(accent2, 0.9) });

  // SAĞ: spektrum
  panel(ctx, 1030, 196, 500, 356, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'HARMONİK SPEKTRUMU · KARE DALGA', 1052, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const gx = 1072, gy = 250, gw = 436, gh = 170;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  const hs = [1, 3, 5, 7, 9, 11, 13, 15];
  hs.forEach((n, i) => {
    const x = gx + 22 + i * 52;
    const amp = 1 / n;
    const hgt = Math.max(4, amp * (gh - 34));
    roundRect(ctx, x, gy + gh - 18 - hgt, 26, hgt, 3); ctx.fillStyle = n === 1 ? accent : withAlpha(accent2, 0.55 + 0.25 * Math.sin(t * 2 + i)); ctx.fill();
    text(ctx, `${n}`, x + 13, gy + gh + 14, { size: 9.6, family: 'mono', color: n === 1 ? accent : 'rgba(204,222,244,0.55)', align: 'center' });
    if (n <= 7) text(ctx, `1/${n}`, x + 13, gy + gh - 24 - hgt, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'center' });
  });
  D.line(ctx, gx + 10, gy + gh - 18, gx + gw - 10, gy + gh - 18, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  text(ctx, 'THD = √(Σ 1/n²) = √(π²/8 − 1) ≈ %48,3', 1052, 462, { size: 13, family: 'mono', weight: 600, color: '#f7fafd' });
  text(ctx, 'Harmonik genliği 1/n: yalnızca tek harmonikler, yavaş sönüm', 1052, 486, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  tag(ctx, 1510, 222, 'THD %48,3', { color: '#07101a', bg: accent, size: 10.5, align: 'right', family: 'mono', weight: 700 });
  text(ctx, 'SPWM’de düşük mertebeli harmonikler yok; en büyük küme f_c ± 2f₁ çevresinde', 1052, 522, { size: 10.4, family: 'mono', color: withAlpha(accent2, 0.8) });

  // ALT: formül ve kartlar
  panel(ctx, 70, 574, 610, 188, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KARE DALGANIN FOURIER SERİSİ', 92, 604, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  text(ctx, 'v(t) = (4V_dc/π)·[sin ωt + 1/3 sin3ωt + 1/5 sin5ωt + …]', 92, 646, { size: 16, family: 'mono', weight: 600, color: '#f7fafd' });
  text(ctx, 'Temel bileşen tepe değeri 4V_dc/π = 0,9 V_dc → DC baranın %90’ı', 92, 682, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Yüke giden güç: 3. harmonik sıfır tork üretir, ısı ve gürültü üretir.', 92, 706, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Modülasyon indeksi m_a > 1 → aşırı modülasyon: temel doygunlaşır, düşük harmonikler fırlar.', 92, 736, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  const cards = [
    ['BIPOLAR PWM', '2 seviye · ±V_dc', 'Gerilim sıçraması 2V_dc; düşük mertebeli harmonikler büyük, filtre zor.'],
    ['UNIPOLAR SPWM', '3 seviye · ±V_dc, 0', 'Kollar zıt fazda; çıkışta 2 kez darbe. Harmonikler 2f_c’ye taşınır.'],
    ['FİLTRE ETKİSİ', 'f_c ↑ → L,C ↓', 'Taşıyıcı 10 kHz’den 20 kHz’e çıkınca filtre endüktansı yaklaşık yarıya iner.'],
  ];
  cards.forEach(([ttl, f, d], i) => {
    const x = 700 + i * 274, y = 574, w = 262, h = 188;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha([accent, accent2, '#f472b6'][i], 0.22), r: 16 });
    text(ctx, ttl, x + 16, y + 28, { size: 10.4, family: 'mono', weight: 700, color: [accent, accent2, '#f472b6'][i], ls: 0.9 });
    text(ctx, f, x + 16, y + 58, { size: 16, family: 'display', weight: 600, color: '#f7fafd' });
    D.paragraph(ctx, d, x + 16, y + 84, w - 32, { size: 11, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5, maxLines: 4 });
  });
}

// ---------------------------------------------------------------------------
// 07-2 Üç fazlı inverter
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Üç Fazlı İnverter ve Harmonikler', 'Altı anahtar, üç kol: üçün katı harmonikler üç telli yükte kendiliğinden sıfırlanır.');
  const sc = scope(ctx, { x: 70, y: 196, w: 940, h: 356, cols: 12, rows: 8, t, reduced, title: 'ÜÇ FAZLI KÖPRÜ · 180° İLETİM (SIX-STEP)', sub: 'f = 50 Hz · V_dc = 600 V', accent, accent2, chans: [{ label: 'v_aN', color: accent }, { label: 'v_ab', color: accent2 }, { label: 'v_a1', color: '#e2e8f0' }] });
  const ph = (t * 0.08) % 1;
  // six-step faz gerilimi: 6 adımlı dalga (±Vdc/3, ±2Vdc/3) — normalize
  const phaseStep = (uu, shift) => {
    const ang = mod(uu * 2 + ph + shift, 1) * 6; // 6 sektör
    const seg = Math.floor(ang) % 6;
    const vals = [1 / 3, 2 / 3, 2 / 3, 1 / 3, -1 / 3, -2 / 3, -2 / 3, -1 / 3];
    // daha doğru: 60° aralıklı basamaklar
    return [0.333, 0.667, 0.667, 0.333, -0.333, -0.667, -0.667, -0.333][Math.floor(mod(ang, 6)) % 6] * 0 + [0.333, 0.667, 0.667, 0.333, -0.333, -0.667, -0.667, -0.333][seg];
  };
  trace(sc, (uu) => phaseStep(uu, 0) * 1.1, { color: accent, lw: 2.6, glow: 10, yOffset: 0.46, samples: 600 });
  // hat gerilimi: ±Vdc, 0 basamakları
  trace(sc, (uu) => {
    const a = phaseStep(uu, 0), b = phaseStep(uu, -1 / 6);
    return (a - b) * 0.62;
  }, { color: accent2, lw: 2.8, glow: 12, yOffset: -0.56, samples: 600 });
  // temel sinüs
  trace(sc, (uu) => 0.62 * Math.sin(TAU * (uu * 2 - ph)), { color: 'rgba(255,255,255,0.45)', lw: 1.8, dash: [5, 5], yOffset: -0.56 });
  text(ctx, 'Faz gerilimi v_aN: ±V_dc/3, ±2V_dc/3 (basamaklı)', 100, 528, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(accent, 0.9) });
  text(ctx, 'Hat gerilimi v_ab = v_aN − v_bN: ±V_dc, 0 · THD ≈ %31', 100, 546, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(accent2, 0.9) });

  // SAĞ: harmonik sıfırlama diyagramı
  panel(ctx, 1030, 196, 500, 356, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÜÇ FAZDA HARMONİK SIFIRLAMA', 1052, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  // 3 faz Harmonik vektörleri: 3. harmonik aynı faz → yıldız noktasında toplanır ve hatta çıkmaz
  const hx = 1140, hy = 340;
  for (let k = 0; k < 3; k++) {
    const a = -Math.PI / 2 + (k * TAU) / 3 + t * 0.25;
    const ex = hx + Math.cos(a) * 90, ey = hy + Math.sin(a) * 90;
    D.arrow(ctx, hx, hy, ex, ey, { color: [accent, accent2, '#f472b6'][k], lw: 3, head: 10 });
    const ex3 = hx + Math.cos(-Math.PI / 2) * 54 + (k - 1) * 18, ey3 = hy + Math.sin(-Math.PI / 2) * 54;
    D.arrow(ctx, hx, hy, ex3, ey3, { color: 'rgba(255,255,255,0.45)', lw: 2, head: 7 });
  }
  circle(ctx, hx, hy, 5, { fill: '#fff' });
  text(ctx, 'temel (120° ayrık)', hx, hy + 116, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'center' });
  text(ctx, '3. harmonikler aynı fazda → yıldızda toplanır, hatta akmaz', 1300, 296, { size: 10.6, family: 'mono', weight: 600, color: '#86efac' });
  const seq = [['1', 'pozitif', '+, ileri', accent2], ['5', 'negatif', '−, geri (fren torku)', '#fb7185'], ['7', 'pozitif', '+, ileri', '#86efac'], ['3, 9, 15…', 'üçün katı', 'üç telli hatta yok', '#94a3b8']];
  seq.forEach(([n, ttl, v, c], i) => {
    const y = 376 + i * 36;
    text(ctx, n, 1300, y, { size: 12, family: 'mono', weight: 700, color: c });
    text(ctx, ttl, 1370, y, { size: 10.6, family: 'body', weight: 500, color: 'rgba(204,222,244,0.62)' });
    text(ctx, v, 1508, y, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)', align: 'right' });
  });
  text(ctx, 'Hat THD ≈ %31; döner alan 5. harmoniği ters yönde, 7. harmoniği ileri yönde döndürür.', 1052, 534, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  // ALT SOL: SVPWM hexagon
  panel(ctx, 70, 568, 610, 194, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'UZAY VEKTÖRÜ PWM · ALTI AKTİF VEKTÖR', 92, 598, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const cx = 180, cy = 672, R = 72;
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 - Math.PI / 2;
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const x2 = cx + Math.cos(a + Math.PI / 3) * R, y2 = cy + Math.sin(a + Math.PI / 3) * R;
    if (k === 0) D.polygon(ctx, Array.from({ length: 6 }, (_, j) => [cx + Math.cos((j * Math.PI) / 3 - Math.PI / 2) * R, cy + Math.sin((j * Math.PI) / 3 - Math.PI / 2) * R]), { fill: withAlpha(accent2, 0.05), stroke: withAlpha(accent2, 0.55), lw: 2 });
    D.arrow(ctx, cx, cy, x, y, { color: withAlpha(accent2, 0.55), lw: 2, head: 7 });
  }
  const ra = t * 1.4, rr = R * 0.52;
  const rx = cx + Math.cos(ra) * rr, ry = cy + Math.sin(ra) * rr;
  D.arrow(ctx, cx, cy, rx, ry, { color: '#fde68a', lw: 3, head: 10 });
  glowDot(ctx, rx, ry, 4.4, '#fff', 10, 1);
  text(ctx, 'V_ref', rx + 8, ry - 6, { size: 10, family: 'mono', weight: 700, color: '#fde68a' });
  text(ctx, 'V_1 (100)', cx + 30, cy - R - 6, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'V_2 (110)', cx + R + 10, cy - 30, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Altı aktif vektör altı sektör oluşturur; her sektörde iki komşu vektör + sıfır vektörlerin', 280, 644, { size: 11, family: 'body', weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5 });
  text(ctx, 'zaman ortalaması referansı verir. DC barayı SPWM’den yaklaşık %15 daha iyi kullanır.', 280, 676, { size: 11, family: 'body', weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5 });
  text(ctx, 'Sıfır vektörler: 000 ve 111 · her anahtarlama çevriminde bir kez geçiş', 280, 726, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // ALT SAĞ: ölü zaman bozulması kartı
  panel(ctx, 700, 568, 830, 194, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÖLÜ ZAMAN BOZULMASI VE DÜŞÜK HIZ', 722, 598, { size: 10.8, family: 'mono', weight: 700, color: '#fde68a', ls: 1.1 });
  const gx = 730, gy = 618, gw = 360, gh = 110;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 8); ctx.clip();
  // düşük frekansta darbe çok geniş → ölü zaman oransal olarak büyük
  ctx.strokeStyle = accent; ctx.lineWidth = 2.4; ctx.beginPath();
  for (let i = 0; i <= 200; i++) { const uu = i / 200; const th = TAU * uu; const ref = 0.8 * Math.sin(th); const tri = (mod(uu * 5, 1) < 0.5 ? mod(uu * 5, 1) * 4 - 1 : 3 - mod(uu * 5, 1) * 4); const v = ref > tri ? 0.66 : -0.66; const X = gx + uu * gw, Y = gy + gh / 2 - v * gh * 0.3; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  D.paragraph(ctx, 'Düşük çıkış frekansında (ör. 5 Hz) darbe genişliği ölü zamanla kıyaslanır → gerilim hatası ve 5./7. harmonik artışı. Çözüm: ölü zaman telafisi, düşük hızda akım kapalı çevrimi.', 1110, 634, 400, { size: 10.6, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5, maxLines: 6 });
}

// ---------------------------------------------------------------------------
// 07-3 NPC
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('NPC: Üç Seviyeli Nötr Kenetlemeli', 'Dört anahtar + iki kenetleme diyodu: anahtarlar yarım bara gerilimi görür, çıkış üç seviyelidir.');
  // SOL: NPC kol şeması
  panel(ctx, 70, 196, 710, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'NPC FAZ KOLU · P / O / N DURUMLARI', 92, 228, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // bara + nötr eksen
  const xL = 360;
  // bölücü kondansatörler
  ctx.save(); ctx.translate(150, 350); ctx.rotate(Math.PI / 2); cap(ctx, 0, 0, 72, { color: accent2, charge: 0.75, label: 'C1 = C2' }); ctx.restore();
  line(ctx, 150, 292, 150, 404, { color: withAlpha(accent2, 0.5), lw: 2 });
  line(ctx, 150, 292, 500, 292, { color: 'rgba(255,255,255,0.2)', lw: 1.6, dash: [5, 5] });
  line(ctx, 150, 404, 500, 404, { color: 'rgba(255,255,255,0.2)', lw: 1.6, dash: [5, 5] });
  line(ctx, 150, 470, 150, 690, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  line(ctx, 150, 690, 640, 690, { color: 'rgba(160,180,210,0.28)', lw: 2 });
  text(ctx, '+V_dc/2', 162, 284, { size: 10.4, family: 'mono', weight: 700, color: '#fde68a' });
  text(ctx, 'N (nötr)', 162, 398, { size: 10.6, family: 'mono', weight: 700, color: accent2 });
  text(ctx, '−V_dc/2', 162, 464, { size: 10.4, family: 'mono', weight: 700, color: '#fde68a' });
  // kol: 4 anahtar S1..S4, aradaki noktalar; O noktası çıkış
  const sx = xL;
  const ys = [316, 398, 478, 560];
  const state = mod(t * 0.16, 1);
  // P (0..0.33), O (0.33..0.66), N (0.66..1)
  const st = state < 0.33 ? 'P' : state < 0.66 ? 'O' : 'N';
  const on = st === 'P' ? [0, 1] : st === 'O' ? [1, 2] : [2, 3];
  ys.forEach((y, i) => {
    roundRect(ctx, sx - 42, y - 24, 84, 48, 10); ctx.fillStyle = on.includes(i) ? withAlpha(accent, 0.34) : 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = withAlpha(accent, on.includes(i) ? 0.95 : 0.35); ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, `S${i + 1}`, sx, y + 5, { size: 13, family: 'mono', weight: 700, color: on.includes(i) ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
    if (i < 3) line(ctx, sx, y + 24, sx, ys[i + 1] - 24, { color: withAlpha(accent, on.includes(i) && on.includes(i + 1) ? 0.8 : 0.35), lw: 2.4 });
  });
  // P üst bağlantı, N alt bağlantı
  line(ctx, sx, 292, sx, ys[0] - 24, { color: withAlpha(accent, st === 'P' ? 0.9 : 0.35), lw: 2.4 });
  line(ctx, sx, ys[3] + 24, sx, 690, { color: withAlpha(accent, st === 'N' ? 0.9 : 0.35), lw: 2.4 });
  // çıkış noktası (S2-S3 arası) → sağa
  line(ctx, sx, 438, sx + 150, 438, { color: withAlpha('#fde68a', 0.75), lw: 2.6 });
  circle(ctx, sx, 438, 5, { fill: '#fff', stroke: '#fde68a', lw: 2 });
  text(ctx, 'çıkış a', sx + 158, 442, { size: 11.5, family: 'mono', weight: 700, color: '#fde68a' });
  // kenetleme diyotları: nötr hattı ile S1/S2 arası ve S3/S4 arası
  line(ctx, sx, 404, sx + 150, 404, { color: withAlpha(accent2, 0.5), lw: 2 });
  // D1: nötr (404) → S1/S2 arası (357)
  ctx.save(); ctx.translate(470, 380); ctx.rotate(-Math.PI / 2); diode(ctx, 0, 0, 10, { on: st === 'O' ? 1 : 0.2, color: accent2 }); ctx.restore();
  line(ctx, 470, 404, 470, 392, { color: withAlpha(accent2, 0.5), lw: 2 });
  line(ctx, 470, 368, 470, 357, { color: withAlpha(accent2, 0.5), lw: 2 });
  line(ctx, 470, 357, sx, 357, { color: withAlpha(accent2, 0.5), lw: 2 });
  // D2: nötr → S3/S4 arası (519)
  ctx.save(); ctx.translate(470, 470); ctx.rotate(-Math.PI / 2); diode(ctx, 0, 0, 10, { on: st === 'O' ? 1 : 0.2, color: accent2 }); ctx.restore();
  line(ctx, 470, 404, 470, 458, { color: withAlpha(accent2, 0.5), lw: 2 });
  line(ctx, 470, 482, 470, 519, { color: withAlpha(accent2, 0.5), lw: 2 });
  line(ctx, 470, 519, sx, 519, { color: withAlpha(accent2, 0.5), lw: 2 });
  text(ctx, 'D1', 494, 378, { size: 10.4, family: 'mono', weight: 700, color: accent2 });
  text(ctx, 'D2', 494, 468, { size: 10.4, family: 'mono', weight: 700, color: accent2 });
  // gerilim stresi okları
  D.arrow(ctx, 552, 292, 552, 470, { color: 'rgba(255,255,255,0.35)', lw: 1.8, head: 8, double: true });
  text(ctx, 'V_dc / 2', 562, 350, { size: 10.6, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, 'her anahtar en fazla V_dc/2 görür', 562, 372, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  // durum kutusu
  panel(ctx, 92, 596, 666, 144, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  const states = [['P', 'S1,S2 iletim', '+V_dc/2', accent], ['O', 'S2,S3 iletim', '0 (nötr)', accent2], ['N', 'S3,S4 iletim', '−V_dc/2', '#fde68a']];
  states.forEach(([l, s, v, c], i) => {
    const x = 112 + i * 216, act = st === l;
    roundRect(ctx, x, 614, 200, 50, 10); ctx.fillStyle = act ? withAlpha(c, 0.22) : 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, act ? 0.9 : 0.25); ctx.lineWidth = act ? 1.8 : 1.2; ctx.stroke();
    text(ctx, l, x + 14, 634, { size: 14, family: 'display', weight: 600, color: act ? c : 'rgba(204,222,244,0.55)' });
    text(ctx, s, x + 36, 634, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)' });
    text(ctx, v, x + 36, 654, { size: 11.4, family: 'mono', weight: 600, color: act ? '#fff' : 'rgba(204,222,244,0.5)' });
    glowDot(ctx, x + 184, 634, 4, act ? c : 'rgba(255,255,255,0.15)', 8, 1);
  });
  text(ctx, 'O durumunda yük akımı nötr noktasına D1/D2 üzerinden döner; nötr gerilim dengesi kontrol edilmelidir.', 112, 696, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'Kenetleme diyotları anahtarları aşırı gerilimden korur; gerilim paylaşımı eşit kalır.', 112, 718, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  // SAĞ ÜST: NPC dalga formu
  panel(ctx, 800, 196, 730, 306, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'NPC ÇIKIŞ GERİLİMİ · 3 SEVİYE', 822, 226, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 838, gy = 246, gw = 670, gh = 190;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  const mid = gy + gh / 2;
  [-1, 0, 1].forEach((lv) => { const y = mid - lv * (gh * 0.3); D.line(ctx, gx, y, gx + gw, y, { color: lv === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(160,205,220,0.08)', lw: 1, dash: lv === 0 ? null : [4, 5] }); text(ctx, lv === 0 ? '0' : lv > 0 ? '+V_dc/2' : '−V_dc/2', gx + 8, y - 6, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)' }); });
  const ph = (t * 0.12) % 1, mf = 4, ma = 0.82;
  // 3 seviyeli PWM
  ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 900; i++) {
    const uu = i / 900; const ref = ma * Math.sin(TAU * (uu * 2 - ph)); const tri = P.tri01(uu * 2, mf * 2) * 2 - 1;
    const lv = ref > tri ? 1 : ref < -tri ? -1 : 0;
    const X = gx + uu * gw, Y = mid - lv * (gh * 0.3);
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  // temel
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]); ctx.beginPath();
  for (let i = 0; i <= 200; i++) { const uu = i / 200; const X = gx + uu * gw, Y = mid - ma * Math.sin(TAU * (uu * 2 - ph)) * (gh * 0.3) * 1.2; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  text(ctx, 'Üç seviye: anahtar gerilimi yarıya iner, dv/dt ve THD düşer; filtre küçülür.', 822, 470, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ ALT: karşılaştırma
  panel(ctx, 800, 520, 730, 242, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'NPC vs 2 SEVİYELİ KÖPRÜ', 822, 550, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const rows = [
    ['Anahtar gerilim stresi', 'V_dc', 'V_dc / 2', '#86efac'],
    ['Seviye sayısı', '2', '3', '#86efac'],
    ['Faz başına anahtar', '2', '4 (+2 diyot)', '#fca5a5'],
    ['Çıkış dv/dt adımı', 'V_dc', 'V_dc / 2', '#86efac'],
    ['Tipik uygulama', '400–690 V sürücü', '3,3 kV+ motor, PV, STATCOM', '#fde68a'],
  ];
  rows.forEach(([l, a, b, c], i) => {
    const y = 580 + i * 32;
    text(ctx, l, 822, y, { size: 11, family: 'body', weight: 500, color: 'rgba(204,222,244,0.62)' });
    text(ctx, a, 1220, y, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });
    text(ctx, '→', 1236, y, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.35)' });
    text(ctx, b, 1270, y, { size: 10.8, family: 'mono', weight: 600, color: c });
    if (i < 4) D.line(ctx, 822, y + 10, 1508, y + 10, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  text(ctx, 'Bedeli: iki kat anahtar, ek diyotlar ve nötr noktası gerilim dengesi kontrolü.', 822, 742, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });
}

// ---------------------------------------------------------------------------
// 07-4 CHB sentezi
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('CHB: Hücreleri Basamağa Dizmek', 'N seri H-köprü = 2N+1 seviye: 5 seviyede THD %48,3’ten ≈%17’ye, 9 seviyede ≈%9’a iner.');
  const Vdc = 400, levels = 9, s9 = chb(levels, Vdc), s5 = chb(5, Vdc), s3 = chb(3, Vdc);
  const ph = (t * 0.09) % 1;
  // SOL ÜST: 9 seviyeli merdiven + temel
  panel(ctx, 70, 196, 850, 322, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'CHB SENTEZİ · 4 HÜCRE → 9 SEVİYE', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'V_dc = 400 V / hücre · tepe ±1600 V · NLC açıları 7,2° / 22,0° / 38,7° / 61,1°', 92, 248, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  const gx = 106, gy = 266, gw = 782, gh = 190;
  const mid = gy + gh / 2;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  const yOf = (v) => mid - (v / (Vdc * 4.4)) * (gh / 2);
  for (let k = -4; k <= 4; k++) {
    const y = yOf(k * Vdc);
    D.line(ctx, gx, y, gx + gw, y, { color: k === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(160,205,220,0.075)', lw: k === 0 ? 1.3 : 1 });
    text(ctx, `${k > 0 ? '+' : ''}${k === 0 ? '0' : k}`, gx + 8, y - 5, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.45)' });
  }
  // her hücrenin katkısı (açık mavi ince basamaklar) ve toplam (kalın)
  const cellCols = ['#f472b6', '#c084fc', '#5ad7e8', '#4ade80'];
  const angles = s9.angles;
  for (let k = 0; k < 4; k++) {
    ctx.save(); ctx.strokeStyle = withAlpha(cellCols[k], 0.42); ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i <= 600; i++) {
      const uu = i / 600; const phi = mod(uu * 2 * TAU + ph * 2 * TAU, TAU); // 2 periyot
      const out = s9.cellOut(k, phi);
      const X = gx + uu * gw, Y = yOf(out * 0.72 + (k - 1.5) * 0 || out * 0.72);
      if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.stroke(); ctx.restore();
  }
  // toplam 9 seviye
  ctx.strokeStyle = accent; ctx.lineWidth = 3.4; ctx.lineJoin = 'miter'; ctx.lineCap = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= 900; i++) {
    const uu = i / 900; const phi = uu * 2 * TAU + ph * 2 * TAU;
    const X = gx + uu * gw, Y = yOf(s9.wave(phi));
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  // temel sinüs
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]); ctx.beginPath();
  for (let i = 0; i <= 200; i++) { const uu = i / 200; const X = gx + uu * gw, Y = yOf(s9.h1 * Math.sin(TAU * (uu * 2) - Math.PI / 2 + 0) * 1.0); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.setLineDash([]);
  // canlı örnek nokta
  const livePhi = ph * TAU;
  const liveU = ((livePhi / TAU) % 1 + 1) % 1 / 2;
  glowDot(ctx, gx + liveU * gw, yOf(s9.wave(livePhi)), 5.4, '#fff', 14, 1);
  ctx.restore();
  text(ctx, 'İnce renkli basamaklar: 4 hücrenin 0 / +V_dc / −V_dc çıkışları · kalın: toplam faz gerilimi', 106, 480, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });
  tag(ctx, 1510, 222, 'THD ≈ %9', { color: '#07101a', bg: accent, size: 10.5, align: 'right', family: 'mono', weight: 700 });

  // SOL ALT: hücre dizisi
  panel(ctx, 70, 532, 850, 230, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'İZOLE DC KAYNAKLI SERİ H-KÖPRÜLER', 92, 562, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  for (let k = 0; k < 4; k++) {
    const x = 108 + k * 198, y = 582;
    const out = s9.cellOut(k, livePhi);
    const col = cellCols[k];
    roundRect(ctx, x, y, 168, 108, 12); ctx.fillStyle = out !== 0 ? withAlpha(col, 0.16) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = withAlpha(col, out !== 0 ? 0.9 : 0.32); ctx.lineWidth = out !== 0 ? 2 : 1.4; ctx.stroke();
    text(ctx, `HC${k + 1}`, x + 12, y + 22, { size: 10.4, family: 'mono', weight: 700, color: col });
    // H-köprü mini
    const cx = x + 84, cy = y + 56;
    line(ctx, cx - 46, cy - 22, cx + 46, cy - 22, { color: 'rgba(204,222,244,0.25)', lw: 1.6 });
    line(ctx, cx - 46, cy + 22, cx + 46, cy + 22, { color: 'rgba(204,222,244,0.25)', lw: 1.6 });
    [[-46, -1], [46, 1]].forEach(([dx, sgn], j) => {
      [[-14, 1], [14, 1]].forEach((_, jj) => {
        const swx = cx + dx - 8, swy = cy - 16 + jj * 22;
        const onSw = out !== 0 && ((out > 0) === (sgn > 0) ? jj === 0 : jj === 1);
        roundRect(ctx, swx, swy, 16, 12, 3); ctx.fillStyle = onSw ? col : 'rgba(255,255,255,0.12)'; ctx.fill();
      });
    });
    line(ctx, cx - 46, cy - 22, cx - 38, cy - 8, { color: 'rgba(204,222,244,0.3)', lw: 1.4 });
    line(ctx, cx + 46, cy - 22, cx + 38, cy - 8, { color: 'rgba(204,222,244,0.3)', lw: 1.4 });
    line(ctx, cx, cy - 22, cx, cy + 22, { color: out !== 0 ? withAlpha(col, 0.6) : 'rgba(204,222,244,0.18)', lw: 2 });
    text(ctx, '400 V', cx - 64, cy + 4, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });
    text(ctx, out > 0 ? '+V_dc' : out < 0 ? '−V_dc' : '0', x + 132, y + 24, { size: 12.5, family: 'mono', weight: 700, color: out !== 0 ? col : 'rgba(204,222,244,0.45)', align: 'right' });
    text(ctx, `θ${k + 1}=${(angles[k] * 180 / Math.PI).toFixed(1)}°`, x + 12, y + 98, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    if (k < 3) text(ctx, '+', x + 180, y + 64, { size: 18, family: 'mono', weight: 700, color: 'rgba(255,255,255,0.55)', align: 'center' });
  }
  const liveOut = s9.wave(livePhi);
  text(ctx, `v_faz = ${liveOut >= 0 ? '+' : ''}${liveOut.toFixed(0)} V   (4 hücre × 400 V = 1600 V tepe)`, 108, 716, { size: 12.5, family: 'display', weight: 600, color: accent });
  text(ctx, 'Anahtarlama açıları NLC: θ_k = arcsin((2k−1)/(2N))', 108, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Faz başına 16 anahtar · 3 faz 48 anahtar', 760, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });

  // SAĞ: THD karşılaştırması + spektrum
  panel(ctx, 940, 196, 590, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SEVİYE SAYISI ↔ THD · 400 V HÜCRE', 962, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const refs = [2, 3, 5, 7, 9].map((lv) => ({ lv, s: chb(lv, Vdc) }));
  refs.forEach((r, i) => {
    const y = 258 + i * 40;
    const act = r.lv === 9;
    text(ctx, `${r.lv} seviye`, 968, y + 16, { size: 12, family: 'mono', weight: 600, color: act ? accent : 'rgba(214,227,245,0.72)' });
    text(ctx, `${(r.s.N * 4)} anahtar/faz`, 1052, y + 16, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)' });
    roundRect(ctx, 1150, y + 4, 280, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 1150, y + 4, Math.max(3, 280 * Math.min(1, r.s.thd / 0.5)), 12, 6); ctx.fillStyle = act ? accent : [withAlpha('#fb7185', 0.8), withAlpha('#fde68a', 0.75), withAlpha('#5ad7e8', 0.7), withAlpha('#c084fc', 0.7), accent][i]; ctx.fill();
    text(ctx, `%${(r.s.thd * 100).toFixed(1)}`, 1508, y + 16, { size: 12, family: 'mono', weight: 700, color: act ? accent : '#f4f8fd', align: 'right' });
  });
  text(ctx, '2 seviye: bipolar kare · 3,5,7,9: CHB NLC (N=1..4 hücre) · hepsi 199 tek harmonikle', 962, 472, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.48)' });
  // spektrum: 2 seviye vs 9 seviye
  const gx2 = 980, gy2 = 492, gw2 = 510, gh2 = 160;
  roundRect(ctx, gx2, gy2, gw2, gh2, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  const hs = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const sqV = 4 * Vdc / Math.PI;
  hs.forEach((n, i) => {
    const x = gx2 + 26 + i * 49;
    const bSq = Math.abs(4 * Vdc / (n * Math.PI)) / sqV;
    // CHB 9: bn from s9.harm list (n<=19)
    const hh = s9.harm.find((h) => h.n === n);
    const bChb = Math.abs(hh ? hh.b : 0) / Math.abs(s9.h1);
    const h1 = 4 + 2;
    const X = x;
    const hSq = Math.max(1.5, bSq * (gh2 - 36) * 0.95);
    const hChb = Math.max(1.5, bChb * (gh2 - 36) * 0.95);
    roundRect(ctx, X - 15, gy2 + gh2 - 22 - hSq, 12, hSq, 2); ctx.fillStyle = withAlpha('#fb7185', 0.55); ctx.fill();
    roundRect(ctx, X + 1, gy2 + gh2 - 22 - hChb, 12, hChb, 2); ctx.fillStyle = accent; ctx.fill();
    text(ctx, `${n}`, X, gy2 + gh2 - 6, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  });
  D.circle(ctx, gx2 + 14, gy2 + 16, 4, { fill: withAlpha('#fb7185', 0.8) }); text(ctx, '2 seviye kare (1/n)', gx2 + 24, gy2 + 20, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.65)' });
  D.circle(ctx, gx2 + 172, gy2 + 16, 4, { fill: accent }); text(ctx, 'CHB 9 seviye', gx2 + 182, gy2 + 20, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.65)' });
  text(ctx, 'normalize harmonik genliği (temel = 1)', gx2 + gw2 - 10, gy2 + 20, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
  text(ctx, 'Hücre sayısı arttıkça basamaklar sinüsoidi daha iyi izler; temel bileşen büyür, harmonikler söner.', 962, 684, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  const info = [
    ['Temel tepe (9 sv)', `${s9.h1.toFixed(0)} V`],
    ['Tepe çıkış', `${(4 * Vdc).toFixed(0)} V`],
    ['V1,rms (faz)', `${(s9.h1 / Math.SQRT2).toFixed(0)} V`],
    ['Hat gerilimi (temel RMS)', `${(Math.sqrt(3) * s9.h1 / Math.SQRT2).toFixed(0)} V`],
  ];
  info.forEach(([l, v], i) => {
    const y = 706 + i * 15;
    if (i > 1) return;
    text(ctx, l, 962, 708 + i * 22, { size: 10.4, family: 'body', weight: 500, color: 'rgba(204,222,244,0.58)' });
    text(ctx, v, 1508, 708 + i * 22, { size: 10.8, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  });
}

// ---------------------------------------------------------------------------
// 07-5 MMC ve çok seviyeli aile
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('MMC ve Çok Seviyeli Aile', 'Modüler çok seviyeli dönüştürücü: yüzlerce alt modül, N+1 seviye, gigawatt ölçeği.');
  // SOL: MMC kol şeması
  panel(ctx, 70, 196, 740, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'MMC FAZ KOLU · ÜST VE ALT KOLLAR', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const cx = 360, nSub = 4, subH = 32, gap = 5;
  // DC baralar
  line(ctx, 120, 250, 620, 250, { color: withAlpha(accent, 0.55), lw: 2.6 });
  line(ctx, 120, 700, 620, 700, { color: 'rgba(160,180,210,0.35)', lw: 2.4 });
  text(ctx, '+V_dc/2', 122, 242, { size: 10.6, family: 'mono', weight: 700, color: '#fde68a' });
  text(ctx, '−V_dc/2', 122, 716, { size: 10.6, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.65)' });
  const insertU = 0.5 + 0.5 * Math.sin(t * 1.8);
  const insertL = 0.5 + 0.5 * Math.sin(t * 1.8 + Math.PI);
  function drawVCoil(y0, col, tOff) {
    ctx.save();
    ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 6;
    for (let k = 0; k < 4; k++) {
      const cy = y0 + 5 + k * 9;
      ctx.beginPath(); ctx.arc(cx, cy, 7, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    }
    ctx.restore();
    for (let k = 0; k < 2; k++) {
      const s = D.mod(t * 0.8 + k * 0.5 + tOff, 1);
      glowDot(ctx, cx + 7, y0 + 2 + s * 32, 2.6, '#fff', 8, 0.7 * Math.sin(Math.PI * s));
    }
  }
  function drawArm(y0, frac) {
    for (let k = 0; k < nSub; k++) {
      const y = y0 + k * (subH + gap);
      const ins = D.mod(k / nSub + t * 0.22, 1) < frac;
      roundRect(ctx, cx - 78, y, 156, subH, 8); ctx.fillStyle = ins ? withAlpha(accent2, 0.24) : 'rgba(255,255,255,0.035)'; ctx.fill();
      ctx.strokeStyle = withAlpha(accent2, ins ? 0.9 : 0.3); ctx.lineWidth = ins ? 1.8 : 1.2; ctx.stroke();
      text(ctx, `SM${k + 1}`, cx - 68, y + subH / 2 + 4, { size: 9.6, family: 'mono', weight: 700, color: ins ? '#fff' : 'rgba(204,222,244,0.55)' });
      // yarım köprü + uçuşan C sembolü
      line(ctx, cx - 30, y + subH / 2, cx - 6, y + subH / 2, { color: ins ? accent2 : 'rgba(204,222,244,0.35)', lw: 1.8 });
      roundRect(ctx, cx - 10, y + 7, 12, 8, 2); ctx.fillStyle = ins ? accent2 : 'rgba(255,255,255,0.16)'; ctx.fill();
      roundRect(ctx, cx + 4, y + 17, 12, 8, 2); ctx.fillStyle = ins ? withAlpha('#fde68a', 0.9) : 'rgba(255,255,255,0.16)'; ctx.fill();
      line(ctx, cx + 18, y + subH / 2 - 7, cx + 18, y + subH / 2 + 7, { color: '#f472b6', lw: 2 });
      line(ctx, cx + 24, y + subH / 2 - 7, cx + 24, y + subH / 2 + 7, { color: '#f472b6', lw: 2 });
      text(ctx, ins ? 'devrede' : 'baypas', cx + 68, y + subH / 2 + 4, { size: 8.2, family: 'mono', weight: 600, color: ins ? withAlpha(accent2, 0.95) : 'rgba(204,222,244,0.4)', align: 'right' });
      if (k < nSub - 1) line(ctx, cx, y + subH, cx, y + subH + gap, { color: 'rgba(204,222,244,0.35)', lw: 2.2 });
    }
  }
  const armTop = 270, armBottom = 534;
  const armLen = nSub * (subH + gap) - gap;
  line(ctx, cx, 250, cx, armTop, { color: 'rgba(204,222,244,0.4)', lw: 2.4 });
  drawArm(armTop, insertU);
  line(ctx, cx, armTop + armLen, cx, armTop + armLen + 10, { color: 'rgba(204,204,244,0.4)', lw: 2.4 });
  drawVCoil(armTop + armLen + 8, '#fde68a', 0);
  const midY = 480;
  line(ctx, cx, armTop + armLen + 44, cx, midY, { color: 'rgba(204,222,244,0.4)', lw: 2.4 });
  circle(ctx, cx, midY, 5, { fill: '#fff', stroke: '#fde68a', lw: 2 });
  line(ctx, cx, midY, cx + 140, midY, { color: withAlpha('#fde68a', 0.75), lw: 2.6 });
  text(ctx, 'AC çıkış', cx + 150, midY + 5, { size: 11, family: 'mono', weight: 700, color: '#fde68a' });
  text(ctx, 'L_arm', cx + 48, armTop + armLen + 30, { size: 9.2, family: 'mono', color: '#fde68a' });
  line(ctx, cx, midY, cx, armBottom - 8, { color: 'rgba(204,222,244,0.4)', lw: 2.4 });
  drawVCoil(midY + 4, '#fde68a', 0.5);
  line(ctx, cx, midY + 44, cx, armBottom, { color: 'rgba(204,222,244,0.4)', lw: 2.4 });
  drawArm(armBottom, insertL);
  line(ctx, cx, armBottom + armLen, cx, 700, { color: 'rgba(204,222,244,0.4)', lw: 2.4 });
  // kol etiketleri
  text(ctx, 'ÜST KOL', 236, armTop + 22, { size: 10, family: 'mono', weight: 700, color: accent2, align: 'right' });
  text(ctx, `devrede %${Math.round(insertU * 100)}`, 236, armTop + 40, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'ALT KOL', 236, armBottom + 22, { size: 10, family: 'mono', weight: 700, color: '#f472b6', align: 'right' });
  text(ctx, `devrede %${Math.round(insertL * 100)}`, 236, armBottom + 40, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'Her alt modül: yarım köprü + uçuşan C · kol endüktörü dolaşan akımı sınırlar', 92, 734, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.56)' });
  text(ctx, '2N alt modül (2 kol) → 2N+1 seviye (faz-toprak) · C gerilimleri dengelenir', 92, 750, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.46)' });

  // SAĞ ÜST: topoloji karşılaştırma grafiği
  panel(ctx, 840, 196, 690, 310, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SEVİYE SAYISI ↔ GERİLİM / ELEMAN', 862, 226, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 890, gy = 250, gw = 610, gh = 186;
  const mapX = (lv) => gx + ((lv - 2) / 62) * gw;
  const mapY = (thd) => gy + gh - (thd / 55) * gh;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  [10, 20, 30, 40, 50].forEach((t) => { D.line(ctx, gx, mapY(t), gx + gw, mapY(t), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `%${t}`, gx - 8, mapY(t) + 3, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); });
  [3, 5, 7, 9, 11, 21, 31, 51].forEach((lv) => { D.line(ctx, mapX(lv), gy, mapX(lv), gy + gh, { color: 'rgba(160,205,220,0.07)', lw: 1 }); text(ctx, `${lv}`, mapX(lv), gy + gh + 16, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  // CHB eğrisi
  ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
  ctx.beginPath();
  [2, 3, 5, 7, 9, 11, 15, 21, 31, 41].forEach((lv, i) => {
    const thd = lv === 2 ? 48.34 : chb(lv, 1).thd * 100;
    const X = mapX(lv), Y = mapY(thd); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  });
  ctx.stroke(); ctx.shadowBlur = 0;
  // işaretli noktalar
  glowDot(ctx, mapX(3), mapY(30.95), 5, '#fff', 10, 0.9);
  glowDot(ctx, mapX(5), mapY(17.1), 5, accent, 10, 0.95);
  glowDot(ctx, mapX(9), mapY(8.8), 5.4, accent2, 12, 0.9 + 0.1 * Math.sin(t * 3));
  glowDot(ctx, mapX(31), mapY(3.6), 5, '#c084fc', 10, 0.9);
  text(ctx, 'MMC (~31 sv)', mapX(31) - 4, mapY(3.6) - 12, { size: 9.2, family: 'mono', weight: 700, color: '#c084fc', align: 'right' });
  text(ctx, 'CHB 9 sv', mapX(9) + 8, mapY(8.8) - 6, { size: 9.2, family: 'mono', weight: 700, color: accent2 });
  text(ctx, 'NPC 3 sv', mapX(3) + 8, mapY(30.95) - 6, { size: 9.2, family: 'mono', weight: 700, color: '#f4f8fd' });
  ctx.restore();
  text(ctx, 'seviye sayısı', gx + gw, gy + gh + 34, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
  text(ctx, 'THD', gx - 8, gy - 10, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.46)' });
  text(ctx, 'Seviye arttıkça THD düşer; bedeli eleman sayısı, kontrol ve dengeleme karmaşıklığıdır.', 862, 472, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ ALT: aile karşılaştırma kartları
  const cards = [
    ['NPC', '3 seviye · 4 anahtar + 2 diyot / faz', 'Orta gerilim motor sürücüsü, PV, STATCOM. Nötr noktası dengesi kontrol edilir.', '#fde68a', '≤ 3,3 kV · MW'],
    ['CHB', '2N+1 seviye · 4N anahtar / faz', 'İzole DC kaynaklı hücreler: PV, batarya, STATCOM. Hücre baypası ile yedeklilik.', accent, '≤ 10–35 kV · MW'],
    ['MMC', 'N+1 seviye · 2N alt modül / faz', 'HVDC, büyük tahrik, STATCOM. Alt modül C gerilimleri ve dolaşan akım kontrol edilir.', '#c084fc', '±320–±1100 kV · GW'],
  ];
  cards.forEach(([n, f, d, c, rng], i) => {
    const y = 516 + i * 74;
    panel(ctx, 840, y, 690, 68, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c, 0.24), r: 14 });
    roundRect(ctx, 854, y + 11, 4, 46, 2); ctx.fillStyle = c; ctx.fill();
    text(ctx, n, 872, y + 28, { size: 15.5, family: 'display', weight: 600, color: c });
    text(ctx, rng, 872, y + 50, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.56)' });
    text(ctx, f, 980, y + 23, { size: 10.2, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, d, 980, y + 43, { size: 9.4, family: 'body', weight: 500, color: 'rgba(204,222,244,0.62)' });
    const tv = chb(i === 0 ? 3 : i === 1 ? 9 : 31, 1).thd * 100;
    text(ctx, `${tv < 5 ? '≈%' : '%'}${tv.toFixed(1)} THD`, 1508, y + 38, { size: 10.4, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  text(ctx, 'MMC’de gerilim basamağı tek alt modül C gerilimi kadardır; kol endüktörleri dolaşan akımı (circulating current) bastırır.', 840, 750, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.52)' });
}
