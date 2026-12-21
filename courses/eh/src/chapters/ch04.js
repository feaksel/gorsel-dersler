// Bölüm 04 — Aldatma ve DRFM (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawPulseTrain, drawWave, drawBlock, pulseAlong, statCard, eqCard, panelTitle, photo, drawAircraft } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Range Gate Pull-Off (RGPO)', 'Önce kapının içinde doğ, sonra gecikmeyi yavaşça artır: radar kapısı sahte yankının peşinden sürüklenir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: A-scope
  const Ax = 70, Ay = 184, Aw = 960, Ah = 356;
  D.panel(ctx, Ax, Ay, Aw, Ah, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'A-SCOPE · GERÇEK ECHO + GECİKMELİ KOPYA', Ax + 22, Ay + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const gx = Ax + 52, gy = Ay + 62, gw = Aw - 94, gh = 194, base = gy + gh;
  const cx = Ax + 520;
  const zoom = 2.6; // km yarı-genişlik
  const X = (dkm) => cx + (dkm / zoom) * (gw / 2);
  D.line(ctx, gx, base, gx + gw, base, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  for (let i = 0; i <= 4; i++) {
    const xx = gx + (i / 4) * gw;
    D.text(ctx, `${(60 + (i - 2) * 1.3).toFixed(1)}`, xx, base + 17, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'center' });
  }
  D.text(ctx, 'menzil (km) · zoom', gx + gw, base + 33, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'right' });
  // gürültü
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const uu = i / 180;
    const yy = base - (4 + 6 * Math.abs(Math.sin(uu * 43 + t * 3.2)) + 7 * rand(i * 2.2 + Math.floor(t * 8) * 0.3));
    if (i === 0) ctx.moveTo(gx + uu * gw, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.strokeStyle = withAlpha(violet, 0.45); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  // RGPO döngüsü: offset başta 0 → 2.2 km
  const cyc = mod(t / 8, 1);
  const sweep = mod(t * 0.11, 1);
  const offsetKm = cyc < 0.12 ? 0 : ease.inOutCubic(clamp((cyc - 0.12) / 0.78, 0, 1)) * 2.25;
  const gateKm = offsetKm * clamp((cyc - 0.16) / 0.55, 0.06, 0.96);
  // kapı penceresi
  const gateX = X(gateKm), halfW = 46;
  ctx.fillStyle = withAlpha(cyan, 0.10); ctx.fillRect(gateX - halfW, gy, halfW * 2, gh);
  D.line(ctx, gateX - halfW, gy, gateX - halfW, base, { color: withAlpha(cyan, 0.6), lw: 1.4, dash: [4, 4] });
  D.line(ctx, gateX + halfW, gy, gateX + halfW, base, { color: withAlpha(cyan, 0.6), lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'MENZİL KAPISI', gateX, gy - 8, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // echo çizimi
  const drawEcho = (x, amp, col, label, dashed = false) => {
    const h = amp * gh;
    const gg = ctx.createLinearGradient(0, base - h, 0, base);
    gg.addColorStop(0, withAlpha(col, 0.9)); gg.addColorStop(1, withAlpha(col, 0.12));
    ctx.save(); if (dashed) ctx.setLineDash([4, 4]);
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.moveTo(x - 14, base);
    ctx.quadraticCurveTo(x - 3, base - h * 0.55, x, base - h);
    ctx.quadraticCurveTo(x + 3, base - h * 0.55, x + 14, base);
    ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
    D.text(ctx, label, x, base - h - 10, { size: 9.2, family: 'mono', weight: 600, color: col, align: 'center' });
  };
  drawEcho(X(0), 0.5, green, 'GERÇEK');
  const ghostX = X(offsetKm * 0.55);
  if (offsetKm > 0.15) drawEcho(ghostX, 0.28, violet, '', true);
  drawEcho(X(offsetKm), 0.68 + 0.05 * Math.sin(t * 4), amber, `DRFM KOPYASI · ΔR ${offsetKm.toFixed(2)} km`);
  // kapı takip çizgisi üzerinde hareket
  D.line(ctx, X(0), base + 6, gateX, base + 6, { color: withAlpha(cyan, 0.6), lw: 2 });
  D.text(ctx, `kapı hatası ${(gateKm * 1000).toFixed(0)} m`, (X(0) + gateX) / 2, base + 22, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // alt bilgi
  D.text(ctx, `Δτ = 2·ΔR/c = ${(2 * offsetKm * 1000 / 299.792458).toFixed(2)} µs   ·   gecikme kademeli artıyor`, Ax + 22, Ay + Ah - 18, { size: 10.6, family: 'mono', color: 'rgba(214,228,247,0.7)' });
  // Sağ: aşama kartları
  const steps = [
    { l: '1 · YAKALA', s: 'Kopya ilk darbeyi hemen yanında tekrarlar; kapı içinde kalır.', c: green },
    { l: '2 · SÜRÜKLE', s: 'Gecikme yavaşça artırılır; kopya genliği gerçek yankıdan güçlü tutulur.', c: amber },
    { l: '3 · KOPAR', s: 'Gerçek hedef kapı dışında kalır; radar sahte menzili izler.', c: red },
  ];
  steps.forEach((st, i) => {
    const a2 = appear(u, 0.08 + i * 0.1, 0.1);
    const x = 1054, y = 184 + i * 118, w = 476, h = 106;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(st.c, 0.3), r: 15, alpha: a2 });
    D.text(ctx, st.l, x + 18, y + 30, { size: 11, family: 'mono', weight: 600, color: st.c, ls: 0.8 });
    D.paragraph(ctx, st.s, x + 18, y + 56, w - 36, { size: 11.2, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.45, maxLines: 2, alpha: a2 });
    D.circle(ctx, x + w - 28, y + 28, 6, { fill: withAlpha(st.c, 0.35), stroke: st.c, lw: 1.5 });
  });
  // alt sağ: range-time mini
  D.panel(ctx, 1054, 544, 476, 172, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 16, alpha: appear(u, 0.35, 0.1) });
  D.text(ctx, 'RANGE–TIME: İZ AYRILIYOR', 1074, 572, { size: 9.8, family: 'mono', weight: 600, color: cyan, ls: 0.8 });
  const tx0 = 1094, ty0 = 590, tw = 410, th = 104;
  const X2 = (d) => tx0 + ((d + 2.6) / 5.2) * tw;
  D.line(ctx, X2(0), ty0, X2(0), ty0 + th, { color: D.withAlpha(green, 0.75), lw: 2 });
  // eğri: t' boyunca offset
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const pp = i / 60;
    const cc = mod(pp * 8 / 8, 1);
    const off = cc < 0.12 ? 0 : ease.inOutCubic(clamp((cc - 0.12) / 0.78, 0, 1)) * 2.25;
    const xx = X2(off), yy = ty0 + th - pp * th;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = amber; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.restore();
  const nowY = ty0 + th - cyc * th;
  D.line(ctx, tx0, nowY, tx0 + tw, nowY, { color: 'rgba(255,255,255,0.2)', lw: 1 });
  D.glowDot(ctx, X2(gateKm), nowY, 3.4, cyan, 10, 0.95);
  D.glowDot(ctx, X2(offsetKm), nowY, 3.8, amber, 12, 0.95);
  void sweep; void panelTitle;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Velocity Gate ve Açı Aldatma', 'Hız kapısı Doppler kaymasıyla, açı kapısı faz/genlik karşılaştırmasıyla yanıltılır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: Doppler spektrumu & hız kapısı
  const Dx = 70, Dy = 184, Dw = 780, Dh = 320;
  D.panel(ctx, Dx, Dy, Dw, Dh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DOPPLER SPEKTRUMU · HIZ KAPISI (VGPO)', Dx + 22, Dy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const gx = Dx + 46, gy = Dy + 62, gw = Dw - 80, gh = 186, base = gy + gh;
  D.line(ctx, gx, base, gx + gw, base, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  D.text(ctx, 'Doppler frekansı (Hz) →', gx + gw, base + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  const trueF = 0.36;
  const cyc = mod(t / 7, 1);
  const vgOff = cyc < 0.12 ? 0 : ease.inOutCubic(clamp((cyc - 0.12) / 0.8, 0, 1)) * 0.36;
  const drawPeak = (f, amp, col, w = 18, label = '', dashed = false) => {
    const x = gx + f * gw, h = amp * gh;
    const gg = ctx.createLinearGradient(0, base - h, 0, base);
    gg.addColorStop(0, withAlpha(col, 0.9)); gg.addColorStop(1, withAlpha(col, 0.1));
    ctx.save(); if (dashed) ctx.setLineDash([4, 4]);
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.moveTo(x - w, base); ctx.quadraticCurveTo(x - 3, base - h * 0.55, x, base - h); ctx.quadraticCurveTo(x + 3, base - h * 0.55, x + w, base); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
    if (label) D.text(ctx, label, x, base - h - 10, { size: 9.2, family: 'mono', weight: 600, color: col, align: 'center' });
  };
  // gürültü
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 150; i++) { const uu = i / 150; const yy = base - (4 + 5 * Math.abs(Math.sin(uu * 37 + t * 3)) + 6 * rand(i * 2.1 + Math.floor(t * 8) * 0.3)); if (i === 0) ctx.moveTo(gx + uu * gw, yy); else ctx.lineTo(gx + uu * gw, yy); }
  ctx.strokeStyle = withAlpha(violet, 0.42); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  drawPeak(trueF, 0.52, green, 18, 'GERÇEK HEDEF');
  drawPeak(clamp(trueF + vgOff, 0.05, 0.95), 0.7 + 0.05 * Math.sin(t * 4), amber, 19, 'DRFM KOPYASI');
  // hız kapısı
  const gateF = trueF + vgOff * clamp((cyc - 0.16) / 0.55, 0.08, 0.96);
  const gateX = gx + gateF * gw;
  ctx.fillStyle = withAlpha(cyan, 0.09); ctx.fillRect(gateX - 34, gy, 68, gh);
  D.line(ctx, gateX - 34, gy, gateX - 34, base, { color: withAlpha(cyan, 0.55), lw: 1.3, dash: [4, 4] });
  D.line(ctx, gateX + 34, gy, gateX + 34, base, { color: withAlpha(cyan, 0.55), lw: 1.3, dash: [4, 4] });
  D.text(ctx, 'hız kapısı', gateX, gy + 16, { size: 9, family: 'mono', weight: 600, color: cyan, align: 'center' });
  D.text(ctx, `Δf_D = ${(vgOff * 1400).toFixed(0)} Hz kayma`, Dx + 22, Dy + Dh - 18, { size: 10.6, family: 'mono', color: 'rgba(214,228,247,0.7)' });

  // Sağ: açı hatası eğrisi (monopulse)
  const Ex = 876, Ey = 184, Ew = 654, Eh = 320;
  D.panel(ctx, Ex, Ey, Ew, Eh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'AÇI HATASI EĞRİSİ · MONOPULSE vs ALDATMA', Ex + 22, Ey + 27, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const ax = Ex + 54, ay = Ey + 62, aw = Ew - 94, ah = 178, midY = ay + ah / 2;
  D.line(ctx, ax, midY, ax + aw, midY, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.line(ctx, ax + aw / 2, ay, ax + aw / 2, ay + ah, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.text(ctx, 'açı hatası (θ)', ax + aw, ay + ah + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'fark / toplam', ax, ay - 8, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  // S eğrisi (gerçek)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const uu = (i / 90) * 2 - 1;
    const v = Math.tanh(uu * 4.5) * (0.6 + 0.35 * Math.abs(uu));
    const xx = ax + (i / 90) * aw;
    const yy = midY - clamp(v, -1, 1) * ah * 0.44;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = green; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
  // kaydırılmış sahte eğri
  const shift = 0.18 * (0.5 + 0.5 * Math.sin(t * 0.7));
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const uu = (i / 90) * 2 - 1 - shift;
    const v = Math.tanh(uu * 4.5) * (0.6 + 0.35 * Math.abs(uu));
    const xx = ax + (i / 90) * aw;
    const yy = midY - clamp(v, -1, 1) * ah * 0.44;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = amber; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.restore();
  // sıfır geçişi
  D.glowDot(ctx, ax + aw / 2, midY, 4.5, green, 12, 0.95);
  D.text(ctx, 'gerçek sıfır', ax + aw / 2 + 10, midY - 12, { size: 9, family: 'mono', weight: 600, color: green });
  const shiftedZero = ax + aw / 2 + shift * (aw / 2);
  D.glowDot(ctx, shiftedZero, midY, 3.6, amber, 10, 0.75 + 0.25 * Math.sin(t * 3));
  D.text(ctx, 'aldatılmış sıfır', shiftedZero + 8, midY + 24, { size: 9, family: 'mono', weight: 600, color: amber });
  D.text(ctx, 'Monopulse tek darbede açıyı ölçer; basit genlik aldatması zorlanır, koherent kopya hâlâ risk.', Ex + 22, Ey + Eh - 18, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.68)', maxWidth: Ew - 44 });

  // Alt: üç teknik kartı
  const cards = [
    { l: 'RGPO · MENZİL', v: 'Δτ kademeli artar', s: 'Menzil kapısı en güçlü yankıyı izler', c: red, k: 0 },
    { l: 'VGPO · HIZ', v: 'Δf_D kademeli kayar', s: 'Hız kapısı Doppler tepeciğini takip eder', c: violet, k: 1 },
    { l: 'AGPO · AÇI', v: 'faz / genlik bozulur', s: 'Monopulse fark kanalı sıfırı kaydırılmaya çalışılır', c: amber, k: 2 },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.22 + i * 0.09, 0.1);
    const x = 70 + i * 496, y = 540, w = 476, h = 176;
    statCard(ctx, x, y, w, h, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 19 });
    // mini canlı animasyon
    const ix = x + 26, iy = y + 40, iw = w - 52;
    D.line(ctx, ix, iy + 26, ix + iw, iy + 26, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    if (cd.k === 0) { const p = mod(t * 0.5, 1); D.circle(ctx, ix + 40, iy + 26, 5, { fill: green }); D.circle(ctx, ix + 40 + p * (iw - 80), iy + 26, 6, { stroke: red, lw: 2 }); D.arrow(ctx, ix + 40, iy + 26, ix + 40 + p * (iw - 80), iy + 26, { color: withAlpha(red, 0.4), lw: 1.3, head: 5 }); }
    else if (cd.k === 1) { const p = mod(t * 0.45, 1); D.circle(ctx, ix + 50, iy + 26, 4.5, { fill: green }); D.circle(ctx, ix + 50 + p * (iw - 100), iy + 26, 5, { stroke: violet, lw: 2 }); D.text(ctx, 'f', ix + 50, iy + 12, { size: 8, family: 'mono', color: green }); D.text(ctx, 'f+δ', ix + 50 + p * (iw - 100), iy + 12, { size: 8, family: 'mono', color: violet }); }
    else { for (let k = 0; k < 3; k++) { const ph = mod(t * 0.5 + k / 3, 1); D.circle(ctx, ix + iw / 2, iy + 14, 8 + ph * 30, { stroke: withAlpha(amber, (1 - ph) * 0.5), lw: 1.3 }); } D.line(ctx, ix + iw / 2 + 26, iy + 14, ix + iw / 2 + 54, iy + 8 + 8 * Math.sin(t * 2), { color: amber, lw: 1.8 }); }
  });
  void eqCard; void drawPpi;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('DRFM: Sinyali Hatırlayan Cihaz', 'Al → aşağı çevir → örnekle → belleğe yaz → geciktir → yeniden yayınla: sayısal RF belleğinin blokları.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Üst: DRFM zinciri
  const Cx = 70, Cy = 184, Cw = 1460, Ch = 274;
  D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DRFM SİNYAL ZİNCİRİ · KAPALI ÇEVRİM (EĞİTİM ŞEMASI)', Cx + 22, Cy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const blocks = [
    { t: 'RF ALICI', s: 'gelen darbe', c: cyan },
    { t: 'AŞAĞI ÇEVİR', s: 'I / Q', c: cyan },
    { t: 'ADC', s: 'örnekleme', c: violet },
    { t: 'BELLEK', s: 'darbe kaydı', c: amber },
    { t: 'DSP', s: 'Δτ · Δf · faz', c: red },
    { t: 'DAC + RF', s: 'yeniden yayın', c: green },
  ];
  const bw = 190, gap = 30, by = Cy + 92, bh = 92, startX = Cx + 34;
  blocks.forEach((b, i) => {
    const x = startX + i * (bw + gap);
    D.roundRect(ctx, x, by, bw, bh, 14); ctx.fillStyle = withAlpha(b.c, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(b.c, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, b.t, x + bw / 2, by + 38, { size: 12.6, family: 'mono', weight: 600, color: b.c, align: 'center' });
    D.text(ctx, b.s, x + bw / 2, by + 60, { size: 9.6, family: 'mono', color: 'rgba(214,228,247,0.64)', align: 'center' });
    if (i < blocks.length - 1) D.arrow(ctx, x + bw + 3, by + bh / 2, x + bw + gap - 4, by + bh / 2, { color: 'rgba(220,232,247,0.45)', lw: 1.8, head: 6 });
    // akan darbe paketçikleri
    for (let k = 0; k < 3; k++) {
      const ph = mod(t * 0.55 + i * 0.16 + k / 3, 1);
      D.glowDot(ctx, x + ph * bw, by - 16, 2.4, b.c, 8, 0.8 * Math.min(1, ph * 8, (1 - ph) * 8));
    }
  });
  // geri dönüş oku (yeniden yayın → radar)
  D.arrow(ctx, startX + 5.6 * (bw + gap) + bw / 2, by + bh + 22, startX + 20, by + bh + 22, { color: withAlpha(amber, 0.55), lw: 1.8, head: 8, curve: 0.06, dash: [6, 5] });
  D.text(ctx, 'radara geri dönen kopya: uygun gecikme + frekans kaydırması + ayarlanmış genlik', Cx + Cw / 2, by + bh + 46, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.68)', align: 'center' });
  D.text(ctx, `Örnek anlık değer: 8 bit → ${256} seviye · ideal SQNR = 6,02·8 + 1,76 = 49,9 dB`, Cx + 24, Cy + Ch - 16, { size: 10.2, family: 'mono', color: withAlpha(cyan, 0.8) });

  // Alt sol: örnekleme & niceleme görseli
  const Sx = 70, Sy = 478, Sw = 900, Sh = 244;
  D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(8,14,26,0.76)', stroke: 'rgba(255,255,255,0.1)', r: 16, alpha: appear(u, 0.18, 0.1) });
  D.text(ctx, 'ÖRNEKLEME VE NİCELEME · ANALOG DARBE → BİTLER → ANALOG', Sx + 20, Sy + 26, { size: 10.2, family: 'mono', weight: 600, color: violet, ls: 0.85 });
  const px0 = Sx + 40, py0 = Sy + 52, pw = Sw - 70, ph = 138;
  // analog darbe
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const uu = i / 120;
    const env = Math.exp(-Math.pow((uu - 0.3) / 0.14, 2)) * 0.85;
    const yy = py0 + ph * 0.86 - env * ph * 0.74 * (0.5 + 0.5 * Math.sin(uu * 90 + t * 4));
    if (i === 0) ctx.moveTo(px0 + uu * pw, yy); else ctx.lineTo(px0 + uu * pw, yy);
  }
  ctx.strokeStyle = withAlpha(cyan, 0.82); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  // örnekleme çubukları
  const N = 38;
  for (let i = 0; i < N; i++) {
    const uu = (i + 0.5) / N;
    const env = Math.exp(-Math.pow((uu - 0.3) / 0.14, 2)) * 0.85;
    const v = env * (0.5 + 0.5 * Math.sin(i * 2.3 + Math.floor(t * 2) * 3.1));
    const bx = px0 + uu * pw, bh = 6 + v * ph * 0.55;
    const lit = mod(t * 0.8 - uu * 2, 1) < 0.3;
    D.line(ctx, bx, py0 + ph * 0.86, bx, py0 + ph * 0.86 - bh, { color: withAlpha(lit ? '#ffffff' : violet, lit ? 0.85 : 0.5), lw: 2.4 });
  }
  D.line(ctx, px0, py0 + ph * 0.86, px0 + pw, py0 + ph * 0.86, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.text(ctx, 'anlık darbenin örnekleri (yükseklik = niceleme seviyesi)', px0, py0 + ph + 16, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.text(ctx, 'Örnekleme hızı ≥ 2·B (Nyquist) · Gecikme çözünürlüğü = 1/f_s', Sx + 20, Sy + Sh - 14, { size: 9.6, family: 'mono', color: 'rgba(212,226,246,0.58)' });

  // Alt sağ: kritik özellikler
  const Kx = 996, Ky = 478, Kw = 534, Kh = 244;
  D.panel(ctx, Kx, Ky, Kw, Kh, { fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.24, 0.1) });
  D.text(ctx, 'KRİTİK ÖZELLİKLER', Kx + 20, Ky + 26, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const specs = [
    ['Anlık bant genişliği', 'radarın dalga biçimini kaplamalı', cyan],
    ['Bit derinliği', 'SQNR ≈ 6,02·N + 1,76 dB', violet],
    ['Gecikme süresi', 'küçük gecikme = gerçek yankıya yakın kopya', amber],
    ['Faz tutarlılığı', 'koherent radar ve Doppler aldatması için', green],
  ];
  specs.forEach(([k, v, c], i) => {
    const yy = Ky + 58 + i * 42;
    D.circle(ctx, Kx + 28, yy - 4, 4.5, { fill: withAlpha(c, 0.3), stroke: c, lw: 1.5 });
    D.text(ctx, k, Kx + 42, yy - 6, { size: 10.8, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, Kx + 42, yy + 11, { size: 9.6, family: 'mono', color: 'rgba(214,228,247,0.64)' });
  });
  D.text(ctx, 'Yalnızca kavramsal eğitim modeli; gerçek sistem tasarımı değildir.', Kx + 20, Ky + Kh - 16, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.48)' });
  void drawBlock; void statCard;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Sahte Hedef Bulutları ve ECCM Yanıtı', 'DRFM’in çoklu kopyalarına karşı radar: kodlu dalga, öncü kenar takibi ve frekans/PRF çeşitlemesi.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: PPI + sahte hedef bulutu
  const Px = 70, Py = 184, Pw = 690, Ph = 430;
  D.panel(ctx, Px, Py, Pw, Ph, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'RADAR EKRANI · GERÇEK HEDEF + SAHTE BULUT', Px + 22, Py + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const blips = [{ r: 0.62, azDeg: 42, color: green, size: 5, ring: 10, label: 'GERÇEK' }];
  for (let i = 0; i < 16; i++) {
    blips.push({ r: 0.24 + rand(i * 2.3 + 1) * 0.68, azDeg: 42 + (rand(i * 4.1) - 0.5) * 38 + Math.sin(t * 0.5 + i) * 2, color: i % 3 ? amber : red, size: 3, trail: 0, lit: 0.45 + 0.45 * Math.abs(Math.sin(t * 2 + i)) });
  }
  drawPpi(ctx, Px + 345, Py + 232, 156, t, { accent: red, accent2: amber, blips, noise: 0.35, sweepSpeed: 0.8 });
  D.tag(ctx, Px + Pw - 18, Py + 26, 'ÖNCÜ KENAR TAKİBİ: erken yankı seçilir', { color: '#07130c', bg: green, size: 8.8, align: 'right', weight: 700 });
  D.text(ctx, 'Öncü kenar, gecikmeli kopyaların önündeki ilk yankıya kilitlenmeye çalışır.', Px + 22, Py + Ph - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: 4 ECCM yanıtı
  const cards = [
    { t: 'KODLU DALGA BİÇİMİ', s: 'Darbe sıkıştırma kodu (ör. Barker, LFM) kopyanın doğru korelasyon tepesi üretmesini zorlaştırır.', c: cyan, k: 0 },
    { t: 'ÖNCÜ KENAR TAKİBİ', s: 'En erken gelen yankıya kilitlenerek gecikmeli aldatma darbelerini dışarıda bırakır.', c: green, k: 1 },
    { t: 'FREKANS ATLAMA', s: 'Darbeden darbeye frekans değişimi, aldatıcının radarın dilini takip etmesini zorlaştırır.', c: amber, k: 2 },
    { t: 'PRF ÇEŞİTLEME', s: 'Kademeli/jitterlı tekrarlama aralığı gelecek darbenin tahminini zorlaştırır.', c: violet, k: 3 },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.08 + i * 0.08, 0.1);
    const x = 786, y = 184 + i * 108, w = 744, h = 96;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cd.c, 0.3), r: 15, alpha: a2 });
    D.text(ctx, cd.t, x + 18, y + 28, { size: 10.8, family: 'mono', weight: 600, color: cd.c, ls: 0.8, alpha: a2 });
    D.text(ctx, cd.s, x + 18, y + 50, { size: 10.6, family: 'mono', color: 'rgba(214,228,247,0.68)', alpha: a2, maxWidth: w - 160 });
    // mini görsel
    const ix = x + w - 132, iy = y + 30, iw = 112;
    if (cd.k === 0) {
      // korelasyon tepesi
      ctx.save(); ctx.beginPath();
      for (let k = 0; k <= 40; k++) { const uu = k / 40; const v = Math.exp(-Math.pow((uu - 0.5) / 0.06, 2)) * 0.9 + (rand(k * 1.7 + Math.floor(t * 5)) * 0.08); const xx = ix + uu * iw, yy = iy + 36 - v * 32; if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.strokeStyle = cd.c; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
    } else if (cd.k === 1) {
      for (let k = 0; k < 3; k++) { const px = ix + mod(t * 0.35 + k / 3, 1) * iw; D.line(ctx, px, iy + 6, px, iy + 36, { color: withAlpha(cd.c, k === 0 ? 0.9 : 0.35), lw: k === 0 ? 3 : 2 }); }
    } else if (cd.k === 2) {
      const hop = Math.floor(t * 3) % 4;
      for (let k = 0; k < 4; k++) { const hh = k === hop ? 30 : 10 + k * 3; D.roundRect(ctx, ix + k * 28, iy + 36 - hh, 16, hh, 4); ctx.fillStyle = withAlpha(k === hop ? '#ffffff' : cd.c, k === hop ? 0.9 : 0.38); ctx.fill(); }
    } else {
      for (let k = 0; k < 5; k++) { const px = ix + 6 + k * 20 + (k % 2 ? 6 * Math.sin(t * 2) : 0); D.line(ctx, px, iy + 10, px, iy + 36, { color: withAlpha(cd.c, 0.65), lw: 2.4 }); }
    }
  });

  // Alt: pulse & correlation
  const Bx = 70, By = 632, Bw = 1460, Bh = 104;
  D.panel(ctx, Bx, By, Bw, Bh, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(cyan, 0.24), r: 14, alpha: appear(u, 0.36, 0.1) });
  D.text(ctx, 'LFM DARBE SIKIŞTIRMA · B·τ = 40 µs × 5 MHz = 200 (≈ 23 dB işleme kazancı)', Bx + 20, By + 26, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.7 });
  drawPulseTrain(ctx, Bx + 24, By + 44, 620, 30, t, { color: amber, pri: 0.38, pw: 0.16, speed: 0.08, label: null, base: false });
  D.text(ctx, 'uzun, düşük tepe güçlü darbe', Bx + 24, By + 90, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  // korelasyon
  const cx0 = Bx + 720, cw = Bw - 760;
  ctx.save(); ctx.beginPath();
  for (let k = 0; k <= 80; k++) { const uu = k / 80; const v = Math.exp(-Math.pow((uu - 0.5) / 0.045, 2)) * 0.95 + 0.06 * Math.abs(Math.sin(uu * 38 + t * 2)); const xx = cx0 + uu * cw, yy = By + 76 - v * 34; if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = green; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  D.text(ctx, 'sıkıştırılmış ince tepe → menzil çözünürlüğü', cx0, By + 90, { size: 9, family: 'mono', color: green });
  void drawAircraft; void drawWave; void pulseAlong;
}

export function renderCh04(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
