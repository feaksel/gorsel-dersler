// Bölüm 10 — Gürültü, Bozulma ve Gerçek Dünya (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog, rand } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, tag } = D;
const wf = X.wire, flow = X.flow;

function pTitle(ctx, x, y, label, color) {
  text(ctx, label, x + 24, y + 34, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.35 });
}

// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Termal Gürültü: Elektronların Fısıltısı', 'Her direnç gürültür: vn = √(4kTRB). 1 kΩ, 300 K, 20 kHz → 0,576 µV rms.');

  // Sol: direnç + gürültü dalgası
  panel(ctx, 80, 186, 740, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'DİRENÇ İÇİNDEKİ RASTGELE HAREKET', X.COL.i);
  wf(ctx, [[126, 350], [300, 350]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[500, 350], [690, 350]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 400, 350, 216, { color: '#dbe7fb', active: 0.35 + 0.15 * Math.sin(t * 2) });
  text(ctx, 'R = 1 kΩ', 400, 312, { size: 14, family: 'mono', weight: 600, color: b, align: 'center' });
  // elektron sıçramaları (deterministik)
  for (let i = 0; i < 22; i++) {
    const jx = 306 + rand(i * 3.1 + 1) * 188 + Math.sin(t * (5 + (i % 5) * 1.7) + i * 2.2) * 12;
    const jy = 350 + (rand(i * 5.7 + 3) - 0.5) * 46 + Math.cos(t * (6 + (i % 4) * 1.9) + i * 1.3) * 8;
    glowDot(ctx, jx, jy, 2.4 + (i % 2) * 0.7, i % 3 ? X.COL.i : a, 10, 0.55 + 0.35 * Math.sin(t * 4 + i));
  }
  // gürültü dalgası
  const gx = 126, gy = 470, gw = 588, gh = 126;
  roundRect(ctx, gx, gy, gw, gh, 12); ctx.fillStyle = 'rgba(5,11,20,0.88)'; ctx.fill(); ctx.strokeStyle = 'rgba(125,211,252,0.18)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(gx + 4, gy + 4, gw - 8, gh - 8); ctx.clip();
  D.plot(ctx, (u) => {
    let v = 0;
    const tt = t * 0.9;
    for (let k = 0; k < 5; k++) v += Math.sin(u * TAU * (13 + k * 9) + tt * (3 + k * 1.7) + k * 1.9) * (0.52 / (k + 1));
    return v;
  }, { x: gx + 8, y: gy + gh / 2, w: gw - 16, amp: 36, color: X.COL.i, lw: 1.8, samples: 320, glow: 6 });
  ctx.restore();
  text(ctx, 'beyaz gürültü · 0,576 µV rms', gx + 12, gy + 22, { size: 11, family: 'mono', weight: 600, color: X.COL.i });
  // formüller
  roundRect(ctx, 108, 620, 684, 114, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'vn = √(4 · k · T · R · B)', 132, 662, { size: 22, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, 'k = 1,380649×10⁻²³ J/K · T = 300 K · R = 1 kΩ · B = 20 kHz', 132, 694, { size: 12, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.68)' });
  text(ctx, '= √(4 × 1,380649×10⁻²³ × 300 × 1000 × 20000) ≈ 5,76×10⁻⁷ V', 132, 718, { size: 11.5, family: 'mono', weight: 600, color: b });

  // Sağ: yoğunluk ve tablo
  panel(ctx, 844, 186, 676, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 844, 186, 'GÜRÜLTÜ YOĞUNLUĞU — nV/√Hz', b);
  const sx = 902, sy = 262, sw = 572, sh = 186;
  X.graphFrame(ctx, sx, sy, sw, sh, {
    xLabel: 'frekans (kHz)', yLabel: 'nV/√Hz', gridX: 5, gridY: 2,
    xTicks: [0, 20, 40, 60, 80, 100].map((v) => ({ p: v / 100, l: `${v}` })),
    yTicks: [0, 2, 4, 6].map((v) => ({ p: v / 6, l: `${v}` })),
  });
  // bant 0-20kHz
  ctx.fillStyle = withAlpha(X.COL.i, 0.12); ctx.fillRect(sx, sy, sw * 0.2, sh);
  text(ctx, 'B = 20 kHz', sx + sw * 0.1, sy + 22, { size: 10.5, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  // düz çizgi
  const py = (v) => sy + sh - (v / 6) * sh;
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 3; ctx.shadowColor = a; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(sx, py(4.07)); ctx.lineTo(sx + sw, py(4.07)); ctx.stroke(); ctx.restore();
  // dalgalanan gürültü izi
  ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
  D.plot(ctx, (u) => 0.09 * Math.sin(u * 110 + t * 7) + 0.05 * Math.sin(u * 240 - t * 11), { x: sx, y: sy + sh * (1 - 4.07 / 6), w: sw, amp: -sh, color: withAlpha(a, 0.55), lw: 1.4, samples: 320 });
  ctx.restore();
  text(ctx, '4,07 nV/√Hz', sx + sw - 6, py(4.07) - 12, { size: 12.5, family: 'mono', weight: 700, color: a, align: 'right' });
  // direnç tablosu
  const rows = [['100 Ω', '1,29 nV/√Hz', '0,182 µV'], ['1 kΩ', '4,07 nV/√Hz', '0,576 µV'], ['10 kΩ', '12,87 nV/√Hz', '1,82 µV']];
  text(ctx, 'DİRENÇ', 902, 492, { size: 10, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
  text(ctx, 'YOĞUNLUK', 1180, 492, { size: 10, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
  text(ctx, '20 kHz BANTTA', 1474, 492, { size: 10, family: 'mono', weight: 600, color: X.COL.dim, ls: 1, align: 'right' });
  rows.forEach(([r, d, v2], i) => {
    const yy = 506 + i * 46;
    roundRect(ctx, 892, yy, 590, 38, 10); ctx.fillStyle = i === 1 ? withAlpha(b, 0.08) : 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, r, 908, yy + 24, { size: 13, family: 'mono', weight: 600, color: '#eef4fd' });
    text(ctx, d, 1180, yy + 24, { size: 13, family: 'mono', weight: 600, color: i === 1 ? b : 'rgba(232,241,253,0.84)' });
    text(ctx, v2, 1474, yy + 24, { size: 13, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  });
  text(ctx, 'Direnç 100 kat artınca yoğunluk 10 kat artar (karekök).', 892, 664, { size: 12, family: 'mono', color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'Bant genişliğini 4 kat kısmak gürültüyü yarıya indirir.', 892, 690, { size: 12, family: 'mono', color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'Sıcaklığı 4 katına çıkarmak yalnızca 2 kat gürültü demektir.', 892, 722, { size: 11.5, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('SNR, Gürültü Bütçesi ve Ortalama', '1 V sinyal / 0,576 µV gürültü = 124,8 dB; N ortalaması gürültüyü √N’e böler.');

  // Sol: sinyal + gürültü osiloskobu
  panel(ctx, 80, 186, 740, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'SİNYAL + GÜRÜLTÜ — ORTALAMA ETKİSİ', X.COL.i);
  const levels = [0, 2, 4, 6]; // 2^level: 1,4,16,64 ortalama
  const li = Math.floor(mod(t * 0.22, 4));
  const N = Math.pow(4, li);
  const noiseAmp = 1 / Math.sqrt(N);
  const sx = 112, sy = 244, sw = 676, sh = 250;
  X.scope(ctx, sx, sy, sw, sh, {
    title: 'CH1 temiz sinyal  ·  CH2 gürültülü', accent: X.COL.i, t,
    traces: [
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.0), color: withAlpha(b, 0.55), lw: 1.8, amp: 62, glow: 4, dash: [5, 5] },
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.0) + noiseAmp * (0.45 * Math.sin(u * 140 + t * 9) + 0.28 * Math.sin(u * 310 - t * 13 + 1.2) + 0.2 * Math.sin(u * 520 + t * 17)), color: X.COL.i, lw: 2.2, amp: 62, glow: 8 },
    ],
    readouts: [{ l: 'N', v: `${N} ölçüm`, color: b }, { l: 'gürültü', v: `×${X.fmtTr(1 / Math.sqrt(N), 2)}`, color: a }, { l: 'SNR kazancı', v: `+${X.fmtTr(10 * Math.log10(N), 1)} dB`, color: X.COL.good }],
  });
  // hesap
  roundRect(ctx, 112, 520, 676, 214, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'SNR = 20 · log₁₀(Vsinyal / Vgürültü)', 136, 562, { size: 20, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, '= 20 · log₁₀(1 V / 0,576×10⁻⁶ V) ≈ 124,8 dB', 136, 600, { size: 17, family: 'mono', weight: 600, color: b });
  D.line(ctx, 136, 620, 764, 620, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'Ortalama: Vgürültü → Vgürültü / √N  ·  SNR kazancı = 10·log₁₀(N)', 136, 654, { size: 15, family: 'mono', weight: 600, color: X.COL.i });
  text(ctx, '16 ölçüm → +12 dB   ·   100 ölçüm → +20 dB', 136, 690, { size: 14, family: 'mono', color: 'rgba(226,238,255,0.82)' });
  text(ctx, 'Yalnızca rastgele gürültü azalır; 50 Hz gibi periyodik girişim aynı kalır.', 136, 716, { size: 11.5, color: 'rgba(212,226,244,0.58)' });

  // Sağ: ortalama tablosu
  panel(ctx, 844, 186, 676, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 844, 186, 'ORTALAMA KAZANCI', a);
  const rows = [1, 4, 16, 64, 256];
  rows.forEach((n, i) => {
    const yy = 258 + i * 80;
    const active = n === N;
    const gain = 10 * Math.log10(n);
    roundRect(ctx, 874, yy, 616, 64, 14); ctx.fillStyle = active ? withAlpha(a, 0.09) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = active ? withAlpha(a, 0.34) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, `${n}×`, 896, yy + 38, { size: 19, family: 'display', weight: 600, color: active ? a : '#f2f6fc' });
    text(ctx, `gürültü ×${X.fmtTr(1 / Math.sqrt(n), 2)}`, 994, yy + 37, { size: 12.5, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.66)' });
    roundRect(ctx, 1200, yy + 24, 176, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(1200, 0, 1376, 0); g.addColorStop(0, withAlpha(X.COL.good, 0.5)); g.addColorStop(1, X.COL.good);
    roundRect(ctx, 1200, yy + 24, Math.max(10, 176 * (gain / 24)), 14, 7); ctx.fillStyle = g; ctx.fill();
    text(ctx, `+${X.fmtTr(gain, 1)} dB`, 1476, yy + 38, { size: 14, family: 'mono', weight: 600, color: X.COL.good, align: 'right' });
  });
  text(ctx, '√N kat iyileşme, 10·log₁₀(N) dB kazanç demektir: 16 ölçüm +12 dB, 64 ölçüm +18 dB.', 874, 700, { size: 11.5, family: 'mono', color: X.COL.dim });
  text(ctx, 'Ön yükselteçte düşük gürültü şart: ilk katın gürültüsü sonraki katlarda da büyütülür.', 874, 728, { size: 12, weight: 500, color: 'rgba(212,226,244,0.66)' });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Bozulma: THD, Harmonikler ve ENOB', 'Kırpılan sinüs harmonik doğurur: THD = √(ΣVn²)/V1; %3 + %1 → %3,16.');

  // Sol: dalga + spektrum
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'KIRPILMA → HARMONİKLER', a);
  // kırpılan dalga
  const waveCyc = 0.5 + 0.5 * Math.sin(t * 0.5);
  const clipAmt = lerp(0.55, 0.9, waveCyc);
  const wx = 112, wy = 244, ww = 420, wh = 140;
  roundRect(ctx, wx, wy, ww, wh, 14); ctx.fillStyle = 'rgba(5,11,20,0.88)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(wx + 4, wy + 4, ww - 8, wh - 8); ctx.clip();
  D.line(ctx, wx + 6, wy + wh / 2, wx + ww - 6, wy + wh / 2, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.plot(ctx, (u) => Math.sin(TAU * 2 * u - t * 2.2), { x: wx + 10, y: wy + wh / 2, w: ww - 20, amp: 46, color: withAlpha(X.COL.dim, 0.6), lw: 1.7, dash: [5, 5], samples: 160 });
  D.plot(ctx, (u) => Math.tanh(Math.sin(TAU * 2 * u - t * 2.2) * 2.8 / clipAmt), { x: wx + 10, y: wy + wh / 2, w: ww - 20, amp: 46 * clipAmt, color: a, lw: 2.6, samples: 200, glow: 8 });
  ctx.restore();
  text(ctx, 'çıkış dalgası (kırpılmış)', wx + 14, wy + 22, { size: 10.5, family: 'mono', weight: 600, color: a });
  // spektrum
  const bars = [
    { l: 'f₁', v: 1.0, c: b },
    { l: '2f₁', v: 0.03, c: a },
    { l: '3f₁', v: 0.01, c: a },
    { l: '4f₁', v: 0.004, c: a },
    { l: '5f₁', v: 0.003, c: a },
  ];
  const gx = 600, gy = 258, gw = 200, gh = 280, base = gy + gh;
  text(ctx, 'SPEKTRUM (V)', gx - 70, 248, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
  bars.forEach((br, i) => {
    const bx = gx + i * 40 + 4;
    const hgt = br.v >= 0.5 ? gh * 0.8 * br.v : Math.max(4, gh * 0.8 * br.v * 6); // harmonikler görünür olsun diye x6
    const pulse = 0.88 + 0.12 * Math.sin(t * 2.2 + i);
    const g = ctx.createLinearGradient(0, base - hgt, 0, base);
    g.addColorStop(0, br.c); g.addColorStop(1, withAlpha(br.c, 0.3));
    roundRect(ctx, bx, base - hgt * pulse, 28, hgt * pulse, 5); ctx.fillStyle = g; ctx.fill();
    text(ctx, br.l, bx + 14, base + 20, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.7)', align: 'center' });
    text(ctx, br.v >= 0.5 ? '1,00' : `${(br.v * 1000).toFixed(0)}m`, bx + 14, base - hgt * pulse - 8, { size: 9.5, family: 'mono', weight: 600, color: br.c, align: 'center' });
  });
  D.line(ctx, gx - 8, base, gx + gw + 4, base, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  // hesap kutusu
  roundRect(ctx, 108, 494, 704, 240, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'THD = √(V₂² + V₃² + V₄² + …) / V₁', 132, 534, { size: 20, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, '= √(0,03² + 0,01²) / 1,00 = 0,0316', 132, 570, { size: 16, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.86)' });
  text(ctx, 'THD = %3,16', 132, 616, { size: 30, family: 'display', weight: 600, color: a });
  text(ctx, 'İkinci harmonik %3, üçüncü %1 → toplam %3,16', 132, 648, { size: 12.5, family: 'mono', color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'THD+N: bozulma + gürültü birlikte; SINAD = −20·log₁₀(THD+N)', 132, 688, { size: 12.5, family: 'mono', color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'Kırpılan tepe noktaları özellikle tek harmonikleri (3f, 5f) büyütür.', 132, 714, { size: 11.5, color: 'rgba(212,226,244,0.52)' });

  // Sağ: ENOB
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'THD+N → ETKİN BİT SAYISI (ENOB)', X.COL.i);
  X.readoutBox(ctx, 890, 244, 292, 92, 'THD+N = %0,1  →  SINAD', '60,0 dB', { accent: b, big: true });
  X.readoutBox(ctx, 1198, 244, 296, 92, 'ENOB = (SINAD − 1,76)/6,02', '9,67 bit', { accent: X.COL.i, big: true });
  // bit basamakları
  const rows = [['8 bit', 8], ['10 bit', 10], ['12 bit', 12], ['16 bit', 16]];
  text(ctx, 'BİT SAYISI → İDEAL SINAD', 890, 374, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
  rows.forEach(([l, n], i) => {
    const yy = 394 + i * 58;
    const sinad = 6.02 * n + 1.76;
    roundRect(ctx, 890, yy, 604, 44, 12); ctx.fillStyle = i === 2 ? withAlpha(b, 0.07) : 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, l, 908, yy + 28, { size: 13, family: 'mono', weight: 600, color: '#eef4fd' });
    roundRect(ctx, 1010, yy + 17, 340, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(1010, 0, 1350, 0); g.addColorStop(0, withAlpha(X.COL.i, 0.5)); g.addColorStop(1, X.COL.i);
    roundRect(ctx, 1010, yy + 17, 340 * clamp(sinad / 100, 0, 1), 12, 6); ctx.fillStyle = g; ctx.fill();
    text(ctx, `${X.fmtTr(sinad, 1)} dB`, 1478, yy + 28, { size: 13, family: 'mono', weight: 600, color: i === 2 ? b : X.COL.i, align: 'right' });
  });
  text(ctx, '6,02 dB ≈ 1 bit: her ek bit dinamik aralığı 6 dB artırır.', 890, 650, { size: 12, family: 'mono', weight: 600, color: b });
  text(ctx, 'ENOB, gerçek çeviricinin kaç bitlik ideal çeviriciye denk geldiğini söyler.', 890, 678, { size: 12, weight: 500, color: 'rgba(212,226,244,0.66)' });
  text(ctx, '60 dB SINAD → 9,67 bit; 16 bit için ≈ 98 dB gerekir.', 890, 710, { size: 12, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('CMRR, PSRR ve Toprak Döngüsü', 'Ortak mod 90 dB bastırılır; ama 1 A dönüş akımı 0,1 Ω’da 100 mV hum üretir.');

  // Sol: CMRR
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ORTAK MOD REDDİ — CMRR', b);
  // iki giriş + ortak gürültü
  const amp = X.opamp(ctx, 430, 388, 150, { minusTop: true, label: 'AMP' });
  // sinyal diferansiyel: + üst? minusTop true → minus üst, plus alt. Diferansiyel sinyal: + girişe +v/2, − girişe −v/2; ortak gürültü ikisine de aynı.
  circle(ctx, 150, amp.minusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2 });
  circle(ctx, 150, amp.plusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2 });
  text(ctx, '−v/2 + n', 150, amp.minusY - 34, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, '+v/2 + n', 150, amp.plusY + 44, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[172, amp.minusY], [amp.inMinus[0], amp.minusY]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[172, amp.plusY], [amp.inPlus[0], amp.plusY]], { color: X.COL.wire, lw: 2.4 });
  // ortak gürültü dalgası her iki hatta yayılıyor
  for (let i = 0; i < 4; i++) {
    const ph = mod(t * 0.6 + i / 4, 1);
    glowDot(ctx, lerp(176, amp.inMinus[0], ph), amp.minusY + Math.sin(ph * 14 + t * 4) * 5, 3.2, a, 10, Math.sin(Math.PI * ph) * 0.85);
    glowDot(ctx, lerp(176, amp.inPlus[0], ph), amp.plusY + Math.sin(ph * 14 + t * 4) * 5, 3.2, a, 10, Math.sin(Math.PI * ph) * 0.85);
  }
  wf(ctx, [[amp.out[0], amp.out[1]], [620, amp.cy]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, 'Vout', 634, amp.cy + 5, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  tag(ctx, 430, amp.yT - 28, 'ortak mod n her iki girişte eşit → çıkar', { color: b, bg: withAlpha(b, 0.08), border: withAlpha(b, 0.24), size: 10.5, weight: 600, align: 'center' });
  // CMRR açıklama
  roundRect(ctx, 108, 548, 664, 90, 14); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.22); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'CMRR = 20·log₁₀(Ad / Acm) = 90 dB', 130, 584, { size: 17, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'ortak mod yalnızca 31,6 ppm (0,0000316) oranında sızar', 130, 614, { size: 12.5, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.68)' });
  // PSRR
  roundRect(ctx, 108, 654, 664, 84, 14); ctx.fillStyle = 'rgba(255,255,255,0.032)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'PSRR = 80 dB', 130, 686, { size: 16, family: 'mono', weight: 600, color: b });
  text(ctx, '1 V besleme dalgalanması → girişe yansıyan 100 µV hata', 130, 712, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.68)' });

  // Sağ: toprak döngüsü
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 824, 186, 'TOPRAK DÖNGÜSÜ — 50 Hz HUMM', a);
  // sensör ve ADC blokları
  roundRect(ctx, 862, 262, 170, 96, 14); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.i, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'SENSÖR', 947, 296, { size: 13, family: 'mono', weight: 700, color: X.COL.i, align: 'center' });
  text(ctx, '0–10 mV', 947, 322, { size: 11.5, family: 'mono', color: X.COL.dim, align: 'center' });
  roundRect(ctx, 1248, 262, 170, 96, 14); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'ADC / AMP', 1333, 296, { size: 13, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'giriş', 1333, 322, { size: 11.5, family: 'mono', color: X.COL.dim, align: 'center' });
  // sinyal hattı
  wf(ctx, [[1032, 310], [1248, 310]], { color: X.COL.wire, lw: 2.6 });
  flow(ctx, [[1032, 310], [1248, 310]], t, { count: 3, speed: 75, color: X.COL.i, size: 3.2 });
  text(ctx, 'sinyal', 1140, 296, { size: 10.5, family: 'mono', color: X.COL.dim, align: 'center' });
  // toprak yolu + direnç
  wf(ctx, [[947, 358], [947, 470], [1090, 470]], { color: 'rgba(226,238,255,0.7)', lw: 2.6 });
  wf(ctx, [[1190, 470], [1333, 470], [1333, 358]], { color: 'rgba(226,238,255,0.7)', lw: 2.6 });
  X.resistor(ctx, 1140, 470, 90, { color: '#dbe7fb', active: 0.5 + 0.3 * Math.sin(t * 3) });
  text(ctx, 'Rgnd = 0,1 Ω', 1140, 440, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  X.ground(ctx, 1140, 528, { s: 0.66 });
  // döngü akımı 1 A 50Hz
  for (let i = 0; i < 8; i++) {
    const s = mod(i / 8 + t * 0.18 * Math.cos(t * 2.2), 1);
    const pts = [[947, 358], [947, 470], [1333, 470], [1333, 358], [1333, 310], [947, 310], [947, 358]];
    const [px, py] = X.pointAt(pts, s);
    glowDot(ctx, px, py, 3.6, a, 12, 0.3 + 0.65 * Math.abs(Math.cos(t * 2.2)));
  }
  tag(ctx, 1140, 402, 'dönüş akımı: 1 A @ 50 Hz', { color: a, bg: withAlpha(a, 0.08), border: withAlpha(a, 0.24), size: 11, weight: 600, align: 'center' });
  // hum dalgası + okumalar
  const hx = 866, hy = 556, hw = 300, hh = 110;
  roundRect(ctx, hx, hy, hw, hh, 12); ctx.fillStyle = 'rgba(5,11,20,0.88)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.25); ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(hx + 4, hy + 4, hw - 8, hh - 8); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 2.5 * u - t * 3.2), { x: hx + 8, y: hy + hh / 2, w: hw - 16, amp: 30, color: a, lw: 2.4, samples: 120, glow: 8 });
  ctx.restore();
  text(ctx, 'sinyale binen hum: 100 mV', hx + 12, hy + 20, { size: 10.5, family: 'mono', weight: 600, color: a });
  X.readoutBox(ctx, 1184, 554, 150, 56, 'Vhum = I·Rgnd', '100 mV', { accent: a });
  X.readoutBox(ctx, 1184, 618, 150, 56, 'SİNYAL', '10 mV', { accent: X.COL.i });
  // çözümler
  const fixes = ['Yıldız toprak (tek referans)', 'Diferansiyel ölçüm / Kelvin', 'İzolasyon (optik / trafo)', 'Toprak düzlemi + kısa dönüş'];
  fixes.forEach((f, i) => {
    const x = 866 + (i % 2) * 290, y = 682 + Math.floor(i / 2) * 34;
    tag(ctx, x, y + 12, '✓ ' + f, { color: X.COL.good, bg: withAlpha(X.COL.good, 0.07), border: withAlpha(X.COL.good, 0.22), size: 10.3, weight: 600 });
  });
}

export function renderCh10(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
