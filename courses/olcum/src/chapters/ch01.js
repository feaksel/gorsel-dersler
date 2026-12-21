// Bölüm 01 — Sinyal Kaynakları ve Yük (4 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function resistor(ctx, x, y, w, label, o = {}) {
  const { color = A, vertical = false, value = '' } = o;
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  if (!vertical) {
    ctx.moveTo(x, y); ctx.lineTo(x + 8, y);
    for (let i = 0; i < 6; i++) ctx.lineTo(x + 14 + i * 8, y + (i % 2 ? -9 : 9));
    ctx.lineTo(x + 62, y); ctx.lineTo(x + w, y);
  } else {
    ctx.moveTo(x, y); ctx.lineTo(x, y + 8);
    for (let i = 0; i < 6; i++) ctx.lineTo(x + (i % 2 ? -9 : 9), y + 14 + i * 8);
    ctx.lineTo(x, y + 62); ctx.lineTo(x, y + w);
  }
  ctx.stroke();
  ctx.restore();
  if (label) text(ctx, label, vertical ? x + 20 : x + w / 2, vertical ? y + 30 : y - 16, { size: 11.5, family: 'mono', weight: 600, color: '#e9f2fd', align: vertical ? 'left' : 'center' });
  if (value) text(ctx, value, vertical ? x + 20 : x + w / 2, vertical ? y + 48 : y + 30, { size: 10, family: 'mono', weight: 500, color: withAlpha(color, 0.9), align: vertical ? 'left' : 'center' });
}

