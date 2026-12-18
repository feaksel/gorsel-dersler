// Bölüm 02 — Görünmeyen Kuvvet (5 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', GR = '#6ee7a8', VI = '#a78bfa';

// ---------- Sahne 1: Yükler ve Alanlar ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yükler ve Alanlar', 'Bir yük çevresine alan yazar; kuvvet bu alanla etkileşimden doğar. Hareket eden yük manyetik alan da taşır.');
  // Sol: Coulomb + E alanı
  const L = { x: 44, y: 222, w: 908, h: 440 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ELEKTRİK ALAN & COULOMB KUVVETİ', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const qx = 242, qy = 466, rBase = 2.55 + 0.65 * Math.sin(t * 0.55);
  const rPx = rBase * 98; // test yükü uzaklığı (görsel, aynı eksende)
  const tx = qx + rPx, ty = qy;
  // alan çizgileri (panel içine kırpılmış, yük yüzeyinden doğan)
  ctx.save();
  D.roundRect(ctx, L.x + 2, L.y + 2, L.w - 4, L.h - 4, 18); ctx.clip();
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * TAU + 0.08;
    const r0 = 38, r1 = i % 4 === 0 ? 300 : 225;
    const x0 = qx + Math.cos(ang) * r0, y0 = qy + Math.sin(ang) * r0;
    const x1 = qx + Math.cos(ang) * r1, y1 = qy + Math.sin(ang) * r1;
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, withAlpha(a, 0.58)); grad.addColorStop(1, withAlpha(a, 0));
    ctx.strokeStyle = grad; ctx.lineWidth = 1.6; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    // ok başı
    const ax = lerp(x0, x1, 0.42), ay = lerp(y0, y1, 0.42);
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang); ctx.fillStyle = withAlpha(a, 0.72); ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-4, -4.5); ctx.lineTo(-4, 4.5); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
  // kaynak yük +Q
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 30 + 14 * pulse;
  D.circle(ctx, qx, qy, 36, { fill: '#1a1206', stroke: a, lw: 3.5 }); ctx.restore();
  D.text(ctx, '+Q', qx, qy + 2, { size: 25, family: 'display', weight: 600, color: '#ffe2b0', align: 'center', baseline: 'middle' });
  // uzaklık çizgisi r (tam merkez ekseninde)
  D.line(ctx, qx + 38, qy, tx - 22, ty, { color: 'rgba(255,255,255,0.28)', lw: 1.5, dash: [5, 5] });
  D.text(ctx, `r = ${fmt(rBase, 1)}`, (qx + tx) / 2, qy + 28, { size: 15, family: 'mono', weight: 600, color: '#f3f8fd', align: 'center' });
  // test yükü +q
  D.circle(ctx, tx, ty, 20, { fill: '#10202a', stroke: CY, lw: 3 });
  D.glowDot(ctx, tx, ty, 4.5, CY, 14);
  D.text(ctx, '+q', tx, ty - 34, { size: 18, family: 'mono', weight: 600, color: CY, align: 'center' });
  // kuvvet oku (tam radyal +x yönünde, 1/r² ile ölçekli)
  const relF = Math.pow(2.55 / rBase, 2);
  const forceLen = clamp(96 * relF, 40, Math.max(46, L.x + L.w - 78 - (tx + 22)));
  D.arrow(ctx, tx + 22, ty, tx + 22 + forceLen, ty, { color: '#ff7a6b', lw: 4, head: 13 });
  D.text(ctx, `F (${fmt(relF, 1)}×)`, tx + 22 + forceLen / 2, ty - 18, { size: 15, family: 'mono', weight: 700, color: '#ff8d80', align: 'center' });
  D.text(ctx, 'Elektrik alanı E, birim + yüke etkiyen kuvvettir.', L.x + 24, L.y + L.h - 26, { size: 13, family: 'body', color: 'rgba(212,226,246,0.6)' });
  // formül kutusu
  D.panel(ctx, 490, 268, 420, 112, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 16 });
  D.text(ctx, 'COULOMB YASASI', 512, 294, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'F = (1 / 4πε₀) · q₁·q₂ / r²', 512, 326, { size: 19, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'r iki katına → kuvvet dörtte bire (1/r²)', 512, 354, { size: 12.5, family: 'body', color: 'rgba(212,226,246,0.62)' });

  // Sağ: hareketli yükler (akım I ↑) → 3B sağ el kuralı manyetik alan halkaları
  const R = { x: 984, y: 222, w: 572, h: 440 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'HAREKETLİ YÜK → MANYETİK ALAN', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const cxm = R.x + R.w / 2, pathTop = R.y + 84, pathBot = R.y + R.h - 82;
  const ringYs = [R.y + 150, R.y + 232, R.y + 314];
  const drawRingHalf = (yy, rr, front) => {
    const ry = rr * 0.34;
    ctx.save();
    ctx.strokeStyle = withAlpha(b, front ? (rr < 70 ? 0.82 : 0.48) : (rr < 70 ? 0.34 : 0.18));
    ctx.lineWidth = rr < 70 ? (front ? 2.6 : 1.9) : (front ? 1.8 : 1.3);
    if (!front) ctx.setLineDash([5, 5]);
    ctx.beginPath();
    // front: 0..PI (alt/ön yay), back: PI..TAU (üst/arka yay)
    ctx.ellipse(cxm, yy, rr, ry, 0, front ? 0 : Math.PI, front ? Math.PI : TAU);
    ctx.stroke();
    ctx.restore();
  };
  // 1) Arka B halkaları (telin arkasında)
  for (const yy of ringYs) {
    drawRingHalf(yy, 96, false);
    drawRingHalf(yy, 54, false);
  }
  // 2) İletken tel ve yukarı akan + yükler (I ↑)
  D.line(ctx, cxm, pathTop, cxm, pathBot, { color: 'rgba(255,255,255,0.22)', lw: 6 });
  D.line(ctx, cxm, pathTop, cxm, pathBot, { color: withAlpha(CY, 0.35), lw: 2 });
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.28 + i / 4, 1);
    const qy2 = lerp(pathBot - 8, pathTop + 8, s);
    ctx.save(); ctx.shadowColor = CY; ctx.shadowBlur = 16;
    D.circle(ctx, cxm, qy2, 12, { fill: '#0b1c26', stroke: CY, lw: 2.4 }); ctx.restore();
    D.text(ctx, '+', cxm, qy2 + 0.5, { size: 15, family: 'mono', weight: 700, color: '#d9fbff', align: 'center', baseline: 'middle' });
  }
  // Akım yönü oku (I ↑)
  D.arrow(ctx, cxm + 30, pathTop + 62, cxm + 30, pathTop + 6, { color: CY, lw: 3, head: 10 });
  D.text(ctx, 'I (v ↑)', cxm + 44, pathTop + 34, { size: 14, family: 'mono', weight: 600, color: CY });
  // 3) Ön B halkaları (telin önünde — sağ el kuralı: I yukarı → önde sağa, arkada sola!)
  for (let ri = 0; ri < ringYs.length; ri++) {
    const yy = ringYs[ri];
    drawRingHalf(yy, 96, true);
    drawRingHalf(yy, 54, true);
    // Sağ el kuralı yön okları (ön yay ortasında SAĞA →)
    for (const rr of [54, 96]) {
      const ry = rr * 0.34;
      D.arrow(ctx, cxm - 6, yy + ry, cxm + 14, yy + ry, { color: withAlpha(b, rr < 70 ? 0.95 : 0.65), lw: rr < 70 ? 2.4 : 1.8, head: rr < 70 ? 8 : 6.5 });
      // yörüngede dönen B noktası (ön yarıda sağa, arka yarıda sola: azalan açı θ)
      const ang = -mod(t * (rr < 70 ? 0.45 : 0.3) + ri * 0.33, 1) * TAU;
      const px = cxm + rr * Math.cos(ang), py = yy + ry * Math.sin(ang);
      const isFront = Math.sin(ang) >= 0;
      if (isFront) D.glowDot(ctx, px, py, rr < 70 ? 3.5 : 2.6, b, 10, 0.95);
    }
  }
  // B işareti
  D.tag(ctx, R.x + 22, R.y + 68, 'B · sağ el kuralı (önde →)', { color: '#ffd0ec', bg: 'rgba(37,10,28,0.9)', border: withAlpha(b, 0.35), size: 11, upper: false, ls: 0.2 });
  D.text(ctx, 'Akım I = hareketli yükler; B ∝ I / r', cxm, R.y + R.h - 42, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  D.text(ctx, 'Durağan yük yalnızca E; hareketli yük E + B üretir.', cxm, R.y + R.h - 20, { size: 12.5, family: 'body', color: 'rgba(212,226,246,0.58)', align: 'center' });

  // Alt: üç kavram çipi
  const chips = [['E ALANI', 'Yük başına kuvvet: E = F/q', a], ['MADDENİN İÇİ', 'Yükler alanın kaynağı; boşlukta da alan var', CY], ['B ALANI', 'Hareketli yük / akım → manyetik alan', b]];
  chips.forEach(([k, v, c], i) => {
    const x = 44 + i * 508, y = 684;
    D.panel(ctx, x, y, 492, 72, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(c, 0.22), r: 15, alpha: ep(u, 0.06 + i * 0.1, 0.2 + i * 0.1) });
    D.roundRect(ctx, x + 16, y + 16, 4, 40, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, k, x + 32, y + 28, { size: 10.5, family: 'mono', weight: 600, color: c, ls: 1.1 });
    D.text(ctx, v, x + 32, y + 52, { size: 15, family: 'display', weight: 600, color: '#f3f8fd' });
  });
}

