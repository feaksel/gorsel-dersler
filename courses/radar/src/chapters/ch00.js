// Bölüm 00 — Yankıyla Başlayan Hikâye (3 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, shipSide, jetTop } = R;

// ===========================================================================
// SAHNE 1 — Bir Yankı Nasıl Doğar?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bir Yankı Nasıl Doğar?', 'Darbe gider, yankı döner: gecikme mesafeyi, frekans kayması hızı söyler.');
  const shipX = 250, shipY = 548;
  // Deniz zemini
  ctx.save();
  const sg = ctx.createLinearGradient(0, 590, 0, 740);
  sg.addColorStop(0, withAlpha(a, 0.0)); sg.addColorStop(0.4, withAlpha(a, 0.07)); sg.addColorStop(1, withAlpha(a, 0.01));
  ctx.fillStyle = sg; ctx.fillRect(80, 560, 1440, 180);
  for (let i = 0; i < 5; i++) D.plot(ctx, (uu) => Math.sin(uu * 36 + t * 1.5 + i * 1.3) * 2.6, { x: 90 + i * 14, y: 628 + i * 15, w: 1420 - i * 28, amp: -1.6, color: withAlpha(b, 0.25 - i * 0.04), lw: 1.2, samples: 120 });
  ctx.restore();
  // Gemi
  shipSide(ctx, shipX, shipY, 1.12, a, { t, radarOn: true, glow: 10 });
  tag(ctx, shipX, 690, 'RADAR · Gönderici / Alıcı', { color: withAlpha(a, 0.9), bg: 'rgba(7,13,24,0.85)', border: withAlpha(a, 0.3), size: 11.5, align: 'center', family: 'mono' });

  // Hedef uçak: ilk yarıda yaklaşır, ikinci yarıda uzaklaşır gibi hafif hareket
  const tx = 1230 + 30 * Math.sin(u * Math.PI), ty = 320 - 20 * Math.sin(u * Math.PI);
  jetTop(ctx, tx, ty, 1.25, b, { angle: Math.PI + 0.22 });
  circle(ctx, tx, ty, 44, { stroke: withAlpha(b, 0.3), lw: 1.4, dash: [5, 6] });
  tag(ctx, tx, ty - 62, 'HEDEF · uçak', { color: b, bg: 'rgba(7,13,24,0.82)', border: withAlpha(b, 0.32), size: 11, align: 'center', family: 'mono' });

  // Menzil çizgisi
  const cy = 596;
  line(ctx, shipX + 8, cy, tx, cy, { color: 'rgba(255,255,255,0.2)', lw: 1.5, dash: [5, 7] });
  line(ctx, shipX + 8, cy - 8, shipX + 8, cy + 8, { color: 'rgba(255,255,255,0.35)', lw: 1.5 });
  line(ctx, tx, cy - 8, tx, cy + 8, { color: 'rgba(255,255,255,0.35)', lw: 1.5 });
  tag(ctx, (shipX + tx) / 2, cy, 'R = 150 km', { color: '#f5f8fd', bg: 'rgba(7,13,24,0.92)', border: 'rgba(255,255,255,0.18)', size: 13, align: 'center', family: 'mono' });

  // Giden darbe dalgaları (gemi anteninden uçağa) ilk %50'de
  const outP = clamp(u / 0.5, 0, 1);
  const antX = shipX, antY = shipY - 104;
  for (let i = 0; i < 4; i++) {
    const ph = mod(u * 3.2 + i / 4, 1);
    const rr = 24 + ph * 380;
    if (u < 0.56) {
      ctx.save(); ctx.globalAlpha = (1 - ph) * 0.45 * (1 - ep(u, 0.5, 0.6));
      ctx.strokeStyle = a; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(antX, antY, rr, -0.95, -0.12); ctx.stroke(); ctx.restore();
    }
  }
  // Ana darbe paketi
  if (outP > 0 && outP < 1) {
    const px = lerp(antX + 40, tx - 30, ease.inOutQuad(outP));
    const py = lerp(antY, ty + 20, ease.inOutQuad(outP)) - Math.sin(outP * Math.PI) * 42;
    glowDot(ctx, px, py, 6.5, a, 20, 1);
    tag(ctx, px, py - 26, 'TX darbesi', { color: a, bg: 'rgba(7,13,24,0.82)', border: withAlpha(a, 0.3), size: 10.5, align: 'center', family: 'mono' });
  }
  // Dönen yankı (u %50→100)
  const backP = clamp((u - 0.5) / 0.46, 0, 1);
  if (u > 0.5) {
    const px = lerp(tx - 20, antX + 18, ease.inOutQuad(backP));
    const py = lerp(ty + 22, antY, ease.inOutQuad(backP)) + Math.sin(backP * Math.PI) * 34;
    for (let i = 0; i < 3; i++) { const ph = mod(backP + i / 3, 1); circle(ctx, px, py, 8 + ph * 28, { stroke: withAlpha(b, (1 - ph) * 0.4), lw: 1.8 }); }
    glowDot(ctx, px, py, 4.6, b, 16, 1);
    tag(ctx, px, py + 28, 'YANKI · çok zayıf', { color: b, bg: 'rgba(7,13,24,0.82)', border: withAlpha(b, 0.3), size: 10.5, align: 'center', family: 'mono' });
  }

  // Üst bilgi kartları: mesafe & hız
  const a1 = ep(u, 0.06, 0.18), a2 = ep(u, 0.5, 0.62);
  eqBox(ctx, 620, 166, 350, 118, 'MESAFE — GECİKMEDEN', 'R = c · Δt / 2', 'Δt = 1,00 ms → R = 150 km', a, { alpha: a1, formulaSize: 25 });
  eqBox(ctx, 1000, 166, 440, 118, 'HIZ — FREKANS KAYMASINDAN', 'f_D = 2 · v_r / λ', 'yaklaşan hedef: frekans yukarı kayar', b, { alpha: a2, formulaSize: 25 });

  // Sağ alt: Doppler mini görsel (yaklaşan / uzaklaşan)
  const dx = 1210, dy = 540, dw = 250, dh = 112;
  panel(ctx, dx, dy, dw, dh, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.24), r: 14, alpha: ep(u, 0.55, 0.7) });
  if (u > 0.55) {
    text(ctx, 'DOPPLER', dx + 16, dy + 22, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(b, 0.9), ls: 1.0 });
    const cyc = 4 + 2 * Math.sin(t * 1.8) * 0.5;
    plot(ctx, (uu) => Math.sin(TAU * cyc * uu - t * 3), { x: dx + 16, y: dy + 54, w: 140, amp: -15, color: a, lw: 2, samples: 100, alpha: 0.9 });
    plot(ctx, (uu) => Math.sin(TAU * (cyc + 2.4) * uu - t * 5.2), { x: dx + 16, y: dy + 88, w: 140, amp: -13, color: b, lw: 2, samples: 100, alpha: 0.9 });
    text(ctx, 'giden dalga', dx + 166, dy + 50, { size: 9.5, family: 'mono', color: withAlpha(a, 0.75) });
    text(ctx, 'dönen (sıkışmış)', dx + 166, dy + 86, { size: 9.5, family: 'mono', color: withAlpha(b, 0.85) });
  }
  chip(ctx, 80, 166, 'RADAR = RADIO DETECTION AND RANGING', a, { alpha: ep(u, 0, 0.08) });
}

