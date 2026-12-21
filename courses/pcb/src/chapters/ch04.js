// Bölüm 04 — Dönüş Yolları ve Toprak (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Akım Nereden Döner?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Akım Nereden Döner?', 'Sinyal akımı yükten kaynağa dönmek zorundadır. Yüksek frekansta dönüş, en küçük endüktanslı yoldan — izin tam altından akar.');
  const c = clock;

  // Sol: yüksek frekans — dönüş izin altında
  const drawSection = (x, y, w, h, opts) => {
    const { mode = 'hf', col = a, alpha = 1, title = '', sub = '' } = opts;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18, alpha });
    D.tag(ctx, x + 20, y + 30, title, { color: '#06100a', bg: col, size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6 });
    D.text(ctx, sub, x + w - 20, y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
    const subTop = y + 108, subBot = y + h - 96;
    // dielektrik
    const sg = ctx.createLinearGradient(0, subTop, 0, subBot);
    sg.addColorStop(0, 'rgba(110,80,34,0.7)'); sg.addColorStop(1, 'rgba(58,40,17,0.85)');
    ctx.fillStyle = sg; ctx.fillRect(x + 28, subTop, w - 56, subBot - subTop);
    // toprak düzlemi
    ctx.fillStyle = '#f6d36b'; ctx.fillRect(x + 28, subBot, w - 56, 18);
    D.text(ctx, 'GND düzlemi', x + 34, subBot + 36, { size: 10, family: 'mono', weight: 600, color: '#f6d36b' });
    // iz
    const tx = x + w * 0.46, tw = 64;
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 12;
    ctx.fillStyle = '#f6b64e'; ctx.fillRect(tx - tw / 2, subTop - 14, tw, 14);
    ctx.restore();
    D.text(ctx, 'İZ', tx, subTop - 24, { size: 11, family: 'mono', weight: 700, color: '#f6d36b', align: 'center' });
    // ileri akım okları
    for (let k = 0; k < 3; k++) {
      const s = mod(c * 0.3 + k / 3, 1);
      const px = lerp(x + 56, x + w - 56, s);
      const dir = 1;
      ctx.save(); ctx.translate(px, subTop - 7); ctx.scale(dir, 1);
      ctx.fillStyle = '#fff3c8'; ctx.shadowColor = '#f6b64e'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-5, -5); ctx.lineTo(-2, 0); ctx.lineTo(-5, 5); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // dönüş akımı (düzlem içinde, ters yön)
    const spread = mode === 'hf' ? 46 : 150;
    if (mode === 'hf') {
      const grad = ctx.createLinearGradient(0, subBot, 0, subBot + 18);
      grad.addColorStop(0, 'rgba(163,230,53,0.95)'); grad.addColorStop(0.55, 'rgba(163,230,53,0.35)'); grad.addColorStop(1, 'rgba(163,230,53,0)');
      ctx.fillStyle = grad; ctx.fillRect(tx - spread, subBot, spread * 2, 18);
      // dönüş noktaları
      for (let k = 0; k < 4; k++) {
        const s = 1 - mod(c * 0.3 + k / 4, 1);
        const px = lerp(x + 56, x + w - 56, s);
        D.glowDot(ctx, px, subBot + 6, 3.6, '#eaffc8', 12, 1);
      }
      // alan çizgileri (küçük çevrim)
      for (let i = 0; i < 5; i++) {
        const xx = tx - 40 + i * 20;
        ctx.strokeStyle = withAlpha(a, 0.28); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(xx, subTop + 10, 8, 34, 0, 0, TAU); ctx.stroke();
      }
      D.text(ctx, 'dönüş akımı doğrudan izin altında', tx, subBot + 54, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
    } else {
      // düşük frekans: geniş yayılım, büyük çevrim
      ctx.fillStyle = 'rgba(249,115,22,0.35)';
      ctx.fillRect(x + 30, subBot, w - 60, 18);
      for (let k = 0; k < 4; k++) {
        const s = 1 - mod(c * 0.2 + k / 4, 1);
        const px = lerp(x + 56, x + w - 56, s);
        const py = subBot + 6 + (k % 2 ? 4 : -2);
        D.glowDot(ctx, px, py, 3.2, '#ffd9b8', 10, 0.85);
      }
      D.text(ctx, 'dönüş akımı düzleme dağılır (en düşük direnç)', x + w / 2, subBot + 54, { size: 11.5, family: 'mono', weight: 600, color: '#fb923c', align: 'center' });
    }
    return { tx, subTop, subBot };
  };

  drawSection(60, 200, 720, 300, { mode: 'hf', col: a, title: 'YÜKSEK FREKANS · düşük endüktans', sub: 'dönüş izin hemen altında' });
  drawSection(60, 520, 720, 190, { mode: 'lf', col: '#fb923c', title: 'DC / DÜŞÜK FREKANS · düşük direnç', sub: 'dönüş düzleme yayılır' });

  // Sağ: çevrim ve formül
  D.panel(ctx, 810, 200, 730, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'AKIM BİR ÇEVRİM KAPATIR', 834, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // çevrim diyagramı: giden + dönen
  const lx = 880, ly = 300, lw = 600;
  D.line(ctx, lx, ly, lx + lw, ly, { color: '#f6b64e', lw: 7 });
  D.line(ctx, lx, ly + 120, lx + lw, ly + 120, { color: '#f6d36b', lw: 5 });
  P.flowAlong(ctx, [[lx, ly], [lx + lw, ly]], c, { count: 5, speed: 0.32, color: '#fff', size: 4, shape: 'arrow', tail: 0 });
  P.flowAlong(ctx, [[lx + lw, ly + 120], [lx, ly + 120]], c, { count: 5, speed: 0.32, color: '#fff', size: 4, shape: 'arrow', tail: 0 });
  D.text(ctx, 'giden akım I', lx + lw / 2, ly - 16, { size: 12, family: 'mono', weight: 600, color: '#f6b64e', align: 'center' });
  D.text(ctx, 'dönen akım I (ters yön)', lx + lw / 2, ly + 146, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  // çevrim alanı göstergesi
  const breath = 0.6 + 0.4 * Math.sin(c * 1.4);
  D.panel(ctx, lx + 150, ly + 26, 300, 68, { fill: withAlpha(a, 0.06 + 0.08 * breath), stroke: withAlpha(a, 0.4), r: 10 });
  D.text(ctx, 'çevrim alanı A', lx + 300, ly + 55, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'A küçük → L küçük → EMI az', lx + 300, ly + 78, { size: 11.5, family: 'body', color: 'rgba(220,234,250,0.72)', align: 'center' });

  // Formüller
  D.panel(ctx, 834, 460, 682, 92, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'L_çevrim ≈ μ₀·h·ℓ / w', 854, 498, { size: 19, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'h: dielektrik kalınlığı · ℓ: hat uzunluğu · w: dönüş genişliği', 854, 530, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  // anahtar kelime kartları
  const cards = [
    ['Frekans düşük', 'direnç belirler', 'akım en kısa/kolay dirençli yolu seçer', '#fb923c'],
    ['Frekans yüksek', 'endüktans belirler', 'akım en küçük çevrim alanını seçer', a],
    ['Tasarımcıya düşen', 'kesintisiz düzlem', 'iz nereye giderse dönüşü de altından gider', b],
  ];
  cards.forEach(([k, v, s, col], i) => {
    const x = 834 + i * 232;
    const ap = ep(u, 0.12 + i * 0.08, 0.3 + i * 0.08);
    D.panel(ctx, x, 572, 218, 98, { fill: D.mix('#08101c', col, 0.07), stroke: withAlpha(col, 0.34), r: 13, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, x + 14, 596, { size: 10.5, family: 'mono', weight: 700, color: col, ls: 0.6, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, v, x + 14, 620, { size: 15, family: 'display', weight: 600, color: '#f5f9fe', alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, s, x + 14, 642, 190, { size: 10.6, color: 'rgba(214,228,246,0.64)', lh: 1.35, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });
}

// ===========================================================================
// SAHNE 2 — Split Plane: Yarığı Geçmek
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Split Plane: Yarığı Geçmek', 'Toprak düzlemindeki yarık, üzerinden geçen hızlı sinyalin dönüş yolunu keser: çevrim büyür, endüktans ve emisyon artar.');
  const c = clock;

  // Sol: perspektif benzeri üstten görünüm: iz yatay, altında düzlem + dikey yarık
  D.panel(ctx, 60, 200, 900, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'YARIK ÜZERİNDEN GEÇEN İZ — DÖNÜŞ YOLU', { color: '#0b0a1f', bg: '#a78bfa', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // düzlem
  const px = 110, py = 300, pw = 800, ph = 310;
  D.roundRect(ctx, px, py, pw, ph, 14); ctx.fillStyle = 'rgba(18,58,72,0.78)'; ctx.fill(); ctx.strokeStyle = 'rgba(90,215,232,0.4)'; ctx.lineWidth = 1.4; ctx.stroke();
  // yarık (dikey)
  const slotX = 560, slotW = 34;
  ctx.fillStyle = '#050b12'; ctx.fillRect(slotX - slotW / 2, py + 4, slotW, ph - 8);
  D.line(ctx, slotX - slotW / 2, py + 4, slotX - slotW / 2, py + ph - 4, { color: 'rgba(251,113,133,0.7)', lw: 1.6 });
  D.line(ctx, slotX + slotW / 2, py + 4, slotX + slotW / 2, py + ph - 4, { color: 'rgba(251,113,133,0.7)', lw: 1.6 });
  D.text(ctx, 'TOPRAK YARIĞI (split)', slotX, py + ph - 16, { size: 11, family: 'mono', weight: 600, color: '#fb7185', align: 'center' });
  // üstteki iz
  const traceY = 360;
  D.line(ctx, px + 20, traceY, px + pw - 20, traceY, { color: '#f6b64e', lw: 8 });
  D.line(ctx, px + 20, traceY, px + pw - 20, traceY, { color: '#ffe2a1', lw: 2 });
  P.flowAlong(ctx, [[px + 20, traceY], [px + pw - 20, traceY]], c, { count: 5, speed: 0.3, color: '#fff', size: 4, shape: 'arrow' });
  D.text(ctx, 'sinyal izi', px + 26, traceY - 18, { size: 11, family: 'mono', weight: 700, color: '#f6d36b' });
  // dönüş yolu: izin altından gelir, yarığın sol kenarında aşağı iner, yarığın ucundan dolaşır (alt kenar) ve tekrar yukarı çıkar
  const retPath = [[px + 20, traceY + 36], [slotX - slotW / 2 - 22, traceY + 36], [slotX - slotW / 2 - 22, py + ph - 26], [slotX + slotW / 2 + 22, py + ph - 26], [slotX + slotW / 2 + 22, traceY + 36], [px + pw - 20, traceY + 36]];
  P.strokePolyline(ctx, retPath, { color: withAlpha(a, 0.22), lw: 16 });
  P.strokePolyline(ctx, retPath, { color: a, lw: 3.2, glow: 10 });
  P.flowAlong(ctx, retPath, c, { count: 7, speed: 0.2, color: '#f7ffe0', size: 4, tail: 3 });
  D.text(ctx, 'dönüş akımı yarığın etrafını dolaşır', slotX + 110, py + ph - 40, { size: 11.5, family: 'mono', weight: 600, color: a });
  // büyük çevrim vurgusu
  ctx.save();
  ctx.strokeStyle = withAlpha('#fb7185', 0.5); ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]);
  D.roundRect(ctx, px + 40, traceY, (slotX - 22) - (px + 40), py + ph - 26 - traceY, 14); ctx.stroke();
  ctx.restore();
  D.tag(ctx, px + 190, 480, 'BÜYÜK ÇEVRİM ALANI', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.16)', border: 'rgba(251,113,133,0.45)', size: 10.5, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  // yarık kenarından yayılan gürültü
  for (let i = 0; i < 4; i++) {
    const ph2 = mod(c * 0.5 + i / 4, 1);
    D.circle(ctx, slotX, traceY + 30, 26 + ph2 * 90, { stroke: withAlpha('#fb7185', (1 - ph2) * 0.45), lw: 2 });
  }
  D.text(ctx, 'yarık kenarı anten gibi ışır', slotX + 16, traceY - 46, { size: 11, family: 'mono', weight: 600, color: '#fb7185' });

  // Sağ: karşılaştırma + fotoğraf
  const compare = [
    { t: 'KESİNTİSİZ DÜZLEM', col: a, rows: ['Dönüş izin hemen altında', 'Küçük çevrim alanı', 'Düşük endüktans · düşük EMI', 'Γ ≈ 0, temiz kenar'], ok: true },
    { t: 'YARIK / SPLIT', col: '#fb7185', rows: ['Dönüş yarığın ucuna dolaşır', 'Çevrim alanı birkaç kat büyür', 'Endüktans ve yansıma artar', 'Yarık kenarı ışıma yapar'], ok: false },
  ];
  compare.forEach((cm, i) => {
    const x = 986 + i * 280, y = 200, w = 264;
    const ap = ep(u, 0.06 + i * 0.1, 0.24 + i * 0.1);
    D.panel(ctx, x, y, w, 208, { fill: D.mix('#08101c', cm.col, 0.07), stroke: withAlpha(cm.col, 0.4), r: 16, alpha: 0.35 + 0.65 * ap });
    D.circle(ctx, x + 24, y + 28, 9, { fill: withAlpha(cm.col, 0.2), stroke: cm.col, lw: 1.6 });
    ctx.save(); ctx.strokeStyle = cm.col; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath();
    if (cm.ok) { ctx.moveTo(x + 19, y + 28); ctx.lineTo(x + 23, y + 32); ctx.lineTo(x + 30, y + 24); } else { ctx.moveTo(x + 19, y + 23); ctx.lineTo(x + 29, y + 33); ctx.moveTo(x + 29, y + 23); ctx.lineTo(x + 19, y + 33); }
    ctx.stroke(); ctx.restore();
    D.text(ctx, cm.t, x + 42, y + 33, { size: 12, family: 'mono', weight: 700, color: cm.col, ls: 0.6, alpha: 0.35 + 0.65 * ap });
    cm.rows.forEach((r, k) => D.text(ctx, r, x + 18, y + 72 + k * 30, { size: 11.8, family: 'body', weight: 500, color: 'rgba(222,234,248,0.8)', alpha: 0.35 + 0.65 * ap, maxWidth: 228 }));
  });
  // gerçek fotoğraf
  D.photoCard(ctx, 'img/history/pcb-bare.webp', 986, 424, 544, 190, {
    t: c, accent: '#f6d36b', badge: 'GERÇEK KART', caption: 'Tek taraflı radyo kartı: dönüş yolu izlere ve tellere bağımlı · Mister rf, CC BY-SA 4.0', alignY: 0.5, r: 16,
  });
  D.paragraph(ctx, 'Çözüm: hızlı sinyali yarığın üzerinden geçirmeyin; geçmesi gerekiyorsa dönüş yolunu hemen yakınında köprü kondansatörü veya dikiş via’larıyla kapatın.', 990, 644, 540, { size: 12.6, weight: 500, color: 'rgba(226,238,252,0.82)', lh: 1.5, maxLines: 2 });
}

// ===========================================================================
// SAHNE 3 — Via Geçişi ve Dönüş Via'sı
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Via Geçişi ve Dönüş Via’sı', 'Sinyal katman değiştirirken dönüş akımı da düzlem değiştirmek zorundadır; sinyal viasının yanındaki dönüş viası bu geçişi kısaltır.');
  const c = clock;

  // İki durum: sol (dönüş viası yok — uzun dönüş), sağ (dönüş viası var — kısa)
  const drawCase = (x, withReturn, title, col, alpha) => {
    const y = 200, w = 700, h = 440;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(7,13,24,0.84)', stroke: withAlpha(col, 0.3), r: 18, alpha });
    D.tag(ctx, x + 22, y + 30, title, { color: '#06100a', bg: col, size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6, alpha });
    // katmanlar: L1 üst sinyal, L2 GND, L3 PWR, L4 alt sinyal
    const lx = x + 40, lw = w - 80;
    const l1 = y + 88, l2 = y + 186, l3 = y + 250, l4 = y + 338;
    D.text(ctx, 'L1 · SİNYAL', lx, l1 - 12, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
    D.text(ctx, 'L2 · GND', lx, l2 - 8, { size: 10, family: 'mono', weight: 600, color: b });
    D.text(ctx, 'L3 · PWR', lx, l3 - 8, { size: 10, family: 'mono', weight: 600, color: '#fbbf24' });
    D.text(ctx, 'L4 · SİNYAL', lx, l4 - 12, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
    // dielektrik
    ctx.fillStyle = 'rgba(90,64,28,0.45)'; ctx.fillRect(lx, l1, lw, l4 - l1);
    // düzlemler (via geçişinin etrafında anti-pad boşlukları hariç)
    const sigX = x + w * 0.38;
    const retX = withReturn ? sigX + 74 : x + w * 0.78;
    const gapW = 24;
    const drawPlane = (yy, col2, label2) => {
      ctx.fillStyle = withAlpha(col2, 0.7);
      ctx.fillRect(lx, yy - 4, Math.max(0, sigX - gapW - lx), 8);
      ctx.fillRect(sigX + gapW, yy - 4, lw - (sigX + gapW - lx), 8);
      if (withReturn) {
        // dönüş viası için de boşluk
        ctx.fillStyle = withAlpha(col2, 0.7);
        // basitçe düzlem üzerine koyu anti-pad çiz
        D.circle(ctx, retX, yy, 11, { fill: '#07101a', stroke: withAlpha(col2, 0.6), lw: 1.2 });
      }
    };
    drawPlane(l2, b); drawPlane(l3, '#fbbf24');
    // anti-pad halkaları
    [l2, l3].forEach((yy) => D.circle(ctx, sigX, yy, 12, { fill: '#07101a', stroke: 'rgba(255,255,255,0.25)', lw: 1.2 }));
    // üst iz ve alt iz
    D.line(ctx, lx, l1 - 10, sigX, l1 - 10, { color: '#f6b64e', lw: 7 });
    D.line(ctx, sigX, l4 + 10, lx + lw, l4 + 10, { color: '#f6b64e', lw: 7 });
    D.text(ctx, 'sinyal girişi', lx + 6, l1 - 26, { size: 10, family: 'mono', weight: 600, color: '#f6d36b' });
    D.text(ctx, 'sinyal çıkışı', lx + lw - 6, l4 + 34, { size: 10, family: 'mono', weight: 600, color: '#f6d36b', align: 'right' });
    // sinyal viası (L1 → L4)
    D.line(ctx, sigX, l1 - 10, sigX, l4 + 10, { color: '#f6b64e', lw: 9 });
    D.line(ctx, sigX, l1 - 10, sigX, l4 + 10, { color: '#ffe2a1', lw: 2.4 });
    // akan sinyal
    P.flowAlong(ctx, [[lx, l1 - 10], [sigX, l1 - 10]], c, { count: 3, speed: 0.35, color: '#fff3c8', size: 3.8 });
    P.flowAlong(ctx, [[sigX, l1 - 10], [sigX, l4 + 10]], c, { count: 4, speed: 0.32, color: '#fff3c8', size: 3.8, offset: 0.2 });
    P.flowAlong(ctx, [[sigX, l4 + 10], [lx + lw, l4 + 10]], c, { count: 3, speed: 0.35, color: '#fff3c8', size: 3.8, offset: 0.4 });
    D.text(ctx, 'sinyal viası', sigX + 16, l2 + 40, { size: 10.5, family: 'mono', weight: 600, color: '#f6d36b' });
    // dönüş yolu
    if (withReturn) {
      // dönüş viası: L2'den L3'e kısa bağlantı + L2 üzerinden sigX'e kadar dönüş
      D.line(ctx, retX, l2, retX, l3, { color: a, lw: 8 });
      D.line(ctx, retX, l2, retX, l3, { color: '#f7ffd9', lw: 2 });
      // dönüş izi: sinyal viasından ret viasına L2'de, sonra L3'te geri
      P.flowAlong(ctx, [[sigX, l2], [retX, l2]], c, { count: 3, speed: 0.36, color: '#eaffc8', size: 3.6, offset: 0.3 });
      // L3'te soldan sağa dönüş (kaynağa doğru)
      P.flowAlong(ctx, [[lx, l3 + 14], [lx + lw, l3 + 14]], c, { count: 4, speed: 0.22, color: withAlpha(a, 0.9), size: 3.4, offset: 0.1 });
      D.text(ctx, 'dönüş viası', retX + 14, l2 - 22, { size: 10.5, family: 'mono', weight: 700, color: a });
      D.text(ctx, 'dönüş akımı hemen yanda katman değiştirir', x + w / 2, y + h - 54, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
      D.text(ctx, 'küçük çevrim · düşük endüktans', x + w / 2, y + h - 30, { size: 11, family: 'body', color: 'rgba(214,228,246,0.65)', align: 'center' });
    } else {
      // dönüş L2'de en yakın bağlantıya (kart kenarı) kadar gider: çok büyük çevrim
      const farX = lx + lw - 26;
      P.strokePolyline(ctx, [[sigX, l2], [farX, l2], [farX, l3 + 14]], { color: withAlpha('#fb7185', 0.28), lw: 14 });
      P.strokePolyline(ctx, [[sigX, l2], [farX, l2], [farX, l3 + 14]], { color: '#fb7185', lw: 2.8, glow: 8 });
      P.flowAlong(ctx, [[sigX, l2], [farX, l2]], c, { count: 4, speed: 0.2, color: '#ffe1e6', size: 3.6 });
      D.circle(ctx, farX, l3 + 14, 13, { stroke: withAlpha('#fb7185', 0.6), lw: 1.6 });
      D.text(ctx, 'en yakın bağlantı', farX - 4, l3 + 40, { size: 10, family: 'mono', weight: 600, color: '#fb7185', align: 'right' });
      // büyük çevrim kutusu
      ctx.save(); ctx.strokeStyle = withAlpha('#fb7185', 0.45); ctx.setLineDash([5, 5]); ctx.lineWidth = 1.4;
      D.roundRect(ctx, sigX - 20, l1 - 10, farX - sigX + 46, l3 + 14 - l1 + 10, 10); ctx.stroke(); ctx.restore();
      D.tag(ctx, (sigX + farX) / 2, l1 + 54, 'BÜYÜK ÇEVRİM → ENDÜKTANS ↑', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.16)', border: 'rgba(251,113,133,0.45)', size: 10, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.5 });
      D.text(ctx, 'dönüş akımı uzağa dolaşır', x + w / 2, y + h - 54, { size: 11.5, family: 'mono', weight: 600, color: '#fb7185', align: 'center' });
      D.text(ctx, 'büyük çevrim · yüksek endüktans · gürültü', x + w / 2, y + h - 30, { size: 11, family: 'body', color: 'rgba(214,228,246,0.65)', align: 'center' });
    }
  };
  drawCase(60, false, 'A · DÖNÜŞ VIASI YOK', '#fb7185', 0.4 + 0.6 * ep(u, 0.02, 0.2));
  drawCase(790, true, 'B · DÖNÜŞ VIASI VAR', a, 0.4 + 0.6 * ep(u, 0.12, 0.32));

  // Alt bilgi kartları
  const notes = [
    ['Dönüş viası', 'Sinyal viasının ≤ 1–2 mm yanında'],
    ['Diferansiyel çift', 'Her sinyal viasına bir toprak viası'],
    ['Via sayısı', 'Yüksek hızda minimumda tutulur'],
  ];
  notes.forEach(([k, v], i) => {
    const x = 60 + i * 480;
    D.panel(ctx, x, 654, 462, 58, { fill: 'rgba(8,14,25,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 12 });
    D.text(ctx, k, x + 18, 678, { size: 11, family: 'mono', weight: 700, color: a, ls: 0.6 });
    D.text(ctx, v, x + 18, 699, { size: 12.5, family: 'body', weight: 500, color: 'rgba(224,236,250,0.82)' });
  });
}

// ===========================================================================
// SAHNE 4 — Ground Loop ve Yıldız Toprak Efsanesi
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Ground Loop ve Yıldız Toprak Efsanesi', 'Birden fazla toprak yolu bir çevrim açar; değişen manyetik akı bu çevrimde gürültü gerilimi endükler.');
  const c = clock;

  // Sol: ground loop diyagramı
  D.panel(ctx, 60, 200, 760, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'GROUND LOOP — İKİ TOPRAK YOLU, BİR ÇEVRİM', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.18)', border: 'rgba(251,113,133,0.45)', size: 10.5, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  // iki cihaz kutusu
  const drawDevice = (x, label, sub) => {
    D.panel(ctx, x, 290, 170, 120, { fill: 'rgba(8,14,25,0.94)', stroke: withAlpha(b, 0.5), r: 14 });
    D.text(ctx, label, x + 85, 340, { size: 19, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
    D.text(ctx, sub, x + 85, 366, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
    D.circle(ctx, x + 30, 400, 6, { fill: '#f6d36b' }); D.text(ctx, 'GND', x + 42, 405, { size: 9.5, family: 'mono', color: '#f6d36b' });
  };
  drawDevice(120, 'SÜRÜCÜ', 'sensör katı');
  drawDevice(590, 'ALICI', 'yükselteç');
  // sinyal hattı
  D.line(ctx, 290, 322, 590, 322, { color: '#f6b64e', lw: 4 });
  P.flowAlong(ctx, [[290, 322], [590, 322]], c, { count: 4, speed: 0.4, color: '#fff3c8', size: 3.8, shape: 'arrow' });
  D.text(ctx, 'sinyal', 440, 308, { size: 11, family: 'mono', weight: 600, color: '#f6d36b', align: 'center' });
  // iki toprak yolu: alt hat (PCB düzlemi) ve üst yay (kablo/şase)
  const gPath = [[150, 400], [330, 400], [470, 470], [650, 470], [730, 400]];
  const g2 = [[730, 400], [730, 560], [150, 560], [150, 400]];
  P.strokePolyline(ctx, gPath, { color: withAlpha('#94a3b8', 0.5), lw: 6 });
  P.strokePolyline(ctx, g2, { color: withAlpha('#fb7185', 0.65), lw: 3.4, dash: [10, 7] });
  P.flowAlong(ctx, g2, c, { count: 5, speed: 0.16, color: '#ffb3c0', size: 3.8 });
  D.text(ctx, 'yol 1 · kablo toprağı', 730, 588, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185', align: 'right' });
  D.text(ctx, 'yol 2 · PCB toprak düzlemi', 150, 588, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(203,213,225,0.75)' });
  // değişken manyetik akı
  for (let i = 0; i < 4; i++) {
    const py = mod(c * 0.35 + i / 4, 1);
    const yy = 430 + py * 120;
    ctx.strokeStyle = withAlpha('#a78bfa', 0.42 * (1 - Math.abs(py - 0.5) * 1.2));
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(440, yy, 120, 12, 0, 0, TAU); ctx.stroke();
  }
  D.tag(ctx, 440, 512, 'Φ(t) değişken akı', { color: '#ede9fe', bg: 'rgba(167,139,250,0.18)', border: 'rgba(167,139,250,0.45)', size: 10.5, weight: 700, padX: 9, padY: 5 });
  // endüklenen gürültü
  D.glowDot(ctx, 440, 560, 5.5, '#fb7185', 16, 0.9);
  D.text(ctx, 'V_gürültü = −dΦ/dt', 440, 616, { size: 15, family: 'mono', weight: 700, color: '#fb7185', align: 'center' });
  D.paragraph(ctx, 'Ses sistemlerindeki uğultu, sensör ölçümlerindeki kayma çoğu zaman bu çevrimden gelir. Çözüm: tek, geniş ve düşük endüktanslı referans düzlemi.', 92, 644, 700, { size: 12.2, color: 'rgba(222,234,248,0.78)', lh: 1.45, maxLines: 2 });

  // Sağ: yıldız mı düzlem mi?
  D.panel(ctx, 844, 200, 696, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'YILDIZ TOPRAK vs TOPRAK DÜZLEMİ', 868, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // iki mini diyagram
  D.panel(ctx, 868, 256, 320, 180, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, 'YILDIZ TOPRAK', 886, 282, { size: 10.5, family: 'mono', weight: 700, color: '#fb923c', ls: 0.8 });
  const starC = [1028, 352];
  [[920, 310], [1136, 310], [940, 404], [1116, 404]].forEach(([x, y], i) => {
    D.line(ctx, x, y, starC[0], starC[1], { color: withAlpha('#fb923c', 0.6), lw: 2 });
    D.circle(ctx, x, y, 10, { fill: '#0b1420', stroke: '#fb923c', lw: 1.6 });
    P.flowAlong(ctx, [[x, y], [starC[0], starC[1]]], c, { count: 1, speed: 0.5, color: '#ffd0a8', size: 2.8, offset: i * 0.2 });
  });
  D.glowDot(ctx, starC[0], starC[1], 7, '#fb923c', 12, 0.9);
  D.text(ctx, 'DC’de temiz · HF’de ince tel = yüksek L', 886, 424, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  D.panel(ctx, 1204, 256, 314, 180, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, 'TOPRAK DÜZLEMİ', 1222, 282, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 0.8 });
  ctx.save(); D.roundRect(ctx, 1222, 298, 278, 104, 10); ctx.fillStyle = 'rgba(90,215,232,0.14)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  [[1260, 326], [1360, 326], [1460, 380], [1280, 380]].forEach(([x, y], i) => {
    D.glowDot(ctx, x, y, 5, b, 10, 0.9);
    D.circle(ctx, x, y, 12 + 3 * Math.sin(c * 2 + i), { stroke: withAlpha(b, 0.35), lw: 1.2 });
  });
  P.flowAlong(ctx, [[1260, 350], [1360, 350], [1440, 366]], c, { count: 3, speed: 0.32, color: '#d9fbff', size: 3.2 });
  D.text(ctx, 'akım en küçük çevrimi kendisi bulur', 1222, 424, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.6)' });

  // Karşılaştırma tablosu
  const rows = [
    ['Endpoint', 'İnce yıldız tel, yüksek endüktans', 'Geniş bakır düzlem, düşük endüktans'],
    ['Dönüş yolu', 'Uzun ve belirsiz', 'İzin hemen altında'],
    ['Ground loop', 'Çevrimlere açık', 'Çevrim alanı küçük'],
    ['Ne zaman?', 'Düşük frekans / tek nokta referans', 'Modern PCB’de varsayılan çözüm'],
  ];
  const cols = [870, 1040, 1260];
  ['', 'YILDIZ', 'DÜZLEM'].forEach((h, i) => D.text(ctx, h, cols[i], 474, { size: 10, family: 'mono', weight: 700, color: i === 1 ? '#fb923c' : i === 2 ? a : 'rgba(214,228,246,0.5)', ls: 0.8 }));
  D.line(ctx, 868, 484, 1516, 484, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  rows.forEach(([k, s, p], i) => {
    const y = 514 + i * 42;
    const ap = ep(u, 0.1 + i * 0.06, 0.28 + i * 0.06);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.text(ctx, k, cols[0], y, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)' });
    D.text(ctx, s, cols[1], y, { size: 11.4, family: 'body', weight: 500, color: 'rgba(255,214,180,0.86)', maxWidth: 210 });
    D.text(ctx, p, cols[2], y, { size: 11.4, family: 'body', weight: 500, color: 'rgba(224,250,205,0.9)', maxWidth: 256 });
    ctx.restore();
  });
  D.text(ctx, 'Hassas analog ve gürültülü dijital bölgeleri tek noktada bağlamak yerine, yerleşimi ve dönüş yollarını ayırarak yönetin.', 868, 682, { size: 11.5, family: 'body', color: 'rgba(214,228,246,0.62)', maxWidth: 650 });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
