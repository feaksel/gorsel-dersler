// Bölüm 02 — Radarın Gözünden (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawWave, drawAircraft, pulseAlong, statCard, eqCard, bez, panelTitle } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function drawRadarAntenna(ctx, x, y, col, scale = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  D.line(ctx, -22, 48, 0, -18, { color: col, lw: 2.6 }); D.line(ctx, 22, 48, 0, -18, { color: col, lw: 2.6 });
  for (let k = 0; k < 3; k++) { D.line(ctx, -15 + k * 3, 26 - k * 14, 15 - k * 3, 26 - k * 14, { color: withAlpha(col, 0.7), lw: 1.5 }); }
  ctx.save(); ctx.translate(0, -24); ctx.rotate(-0.18 + Math.sin(t * 1.1) * 0.04);
  D.roundRect(ctx, -24, -13, 48, 24, 6); ctx.fillStyle = withAlpha(col, 0.2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
  D.line(ctx, 0, -13, 0, -22, { color: col, lw: 2.2 }); D.circle(ctx, 0, -24, 3.4, { fill: col });
  ctx.restore(); ctx.restore();
}

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Radar Denklemi: Gidiş-Dönüş', 'Yüz kilovatlık bir darbe, elli kilometreden −111 dBm’lik bir yankı olarak döner; gürültüyle yarışır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol üst: sahne
  const Gx = 70, Gy = 184, Gw = 900, Gh = 300;
  D.panel(ctx, Gx, Gy, Gw, Gh, { fill: 'rgba(8,14,26,0.76)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  panelTitle(ctx, Gx, Gy, 'GİDİŞ-DÖNÜŞ YOL · R = 50 km', amber, 'Pt 100 kW · G 30 dBi · σ 2 m²', Gw);
  const rx = Gx + 110, ry = Gy + 190, tx = Gx + 730, ty = Gy + 168;
  drawRadarAntenna(ctx, rx, ry, cyan, 1, t);
  D.text(ctx, 'RADAR', rx, ry + 74, { size: 10, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // hedef
  ctx.save(); ctx.translate(tx, ty + Math.sin(t * 1.3) * 3); ctx.rotate(-0.06);
  ctx.beginPath();
  ctx.moveTo(-32, 0); ctx.lineTo(-6, -5); ctx.lineTo(4, -5); ctx.lineTo(12, -17); ctx.lineTo(19, -17); ctx.lineTo(16, -5);
  ctx.lineTo(30, -4); ctx.lineTo(38, 0); ctx.lineTo(30, 4); ctx.lineTo(16, 5); ctx.lineTo(19, 17); ctx.lineTo(12, 17); ctx.lineTo(4, 5); ctx.lineTo(-6, 5); ctx.closePath();
  ctx.fillStyle = withAlpha('#eaf3ff', 0.9); ctx.fill();
  ctx.restore();
  D.text(ctx, 'HEDEF · σ = 2 m²', tx, ty + 44, { size: 10, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
  // giden dalga
  D.line(ctx, rx + 30, ry - 30, tx - 44, ty, { color: withAlpha(amber, 0.22), lw: 1.6, dash: [5, 5] });
  D.line(ctx, rx + 30, ry - 14, tx - 44, ty + 12, { color: withAlpha(cyan, 0.18), lw: 1.6, dash: [5, 5] });
  for (let i = 0; i < 12; i++) {
    const s = mod(t * 0.18 + i / 12, 1);
    const xx = lerp(rx + 34, tx - 48, s), yy = lerp(ry - 30, ty, s);
    D.glowDot(ctx, xx, yy, 2.6, amber, 10, 0.82 * Math.min(1, s * 8, (1 - s) * 7));
    const s2 = mod(t * 0.18 + i / 12 + 0.5, 1);
    if (s2 > 0.5) {
      const back = (s2 - 0.5) * 2;
      const bx = lerp(tx - 48, rx + 34, back), by = lerp(ty + 10, ry - 12, back);
      D.glowDot(ctx, bx, by, 1.7 + back * 1.2, cyan, 8, 0.5 * Math.min(1, back * 7, (1 - back) * 6) * (0.55 + 0.45 * (1 - back)));
    }
  }
  // dalga cepheleri
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.35 + k / 3, 1);
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.34;
    ctx.strokeStyle = amber; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(rx + 24, ry - 28, 18 + ph * 120, -0.45, 0.45); ctx.stroke(); ctx.restore();
  }
  D.tag(ctx, Gx + 390, Gy + 72, 'R⁻⁴ zayıflama: 2× menzil → −12 dB', { color: '#1d1203', bg: amber, size: 9.6, align: 'center', weight: 700 });
  // sağ üst: eşitlik ve sayılar
  const Ex = 996, Ey = 184, Ew = 534, Eh = 300;
  D.panel(ctx, Ex, Ey, Ew, Eh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.28), r: 18, alpha: al });
  D.text(ctx, 'ALINAN GÜÇ VE GÜRÜLTÜ', Ex + 20, Ey + 28, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  D.text(ctx, 'P_r = Pt·G²·λ²·σ / ((4π)³·R⁴·L)', Ex + 20, Ey + 60, { size: 15, family: 'mono', weight: 600, color: '#f2f7fe' });
  D.text(ctx, 'Pt 100 kW · G 30 dBi · f 10 GHz (λ 3 cm)', Ex + 20, Ey + 88, { size: 10.6, family: 'mono', color: 'rgba(214,228,247,0.66)' });
  D.text(ctx, 'σ 2 m² · R 50 km · L 3 dB', Ex + 20, Ey + 108, { size: 10.6, family: 'mono', color: 'rgba(214,228,247,0.66)' });
  D.line(ctx, Ex + 20, Ey + 124, Ex + Ew - 20, Ey + 124, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, 'Yankı gücü', Ex + 20, Ey + 152, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.6)' });
  D.text(ctx, '−111,4 dBm', Ex + 20, Ey + 182, { size: 26, family: 'display', weight: 600, color: cyan, ls: -0.6 });
  D.text(ctx, 'Gürültü (1 MHz, NF 3 dB)', Ex + 278, Ey + 152, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.6)' });
  D.text(ctx, '−111,0 dBm', Ex + 278, Ey + 182, { size: 23, family: 'display', weight: 600, color: violet, ls: -0.5 });
  D.panel(ctx, Ex + 20, Ey + 204, Ew - 40, 76, { fill: 'rgba(255,93,115,0.09)', stroke: withAlpha(red, 0.34), r: 12 });
  D.text(ctx, 'SNR = −111,4 − (−111,0) ≈ −0,4 dB', Ex + 36, Ey + 234, { size: 14, family: 'mono', weight: 600, color: '#ffb6c0' });
  D.text(ctx, 'Ham yankı gürültü tabanının altında → işleme kazancı şart', Ex + 36, Ey + 258, { size: 10, family: 'mono', color: 'rgba(236,244,254,0.72)' });

  // Alt: dört kuvvet kartı
  const cards = [
    { l: 'G² · ANTEN KAZANCI', v: '60 dB', s: 'Gidişte ve dönüşte aynı anten: kazancın karesi', c: cyan },
    { l: 'λ² · DALGA BOYU', v: '3 cm → −30,5 dB', s: 'Yüksek frekans daha küçük yankı üretir', c: amber },
    { l: 'σ · RADAR KESİTİ', v: '2 m² → 3,0 dBsm', s: 'Hedefin geometrisi ve yönelimi belirler', c: red },
    { l: 'R⁻⁴ · MENZİL', v: '50 km → −188 dB', s: 'İki yönlü zayıflamanın baskın terimi', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.18 + i * 0.1, 0.1);
    const x = 70 + i * 370, y = 504, w = 350, h = 158;
    statCard(ctx, x, y, w, h, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 22 });
    // mini canlı bar
    const bx = x + 26, by = y + 34, bw = w - 52;
    D.roundRect(ctx, bx, by, bw, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, bx, by, bw * (0.35 + 0.4 * Math.abs(Math.sin(t * 1.2 + i * 1.3))) * a2, 4, 2); ctx.fillStyle = withAlpha(cd.c, 0.8); ctx.fill();
  });

  // Alt şerit: işleme kazancı
  D.panel(ctx, 70, 682, 1460, 62, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(green, 0.26), r: 14, alpha: appear(u, 0.56, 0.1) });
  D.text(ctx, 'İşleme kazancı yolları:', 92, 709, { size: 10.4, family: 'mono', weight: 600, color: green, alpha: appear(u, 0.56, 0.1) });
  D.text(ctx, 'darbe sıkıştırma (B·τ)  ·  uzun gözlem / dar bant  ·  Doppler süzgeci  ·  uyumlu toplama', 268, 709, { size: 11.4, family: 'mono', color: 'rgba(230,239,251,0.82)', alpha: appear(u, 0.56, 0.1) });
  D.text(ctx, 'Amaç: zayıf yankıyı gürültü tabanının üzerine çıkarmak; güç bütçesi ile işleme birlikte tasarlanır.', 92, 731, { size: 9.8, family: 'mono', color: 'rgba(212,226,246,0.55)', alpha: appear(u, 0.56, 0.1) });
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('RCS: Hedefin Görünürlüğü', 'Radar kesit alanı bir yüzey ölçüsü değil, hedefin yöne bağlı “radar aynası” desenidir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: şekil kartları
  const shapes = [
    { t: 'KÜRE', f: 'σ = π·r²', v: 'r = 0,5 m → 0,79 m² (−1,1 dBsm)', d: 'Yönden bağımsız, kararlı dönüş', c: cyan },
    { t: 'DÜZ LEVHA', f: 'dik bakışta güçlü', v: 'yandan neredeyse görünmez', d: 'Açıya aşırı duyarlı parlak yansıma', c: amber },
    { t: 'KÖŞE REFLEKTÖRÜ', f: 'geri yansıtma', v: 'geniş açıda yüksek kesit', d: 'Gelen dalgayı kaynağına geri gönderir', c: green },
  ];
  shapes.forEach((s, i) => {
    const a2 = appear(u, 0.05 + i * 0.08, 0.09);
    const x = 70, y = 184 + i * 178, w = 520, h = 160;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(s.c, 0.28), r: 16, alpha: a2 });
    D.text(ctx, s.t, x + 20, y + 27, { size: 10.6, family: 'mono', weight: 600, color: s.c, ls: 0.9, alpha: a2 });
    D.text(ctx, s.f, x + 20, y + 56, { size: 15, family: 'mono', weight: 600, color: '#f2f7fe', alpha: a2 });
    D.text(ctx, s.v, x + 20, y + 82, { size: 11.4, family: 'mono', color: 'rgba(214,228,247,0.72)', alpha: a2 });
    D.text(ctx, s.d, x + 20, y + 134, { size: 10.6, family: 'mono', color: 'rgba(204,220,242,0.55)', alpha: a2 });
    // mini şekil animasyonu
    const cx = x + 420, cy = y + 78;
    if (i === 0) {
      D.circle(ctx, cx, cy, 34, { stroke: s.c, lw: 2, alpha: a2 });
      for (let k = 0; k < 3; k++) {
        const ph = mod(t * 0.5 + k / 3, 1);
        D.arrow(ctx, cx + 54 + ph * 32, cy, cx + 26, cy, { color: withAlpha(s.c, (1 - ph) * 0.7), lw: 1.6, head: 6 });
      }
    } else if (i === 1) {
      const ang = Math.sin(t * 0.8) * 0.7;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      D.line(ctx, -48, 0, 48, 0, { color: s.c, lw: 4 });
      ctx.restore();
      D.arrow(ctx, cx + 58, cy - 26, cx + 52, cy - 22, { color: withAlpha(s.c, 0.6 + 0.3 * Math.cos(ang)), lw: 1.6, head: 6 });
    } else {
      ctx.save(); ctx.translate(cx, cy);
      D.polygon(ctx, [[-30, -24], [30, -24], [0, 26]], { fill: withAlpha(s.c, 0.12), stroke: s.c, lw: 2, alpha: a2 });
      D.line(ctx, -30, -24, 0, 26, { color: withAlpha(s.c, 0.5), lw: 1.4 });
      D.line(ctx, 30, -24, 0, 26, { color: withAlpha(s.c, 0.5), lw: 1.4 });
      const ph = mod(t * 0.45, 1);
      D.arrow(ctx, cx - 70 + ph * 40, cy - 10, cx - 32, cy - 10, { color: withAlpha(green, 0.7), lw: 1.8, head: 7 });
      ctx.restore();
    }
  });

  // Sağ: dönen uçak + kutupsal RCS deseni
  const Px = 624, Py = 184, Pw = 906, Ph = 456;
  D.panel(ctx, Px, Py, Pw, Ph, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'BAKIŞ AÇISINA GÖRE RCS DESENİ (öğretici model)', Px + 22, Py + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  const cx = Px + 330, cy = Py + 246, Rm = 152;
  // kutupsal ızgara
  for (let k = 1; k <= 3; k++) D.circle(ctx, cx, cy, (Rm * k) / 3, { stroke: 'rgba(255,255,255,0.07)', lw: 1 });
  for (let a = 0; a < 180; a += 30) {
    const rad = (a * Math.PI) / 180;
    D.line(ctx, cx - Math.cos(rad) * Rm, cy - Math.sin(rad) * Rm, cx + Math.cos(rad) * Rm, cy + Math.sin(rad) * Rm, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  }
  const aspect = t * 0.35;
  // desen: burun/kuyruk lobları + yan loblar
  const rcsAt = (ang) => {
    const nose = Math.pow(Math.abs(Math.cos(ang)), 12) * 0.95;
    const tail = Math.pow(Math.abs(Math.cos(ang)), 22) * 0.5;
    const side = Math.pow(Math.abs(Math.sin(ang)), 4) * 0.42;
    const lobe = 0.16 + 0.12 * Math.pow(Math.abs(Math.cos(2 * ang + 0.6)), 6);
    return clamp(0.14 + nose * (0.45 + 0.45 * Math.sign(Math.cos(ang)) * 0.5 + 0.3) + side + tail + lobe, 0.08, 1.08);
  };
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(aspect);
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const a = (i / 180) * TAU;
    const rr = Rm * rcsAt(a) * (0.82 + 0.03 * Math.sin(t * 1.4 + i * 0.2));
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = withAlpha(red, 0.12); ctx.fill();
  ctx.strokeStyle = withAlpha(red, 0.86); ctx.lineWidth = 2.2; ctx.shadowColor = red; ctx.shadowBlur = 10; ctx.stroke();
  // uçak silueti
  ctx.rotate(-aspect);
  drawAircraft(ctx, 0, 0, 0.9, '#eaf3ff', { fillA: 0.24, alpha: 0.95 });
  ctx.restore();
  // dönen bakış çizgisi (radardan hedefe)
  const dir = aspect;
  const bx = cx + Math.cos(dir) * Rm * rcsAt(dir + Math.PI), by = cy + Math.sin(dir) * Rm * rcsAt(dir + Math.PI);
  D.line(ctx, cx, cy, cx + Math.cos(dir) * Rm * 1.15, cy + Math.sin(dir) * Rm * 1.15, { color: withAlpha(cyan, 0.55), lw: 1.5, dash: [5, 4] });
  D.glowDot(ctx, bx, by, 3.5, amber, 12, 0.9);
  D.tag(ctx, cx, cy - Rm - 30, `bakış açısı ${fmtDeg((aspect * 180 / Math.PI) % 360)}°`, { color: cyan, bg: 'rgba(8,14,26,0.86)', border: withAlpha(cyan, 0.3), size: 9.4, align: 'center' });
  // Sağ bilgi kartları
  const sx = Px + 610, sy = Py + 62, sw = Pw - 636;
  D.text(ctx, 'ANLIK OKUMA', sx, sy, { size: 9.6, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.8 });
  const curRcs = rcsAt(dir + Math.PI);
  D.text(ctx, `${(-30 + curRcs * 38).toFixed(1)} dBsm`, sx, sy + 42, { size: 34, family: 'display', weight: 600, color: red, ls: -0.8 });
  D.text(ctx, `≈ ${(0.001 * 10 ** (curRcs * 3.8)).toFixed(2)} m² (göreli)`, sx, sy + 64, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.62)' });
  D.line(ctx, sx, sy + 84, sx + sw, sy + 84, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, 'NEDEN TEK SAYI DEĞİL?', sx, sy + 108, { size: 9.4, family: 'mono', weight: 600, color: amber, ls: 0.7 });
  D.paragraph(ctx, 'Aynı uçak burnuyla bakıldığında güçlü, yandan bakıldığında farklı bir kesit verir. Kanat, gövde ve kuyruk yansımaları girişim yaparak loblar oluşturur. Bu yüzden RCS bir aralık ve açı deseni olarak raporlanır.', sx, sy + 132, sw, { size: 11.4, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.5, maxLines: 8 });
  D.text(ctx, 'dBsm = 10·log₁₀(σ / 1 m²)', sx, Py + Ph - 32, { size: 11.2, family: 'mono', weight: 600, color: cyan });

  // Alt şerit: RCS örnek merdiveni
  D.panel(ctx, 70, 658, 1460, 86, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.24), r: 14, alpha: appear(u, 0.3, 0.1) });
  const ladder = [
    ['0,01 m²', '−20 dBsm', 'küçük insansız hava aracı sınıfı (örnek)', red],
    ['0,1 m²', '−10 dBsm', 'küçük hedef / kuş sürüsü mertebesi', amber],
    ['1 m²', '0 dBsm', 'temel referans: 1 metrekare', cyan],
    ['10 m²', '+10 dBsm', 'yolcu uçağı / küçük tekne mertebesi', green],
  ];
  ladder.forEach(([v, db, s, c], i) => {
    const x = 94 + i * 358;
    D.text(ctx, v, x, 690, { size: 16, family: 'display', weight: 600, color: c });
    D.text(ctx, db, x + 74, 690, { size: 10.6, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x, 718, { size: 9.4, family: 'mono', color: 'rgba(204,220,242,0.58)', maxWidth: 336 });
  });
  function fmtDeg(d) { return String(Math.round(d)).padStart(3, '0'); }
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Karıştırma Denklemi', 'Tek yönlü karıştırma yolu ile iki yönlü yankı arasındaki oran: J/S ve bant genişliği cezası.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: geometri
  const Gx = 70, Gy = 184, Gw = 780, Gh = 312;
  D.panel(ctx, Gx, Gy, Gw, Gh, { fill: 'rgba(8,14,26,0.76)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  panelTitle(ctx, Gx, Gy, 'KENDİNİ KORUMA GEOMETRİSİ · R = 30 km', amber, 'Pt 100 kW · Pj 10 W', Gw);
  const rx = Gx + 96, ry = Gy + 208, tx = Gx + 640, ty = Gy + 190;
  drawRadarAntenna(ctx, rx, ry, cyan, 1, t);
  D.text(ctx, 'RADAR', rx, ry + 74, { size: 10, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // hedef uçak + jammer yanında
  ctx.save(); ctx.translate(tx, ty + Math.sin(t * 1.4) * 3); ctx.rotate(-0.05);
  ctx.beginPath();
  ctx.moveTo(-34, 0); ctx.lineTo(-6, -5); ctx.lineTo(4, -5); ctx.lineTo(12, -17); ctx.lineTo(19, -17); ctx.lineTo(16, -5); ctx.lineTo(30, -4); ctx.lineTo(38, 0); ctx.lineTo(30, 4); ctx.lineTo(16, 5); ctx.lineTo(19, 17); ctx.lineTo(12, 17); ctx.lineTo(4, 5); ctx.lineTo(-6, 5); ctx.closePath();
  ctx.fillStyle = withAlpha('#eaf3ff', 0.9); ctx.fill();
  ctx.restore();
  // jammer anteni (uçak altında)
  D.circle(ctx, tx - 8, ty + 38, 9, { fill: withAlpha(amber, 0.2), stroke: amber, lw: 2 });
  D.line(ctx, tx - 8, ty + 38, tx - 8, ty + 56, { color: amber, lw: 2 });
  D.text(ctx, 'KARIŞTIRICI', tx - 4, ty + 78, { size: 9.4, family: 'mono', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'σ = 2 m²', tx + 4, ty - 28, { size: 9.8, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
  // yankı yolu (çift yön) + karıştırma yolu (tek yön)
  D.line(ctx, rx + 28, ry - 30, tx - 44, ty - 4, { color: withAlpha(cyan, 0.22), lw: 1.4, dash: [5, 5] });
  D.line(ctx, tx - 20, ty + 44, rx + 22, ry - 6, { color: withAlpha(amber, 0.24), lw: 1.4, dash: [4, 5] });
  for (let i = 0; i < 8; i++) {
    const s = mod(t * 0.24 + i / 8, 1);
    D.glowDot(ctx, lerp(rx + 30, tx - 46, s), lerp(ry - 30, ty - 4, s), 2.5, cyan, 9, 0.75 * Math.min(1, s * 8, (1 - s) * 7));
    const back = mod(t * 0.24 + i / 8, 1);
    D.glowDot(ctx, lerp(tx - 46, rx + 30, back), lerp(ty, ry - 12, back), 1.8, withAlpha(cyan, 0.6), 7, 0.4 * Math.min(1, back * 7, (1 - back) * 5));
    const s2 = mod(t * 0.38 + i / 8 + 0.2, 1);
    D.glowDot(ctx, lerp(tx - 18, rx + 24, s2), lerp(ty + 44, ry - 6, s2), 2.7, amber, 10, 0.85 * Math.min(1, s2 * 8, (1 - s2) * 6));
  }
  D.tag(ctx, Gx + 360, Gy + 80, 'yankı: 2 yön · 1/R⁴', { color: cyan, bg: 'rgba(8,14,26,0.86)', border: withAlpha(cyan, 0.3), size: 9.2, align: 'center' });
  D.tag(ctx, Gx + 300, Gy + 248, 'karıştırma: 1 yön · 1/R²', { color: '#1d1203', bg: amber, size: 9.2, align: 'center', weight: 700 });

  // Sağ üst: denklem + örnek
  const Ex = 876, Ey = 184, Ew = 654, Eh = 312;
  D.panel(ctx, Ex, Ey, Ew, Eh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.3), r: 18, alpha: al });
  D.text(ctx, 'KARIŞTIRMA ORANI · J/S', Ex + 22, Ey + 28, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  D.text(ctx, 'J/S = (Pj·Gj / Pt·Gt) · (4π·R² / σ) · (Br/Bj)', Ex + 22, Ey + 60, { size: 15.5, family: 'mono', weight: 600, color: '#f2f7fe' });
  const stepRows = [
    ['Güç-kazanç oranı', 'PjGj / PtGt = 100 / 10⁸ = −60,0 dB', amber],
    ['Menzil & hedef', '4π·(30 km)² / 2 m² = +97,5 dB', cyan],
    ['Bant oranı', 'Br / Bj = 1 MHz / 1 MHz = 0,0 dB', violet],
  ];
  stepRows.forEach(([l, v, c], i) => {
    const yy = Ey + 106 + i * 44;
    D.roundRect(ctx, Ex + 22, yy - 22, Ew - 44, 34, 9); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill();
    D.text(ctx, l, Ex + 36, yy, { size: 10, family: 'mono', color: 'rgba(212,226,246,0.62)' });
    D.text(ctx, v, Ex + Ew - 36, yy, { size: 11.4, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  D.text(ctx, 'J/S (L = 3 dB kayıp dahil)', Ex + 22, Ey + 244, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(212,226,246,0.65)' });
  D.text(ctx, '+40,5 dB', Ex + 22, Ey + 286, { size: 36, family: 'display', weight: 600, color: red, ls: -0.8 });
  D.tag(ctx, Ex + Ew - 24, Ey + 268, 'KARIŞTIRMA BASKIN', { color: '#2a0a0f', bg: red, size: 10, align: 'right', weight: 700 });

  // Alt: güç karşılaştırma + bant genişliği
  const Bx = 70, By = 520, Bw = 860, Bh = 214;
  D.panel(ctx, Bx, By, Bw, Bh, { fill: 'rgba(8,14,26,0.76)', stroke: 'rgba(255,255,255,0.1)', r: 16, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'RADAR GİRİŞİNDE GÜÇ · S vs J (30 km)', Bx + 20, By + 26, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const sBarW = 480, bx0 = Bx + 150;
  [['Yankı S', -102.5, cyan, '−102,5 dBm'], ['Karıştırma J', -62.0, amber, '−62,0 dBm']].forEach(([l, v, c, txt], i) => {
    const yy = By + 64 + i * 58;
    D.text(ctx, l, Bx + 24, yy + 18, { size: 10.4, family: 'mono', weight: 600, color: c });
    D.roundRect(ctx, bx0, yy, sBarW, 26, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const frac = clamp((v + 130) / 70, 0.05, 1) * (0.9 + 0.1 * Math.abs(Math.sin(t * 1.8 + i)));
    D.roundRect(ctx, bx0, yy, sBarW * frac, 26, 7); ctx.fillStyle = withAlpha(c, 0.75); ctx.fill();
    D.text(ctx, txt, bx0 + sBarW + 16, yy + 18, { size: 11.4, family: 'mono', weight: 600, color: c });
  });
  D.text(ctx, 'J, S’den 40,5 dB daha güçlü: gürültü tabanı yükselir, hedef maskelenir.', Bx + 24, By + 186, { size: 10.6, family: 'mono', color: 'rgba(232,241,253,0.8)' });

  const Cx = 954, Cy = 520, Cw = 576, Ch = 214;
  D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(8,14,26,0.76)', stroke: 'rgba(255,255,255,0.1)', r: 16, alpha: appear(u, 0.26, 0.1) });
  D.text(ctx, 'BANT GENİŞLİĞİ CEZASI (Br / Bj)', Cx + 20, Cy + 26, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const spotW = 96, barX = Cx + 24, barY = Cy + 66;
  const isWide = Math.sin(t * 0.45) > -0.2;
  const bjFrac = isWide ? 1 : 0.16 + 0.05 * Math.sin(t * 2.4);
  const jx1 = barX, jx2 = barX + 300;
  D.roundRect(ctx, jx1, barY, jx2 - jx1, 28, 7); ctx.fillStyle = withAlpha(amber, 0.18); ctx.fill();
  D.roundRect(ctx, jx1, barY, (jx2 - jx1) * bjFrac, 28, 7); ctx.fillStyle = withAlpha(amber, 0.58); ctx.fill();
  ctx.strokeStyle = withAlpha(cyan, 0.9); ctx.lineWidth = 2; ctx.strokeRect(jx1 + 30, barY - 5, 24, 38);
  D.text(ctx, 'Br', jx1 + 42, barY - 14, { size: 9, family: 'mono', weight: 600, color: cyan, align: 'center' });
  D.text(ctx, 'Bj', jx1 + 150, barY + 18, { size: 9.4, family: 'mono', weight: 600, color: amber, align: 'center' });
  D.text(ctx, isWide ? 'Baraj: Bj = 100 MHz → Br/Bj = −20 dB' : 'Nokta: Bj ≈ Br → Br/Bj = 0 dB', Cx + 24, Cy + 126, { size: 11, family: 'mono', weight: 600, color: isWide ? amber : cyan });
  D.text(ctx, 'Karıştırıcı gücü geniş banda yayılırsa alıcı bandına düşen pay küçülür.', Cx + 24, Cy + 152, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)', maxWidth: Cw - 48 });
  D.text(ctx, 'Aynı toplam güç: nokta karıştırma daha yoğun, baraj daha geniş ama zayıf.', Cx + 24, Cy + 176, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)', maxWidth: Cw - 48 });
  void spotW; void green;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Yakma Menzili ve Menzil Avantajı', 'J/S uzakta yüksek, yakında düşer: eşiğin altına indiği nokta yakma menzilidir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: J/S – menzil eğrisi
  const Cx = 70, Cy = 184, Cw = 900, Ch = 402;
  D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'J/S – MENZİL · kendini koruma (σ 5 m², Pj 1 W, Gj 6 dBi)', Cx + 22, Cy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const gx = Cx + 76, gy = Cy + 58, gw = Cw - 112, gh = Ch - 120;
  const xLo = 0, xHi = 2.1, yLo = -20, yHi = 60; // log10 km, dB
  const X = (lk) => gx + ((clamp(lk, xLo, xHi) - xLo) / (xHi - xLo)) * gw;
  const Y = (db) => gy + gh - ((clamp(db, yLo, yHi) - yLo) / (yHi - yLo)) * gh;
  const K = 10 ** 0.3, PtG = 1e5 * 1e3, sig = 5, PjGj = 1 * 10 ** 0.6, Rbt = Math.sqrt(K * sig * PtG / (4 * Math.PI * PjGj)); // m
  const jsAt = (Rkm) => 10 * Math.log10(4 * Math.PI * PjGj * (Rkm * 1000) ** 2 / (PtG * sig));
  for (let db = -20; db <= 60; db += 20) {
    D.line(ctx, gx, Y(db), gx + gw, Y(db), { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.text(ctx, `${db}`, gx - 10, Y(db), { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right', baseline: 'middle' });
  }
  [0, 0.5, 1, 1.5, 2].forEach((lk) => {
    const xx = X(lk);
    D.line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    const lab = lk === 0 ? '1 km' : lk === 0.5 ? '3,2 km' : lk === 1 ? '10 km' : lk === 1.5 ? '32 km' : '100 km';
    D.text(ctx, lab, xx, gy + gh + 18, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
  });
  D.text(ctx, 'J/S (dB)', gx, gy - 10, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  D.text(ctx, 'menzil (log)', gx + gw, gy + gh + 34, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  // eşik altı / üstü gölge
  const yReq = Y(3);
  ctx.save(); ctx.fillStyle = withAlpha(accentSafe(red), 0.07); ctx.fillRect(gx, gy, gw, yReq - gy); ctx.restore();
  D.line(ctx, gx, yReq, gx + gw, yReq, { color: withAlpha(amber, 0.85), lw: 1.6, dash: [6, 5] });
  D.tag(ctx, gx + gw - 12, yReq - 15, 'eşik J/S = +3 dB', { color: '#ffe4c2', bg: 'rgba(40,24,8,0.9)', border: withAlpha(amber, 0.35), size: 9.4, align: 'right' });
  // eğri
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const lk = xLo + (i / 160) * (xHi - xLo);
    const db = jsAt(10 ** lk);
    const xx = X(lk), yy = Y(db);
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = red; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = red; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // yakma noktası
  const rbtLog = Math.log10(Rbt / 1000);
  const bx = X(rbtLog), by = Y(3);
  D.line(ctx, bx, gy, bx, gy + gh, { color: withAlpha(green, 0.55), lw: 1.5, dash: [5, 4] });
  D.glowDot(ctx, bx, by, 5, green, 14, 0.9 + 0.1 * Math.sin(t * 4));
  D.tag(ctx, bx + 14, Math.max(gy + 24, by - 26), `R_bt = ${(Rbt / 1000).toFixed(2)} km`, { color: '#07130c', bg: green, size: 10, weight: 700 });
  // canlı tarama noktası
  const scanLk = D.mod(t * 0.16, 1) * xHi;
  const scanDb = jsAt(10 ** scanLk);
  D.glowDot(ctx, X(scanLk), Y(scanDb), 3, '#ffffff', 10, 0.55);
  // hedef yaklaşma animasyonu (eğri üzerinde mermer)
  const approach = mod(t * 0.05, 1);
  const appLk = xHi - approach * (xHi - 0.15);
  const appDb = jsAt(10 ** appLk);
  D.circle(ctx, X(appLk), Y(appDb), 8, { stroke: withAlpha('#ffffff', 0.5), lw: 1.5 });
  D.text(ctx, `R ≈ ${(10 ** appLk).toFixed(10 ** appLk < 10 ? 1 : 0)} km`, X(appLk) + 12, Y(appDb) + 22, { size: 9, family: 'mono', color: 'rgba(236,244,254,0.7)' });

  // Sağ üst: PPI & animasyon
  const Px = 996, Py = 184, Pw = 534, Ph = 250;
  D.panel(ctx, Px, Py, Pw, Ph, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 18, alpha: al });
  D.text(ctx, 'YAKMA İÇİNDE / DIŞINDA HEDEF', Px + 20, Py + 25, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.9 });
  const radarX = Px + 86, radarY = Py + 146;
  drawRadarAntenna(ctx, radarX, radarY, cyan, 0.72, t);
  D.circle(ctx, radarX, radarY - 18, 54, { stroke: withAlpha(green, 0.45), lw: 1.4, dash: [4, 4] });
  D.circle(ctx, radarX, radarY - 18, 100, { stroke: withAlpha(red, 0.26), lw: 1.2, dash: [3, 6] });
  D.text(ctx, 'R_bt', radarX, radarY + 62, { size: 8.8, family: 'mono', weight: 600, color: green, align: 'center' });
  const targetDist = 176 - mod(t * 0.12, 1) * 128; // px (dıştan içe yaklaşır)
  const tx2 = radarX + targetDist * 0.94, ty2 = radarY - 18 - targetDist * 0.34;
  const inside = targetDist < 54;
  drawAircraft(ctx, tx2, ty2, 0.42, inside ? green : '#ffd7dd', { alpha: inside ? 1 : 0.55, rot: -0.1 });
  D.text(ctx, inside ? 'HEDEF GÖRÜNÜR' : 'MASKELİ', tx2 + 4, ty2 - 24, { size: 9.4, family: 'mono', weight: 600, color: inside ? green : red, align: 'center' });
  D.text(ctx, `R ≈ ${(3 + (targetDist / 176) * 32).toFixed(1)} km`, tx2 + 4, ty2 + 26, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.66)', align: 'center' });
  // sağ açıklama
  D.paragraph(ctx, 'Hedef yaklaştıkça radar yankısı R⁻⁴ hızıyla büyür, karıştırma yalnızca R⁻² ile zayıflar. J/S eşiğin altına düşünce radar hedefi yeniden görür: yakma.', Px + 232, Py + 68, 282, { size: 11.2, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.5, maxLines: 6 });
  D.tag(ctx, Px + Pw - 20, Py + 220, 'R_bt ∝ √(1 / Pj)  ·  Pj ×4 → R_bt ÷2', { color: amber, bg: 'rgba(8,14,26,0.86)', border: withAlpha(amber, 0.3), size: 8.8, align: 'right' });

  // Sağ alt + alt: ölçekleme kartları
  const cards = [
    { l: 'MENZİL KURALI', v: '2× menzil → +6 dB', s: 'Kendini koruma: J/S ∝ R²', c: cyan },
    { l: 'KARIŞTIRICI GÜCÜ', v: '4× güç → R_bt ÷2', s: 'R_bt ∝ Pj^(−1/2)', c: amber },
    { l: 'EŞİK ETKİSİ', v: '+10 dB tolerans → ×3,2 R_bt', s: 'İşleme kazancı yakma menzilini büyütür', c: green },
    { l: 'RCS ETKİSİ', v: 'σ ÷4 → R_bt ÷2', s: 'Düşük kesit + karıştırma birleşir', c: red },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.25 + i * 0.1, 0.1);
    const x = 70 + i * 370, y = 604, w = 350, h = 140;
    statCard(ctx, x, y, w, h, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 19 });
  });
  // sağ boşluk: formül kartı (4. satırın üstünde)
  const Fx = 996, Fy = 450, Fw = 534, Fh = 138;
  eqCard(ctx, Fx, Fy, Fw, Fh, { title: 'YAKMA MENZİLİ (KENDİNİ KORUMA)', eq: 'R_bt = √[ K·σ·Pt·G / (4π·Pj·Gj) ]', lines: ['K = 10^(eşik/10) = 10^0,3 ≈ 2', 'Örnek: Pt 100 kW, G 30 dBi, σ 5 m², Pj 1 W, Gj 6 dBi'], result: 'R_bt ≈ 4,47 km', color: green, alpha: appear(u, 0.4, 0.1) });
  D.text(ctx, 'Yakma menzili sabit bir doğa yasası değil, radarın tolere ettiği J/S eşiğine bağlıdır.', 70, 770, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  function accentSafe(c) { return c; }
  void violet; void drawPpi; void drawWave; void pulseAlong; void bez;
}

export function renderCh02(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