// ===========================================================================
// SAHNE 2 — Radar Bir Zincirdir
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Radar Bir Zincirdir', 'Anten sadece kapıdır: dalga biçiminden savaş yönetimine uzanan sekiz halkalı bir sistem.');
  const items = [
    { t: '1 · Dalga Biçimi', s: 'Chirp, darbe, PRF, faz kodu', c: a, d: 'Darbeyi tasarla' },
    { t: '2 · Verici (PA)', s: 'Tepe gücü yükselt, T/R modülleri', c: '#fbbf24', d: 'RF gücünü üret' },
    { t: '3 · Anten (AESA)', s: 'Hüzmele, yönlendir, kazanç', c: b, d: 'Enerjiyi uzaya yolla' },
    { t: '4 · Uzay & Hedef', s: 'Yayılma kaybı + RKA (σ) saçılması', c: '#6ee7a8', d: 'Yankıyı doğur' },
    { t: '5 · Alıcı (LNA/ADC)', s: 'Düşük gürültülü yükseltme, sayısallaştırma', c: '#a78bfa', d: 'Zayıf yankıyı yakala' },
    { t: '6 · Sinyal İşleme', s: 'Sıkıştırma, Doppler, MTI, CFAR', c: '#f472b6', d: 'Gürültüden ayır' },
    { t: '7 · İzleyici', s: 'Kalman/α-β, kaynak yönetimi, iz füzyonu', c: '#38bdf8', d: 'Yörüngeyi çıkar' },
    { t: '8 · Savaş Yönetimi', s: 'CMS · operatör · silah sistemleri', c: '#f97316', d: 'Karar ve angajman' },
  ];
  const bw = 330, bh = 148, gap = 26;
  const xs = [80, 80 + bw + gap, 80 + 2 * (bw + gap), 80 + 3 * (bw + gap)];
  const ys = [232, 468];
  const activeIdx = Math.min(7, Math.floor(clamp((u - 0.02) / 0.82) * 8));
  // Bağlantı okları (yılan düzeni)
  function connector(x1, y1, x2, y2, color, prog) {
    const pts = [[x1, y1], [x1, y1 + 38], [x2, y1 + 38], [x2, y2 - 16]];
    let rem = prog;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      if (rem <= 0) break;
      const f = clamp(rem); line(ctx, ax, ay, lerp(ax, bx, f), lerp(ay, by, f), { color, lw: 2.1 });
      rem -= 1;
    }
    if (prog >= 3.9) arrow(ctx, pts[3][0], pts[3][1] - 10, pts[3][0], pts[3][1], { color, lw: 2.1, head: 9 });
  }
  // üst sıra bağlantıları
  for (let i = 0; i < 3; i++) {
    const on = u > (i + 0.5) * 0.105;
    arrow(ctx, xs[i] + bw + 2, ys[0] + bh / 2, xs[i + 1] - 4, ys[0] + bh / 2, { color: withAlpha(a, on ? 0.8 : 0.22), lw: 2, head: 9 });
  }
  arrow(ctx, xs[3] + bw / 2, ys[0] + bh + 2, xs[3] + bw / 2, ys[1] - 4, { color: withAlpha(a, u > 0.44 ? 0.8 : 0.22), lw: 2, head: 9 });
  for (let i = 3; i > 0; i--) {
    const on = u > (4 - i + 0.5) * 0.105;
    arrow(ctx, xs[i] - 4, ys[1] + bh / 2, xs[i - 1] + bw + 2, ys[1] + bh / 2, { color: withAlpha(b, on ? 0.8 : 0.22), lw: 2, head: 9 });
  }
  // Bloklar (2. sıra sağdan sola)
  const pos = [0, 1, 2, 3].map((i) => [xs[i], ys[0]]).concat([4, 5, 6, 7].map((i) => [xs[3 - (i - 4)], ys[1]]));
  items.forEach((it, i) => {
    const [x, y] = pos[i];
    const on = i <= activeIdx;
    const act = i === activeIdx && !E.ended;
    block(ctx, x, y, bw, bh, it.t, it.s, it.c, { alpha: on ? 1 : 0.45, active: act ? 1 : on ? 0.25 : 0, titleSize: 17, subSize: 11.8 });
    text(ctx, it.d, x + 16, y + bh - 18, { size: 11, family: 'mono', color: withAlpha(it.c, on ? 0.95 : 0.4), weight: 600 });
    // aktif blokta hareketli nokta
    if (act) {
      const ph = mod(t * 0.9, 1);
      circle(ctx, x + 22 + ph * (bw - 44), y + 30, 4, { fill: it.c, alpha: 0.9 });
      glowDot(ctx, x + 22 + ph * (bw - 44), y + 30, 3, it.c, 12, 0.8);
    }
  });
  // Alt şerit: üç büyük gerçek
  const foot = [
    ['RF ÖN UÇ', 'Anten + T/R + LNA: fiziksel sınırı burada kurulur.', a],
    ['SAYISAL İŞLEME', 'Sıkıştırma, Doppler, CFAR: gürültüden bilgi çıkar.', b],
    ['KARAR KATMANI', 'İzleyici + CMS: tek tek yankılar hava resmine dönüşür.', '#6ee7a8'],
  ];
  foot.forEach((f, i) => {
    const x = 80 + i * 490, y = 664, w = 460, h = 76;
    panel(ctx, x, y, w, h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(f[2], 0.24), r: 14, alpha: ep(u, 0.08 + i * 0.26, 0.18 + i * 0.26) || 0.25 });
    text(ctx, f[0], x + 16, y + 26, { size: 10.5, family: 'mono', weight: 600, color: f[2], ls: 1.0 });
    text(ctx, f[1], x + 16, y + 52, { size: 13, family: 'body', color: 'rgba(222,235,250,0.84)' });
  });
}

