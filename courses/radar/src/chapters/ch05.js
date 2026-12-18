// Bölüm 05 — Hüzmenin Elektronik Dansı (4 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, polarPattern, arrayAfDb, beamWedge } = R;

// ===========================================================================
// SAHNE 1 — Elemanlardan Diziye
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Elemanlardan Diziye', 'Aynı sinyal + artan faz farkı = elektronik olarak dönen hüzme; d ≤ λ/2 ise grating lob yok.');
  const steerDeg = 32 * Math.sin(t * 0.45);
  const steer = (steerDeg * Math.PI) / 180;
  const N = 10, d = 0.5;
  // Sol: dizi + hüzme
  panel(ctx, 80, 196, 720, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'DOĞRUSAL DİZİ — N = 10, d = λ/2', a);
  const ax = 250, ay = 418, totalH = 270, sp = totalH / (N - 1);
  const y0 = ay - totalH / 2;
  // Hüzme konisi
  ctx.save(); ctx.translate(ax, ay);
  const bg = ctx.createLinearGradient(0, 0, 390, 0);
  bg.addColorStop(0, withAlpha(a, 0.24)); bg.addColorStop(0.6, withAlpha(a, 0.08)); bg.addColorStop(1, withAlpha(a, 0));
  ctx.rotate(-steer);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(390, -82); ctx.lineTo(390, 82); ctx.closePath(); ctx.fillStyle = bg; ctx.fill();
  ctx.strokeStyle = withAlpha(a, 0.42); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(390, -82); ctx.moveTo(0, 0); ctx.lineTo(390, 82); ctx.stroke();
  ctx.restore();
  // dalga cepheleri
  for (let k = 0; k < 5; k++) {
    const ph = mod(t * 0.32 + k / 5, 1), dist = 26 + ph * 330, cw = 96 + ph * 24;
    const nx = ax + Math.cos(steer) * dist, ny = ay - Math.sin(steer) * dist;
    line(ctx, nx + Math.sin(steer) * cw, ny + Math.cos(steer) * cw, nx - Math.sin(steer) * cw, ny - Math.cos(steer) * cw, { color: withAlpha(b, (1 - ph) * 0.5), lw: 2.2 });
  }
  // elemanlar
  for (let n = 0; n < N; n++) {
    const ey = y0 + n * sp;
    const beta = (n * 2 * Math.PI * d * Math.sin(steer)) % (2 * Math.PI);
    D.glowDot(ctx, ax, ey, 5, n % 2 ? b : a, 10, 1);
    text(ctx, `${n}`, ax - 34, ey + 4, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
    // faz kaydırıcı işareti
    circle(ctx, ax - 58, ey, 11, { stroke: withAlpha(b, 0.35), lw: 1.2 });
    text(ctx, `${(beta * 180 / Math.PI).toFixed(0)}°`, ax - 58, ey + 3.5, { size: 8.5, family: 'mono', color: withAlpha(b, 0.8), align: 'center' });
  }
  line(ctx, ax, y0 - 22, ax, y0 + totalH + 22, { color: 'rgba(255,255,255,0.18)', lw: 1.4 });
  arrow(ctx, ax, ay, ax + Math.cos(steer) * 150, ay - Math.sin(steer) * 150, { color: b, lw: 2, head: 9, dash: [5, 4] });
  text(ctx, `θ₀ = ${steerDeg > 0 ? '+' : ''}${steerDeg.toFixed(0)}°`, ax + Math.cos(steer) * 180, ay - Math.sin(steer) * 180 - 8, { size: 15, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'β = k·d·sin θ₀', 102, 584, { size: 13, family: 'mono', color: withAlpha(a, 0.9) });
  text(ctx, 'her eleman komşusundan β kadar fazla ileride', 102, 604, { size: 11, family: 'body', color: 'rgba(205,222,244,0.58)' });

  // Sağ: polar desen (dinamik)
  panel(ctx, 824, 196, 696, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 846, 224, 'DİZİ FAKTÖRÜ — ELEKTRONİK TARAMA', b);
  const dbFn = (th) => arrayAfDb(th, { N, d, steer, taper: 'uniform' });
  polarPattern(ctx, 1080, 440, 172, dbFn, { color: b, sweepDeg: 90, minDb: -40, rings: [-10, -20, -30], lw: 2.6, color2: null });
  const gr = d <= 1 / (1 + Math.abs(Math.sin(steer)));
  tag(ctx, 846, 280, `θ₃dB ≈ ${(0.886 / (N * d * Math.cos(steer)) * 180 / Math.PI).toFixed(1)}°`, { color: '#08131a', bg: b, size: 11.5, family: 'mono', weight: 700 });
  tag(ctx, 846, 316, '1. yan lob −13 dB', { color: '#fbbf24', bg: 'rgba(7,13,24,0.85)', border: withAlpha('#fbbf24', 0.3), size: 10.5, family: 'mono' });
  tag(ctx, 1498, 280, gr ? 'grating yok ✓' : 'grating lob ⚠', { color: gr ? '#052015' : '#1b0808', bg: gr ? '#6ee7a8' : '#f87171', size: 10.5, family: 'mono', weight: 700, align: 'right' });

  // Alt: formüller + KPI
  eqBox(ctx, 80, 640, 720, 82, '', 'AF(θ) = Σ wₙ · e^(j n (k d sinθ − β))', null, a, { formulaSize: 19 });
  const cards = [
    { l: 'DİZİ KAZANCI', v: '10·log₁₀N', s: 'N=10 → +10 dB', c: b },
    { l: 'HÜZME', v: '≈ 0,886·λ / (Nd·cosθ₀)', s: 'tarama açısıyla genişler', c: '#6ee7a8' },
    { l: 'GRATING KOŞULU', v: 'd ≤ λ / (1+|sinθ₀|)', s: 'geniş tarama → d ≈ λ/2', c: '#fbbf24' },
  ];
  cards.forEach((cd, i) => {
    const x = 824 + i * 234, y = 640, w = 224, h = 82;
    kpi(ctx, x, y, w, h, cd.l, cd.v, cd.s, cd.c, { valueSize: 17, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) });
  });
}

