// Bölüm 07 — PCB'de EMC (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Dönüş Yolu: Akım Nereden Döner?
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Dönüş Yolu: Akım Nereden Döner?', 'Her akım kaynağına bir yoldan döner. DC ve düşük frekansta en düşük dirençli yol, yüksek frekansta en düşük endüktanslı yol kazanır: sinyal izinin hemen altındaki referans düzlemi.');

  // SOL: iz + düzlem kesiti
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'MİKROŞERİT KESİTİ — GİDİŞ VE DÖNÜŞ AKIMI', accent);
  // iz ve düzlem
  const gy = L.y + 300, gx0 = L.x + 60, gx1 = L.x + L.w - 60;
  D.roundRect(ctx, L.x + 180, L.y + 150, 360, 26, 6); ctx.fillStyle = withAlpha(accent2, 0.65); ctx.fill(); ctx.strokeStyle = accent2; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'sinyal izi', L.x + 360, L.y + 140, { size: 12, family: 'mono', weight: 600, color: accent2, align: 'center' });
  // düzlem
  D.roundRect(ctx, gx0, gy, gx1 - gx0, 18, 4); ctx.fillStyle = 'rgba(110,130,165,0.45)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, 'toprak / referans düzlemi', gx1, gy + 40, { size: 12, family: 'mono', weight: 600, color: C.soft, align: 'right' });
  // dielektrik
  D.line(ctx, L.x + 180, L.y + 176, L.x + 180, gy, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [4, 4] });
  D.line(ctx, L.x + 540, L.y + 176, L.x + 540, gy, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [4, 4] });
  // gerilim okları (E alanı)
  for (let k = 0; k < 5; k++) {
    const fx = L.x + 220 + k * 70;
    D.arrow(ctx, fx, L.y + 182, fx, gy - 6, { color: withAlpha(C.red, 0.45), lw: 1.8, head: 7, dash: [3, 4] });
  }
  D.text(ctx, 'E alanı', L.x + 580, L.y + 242, { size: 11, family: 'mono', color: withAlpha(C.red, 0.8) });
  // gidiş akımı (izde sağa)
  H.flow(ctx, (s) => [lerp(L.x + 190, L.x + 530, s), L.y + 163], t, { count: 7, speed: 0.3, size: 4, color: accent2, fadeEnds: false });
  D.arrow(ctx, L.x + 360, L.y + 106, L.x + 450, L.y + 106, { color: accent2, lw: 2.6, head: 10 });
  D.text(ctx, 'I_gidiş', L.x + 405, L.y + 94, { size: 12, family: 'mono', weight: 700, color: accent2, align: 'center' });
  // dönüş akımı yoğunluğu (iz altında, sola) — kademeli dağılım
  for (let k = 0; k < 13; k++) {
    const fx = L.x + 180 + k * 30;
    const dist = Math.abs(fx - (L.x + 360)) / 180;
    const a = Math.exp(-dist * dist * 3.2);
    const yy = gy - 2;
    const dir = mod(t * 0.5 + k * 0.13, 1);
    D.glowDot(ctx, fx, yy, 3.4, C.green, 10, 0.25 + 0.75 * a);
    if (k % 2 === 0) D.arrow(ctx, fx, gy + 34, fx, gy + 10, { color: withAlpha(C.green, 0.35 + 0.5 * a), lw: 2, head: 7 });
  }
  D.arrow(ctx, L.x + 450, gy + 74, L.x + 360, gy + 74, { color: C.green, lw: 2.6, head: 10 });
  D.text(ctx, 'I_dönüş — izin hemen altında yoğunlaşır', L.x + 405, gy + 94, { size: 12, family: 'mono', weight: 700, color: C.green, align: 'center' });
  // Halka kesiti (küçük)
  D.circle(ctx, L.x + 470, L.y + 242, 22, { stroke: withAlpha(C.green, 0.55), lw: 1.8, dash: [4, 4] });
  D.text(ctx, 'küçük halka', L.x + 502, L.y + 246, { size: 10.5, family: 'mono', color: C.green });

  // Alt: frekans kuralı
  H.card(ctx, L.x + 24, L.y + 404, L.w - 48, 160, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 432, 'AKIM HANGİ YOLU SEÇER?', accent2, { size: 10.5 });
  const rows = [
    ['DC / düşük frekans', 'En düşük direnç yolu — geometrik en kısa yol', C.cyan],
    ['Yüksek frekans', 'En düşük endüktans yolu — sinyal izinin hemen altı', C.green],
    ['Yarık / boşluk varsa', 'Dönüş akımı etrafından dolaşır: halka büyür, ışıma ve karışma artar', C.red],
  ];
  rows.forEach(([a1, b1, c], i) => {
    const y = L.y + 460 + i * 32;
    D.text(ctx, a1, L.x + 44, y, { size: 12, family: 'mono', weight: 700, color: c, maxWidth: 170 });
    D.text(ctx, b1, L.x + 222, y, { size: 12, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 268 });
  });

  // SAĞ: yarık vs sürekli düzlem
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'DÜZLEM YARIĞI — DÖNÜŞ AKIMI DETUR YAPAR', accent2);
  const drawBoard = (y, good) => {
    const bx = R.x + 34, bw = R.w - 68, bh = 188;
    H.card(ctx, bx, y, bw, bh, { fill: good ? withAlpha(C.green, 0.05) : withAlpha(C.red, 0.05), stroke: good ? withAlpha(C.green, 0.25) : withAlpha(C.red, 0.25), r: 14 });
    D.text(ctx, good ? 'Sürekli düzlem — küçük halka' : 'Yarıklı düzlem — büyük halka + ışıma', bx + 18, y + 28, { size: 13.5, family: 'mono', weight: 700, color: good ? C.green : C.red });
    const tx0 = bx + 70, tx1 = bx + bw - 70, ty = y + 62;
    // iz
    D.line(ctx, tx0, ty, tx1, ty, { color: accent2, lw: 4 });
    // düzlem
    const py2 = y + 128;
    D.line(ctx, tx0 - 30, py2, tx1 + 30, py2, { color: 'rgba(140,158,190,0.6)', lw: 6 });
    if (!good) { D.line(ctx, (tx0 + tx1) / 2 - 24, py2, (tx0 + tx1) / 2 + 24, py2, { color: 'rgba(7,11,21,1)', lw: 10 }); D.text(ctx, 'yarık', (tx0 + tx1) / 2, py2 + 22, { size: 10.5, family: 'mono', weight: 700, color: C.red, align: 'center' }); }
    // gidiş (üstte sağa)
    H.flow(ctx, (s) => [lerp(tx0, tx1, s), ty], t, { count: 6, speed: 0.3, size: 3.8, color: accent2, fadeEnds: false });
    // dönüş yolu
    if (good) {
      D.line(ctx, tx1, ty, tx1, py2, { color: withAlpha(C.green, 0.6), lw: 2.4 });
      D.line(ctx, tx0, py2, tx0, ty, { color: withAlpha(C.green, 0.6), lw: 2.4 });
      H.flow(ctx, (s) => [lerp(tx1, tx0, s), py2], t, { count: 6, speed: 0.3, size: 3.8, color: C.green, fadeEnds: false });
      D.circle(ctx, (tx0 + tx1) / 2, (ty + py2) / 2, 20, { stroke: withAlpha(C.green, 0.5), lw: 1.6, dash: [4, 4] });
    } else {
      const mx = (tx0 + tx1) / 2;
      const loop = (s) => {
        if (s < 0.25) return [lerp(tx1, tx1, s), lerp(ty, py2, s / 0.25)];
        if (s < 0.5) return [lerp(tx1, mx + 40, (s - 0.25) / 0.25), py2];
        if (s < 0.62) return [mx + 40 - Math.sin((s - 0.5) / 0.12 * Math.PI) * 26, py2 - 44 * Math.sin((s - 0.5) / 0.12 * Math.PI)];
        if (s < 0.8) return [lerp(mx - 40, tx0, (s - 0.62) / 0.18), py2];
        return [tx0, lerp(py2, ty, (s - 0.8) / 0.2)];
      };
      H.flow(ctx, loop, t, { count: 9, speed: 0.28, size: 3.6, color: C.red, fadeEnds: false });
      // yayılan dalgalar
      for (let k = 0; k < 3; k++) {
        const ph = mod(t * 0.55 + k / 3, 1);
        ctx.save(); ctx.globalAlpha = (1 - ph) * 0.65; ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.shadowColor = C.red; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(mx, py2 - 40, 12 + ph * 46, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore();
      }
    }
  };
  drawBoard(R.y + 56, true);
  drawBoard(R.y + 260, false);
  H.strip(ctx, R.x + 24, R.y + 468, R.w - 48, 'Yüksek hızlı izin altındaki düzlemi asla kesme; zorunlu katman geçişinde yanına toprak viası koy.', accent2, { size: 11.8, h: 44 });
  D.paragraph(ctx, 'Dönüş akımı izin hemen altından akarken gidiş ve dönüş manyetik alanları neredeyse tamamen söner; ışıma ve komşu izlere karışma en aza iner.', R.x + 24, R.y + 536, R.w - 48, { size: 11.4, weight: 500, color: C.dim, lh: 1.46, maxLines: 2 });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Katman Yığını ve Referans Düzlemleri
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Katman Yığını ve Referans Düzlemleri', 'Dört katmanlı yığın EMC’de büyük sıçramadır: her sinyal katmanı bir düzleme komşudur (SIG–GND–PWR–SIG). Şerit hatlar ekranlıdır; güç düzlemi kenardan içeri çekilir, kenarlar viasla dikilir.');

  // SOL: 4 katmanlı yığın (perspektif)
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'DÖRT KATMANLI YIĞIN — SİNYAL / TOPRAK / GÜÇ / SİNYAL', accent);
  const layers = [
    { n: 'L1 · Sinyal (mikroşerit)', c: C.cyan, y: 0, h: 12 },
    { n: 'L2 · Toprak düzlemi', c: C.green, y: 1, h: 10 },
    { n: 'L3 · Güç düzlemi', c: accent2, y: 2, h: 10 },
    { n: 'L4 · Sinyal (mikroşerit)', c: C.cyan, y: 3, h: 12 },
  ];
  const cx0 = L.x + 120, cw = 420, cy0 = L.y + 100, gapY = 86;
  layers.forEach((ly, i) => {
    const y = cy0 + i * gapY;
    const skew = 60;
    // paralelkenar plaka
    D.polygon(ctx, [[cx0 + skew, y], [cx0 + cw + skew, y], [cx0 + cw, y + 30], [cx0, y + 30]], { fill: withAlpha(ly.c, i === 1 || i === 2 ? 0.35 : 0.2), stroke: withAlpha(ly.c, 0.85), lw: 2 });
    // izler / düzlem dokusu
    if (i === 0 || i === 3) {
      for (let k = 0; k < 4; k++) D.line(ctx, cx0 + skew + 40 + k * 92, y + 14, cx0 + skew + 100 + k * 92, y + 14, { color: withAlpha(ly.c, 0.7), lw: 2.4 });
      H.flow(ctx, (s) => [lerp(cx0 + skew + 34, cx0 + skew + cw - 34, s), y + 14], t + i * 0.3, { count: 4, speed: 0.25, size: 3, color: ly.c, alpha: 0.8 });
    } else {
      ctx.save(); ctx.beginPath(); ctx.moveTo(cx0 + skew, y); ctx.lineTo(cx0 + cw + skew, y); ctx.lineTo(cx0 + cw, y + 30); ctx.lineTo(cx0, y + 30); ctx.closePath(); ctx.clip();
      ctx.strokeStyle = withAlpha(ly.c, 0.25); ctx.lineWidth = 1;
      for (let d = -30; d < cw + 80; d += 16) { ctx.beginPath(); ctx.moveTo(cx0 + d, y); ctx.lineTo(cx0 + d - 30, y + 30); ctx.stroke(); }
      ctx.restore();
    }
    D.text(ctx, ly.n, cx0 + cw + skew + 16, y + 20, { size: 11.5, family: 'mono', weight: 600, color: ly.c });
    // katmanlar arası dielektrik kalınlık oku
    if (i < 3) D.line(ctx, cx0 - 16, y + 30, cx0 - 16, y + gapY, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  });
  // L1 <-> L2 alan çizgileri (mikroşerit)
  for (let k = 0; k < 4; k++) {
    const fx = cx0 + 100 + k * 82;
    const pulse = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.2 + k * 0.8), 2);
    D.line(ctx, fx + 30, cy0 + 16, fx + 30, cy0 + gapY - 4, { color: withAlpha(accent, 0.25 + 0.5 * pulse), lw: 1.6, dash: [3, 4] });
  }
  D.text(ctx, 'mikroşerit: alan havada + dielektrikte', cx0 + 40, cy0 + 66, { size: 10.5, family: 'mono', color: withAlpha(accent, 0.8) });
  // 20H kuralı (sağ üstte küçük kesit)
  const hx = L.x + 590, hy = L.y + 128;
  D.text(ctx, '20H kuralı', hx, hy, { size: 12.5, family: 'body', weight: 700, color: accent2 });
  D.roundRect(ctx, hx, hy + 16, 84, 8, 2); ctx.fillStyle = withAlpha(C.green, 0.7); ctx.fill();
  D.roundRect(ctx, hx + 16, hy + 36, 70, 8, 2); ctx.fillStyle = withAlpha(accent2, 0.7); ctx.fill();
  D.text(ctx, 'güç düzlemi', hx + 54, hy + 62, { size: 9.5, family: 'mono', color: accent2, align: 'center' });
  D.text(ctx, 'GND', hx + 42, hy + 14, { size: 9.5, family: 'mono', color: C.green, align: 'right' });
  D.text(ctx, 'kenar ışımasını azaltır', hx, hy + 84, { size: 9.6, family: 'mono', color: C.dim });
  // Alt: karşılaştırma
  const cmp = [
    { t: '2 katman', d: 'Dönüş yolları sınırlı; yüksek hızda halka büyür ve ışıma artar. Düşük hız / basit kartlar için uygun.', c: C.red },
    { t: '4 katman (S-G-P-S)', d: 'Her sinyal katmanı bir düzleme komşu; dönüş akımı hemen yanında akar. Şerit hatlar ekranlıdır.', c: C.green },
  ];
  cmp.forEach((c2, i) => {
    const x = L.x + 24 + i * 360, y = L.y + 382, w = 344, h = 128;
    const a = H.ep(u, 0.25 + i * 0.08, 0.4 + i * 0.08);
    H.card(ctx, x, y, w, h, { fill: withAlpha(c2.c, 0.05), stroke: withAlpha(c2.c, 0.24), r: 14, alpha: a });
    D.text(ctx, c2.t, x + 18, y + 32, { size: 16.5, family: 'display', weight: 600, color: c2.c, alpha: a });
    D.paragraph(ctx, c2.d, x + 18, y + 56, w - 36, { size: 11.6, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.45, maxLines: 3 });
    D.roundRect(ctx, x + 18, y + h - 14, w - 36, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 18, y + h - 14, (w - 36) * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.6), 2)), 3, 1.5); ctx.fillStyle = withAlpha(c2.c, 0.8 * a); ctx.fill();
  });
  H.strip(ctx, L.x + 24, L.y + 524, L.w - 48, 'Katman değiştiren iz, dönüş akımını da yanında taşır: sinyal viasının hemen yanına toprak viası koy.', accent2, { size: 11.8, h: 40, alpha: H.ep(u, 0.45, 0.6) });

  // SAĞ: şerit hat vs mikroşerit + kenar dikme
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'MİKROŞERİT / ŞERİT HAT VE KENAR DİKİŞİ', accent2);
  // Mikroşerit kesit
  const sx = R.x + 40, sy = R.y + 64, sw = 590;
  const drawStack = (y, inner) => {
    H.card(ctx, sx, y, sw, 158, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.07)', r: 13 });
    if (inner) {
      D.roundRect(ctx, sx + 30, y + 26, sw - 60, 10, 3); ctx.fillStyle = withAlpha(C.green, 0.65); ctx.fill();
      D.roundRect(ctx, sx + 30, y + 52, sw - 60, 8, 3); ctx.fillStyle = withAlpha(accent2, 0.65); ctx.fill();
      D.roundRect(ctx, sx + 30, y + 108, sw - 60, 10, 3); ctx.fillStyle = withAlpha(C.green, 0.65); ctx.fill();
      D.roundRect(ctx, sx + 140, y + 74, sw - 280, 9, 3); ctx.fillStyle = withAlpha(C.cyan, 0.8); ctx.fill();
      D.text(ctx, 'şerit hat (stripline)', sx + 30, y + 18, { size: 11.5, family: 'mono', weight: 700, color: C.cyan });
      D.text(ctx, 'iki düzlem arasında hapsolur — en iyi ekranlama', sx + sw - 30, y + 140, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
      H.flow(ctx, (s) => [lerp(sx + 140, sx + sw - 140, s), y + 78], t, { count: 5, speed: 0.28, size: 3, color: C.cyan, fadeEnds: false });
    } else {
      D.roundRect(ctx, sx + 140, y + 36, sw - 280, 10, 3); ctx.fillStyle = withAlpha(C.cyan, 0.8); ctx.fill();
      D.roundRect(ctx, sx + 30, y + 92, sw - 60, 14, 3); ctx.fillStyle = withAlpha(C.green, 0.65); ctx.fill();
      D.roundRect(ctx, sx + 130, y + 24, 70, 5, 2); ctx.fillStyle = withAlpha(accent2, 0.7); ctx.fill();
      D.text(ctx, 'mikroşerit (microstrip)', sx + 30, y + 18, { size: 11.5, family: 'mono', weight: 700, color: C.cyan });
      D.text(ctx, 'üst yüzeyde; hava + dielektrik', sx + sw - 30, y + 140, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
      // alan çizgileri
      for (let k = 0; k < 5; k++) {
        const fx = sx + 160 + k * 70;
        const pulse = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 2 + k * 0.8), 2);
        D.line(ctx, fx, y + 50, fx, y + 88, { color: withAlpha(accent, 0.25 + 0.5 * pulse), lw: 1.6, dash: [3, 4] });
      }
    }
  };
  drawStack(R.y + 56, false);
  drawStack(R.y + 228, true);
  // Kenar dikme vias
  const vy = R.y + 416;
  H.card(ctx, R.x + 24, vy, R.w - 48, 148, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.22), r: 13 });
  H.kicker(ctx, R.x + 44, vy + 28, 'KENAR DİKİŞ VİASI VE KART KENARI', C.green, { size: 10.5 });
  // kart kenarı kesiti
  const ex = R.x + 60, ew = 210, ey = vy + 54;
  D.roundRect(ctx, ex, ey, ew, 12, 3); ctx.fillStyle = withAlpha(C.green, 0.65); ctx.fill();
  D.roundRect(ctx, ex, ey + 34, ew, 12, 3); ctx.fillStyle = withAlpha(C.green, 0.65); ctx.fill();
  for (let k = 0; k < 6; k++) {
    const vx = ex + 14 + k * 36;
    D.circle(ctx, vx, ey + 6, 3, { fill: withAlpha(C.cyan, 0.9) }); D.circle(ctx, vx, ey + 40, 3, { fill: withAlpha(C.cyan, 0.9) });
    D.line(ctx, vx, ey + 12, vx, ey + 34, { color: withAlpha(C.cyan, 0.55), lw: 1.6, dash: [3, 3] });
  }
  D.text(ctx, 'toprak dikiş viası', ex + ew / 2, ey + 74, { size: 10.5, family: 'mono', color: withAlpha(C.cyan, 0.85), align: 'center' });
  H.flow(ctx, (s) => [lerp(ex + 14, ex + ew - 14, s), ey + 6], t, { count: 4, speed: 0.3, size: 2.8, color: C.cyan, fadeEnds: false });
  D.paragraph(ctx, 'Kart kenarı boyunca toprak düzlemleri viasla dikilir: kenardan sızan alan hapsolur. Konnektörler kenara yakın, dönüş bağlantısı kısa yerleştirilir; güç düzlemi 20H kadar içeri çekilir.', R.x + 300, vy + 56, R.w - 340, { size: 11.4, weight: 500, color: C.soft, lh: 1.46, maxLines: 4 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Decoupling ve Güç Dağıtımı
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Decoupling ve Güç Dağıtımı', 'Decoupling kapasitörü anahtarlama akımını yerinde depolar; ama yalnızca bağlantı halkası küçükse. Birkaç milimetrelik gereksiz iz, kapasitörün yüksek frekans performansını siler.');

  // SOL: iyi vs kötü decoupling yerleşimi
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'DECOUPLING YERLEŞİMİ — HALKAYI KÜÇÜLT', accent);
  const drawLayout = (y, good) => {
    H.card(ctx, L.x + 24, y, L.w - 48, 232, { fill: good ? withAlpha(C.green, 0.05) : withAlpha(C.red, 0.05), stroke: good ? withAlpha(C.green, 0.24) : withAlpha(C.red, 0.24), r: 14 });
    D.text(ctx, good ? 'DOĞRU — kapasitör pine bitişik, vias doğrudan pede' : 'YANLIŞ — uzun iz, ortak dar via', L.x + 44, y + 30, { size: 14.5, family: 'display', weight: 600, color: good ? C.green : C.red });
    const ix = L.x + 90, iy = y + 72;
    // IC
    D.roundRect(ctx, ix, iy, 150, 100, 8); ctx.fillStyle = 'rgba(110,126,158,0.3)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.7); ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, 'IC', ix + 75, iy + 54, { size: 20, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
    D.text(ctx, 'VDD', ix + 150, iy + 14, { size: 9.5, family: 'mono', color: accent2, align: 'right' });
    // güç düzlemi
    D.line(ctx, ix - 20, iy + 140, L.x + L.w - 70, iy + 140, { color: 'rgba(140,158,190,0.6)', lw: 6 });
    D.text(ctx, 'toprak düzlemi', L.x + L.w - 70, iy + 164, { size: 10, family: 'mono', color: C.dim, align: 'right' });
    if (good) {
      // kapasitör hemen yanda
      const cxp = ix + 190;
      D.line(ctx, cxp, iy + 50, ix + 150, iy + 50, { color: withAlpha(C.green, 0.8), lw: 2.6 });
      H.capacitor(ctx, cxp + 10, iy + 50, '', C.green, { horizontal: true, plate: 26, gap: 5 });
      D.line(ctx, cxp + 20, iy + 50, ix + 150, iy + 50, { color: withAlpha(C.green, 0.8), lw: 2.6 });
      D.line(ctx, cxp, iy + 76, cxp, iy + 140, { color: withAlpha(C.green, 0.8), lw: 3 });
      D.glowDot(ctx, cxp, iy + 140, 5, C.green, 10, 0.9);
      D.text(ctx, 'C', cxp, iy + 34, { size: 12, family: 'mono', weight: 700, color: C.green, align: 'center' });
      // küçük halka
      D.circle(ctx, (ix + 150 + cxp) / 2, iy + 96, 24, { stroke: withAlpha(C.green, 0.65), lw: 1.8, dash: [4, 4] });
      H.flow(ctx, (s) => { const pts = [[cxp + 20, iy + 50], [ix + 150, iy + 50], [ix + 150, iy + 60], [ix + 150, iy + 104], [cxp, iy + 140]]; return pts[Math.floor(s * 4) % 5]; }, t, { count: 4, speed: 0.4, size: 3.2, color: C.green, fadeEnds: false });
      D.text(ctx, 'küçük halka → düşük ESL → HF’de etkili', L.x + 390, iy + 74, { size: 11.5, family: 'mono', weight: 600, color: C.green });
      D.text(ctx, 'kapasitör akımı anında karşılar', L.x + 390, iy + 98, { size: 10.5, family: 'mono', color: C.dim });
    } else {
      // uzun iz, kapasitör uzakta
      const cxp = ix + 400;
      D.line(ctx, ix + 150, iy + 50, cxp, iy + 50, { color: withAlpha(C.red, 0.75), lw: 2.4, dash: [6, 4] });
      H.capacitor(ctx, cxp + 16, iy + 50, '', C.red, { horizontal: true, plate: 26, gap: 5 });
      D.line(ctx, cxp + 26, iy + 50, L.x + L.w - 80, iy + 50, { color: withAlpha(C.red, 0.5), lw: 2.4 });
      D.line(ctx, cxp + 6, iy + 76, cxp + 6, iy + 140, { color: withAlpha(C.red, 0.75), lw: 2.4 });
      D.glowDot(ctx, cxp + 6, iy + 140, 5, C.red, 10, 0.9);
      // büyük halka
      ctx.save(); ctx.strokeStyle = withAlpha(C.red, 0.55); ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.roundRect(ix + 150, iy + 44, 260, 96, 12); ctx.stroke(); ctx.restore();
      D.text(ctx, 'büyük halka → yüksek endüktans → HF’de geç kalır', L.x + 390, iy + 164, { size: 11.5, family: 'mono', weight: 600, color: C.red, maxWidth: L.w - 420 });
      H.flow(ctx, (s) => [lerp(ix + 150, cxp, s), iy + 50], t, { count: 4, speed: 0.3, size: 3, color: C.red, fadeEnds: false });
      D.text(ctx, 'iz endüktansı gerilim düşürür (ΔV = L·di/dt)', ix + 250, iy + 126, { size: 10.2, family: 'mono', color: C.red });
    }
  };
  drawLayout(L.y + 54, true);
  drawLayout(L.y + 304, false);
  D.text(ctx, 'Farklı değerlerdeki kapasitörler farklı frekans bölgelerini hedefler; ferrit boncuk güç raylarını ayırır, analog/dijital/RF bölgeler düzlemde ayrılır.', L.x + 24, L.y + 568, { size: 11.4, family: 'mono', color: C.dim, maxWidth: L.w - 48 });

  // SAĞ: kapasitör empedansı ve öz-rezonans
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'KAPASİTÖR EMPEDANSI — ÖZ-REZONANS VE ESL', accent2);
  const gx = R.x + 62, gy = R.y + 78, gw = R.w - 106, gh = 280;
  const fMin = 1e4, fMax = 1e10, zMax = 100, zMin = 1e-3;
  const px = (f) => gx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * gw;
  const py = (z) => gy + gh - (clamp((Math.log10(Math.max(z, zMin)) - Math.log10(zMin)) / (Math.log10(zMax) - Math.log10(zMin)), 0, 1)) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10].forEach((f) => { ctx.beginPath(); ctx.moveTo(px(f), gy); ctx.lineTo(px(f), gy + gh); ctx.stroke(); });
  [1e-3, 1e-2, 1e-1, 1, 10, 100].forEach((z) => { ctx.beginPath(); ctx.moveTo(gx, py(z)); ctx.lineTo(gx + gw, py(z)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[1e4, '10 kHz'], [1e5, '100 kHz'], [1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz'], [1e10, '10 GHz']].forEach(([f, l], i) => D.text(ctx, l, px(f), gy + gh + 20, { size: 10.2, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 6 ? 'right' : 'center' }));
  [[1e-2, '10 mΩ'], [1, '1 Ω'], [100, '100 Ω']].forEach(([z, l]) => D.text(ctx, l, gx - 10, py(z), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, '|Z| (log)', gx - 10, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // 4 kapasitör modeli: C, ESR, ESL
  const caps = [
    { l: '10 µF · ESL 1 nH', Cv: 10e-6, esl: 1e-9, esr: 0.02, c: accent },
    { l: '100 nF · ESL 0,5 nH', Cv: 0.1e-6, esl: 0.5e-9, esr: 0.01, c: accent2 },
    { l: '1 nF · ESL 0,3 nH', Cv: 1e-9, esl: 0.3e-9, esr: 0.02, c: C.cyan },
  ];
  const zc = (f, k) => { const w = TAU * f; return Math.hypot(k.esr, w * k.esl - 1 / (w * k.Cv)); };
  caps.forEach((k, i) => {
    const a = H.ep(u, 0.1 + i * 0.08, 0.26 + i * 0.08);
    ctx.save(); ctx.beginPath();
    for (let j = 0; j <= 160; j++) { const f = fMin * Math.pow(fMax / fMin, j / 160); const z = zc(f, k); const xx = px(f), yy = py(z); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = withAlpha(k.c, 0.95 * a); ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = k.c; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
    // öz-rezonans noktası
    const fr = 1 / (TAU * Math.sqrt(k.esl * k.Cv));
    D.glowDot(ctx, px(fr), py(k.esr), 5.5 * (1 + 0.15 * Math.sin(t * 3 + i)), k.c, 12, a);
  });
  // Toplam (paralel) eğri
  ctx.save(); ctx.beginPath();
  for (let j = 0; j <= 160; j++) { const f = fMin * Math.pow(fMax / fMin, j / 160); const ysum = caps.reduce((s, k) => s + 1 / zc(f, k), 0); const z = 1 / ysum; const xx = px(f), yy = py(z); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = withAlpha(C.green, 0.9); ctx.lineWidth = 2.4; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.restore();
  D.text(ctx, 'paralel toplam', px(2e6), py(0.0025), { size: 10.8, family: 'mono', weight: 700, color: C.green });
  // lejant
  caps.forEach((k, i) => {
    const lx = R.x + 28 + i * 206, ly2 = R.y + 402;
    D.line(ctx, lx, ly2, lx + 20, ly2, { color: k.c, lw: 2.8 });
    D.text(ctx, k.l, lx + 26, ly2 + 4, { size: 10.2, family: 'mono', color: C.soft });
  });
  // Alt: formül ve not
  H.card(ctx, R.x + 24, R.y + 428, R.w - 48, 132, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.22), r: 13 });
  D.text(ctx, 'f_rezonans = 1 / (2π·√(L_ESL · C))', R.x + 44, R.y + 464, { size: 18, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'Öz-rezonansın altında kapasitör gibi, üstünde indüktör gibi davranır. Bu yüzden küçük paket, kısa via ve düzleme yakın dönüş; geniş bant decoupling için farklı değerlerde paralel kapasiteler gerekir.', R.x + 44, R.y + 482, R.w - 88, { size: 11.6, weight: 500, color: C.soft, lh: 1.45, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Saat Sinyalleri, 3W ve Kenar Işıması
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Saat Sinyalleri, 3W ve Kenar Işıması', 'Keskin kenarlı saat sinyalleri yüzlerce harmonik üretir. Saati kısa, düzlem üzerinde, kenardan ve konnektörden uzak tut; seri sonlandırma ekle, 3W kuralına uy ve kristali koruma toprağıyla çerçevele.');

  // SOL: PCB yerleşimi iyi vs kötü + 3W
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'KART YERLEŞİMİ — SAAT İZİ VE KENAR', accent);
  // Kötü: saat izi kenara ve konnektöre gidiyor
  H.card(ctx, L.x + 24, L.y + 54, L.w - 48, 150, { fill: withAlpha(C.red, 0.05), stroke: withAlpha(C.red, 0.24), r: 13 });
  D.text(ctx, 'YANLIŞ — saat izi kart kenarında ve konnektörde', L.x + 44, L.y + 84, { size: 14, family: 'display', weight: 600, color: C.red });
  const bx = L.x + 46, by = L.y + 100, bw = L.w - 92, bh = 86;
  D.roundRect(ctx, bx, by, bw, bh, 6); ctx.fillStyle = 'rgba(110,126,158,0.2)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.6; ctx.stroke();
  // saat izi kenar boyunca
  D.line(ctx, bx + 90, by + 66, bx + bw - 90, by + 66, { color: accent, lw: 3.2 });
  D.roundRect(ctx, bx + 30, by + 44, 60, 40, 6); ctx.fillStyle = withAlpha(accent2, 0.4); ctx.fill(); ctx.strokeStyle = accent2; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'CLK', bx + 60, by + 68, { size: 11.5, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
  D.roundRect(ctx, bx + bw - 62, by + 34, 46, 44, 5); ctx.fillStyle = 'rgba(160,178,210,0.4)'; ctx.fill();
  D.text(ctx, 'I/O', bx + bw - 39, by + 62, { size: 10.5, family: 'mono', weight: 700, color: C.soft, align: 'center' });
  H.flow(ctx, (s) => [lerp(bx + 90, bx + bw - 90, s), by + 66], t, { count: 6, speed: 0.34, size: 3.4, color: accent, fadeEnds: false });
  // kenardan ışıma
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.55 + k / 4, 1);
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.65; ctx.strokeStyle = C.red; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx + bw * (0.35 + k * 0.12), by + bh, 10 + ph * 34, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.restore();
  }
  D.text(ctx, 'kenar ışıması + konektörden dışarı', bx + bw / 2, by + bh + 26, { size: 10.5, family: 'mono', weight: 600, color: C.red, align: 'center' });

  // İyi: kısa saat + seri direnç + koruma
  H.card(ctx, L.x + 24, L.y + 220, L.w - 48, 180, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.24), r: 13 });
  D.text(ctx, 'DOĞRU — kısa saat, seri sonlandırma, kenardan uzak', L.x + 44, L.y + 250, { size: 14, family: 'display', weight: 600, color: C.green });
  const bx2 = L.x + 46, by2 = L.y + 266, bw2 = L.w - 92, bh2 = 86;
  D.roundRect(ctx, bx2, by2, bw2, bh2, 6); ctx.fillStyle = 'rgba(110,126,158,0.2)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.6; ctx.stroke();
  D.roundRect(ctx, bx2 + 40, by2 + 22, 70, 44, 6); ctx.fillStyle = withAlpha(accent2, 0.4); ctx.fill(); ctx.strokeStyle = accent2; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'OSC', bx2 + 75, by2 + 48, { size: 11.5, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
  // kısa iz + seri R
  D.line(ctx, bx2 + 110, by2 + 44, bx2 + 190, by2 + 44, { color: C.green, lw: 3 });
  H.resistor(ctx, bx2 + 190, by2 + 44, 44, '', C.green, { horizontal: true, w: 18 });
  D.line(ctx, bx2 + 234, by2 + 44, bx2 + 320, by2 + 44, { color: C.green, lw: 3 });
  D.roundRect(ctx, bx2 + 320, by2 + 22, 74, 44, 6); ctx.fillStyle = 'rgba(160,178,210,0.4)'; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'ALICI', bx2 + 357, by2 + 48, { size: 10.5, family: 'mono', weight: 700, color: C.soft, align: 'center' });
  D.text(ctx, 'R_s ≈ Z₀ − R_çıkış', bx2 + 212, by2 + 76, { size: 9.8, family: 'mono', color: C.green, align: 'center' });
  H.flow(ctx, (s) => [lerp(bx2 + 110, bx2 + 320, s), by2 + 44], t, { count: 4, speed: 0.3, size: 3, color: C.green, fadeEnds: false });
  // koruma toprağı vias çerçevesi (kristal)
  const cxk = bx2 + bw2 - 120, cyk = by2 + 44;
  D.circle(ctx, cxk, cyk, 26, { stroke: withAlpha(C.cyan, 0.75), lw: 2, dash: [4, 3] });
  D.roundRect(ctx, cxk - 12, cyk - 8, 24, 16, 3); ctx.fillStyle = withAlpha(C.cyan, 0.5); ctx.fill();
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; D.circle(ctx, cxk + Math.cos(a) * 26, cyk + Math.sin(a) * 26, 2.4, { fill: C.cyan }); }
  D.text(ctx, 'kristal + via çiti', cxk, by2 + 76, { size: 9.8, family: 'mono', color: C.cyan, align: 'center' });

  // 3W kuralı diyagramı
  H.card(ctx, L.x + 24, L.y + 418, L.w - 48, 148, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, L.x + 44, L.y + 444, '3W KURALI — KARŞI KONUŞMAYI YERLEŞİMLE AZALT', accent2, { size: 10.5 });
  const w3x = L.x + 60, w3y = L.y + 500, tw = 14;
  // 3 iz: saldırgan, orta, kurban; merkezden merkeze 3W
  [0, 1, 2].forEach((k) => {
    const x = w3x + k * (tw * 3);
    D.roundRect(ctx, x, w3y - 36, tw, 72, 3); ctx.fillStyle = k === 0 ? withAlpha(accent, 0.75) : k === 1 ? 'rgba(160,178,210,0.35)' : withAlpha(C.cyan, 0.75); ctx.fill();
  });
  // ölçü oku
  const d3w = tw * 3;
  D.line(ctx, w3x + tw / 2, w3y + 46, w3x + tw / 2 + d3w, w3y + 46, { color: C.soft, lw: 1.4 });
  D.text(ctx, '≥ 3W', w3x + tw / 2 + d3w / 2, w3y + 62, { size: 10.5, family: 'mono', weight: 700, color: accent2, align: 'center' });
  D.text(ctx, 'iz genişliği W', w3x + tw / 2, w3y + 76, { size: 9.6, family: 'mono', color: C.dim, align: 'center' });
  // açıklama
  D.paragraph(ctx, 'Merkezden merkeze mesafe iz genişliğinin en az 3 katı olmalı: karışma yaklaşık %70 azalır. Kritik saat hatlarında 10W’a kadar çıkılır; araya topraklı koruma izi ve vias konabilir.', L.x + 250, L.y + 474, L.w - 290, { size: 11.8, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });

  // SAĞ: saat spektrumu — dar bant vs yayılı spektrum
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'SAAT HARMONİKLERİ — TEPE DÜŞÜRME', accent2);
  const gx = R.x + 58, gy = R.y + 76, gw = R.w - 100, gh = 250;
  H.logAxis(ctx, gx, gy, gw, gh, 1e7, 1e9, { ticks: [{ f: 1e7, l: '10' }, { f: 5e7, l: '50' }, { f: 1e8, l: '100' }, { f: 5e8, l: '500' }, { f: 1e9, l: '1 GHz', align: 'right' }], yTicks: [{ v: 0, l: '0' }, { v: 25, l: '−25' }, { v: 50, l: '−50' }, { v: 75, l: '−75' }, { v: 100, l: '−100' }], yMax: 100, yMin: 0, yFmt: (v) => (v === 0 ? '0' : `−${v}`) });
  D.text(ctx, 'dB', gx - 10, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  D.text(ctx, 'MHz', gx + gw, gy + gh + 22, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // Normal saat: 25 MHz harmonikleri (4., 8., 12. ... 100, 200, 300 ... MHz)
  const spread = 0.5 + 0.5 * Math.sin(t * 0.45); // 0 dar bant → 1 yayılı
  const peaksNormal = [];
  for (let h = 2; h <= 36; h++) {
    const f = 25e6 * h;
    if (f > 1e9) break;
    const s = Math.log10(f / 1e7) / 2;
    const amp = (h % 2 === 0 ? 0.72 : 0.18) * Math.exp(-(h - 4) * 0.075);
    peaksNormal.push({ p: s, a: amp * (1 - spread * 0.75), w: 0.006 });
  }
  H.spectrum(ctx, gx, gy, gw, gh, t, { accent, accent2: accent, peaks: peaksNormal, floor: 0.1, scan: true });
  // Yayılı spektrum: aynı enerji birkaç komşu kanala yayılmış (daha geniş, alçak)
  if (spread > 0.12) {
    ctx.save(); ctx.globalAlpha = spread;
    for (let h = 2; h <= 36; h += 2) {
      const f = 25e6 * h;
      if (f > 1e9) break;
      const s = Math.log10(f / 1e7) / 2;
      const amp = 0.72 * Math.exp(-(h - 4) * 0.075);
      ctx.fillStyle = withAlpha(accent2, 0.28);
      const ww = 0.014 + 0.03 * spread;
      ctx.beginPath(); ctx.roundRect(gx + (s - ww / 2) * gw, gy + gh - amp * 0.62 * gh, ww * gw, amp * 0.62 * gh, 4); ctx.fill();
    }
    ctx.restore();
  }
  H.chip(ctx, R.x + 24, R.y + 354, spread > 0.5 ? 'yayılı spektrum saati: tepe enerji birkaç kanala yayılır' : 'sabit frekanslı saat: harmonikler keskin ve yüksek', spread > 0.5 ? accent2 : accent, { size: 10.8 });
  // Alt kartlar
  H.card(ctx, R.x + 24, R.y + 384, R.w - 48, 176, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 412, 'SAAT DİSİPLİNİ — KONTROL LİSTESİ', accent2, { size: 10.5 });
  const checks = [
    ['Kısa ve düzlem üzerinde', 'Saat izi kısa, referans düzlemi kesintisiz.'],
    ['Kenardan ve konnektörden uzak', 'Kart kenarına paralel uzun saat izi yok.'],
    ['Seri sonlandırma', 'Kaynak ucunda R_s ile kenar yumuşatılır, çınlama azalır.'],
    ['Yayılı spektrum dikkatli', 'Tepe düşer ama komşu bantlarda tabanı yükseltir; test edilmeli.'],
  ];
  checks.forEach(([a1, b1], i) => {
    const y = R.y + 440 + i * 30;
    const a = H.ep(u, 0.16 + i * 0.05, 0.3 + i * 0.05);
    D.polygon(ctx, [[R.x + 44, y - 4], [R.x + 52, y], [R.x + 44, y + 4]], { fill: withAlpha(C.green, 0.85 * a) });
    D.text(ctx, a1, R.x + 62, y + 4, { size: 11.8, family: 'body', weight: 700, color: withAlpha('#f3f7fc', a), alpha: a, maxWidth: 190 });
    D.text(ctx, b1, R.x + 262, y + 4, { size: 10.8, family: 'body', weight: 500, color: withAlpha(C.dim, a), alpha: a, maxWidth: R.w - 310 });
  });
}

export function renderCh07(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