// ---------- Sahne 2: Maxwell'in Dört Denklemi ----------
function cardBase(ctx, x, y, w, h, active, col) {
  D.panel(ctx, x, y, w, h, { fill: active > 0.5 ? D.mix('#081019', col, 0.08) : 'rgba(6,11,21,0.62)', stroke: active > 0.5 ? withAlpha(col, 0.55) : 'rgba(255,255,255,0.075)', r: 20, shadow: active > 0.5 });
  if (active > 0.5) {
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 18; D.roundRect(ctx, x + 18, y + 20, 5, 24, 2.5); ctx.fillStyle = col; ctx.fill(); ctx.restore();
  } else { D.roundRect(ctx, x + 18, y + 20, 4, 24, 2); ctx.fillStyle = withAlpha(col, 0.5); ctx.fill(); }
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Maxwell'in Dört Denklemi", 'Dört denklem bütün elektromanyetizmayı özetler. Son terim, ışığın boşlukta kendiliğinden ilerlemesini mümkün kılar.');
  const cols = [a, CY, b, VI];
  // aktif kart: anlatı sırasına göre
  const activeIdx = u < 0.25 ? 0 : u < 0.43 ? 1 : u < 0.6 ? 2 : 3;
  const cards = [
    { x: 50, y: 214, w: 735, h: 256, name: 'I · GAUSS YASASI (E)', eq: '∇·E = ρ / ε₀', sub: 'Yükler elektrik alanın kaynağıdır.' },
    { x: 815, y: 214, w: 735, h: 256, name: 'II · GAUSS YASASI (B)', eq: '∇·B = 0', sub: 'Manyetik tek kutuplu yük yoktur; çizgiler kapalıdır.' },
    { x: 50, y: 490, w: 735, h: 256, name: 'III · FARADAY YASASI', eq: '∇×E = −∂B/∂t', sub: 'Değişen manyetik alan, etrafında elektrik alan doğurur.' },
    { x: 815, y: 490, w: 735, h: 256, name: 'IV · AMPÈRE–MAXWELL', eq: '∇×B = μ₀J + μ₀ε₀ ∂E/∂t', sub: 'Akım ve değişen elektrik alan manyetik alan doğurur.' },
  ];
  cards.forEach((c, i) => {
    const act = i === activeIdx;
    const dim = act ? 1 : 0.62;
    cardBase(ctx, c.x, c.y, c.w, c.h, act, cols[i]);
    ctx.save(); ctx.globalAlpha *= dim;
    D.text(ctx, c.name, c.x + 34, c.y + 40, { size: 13, family: 'mono', weight: 600, color: cols[i], ls: 1.1 });
    D.text(ctx, c.eq, c.x + c.w - 24, c.y + 42, { size: 20, family: 'mono', weight: 600, color: act ? '#f8fbff' : 'rgba(238,245,254,0.75)', align: 'right' });
    D.text(ctx, c.sub, c.x + 34, c.y + c.h - 24, { size: 14.2, family: 'body', weight: 500, color: 'rgba(220,232,247,0.78)' });
    // mini görsel alanı
    const mx = c.x + 34, my = c.y + 62, mw = c.w - 68, mh = c.h - 122;
    if (act) {
      const g = ctx.createLinearGradient(mx, my, mx + mw, my + mh); g.addColorStop(0, withAlpha(cols[i], 0.075)); g.addColorStop(1, 'rgba(255,255,255,0.015)');
      ctx.fillStyle = g; D.roundRect(ctx, mx, my, mw, mh, 14); ctx.fill();
    }
    const cx = mx + mw * 0.30, cy = my + mh / 2;
    if (i === 0) {
      // I · GAUSS (E): yük yüzeyinden çıkan radyal oklar + kapalı Gauss yüzeyi
      for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * TAU + 0.12;
        const r1 = 22, r2 = 55;
        D.arrow(ctx, cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1, cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2, { color: withAlpha(cols[0], 0.78), lw: 1.8, head: 6.5 });
        const pulseR = lerp(24, 52, mod(t * 0.55 + k * 0.17, 1));
        D.glowDot(ctx, cx + Math.cos(ang) * pulseR, cy + Math.sin(ang) * pulseR, 2.2, cols[0], 6, 0.8);
      }
      // Gauss yüzeyi
      D.circle(ctx, cx, cy, 40, { stroke: withAlpha(CY, 0.75), lw: 2.2, dash: [5, 5] });
      // kaynak yük +q
      ctx.save(); ctx.shadowColor = cols[0]; ctx.shadowBlur = 18 + 6 * Math.sin(t * 3);
      D.circle(ctx, cx, cy, 19, { fill: '#1a1206', stroke: cols[0], lw: 3 }); ctx.restore();
      D.text(ctx, '+', cx, cy + 1, { size: 22, family: 'mono', weight: 700, color: '#ffe2b0', align: 'center', baseline: 'middle' });
      D.text(ctx, 'kapalı yüzey', cx + 62, cy - 36, { size: 11.5, family: 'mono', color: CY });
      D.arrow(ctx, cx + 60, cy - 32, cx + 36, cy - 22, { color: withAlpha(CY, 0.7), lw: 1.3, head: 5 });
      D.text(ctx, 'akı = q_iç / ε₀', mx + mw - 20, cy + 6, { size: 19, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, 'alan çizgileri yükten doğar', mx + mw - 20, cy + 30, { size: 12.5, family: 'body', color: 'rgba(210,225,246,0.58)', align: 'right' });
    } else if (i === 1) {
      // II · GAUSS (B): gerçek dipol alan çizgileri (N'den çıkar, dıştan S'ye girer, içeriden S→N kapanır)
      const magW = 84, magH = 22, nX = cx - magW / 2, sX = cx + magW / 2;
      // Dipol kapalı alan döngüleri (üst ve alt 2'şer katman)
      const loops = [
        { spreadX: 66, spreadY: 36, alpha: 0.85, lw: 2.1 },
        { spreadX: 98, spreadY: 56, alpha: 0.55, lw: 1.6 },
      ];
      const evalDipole = (s, sx, sy, sgn) => {
        // s ∈ [0, 0.72]: dış yay N(nX) → S(sX), s ∈ [0.72, 1]: iç çizgi S → N
        if (s < 0.72) {
          const u2 = s / 0.72;
          const p0x = nX, p0y = cy + sgn * 4;
          const p1x = nX - sx, p1y = cy + sgn * sy * 1.45;
          const p2x = sX + sx, p2y = cy + sgn * sy * 1.45;
          const p3x = sX, p3y = cy + sgn * 4;
          const om = 1 - u2;
          return {
            x: om * om * om * p0x + 3 * om * om * u2 * p1x + 3 * om * u2 * u2 * p2x + u2 * u2 * u2 * p3x,
            y: om * om * om * p0y + 3 * om * om * u2 * p1y + 3 * om * u2 * u2 * p2y + u2 * u2 * u2 * p3y,
            ext: true,
          };
        }
        const u2 = (s - 0.72) / 0.28;
        return { x: lerp(sX, nX, u2), y: cy + sgn * 4, ext: false };
      };
      ctx.save();
      for (const lp of loops) {
        for (const sgn of [-1, 1]) {
          ctx.strokeStyle = withAlpha(CY, lp.alpha); ctx.lineWidth = lp.lw; ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(nX, cy + sgn * 4);
          ctx.bezierCurveTo(nX - lp.spreadX, cy + sgn * lp.spreadY * 1.45, sX + lp.spreadX, cy + sgn * lp.spreadY * 1.45, sX, cy + sgn * 4);
          ctx.stroke();
          // dış yay zirvesinde N→S ok başı (sağa)
          const topPt = evalDipole(0.36, lp.spreadX, lp.spreadY, sgn);
          D.arrow(ctx, topPt.x - 7, topPt.y, topPt.x + 8, topPt.y, { color: withAlpha(CY, lp.alpha), lw: lp.lw, head: 6.5 });
        }
      }
      ctx.restore();
      // Mıknatıs gövdesi (N solda, S sağda)
      D.roundRect(ctx, nX, cy - magH / 2, magW / 2, magH, 4); ctx.fillStyle = withAlpha(a, 0.88); ctx.fill();
      D.roundRect(ctx, cx, cy - magH / 2, magW / 2, magH, 4); ctx.fillStyle = withAlpha(CY, 0.88); ctx.fill();
      // İçerideki S→N kesikli süreklilik çizgisi (kapalı halka vurgusu)
      D.line(ctx, sX - 6, cy, nX + 6, cy, { color: 'rgba(10,16,28,0.45)', lw: 1.5, dash: [3, 3] });
      D.text(ctx, 'N', cx - magW / 4, cy + 1, { size: 13.5, family: 'mono', weight: 700, color: '#1a1206', align: 'center', baseline: 'middle' });
      D.text(ctx, 'S', cx + magW / 4, cy + 1, { size: 13.5, family: 'mono', weight: 700, color: '#07101a', align: 'center', baseline: 'middle' });
      // Kapalı döngüde N → dışarı → S → içeri → N akan noktalar
      for (let k = 0; k < 4; k++) {
        const s = mod(t * 0.22 + k / 4, 1);
        const sgn = k % 2 === 0 ? -1 : 1;
        const pt = evalDipole(s, loops[0].spreadX, loops[0].spreadY, sgn);
        D.glowDot(ctx, pt.x, pt.y, pt.ext ? 3.2 : 2.2, pt.ext ? CY : '#ffffff', 10, pt.ext ? 0.95 : 0.7);
      }
      D.text(ctx, '∮ B·dA = 0', mx + mw - 20, cy + 8, { size: 21, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, 'N → S dışarıdan, S → N içeriden', mx + mw - 20, cy + 32, { size: 12.2, family: 'body', color: 'rgba(210,225,246,0.6)', align: 'right' });
      D.tag(ctx, mx + mw - 20, cy - 38, 'tek kutuplu yük: yok', { color: '#ffc6ea', bg: 'rgba(42,10,32,0.85)', border: withAlpha(b, 0.35), size: 10.5, align: 'right', upper: false, ls: 0.2 });
    } else if (i === 2) {
      // III · FARADAY YASASI: Mıknatıs 3B bobinin İÇİNDEN geçer (arka yarım → mıknatıs + B çizgileri → ön yarım) + Lenz yön değişimi + galvanometre!
      const coilX = cx + 52, coilY = cy - 2;
      const rx = 15, ry = 38;
      const phase = t * 1.9;
      // Mıknatıs soldan bobinin içine girip çıkar
      const magCx = coilX - 66 + 60 * Math.sin(phase); // [-126 .. -6] relative to coilX → N ucu bobinin içinden geçer!
      const vel = Math.cos(phase); // +1: sağa giriyor (akı artar), -1: sola çıkıyor (akı azalır), 0: duraklama
      const emf = -vel; // Lenz: ε = -dΦ/dt
      const emfMag = Math.abs(emf);
      const turns = [-11, 0, 11];

      // 1) Bobin ARKA yarımları (π/2 .. 3π/2 = sol/arka kenar — mıknatısın arkasında kalır!)
      for (const dx of turns) {
        ctx.save();
        ctx.strokeStyle = withAlpha('#d89b62', 0.48); ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.ellipse(coilX + dx, coilY, rx, ry, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
        ctx.restore();
      }

      // 2) Mıknatısın B-akı çizgileri (bobinin içinden geçen demet) + çubuk mıknatıs (S | N)
      const magW = 74, magH = 22;
      const mLeft = magCx - magW / 2, mRight = magCx + magW / 2;
      ctx.save();
      for (const off of [-10, 0, 10]) {
        const yOff = coilY + off;
        const flare = off * 1.5;
        ctx.strokeStyle = withAlpha(CY, 0.38 + 0.22 * clamp((magCx - (coilX - 110)) / 90, 0, 1));
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(mRight, coilY + off * 0.45);
        ctx.quadraticCurveTo(mRight + 32, yOff + flare * 0.35, mRight + 62, yOff + flare);
        ctx.stroke();
      }
      // Mıknatıs gövdesi: S solda (cyan), N sağda (amber — bobine giren kutup)
      D.roundRect(ctx, mLeft, coilY - magH / 2, magW / 2, magH, 4); ctx.fillStyle = withAlpha(CY, 0.86); ctx.fill();
      D.roundRect(ctx, magCx, coilY - magH / 2, magW / 2, magH, 4); ctx.fillStyle = withAlpha(a, 0.92); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1; D.roundRect(ctx, mLeft, coilY - magH / 2, magW, magH, 4); ctx.stroke();
      D.text(ctx, 'S', mLeft + magW * 0.25, coilY + 1, { size: 12.5, family: 'mono', weight: 700, color: '#07101a', align: 'center', baseline: 'middle' });
      D.text(ctx, 'N', magCx + magW * 0.25, coilY + 1, { size: 12.5, family: 'mono', weight: 700, color: '#1a1206', align: 'center', baseline: 'middle' });
      ctx.restore();
      // Hız oku v (mıknatısın üstünde, yön değiştirir ve uçlarda sıfırlanır)
      if (Math.abs(vel) > 0.14) {
        const vLen = vel * 24;
        D.arrow(ctx, magCx - vLen * 0.4, coilY - 22, magCx + vLen * 0.7, coilY - 22, { color: CY, lw: 2, head: 6 });
        D.text(ctx, vel > 0 ? 'v →' : '← v', magCx, coilY - 34, { size: 10.5, family: 'mono', weight: 600, color: CY, align: 'center' });
      } else {
        D.text(ctx, 'v = 0', magCx, coilY - 32, { size: 10, family: 'mono', color: 'rgba(210,225,246,0.45)', align: 'center' });
      }

      // 3) Bobin ÖN yarımları (-π/2 .. +π/2 = sağ/ön kenar — mıknatısın ÜSTÜNDEN geçer!)
      const glowCol = emf >= 0 ? GR : cols[2];
      for (const dx of turns) {
        ctx.save();
        ctx.strokeStyle = D.mix('#f0b67a', glowCol, emfMag * 0.8);
        ctx.lineWidth = 3.5;
        ctx.shadowColor = glowCol; ctx.shadowBlur = 16 * emfMag;
        ctx.beginPath(); ctx.ellipse(coilX + dx, coilY, rx, ry, 0, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
        ctx.restore();
      }
      // Lenz indüklenen akım / E yönü oku (ön sarım üzerinde: N girerken YUKARI, çıkarken AŞAĞI!)
      if (emfMag > 0.14) {
        const dirY = emf < 0 ? -1 : 1; // N (+x) girerken vel>0, emf<0 → ön kolda YUKARI (-y)
        const ax = coilX + 11 + rx + 1, ay = coilY;
        D.arrow(ctx, ax, ay - dirY * 14, ax, ay + dirY * 14, { color: glowCol, lw: 2.6, head: 7.5 });
        // ön sarım boyunca akan indüklenen yük noktaları
        for (let k = 0; k < 2; k++) {
          const s = mod((emf < 0 ? -t : t) * 0.9 + k * 0.5, 1);
          const ang = -Math.PI * 0.45 + s * Math.PI * 0.9;
          D.glowDot(ctx, coilX + rx * Math.cos(ang), coilY + ry * Math.sin(ang), 3, glowCol, 10, emfMag);
        }
      }

      // 4) Mini galvanometre (bobinin altında: akım yönünü ve v=0'da sıfır olduğunu gösterir)
      const gx = coilX + 86, gy = coilY + 4, gR = 24;
      D.line(ctx, coilX - 11, coilY + ry, coilX - 11, coilY + ry + 11, { color: 'rgba(240,182,122,0.55)', lw: 1.6 });
      D.line(ctx, coilX + 11, coilY + ry, coilX + 11, coilY + ry + 11, { color: 'rgba(240,182,122,0.55)', lw: 1.6 });
      D.line(ctx, coilX - 11, coilY + ry + 11, gx, coilY + ry + 11, { color: 'rgba(240,182,122,0.45)', lw: 1.5 });
      D.line(ctx, gx, coilY + ry + 11, gx, gy + gR, { color: 'rgba(240,182,122,0.45)', lw: 1.5 });
      D.circle(ctx, gx, gy, gR, { fill: 'rgba(8,14,26,0.95)', stroke: withAlpha(glowCol, 0.35 + 0.5 * emfMag), lw: 2 });
      D.text(ctx, '−', gx - 13, gy + 3, { size: 10, family: 'mono', weight: 700, color: cols[2], align: 'center' });
      D.text(ctx, '+', gx + 13, gy + 3, { size: 10, family: 'mono', weight: 700, color: GR, align: 'center' });
      const needleAng = -Math.PI / 2 + emf * 0.95;
      D.line(ctx, gx, gy + 6, gx + Math.cos(needleAng) * 18, gy + 6 + Math.sin(needleAng) * 18, { color: glowCol, lw: 2.3 });
      D.circle(ctx, gx, gy + 6, 3, { fill: '#f3f8fd' });
      D.text(ctx, 'ε', gx, gy - 32, { size: 11.5, family: 'mono', weight: 600, color: glowCol, align: 'center' });

      D.text(ctx, 'ε = −dΦ_B/dt', mx + mw - 20, cy + 4, { size: 20, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, 'giriş/çıkışta yön terslenir · v=0 → ε=0', mx + mw - 20, cy + 29, { size: 11.6, family: 'body', color: 'rgba(210,225,246,0.62)', align: 'right' });
    } else {
      // IV · AMPÈRE–MAXWELL: Paralel plakalı kondansatör — telde J, boşlukta ∂E/∂t; HER İKİSİNİN etrafında 3B B halkası!
      const capX = cx + 22, plateGap = 46;
      const pL = capX - plateGap / 2, pR = capX + plateGap / 2;
      const wireL = mx + 14, wireR = capX + 94;
      const phase = t * 1.7;
      const qVal = Math.sin(phase); // elektrik alan genliği
      const iVal = Math.cos(phase); // akım I ve ∂E/∂t
      const iMag = Math.abs(iVal);

      const drawBRing = (rxPos, front) => {
        const brx = 12, bry = 38;
        ctx.save();
        ctx.strokeStyle = withAlpha(b, front ? (0.35 + 0.58 * iMag) : (0.16 + 0.22 * iMag));
        ctx.lineWidth = front ? 2.4 : 1.5;
        if (!front) ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.ellipse(rxPos, cy + 4, brx, bry, 0, front ? -Math.PI * 0.5 : Math.PI * 0.5, front ? Math.PI * 0.5 : Math.PI * 1.5);
        ctx.stroke();
        if (front && iMag > 0.14) {
          // Sağ el kuralı: +x akım/∂E/∂t → ön (sağ) yayda AŞAĞI (+y), -x → YUKARI (-y)
          const dirY = iVal >= 0 ? 1 : -1;
          D.arrow(ctx, rxPos + brx, cy + 4 - dirY * 11, rxPos + brx, cy + 4 + dirY * 11, { color: b, lw: 2.2, head: 6.5 });
        }
        ctx.restore();
      };

      // 1) İki B halkasının ARKA yarımı (biri telin, biri boşluğun etrafında)
      drawBRing(wireL + 44, false);
      drawBRing(capX, false);

      // 2) Sol ve sağ teller + hareketli iletim akımı yükleri (J)
      D.line(ctx, wireL, cy + 4, pL, cy + 4, { color: withAlpha(a, 0.85), lw: 4 });
      D.line(ctx, pR, cy + 4, wireR, cy + 4, { color: withAlpha(a, 0.85), lw: 4 });
      if (iMag > 0.1) {
        for (let k = 0; k < 3; k++) {
          const s = mod((iVal >= 0 ? t : -t) * 0.42 + k / 3, 1);
          D.glowDot(ctx, lerp(wireL + 6, pL - 6, s), cy + 4, 3.2, '#ffe2b0', 8, 0.9 * iMag);
          D.glowDot(ctx, lerp(pR + 6, wireR - 6, s), cy + 4, 3.2, '#ffe2b0', 8, 0.9 * iMag);
        }
      }
      // 3) Paralel kondansatör plakaları (3B eliptik diskler)
      const qColL = qVal >= 0 ? a : CY, qColR = qVal >= 0 ? CY : a;
      ctx.save();
      ctx.fillStyle = withAlpha(qColL, 0.25 + 0.35 * Math.abs(qVal)); ctx.strokeStyle = qColL; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(pL, cy + 4, 7, 30, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = withAlpha(qColR, 0.25 + 0.35 * Math.abs(qVal)); ctx.strokeStyle = qColR; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(pR, cy + 4, 7, 30, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.restore();
      // Plaka arasındaki E(t) okları (boşlukta değişen elektrik alan)
      if (Math.abs(qVal) > 0.1) {
        for (let k = -1; k <= 1; k++) {
          const yy = cy + 4 + k * 14;
          const xStart = qVal >= 0 ? pL + 10 : pR - 10;
          const xEnd = qVal >= 0 ? pR - 10 : pL + 10;
          D.arrow(ctx, xStart, yy, xEnd, yy, { color: withAlpha(cols[3], 0.35 + 0.6 * Math.abs(qVal)), lw: 2, head: 6 });
        }
      }

      // 4) İki B halkasının ÖN yarımı (tel + boşluk kesintisiz B!)
      drawBRing(wireL + 44, true);
      drawBRing(capX, true);

      D.text(ctx, 'J', wireL + 22, cy - 12, { size: 13.5, family: 'mono', weight: 700, color: a, align: 'center' });
      D.text(ctx, 'B', wireL + 44, cy - 42, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'center' });
      D.text(ctx, '∂E/∂t → B', capX, cy - 42, { size: 11.5, family: 'mono', weight: 600, color: cols[3], align: 'center' });
      D.text(ctx, 'J + ε₀ ∂E/∂t', mx + mw - 20, cy - 10, { size: 19, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, 'boşlukta bile B halkası', mx + mw - 20, cy + 15, { size: 13.5, family: 'mono', weight: 600, color: cols[3], align: 'right' });
      D.text(ctx, 'Maxwell’in yer değiştirme akımı', mx + mw - 20, cy + 38, { size: 12, family: 'body', color: 'rgba(210,225,246,0.58)', align: 'right' });
    }
    ctx.restore();
  });
}

// ---------- Sahne 3: Işık Hızında Bir Dalga ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Işık Hızında Bir Dalga', 'Elektrik ve manyetik alan birbirini besleyerek boşlukta ışık hızıyla ilerler. E ⊥ B ⊥ k.');
  const baseY = 460, x0 = 90, x1 = 1510, w = x1 - x0, ampE = 100, ampB = 74;
  // panel çerçevesi
  D.panel(ctx, 44, 214, 1512, 396, { fill: 'rgba(5,10,20,0.5)', stroke: 'rgba(255,255,255,0.07)', r: 22 });
  D.line(ctx, x0, baseY, x1, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.6 });
  D.arrow(ctx, x1 - 60, baseY + 26, x1, baseY + 26, { color: CY, lw: 2.4, head: 10 });
  D.text(ctx, 'yayılma yönü k →', x1, baseY + 48, { size: 12.5, family: 'mono', weight: 600, color: CY, align: 'right' });
  // eksen etiketi
  D.text(ctx, 'x', x1 + 6, baseY + 4, { size: 12, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  const cycles = 2.4, k = TAU * cycles / w;
  const phaseAt = (x) => k * (x - x0) - t * 1.55;
  // B alanı — Sağ el kuralı: E (+y yukarı) × B (+z ekrandan dışa = sol-aşağı) = k (+x sağa)!
  const bxOff = -0.52, byOff = 0.42;
  ctx.save(); ctx.lineCap = 'round';
  for (let x = x0; x <= x1; x += 12) {
    const s = Math.sin(phaseAt(x)), v = s * ampB;
    if (Math.abs(v) < 1.5) continue;
    const yy = baseY;
    const ex = x + bxOff * v, ey = yy + byOff * v;
    ctx.strokeStyle = withAlpha(b, 0.26 + 0.34 * Math.abs(s)); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(ex, ey); ctx.stroke();
    if (Math.abs(s) > 0.85) D.arrow(ctx, lerp(x, ex, 0.65), lerp(yy, ey, 0.65), ex, ey, { color: withAlpha(b, 0.9), lw: 2, head: 7 });
  }
  ctx.restore();
  // B zarf eğrisi (tam B vektör uçlarından geçer)
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.85; ctx.shadowColor = b; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const x = x0 + (w * i) / 260, v = Math.sin(phaseAt(x)) * ampB;
    const ex = x + bxOff * v, ey = baseY + byOff * v;
    if (i === 0) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
  }
  ctx.stroke(); ctx.restore();
  // E alanı
  ctx.save(); ctx.lineCap = 'round';
  for (let x = x0; x <= x1; x += 12) {
    const s = Math.sin(phaseAt(x)), v = s * ampE;
    if (Math.abs(v) < 1.5) continue;
    ctx.strokeStyle = withAlpha(a, 0.35 + 0.45 * Math.abs(s)); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x, baseY); ctx.lineTo(x, baseY - v); ctx.stroke();
    if (Math.abs(s) > 0.82) D.arrow(ctx, x, baseY - v * 0.72, x, baseY - v, { color: withAlpha(a, 0.95), lw: 2.2, head: 8 });
  }
  ctx.restore();
  D.plot(ctx, (uu) => Math.sin(TAU * cycles * uu - t * 1.55), { x: x0, y: baseY, w, amp: -ampE, color: a, lw: 3.8, samples: 300, glow: 18 });
  D.tag(ctx, 74, 588, 'E (+y) · dikey elektrik alan', { color: a, bg: 'rgba(8,13,24,0.92)', border: withAlpha(a, 0.34), size: 11, upper: false, ls: 0.15 });
  D.tag(ctx, 314, 588, 'B (+z) · yatay manyetik alan (E × B = k)', { color: b, bg: 'rgba(8,13,24,0.92)', border: withAlpha(b, 0.34), size: 11, upper: false, ls: 0.15 });
  // Poynting vektörü oku (üst orta — sağ/sol kartlardan tamamen bağımsız)
  const sy = 278;
  D.arrow(ctx, 730, sy, 970, sy, { color: CY, lw: 3.6, head: 12 });
  D.text(ctx, 'S = (E × B) / μ₀', 850, sy - 16, { size: 15, family: 'mono', weight: 600, color: CY, align: 'center' });
  D.text(ctx, 'enerji akışı (Poynting vektörü)', 850, sy + 20, { size: 11.5, family: 'mono', color: 'rgba(212,228,247,0.62)', align: 'center' });

  // Üst sol: hız kartı
  D.panel(ctx, 74, 236, 428, 104, { fill: 'rgba(8,13,24,0.8)', stroke: withAlpha(a, 0.25), r: 16 });
  D.text(ctx, 'IŞIK HIZI — BOŞLUĞUN İKİ SABİTİ', 94, 262, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'c = 1 / √(μ₀ ε₀)', 94, 294, { size: 22, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, '≈ 299 792 458 m/s', 94, 322, { size: 14, family: 'mono', weight: 600, color: a });
  // Sağ üst: özellik çipleri
  D.panel(ctx, 1232, 236, 296, 104, { fill: 'rgba(8,13,24,0.8)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  D.text(ctx, 'E ⊥ B ⊥ k', 1254, 270, { size: 19, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'η₀ = √(μ₀/ε₀) ≈ 377 Ω', 1254, 298, { size: 13.5, family: 'mono', color: CY });
  D.text(ctx, 'λ = c / f', 1254, 322, { size: 13.5, family: 'mono', color: b });

  // Alt: elektromanyetik spektrum şeridi
  const sy0 = 628, sx0 = 84, sx1 = 1516, sw = sx1 - sx0;
  D.text(ctx, 'ELEKTROMANYETİK SPEKTRUM — AYNI FİZİK, FARKLI FREKANS', sx0, sy0 + 4, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const bands = [
    ['RADYO', '#e9a76b', 0], ['MİKRODALGA', '#f6b64e', 1], ['KIZILÖTESİ', '#ff8a5c', 2], ['GÖRÜNÜR', '#f7f3c6', 3], ['MORÖTESİ', '#a78bfa', 4], ['X-IŞINI', '#7dd3fc', 5], ['GAMA', '#ff6ac1', 6],
  ];
  const bw = sw / bands.length;
  const bandTxt = ['#1a1206', '#1a1206', '#1a1206', '#1a1206', '#ffffff', '#0a1322', '#ffffff'];
  bands.forEach(([name, col, i], idx) => {
    const bx = sx0 + i * bw + 3, by = sy0 + 18, bh = 72;
    const bg = ctx.createLinearGradient(bx, by, bx, by + bh); bg.addColorStop(0, withAlpha(col, 0.86)); bg.addColorStop(1, withAlpha(col, 0.34));
    D.roundRect(ctx, bx, by, bw - 6, bh, 10); ctx.fillStyle = bg; ctx.fill();
    D.text(ctx, name, bx + 12, by + bh - 14, { size: 11.5, family: 'mono', weight: 700, color: bandTxt[idx] });
    D.text(ctx, ['3 kHz–300 MHz', '300 MHz–300 GHz', '300 GHz–400 THz', '400–790 THz', '790 THz–30 PHz', '30 PHz–30 EHz', '> 30 EHz'][i], bx + 12, by + 24, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(bandTxt[idx], 0.78) });
  });
  D.text(ctx, 'f artar →  (λ azalır)', sx1, sy0 + 112, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'right' });
  D.text(ctx, 'Radyo, mikrodalga, kızılötesi, görünür ışık, morötesi, X ve gama ışınları aynı Maxwell dalgasıdır.', sx0, sy0 + 112, { size: 12.8, family: 'body', color: 'rgba(212,226,246,0.62)' });
}

// ---------- Sahne 4: Anten, Friis ve Yol Kaybı ----------
function dipole(ctx, x, y, col, t, { len = 190, alpha = 1, drive = true } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  const half = len / 2;
  // iletken kollar
  D.line(ctx, x, y - half, x, y - 8, { color: withAlpha(col, 0.85), lw: 5 });
  D.line(ctx, x, y + 8, x, y + half, { color: withAlpha(col, 0.85), lw: 5 });
  D.circle(ctx, x, y, 6, { fill: '#0b1424', stroke: col, lw: 2.4 });
  // akım duran dalga profili: I(z,t) = I₀ cos(kz) sin(ωt) — her iki kolda AYNI yönde salınır!
  const iPhase = Math.sin(t * 4.2);
  ctx.save();
  ctx.strokeStyle = withAlpha(CY, 0.72); ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = -16; i <= 16; i++) {
    const yy = y + (i / 16) * half;
    const env = Math.cos((i / 16) * Math.PI / 2); // uçlarda 0, besleme noktasında maksimum
    const xx = x - 14 - env * iPhase * 16;
    if (i === -16) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.stroke();
  for (let i = -8; i <= 8; i += 2) {
    if (i === 0) continue;
    const yy = y + (i / 10) * half;
    const env = Math.cos((i / 10) * Math.PI / 2);
    const cur = env * iPhase;
    D.line(ctx, x - 14, yy, x - 14 - cur * 16, yy, { color: withAlpha(CY, 0.45), lw: 1.8 });
  }
  ctx.restore();
  if (drive) {
    // Besleme polaritesi akımla 90° faz farklı (cos(ωt))
    const pol = Math.cos(t * 4.2) >= 0;
    D.text(ctx, pol ? '+' : '−', x + 16, y - 12, { size: 15, family: 'mono', weight: 700, color: pol ? col : CY });
    D.text(ctx, pol ? '−' : '+', x + 16, y + 22, { size: 16, family: 'mono', weight: 700, color: pol ? CY : col });
  }
  ctx.restore();
}
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Anten, Friis ve Yol Kaybı', 'Hızlanan yük ışır. Yarım dalga dipol enerjiyi halka biçiminde yayar; Friis, alınan gücü hesaplar.');
  // Sol panel: dipol + ışıma deseni
  const L = { x: 48, y: 214, w: 724, h: 548 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'YARIM DALGA DİPOL — L = λ/2', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const ax = L.x + 260, ay = L.y + 290;
  // ışıma halkaları (anten merkezinden dışa)
  for (let k = 0; k < 5; k++) {
    const s = mod(t * 0.22 + k / 5, 1), rr = 80 + s * 240;
    ctx.save(); ctx.globalAlpha = (1 - s) * 0.6;
    ctx.strokeStyle = b; ctx.lineWidth = 2.2; ctx.setLineDash([7, 9]); ctx.lineDashOffset = -t * 16;
    ctx.beginPath(); ctx.ellipse(ax, ay, rr, rr * 0.86, 0, -0.95, 0.95); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(ax, ay, rr, rr * 0.86, 0, Math.PI - 0.95, Math.PI + 0.95); ctx.stroke();
    ctx.restore();
  }
  // ışıma deseni (gerçek yarım dalga dipol deseni: |cos((π/2)cosθ)/sinθ|, yatayda maksimum, eksende 0)
  ctx.save();
  for (const dir of [1, -1]) {
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const elev = -Math.PI * 0.48 + (Math.PI * 0.96 * i) / 64; // 0 = yatay (ekvator)
      const theta = Math.PI / 2 - elev;
      const sinT = Math.max(0.02, Math.sin(theta));
      const gain = Math.abs(Math.cos((Math.PI / 2) * Math.cos(theta)) / sinT);
      const rr2 = 186 * gain;
      const px = ax + dir * rr2 * Math.cos(elev), py = ay + rr2 * Math.sin(elev) * 0.72;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const lg = ctx.createLinearGradient(ax, ay, ax + dir * 190, ay); lg.addColorStop(0, withAlpha(a, 0.26)); lg.addColorStop(1, withAlpha(a, 0.04));
    ctx.fillStyle = lg; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
  dipole(ctx, ax, ay, a, t, { len: 190 });
  // Her bir kol λ/4, toplam boy L = λ/2
  D.text(ctx, 'λ/4', ax - 42, ay - 52, { size: 12, family: 'mono', color: a, align: 'center' });
  D.text(ctx, 'λ/4', ax - 42, ay + 58, { size: 12, family: 'mono', color: a, align: 'center' });
  D.text(ctx, 'L = λ/2', ax, ay - 110, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'ışıma deseni', ax, ay + 218, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'eksende sıfır (null), dik yönde maksimum', ax, ay + 238, { size: 11.8, family: 'body', color: 'rgba(208,224,246,0.56)', align: 'center' });
  D.text(ctx, 'Duran akım dalgası', ax + 54, ay - 64, { size: 11.8, family: 'mono', color: CY });
  D.arrow(ctx, ax + 48, ay - 54, ax + 8, ay - 30, { color: CY, lw: 1.4, head: 6, curve: 0.2 });
  // Sağ üst: Tx → Rx link
  const R = { x: 792, y: 214, w: 760, h: 252 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'VERİCİ → ALICI: DALGALAR KÜRE GİBİ YAYILIR', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const tx = R.x + 130, rx = R.x + 632, ly = R.y + 124;
  dipole(ctx, tx, ly, a, t, { len: 120, drive: true });
  dipole(ctx, rx, ly, CY, t, { len: 120, drive: false });
  // yayılan dalga cepheleri (R paneli içine klipli — alttaki Friis kartına taşmaz)
  ctx.save();
  D.roundRect(ctx, R.x + 6, R.y + 38, R.w - 12, R.h - 44, 14);
  ctx.clip();
  for (let k = 0; k < 6; k++) {
    const rr = 46 + mod(t * 34 + k * 42, 252);
    if (rr > rx - tx - 44) continue;
    ctx.save(); ctx.globalAlpha = clamp(1 - rr / (rx - tx), 0.08, 0.7);
    ctx.strokeStyle = b; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tx, ly, rr, -0.78, 0.78); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
  // alıcıda küçük salınım
  D.plot(ctx, (uu) => Math.sin(TAU * 3 * uu - t * 6) * Math.exp(-1.2 * uu), { x: rx + 28, y: ly - 26, w: 88, amp: 14, color: CY, lw: 2, samples: 60 });
  D.text(ctx, `d = ${Math.max(1, Math.round(100 + 30 * Math.sin(t * 0.5)))} m`, (tx + rx) / 2, ly + 76, { size: 15, family: 'mono', weight: 600, color: '#f3f8fd', align: 'center' });
  D.arrow(ctx, tx + 28, ly + 56, rx - 28, ly + 56, { color: 'rgba(255,255,255,0.32)', lw: 1.5, head: 8, double: true });
  D.text(ctx, 'verici', tx, ly + 92, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
  D.text(ctx, 'alıcı', rx, ly + 92, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
  D.text(ctx, 'gelen dalga antende küçük bir akım indükler (karşılıklılık)', R.x + R.w / 2, R.y + R.h - 16, { size: 12, family: 'body', color: 'rgba(208,224,246,0.55)', align: 'center' });

  // Sağ alt: Friis + kurallar
  const RB = { x: 792, y: 486, w: 760, h: 276 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FRİİS DENKLEMİ — ALINAN GÜÇ', RB.x + 22, RB.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.panel(ctx, RB.x + 22, RB.y + 46, RB.w - 44, 76, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(a, 0.24), r: 14 });
  D.text(ctx, 'P_r = P_t · G_t · G_r · ( λ / 4πd )²', RB.x + 42, RB.y + 84, { size: 22, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'λ = c / f', RB.x + RB.w - 42, RB.y + 104, { size: 13, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'right' });
  // iki kural kartı
  const rules = [
    ['d iki katına', 'P_r / 4', '−6 dB', '#ff7a6b'],
    ['f iki katına', 'λ yarıya → P_r / 4', '−6 dB', '#ffb454'],
    ['anten kazancı +3 dBi', 'P_r × 2', '+3 dB', '#6ee7a8'],
  ];
  rules.forEach(([l1, l2, l3, c], i) => {
    const x = RB.x + 22 + i * 244, y = RB.y + 138, w = 228, h = 82;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.24), r: 13 });
    D.text(ctx, l1, x + 14, y + 25, { size: 12.5, family: 'mono', weight: 600, color: c });
    D.text(ctx, l2, x + 14, y + 49, { size: 12.2, family: 'body', color: 'rgba(216,230,247,0.66)' });
    D.text(ctx, l3, x + w - 14, y + 72, { size: 16, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
  });
  D.text(ctx, 'Geçerli varsayım: görüş hattı (LOS), engel/yansıma yok, antenler birbirine bakar ve uyumludur.', RB.x + 22, RB.y + RB.h - 24, { size: 12.2, family: 'body', color: 'rgba(208,224,246,0.56)' });
}

// ---------- Sahne 5: Kablonun Gizli Hayatı ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kablonun Gizli Hayatı', 'Koaksiyel, alanı iki iletken arasında hapseder. Yük empedansı uymazsa enerji geri yansır.');
  // Sol: koaksiyel kesit
  const L = { x: 44, y: 214, w: 398, h: 548 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KOAKSİYEL KESİT — TEM MODU', L.x + 20, L.y + 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const cx = L.x + L.w / 2, cy = L.y + 240;
  // katmanlar
  D.circle(ctx, cx, cy, 124, { fill: '#0d1626', stroke: 'rgba(255,255,255,0.22)', lw: 2.5 });
  // ekran örgüsü
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 2;
  for (let i = 0; i < 48; i++) { const ang = (i / 48) * TAU, r1 = 104, r2 = 120; ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); ctx.lineTo(cx + Math.cos(ang + 0.05) * r2, cy + Math.sin(ang + 0.05) * r2); ctx.stroke(); }
  ctx.restore();
  D.circle(ctx, cx, cy, 102, { fill: '#0a1322', stroke: 'rgba(255,255,255,0.14)', lw: 1.5 });
  D.circle(ctx, cx, cy, 26, { fill: '#e0a35a', stroke: '#ffd9a8', lw: 2.2 });
  // E alanı radyal
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * TAU;
    D.arrow(ctx, cx + Math.cos(ang) * 30, cy + Math.sin(ang) * 30, cx + Math.cos(ang) * 94, cy + Math.sin(ang) * 94, { color: withAlpha(a, 0.55), lw: 1.5, head: 6 });
  }
  // B alanı halkaları
  for (let k = 0; k < 4; k++) {
    ctx.save(); ctx.strokeStyle = withAlpha(b, 0.62); ctx.lineWidth = 2.2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 26;
    ctx.beginPath(); ctx.arc(cx, cy, 44 + k * 16, 0, TAU); ctx.stroke(); ctx.restore();
  }
  D.glowDot(ctx, cx + 42, cy - 38, 4.2, b, 12, 0.9);
  // etiketler
  D.text(ctx, 'iç iletken', cx + 40, cy + 12, { size: 11.5, family: 'mono', weight: 600, color: '#ffd9a8' });
  D.text(ctx, 'dielektrik', cx - 12, cy - 58, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'ekran (dış iletken)', cx - 92, cy + 132, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'E radyal · B halkasal → TEM modu', cx, L.y + 420, { size: 13, family: 'mono', weight: 600, color: '#f3f8fd', align: 'center' });
  D.panel(ctx, L.x + 24, L.y + 438, L.w - 48, 86, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(a, 0.22), r: 14 });
  D.text(ctx, 'Z₀ = √(L / C)', L.x + 42, L.y + 476, { size: 24, family: 'mono', weight: 600, color: a });
  D.text(ctx, '50 Ω (RF) · 75 Ω (video) · 100 Ω (Ethernet)', L.x + 42, L.y + 504, { size: 11.8, family: 'mono', color: 'rgba(214,230,248,0.64)' });

  // Sağ: iletim hattı + yansıma
  const R = { x: 466, y: 214, w: 1086, h: 336 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'İLETİM HATTI — YANSIYAN DARBELER', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // Gamma hedefi aşamalı
  const gTarget = u < 0.26 ? 0 : u < 0.52 ? 0.62 : u < 0.78 ? -0.62 : 0;
  const gPrev = u < 0.26 ? 0 : u < 0.52 ? 0 : u < 0.78 ? 0.62 : -0.62;
  const gT = u < 0.52 ? ep(clamp((u - 0.26) / 0.05, 0, 1), 0, 1) : u < 0.78 ? ep(clamp((u - 0.52) / 0.05, 0, 1), 0, 1) : ep(clamp((u - 0.78) / 0.05, 0, 1), 0, 1);
  const gamma = lerp(gPrev, gTarget, u < 0.26 ? 0 : gT);
  const vswr = (1 + Math.abs(gamma)) / Math.max(0.02, 1 - Math.abs(gamma));
  const zlRatio = (1 + gamma) / Math.max(0.05, 1 - gamma);
  const lineY = R.y + 188, xS = R.x + 148, xL = R.x + 916, xE = xL - 30;
  // kaynak
  D.panel(ctx, R.x + 26, lineY - 58, 112, 116, { fill: 'rgba(8,13,24,0.8)', stroke: withAlpha(a, 0.26), r: 14 });
  D.text(ctx, 'VERİCİ', R.x + 82, lineY - 30, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center', ls: 1 });
  D.circle(ctx, R.x + 82, lineY + 4, 24, { stroke: a, lw: 2.6, fill: 'rgba(8,13,24,0.8)' });
  D.plot(ctx, (uu) => Math.sin(TAU * uu - t * 4), { x: R.x + 64, y: lineY + 4, w: 36, amp: 14, color: a, lw: 2.2, samples: 60 });
  D.text(ctx, 'Z₀', R.x + 82, lineY + 46, { size: 12, family: 'mono', color: '#f3f8fd', align: 'center' });
  // hat
  D.line(ctx, xS, lineY, xL, lineY, { color: 'rgba(255,255,255,0.28)', lw: 3 });
  D.line(ctx, xS, lineY - 8, xL, lineY - 8, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, `hat: Z₀ = 50 Ω`, (xS + xL) / 2, lineY + 86, { size: 13, family: 'mono', color: 'rgba(212,228,247,0.6)', align: 'center' });
  // ilerleyen darbeler (amber) ve tam çarpma anında yükten geri dönen yansıyanlar (magenta/mercan)
  for (let k = 0; k < 3; k++) {
    const s = mod(t * 0.23 + k / 3, 1);
    const px = lerp(xS + 10, xE, s);
    const bump = (x0, amp2) => { ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 16; ctx.beginPath(); for (let i = -34; i <= 34; i += 3) { const xx = x0 + i; const yy = lineY - 8 - amp2 * Math.exp(-(i * i) / 170); if (i === -34) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore(); };
    bump(px, 34);
    if (Math.abs(gamma) > 0.04) {
      const sr = 1 - s;
      const prx = lerp(xS + 10, xE, sr);
      const amp = 34 * gamma, col = amp >= 0 ? b : '#ff7a6b';
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3.6; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
      ctx.globalAlpha = clamp(Math.abs(gamma) * 1.4, 0, 0.95);
      ctx.beginPath();
      for (let i = -34; i <= 34; i += 3) { const xx = prx + i; const yy = lineY - 8 - amp * Math.exp(-(i * i) / 170); if (i === -34) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.stroke(); ctx.restore();
    }
  }
  // yük
  const loadCol = Math.abs(gamma) < 0.06 ? GR : Math.abs(gamma) > 0.3 ? (gamma > 0 ? b : '#ff7a6b') : a;
  ctx.save(); ctx.shadowColor = loadCol; ctx.shadowBlur = 18;
  D.roundRect(ctx, xL, lineY - 38, 86, 76, 12); ctx.fillStyle = 'rgba(8,13,24,0.95)'; ctx.fill(); ctx.strokeStyle = loadCol; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  D.text(ctx, 'YÜK', xL + 43, lineY - 14, { size: 10.5, family: 'mono', weight: 600, color: loadCol, align: 'center', ls: 0.8 });
  D.text(ctx, 'Z_L', xL + 43, lineY + 12, { size: 18, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center' });
  D.tag(ctx, xL + 43, lineY + 62, Math.abs(gamma) < 0.06 ? 'UYUMLU: yansıma yok' : `Γ = ${gamma > 0 ? '+' : ''}${fmt(gamma, 2)}`, { color: Math.abs(gamma) < 0.06 ? GR : loadCol, bg: 'rgba(8,13,24,0.9)', border: withAlpha(loadCol, 0.35), size: 11.5, align: 'center', upper: false, ls: 0.3 });
  // kaynak tarafında yansıyanın sönümlenmesi (açıklama)
  D.text(ctx, 'R = 50 Ω', R.x + 82, R.y + R.h - 18, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  // üst bilgi
  D.tag(ctx, R.x + R.w - 22, R.y + 34, 'VSWR = (1+|Γ|) / (1−|Γ|)', { color: a, bg: 'rgba(255,180,84,0.08)', border: withAlpha(a, 0.25), size: 12.5, align: 'right', upper: false, ls: 0.2 });
  // duran dalga zarfı (yük ucuna s=1'de faz kilitli: Γ>0 yükte maksimum, Γ<0 yükte minimum!)
  if (Math.abs(gamma) > 0.08) {
    ctx.save(); ctx.globalAlpha = 0.28 + 0.3 * Math.abs(gamma); ctx.strokeStyle = b; ctx.lineWidth = 1.6; ctx.setLineDash([4, 6]);
    for (let sgn = -1; sgn <= 1; sgn += 2) {
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const s = i / 120, xx = lerp(xS, xE, s);
        const envelope = Math.sqrt(1 + gamma * gamma + 2 * gamma * Math.cos(TAU * 4 * (1 - s)));
        const yy = lineY - 8 + sgn * (envelope * 36 + 30);
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
    }
    ctx.restore();
    D.text(ctx, 'duran dalga zarfı', (xS + xL) / 2, lineY - 118, { size: 11, family: 'mono', color: withAlpha(b, 0.8), align: 'center' });
  }

  // Sağ alt: formüller + Smith
  const RB = { x: 466, y: 566, w: 612, h: 196 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'YANSIMA & UYUM', RB.x + 22, RB.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'Γ = (Z_L − Z₀) / (Z_L + Z₀)', RB.x + 22, RB.y + 66, { size: 20, family: 'mono', weight: 600, color: '#f4f8fd' });
  const cells = [['Γ (yansıma)', `${gamma >= 0 ? '+' : '−'}${fmt(Math.abs(gamma), 2)}`], ['VSWR', fmt(vswr, 2)], ['Z_L / Z₀', fmt(zlRatio, 2)]];
  cells.forEach(([l, v], i) => {
    const x = RB.x + 22 + i * 190, y = RB.y + 92, w = 178, h = 76;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
    D.text(ctx, l, x + 13, y + 24, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.5)', upper: true, ls: 0.5 });
    D.text(ctx, v, x + 13, y + 54, { size: 22, family: 'mono', weight: 600, color: a });
  });

  const SC = { x: 1094, y: 566, w: 458, h: 196 };
  D.panel(ctx, SC.x, SC.y, SC.w, SC.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SMİTH DİYAGRAMI — Γ DÜZLEMİ', SC.x + 20, SC.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const scx = SC.x + 118, scy = SC.y + 112, sR = 66;
  D.circle(ctx, scx, scy, sR, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.28)', lw: 1.8 });
  D.line(ctx, scx - sR, scy, scx + sR, scy, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  // sabit R çemberleri + sabit ±X yayları (birim çember içine kırpılmış)
  ctx.save();
  ctx.beginPath(); ctx.arc(scx, scy, sR, 0, TAU); ctx.clip();
  for (const r of [0.2, 0.5, 1, 2, 5]) {
    const ccx = scx + sR * (r / (1 + r)), rr = sR / (1 + r);
    D.circle(ctx, ccx, scy, rr, { stroke: 'rgba(255,255,255,0.095)', lw: 1 });
  }
  for (const xv of [0.5, 1, 2]) {
    const ccx = scx + sR, rr = sR / xv;
    D.circle(ctx, ccx, scy - rr, rr, { stroke: 'rgba(255,255,255,0.075)', lw: 1 });
    D.circle(ctx, ccx, scy + rr, rr, { stroke: 'rgba(255,255,255,0.075)', lw: 1 });
  }
  ctx.restore();
  D.line(ctx, scx, scy - sR, scx, scy + sR, { color: 'rgba(255,255,255,0.08)', lw: 1, dash: [3, 4] });
  // Γ noktası (dirençli yük → gerçel eksen)
  const gx = scx + sR * clamp(gamma, -0.92, 0.92), gy = scy;
  D.line(ctx, scx, scy, gx, gy, { color: withAlpha(a, 0.55), lw: 2 });
  D.glowDot(ctx, gx, gy, 5.5, Math.abs(gamma) < 0.06 ? GR : a, 16, 1);
  D.circle(ctx, scx, scy, 3.6, { fill: GR });
  D.text(ctx, 'Γ=0', scx + 8, scy + 18, { size: 10.5, family: 'mono', color: GR });
  D.text(ctx, 'uyum noktası', scx + 148, scy + 10, { size: 12.5, family: 'body', weight: 500, color: 'rgba(214,230,248,0.62)' });
  D.text(ctx, 'Γ = 0 → tüm güç yüke gider', SC.x + SC.w - 20, SC.y + SC.h - 24, { size: 12.5, family: 'mono', weight: 600, color: GR, align: 'right' });
  D.text(ctx, 'Açık devre Γ=+1 · Kısa devre Γ=−1', SC.x + 20, SC.y + SC.h - 24, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.48)' });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