// ===========================================================================
// SAHNE 2 — Yan Loblar ve Ağırlıklar
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yan Loblar ve Ağırlıklar', 'Düzgün ağırlık dar hüzme verir ama yan lob yüksektir; ağırlıklandırma yan lobları satın alır.');
  const N = 16, d = 0.5, steer = (18 * Math.PI) / 180;
  // Sol: iki desen karşılaştırması
  panel(ctx, 80, 196, 720, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'HÜZME KARŞILAŞTIRMASI — DÜZGÜN vs HAMMING', a);
  const uni = (th) => arrayAfDb(th, { N, d, steer, taper: 'uniform' });
  const ham = (th) => arrayAfDb(th, { N, d, steer, taper: 'hamming' });
  polarPattern(ctx, 420, 446, 190, ham, { color: a, sweepDeg: 90, minDb: -50, rings: [-10, -20, -30, -40], lw: 2.8, color2: { fn: uni, color: '#fbbf24' } });
  // legend
  tag(ctx, 102, 276, 'düzgün (uniform) — kesikli sarı', { color: '#fbbf24', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#fbbf24', 0.3), size: 10.5, family: 'mono' });
  tag(ctx, 102, 310, 'Hamming — sürekli camgöbeği', { color: a, bg: 'rgba(7,13,24,0.86)', border: withAlpha(a, 0.3), size: 10.5, family: 'mono' });
  text(ctx, 'Hüzme yönü +18° · N=16 · d=0,5λ · ölçek −50…0 dB', 102, 590, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.58)' });

  // Sağ üst: ağırlık profili
  panel(ctx, 824, 196, 696, 196, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 846, 224, 'ELEMAN AĞIRLIKLARI wₙ', b);
  const wx = 870, wy = 300, ww = 610, wh = 62;
  for (let n = 0; n < N; n++) {
    const x = wx + (n / (N - 1)) * ww;
    const wU = 1, wH = 0.54 - 0.46 * Math.cos((TAU * n) / (N - 1));
    line(ctx, x, wy + wh / 2, x, wy + wh / 2 - wU * wh / 2, { color: withAlpha('#fbbf24', 0.55), lw: 2.2 });
    line(ctx, x, wy + wh / 2, x, wy + wh / 2 - wH * wh / 2, { color: a, lw: 2.6 });
    circle(ctx, x, wy + wh / 2 - wH * wh / 2, 3, { fill: a });
  }
  line(ctx, wx - 18, wy + wh / 2, wx + ww + 18, wy + wh / 2, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  text(ctx, 'kenarlar daha az katkı verir → yan loblar düşer, ana hüzme ~1,4× genişler', 864, 372, { size: 11, family: 'body', color: 'rgba(205,222,244,0.6)' });

  // Sağ orta: karşılaştırma çubukları
  panel(ctx, 824, 412, 696, 214, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#6ee7a8', 0.2), r: 18 });
  chip(ctx, 846, 440, 'ÖDÜNLEŞİM — YAN LOB vs HÜZME', '#6ee7a8');
  const rows = [
    { l: 'Düzgün: yan lob', v: '−13,2 dB', bar: 0.34, c: '#fbbf24' },
    { l: 'Hamming: yan lob', v: '−43 dB', bar: 0.94, c: a },
    { l: 'Düzgün: hüzme', v: '≈ 6,7°', bar: 0.56, c: '#fbbf24' },
    { l: 'Hamming: hüzme', v: '≈ 10,1°', bar: 0.84, c: a },
  ];
  rows.forEach((r, i) => {
    const yy = 474 + i * 35;
    text(ctx, r.l, 846, yy + 4, { size: 11.5, family: 'mono', color: 'rgba(224,236,250,0.82)' });
    D.roundRect(ctx, 1070, yy - 8, 290, 14, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, 1070, yy - 8, 290 * r.bar * ep(u, 0.1 + i * 0.12, 0.3 + i * 0.12), 14, 6); ctx.fillStyle = withAlpha(r.c, 0.82); ctx.fill();
    text(ctx, r.v, 1498, yy + 4, { size: 12.5, family: 'mono', weight: 700, color: r.c, align: 'right' });
  });

  // Alt: formüller / adaptif not
  panel(ctx, 80, 640, 1440, 86, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#f472b6', 0.22), r: 16 });
  text(ctx, 'Taylor / Chebyshev / Hamming ağırlıkları yan lobları −30…−50 dB’ye indirir.', 104, 674, { size: 14, family: 'mono', weight: 600, color: '#f5f8fd' });
  text(ctx, 'Adaptif dizilerde ağırlıklar anlık güncellenir: karıştırıcı yönünde sıfır (null) oluşturulur; bedeli başka yönlerde yükselen yan loblardır.', 104, 702, { size: 12, family: 'body', color: 'rgba(205,222,244,0.64)' });
  tag(ctx, 1498, 688, 'karmaşık ağırlık wₙ = |wₙ|·e^(jφₙ)', { color: '#f472b6', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#f472b6', 0.3), size: 11, family: 'mono', align: 'right' });
}

// ===========================================================================
// SAHNE 3 — Monopulse: Tek Darbede Açı
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Monopulse: Tek Darbede Açı', 'Toplam (Σ) ve fark (Δ) hüzmeleri aynı darbede karşılaştırılır: Δ/Σ oranı açı hatasını verir.');
  // Sol üst: hüzme eğrileri
  panel(ctx, 80, 196, 720, 318, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'Σ ve Δ HÜZME DESENLERİ — açı hatası', a);
  const gx = 128, gy = 268, gw = 624, gh = 180;
  const midY = gy + gh * 0.58;
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.3 });
  line(ctx, gx + gw / 2, gy, gx + gw / 2, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
  text(ctx, '0° (anten boresight)', gx + gw / 2 + 8, gy + 14, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  const thetaMax = 2.6; // derece ±
  const tToX = (deg) => gx + ((deg + thetaMax) / (2 * thetaMax)) * gw;
  // Σ: geniş tepe; Δ: merkezde sıfır, ±1°'de tepe
  const sig = (deg) => Math.exp(-Math.pow(deg / 1.15, 2));
  const del = (deg) => -0.72 * (deg / 1.05) * Math.exp(-Math.pow(deg / 1.2, 2));
  // çiz
  const drawCurve = (fn, col, lw, dash, scale = 0.74) => {
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const deg = -thetaMax + (2 * thetaMax * i) / 240; const v = fn(deg); const xx = tToX(deg), yy = midY - v * gh * scale; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (lw > 2) { ctx.shadowColor = col; ctx.shadowBlur = 10; } if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.restore();
  };
  // Δ negatif tepe aşağı: taşmasın diye ortaladığımız midY kullanıldı
  drawCurve(sig, a, 2.8, null);
  drawCurve(del, b, 2.4, [6, 5], 0.62);
  text(ctx, 'Σ (toplam)', gx + gw / 2, gy + 34, { size: 12.5, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, 'Δ (fark)', tToX(1.75), gy + 40, { size: 12.5, family: 'mono', weight: 700, color: b, align: 'center' });
  // hedef açısı animasyonu
  const off = 0.95 * Math.sin(t * 0.75);
  const tx = tToX(off);
  line(ctx, tx, gy, tx, gy + gh, { color: withAlpha('#fbbf24', 0.75), lw: 1.8, dash: [4, 4] });
  glowDot(ctx, tx, midY - sig(off) * gh * 0.74, 5, '#fbbf24', 12, 1);
  glowDot(ctx, tx, midY - del(off) * gh * 0.62, 4.5, b, 10, 1);
  tag(ctx, tx, gy - 2 + 12, `hedef: ${off > 0 ? '+' : ''}${off.toFixed(2)}°`, { color: '#1b1304', bg: '#fbbf24', size: 10.5, align: 'center', family: 'mono', weight: 700 });

  // Sağ üst: blok diyagramı
  panel(ctx, 824, 196, 696, 318, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 846, 224, 'MONOPULSE ALIM ZİNCİRİ', b);
  const bx = 858, by = 274, bw = 146, bh = 64;
  R.block(ctx, bx, by, bw, bh, 'Anten Σ/Δ', 'iki hafif kayık hüzme', a, { titleSize: 15, subSize: 10 });
  R.block(ctx, bx + 196, by, bw, bh, 'Alıcı Σ', 'genlik & faz', a, { titleSize: 15, subSize: 10 });
  R.block(ctx, bx + 196, by + 104, bw, bh, 'Alıcı Δ', 'genlik & faz', b, { titleSize: 15, subSize: 10 });
  R.block(ctx, bx + 392, by + 46, bw, bh, 'Δ / Σ oranı', 'faz duyarlı karşılaştırma', '#6ee7a8', { titleSize: 15, subSize: 10 });
  R.block(ctx, bx + 392, by + 152, bw, bh, 'Açı hatası δθ', 'takip döngüsüne', '#fbbf24', { titleSize: 15, subSize: 10 });
  arrow(ctx, bx + bw + 4, by + bh / 2, bx + 192, by + bh / 2, { color: a, lw: 2, head: 8 });
  arrow(ctx, bx + bw + 4, by + 104 + bh / 2, bx + 192, by + 104 + bh / 2, { color: b, lw: 2, head: 8 });
  arrow(ctx, bx + 196 + bw + 4, by + bh / 2, bx + 388, by + 46 + bh / 2, { color: a, lw: 2, head: 8, curve: 0.12 });
  arrow(ctx, bx + 196 + bw + 4, by + 104 + bh / 2, bx + 388, by + 46 + bh / 2 + 26, { color: b, lw: 2, head: 8, curve: -0.12 });
  arrow(ctx, bx + 392 + bw / 2, by + 46 + bh + 4, bx + 392 + bw / 2, by + 148, { color: '#6ee7a8', lw: 2, head: 8 });
  text(ctx, 'Σ ve Δ aynı darbede ölçülür → hedef genliği orandan düşer.', 858, 492, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.62)' });

  // Alt: canlı oran + formül + kartlar
  const sAmp = 0.74 * sig(off), dAmp = 0.62 * del(off), ratio = dAmp / Math.max(sAmp, 0.05);
  panel(ctx, 80, 534, 720, 190, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.22), r: 18 });
  chip(ctx, 102, 562, 'CANLI ÖLÇÜM', '#fbbf24');
  const mets = [
    ['Σ genliği', `${(sAmp).toFixed(2)}`, a],
    ['Δ genliği (işaretli)', `${(dAmp >= 0 ? '+' : '')}${dAmp.toFixed(2)}`, b],
    ['Δ / Σ', `${(ratio >= 0 ? '+' : '')}${ratio.toFixed(3)}`, '#fbbf24'],
  ];
  mets.forEach((m, i) => { const x = 102 + i * 226; panel(ctx, x, 584, 210, 72, { fill: 'rgba(7,13,24,0.75)', stroke: withAlpha(m[2], 0.25), r: 12 }); text(ctx, m[0], x + 12, 606, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.6)' }); text(ctx, m[1], x + 12, 640, { size: 22, family: 'mono', weight: 700, color: m[2] }); });
  text(ctx, 'δθ = (1/k) · Re(Δ/Σ)', 102, 696, { size: 16, family: 'mono', weight: 600, color: '#f5f8fd' });

  const feats = [
    { t: 'TEK DARBE', s: 'ölçüm gürültü ve genlik dalgalanmasından bağımsız', c: b },
    { t: 'MİLİRADYAN', s: 'hüzme genişliğinin 1/10–1/100’ü doğruluk', c: '#6ee7a8' },
    { t: 'HASSAS KALİBRASYON', s: 'Σ/Δ faz dengesi sıcaklıkla kaymamalı', c: '#f472b6' },
  ];
  feats.forEach((f, i) => {
    const x = 824 + i * 236, y = 534, w = 222, h = 190;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(f.c, 0.26), r: 16, alpha: ep(u, 0.1 + i * 0.15, 0.22 + i * 0.15) });
    chip(ctx, x + 16, y + 30, f.t, f.c, { size: 10.5 });
    paragraph(ctx, f.s, x + 16, y + 66, w - 32, { size: 12.5, family: 'body', color: 'rgba(218,231,247,0.78)', lh: 1.5, maxLines: 5 });
    // mini motif
    if (i === 0) { for (let k = 0; k < 3; k++) line(ctx, x + 24 + k * 8, y + h - 26, x + 60 + k * 8, y + h - 42, { color: withAlpha(f.c, 0.5), lw: 2 }); }
    else if (i === 1) { circle(ctx, x + 44, y + h - 38, 16, { stroke: withAlpha(f.c, 0.5), lw: 1.6 }); line(ctx, x + 44, y + h - 38, x + 56, y + h - 46, { color: f.c, lw: 2 }); }
    else { D.plot(ctx, (uu) => Math.sin(TAU * 2 * uu), { x: x + 24, y: y + h - 36, w: 70, amp: -12, color: withAlpha(f.c, 0.6), lw: 1.6, samples: 60 }); }
  });
}

// ===========================================================================
// SAHNE 4 — Mekanik, PESA ve AESA
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Mekanik, PESA ve AESA', 'Anteni döndürmek, fazı elektronik kaydırmak ve her elemana kendi modülünü vermek.');
  const cols = [
    { t: 'MEKANİK', c: '#fbbf24', sub: 'motorla dönen anten', pros: ['Basit, olgun, düşük maliyetli', 'Aynı yöne saniyede birkaç kez bakar', 'Verici/motor tek nokta arıza'], speed: 0.45 },
    { t: 'PESA', c: b, sub: 'pasif faz dizisi', pros: ['Tek güçlü verici + faz kaydırıcılar', 'Hüzme elektronik olarak atılır', 'Merkezî verici arızası radarı kör eder'], speed: 0.45 },
    { t: 'AESA', c: a, sub: 'aktif faz dizisi', pros: ['Her elemanın kendi T/R modülü', 'Zarif bozulma, çoklu hüzme, çoklu görev', 'Bedel: maliyet, güç ve ısı'], speed: 0.45 },
  ];
  const cw = 460, ch = 472, gy0 = 196;
  cols.forEach((cd, idx) => {
    const x = 80 + idx * 490;
    const al = ep(u, 0.04 + idx * 0.12, 0.2 + idx * 0.12);
    panel(ctx, x, gy0, cw, ch, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(cd.c, 0.32), r: 18, alpha: 0.35 + 0.65 * al });
    chip(ctx, x + 20, gy0 + 30, cd.t, cd.c, { alpha: al });
    text(ctx, cd.sub, x + cw - 20, gy0 + 34, { size: 11.5, family: 'mono', color: 'rgba(205,222,244,0.58)', align: 'right' });
    const cx = x + cw / 2, cy = gy0 + 190;

    if (idx === 0) {
      // dönen anten
      const ang = -Math.PI / 2 + t * 0.9;
      circle(ctx, cx, cy, 92, { stroke: 'rgba(255,255,255,0.12)', lw: 1.4, dash: [4, 6] });
      for (let k = 0; k < 3; k++) { const a2 = ang - k * 0.22; line(ctx, cx, cy, cx + Math.cos(a2) * 150, cy + Math.sin(a2) * 150, { color: withAlpha(cd.c, 0.32 - k * 0.08), lw: 3 - k * 0.6 }); }
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      D.roundRect(ctx, -8, -14, 112, 28, 6); ctx.fillStyle = withAlpha(cd.c, 0.25); ctx.fill(); ctx.strokeStyle = cd.c; ctx.lineWidth = 2.4; ctx.stroke();
      circle(ctx, 0, 0, 9, { fill: cd.c }); ctx.restore();
      text(ctx, '360° mekanik dönüş', cx, cy + 126, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.58)', align: 'center' });
    } else if (idx === 1) {
      // PESA: merkezi verici + faz kaydırıcılar + elemanlar
      R.block(ctx, x + 26, cy - 28, 118, 56, 'Verici', 'TWT / GaAs', cd.c, { titleSize: 13, subSize: 9.5 });
      const ex = x + 250;
      for (let k = 0; k < 6; k++) {
        const yy = cy - 78 + k * 30;
        line(ctx, x + 144 + 6, cy, ex - 36, yy, { color: withAlpha(cd.c, 0.28), lw: 1.6 });
        const phi = k * 0.7;
        circle(ctx, ex - 24, yy, 11, { fill: '#0b1526', stroke: withAlpha(cd.c, 0.65), lw: 1.4 });
        text(ctx, 'φ', ex - 24, yy + 4, { size: 11, family: 'mono', color: cd.c, align: 'center' });
        line(ctx, ex - 12, yy, ex + 12, yy, { color: cd.c, lw: 2.2 });
        glowDot(ctx, ex + 12, yy, 3.5, cd.c, 8, 0.9);
      }
      // hüzme (yönlendirilebilir)
      const st = 0.28 * Math.sin(t * 0.7);
      for (let k = 0; k < 4; k++) { const ph = mod(t * 0.35 + k / 4, 1); const d = 32 + ph * 130; const xx = ex + 14 + Math.cos(st) * d; const yy = cy - 78 + 75 - Math.sin(st) * d; line(ctx, xx, yy - 58, xx, yy + 58, { color: withAlpha(b, (1 - ph) * 0.5), lw: 1.8 }); }
      text(ctx, 'tek verici → dağıtım ağı → faz kaydırıcılar', cx, cy + 126, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.58)', align: 'center' });
    } else {
      // AESA: T/R modül matrisi
      const gx = cx - 126, gy2 = cy - 74, cs = 22, gap = 5;
      const beamAng = 0.35 * Math.sin(t * 0.8);
      for (let j = 0; j < 5; j++) for (let i = 0; i < 11; i++) {
        const failed = (i === 2 && j === 3) || (i === 8 && j === 1) || (i === 6 && j === 4);
        const active = Math.sin(i * 0.9 + j * 1.1 - t * 4) > 0.2;
        D.roundRect(ctx, gx + i * (cs + gap), gy2 + j * (cs + gap), cs, cs, 4);
        ctx.fillStyle = failed ? 'rgba(248,113,113,0.3)' : withAlpha(a, active ? 0.75 : 0.25); ctx.fill();
        if (!failed && active) { ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 8; ctx.fill(); ctx.restore(); }
      }
      // hüzme
      ctx.save(); ctx.translate(gx + 11 * (cs + gap), cy); ctx.rotate(-beamAng);
      const bg = ctx.createLinearGradient(0, 0, 100, 0); bg.addColorStop(0, withAlpha(a, 0.35)); bg.addColorStop(1, withAlpha(a, 0));
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(92, -30); ctx.lineTo(92, 30); ctx.closePath(); ctx.fillStyle = bg; ctx.fill(); ctx.restore();
      text(ctx, 'her hücre = T/R modülü · birkaç arıza görevi durdurmaz', cx, cy + 100, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.58)', align: 'center' });
    }

    // Artı/eksi listesi
    cd.pros.forEach((p, k) => {
      const yy = gy0 + 336 + k * 36;
      const good = k < 2;
      circle(ctx, x + 28, yy - 4, 3.2, { fill: withAlpha(cd.c, good ? 0.9 : 0.5) });
      paragraph(ctx, p, x + 40, yy - 9, cw - 60, { size: 12.2, family: 'body', color: `rgba(218,231,247,${good ? 0.82 : 0.56})`, lh: 1.35, maxLines: 2, alpha: al });
    });
  });

  // Alt karşılaştırma şeridi
  panel(ctx, 80, 682, 1440, 48, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 14 });
  const steps = ['MEKANİK: dönen yüzey', '→', 'PESA: faz kaydırıcı + tek verici', '→', 'AESA: dağıtık T/R modülleri', '→', 'Dijital: yazılım tanımlı radar'];
  let xx = 104;
  steps.forEach((s, i) => { const c = s === '→' ? 'rgba(205,222,244,0.4)' : i === 4 ? a : i === 2 ? b : '#fbbf24'; text(ctx, s, xx, 712, { size: 13.5, family: 'mono', weight: s === '→' ? 400 : 600, color: c }); xx += D.measureText(ctx, s, { size: 13.5, family: 'mono', weight: 600 }).width + 18; });
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
