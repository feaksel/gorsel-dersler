// Bölüm 04 — Ekranlama (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Faraday Kafesi (fotoğraflı)
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Faraday Kafesi: İçeride Sıfır Alan mı?', 'İletken bir kafes dış elektrik alanı iç hacimden uzak tutar: yüzeydeki yükler yeniden dağılarak alanı söndürür. Ama gerçek kutularda delikler, dikişler ve kablolar bu büyüyü bozar.');

  // Sol: Faraday portresi + kafes fotoğrafı
  H.photo(ctx, 'img/history/faraday.webp', 70, 196, 250, 310, { t, badge: 'MICHAEL FARADAY', caption: 'Thomas Phillips, 1842 (NPG)', credit: 'Public domain · Wikimedia Commons', alignY: 0.3, kenBurns: 0.03 });
  H.photo(ctx, 'img/history/faraday-cage.webp', 340, 196, 300, 310, { t: t + 4, badge: 'FARADAY KAFESİ', caption: 'Yüksek gerilim arkına karşı koruma gösterimi', credit: 'Antoine Taveneaux, CC BY-SA 3.0', alignY: 0.4, kenBurns: 0.04 });

  // Sağ: alan çizgileri ve iletken küre
  const R = { x: 680, y: 196, w: 850, h: 310 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 22, R.y + 28, 'İLETKEN KABUK — DIŞ ALAN İÇERİYİ GİREMEZ', accent2);
  const cx = R.x + 250, cy = R.y + 178, rad = 92;
  // dış elektrik alan çizgileri (soldan sağa, kabuğa çarpar, etrafından dolanır)
  for (let k = -3; k <= 3; k++) {
    const yy = cy + k * 30;
    const hit = Math.abs(k) <= 2;
    const curve = hit ? Math.sqrt(Math.max(0, rad * rad - (k * 30) * (k * 30))) : 0;
    ctx.save(); ctx.strokeStyle = withAlpha(accent2, 0.55); ctx.lineWidth = 1.8;
    for (let seg = 0; seg < 4; seg++) {
      const off = mod(t * 24, 30);
      const x0 = R.x + 20 + seg * 90 + off;
      const x1 = x0 + 46;
      const bend = (xx) => {
        if (!hit) return yy;
        const dx = xx - cx;
        if (dx < -curve) return yy;
        if (dx > curve) return yy;
        const side = k <= 0 ? -1 : 1;
        const base = side * Math.sqrt(Math.max(0, 1 - Math.pow((dx) / (curve + 4), 2))) * (rad + 16);
        return cy + base + side * 0;
      };
      ctx.beginPath(); ctx.moveTo(x0, bend(x0)); ctx.lineTo(x1, bend(x1)); ctx.stroke();
    }
    ctx.restore();
  }
  // iletken kabuk
  D.circle(ctx, cx, cy, rad, { fill: 'rgba(13,19,34,0.92)', stroke: withAlpha(accent, 0.8), lw: 3 });
  D.circle(ctx, cx, cy, rad - 10, { stroke: withAlpha(accent, 0.25), lw: 1.2 });
  // yüzeydeki yükler
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * TAU + t * 0.1;
    const left = Math.cos(a) < 0;
    D.glowDot(ctx, cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 3.2, left ? accent : C.cyan, 8, left ? 0.75 : 0.4);
  }
  D.text(ctx, '− yükler', cx - rad - 16, cy - rad + 26, { size: 12, family: 'mono', weight: 600, color: accent });
  D.text(ctx, '+ yükler', cx + rad + 16, cy + rad - 20, { size: 12, family: 'mono', weight: 600, color: C.cyan, align: 'right' });
  // içeride dingin alan
  D.glowDot(ctx, cx, cy, 5, C.green, 14, 0.9);
  D.text(ctx, 'içeride E ≈ 0', cx, cy + 28, { size: 13, family: 'mono', weight: 600, color: C.green, align: 'center' });
  D.text(ctx, 'dış alan', R.x + 26, R.y + 54, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(accent2, 0.85) });
  D.text(ctx, 'iletken kabuk', cx, cy - rad - 16, { size: 11.5, family: 'mono', weight: 600, color: accent, align: 'center' });
  // sağ taraf notlar
  D.text(ctx, 'Gerçek kutu kusurları', R.x + 470, R.y + 74, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd' });
  const flaws = [
    ['Havalandırma delikleri', 'boy ≤ λ/2'],
    ['Kapı ve kapak dikişleri', 'iletken conta şart'],
    ['Kutuyu geçen kablolar', 'filtre / feedthrough'],
    ['Düşük frekanslı manyetik alan', 'gövdeden kolayca geçer'],
  ];
  flaws.forEach(([a, b], i) => {
    const y = R.y + 106 + i * 42;
    D.line(ctx, R.x + 470, y + 10, R.x + 498, y + 10, { color: withAlpha(accent, 0.7), lw: 2.4 });
    D.text(ctx, a, R.x + 508, y + 6, { size: 12.8, family: 'body', weight: 650, color: '#f3f7fc' });
    D.text(ctx, b, R.x + 508, y + 23, { size: 10.8, family: 'mono', color: withAlpha(accent2, 0.85) });
  });

  // Alt: mekanizma kartları
  const cards = [
    { t: 'İletkenlik', d: 'Metal yüzeydeki serbest elektronlar dış alanı yeniden dağıtarak iç alanı söndürür.', c: accent2 },
    { t: 'Bütünlük', d: 'En büyük açıklık, ekranlama etkinliğinin üst sınırını belirler; küçük ve çok delik daha iyidir.', c: accent },
    { t: 'Sonlandırma', d: 'Ekran gövdeye 360° bağlanmazsa kablo üzerinden sızan ortak mod akım tüm kazancı siler.', c: C.green },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 493, y = 560, w = 470, h = 118;
    const a = H.ep(u, 0.25 + i * 0.08, 0.4 + i * 0.08);
    H.card(ctx, x, y, w, h, { stroke: withAlpha(c.c, 0.26), alpha: a, r: 16 });
    D.text(ctx, c.t, x + 22, y + 36, { size: 18, family: 'display', weight: 600, color: c.c, alpha: a });
    D.paragraph(ctx, c.d, x + 22, y + 62, w - 44, { size: 12.3, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.48, maxLines: 2 });
    D.roundRect(ctx, x + 22, y + h - 16, w - 44, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 22, y + h - 16, (w - 44) * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.7), 2)), 3, 1.5); ctx.fillStyle = withAlpha(c.c, 0.8 * a); ctx.fill();
  });
  H.strip(ctx, 70, 700, 1460, 'Faraday kafesi bir “kutu” değil, kesintisiz bir yüzey ve doğru sonlandırılmış bir bütündür.', accent2, { size: 13.5, h: 44, alpha: H.ep(u, 0.55, 0.7) });
  D.paragraph(ctx, '1836’daki deneylerden bugünün veri merkezlerine ve uçak gövdelerine kadar aynı ilke geçerlidir: iletken örtü, alanı içeri sokmamak için yüzeyde iş yapar.', 92, 780, 1400, { size: 12.2, weight: 500, color: C.dim, lh: 1.5, maxLines: 2, alpha: H.ep(u, 0.62, 0.76) });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Ekranlama Etkinliği (SE)
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ekranlama Etkinliği (SE)', 'SE = 20·log(E_gelen / E_geçen). Yansıma düşük frekansta, soğurma yüksek frekansta baskındır; soğurma deri derinliğiyle (δ = 66/√f mm, bakır) üstel olarak büyür.');

  // SOL: dalga – levha kesiti
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'SOĞURMA — DERİ DERİNLİĞİ VE KALINLIK', accent);
  // gelen dalga (sol)
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.5 + k / 4, 1);
    const x = 150 - ph * 70;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.8;
    D.plot(ctx, (s) => Math.sin(s * TAU * 2.5 + t * 5 + k), { x, y: 300, w: 44, amp: -52, color: accent2, lw: 2.2, samples: 40 });
    ctx.restore();
  }
  D.text(ctx, 'gelen dalga', 88, 224, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(accent2, 0.85) });
  // yüzeyde yansıma
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.6 + k / 3, 1);
    const x = 190 - ph * 60;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.5;
    D.plot(ctx, (s) => Math.sin(s * TAU * 2.5 - t * 5 + k) * 0.5, { x, y: 396, w: 40, amp: -30, color: accent, lw: 1.8, samples: 30 });
    ctx.restore();
  }
  D.text(ctx, 'yansıyan', 86, 402, { size: 10.8, family: 'mono', color: withAlpha(accent, 0.8) });
  // metal levha
  const wx = 210, wy = 214, ww = 230, wh = 290;
  const g = ctx.createLinearGradient(wx, 0, wx + ww, 0);
  g.addColorStop(0, withAlpha(accent, 0.5)); g.addColorStop(0.12, 'rgba(96,108,140,0.78)'); g.addColorStop(1, 'rgba(40,48,72,0.86)');
  D.roundRect(ctx, wx, wy, ww, wh, 10); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  // içeride sönümlenen dalga: exp(-x/δ)
  const skinPx = 78; // görsel ölçek
  ctx.save(); ctx.beginPath(); ctx.rect(wx + 2, wy, ww - 4, wh); ctx.clip();
  D.plot(ctx, (s) => Math.sin(s * Math.PI * 2 * 7 - t * 5) * Math.exp(-s * 3.2), { x: wx + 6, y: wy + wh / 2, w: ww - 12, amp: -104, color: accent2, lw: 2.6, samples: 140, glow: 10 });
  ctx.restore();
  // deri derinliği ölçüsü
  const dx = wx + 2 + skinPx * 0.72;
  D.line(ctx, wx + 2, wy - 12, dx, wy - 12, { color: C.green, lw: 2 });
  D.line(ctx, dx, wy - 20, dx, wy + wh / 2, { color: withAlpha(C.green, 0.55), lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'δ (deri derinliği)', wx + 4, wy - 22, { size: 11.5, family: 'mono', weight: 600, color: C.green });
  D.text(ctx, 't = 50 µm', wx + ww / 2, wy + wh + 24, { size: 12, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  // geçen dalga (sağ)
  const leak = Math.exp(-3.2);
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.55 + k / 3, 1);
    const x = wx + ww + 16 + ph * 130;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.4;
    D.plot(ctx, (s) => Math.sin(s * TAU * 2.5 + t * 5), { x, y: 350, w: 46, amp: -22, color: C.green, lw: 2, samples: 36 });
    ctx.restore();
  }
  D.text(ctx, 'geçen (zayıf)', wx + ww + 26, 300, { size: 11.5, family: 'mono', weight: 600, color: C.green });

  // Formül kutusu
  H.card(ctx, L.x + 24, L.y + 372, L.w - 48, 100, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  D.text(ctx, 'SE(dB) = A + R + B', L.x + 44, L.y + 410, { size: 24, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'A = 8,686 · t / δ      δ = √(2 / (ω·μ·σ)) ≈ 66 mm / √f', L.x + 44, L.y + 444, { size: 14, family: 'mono', weight: 500, color: accent2 });
  D.text(ctx, 'Her deri derinliği ≈ 8,7 dB soğurma; 1 neper = 8,686 dB.', L.x + 412, L.y + 410, { size: 10.8, family: 'mono', color: C.dim });
  // Tablo: bakır deri derinliği
  const rows = [
    ['50 Hz', '9,35 mm'], ['1 kHz', '2,09 mm'], ['1 MHz', '66 µm'], ['100 MHz', '6,6 µm'], ['1 GHz', '2,1 µm'],
  ];
  rows.forEach(([f, d], i) => {
    const x = L.x + 28 + i * 143, y = L.y + 490;
    const aa = H.ep(u, 0.25 + i * 0.05, 0.4 + i * 0.05);
    D.text(ctx, f, x, y, { size: 11, family: 'mono', weight: 600, color: C.dim, alpha: aa });
    D.text(ctx, d, x, y + 24, { size: 14.5, family: 'mono', weight: 600, color: i >= 3 ? C.green : C.soft, alpha: aa });
    D.roundRect(ctx, x, y + 36, 118, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, x, y + 36, 118 * (0.25 + 0.75 * [0.12, 0.25, 0.5, 0.8, 1][i]) * (0.85 + 0.15 * Math.sin(t * 1.4 + i)), 4, 2); ctx.fillStyle = withAlpha(i >= 3 ? C.green : accent2, 0.8 * aa); ctx.fill();
  });
  D.text(ctx, 'Pratik uyarı: gerçek kutuda SE genellikle dikiş, conta ve kablo sızıntısıyla sınırlanır; düz metal levhanın teorik SE’si çok yüksek çıkar.', L.x + 24, L.y + 560, { size: 11.2, family: 'mono', color: C.dim, maxWidth: L.w - 48 });

  // SAĞ: SE – frekans eğrileri (bakır 30 µm ve 100 µm)
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'BAKIR LEVHA — SOĞURMA + YANSIMA (UZAK ALAN)', accent2);
  const gx = R.x + 66, gy = R.y + 78, gw = R.w - 110, gh = 300;
  const fMin = 1e4, fMax = 1e10, seMax = 160;
  const px = (f) => gx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * gw;
  const py = (v) => gy + gh - (clamp(v, 0, seMax) / seMax) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10].forEach((f) => { ctx.beginPath(); ctx.moveTo(px(f), gy); ctx.lineTo(px(f), gy + gh); ctx.stroke(); });
  [0, 40, 80, 120, 160].forEach((v) => { ctx.beginPath(); ctx.moveTo(gx, py(v)); ctx.lineTo(gx + gw, py(v)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[1e4, '10 kHz'], [1e5, '100 kHz'], [1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz'], [1e10, '10 GHz']].forEach(([f, l], i) => D.text(ctx, l, px(f), gy + gh + 20, { size: 10.2, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 6 ? 'right' : 'center' }));
  [0, 40, 80, 120, 160].forEach((v) => D.text(ctx, `${v}`, gx - 10, py(v), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, 'SE (dB)', gx - 10, gy - 14, { size: 10.8, family: 'mono', color: C.dim, align: 'right' });
  // modeller
  const MU0 = 4 * Math.PI * 1e-7, SIG = 5.8e7;
  const seModel = (f, tUm) => {
    const t = tUm * 1e-6;
    const delta = Math.sqrt(1 / (Math.PI * f * MU0 * SIG));
    const A = 8.686 * t / delta;
    const Rs = Math.sqrt(Math.PI * f * MU0 / SIG);
    const Zs = Math.SQRT2 * Rs;
    const R = 20 * Math.log10(377 / (4 * Zs));
    return { A, R, total: Math.max(0, A + R) };
  };
  const series = [
    { l: '30 µm bakır', col: accent, tUm: 30 },
    { l: '100 µm bakır', col: C.green, tUm: 100 },
  ];
  series.forEach((s, si) => {
    const a = H.ep(u, 0.1 + si * 0.1, 0.26 + si * 0.1);
    ctx.save(); ctx.beginPath();
    for (let j = 0; j <= 130; j++) { const f = fMin * Math.pow(fMax / fMin, j / 130); const v = seModel(f, s.tUm).total; const xx = px(f), yy = py(v); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = withAlpha(s.col, 0.95 * a); ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = s.col; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  });
  // Soğurma / yansıma ayrımı (30 µm)
  ctx.save(); ctx.beginPath();
  for (let j = 0; j <= 130; j++) { const f = fMin * Math.pow(fMax / fMin, j / 130); const v = seModel(f, 30).A; const xx = px(f), yy = py(v); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = withAlpha(C.cyan, 0.85); ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath();
  for (let j = 0; j <= 130; j++) { const f = fMin * Math.pow(fMax / fMin, j / 130); const v = seModel(f, 30).R; const xx = px(f), yy = py(v); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = withAlpha(accent2, 0.85); ctx.lineWidth = 2; ctx.setLineDash([3, 5]); ctx.stroke(); ctx.restore();
  // Lejant
  const leg = [
    { c: accent, l: '30 µm toplam', d: false }, { c: C.green, l: '100 µm toplam', d: false }, { c: C.cyan, l: 'soğurma A (30 µm)', d: true }, { c: accent2, l: 'yansıma R', d: true },
  ];
  leg.forEach((it, i) => {
    const lx = R.x + 26 + (i % 2) * 300, ly2 = R.y + 430 + Math.floor(i / 2) * 26;
    D.line(ctx, lx, ly2, lx + 22, ly2, { color: it.c, lw: 2.6, dash: it.d ? [5, 4] : null });
    D.text(ctx, it.l, lx + 30, ly2 + 4, { size: 11.2, family: 'mono', color: C.soft });
  });
  // Çalışma noktası: 1 MHz, 30 µm
  const mf = 1e6;
  const mm = seModel(mf, 30);
  const mx = px(mf), my = py(mm.total);
  D.line(ctx, mx, gy, mx, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
  D.glowDot(ctx, mx, my, 6, '#fff', 16, 1);
  H.chip(ctx, mx - 6, my - 38, `1 MHz: A=${mm.A.toFixed(1)} dB · R=${mm.R.toFixed(0)} dB`, accent2, { size: 10.4 });
  H.strip(ctx, R.x + 24, R.y + 494, R.w - 48, '1 MHz’de yansıma ~108 dB baskın; 10 GHz’de soğurma öne geçer. Kalınlık ve frekans arttıkça soğurma büyür.', accent, { size: 12, h: 58 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Açıklıklar, Dikişler ve Rezonans
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Açıklıklar, Dikişler ve Rezonans', 'Ekranın en zayıf noktası en büyük açıklığıdır. Sızıntı 20·log(λ/2d) ile azalır; açıklığın boyu yarım dalga boyuna ulaşınca yarık yuva antene dönüşür ve SE sıfıra çöker.');

  // SOL: kutu ve yarık
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'YARIK VE DELİKLERDEN SIZINTI', accent);
  // kutu
  const bx = L.x + 80, by = L.y + 96, bw = 360, bh = 260;
  ctx.save(); ctx.fillStyle = 'rgba(110,122,150,0.22)'; ctx.strokeStyle = withAlpha(accent, 0.7); ctx.lineWidth = 3;
  ctx.fillRect(bx, by, bw, bh); ctx.strokeRect(bx, by, bw, bh); ctx.restore();
  // iç mesh
  ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
  ctx.strokeStyle = withAlpha(accent2, 0.14); ctx.lineWidth = 1;
  for (let d = -bh; d <= bw; d += 22) { ctx.beginPath(); ctx.moveTo(bx + d, by); ctx.lineTo(bx + d + bh, by + bh); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx + d, by + bh); ctx.lineTo(bx + d + bh, by); ctx.stroke(); }
  ctx.restore();
  // yarık (üst duvarda) — boyu 15 cm / ölçek
  const slotW = 150, slotX = bx + bw / 2 - slotW / 2, slotY = by - 4;
  ctx.save(); ctx.fillStyle = '#070b15'; D.roundRect(ctx, slotX, slotY, slotW, 12, 3); ctx.fill();
  ctx.strokeStyle = C.amber; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); D.roundRect(ctx, slotX, slotY, slotW, 12, 3); ctx.stroke(); ctx.restore();
  D.text(ctx, 'yarık d = 15 cm  →  λ/2 rezonansı 1 GHz', bx + bw / 2, by - 22, { size: 11.8, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  // içeride sızan dalga (animasyonlu)
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.6 + k / 3, 1);
    const r = 20 + ph * 86;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.6; ctx.strokeStyle = C.amber; ctx.lineWidth = 2.2; ctx.shadowColor = C.amber; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(bx + bw / 2, by + 8, r, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.restore();
  }
  // dışarıdan gelen dalgalar
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.45 + k / 4, 1);
    const yy = by - 60 - ph * 30;
    ctx.save(); ctx.globalAlpha = 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + k)); ctx.strokeStyle = accent2; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx + 40, by - 70 + k * 12); ctx.lineTo(bx + bw - 40, by - 70 + k * 12); ctx.stroke(); ctx.restore();
  }
  // içerde kalan alan (küçük)
  D.glowDot(ctx, bx + bw / 2, by + bh - 46, 4, C.green, 10, 0.8);
  D.text(ctx, 'içeride sızıntı', bx + bw / 2, by + bh - 24, { size: 10.5, family: 'mono', color: C.green, align: 'center' });
  // petek / conta görselleri (sağ)
  const px0 = L.x + 500;
  D.text(ctx, 'Havalandırma: petek dalga kılavuzu', px0, L.y + 110, { size: 12.5, family: 'body', weight: 650, color: '#f3f7fc' });
  // petek hücreleri (altıgen)
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const hx = px0 + 22 + c * 38 + (r % 2) * 19, hy = L.y + 138 + r * 28;
    const pts = []; for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU + Math.PI / 6; pts.push([hx + Math.cos(a) * 15, hy + Math.sin(a) * 15]); }
    D.polygon(ctx, pts, { stroke: withAlpha(C.cyan, 0.65), lw: 1.6, fill: 'rgba(8,13,24,0.7)' });
    // dalga kılavuzu sönümü: içeride sönümlenen nokta
    const ph = mod(t * 0.8 + c * 0.2, 1);
    D.circle(ctx, hx, hy, 2.4, { fill: withAlpha(C.cyan, 0.7 * (1 - ph)) });
  }
  D.text(ctx, 'kesme frekansı altında söndürür', px0, L.y + 238, { size: 10.5, family: 'mono', color: withAlpha(C.cyan, 0.8) });
  D.text(ctx, 'Dikiş: iletken conta', px0, L.y + 286, { size: 12.5, family: 'body', weight: 650, color: '#f3f7fc' });
  // conta görseli
  D.line(ctx, px0, L.y + 322, px0 + 190, L.y + 322, { color: 'rgba(255,255,255,0.35)', lw: 4 });
  D.line(ctx, px0, L.y + 338, px0 + 190, L.y + 338, { color: 'rgba(255,255,255,0.35)', lw: 4 });
  D.line(ctx, px0, L.y + 321, px0 + 190, L.y + 321, { color: C.green, lw: 3, dash: [6, 4] });
  D.text(ctx, 'iletken conta / parmak yay', px0 + 96, L.y + 362, { size: 10.5, family: 'mono', color: C.green, align: 'center' });

  // Formül kartı
  H.card(ctx, L.x + 24, L.y + 400, L.w - 48, 164, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'SE_açıklık ≈ 20 · log₁₀(λ / (2d))', L.x + 44, L.y + 438, { size: 22, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'n delik aynı boyutta ise:  SE ≈ 20·log(λ/2d) − 20·log(n)', L.x + 44, L.y + 472, { size: 13.5, family: 'mono', color: accent2 });
  D.paragraph(ctx, 'd en büyük boyuttur (yarıkta uzunluk, yuvarlak delikte çap). d = λ/2 olduğunda SE = 0 dB: açıklık yarım dalga rezonansına girer ve yuva anten gibi ışır. 1 GHz’de λ = 30 cm; 15 cm’lik bir yarık tam rezonanstır.', L.x + 44, L.y + 500, L.w - 88, { size: 12.2, weight: 500, color: C.soft, lh: 1.48, maxLines: 3 });

  // SAĞ: açıklık SE eğrileri
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'YARIK BOYUNA GÖRE AÇIKLIK KAYBI — 0,3 … 6 GHz', accent2);
  const gx = R.x + 62, gy = R.y + 78, gw = R.w - 104, gh = 280;
  const fMin = 3e8, fMax = 6e9;
  const px = (f) => gx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * gw;
  const py = (v) => gy + gh - (clamp(v, 0, 50) / 50) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [3e8, 1e9, 2e9, 3e9, 6e9].forEach((f) => { ctx.beginPath(); ctx.moveTo(px(f), gy); ctx.lineTo(px(f), gy + gh); ctx.stroke(); });
  [0, 10, 20, 30, 40, 50].forEach((v) => { ctx.beginPath(); ctx.moveTo(gx, py(v)); ctx.lineTo(gx + gw, py(v)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[3e8, '0,3 GHz'], [5e8, '0,5'], [1e9, '1 GHz'], [2e9, '2 GHz'], [3e9, '3 GHz'], [6e9, '6 GHz']].forEach(([f, l], i) => D.text(ctx, l, px(f), gy + gh + 20, { size: 10.5, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 5 ? 'right' : 'center' }));
  [0, 10, 20, 30, 40, 50].forEach((v) => D.text(ctx, `${v}`, gx - 10, py(v), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, 'açıklık SE (dB)', gx - 10, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  const slots = [
    { d: 0.03, col: C.green, res: 5.0 },
    { d: 0.05, col: C.cyan, res: 3.0 },
    { d: 0.15, col: C.amber, res: 1.0 },
  ];
  slots.forEach((s, si) => {
    const a = H.ep(u, 0.08 + si * 0.08, 0.22 + si * 0.08);
    const fRes = 299792458 / (2 * s.d);
    // eğri: f < fRes → 20log(λ/2d), f >= fRes → 0
    const pts = [];
    for (let j = 0; j <= 140; j++) {
      const f = fMin * Math.pow(fMax / fMin, j / 140);
      const lam = 299792458 / f;
      const v = f >= fRes ? 0 : Math.max(0, 20 * Math.log10(lam / (2 * s.d)));
      pts.push([px(f), py(v), v, f]);
    }
    ctx.save(); ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.strokeStyle = withAlpha(s.col, 0.95 * a); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = s.col; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    // rezonans işaretçisi
    if (fRes <= fMax) {
      if (si === 2) D.line(ctx, px(fRes), gy, px(fRes), gy + gh, { color: withAlpha(C.amber, 0.5 * a), lw: 1.4, dash: [4, 5] });
      D.glowDot(ctx, px(fRes), py(0), 5.5 * (1 + 0.15 * Math.sin(t * 3 + si)), s.col, 12, a);
      D.text(ctx, `${fRes >= 1e9 ? `${fRes / 1e9} GHz` : `${fRes / 1e6} MHz`}`, px(fRes) + (si === 0 ? 8 : -8), py(0) + (si === 0 ? -12 : -14), { size: 10.5, family: 'mono', weight: 700, color: s.col, align: si === 0 ? 'left' : 'right', alpha: a });
    }
  });
  // lejant
  slots.forEach((s, i) => {
    const lx = R.x + 26 + i * 206, ly2 = R.y + 404;
    D.line(ctx, lx, ly2, lx + 22, ly2, { color: s.col, lw: 3 });
    D.text(ctx, `yarık d = ${s.d * 100} cm`, lx + 30, ly2 + 4, { size: 11.4, family: 'mono', color: C.soft });
  });
  // Rezonans vurgu kutusu
  H.card(ctx, R.x + 24, R.y + 428, R.w - 48, 132, { fill: withAlpha(C.amber, 0.06), stroke: withAlpha(C.amber, 0.25), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 456, 'REZONANS: λ/2 NE KADAR YAKINSA SIZINTI O KADAR BÜYÜK', C.amber, { size: 10.5 });
  const facts = [
    ['f_res = c / (2d)', '15 cm → 1 GHz'],
    ['d = 5 cm', 'f_res = 3 GHz'],
    ['Çözüm', 'küçük delik, iletken conta, petek'],
  ];
  facts.forEach(([a1, b1], i) => {
    const xx = R.x + 44 + i * 196;
    D.text(ctx, a1, xx, R.y + 492, { size: 11.2, family: 'mono', weight: 700, color: C.soft });
    D.text(ctx, b1, xx, R.y + 518, { size: i === 2 ? 11.2 : 13.5, family: i === 2 ? 'mono' : 'mono', weight: 600, color: i === 2 ? C.green : '#f5f8fd', maxWidth: 184 });
  });
  D.text(ctx, 'Deneysel doğrulama: “Ekranlama Etkinliği & Açıklık Rezonansı” laboratuvarı (L)', R.x + 24, R.y + 580, { size: 10.8, family: 'mono', color: C.dim });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Ferrit ve Ekran Sonlandırma (fotoğraflı)
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ferrit ve Ekran Sonlandırma', 'Ekran ancak doğru sonlandırılırsa çalışır: 360° metal kelepçe kazanç sağlar, damlama teli siler. Ferrit ise ekran değil, hedef frekansta kayıplı bir empedanstır.');

  // SOL: 360° vs pigtail + foto
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'EKRAN SONLANDIRMA — DOĞRU VE YANLIŞ', accent);
  // Doğru
  H.card(ctx, L.x + 24, L.y + 56, L.w - 48, 118, { fill: withAlpha(C.green, 0.06), stroke: withAlpha(C.green, 0.28), r: 14 });
  D.text(ctx, 'DOĞRU — 360° kelepçe', L.x + 44, L.y + 86, { size: 15.5, family: 'display', weight: 600, color: C.green });
  // kablo kesiti + kelepçe + gövde
  const correct = (x, y) => {
    D.line(ctx, x, y, x + 150, y, { color: 'rgba(255,255,255,0.4)', lw: 2.4 });
    D.roundRect(ctx, x + 60, y - 14, 48, 28, 6); ctx.fillStyle = withAlpha(C.green, 0.5); ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.stroke();
    D.roundRect(ctx, x + 150, y - 38, 100, 76, 8); ctx.fillStyle = 'rgba(110,122,150,0.3)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, 'şasi', x + 200, y + 5, { size: 12, family: 'mono', weight: 600, color: C.soft, align: 'center' });
    for (let k = 0; k < 3; k++) {
      const ph = mod(t * 0.6 + k / 3, 1);
      D.glowDot(ctx, x + 60 + ph * 140, y, 3.2, C.green, 10, (1 - ph) * 0.8 + 0.1);
    }
  };
  correct(L.x + 50, L.y + 128);
  D.paragraph(ctx, 'Ekran tüm çevresiyle metal arka kabuğa ve şasiye bağlanır. HF akım için kısa, geniş ve kesintisiz yol; ekranlama etkinliği korunur.', L.x + 390, L.y + 108, 340, { size: 11.8, weight: 500, color: C.soft, lh: 1.45, maxLines: 3 });
  // Yanlış
  H.card(ctx, L.x + 24, L.y + 186, L.w - 48, 118, { fill: withAlpha(C.red, 0.06), stroke: withAlpha(C.red, 0.28), r: 14 });
  D.text(ctx, 'YANLIŞ — damlama teli (pigtail)', L.x + 44, L.y + 216, { size: 15.5, family: 'display', weight: 600, color: C.red });
  const wrong = (x, y) => {
    D.line(ctx, x, y, x + 150, y, { color: 'rgba(255,255,255,0.4)', lw: 2.4 });
    // ince uzun tel + kıvrım
    ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 60; i++) { const s = i / 60; const xx = x + 100 + s * 96; const yy = y + Math.sin(s * TAU * 5) * 12 + s * 10; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.stroke(); ctx.restore();
    D.roundRect(ctx, x + 196, y - 26, 74, 66, 8); ctx.fillStyle = 'rgba(110,122,150,0.3)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, 'şasi', x + 233, y + 14, { size: 11, family: 'mono', weight: 600, color: C.soft, align: 'center' });
    // sızan dalga
    for (let k = 0; k < 3; k++) {
      const ph = mod(t * 0.6 + k / 3, 1);
      ctx.save(); ctx.globalAlpha = (1 - ph) * 0.6; ctx.strokeStyle = C.red; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x + 52, y, 16 + ph * 44, -0.8, 0.8); ctx.stroke(); ctx.restore();
    }
    D.text(ctx, '≈ 63 Ω @ 100 MHz', x + 146, y + 34, { size: 10.2, family: 'mono', weight: 600, color: C.red, align: 'center' });
  };
  wrong(L.x + 50, L.y + 258);
  D.paragraph(ctx, '100 mm’lik ince tel yaklaşık 100 nH endüktans ekler: 100 MHz’de 63 Ω. Yüksek frekanslı ortak mod akım şasiye geçemez, dışarı sızar.', L.x + 390, L.y + 238, 340, { size: 11.8, weight: 500, color: C.soft, lh: 1.45, maxLines: 3 });

  // Ferrit fotoğrafı + kart
  H.photo(ctx, 'img/history/ferrite-clamp.webp', L.x + 24, L.y + 324, 280, 190, { t, badge: 'FERRİT KLİPS', caption: 'Kabloya takılan bölünmüş ferrit çekirdek', credit: 'Karl-Martin Skontorp, CC BY 2.0', alignY: 0.45 });
  D.text(ctx, 'Ferrit = kayıplı empedans', L.x + 328, L.y + 348, { size: 16, family: 'display', weight: 600, color: accent2 });
  const notes = [
    'Kablonun tamamı çekirdekten geçer: ortak mod akım manyetik akıyı toplar.',
    'Z = R + jX; hedef frekansın üzerinde R baskın olur ve gürültüyü ısıya çevirir.',
    'Ekran yerine geçmez; ekran + ferrit birlikte kullanılır.',
    'DC akım arttıkça doyum riski: anma akımına ve sıcaklığa bak.',
  ];
  notes.forEach((n, i) => {
    D.circle(ctx, L.x + 334, L.y + 378 + i * 30, 3, { fill: withAlpha(accent2, 0.85) });
    D.text(ctx, n, L.x + 346, L.y + 383 + i * 30, { size: 11.4, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 360 });
  });

  // SAĞ: ferrit empedans eğrisi
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'FERRİT BONCUK — EMPEDANSIN FREKANSA GÖRE DEĞİŞİMİ', accent2);
  const gx = R.x + 64, gy = R.y + 82, gw = R.w - 110, gh = 280;
  const fMin = 1e6, fMax = 1e10, zMax = 1200;
  const px = (f) => gx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * gw;
  const py = (z) => gy + gh - (clamp(z, 0, zMax) / zMax) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [1e6, 1e7, 1e8, 1e9, 1e10].forEach((f) => { ctx.beginPath(); ctx.moveTo(px(f), gy); ctx.lineTo(px(f), gy + gh); ctx.stroke(); });
  [0, 300, 600, 900, 1200].forEach((z) => { ctx.beginPath(); ctx.moveTo(gx, py(z)); ctx.lineTo(gx + gw, py(z)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz'], [1e10, '10 GHz']].forEach(([f, l], i) => D.text(ctx, l, px(f), gy + gh + 20, { size: 10.5, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 4 ? 'right' : 'center' }));
  [0, 300, 600, 900, 1200].forEach((z) => D.text(ctx, `${z}`, gx - 10, py(z), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, '|Z| (Ω)', gx - 10, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // Model: 600 Ω @ 100 MHz boncuk
  const bead = (f) => {
    const u2 = f / 100e6;
    const R2 = 2 * 600 * u2 / (1 + u2 * u2);
    const X2 = 0.45 * 600 * (1 - u2) / (1 + u2 * u2);
    return { R: R2, X: X2, Z: Math.hypot(R2, X2) };
  };
  const drawB = (sel, col, lw, dash) => {
    ctx.save(); ctx.beginPath();
    for (let j = 0; j <= 150; j++) { const f = fMin * Math.pow(fMax / fMin, j / 150); const z = sel(bead(f)); const xx = px(f), yy = py(z); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); if (!dash) { ctx.shadowColor = col; ctx.shadowBlur = 12; } ctx.stroke(); ctx.restore();
  };
  drawB((b) => b.Z, accent2, 3.2, null);
  drawB((b) => b.R, C.green, 2.2, [6, 5]);
  drawB((b) => b.X, C.cyan, 2.2, [3, 5]);
  // 100 MHz işaretçi
  const mz = bead(100e6);
  D.line(ctx, px(100e6), gy, px(100e6), gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
  D.glowDot(ctx, px(100e6), py(mz.Z), 6, '#fff', 16, 1);
  H.chip(ctx, px(100e6) - 164, py(mz.Z) - 50, '|Z| = 600 Ω @ 100 MHz → IL ≈ 22,3 dB', accent2, { size: 10.5 });
  // lejant
  [{ l: '|Z| toplam', c: accent2, d: false }, { l: 'R (kayıp)', c: C.green, d: true }, { l: 'X (reaktif)', c: C.cyan, d: true }].forEach((it, i) => {
    const lx = R.x + 26 + i * 196, ly2 = R.y + 404;
    D.line(ctx, lx, ly2, lx + 22, ly2, { color: it.c, lw: 2.6, dash: it.d ? [5, 4] : null });
    D.text(ctx, it.l, lx + 30, ly2 + 4, { size: 11.4, family: 'mono', color: C.soft });
  });
  // Notlar
  H.card(ctx, R.x + 24, R.y + 428, R.w - 48, 132, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 456, 'SEÇİM KRİTERLERİ', accent, { size: 10.5 });
  const crit = [
    ['Hedef frekans', 'Empedans eğrisi tepe noktası hedefe yakın olmalı'],
    ['Anma akımı ve doyum', 'Yüksek DC akım R’yi düşürür'],
    ['Sıcaklık ve boyut', 'Isınma ve sığma payı bırakılmalı'],
  ];
  crit.forEach(([a1, b1], i) => {
    const y = R.y + 482 + i * 25;
    D.text(ctx, a1, R.x + 44, y, { size: 11, family: 'mono', weight: 700, color: accent2, maxWidth: 170 });
    D.text(ctx, b1, R.x + 220, y, { size: 11.2, family: 'body', weight: 500, color: C.soft, maxWidth: R.w - 250 });
  });
}

export function renderCh04(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
