// Bölüm 11 — EMC, Koruma ve Güvenilirlik (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh11(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 11-1 dv/dt ve di/dt
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('dv/dt ve di/dt: Gürültünün Doğuşu', '400 V / 20 ns = 20 V/ns: parazitik kapasitelerden akım enjekte eder, parazitik endüktans halkalanma yaratır.');
  const sc = scope(ctx, { x: 70, y: 196, w: 940, h: 346, cols: 12, rows: 8, t, reduced, title: 'ANAHTAR DÜĞÜMÜ · HIZLI KENAR VE HALKALANMA', sub: '400 V · 20 ns · L_loop = 15 nH, C_oss = 150 pF', accent, accent2, chans: [{ label: 'V_SW', color: accent2 }, { label: 'C_gd akımı', color: accent }] });
  const per = 0.6, ph = mod(t * 0.18, 1);
  const edge = 0.02;
  const vSw = (uu) => {
    const p = mod(uu * 2 + ph, 1);
    if (p < 0.44) return 0.02;
    if (p < 0.44 + edge) return 0.02 + 0.62 * ((p - 0.44) / edge);
    if (p < 0.5) { const d = (p - 0.44 - edge) / 0.06; return 0.64 + 0.16 * Math.exp(-d * 6) * Math.cos(d * 30); }
    return 0.64;
  };
  trace(sc, vSw, { color: accent2, lw: 2.8, glow: 12, yOffset: 0.28, samples: 900 });
  // kapasitif akım darbeleri (kenarlarda)
  trace(sc, (uu) => {
    const p = mod(uu * 2 + ph, 1);
    const d1 = Math.abs(p - 0.45), d2 = Math.abs(p - 0.94);
    return 0.7 * Math.exp(-((d1 * 60) ** 2)) - 0.5 * Math.exp(-((d2 * 60) ** 2));
  }, { color: accent, lw: 2.6, glow: 10, yOffset: -0.72, samples: 900 });
  refLine(sc, 0.28 + 0.64 * 0.86, '+400 V bara', 'rgba(204,222,244,0.45)');
  refLine(sc, 0.28 + 0.02 * 0.86, '0 V', 'rgba(204,222,244,0.3)');
  // dv/dt etiketi
  const xEdge = sc.sx + mod(0.44 - ph, 1) * sc.sw;
  D.line(ctx, xEdge, sc.sy + 12, xEdge, sc.sy + 66, { color: '#fde68a', lw: 2 });
  D.tag(ctx, xEdge + 12, sc.sy + 26, 'dv/dt = 400 V / 20 ns = 20 V/ns', { color: '#07101a', bg: '#fde68a', size: 10, family: 'mono', weight: 700 });
  D.tag(ctx, xEdge + 12, sc.sy + 54, 'i = C_gd·dv/dt + C_cm·dv/dt', { color: '#07101a', bg: accent2, size: 9.8, family: 'mono', weight: 700 });
  text(ctx, 'Kenar hızı hem kaybı hem gürültüyü belirler: hızlı = düşük kayıp, yüksek EMI; yavaş = düşük EMI, yüksek kayıp.', 100, 516, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // SAĞ: formül + sayılar
  panel(ctx, 1030, 196, 500, 346, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'PARAZİTİK AĞ · SAYISAL ÖRNEK', 1052, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'f_halka = 1/(2π√(L·C_oss))', 1052, 270, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'L = 15 nH, C_oss = 150 pF → 106 MHz', 1052, 298, { size: 11, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'V_overshoot ≈ L·di/dt', 1052, 342, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, '15 nH × 1 kA/µs = 15 V + halkalanma', 1052, 370, { size: 11, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'i_kap = C·dv/dt', 1052, 414, { size: 20, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, '20 pF × 20 V/ns = 0,4 A darbe', 1052, 442, { size: 11, family: 'mono', weight: 600, color: accent2 });
  text(ctx, 'Bu 0,4 A darbeler kapıya, şasiye ve şebekeye akar → EMI ve yanlış tetikleme', 1052, 484, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'Kritik: L_loop’u 15 nH’den 5 nH’ye indirmek overshoot’u 3’te bire düşürür.', 1052, 510, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.52)' });

  // ALT: kötü vs iyi yerleşim
  panel(ctx, 70, 562, 1460, 200, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KOMÜTASYON DÖNGÜSÜ ALANI · KÖTÜ ↔ İYİ YERLEŞİM', 92, 592, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  // kötü yerleşim
  const drawLayout = (x, bad) => {
    const y = 620, w = 560, h = 100;
    roundRect(ctx, x, y, w, h, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = bad ? withAlpha('#fb7185', 0.4) : withAlpha('#86efac', 0.4); ctx.lineWidth = 1.6; ctx.stroke();
    // bara kondansatörü ve anahtarlar
    const capX = bad ? x + 50 : x + 320;
    // DC bara
    line(ctx, x + 24, y + 24, x + w - 24, y + 24, { color: 'rgba(204,222,244,0.3)', lw: 2 });
    line(ctx, x + 24, y + 76, x + w - 24, y + 76, { color: 'rgba(204,222,244,0.3)', lw: 2 });
    // kap
    ctx.save(); ctx.translate(capX, y + 34); cap(ctx, 0, 0, 26, { color: accent2, charge: 0.8 }); ctx.restore();
    // kol
    const legX = bad ? x + 460 : x + 372;
    roundRect(ctx, legX - 30, y + 28, 60, 20, 5); ctx.fillStyle = withAlpha(accent, 0.25); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.75); ctx.lineWidth = 1.5; ctx.stroke();
    roundRect(ctx, legX - 30, y + 58, 60, 20, 5); ctx.fillStyle = withAlpha(accent, 0.25); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.75); ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, 'Q1', legX, y + 42, { size: 9.4, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
    text(ctx, 'Q2', legX, y + 72, { size: 9.4, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
    // döngü yolu (parlayan)
    const loopPts = bad
      ? [[capX, y + 34], [capX, y + 24], [legX, y + 24], [legX, y + 60], [legX, y + 76], [capX, y + 76], [capX, y + 48]]
      : [[capX, y + 34], [capX, y + 24], [legX, y + 24], [legX, y + 60], [legX, y + 76], [capX, y + 76], [capX, y + 48]];
    ctx.save();
    ctx.strokeStyle = bad ? 'rgba(251,113,133,0.65)' : 'rgba(134,239,172,0.7)'; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); ctx.beginPath();
    loopPts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); ctx.restore();
    // akan akım noktaları
    for (let k = 0; k < 6; k++) { const s = mod(k / 6 + t * 0.25, 1); const idx = Math.floor(s * (loopPts.length - 1)); const a = loopPts[idx], b = loopPts[Math.min(loopPts.length - 1, idx + 1)]; const f = s * (loopPts.length - 1) - idx; glowDot(ctx, lerp(a[0], b[0], f), lerp(a[1], b[1], f), 3.2, bad ? '#fb7185' : '#86efac', 10, 0.9); }
    text(ctx, bad ? 'KÖTÜ: uzun döngü · 15–25 nH' : 'İYİ: C anahtarın dibinde · < 5 nH', x + 16, y + 94, { size: 10.4, family: 'mono', weight: 700, color: bad ? '#fca5a5' : '#86efac' });
    text(ctx, bad ? 'alan büyük → yüksek di/dt gerilim sıçraması ve ışıma' : 'alan küçük → düşük parazitik endüktans, düşük EMI', x + w - 16, y + 94, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)', align: 'right' });
  };
  drawLayout(92, true);
  drawLayout(736, false) ;
  // ok ve orta mesaj
  arrow(ctx, 668, 670, 724, 670, { color: withAlpha(accent, 0.8), lw: 2.6, head: 10 });
  text(ctx, 'geniş bakır', 672, 698, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
  text(ctx, 'Kritik kural: yüksek di/dt taşıyan döngüyü küçült; kapı yollarını güç döngüsünden uzak ve kısa tut; Kelvin kaynak kullan.', 736, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
}

// ---------------------------------------------------------------------------
// 11-2 EMI filtre ve topraklama
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('EMI, Filtreler ve Topraklama', 'DM akımı X kondansatörü ve diferansiyel şokla, CM akımı Y kondansatörü ve ortak mod şokla süzülür.');
  // SOL ÜST: EMI filtre şeması
  panel(ctx, 70, 196, 940, 250, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ŞEBEKE GİRİŞİ EMI FİLTRESİ · DM VE CM YOLLARI', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const yL = 318, yN = 366, yE = 414;
  // giriş
  text(ctx, 'L', 96, yL + 4, { size: 11, family: 'mono', weight: 700, color: '#fde68a' });
  text(ctx, 'N', 96, yN + 4, { size: 11, family: 'mono', weight: 700, color: '#93c5fd' });
  text(ctx, 'PE', 92, yE + 4, { size: 10, family: 'mono', weight: 700, color: '#86efac' });
  line(ctx, 110, yL, 900, yL, { color: withAlpha('#fde68a', 0.5), lw: 2.2 });
  line(ctx, 110, yN, 900, yN, { color: withAlpha('#93c5fd', 0.5), lw: 2.2 });
  line(ctx, 110, yE, 900, yE, { color: withAlpha('#86efac', 0.35), lw: 2 });
  // X kondansatörü (L-N arası)
  const x1 = 220;
  line(ctx, x1, yL, x1, yL + 18, { color: withAlpha(accent, 0.6), lw: 2 });
  line(ctx, x1 - 14, yL + 20, x1 + 14, yL + 20, { color: accent, lw: 2.6 });
  line(ctx, x1 - 14, yL + 28, x1 + 14, yL + 28, { color: accent, lw: 2.6 });
  line(ctx, x1, yL + 30, x1, yN, { color: withAlpha(accent, 0.6), lw: 2 });
  text(ctx, 'C_X', x1 + 22, yL + 28, { size: 10, family: 'mono', weight: 700, color: accent });
  // ortak mod şoku (iki sargı aynı yönde)
  const cx = 360;
  ctx.save(); ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 2.4; ctx.shadowColor = '#c084fc'; ctx.shadowBlur = 8;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(cx - 24 + k * 16, yL, 8, -Math.PI / 2, Math.PI / 2, true); ctx.stroke(); ctx.beginPath(); ctx.arc(cx - 24 + k * 16, yN, 8, -Math.PI / 2, Math.PI / 2, true); ctx.stroke(); }
  ctx.restore();
  text(ctx, 'CM şoku', cx, yN + 24, { size: 10, family: 'mono', weight: 700, color: '#c084fc', align: 'center' });
  // iki çizgi arası core
  line(ctx, cx - 26, yL + 12, cx + 30, yL + 12, { color: 'rgba(192,132,252,0.35)', lw: 2 });
  line(ctx, cx - 26, yN - 12, cx + 30, yN - 12, { color: 'rgba(192,132,252,0.35)', lw: 2 });
  // Y kondansatörleri L-PE, N-PE
  const yx = 500;
  [yL, yN].forEach((yy, i) => {
    line(ctx, yx, yy, yx, yy + 22, { color: withAlpha(accent2, 0.6), lw: 2 });
    line(ctx, yx - 12, yy + 24, yx + 12, yy + 24, { color: accent2, lw: 2.4 });
    line(ctx, yx - 12, yy + 31, yx + 12, yy + 31, { color: accent2, lw: 2.4 });
    line(ctx, yx, yy + 33, yx, yE, { color: withAlpha(accent2, 0.45), lw: 2 });
  });
  text(ctx, 'C_Y', yx + 22, yE - 30, { size: 10, family: 'mono', weight: 700, color: accent2 });
  // DM şoku
  const dx = 650;
  ctx.save(); ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.4;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(dx - 20 + k * 15, yL, 7, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.beginPath(); ctx.arc(dx - 20 + k * 15, yN, 7, -Math.PI / 2, Math.PI / 2, true); ctx.stroke(); }
  ctx.restore();
  text(ctx, 'DM şoku', dx, yN + 24, { size: 10, family: 'mono', weight: 700, color: '#f472b6', align: 'center' });
  // köprü / PFC bloğu
  roundRect(ctx, 760, 294, 130, 100, 12); ctx.fillStyle = withAlpha(accent, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'KÖPRÜ + PFC', 825, 338, { size: 10.6, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, 'anahtarlama', 825, 360, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  // CM ve DM akım döngüleri
  ctx.save(); ctx.strokeStyle = withAlpha('#c084fc', 0.6); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(820, 294); ctx.quadraticCurveTo(600, 262, 360, 294); ctx.stroke(); ctx.restore();
  text(ctx, 'CM: L ve N aynı yönde → PE’den döner', 580, 276, { size: 9.8, family: 'mono', weight: 600, color: '#c4b5fd', align: 'center' });
  // DM döngüsü L-N arası
  ctx.save(); ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.ellipse(260, 342, 62, 26, 0, 0, TAU); ctx.stroke(); ctx.restore();
  text(ctx, 'DM: L ↔ N', 260, 392, { size: 9.4, family: 'mono', weight: 600, color: '#fde68a', align: 'center' });
  flow(ctx, 112, yL, 900, yL, { color: '#c084fc', t, count: 6, speed: 0.35, size: 2.8 });
  text(ctx, 'I_kaçak = 2π·f·C_Y,toplam·V_şebeke: 2×2,2 nF, 230 V/50 Hz → 0,32 mA (güvenlik sınırı içinde kalmalı)', 92, 434, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.52)' });

  // SOL ALT: spektrum
  const sc = scope(ctx, { x: 70, y: 466, w: 940, h: 326, cols: 12, rows: 8, t, reduced, title: 'İLETİMLİ EMİSYON · 150 kHz – 30 MHz', sub: 'filtre öncesi ↔ sonrası (LISN ile ölçülür)', accent, accent2, chans: [{ label: 'öncesi', color: '#fb7185' }, { label: 'sonrası', color: '#86efac' }] });
  // log frekans ekseninde gürültü zarfı: soldan sağa azalan
  const nz = (uu, shifted) => {
    const base = 0.62 - 0.36 * uu + 0.1 * Math.sin(uu * 40 + t * 2) + 0.05 * Math.sin(uu * 90 - t * 3);
    return shifted ? Math.max(-0.6, base - 0.42 - 0.22 * Math.exp(-((uu - 0.28) ** 2) / 0.004)) : base * 0.9;
  };
  trace(sc, (uu) => nz(uu, false), { color: '#fb7185', lw: 1.8, glow: 6, alpha: 0.8, samples: 700 });
  trace(sc, (uu) => nz(uu, true), { color: '#86efac', lw: 2.6, glow: 10, samples: 700 });
  // CISPR limit çizgisi (quasi-peak)
  const limY = 0.62 - 0.36 * 0.8 - 0.05;
  trace(sc, (uu) => 0.22 + 0.0 * uu, { color: '#fde68a', lw: 2, glow: 6, dash: [8, 6] });
  refLine(sc, 0.28 + 0.22 * 0.9, 'CISPR 11/32 QP sınırı', withAlpha('#fde68a', 0.75));
  text(ctx, '0,15 MHz', sc.sx + 10, sc.sy + sc.sh - 12, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, '30 MHz', sc.sx + sc.sw - 10, sc.sy + sc.sh - 12, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'Filtre sonrası spektrum sınırın altına iner; CM şoku 150 kHz–30 MHz bandında en etkili bileşendir.', 100, 770, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ: kartlar
  panel(ctx, 1030, 196, 500, 596, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'EMI SÖZLÜĞÜ VE YERLEŞİM', 1052, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const rows = [
    ['X kondansatörü', 'Hat-nötr arası · DM gürültüsü', accent],
    ['Y kondansatörü', 'Hat-toprak arası · CM dönüş yolu; kaçak akım sınırı', accent2],
    ['Ortak mod şoku', 'İki sargı aynı yönde → CM yüksek empedans, DM düşük', '#c084fc'],
    ['DM şoku', 'Sargılar zıt yönde → L/N diferansiyel akımını süzer', '#f472b6'],
    ['LISN', 'Şebeke empedansını standartlaştıran test ağı', '#94a3b8'],
  ];
  rows.forEach(([n, d, c], i) => {
    const y = 262 + i * 58;
    roundRect(ctx, 1052, y - 14, 4, 34, 2); ctx.fillStyle = c; ctx.fill();
    text(ctx, n, 1068, y - 1, { size: 12.4, family: 'display', weight: 600, color: c });
    text(ctx, d, 1068, y + 16, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  });
  D.line(ctx, 1052, 558, 1508, 558, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'TOPRAKLAMA VE PCB KURALLARI', 1052, 586, { size: 10.4, family: 'mono', weight: 700, color: '#86efac', ls: 1 });
  const rules = ['Yıldız topraklama: güç, analog ve şasi toprağı tek noktada birleşir', 'Geniş ve kısa bakır dönüş yolları; uzun toprak atlamaları yasak', 'Kapı yollarını güç döngüsünden uzağa çek; ekranlı kapı teli', 'Termal ped ile izolasyon gerekiyorsa kapasitif CM yolunu hesapla', 'CISPR 11 (endüstriyel) / CISPR 32 (BT) hedeflerini önceden belirle'];
  rules.slice(0, 4).forEach((r, i) => {
    circle(ctx, 1060, 616 + i * 36, 3.4, { fill: '#86efac' });
    text(ctx, r, 1074, 620 + i * 36, { size: 10.2, family: 'body', weight: 500, color: 'rgba(214,227,245,0.7)' });
  });
  text(ctx, 'EMI’de ilk savunma yerleşim; filtre son çaredir.', 1052, 770, { size: 10.4, family: 'mono', weight: 600, color: withAlpha('#86efac', 0.9) });
}

// ---------------------------------------------------------------------------
// 11-3 Koruma
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Koruma: Aşırı Akım, Gerilim ve Sıcaklık', 'Kısa devrede akım mikrosaniyede yükselir: desatrasyon algılaması kapıyı 1–3 µs içinde kapatır.');
  // SOL ÜST: arıza osiloskobu
  const sc = scope(ctx, { x: 70, y: 196, w: 940, h: 336, cols: 12, rows: 8, t, reduced, title: 'KISA DEVRE · DESATRASYON KORUMASI', sub: 'V_CE, V_GE ve I_C · zamanlama', accent: '#fb7185', accent2: '#93c5fd', chans: [{ label: 'V_CE', color: '#fb7185' }, { label: 'I_C', color: '#93c5fd' }, { label: 'V_GE', color: accent }] });
  const ph = (t * 0.12) % 1; // 0..1 periyot: normal iletim → kısa devre → desat trip → kapanma
  const tripT = 0.42, offT = 0.55, resetT = 0.8;
  trace(sc, (uu) => {
    const p = mod(uu + ph, 1);
    if (p < 0.25) return -0.68; // normal iletim Vce düşük
    if (p < tripT) return -0.68 + 1.1 * Math.min(1, (p - 0.25) / 0.08); // Vce yükselir
    if (p < offT) return 0.42;
    if (p < resetT) return 0.42 + (p - offT) * 1.2;
    return 0.8 - (p - resetT) * 0.5;
  }, { color: '#fb7185', lw: 2.6, glow: 10, yOffset: 0.58, samples: 800 });
  trace(sc, (uu) => {
    const p = mod(uu + ph, 1);
    if (p < 0.14) return 0.52; // normal akım
    if (p < 0.34) return 0.52 + 0.42 * 0.5; // kısa devre: akım hızla yükselir
    if (p < tripT) return 0.73; // doygun tepe
    return 0.73 * Math.exp(-(p - tripT) / 0.05);
  }, { color: '#93c5fd', lw: 2.6, glow: 10, yOffset: -0.28, samples: 800 });
  trace(sc, (uu) => {
    const p = mod(uu + ph, 1);
    const on = p < 0.25 || (p >= 0.36 && p < tripT);
    if (p < 0.34) return on ? 0.66 : -0.3;
    if (p < offT) return 0.66 - (p - 0.34) / (offT - 0.34) * 0.96; // yumuşak kapanma
    return -0.3;
  }, { color: accent, lw: 2.4, glow: 8, yOffset: -0.8, samples: 800 });
  // desat bölgesi
  const x1 = sc.sx + mod(0.25 - ph, 1) * sc.sw, x2 = sc.sx + mod(tripT - ph, 1) * sc.sw;
  if (x2 > x1) { ctx.fillStyle = withAlpha('#fb7185', 0.12); ctx.fillRect(x1, sc.sy, Math.min(x2 - x1, sc.sw * (tripT - 0.25)), sc.sh); }
  D.tag(ctx, sc.sx + mod(0.33 - ph, 1) * sc.sw, sc.sy + 18, 't_desat = 1–3 µs', { color: '#fee2e2', bg: 'rgba(239,68,68,0.35)', border: 'rgba(248,113,113,0.6)', size: 9.8, align: 'center', family: 'mono', weight: 700 });
  const xoff = sc.sx + mod(0.5 - ph, 1) * sc.sw;
  D.tag(ctx, xoff, sc.sy + 46, 'yumuşak kapanma (soft turn-off)', { color: '#07101a', bg: '#fde68a', size: 9.4, align: 'center', family: 'mono', weight: 700 });
  text(ctx, 'Kısa devrede V_CE doymadan çıkar; sürücü bunu desat eşiğiyle algılar, akımı sınırlı sürede keser.', 100, 512, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // SAĞ: koruma katmanları
  panel(ctx, 1030, 196, 500, 336, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KORUMA KATMANLARI · TEPKİ SÜRESİ', 1052, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const layers = [
    ['DESAT / aşırı akım', '< 1–3 µs', 'Sürücü, V_CE doygunluk dışı → yumuşak kapat', '#fb7185'],
    ['UVLO', 'µs', 'Kapı beslemesi düşerse anahtar kapanır', '#fde68a'],
    ['Periyot bazlı sınır', 'her çevrim', 'Karşılaştırıcı darbeyi keser; tepe akım sınırı', accent2],
    ['TVS / varistör', 'ns–µs', 'Aşırı gerilim sıçramasını kenetler, enerjiyi emer', '#c084fc'],
    ['NTC / OTP', 'ms–s', 'Aşırı sıcaklıkta gücü kısar veya kapatır', '#86efac'],
    ['Aktif kısa devre (ASC)', 'µs', 'EV: motoru güvenli torkla durdurmak için fazları kısa devre eder', '#94a3b8'],
  ];
  layers.forEach(([n, tt, d, c], i) => {
    const y = 262 + i * 45;
    text(ctx, n, 1052, y, { size: 11.8, family: 'display', weight: 600, color: c });
    text(ctx, tt, 1508, y, { size: 10.4, family: 'mono', weight: 700, color: c, align: 'right' });
    text(ctx, d, 1052, y + 15, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    if (i < 5) D.line(ctx, 1052, y + 26, 1508, y + 26, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });

  // SOL ALT: I²t koordinasyonu
  panel(ctx, 70, 550, 720, 212, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'I²t KOORDİNASYONU · SİGORTA vs YARI İLETKEN', 92, 580, { size: 10.6, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  // log zaman ekseni: 1 µs .. 1 s
  const gx = 130, gy = 596, gw = 630, gh = 120;
  const mapX = (sec) => gx + ((Math.log10(sec) + 6) / 6) * gw;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  [1e-6, 1e-4, 1e-2, 1].forEach((s) => { D.line(ctx, mapX(s), gy, mapX(s), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, s >= 1 ? '1 s' : s >= 1e-3 ? `${s * 1e3} ms` : s >= 1e-6 ? `${s * 1e6} µs` : '', mapX(s), gy + gh + 16, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  // bölge bantları: yarı iletken dayanımı (kısa süre), desat tepkisi, sigorta erimesi (uzun)
  const band = (a, b, y, label, c, sub) => {
    roundRect(ctx, mapX(a), y, mapX(b) - mapX(a), 20, 6); ctx.fillStyle = withAlpha(c, 0.24); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.7); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, label, (mapX(a) + mapX(b)) / 2, y + 14, { size: 9.4, family: 'mono', weight: 700, color: c, align: 'center' });
    text(ctx, sub, mapX(b) + 8, y + 14, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  };
  band(1e-6, 10e-6, gy + 18, 'yarı iletken kısa devre dayanımı (10 µs)', '#fb7185', 'bu süre içinde kesilmeli');
  band(1e-6, 5e-6, gy + 50, 'DESAT tepkisi 1–5 µs', '#86efac', '✓ doğru koordinasyon');
  band(1e-3, 10e-3, gy + 82, 'sigorta erime süresi 1–10 ms', '#fde68a', '✗ yalnızca yedek koruma');
  // örnek I²t hesap
  text(ctx, 'Örnek: rampalı kısa devre 0→500 A / 3 µs → I²t = I²_tepe·t/3 = 0,25 A²s; sigorta 5 ms’de 300 A → ≈450 A²s (çok geç)', 92, 742, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ ALT: koruma bloğu
  panel(ctx, 810, 550, 720, 212, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KORUMA MİMARİSİ · SÜRÜCÜ + DENETLEYİCİ', 832, 580, { size: 10.6, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  block(ctx, 832, 606, 136, 58, { label: 'SÜRÜCÜ', sub: 'desat · UVLO · Miller', color: '#fb7185', on: 1, r: 11, labelSize: 12 });
  block(ctx, 1000, 606, 136, 58, { label: 'MOSFET/IGBT', sub: 'Q1, Q2', color: accent, on: 1, r: 11, labelSize: 12 });
  block(ctx, 1168, 606, 146, 58, { label: 'ŞÖNT + TVS', sub: 'I, V ölçümü', color: '#c084fc', on: 1, r: 11, labelSize: 12 });
  block(ctx, 1346, 606, 146, 58, { label: 'DENETLEYİCİ', sub: 'PWM · OTP · ASC', color: '#86efac', on: 1, r: 11, labelSize: 12 });
  arrow(ctx, 972, 635, 996, 635, { color: 'rgba(204,222,244,0.55)', lw: 2, head: 8 });
  arrow(ctx, 1140, 635, 1164, 635, { color: 'rgba(204,222,244,0.55)', lw: 2, head: 8 });
  D.arrow(ctx, 1250, 664, 1250, 690, { color: 'rgba(134,239,172,0.5)', lw: 1.8, head: 8 });
  ctx.save(); ctx.strokeStyle = withAlpha('#86efac', 0.45); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(1250, 690); ctx.lineTo(900, 690); ctx.lineTo(900, 668); ctx.moveTo(1346, 635); ctx.lineTo(975, 635); ctx.stroke(); ctx.restore();
  text(ctx, 'fault → PWM inhibit', 1070, 706, { size: 9.4, family: 'mono', weight: 600, color: '#86efac' });
  text(ctx, 'Sürücü donanımsal korumayı (desat, UVLO) tek başına yapar; denetleyici yavaş izleme, raporlama ve akıllı kararları üstlenir.', 832, 738, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.56)' });
}

// ---------------------------------------------------------------------------
// 11-4 Güvenilirlik
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Güvenilirlik ve Arıza Modları', 'Banyo eğrisi + Arrhenius: her 10 °C artış bozulmayı 2× hızlandırır; güç çevrimi ise ΔT^2,5 ile yorar.');
  // SOL ÜST: banyo eğrisi
  panel(ctx, 70, 196, 760, 320, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'BANYO EĞRİSİ · ARIZA HIZI ↔ ZAMAN', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const gx = 120, gy = 252, gw = 670, gh = 210;
  const mapX = (uu) => gx + uu * gw;
  const mapY = (lam) => gy + gh - (Math.log10(Math.max(1, lam)) / 3.3) * gh; // 1..2000 FIT log
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  // bölge dolguları
  ctx.fillStyle = withAlpha('#fb7185', 0.06); ctx.fillRect(mapX(0), gy, mapX(0.22) - mapX(0), gh);
  ctx.fillStyle = withAlpha('#86efac', 0.05); ctx.fillRect(mapX(0.22), gy, mapX(0.72) - mapX(0.22), gh);
  ctx.fillStyle = withAlpha('#fde68a', 0.07); ctx.fillRect(mapX(0.72), gy, mapX(1) - mapX(0.72), gh);
  // eğri: erken yüksek, düşer, kararlı düşük, aşınma yükselir
  const lam = (uu) => {
    const early = 300 * Math.exp(-uu * 26) + 1;
    const wear = uu > 0.7 ? Math.exp((uu - 0.7) * 14) * 2.2 : 0;
    return 18 + early + wear;
  };
  ctx.strokeStyle = accent; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) { const uu = i / 260; const X = mapX(uu), Y = mapY(lam(uu)); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // bölge etiketleri
  text(ctx, 'ERKEN ARIZALAR', mapX(0.11), gy + 22, { size: 10, family: 'mono', weight: 700, color: '#fca5a5', align: 'center' });
  text(ctx, 'tasarım / üretim kusuru', mapX(0.11), gy + 40, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
  text(ctx, 'KARARLI KULLANIM ÖMRÜ · FIT', mapX(0.47), gy + 22, { size: 10, family: 'mono', weight: 700, color: '#86efac', align: 'center' });
  text(ctx, 'sabit arıza hızı', mapX(0.47), gy + 40, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
  text(ctx, 'AŞINMA / YORULMA', mapX(0.86), gy + 22, { size: 10, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  text(ctx, 'lehim, bağ teli, kondansatör', mapX(0.86), gy + 40, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
  // canlı işaretçi
  const markU = mod(t * 0.07, 1);
  D.line(ctx, mapX(markU), gy, mapX(markU), gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.3, dash: [4, 4] });
  glowDot(ctx, mapX(markU), mapY(lam(markU)), 5.6, '#fff', 14, 1);
  text(ctx, 'zaman →', gx + gw, gy + gh + 20, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
  text(ctx, 'FIT (log)', gx - 8, gy + 12, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });

  // SAĞ ÜST: Arrhenius & Coffin-Manson
  panel(ctx, 850, 196, 680, 320, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÖMÜR KANUNLARI · SICAKLIK VE GÜÇ ÇEVRİMİ', 872, 226, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  // Arrhenius: ömür vs sıcaklık
  const gx2 = 896, gy2 = 252, gw2 = 280, gh2 = 150;
  roundRect(ctx, gx2, gy2, gw2, gh2, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  const mapXa = (T) => gx2 + ((T - 40) / 125) * gw2;
  const mapYa = (yr) => gy2 + gh2 - (yr / 20) * gh2;
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 10; ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const T = 40 + (125 * i) / 120; const yr = 20 * Math.pow(2, -(T - 40) / 10); const X = mapXa(T), Y = mapYa(yr); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  [40, 75, 105, 125].forEach((T) => text(ctx, `${T}°C`, mapXa(T), gy2 + gh2 + 16, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }));
  glowDot(ctx, mapXa(75), mapYa(20 * Math.pow(2, -3.5)), 5, '#fff', 10, 0.9);
  text(ctx, 'ömür ∝ 2^(−ΔT/10)', gx2 + 10, gy2 + 20, { size: 10, family: 'mono', weight: 700, color: accent2 });
  text(ctx, '40→85 °C: 20 yıl → 0,9 yıl', gx2 + gw2 - 8, gy2 + gh2 - 10, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'right' });
  text(ctx, 'SICAKLIK (Arrhenius) · ömür 40 °C’ta 20 yıl kabulü', gx2, 456, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  // Coffin-Manson barları
  const bx = 1210, by = 270, bw = 290;
  text(ctx, 'GÜÇ ÇEVRİMİ · N_f ∝ ΔT^-2,5', bx, 268, { size: 10, family: 'mono', weight: 700, color: '#fde68a' });
  [['ΔT = 60 K', 1.0, '#86efac', '100 000 çevrim'], ['ΔT = 75 K', Math.pow(60 / 75, 2.5), accent2, '57 000'], ['ΔT = 90 K', Math.pow(60 / 90, 2.5), '#fde68a', '36 300'], ['ΔT = 105 K', Math.pow(60 / 105, 2.5), '#fb7185', '24 700']].forEach(([l, f, c, v], i) => {
    const y = 292 + i * 44;
    text(ctx, l, bx, y + 2, { size: 10.2, family: 'mono', weight: 600, color: c });
    roundRect(ctx, bx, y + 10, bw, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, bx, y + 10, bw * f, 9, 4.5); ctx.fillStyle = c; ctx.fill();
    text(ctx, v, bx + bw, y + 2, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'right' });
  });
  text(ctx, 'Her 10 K azaltmak ömrü 1,5–2 kat uzatır', bx, 462, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // ALT SOL: FMEA tablosu
  panel(ctx, 70, 536, 960, 226, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'FMEA · ARIZA MODU → ETKİ → KONTROL', 92, 566, { size: 10.8, family: 'mono', weight: 700, color: '#fb7185', ls: 1.1 });
  const colsW = [230, 250, 250, 190];
  const heads = ['Arıza modu', 'Etki', 'Tespit', 'Tasarım önlemi'];
  let hx = 92;
  heads.forEach((h, i) => { text(ctx, h, hx, 596, { size: 9.4, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.5)', ls: 0.8 }); hx += colsW[i]; });
  D.line(ctx, 92, 604, 1008, 604, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  const fmea = [
    ['MOSFET kısa devre', 'Bara kısa devresi, patlama', 'Desat + sigorta', 'Hızlı desat, I²t uyumu'],
    ['Diyot/mosfet açık devre', 'Çıkış kaybı, dengesizlik', 'Çıkış gerilim izleme', 'Yedeklilik / faz kesme'],
    ['Kondansatör ESR artışı', 'Dalgalanma, ısınma, ömür ↓', 'Sıcaklık / ripple izleme', '1000–2000 h @105 °C, derating'],
    ['Lehim / bağ teli yorulması', 'Aralıklı temas, R artışı', 'Termal çevrim testi', 'ΔT_j düşürme, sinterleme'],
    ['Sensör kaybı (akım/gerilim)', 'Yanlış tork veya aşırı akım', 'Makul aralık / çapraz kontrol', 'Bağımsız donanım sınırı'],
  ];
  fmea.forEach((row, i) => {
    const y = 632 + i * 28;
    let x = 92;
    row.forEach((cell, j) => {
      text(ctx, cell, x, y, { size: j === 0 ? 10.2 : 9.8, family: j === 0 ? 'mono' : 'body', weight: j === 0 ? 600 : 500, color: j === 0 ? '#fda4af' : 'rgba(214,227,245,0.7)' });
      x += colsW[j];
    });
    if (i < 4) D.line(ctx, 92, y + 10, 1008, y + 10, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  });

  // ALT SAĞ: FIT hesabı
  panel(ctx, 1050, 536, 480, 226, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'FIT VE MTBF ÖRNEĞİ', 1072, 566, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  text(ctx, '20 bileşen × 10 FIT = 200 FIT', 1072, 602, { size: 15, family: 'mono', weight: 600, color: '#f7fafd' });
  text(ctx, 'MTBF = 10⁹ / 200 = 5×10⁶ saat', 1072, 630, { size: 15, family: 'mono', weight: 600, color: '#f7fafd' });
  text(ctx, '≈ 570 yıl (sabit arıza hızı varsayımı)', 1072, 654, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  D.line(ctx, 1072, 668, 1508, 668, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'Güvenilirlik = tasarım + derating + test', 1072, 696, { size: 11.6, family: 'display', weight: 600, color: '#fde68a' });
  text(ctx, 'T_j’yi 10 °C düşürmek birçok bozulma mekanizmasında ömrü 2 kat uzatır;', 1072, 720, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'güç çevrimlerinde ΔT_j’yi küçültmek lehim ve tel yorulmasını azaltır.', 1072, 740, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
}