// ===========================================================================
// SAHNE 3 — Bir Asırlık Yankı
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bir Asırlık Yankı', 'Hertz’ten AESA’ya ve millî ekosisteme: yankının bir asırlık yolculuğu.');
  const cards = [
    { y: '1887', t: 'Hertz', s: 'EM dalgalar laboratuvarda kanıtlandı', c: '#5ad7e8', motif: 'wave' },
    { y: '1904', t: 'Hülsmeyer', s: 'Telemobiloscope: yankıdan gemi sezgisi', c: '#f6b64e', motif: 'ship' },
    { y: '1935', t: 'Watson-Watt', s: 'Daventry deneyi → Chain Home ağı', c: '#6ee7a8', motif: 'mast' },
    { y: '1940', t: 'Magnetron', s: 'Santimetre dalga boyunda güçlü radar', c: '#f472b6', motif: 'ring' },
    { y: '1951', t: 'SAR', s: 'Hareketle sentetik açıklıkla görüntü', c: '#a78bfa', motif: 'swath' },
    { y: '1983', t: 'Aegis / SPY-1', s: 'Dört sabit yüzeyli deniz radarı', c: '#38bdf8', motif: 'panels' },
    { y: '1990’lar', t: 'AESA çağı', s: 'Her elemana T/R modülü: dijital devrim', c: '#fbbf24', motif: 'lattice' },
    { y: '1991 → 2026', t: 'Türkiye', s: 'CENK · ÇAFRAD · AKREP · MURAD · ALP', c: '#ef4444', motif: 'tr' },
  ];
  const cw = 336, ch = 196, gx = 24, gy = 26;
  const x0 = 80, y0 = 202;
  cards.forEach((cd, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = x0 + col * (cw + gx), y = y0 + row * (ch + gy);
    const on = u > 0.03 + i * 0.095;
    const cur = Math.floor(clamp((u - 0.03) / 0.76) * 8) === i;
    panel(ctx, x, y, cw, ch, { fill: cur ? withAlpha(cd.c, 0.1) : 'rgba(8,14,26,0.72)', stroke: withAlpha(cd.c, on ? (cur ? 0.8 : 0.32) : 0.12), r: 16, alpha: on ? 1 : 0.35, lw: cur ? 2.2 : 1.4 });
    text(ctx, cd.y, x + 18, y + 36, { size: cur ? 27 : 23, family: 'display', weight: 700, color: cd.c, alpha: on ? 1 : 0.4 });
    text(ctx, cd.t, x + 18, y + 68, { size: 17, family: 'display', weight: 600, color: '#f5f8fd', alpha: on ? 1 : 0.4 });
    paragraph(ctx, cd.s, x + 18, y + 94, cw - 36, { size: 12.5, family: 'body', color: 'rgba(216,229,246,0.75)', lh: 1.4, maxLines: 2, alpha: on ? 1 : 0.35 });
    // mini motif
    const mx = x + cw - 58, my = y + 132, mc = withAlpha(cd.c, on ? 0.9 : 0.3);
    if (cd.motif === 'wave') { for (let k = 0; k < 3; k++) circle(ctx, mx - 20, my, 8 + k * 8 + mod(t * 0.4, 1) * 4, { stroke: withAlpha(cd.c, 0.35 - k * 0.08), lw: 1.5 }); }
    else if (cd.motif === 'ship') { ctx.save(); ctx.translate(mx - 12, my); ctx.beginPath(); ctx.moveTo(-26, 6); ctx.lineTo(22, 6); ctx.lineTo(32, -2); ctx.lineTo(-22, -2); ctx.closePath(); ctx.fillStyle = withAlpha(cd.c, 0.35); ctx.fill(); ctx.strokeStyle = mc; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); }
    else if (cd.motif === 'mast') { line(ctx, mx - 20, my + 12, mx - 20, my - 16, { color: mc, lw: 2 }); line(ctx, mx - 20, my - 12, mx - 34, my + 6, { color: withAlpha(cd.c, 0.5), lw: 1.4 }); line(ctx, mx - 20, my - 12, mx - 6, my + 6, { color: withAlpha(cd.c, 0.5), lw: 1.4 }); for (let k = 0; k < 2; k++) circle(ctx, mx - 20, my - 16, 10 + k * 7, { stroke: withAlpha(cd.c, 0.35), lw: 1.3 }); }
    else if (cd.motif === 'ring') { circle(ctx, mx - 12, my, 17, { stroke: mc, lw: 2 }); for (let k = 0; k < 6; k++) { const an = (k / 6) * TAU; circle(ctx, mx - 12 + Math.cos(an) * 11, my + Math.sin(an) * 11, 2.6, { fill: withAlpha(cd.c, 0.6) }); } }
    else if (cd.motif === 'swath') { for (let k = 0; k < 4; k++) line(ctx, mx - 36 + k * 12, my + 10, mx - 20 + k * 10, my - 10, { color: withAlpha(cd.c, 0.55), lw: 1.6 }); line(ctx, mx - 36, my + 10, mx + 8, my + 10, { color: mc, lw: 1.4 }); }
    else if (cd.motif === 'panels') { for (let k = 0; k < 4; k++) { const an = (k * Math.PI) / 2; const px = mx - 12 + Math.cos(an) * 15, py = my + Math.sin(an) * 15; D.roundRect(ctx, px - 7, py - 7, 14, 14, 3); ctx.fillStyle = withAlpha(cd.c, 0.25); ctx.fill(); ctx.strokeStyle = mc; ctx.lineWidth = 1.4; ctx.stroke(); } }
    else if (cd.motif === 'lattice') { for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) D.roundRect(ctx, mx - 34 + k * 11, my - 15 + j * 10, 7, 7, 2), ctx.fillStyle = withAlpha(cd.c, 0.25 + 0.5 * (((j + k + Math.floor(t * 2)) % 4) / 3)), ctx.fill(); }
    else { text(ctx, 'TR', mx - 6, my + 10, { size: 30, family: 'display', weight: 700, color: withAlpha(cd.c, 0.85), align: 'center' }); }
    if (cur) tag(ctx, x + 18, y + ch - 22, 'ŞİMDİ', { color: '#06101a', bg: cd.c, size: 9.5, weight: 700, upper: true, ls: 0.8 });
  });
  // alt zincir
  const px = 80, pw = 1440, py = 678;
  panel(ctx, px, py, pw, 46, { fill: 'rgba(7,13,24,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 14 });
  const chain = ['Maxwell & Hertz', 'zamanlama', 'Doppler', 'faz dizileri', 'AESA & GaN', 'Türkiye radar ekosistemi'];
  let cx = px + 22;
  chain.forEach((s, i) => {
    const on = u > 0.05 + i * 0.14;
    const c = on ? [a, b, '#6ee7a8', '#a78bfa', '#fbbf24', '#ef4444'][i] : 'rgba(200,216,238,0.35)';
    const w = D.measureText(ctx, s, { size: 13, family: 'mono', weight: 600 }).width;
    text(ctx, s, cx, py + 29, { size: 13, family: 'mono', weight: 600, color: c });
    cx += w + 16;
    if (i < chain.length - 1) { text(ctx, '→', cx, py + 29, { size: 13, family: 'mono', color: withAlpha(c, 0.6) }); cx += 26; }
  });
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