function knob(ctx, x, y, r, angle, label, color = A) {
  circle(ctx, x, y, r, { fill: 'rgba(13,21,36,0.95)', stroke: 'rgba(255,255,255,0.22)', lw: 1.4 });
  circle(ctx, x, y, r * 0.72, { stroke: withAlpha(color, 0.25), lw: 1 });
  line(ctx, x, y, x + Math.cos(angle) * r * 0.62, y + Math.sin(angle) * r * 0.62, { color, lw: 2.4 });
  text(ctx, label, x, y + r + 16, { size: 8.6, family: 'mono', weight: 600, color: 'rgba(206,226,246,0.55)', align: 'center', ls: 0.6 });
}

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Dalga Üreteci: VG ve AWG', 'Fonksiyon üreteci standart dalgaları; arbitrer üreteç ise örneklenmiş belleği DAC ve süzgeçle analog dalgaya çevirir.');

  // Sol: fonksiyon üreteci paneli
  panel(ctx, 90, 222, 520, 430, { r: 18, fill: 'rgba(9,15,27,0.9)', stroke: 'rgba(255,255,255,0.13)', lw: 1.4, shadow: true });
  text(ctx, 'FONKSİYON ÜRETEÇİ · VG', 112, 250, { size: 11, family: 'mono', weight: 700, color: A, ls: 1.1 });
  text(ctx, 'CH1', 588, 250, { size: 10, family: 'mono', weight: 600, color: G, align: 'right' });
  const sc = H.screen(ctx, 112, 264, 476, 214, { label: 'ÇIKIŞ', sub: '1.000 kHz · SINÜS', color: B, cols: 10, rows: 8 });
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 3 - t * 0.42)) * 0.68, { color: A, lw: 2.8, amp: sc.h * 0.36 });
  // canlı imleç
  const cur = mod(t * 0.42, 1);
  const cy = sc.y + sc.h / 2 - Math.sin(TAU * (cur * 3)) * 0.68 * sc.h * 0.36;
  glowDot(ctx, sc.x + cur * sc.w, cy, 3.6, B, 14, 0.9);
  // panel okumaları
  H.readout(ctx, 112, 492, 150, 62, 'FREKANS', '1.000 kHz', { color: A, size: 15 });
  H.readout(ctx, 270, 492, 150, 62, 'GENLİK', '2.00 Vpp', { color: B, size: 15 });
  H.readout(ctx, 428, 492, 160, 62, 'OFSET', '+0.50 V', { color: G, size: 15 });
  knob(ctx, 152, 602, 24, -0.8 + 0.08 * Math.sin(t * 0.7), 'FREKANS');
  knob(ctx, 228, 602, 24, 0.4 + 0.08 * Math.sin(t * 0.9 + 1), 'GENLİK');
  knob(ctx, 304, 602, 24, -1.9 + 0.06 * Math.sin(t * 0.6 + 2), 'OFSET');
  // dalga şekli seçim düğmeleri
  const kinds = ['SİNÜS', 'KARE', 'ÜÇGEN'];
  kinds.forEach((k, i) => {
    const bx = 358 + i * 76, by = 586;
    const active = i === 0;
    roundRect(ctx, bx, by, 68, 28, 7); ctx.fillStyle = active ? withAlpha(A, 0.18) : 'rgba(255,255,255,0.045)'; ctx.fill();
    ctx.strokeStyle = active ? withAlpha(A, 0.55) : 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, bx + 34, by + 18, { size: 9, family: 'mono', weight: 600, color: active ? A : 'rgba(214,230,248,0.6)', align: 'center' });
  });
  // BNC çıkışı + canlı sinyal
  circle(ctx, 560, 618, 12, { fill: 'rgba(12,20,34,0.9)', stroke: withAlpha(B, 0.6), lw: 2 });
  circle(ctx, 560, 618, 4, { fill: A });
  line(ctx, 572, 618, 618, 618, { color: withAlpha(B, 0.5), lw: 2 });
  text(ctx, '50 Ω', 594, 606, { size: 9, family: 'mono', color: B, align: 'center' });

  // Sağ üst: arşiv fotoğrafı
  H.photo(ctx, 'img/history/hp200a.webp', 640, 222, 320, 172, {
    badge: '1939 · İLK HP ÜRÜNÜ', caption: 'HP 200A ses osilatörü', credit: 'Colin · CC BY-SA 2.0', t, accent: A,
  });

  // Sağ üst yan: AWG örnekleme paneli
  const aw = H.screen(ctx, 990, 222, 520, 250, { label: 'ARBİTRER DALGA ÜRETECİ (AWG)', sub: '1 GSa/s · 10 MHz → 100 örnek/çevrim', color: G });
  H.trace(ctx, aw, (x) => Math.sin(TAU * (x * 2 - t * 0.3)) * 0.68, { color: withAlpha(B, 0.55), lw: 1.8, amp: aw.h * 0.34 });
  for (let i = 0; i < 44; i++) {
    const x = (i + 0.5) / 44;
    const v = Math.sin(TAU * (x * 2 - t * 0.3)) * 0.68;
    const px = aw.x + x * aw.w, py = aw.y + aw.h / 2 - v * aw.h * 0.34;
    const live = Math.abs(mod(t * 0.25, 1) - x) < 0.05;
    circle(ctx, px, py, live ? 4.2 : 2.4, { fill: live ? A : withAlpha(G, 0.85) });
  }
  // DAC basamak örneği (küçük)
  text(ctx, 'bellek → DAC → yeniden yapılandırma süzgeci → 50 Ω', aw.x + 10, aw.y + aw.h - 10, { size: 9.3, family: 'mono', color: 'rgba(206,226,246,0.6)' });

  // Sağ alt: üç dalga şekli + örnekleme formülü
  const cards = [
    { x: 640, l: 'SİNÜS', fn: (x) => Math.sin(TAU * (x * 2 - t * 0.35)), c: A },
    { x: 936, l: 'KARE', fn: (x) => Math.tanh(Math.sin(TAU * (x * 2 - t * 0.35)) * 6), c: B },
    { x: 1232, l: 'ÜÇGEN', fn: (x) => (2 / Math.PI) * Math.asin(Math.sin(TAU * (x * 2 - t * 0.35))), c: V },
  ];
  cards.forEach((c) => {
    const cx = c.x, cy0 = 410, cw = 278, chh = 118;
    panel(ctx, cx, cy0, cw, chh, { r: 12, fill: 'rgba(9,15,27,0.78)', stroke: 'rgba(255,255,255,0.1)', lw: 1.2 });
    text(ctx, c.l, cx + 14, cy0 + 20, { size: 10, family: 'mono', weight: 700, color: c.c, ls: 1 });
    const r = { x: cx + 12, y: cy0 + 28, w: cw - 24, h: chh - 38 };
    H.trace(ctx, r, c.fn, { color: c.c, lw: 2.2, amp: r.h * 0.36, glow: 8 });
  });
  H.readout(ctx, 640, 542, 278, 108, 'ÖRNEKLEME SAATİ', '1 GSa/s', { color: G, sub: '1 ns örnek aralığı · 10 bit', size: 22 });
  H.readout(ctx, 936, 542, 278, 108, 'ÖRNEK / ÇEVRİM', '100', { color: A, sub: '10 MHz ÷ 1 GSa/s × 1000', size: 22 });
  H.readout(ctx, 1232, 542, 278, 108, 'YENİDEN YAPILANDIRMA', '50 MHz', { color: B, sub: 'anti-imaging süzgeci sınırı', size: 22 });
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('50 Ohm Dünyası', 'Kaynak, hat ve yük aynı 50 ohm olduğunda gerilim yarıya bölünür, yansıma sıfırlanır. dBm hesapları bu ortak empedansta anlam kazanır.');

  // Sol: empedans bölücü devresi
  panel(ctx, 90, 222, 660, 300, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'EŞLEŞMİŞ KAYNAK – HAT – YÜK', 112, 250, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  // kaynak dairesi
  const sx = 190, sy = 380;
  circle(ctx, sx, sy, 44, { fill: 'rgba(11,19,33,0.95)', stroke: withAlpha(A, 0.65), lw: 2 });
  // sinüs simgesi
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const x = sx - 26 + (i / 40) * 52; const y = sy - Math.sin((i / 40) * TAU + t * 2.2) * 13; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.strokeStyle = A; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  text(ctx, '2,0 Vpp', sx, sy + 68, { size: 12, family: 'mono', weight: 700, color: A, align: 'center' });
  text(ctx, 'açık devre', sx, sy + 84, { size: 9, family: 'mono', color: 'rgba(206,226,246,0.5)', align: 'center' });
  // üst tel + kaynak direnci
  line(ctx, sx, sy - 44, sx, 300, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  line(ctx, sx, 300, 258, 300, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  resistor(ctx, 258, 300, 96, 'Rs = 50 Ω', { color: A });
  line(ctx, 354, 300, 610, 300, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  // yük direnci (dikey)
  line(ctx, 610, 300, 610, 330, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  resistor(ctx, 610, 330, 96, 'RL = 50 Ω', { color: B, vertical: true });
  line(ctx, 610, 426, 610, 490, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  // alt dönüş teli
  line(ctx, 610, 490, sx, 490, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  line(ctx, sx, 490, sx, sy + 44, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  // akım noktaları
  const loop = (s) => {
    const pts = [[sx, 424], [sx, 490], [610, 490], [610, 476]];
    if (s < 0.25) return [lerp(sx, sx, 0), lerp(424, 490, s / 0.25)];
    if (s < 0.75) return [lerp(sx, 610, (s - 0.25) / 0.5), 490];
    if (s < 0.82) return [610, lerp(490, 426, (s - 0.75) / 0.07)];
    return [lerp(610, 230, (s - 0.82) / 0.18), 300];
  };
  for (let i = 0; i < 8; i++) {
    const s = mod(t * 0.18 + i / 8, 1);
    const [px, py] = loop(s);
    glowDot(ctx, px, py, 3.2, withAlpha(G, 0.9), 10, 0.8 * Math.sin(Math.PI * s) + 0.15);
  }
  // VL ölçüm etiketi
  H.chip(ctx, 528, 458, 'VL = 1,00 Vpp', { color: B });

  // Sağ üst: osiloskop ekranı
  const sc = H.screen(ctx, 790, 222, 720, 274, { label: 'OSİLOSKOP · CH1', sub: '2 V/div · 1 ms/div · 50 Ω', color: B });
  // eşleşmiş iz (1 Vpp → 0.5 amp) ve 75Ω (1.2 Vpp)
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 2.5 - t * 0.32)) * 0.5, { color: B, lw: 2.8, amp: sc.h * 0.42, glow: 12 });
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 2.5 - t * 0.32)) * 0.6, { color: withAlpha(A, 0.8), lw: 1.8, amp: sc.h * 0.42, glow: 6, dash: [6, 5] });
  text(ctx, '50 Ω yük: 1,00 Vpp', sc.x + 12, sc.y + 18, { size: 10, family: 'mono', weight: 600, color: B });
  text(ctx, '75 Ω yük: 1,20 Vpp', sc.x + 12, sc.y + 36, { size: 10, family: 'mono', weight: 600, color: A });

  // Sağ alt okumalar
  H.readout(ctx, 790, 512, 170, 76, 'Γ (75 Ω)', '0,20', { color: A, sub: '(75−50)/(75+50)', size: 20 });
  H.readout(ctx, 972, 512, 170, 76, 'VSWR', '1,50', { color: B, sub: '(1+|Γ|)/(1−|Γ|)', size: 20 });
  H.readout(ctx, 1154, 512, 170, 76, 'GERİ DÖNÜŞ', '13,98 dB', { color: G, sub: '−20·log|Γ|', size: 18 });
  H.readout(ctx, 1336, 512, 174, 76, 'YÜK AKIMI', '12,0 mA', { color: V, sub: '1,2 Vpp / 2 / 50 Ω', size: 18 });

  // Alt: dBm dönüşüm şeridi
  panel(ctx, 90, 540, 660, 128, { r: 14, fill: 'rgba(9,15,27,0.82)', stroke: 'rgba(255,255,255,0.1)', lw: 1.1 });
  text(ctx, '50 Ω ÜZERİNDE GÜÇ', 112, 566, { size: 10, family: 'mono', weight: 700, color: A, ls: 1 });
  H.readout(ctx, 112, 580, 190, 72, '0 dBm', '223,6 mVrms', { color: B, sub: '√(1 mW × 50 Ω)', size: 15 });
  H.readout(ctx, 316, 580, 190, 72, '1 Vrms', '+13,0 dBm', { color: A, sub: '20 mW · 1²/50', size: 15 });
  H.readout(ctx, 520, 580, 208, 72, '75 Ω’DA 1 Vpp SİNÜS', '1,67 mW', { color: G, sub: 'Vrms = 0,354 V · Vrms²/75', size: 16 });
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Yükleme Etkisi ve Tampon', 'Ölçü aleti devreye bağlandığında onu değiştirir. Yüksek giriş direnci ve düşük çıkış direnci taşıyan tampon bu yükü ayırır.');

  // Sol: doğrudan bağlantı
  panel(ctx, 90, 222, 660, 330, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(R, 0.3), lw: 1.4 });
  text(ctx, 'DOĞRUDAN BAĞLANTI', 114, 252, { size: 11, family: 'mono', weight: 700, color: R, ls: 1.1 });
  text(ctx, 'R_out = 10 kΩ  ·  R_L = 10 kΩ', 114, 276, { size: 11, family: 'mono', color: 'rgba(212,230,248,0.65)' });
  const drawDivider = (x0, y0, rs, rl, color, vout, err, liveJitter = 0) => {
    line(ctx, x0, y0, x0, y0 + 128, { color: 'rgba(220,236,252,0.45)', lw: 2 });
    line(ctx, x0, y0 + 128, x0 + 30, y0 + 128, { color: 'rgba(220,236,252,0.45)', lw: 2 });
    resistor(ctx, x0 + 30, y0 + 128, 92, rs.l, { color });
    line(ctx, x0 + 178, y0 + 128, x0 + 230, y0 + 128, { color: 'rgba(220,236,252,0.45)', lw: 2 });
    line(ctx, x0 + 230, y0 + 128, x0 + 230, y0 + 156, { color: 'rgba(220,236,252,0.45)', lw: 2 });
    resistor(ctx, x0 + 230, y0 + 156, 84, rl.l, { color, vertical: true });
    line(ctx, x0 + 230, y0 + 240, x0 + 230, y0 + 302, { color: 'rgba(220,236,252,0.45)', lw: 2 });
    line(ctx, x0 + 230, y0 + 302, x0, y0 + 302, { color: 'rgba(220,236,252,0.45)', lw: 2 });
    line(ctx, x0, y0 + 302, x0, y0 + 128, { color: 'rgba(220,236,252,0.45)', lw: 2 });
    // kaynak gerilimi etiketi
    text(ctx, '5,000 V', x0 - 10, y0 + 76, { size: 14, family: 'mono', weight: 700, color: A, align: 'right' });
    text(ctx, 'açık devre', x0 - 10, y0 + 92, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.5)', align: 'right' });
    // akan akım noktaları
    const pts = [[x0, y0 + 128], [x0 + 30, y0 + 128], [x0 + 122, y0 + 128], [x0 + 178, y0 + 128], [x0 + 230, y0 + 270], [x0 + 120, y0 + 302], [x0, y0 + 302]];
    const segLens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const tot = segLens.reduce((a, b) => a + b, 0);
    for (let k = 0; k < 10; k++) {
      let d = mod(t * 60 + (k / 10) * tot, tot);
      for (let i = 0; i < segLens.length; i++) {
        if (d <= segLens[i]) {
          const s = d / segLens[i];
          const px = lerp(pts[i][0], pts[i + 1][0], s), py = lerp(pts[i][1], pts[i + 1][1], s);
          circle(ctx, px, py, 2.8, { fill: withAlpha(color, 0.78) });
          break;
        }
        d -= segLens[i];
      }
    }
    // çıkış okuma + hata
    H.readout(ctx, x0 + 300, y0 + 132, 210, 86, 'YÜK GERİLİMİ', vout, { color, sub: `hata %${err}`, size: 22 });
  };
  drawDivider(136, 288, { l: 'R_out = 10 kΩ' }, { l: 'R_L = 10 kΩ' }, R, '2,500 V', '−50,0');

  // Sağ: tampon ile
  panel(ctx, 830, 222, 680, 330, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(G, 0.3), lw: 1.4 });
  text(ctx, 'TAMPON (BUFFER) İLE', 854, 252, { size: 11, family: 'mono', weight: 700, color: G, ls: 1.1 });
  text(ctx, 'R_in = 1 MΩ  ·  R_out = 10 Ω  ·  kazanç ≈ 1', 854, 276, { size: 11, family: 'mono', color: 'rgba(212,230,248,0.65)' });
  // kaynak + gerilim bölücü + tampon üçgeni + yük
  const sx0 = 880, sy0 = 410;
  circle(ctx, sx0, sy0, 26, { fill: 'rgba(11,19,33,0.95)', stroke: withAlpha(A, 0.6), lw: 1.8 });
  text(ctx, '5 V', sx0, sy0 + 5, { size: 11, family: 'mono', weight: 700, color: A, align: 'center' });
  line(ctx, sx0 + 26, sy0, 942, sy0, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  resistor(ctx, 942, sy0, 62, '', { color: A });
  text(ctx, '10 kΩ', 973, sy0 - 16, { size: 9.6, family: 'mono', color: 'rgba(224,236,250,0.7)', align: 'center' });
  line(ctx, 1004, sy0, 1072, sy0, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  // tampon üçgeni
  ctx.save(); ctx.beginPath(); ctx.moveTo(1072, sy0 - 38); ctx.lineTo(1072, sy0 + 38); ctx.lineTo(1146, sy0); ctx.closePath();
  ctx.fillStyle = 'rgba(10,24,30,0.95)'; ctx.fill(); ctx.strokeStyle = G; ctx.lineWidth = 2.4; ctx.shadowColor = G; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore();
  text(ctx, 'BUF', 1096, sy0 + 5, { size: 12, family: 'mono', weight: 700, color: G, align: 'center' });
  text(ctx, 'R_in = 1 MΩ', 1108, sy0 - 58, { size: 9.6, family: 'mono', color: withAlpha(G, 0.85), align: 'center' });
  // geri besleme hattı (çıkıştan girişe)
  ctx.save(); ctx.strokeStyle = withAlpha(G, 0.4); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(1150, sy0); ctx.lineTo(1194, sy0); ctx.lineTo(1194, sy0 - 66); ctx.lineTo(1120, sy0 - 66); ctx.lineTo(1120, sy0 - 38); ctx.stroke(); ctx.restore();
  line(ctx, 1146, sy0, 1246, sy0, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  resistor(ctx, 1246, sy0, 66, '', { color: B });
  text(ctx, '10 Ω', 1279, sy0 - 16, { size: 9.6, family: 'mono', color: 'rgba(224,236,250,0.7)', align: 'center' });
  line(ctx, 1312, sy0, 1384, sy0, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  resistor(ctx, 1384, sy0 - 36, 74, '10 kΩ yük', { color: B, vertical: true });
  line(ctx, 1384, sy0 + 62, 1384, sy0 + 100, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  line(ctx, 1384, sy0 + 100, sx0, sy0 + 100, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  line(ctx, sx0, sy0 + 100, sx0, sy0 + 26, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  // tampon akım noktaları
  for (let i = 0; i < 6; i++) {
    const s = mod(t * 0.25 + i / 6, 1);
    const px = lerp(1312, 1384, s);
    glowDot(ctx, px, sy0, 2.8, B, 8, Math.sin(s * Math.PI) * 0.7);
  }
  H.readout(ctx, 1148, 472, 180, 76, 'TAMPON ÇIKIŞI', '4,950 V', { color: G, sub: 'hata −%1,0', size: 19 });
  H.readout(ctx, 1338, 472, 148, 76, 'YÜKTE', '4,945 V', { color: B, sub: 'hata −%1,1', size: 19 });
  text(ctx, 'Kaynaktan çekilen: 5 μA · yükte: 0,495 mA', 880, 528, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)' });

  // Alt karşılaştırma barı
  panel(ctx, 90, 574, 1420, 94, { r: 14, fill: 'rgba(9,15,27,0.8)', stroke: 'rgba(255,255,255,0.1)', lw: 1.1 });
  const rows = [
    { l: 'DOĞRUDAN · 2,500 V', pct: 50, c: R },
    { l: 'TAMPON · 4,950 V', pct: 99, c: G },
    { l: 'İDEAL · 5,000 V', pct: 100, c: A },
  ];
  rows.forEach((r, i) => {
    const y = 592 + i * 24;
    text(ctx, r.l, 112, y + 12, { size: 10.5, family: 'mono', weight: 600, color: r.c });
    roundRect(ctx, 330, y + 2, 780, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const w = (780 * r.pct) / 100 * (0.985 + 0.015 * Math.sin(t * 2 + i));
    roundRect(ctx, 330, y + 2, w, 12, 6); ctx.fillStyle = withAlpha(r.c, 0.82); ctx.fill();
    text(ctx, `%${r.pct.toLocaleString('tr-TR')}`, 1128, y + 12, { size: 10.5, family: 'mono', weight: 700, color: r.c });
  });
  text(ctx, 'V_L = V_oc × R_L / (R_out + R_L)', 1282, 622, { size: 12, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.72)', align: 'right' });
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Yansıma ve Sonlandırma', 'Hat sonu 50 ohm değilse darbe geri yansır. Γ = (ZL − Z0)/(ZL + Z0) yansımanın hem işaretini hem büyüklüğünü belirler.');

  // Sol: iletim hattı ve giden/dönen darbe
  panel(ctx, 90, 222, 680, 330, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'İLETİM HATTI · Z0 = 50 Ω', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const ly = 384;
  line(ctx, 150, ly, 640, ly, { color: 'rgba(200,224,248,0.55)', lw: 3 });
  // koaksiyel gölge
  line(ctx, 150, ly + 12, 640, ly + 12, { color: withAlpha(B, 0.22), lw: 8 });
  // kaynak
  circle(ctx, 132, ly, 30, { fill: 'rgba(11,19,33,0.95)', stroke: withAlpha(A, 0.6), lw: 2 });
  text(ctx, 'VS', 132, ly + 5, { size: 12, family: 'mono', weight: 700, color: A, align: 'center' });
  text(ctx, 'Rs 50 Ω', 132, ly + 54, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.58)', align: 'center' });
  // yük (75 Ω)
  resistor(ctx, 640, ly - 34, 68, '', { color: B, vertical: true });
  line(ctx, 653, ly, 653, ly - 34, { color: 'rgba(200,224,248,0.55)', lw: 2 });
  line(ctx, 653, ly + 28, 653, ly + 46, { color: 'rgba(200,224,248,0.55)', lw: 2 });
  text(ctx, 'ZL = 75 Ω', 740, ly + 6, { size: 12, family: 'mono', weight: 700, color: B, align: 'right' });
  text(ctx, 'Γ = +0,20', 740, ly + 24, { size: 10, family: 'mono', color: A, align: 'right' });
  // giden darbe (amber) ve yansıyan darbe (cyan)
  const per = 3.2;
  const tau = mod(t, per) / per;
  const xg = lerp(160, 632, clamp(tau * 2, 0, 1));
  const showG = tau < 0.5;
  if (showG) {
    ctx.save(); ctx.strokeStyle = A; ctx.lineWidth = 3; ctx.shadowColor = A; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(xg - 60, ly); ctx.lineTo(xg - 20, ly); ctx.lineTo(xg - 20, ly - 34); ctx.lineTo(xg, ly - 34); ctx.lineTo(xg, ly); ctx.lineTo(xg + 40, ly); ctx.stroke(); ctx.restore();
    text(ctx, 'giden 1,00 V', xg, ly - 52, { size: 9.8, family: 'mono', weight: 600, color: A, align: 'center' });
  }
  const tauR = clamp((tau - 0.5) * 2, 0, 1);
  if (tau > 0.5) {
    const xr = lerp(632, 160, tauR);
    ctx.save(); ctx.strokeStyle = B; ctx.lineWidth = 2.6; ctx.shadowColor = B; ctx.shadowBlur = 12;
    const a = 26 * 0.2 + 5;
    ctx.beginPath(); ctx.moveTo(xr - 50, ly); ctx.lineTo(xr - 20, ly); ctx.lineTo(xr - 20, ly - a); ctx.lineTo(xr, ly - a); ctx.lineTo(xr, ly); ctx.lineTo(xr + 30, ly); ctx.stroke(); ctx.restore();
    text(ctx, 'yansıyan 0,20 V', xr, ly + 62, { size: 9.8, family: 'mono', weight: 600, color: B, align: 'center' });
  }
  // hat üzerinde sürekli akan noktalar
  for (let i = 0; i < 6; i++) {
    const s = mod(t * 0.35 + i / 6, 1);
    glowDot(ctx, 160 + s * 470, ly, 2.6, withAlpha(A, 0.6), 8, Math.sin(s * Math.PI) * 0.7);
  }
  text(ctx, 'açık devre Γ = +1,00', 114, 500, { size: 10, family: 'mono', color: 'rgba(214,230,248,0.58)' });
  text(ctx, 'kısa devre Γ = −1,00', 114, 520, { size: 10, family: 'mono', color: 'rgba(214,230,248,0.58)' });
  text(ctx, 'uyumlu 50 Ω Γ = 0', 114, 540, { size: 10, family: 'mono', color: 'rgba(214,230,248,0.58)' });

  // Sağ: osiloskop ekranı
  const sc = H.screen(ctx, 810, 222, 700, 264, { label: 'OSİLOSKOP · KAYNAK UCU', sub: '0,5 V/div · 5 ns/div', color: B });
  // basamak yanıtı: ilk basamak + yansıma basamağı
  H.trace(ctx, sc, (x) => {
    const tt = x * 10;
    let v = tt < 2.6 ? 0 : 0.5;
    if (tt > 5.0) v += 0.5 * 0.2;
    if (tt > 8.0) v += 0.5 * 0.2 * 0.2;
    return -v + 0.25;
  }, { color: A, lw: 2.6, amp: sc.h * 0.62, glow: 12 });
  line(ctx, sc.x + sc.w * 0.26, sc.y, sc.x + sc.w * 0.26, sc.y + sc.h, { color: withAlpha(B, 0.4), lw: 1, dash: [4, 4] });
  text(ctx, 'yansıma +0,20 V', sc.x + sc.w * 0.56, sc.y + 22, { size: 10, family: 'mono', weight: 600, color: B });
  text(ctx, 'gelen basamak', sc.x + sc.w * 0.1, sc.y + 22, { size: 10, family: 'mono', weight: 600, color: A });
  text(ctx, '0,20 V × 0,20 = 0,04 V (ikinci yansıma)', sc.x + 12, sc.y + sc.h - 12, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)' });

  // Alt okuma kartları: yansıma katsayısı tablosu
  const cards = [
    { l: 'Γ = (ZL−Z0)/(ZL+Z0)', v: '0,20', s: '75 Ω yük · VSWR 1,50', c: A },
    { l: 'GERİ DÖNÜŞ KAYBI', v: '13,98 dB', s: '−20·log₁₀|Γ|', c: B },
    { l: 'YÜK GERİLİMİ', v: '1,20 Vpp', s: '2,0 × 75/(50+75)', c: G },
    { l: 'YANSIMA GÜCÜ', v: '%4,0', s: '|Γ|² = 0,04 → −14 dB', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 572, 340, 96, c.l, c.v, { color: c.c, sub: c.s, size: 21 }));
}

export function renderCh01(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
