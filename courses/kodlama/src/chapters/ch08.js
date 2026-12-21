// Bölüm 08 — Polar Kodlar (5 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { becZ, bhattacharyyaZ, chooseInfoSet, polarTransform, polarEncode, scDecode, sclDecode, crcAppend, bscChannel, makeRng, infoBitsOf } from '../labs/cores/polar.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';

// N=8 BEC(0.5) için gerçek kutuplaşma
const Z8 = becZ(0.5, 3);
const INFO8 = chooseInfoSet(Z8, 4);
const INFO_BITS8 = [1, 0, 1, 1];
const ENC8 = (() => {
  const u = new Array(8).fill(0);
  let k = 0;
  INFO8.infoIdx.forEach((i) => { u[i] = INFO_BITS8[k++]; });
  return { u, x: polarTransform(u) };
})();

// Sahne 3: SC'nin başarısız, CA-SCL'nin başarılı olduğu gerçek çerçeve
let polarDemo = null;
function getPolarDemo() {
  if (polarDemo) return polarDemo;
  const N = 16, K = 8, p = 0.06, crcW = 4, crcPoly = 0x13;
  const Z = becZ(p, 4);
  const { frozenSet } = chooseInfoSet(Z, K);
  let fallback = null;
  for (let seed = 1; seed <= 80; seed++) {
    const rng = makeRng(seed * 97 + 3);
    const data = rng.bits(K - crcW);
    const info = crcAppend(data, crcW, crcPoly);
    const { x } = polarEncode(info, frozenSet, N);
    const ch = bscChannel(x, p, rng);
    const sc = scDecode(ch.llr, frozenSet, N);
    const scl = sclDecode(ch.llr, frozenSet, N, 4, { width: crcW, poly: crcPoly });
    const scInfo = infoBitsOf(sc.u, frozenSet), sclInfo = infoBitsOf(scl.u, frozenSet);
    const scOk = scInfo.join('') === info.join(''), sclOk = sclInfo.join('') === info.join('');
    const frame = { seed, N, K, data, info, x, ch, sc, scl, scInfo, sclInfo, scOk, sclOk, frozenSet };
    if (!fallback) fallback = frame;
    if (!scOk && sclOk) { polarDemo = frame; return frame; }
  }
  polarDemo = fallback;
  return polarDemo;
}

// ---------- Sahne 1: Kanal Birleştirmenin Büyüsü ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kanal Birleştirmenin Büyüsü', 'İki kanal kopyası birleştirilip ayrılınca biri daha kötü (Z⁻ = 2Z−Z²), biri daha iyi (Z⁺ = Z²) olur. Yinele: kanallar kutuplaşır.');
  const am = '#fbbf24', ro = '#fb7185', vi = '#a78bfa';
  // BEC(0.5), 4 seviye
  const rows = [[0.5]];
  for (let lv = 0; lv < 4; lv++) {
    const next = [];
    for (const z of rows[lv]) next.push(2 * z - z * z, z * z);
    rows.push(next);
  }
  const lvNow = Math.min(4, Math.floor((t * 0.55) % 5));
  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KUTUPLAŞMA AĞACI — BEC(ε = 0,5) · Z⁻ = 2Z − Z², Z⁺ = Z²', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  text(ctx, 'mavi: kötü kanal (yüksek Z) · yeşil: iyi kanal (düşük Z)', L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  const cx = L.x + L.w / 2, topY = L.y + 72, rowH = 108;
  for (let lv = 0; lv <= 4; lv++) {
    const arr = rows[lv];
    const y = topY + lv * rowH;
    text(ctx, lv === 0 ? 'W' : `N=${1 << lv}`, L.x + 26, y + 5, { size: 10.4, family: 'mono', weight: 600, color: lv === lvNow ? AM : 'rgba(214,228,246,0.55)' });
    const spanW = Math.min(L.w - 130, arr.length * 96);
    const step = spanW / arr.length;
    const xStart = cx - spanW / 2;
    arr.forEach((z, i) => {
      const x = xStart + (i + 0.5) * step;
      const good = z < 0.5;
      const col = good ? MINT : (z > 0.85 ? ro : CY);
      const showNow = lv <= lvNow;
      const alpha = showNow ? 1 : 0.12;
      ctx.save(); ctx.globalAlpha *= alpha;
      // ebeveyn bağları
      if (lv > 0) {
        const pIdx = Math.floor(i / 2);
        const pStep = Math.min(L.w - 130, rows[lv - 1].length * 96) / rows[lv - 1].length;
        const px = cx - Math.min(L.w - 130, rows[lv - 1].length * 96) / 2 + (pIdx + 0.5) * pStep;
        const py = y - rowH + 22;
        ctx.strokeStyle = withAlpha(i % 2 === 0 ? CY : MINT, 0.35); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.bezierCurveTo(px, py + 26, x, y - 34, x, y - 18); ctx.stroke();
      }
      // düğüm
      D.roundRect(ctx, x - 36, y - 14, 72, 32, 9);
      ctx.fillStyle = withAlpha(col, 0.16 + (lv === lvNow ? 0.16 : 0)); ctx.fill();
      ctx.strokeStyle = withAlpha(col, lv === lvNow ? 0.85 : 0.45); ctx.lineWidth = lv === lvNow ? 1.8 : 1.1; ctx.stroke();
      text(ctx, z.toFixed(2).replace('.', ','), x, y + 7, { size: 12, family: 'mono', weight: 600, color: lv === lvNow ? '#fff' : col, align: 'center' });
      if (lv <= 2) text(ctx, (i % 2 === 0 ? '−' : '+'), x + 44, y + 5, { size: 12, family: 'mono', weight: 600, color: i % 2 === 0 ? CY : MINT });
      ctx.restore();
    });
    // akış noktaları
    if (lv < 4) {
      for (let i = 0; i < Math.min(arr.length, 8); i++) {
        const s = mod(t * 0.35 + i * 0.13, 1);
        const xx = xStart + (i + 0.5) * step;
        D.glowDot(ctx, xx + Math.sin(s * Math.PI) * 14, y + 18 + s * (rowH - 34), 2.2, MINT, 8, 0.5 * Math.sin(s * Math.PI));
      }
    }
  }
  text(ctx, `seviye ${lvNow}: N = ${1 << lvNow} kanal — ${rows[lvNow].filter((z) => z < 0.5).length} iyi, ${rows[lvNow].filter((z) => z >= 0.5).length} kötü`, L.x + 26, L.y + 538, { size: 12.6, family: 'mono', weight: 600, color: '#f4f9fe' });

  // Sağ: kapasite payı
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'İYİ KANAL PAYI → KAPASİTE 1 − ε = 0,5', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // N büyüdükçe iyi kanal oranı (Z<0.5) çubukları: N=2,4,8,16,32 (hesap)
  let arr = [0.5];
  const shares = [0];
  for (let lv = 1; lv <= 5; lv++) {
    const next = [];
    for (const z of arr) next.push(Math.min(1, 2 * z - z * z), z * z);
    arr = next;
    shares.push(arr.filter((z) => z < 0.5).length / arr.length);
  }
  const gx0 = R.x + 60, gx1 = R.x + R.w - 40, gy0 = R.y + 78, gy1 = R.y + 330;
  const px = (lv) => gx0 + ((lv - 1) / 4) * (gx1 - gx0);
  const py = (v) => gy1 - v * (gy1 - gy0);
  for (let k = 0; k <= 4; k++) {
    D.line(ctx, gx0, py(k / 4), gx1, py(k / 4), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, (k / 4).toFixed(2).replace('.', ','), gx0 - 10, py(k / 4) + 4, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  }
  D.line(ctx, gx0, py(0.5), gx1, py(0.5), { color: withAlpha(AM, 0.55), lw: 1.4, dash: [6, 5] });
  text(ctx, 'kapasite 1−ε = 0,5', gx1, py(0.5) - 8, { size: 10.6, family: 'mono', weight: 600, color: AM, align: 'right' });
  ctx.save(); ctx.beginPath();
  shares.forEach((v, lv) => { if (lv === 0) return; const X = px(lv), Y = py(v); if (lv === 1) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); });
  ctx.strokeStyle = b; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  shares.forEach((v, lv) => {
    if (lv === 0) return;
    const on = lv <= lvNow;
    D.circle(ctx, px(lv), py(v), on ? 6 : 4.2, { fill: on ? '#fff' : '#08101d', stroke: b, lw: 1.8 });
    text(ctx, `N=${1 << lv}`, px(lv), gy1 + 24, { size: 10.4, family: 'mono', weight: 600, color: on ? b : 'rgba(214,228,246,0.5)', align: 'center' });
    text(ctx, `%${(v * 100).toFixed(1).replace('.', ',')}`, px(lv), py(v) - 14, { size: 10, family: 'mono', color: 'rgba(226,236,250,0.78)', align: 'center' });
  });
  text(ctx, 'iyi kanal oranı (Z < 0,5)', gx0, gy0 - 12, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // alt: Arıkan 2009 kartı
  D.roundRect(ctx, R.x + 24, R.y + 390, R.w - 48, 114, 14); ctx.fillStyle = withAlpha(VI, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(VI, 0.26); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'ERDAL ARIKAN · 2009', R.x + 40, R.y + 416, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(VI, 0.95), ls: 1.1 });
  D.paragraph(ctx, '“Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels”, IEEE Trans. Information Theory 55(7): 3051–3073, Temmuz 2009. Açık yapıda, düşük karmaşıklıkla kapasiteye ulaşan ilk kod ailesi.', R.x + 40, R.y + 438, R.w - 80, { size: 11.4, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.46, maxLines: 4 });
  // alt bilgi: Z neden silinme olasılığı
  D.roundRect(ctx, R.x + 24, R.y + 512, R.w - 48, 44, 10); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'BEC için Z tam olarak silinme olasılığıdır; iki kopyayı birleştirmek riski 2ε−ε² ve ε²’ye böler.', R.x + 38, R.y + 539, { size: 11, family: 'body', color: 'rgba(214,228,246,0.68)' });
}

// ---------- Sahne 2: Arıkan'ın Polar Dönüşümü ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Arıkan’ın Polar Dönüşümü', 'G_N = G₂^⊗n, G₂ = [[1,0],[1,1]]. N = 8 için 3 kelebek katmanı; dondurulmuş bitler 0, iyi kanallara bilgi yerleşir.');
  const am = '#fbbf24', vi = '#a78bfa';
  const L = { x: 52, y: 170, w: 1000, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'N = 8 POLAR KODLAYICI — u → x = u·G₈', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, `bilgi konumları: {${INFO8.infoIdx.join(', ')}} (en düşük Z) · donmuş: {${[0, 1, 2, 3, 4, 5, 6, 7].filter((i) => INFO8.frozenSet[i]).join(', ')}}`, L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.64)', align: 'right' });
  // giriş u bitleri
  const N = 8, topY = L.y + 96, rowH = 46;
  const xIn = L.x + 120, xOut = L.x + L.w - 120;
  const stageX = [xIn + 150, xIn + 330, xIn + 510];
  const wireY = (i) => topY + i * rowH;
  text(ctx, 'u (girdi)', xIn, topY - 18, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)', align: 'center' });
  text(ctx, 'x (kod kelimesi)', xOut, topY - 18, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)', align: 'center' });
  // teller (her katman için değerler)
  const vals = [ENC8.u.slice()];
  // aşama aşama kelebek dönüşümü: len=1,2,4
  let cur = ENC8.u.slice();
  const stages = [];
  for (const len of [1, 2, 4]) {
    const nxt = cur.slice();
    const pairs = [];
    for (let i = 0; i < N; i += len * 2) for (let j = 0; j < len; j++) {
      const i0 = i + j, i1 = i + j + len;
      const A = cur[i0], B = cur[i1];
      nxt[i0] = A ^ B; nxt[i1] = B;
      pairs.push({ i0, i1, A, B, sum: A ^ B });
    }
    stages.push({ len, before: cur.slice(), after: nxt.slice(), pairs });
    vals.push(nxt);
    cur = nxt;
  }
  // giriş hücreleri
  for (let i = 0; i < N; i++) {
    const frozen = INFO8.frozenSet[i];
    bitCell(ctx, xIn - 16, wireY(i) - 14, 30, 30, ENC8.u[i], { color: frozen ? vi : am, size: 14, r: 7, glow: frozen ? 2 : 8, dim: frozen, fill: frozen ? withAlpha(vi, 0.14) : withAlpha(am, 0.14) });
    text(ctx, `u${i}`, xIn - 32, wireY(i) + 4, { size: 9.4, family: 'mono', color: frozen ? 'rgba(196,181,253,0.65)' : withAlpha(am, 0.85), align: 'right' });
  }
  // teller ve kelebek kapıları
  for (let st = 0; st < 3; st++) {
    const { len, before, pairs } = stages[st];
    const active = Math.floor((t * 0.8) % 3) === st;
    // segmentler: önceki katmandan bu katmana
    const xL = st === 0 ? xIn + 16 : stageX[st - 1] + 26;
    const xC = stageX[st];
    const xR = st === 2 ? xOut - 20 : stageX[st] + 26;
    for (let i = 0; i < N; i++) {
      const wireCol = before[i] ? withAlpha(active ? AM : a, active ? 0.75 : 0.35) : withAlpha(b, active ? 0.6 : 0.3);
      D.line(ctx, xL, wireY(i), xC - 12, wireY(i), { color: wireCol, lw: active ? 2 : 1.3 });
      D.line(ctx, xC + 12, wireY(i), xR, wireY(i), { color: withAlpha(a, 0.3), lw: 1.3 });
    }
    // kelebek çiftleri
    pairs.forEach((pr, pi) => {
      const y0 = wireY(pr.i0), y1 = wireY(pr.i1);
      const cxp = xC;
      // bağlantı eğrileri (üstten alta ve alttan üste)
      D.line(ctx, xC - 12, y0, cxp, y0, { color: withAlpha(b, 0.5), lw: 1.4 });
      D.line(ctx, xC - 12, y1, cxp, y1, { color: withAlpha(b, 0.5), lw: 1.4 });
      D.line(ctx, cxp, y0, xC + 12, y0, { color: withAlpha(a, 0.55), lw: 1.4 });
      D.line(ctx, cxp, y1, xC + 12, y1, { color: withAlpha(a, 0.55), lw: 1.4 });
      // köşegen bağlantılar
      ctx.save(); ctx.strokeStyle = withAlpha(active ? AM : a, active ? 0.8 : 0.4); ctx.lineWidth = active ? 2 : 1.4;
      ctx.beginPath(); ctx.moveTo(xC - 10, y0); ctx.lineTo(xC + 10, y1); ctx.stroke(); ctx.restore();
      D.circle(ctx, cxp, (y0 + y1) / 2, 11, { fill: 'rgba(8,15,27,0.95)', stroke: withAlpha(active ? AM : a, 0.75), lw: 1.6 });
      text(ctx, '⊕', cxp, (y0 + y1) / 2 + 1, { size: 14, family: 'mono', weight: 600, color: active ? AM : a, align: 'center', baseline: 'middle' });
      if (active) {
        flowDots(ctx, (s) => [xC - 10 + s * 20, y0 + (y1 - y0) * s], t, { count: 2, speed: 0.7, color: AM, r: 2 });
      }
    });
    text(ctx, `aşama ${st + 1} · blok ${len * 2}`, xC, L.y + 528, { size: 10.2, family: 'mono', weight: 600, color: active ? AM : 'rgba(214,228,246,0.5)', align: 'center' });
  }
  // çıkış hücreleri
  for (let i = 0; i < N; i++) {
    bitCell(ctx, xOut, wireY(i) - 14, 30, 30, ENC8.x[i], { color: MINT, size: 14, r: 7, glow: 6, fill: withAlpha(MINT, 0.14) });
    text(ctx, `x${i}`, xOut + 44, wireY(i) + 4, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  }
  text(ctx, 'u = ' + ENC8.u.join('') + '   →   x = ' + ENC8.x.join(''), L.x + 24, L.y + 554, { size: 12.6, family: 'mono', weight: 600, color: '#f4f9fe' });

  // Sağ: Arıkan özgün illüstrasyonu + dönüşüm bilgisi
  const R = { x: 1074, y: 170, w: 474, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  // özgün illüstrasyon kartı (fotoğraf değil)
  D.roundRect(ctx, R.x + 22, R.y + 22, R.w - 44, 224, 16); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(VI, 0.35); ctx.lineWidth = 1.4; ctx.stroke();
  // stilize polar ağaç madalyonu
  const mc = R.x + 110, mcy = R.y + 132;
  D.circle(ctx, mc, mcy, 62, { fill: withAlpha(VI, 0.1), stroke: withAlpha(VI, 0.4), lw: 1.4 });
  for (let lv = 0; lv < 4; lv++) {
    for (let k = 0; k <= lv; k++) {
      const x = mc - 36 + (k / Math.max(1, lv)) * 72 - (lv === 0 ? -0 : 0);
      const y = mcy - 38 + lv * 25;
      const px2 = lv === 0 ? mc : mc - 36 + (k / lv) * 72;
      const col = k % 2 === 0 ? b : MINT;
      if (lv > 0) {
        const pk = Math.floor(k / 2);
        const ppx = lv === 1 ? mc : mc - 36 + (pk / Math.max(1, lv - 1)) * 72;
        const ppy = mcy - 38 + (lv - 1) * 25;
        D.line(ctx, ppx, ppy, px2, y, { color: withAlpha(col, 0.35), lw: 1.2 });
      }
      D.circle(ctx, px2, y, lv === 3 ? 4 : 3, { fill: withAlpha(col, 0.85) });
    }
  }
  text(ctx, 'ERDAL ARIKAN', R.x + 200, R.y + 94, { size: 19, family: 'display', weight: 600, color: '#f4f9fe' });
  text(ctx, 'Bilkent Üniversitesi', R.x + 200, R.y + 120, { size: 12, family: 'mono', weight: 600, color: b });
  text(ctx, 'Elektrik-Elektronik Müh.', R.x + 200, R.y + 142, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.64)' });
  text(ctx, 'Ankara · 1958 doğumlu', R.x + 200, R.y + 162, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.64)' });
  text(ctx, 'IEEE Hamming Madalyası 2018', R.x + 200, R.y + 184, { size: 10.4, family: 'mono', color: withAlpha(AM, 0.9) });
  text(ctx, 'Shannon Ödülü 2019', R.x + 200, R.y + 202, { size: 10.4, family: 'mono', color: withAlpha(AM, 0.9) });
  text(ctx, 'Özgün illüstrasyon · portre fotoğrafı değil', R.x + 238, R.y + 266, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.42)', align: 'center' });
  // dönüşüm bilgisi
  D.roundRect(ctx, R.x + 22, R.y + 284, R.w - 44, 104, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'G₈ = G₂ ⊗ G₂ ⊗ G₂', R.x + 38, R.y + 314, { size: 16, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'G₂ = [[1,0],[1,1]]  ·  GF(2) üzerinde', R.x + 38, R.y + 340, { size: 12, family: 'mono', color: 'rgba(222,234,248,0.82)' });
  text(ctx, 'N·log₂N / 2 = 12 kelebek · O(N log N)', R.x + 38, R.y + 364, { size: 11.4, family: 'mono', color: withAlpha(a, 0.9) });
  D.roundRect(ctx, R.x + 22, R.y + 404, R.w - 44, 146, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'BHATTACHARYYA PARAMETRESİ', R.x + 38, R.y + 430, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.05 });
  text(ctx, 'Z(W) = Σ_y √(W(y|0)·W(y|1))', R.x + 38, R.y + 458, { size: 13.2, family: 'mono', weight: 600, color: '#f4f9fe' });
  D.paragraph(ctx, 'Z küçüldükçe kanal güvenilirleşir; 0 kusursuz, 1 kullanışsız. BEC’te Z⁻ = 2Z−Z² ve Z⁺ = Z² tam değerlerdir. N = 8’de ilk 4 iyi konum:', R.x + 38, R.y + 480, R.w - 76, { size: 11, family: 'body', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.42, maxLines: 3 });
  text(ctx, `{${INFO8.infoIdx.join(', ')}}  ·  Z = ${INFO8.infoIdx.map((i) => Z8[i].toFixed(3).replace('.', ',')).join(' · ')}`, R.x + 38, R.y + 540, { size: 10.2, family: 'mono', color: withAlpha(MINT, 0.9) });
}

// ---------- Sahne 3: SC ve SCL ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('SC ve SCL: Ardışık İptal ve Liste', 'SC tek yol izler; erken yanlış karar kuyruğu bozar. SCL L yolu yaşatır, CRC yardımlı liste doğru yolu seçer.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  const demo = getPolarDemo();
  // Sol: karar ağacı
  const L = { x: 52, y: 170, w: 760, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KARAR AĞACI — SC TEK YOL, SCL LİSTE', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.22 });
  text(ctx, 'derinlik = bit kararı · budanan yollar silik', L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  // ağaç: 4 seviye, 16 yaprak
  const rootX = L.x + L.w / 2, topY = L.y + 74, depthH = 84;
  const nodeAt = (lv, k) => ({ x: rootX + (k - (2 ** lv - 1) / 2) * (124 / Math.max(1, lv) * 1.25), y: topY + lv * depthH });
  // SCL'de hayatta kalan 4 yol (indeksleri ağaçta)
  const aliveSets = [
    new Set(['']),
    new Set(['0', '1']),
    new Set(['00', '01', '10', '11']),
    new Set(['000', '010', '101', '110']),
    new Set(['0000', '0101', '1010', '1100']),
  ];
  const scPath = ['0', '01', '010', '0101']; // SC yolu
  const bestPath = ['0', '01', '011', '0110']; // CRC geçen doğru yol (temsili)
  // dallar
  const tCur = Math.floor((t * 0.8) % 4);
  for (let lv = 0; lv < 4; lv++) {
    for (let k = 0; k < 2 ** (lv + 1); k++) {
      const bits = k.toString(2).padStart(lv + 1, '0');
      const parent = bits.slice(0, lv);
      const p = lv === 0 ? { x: rootX, y: topY } : nodeAt(lv, parseInt(parent, 2));
      const c = nodeAt(lv + 1, k);
      const alive = aliveSets[lv + 1].has(bits);
      const isSC = scPath[lv] === bits;
      const isBest = bestPath[lv] === bits;
      ctx.save();
      ctx.strokeStyle = isSC ? withAlpha(CY, isBest ? 0.95 : 0.9) : isBest ? withAlpha(MINT, 0.85) : alive ? withAlpha(vi, 0.5) : 'rgba(255,255,255,0.08)';
      ctx.lineWidth = isSC ? 2.8 : isBest ? 2.4 : alive ? 1.8 : 0.9;
      if (isBest) { ctx.shadowColor = MINT; ctx.shadowBlur = 10; }
      ctx.beginPath(); ctx.moveTo(p.x, p.y + 12); ctx.bezierCurveTo(p.x, p.y + 44, c.x, c.y - 44, c.x, c.y - 12); ctx.stroke(); ctx.restore();
      if (alive && lv + 1 <= tCur + 1) {
        const s = mod(t * 0.5 + k * 0.11, 1);
        D.glowDot(ctx, p.x + (c.x - p.x) * s, p.y + 12 + (c.y - 24 - p.y) * s, 2.4, isBest ? MINT : (isSC ? CY : vi), 8, 0.9 * Math.sin(s * Math.PI));
      }
    }
  }
  // düğümler
  for (let lv = 0; lv <= 4; lv++) {
    for (let k = 0; k < 2 ** lv; k++) {
      const bits = lv === 0 ? '' : k.toString(2).padStart(lv, '0');
      const p = nodeAt(lv, k);
      const alive = aliveSets[Math.min(3, lv)].has(bits) || lv === 0;
      const isSC = lv > 0 && scPath[lv - 1] === bits;
      const isBest = lv > 0 && bestPath[lv - 1] === bits;
      const badLeaf = isSC && !isBest && lv === 4;
      if (!alive && lv > 0) { D.circle(ctx, p.x, p.y, 3, { fill: 'rgba(255,255,255,0.12)' }); continue; }
      D.circle(ctx, p.x, p.y, lv === 4 ? 9 : 7, { fill: badLeaf ? withAlpha(RO, 0.6) : isBest ? withAlpha(MINT, 0.55) : isSC ? withAlpha(CY, 0.4) : withAlpha(vi, 0.25), stroke: badLeaf ? RO : isBest ? MINT : isSC ? CY : vi, lw: 1.6 });
      if (lv === 4) text(ctx, badLeaf ? '✗' : isBest ? '✓' : '', p.x, p.y + 4, { size: 11, family: 'mono', weight: 700, color: '#fff', align: 'center' });
    }
  }
  text(ctx, 'SC yolu (mavi): erken bir karar yanlış dala girer → ✗', L.x + 26, L.y + 464, { size: 11.8, family: 'mono', weight: 600, color: CY });
  text(ctx, 'SCL L=4: dört yol yaşar; CRC’li liste doğru yolu ✓ seçer', L.x + 26, L.y + 490, { size: 11.8, family: 'mono', weight: 600, color: MINT });
  D.paragraph(ctx, 'SC: O(N log N) hızlı ama kısa blokta zayıf. SCL: her bilgi bitinde dallan, ölçütü en iyi L yolu tut. CRC yardımlı SCL (CA-SCL) blok sonunda CRC’yi geçen en iyi yolu seçer; 5G NR’de tipik L = 8.', L.x + 26, L.y + 512, L.w - 52, { size: 11.6, family: 'body', weight: 500, color: 'rgba(216,229,245,0.7)', lh: 1.44, maxLines: 2 });

  // Sağ: gerçek çerçeve
  const R = { x: 836, y: 170, w: 712, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'GERÇEK ÇERÇEVE — N=16, K=8, CRC-4, BSC p=0,06', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.1 });
  text(ctx, `tohum ${demo.seed}`, R.x + R.w - 24, R.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'right' });
  text(ctx, 'Gönderilen 8 bit (4 veri + 4 CRC)', R.x + 24, R.y + 66, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  bitRow(ctx, R.x + 24, R.y + 78, demo.info, { cell: 30, gap: 6, color: a, size: 14, r: 7 });
  text(ctx, 'Kod kelimesi x (16 bit)', R.x + 320, R.y + 66, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  bitRow(ctx, R.x + 320, R.y + 78, demo.x, { cell: 22, gap: 4, color: b, size: 11, r: 5 });
  // alınan
  text(ctx, 'Kanaldan sonra (BSC — bozulanlar kırmızı)', R.x + 24, R.y + 132, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  const rxBits = demo.ch.received;
  const errSet = new Set(); rxBits.forEach((v, i) => { if (v !== demo.x[i]) errSet.add(i); });
  bitRow(ctx, R.x + 24, R.y + 144, rxBits, { cell: 30, gap: 6, color: b, size: 14, r: 7, error: errSet });
  text(ctx, `${errSet.size} kanal biti değişti`, R.x + R.w - 24, R.y + 170, { size: 11, family: 'mono', weight: 600, color: errSet.size ? RO : a, align: 'right' });
  // SC vs CA-SCL sonuçları
  const rowsDef = [
    { name: 'SC (L = 1)', bits: demo.scInfo, ok: demo.scOk, col: CY },
    { name: 'CA-SCL (L = 4, CRC-4)', bits: demo.sclInfo, ok: demo.sclOk, col: MINT },
  ];
  rowsDef.forEach((rw, i) => {
    const y = R.y + 198 + i * 62;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 52, 12); ctx.fillStyle = withAlpha(rw.col, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(rw.col, 0.3); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, rw.name, R.x + 40, y + 20, { size: 11, family: 'mono', weight: 600, color: rw.col });
    const bErr = new Set(); rw.bits.forEach((v, k) => { if (v !== demo.info[k]) bErr.add(k); });
    bitRow(ctx, R.x + 40, y + 24, rw.bits, { cell: 18, gap: 4, color: rw.col, error: bErr, size: 9.4, r: 4 });
    text(ctx, rw.ok ? 'kusursuz ✓' : 'hata var ✗', R.x + R.w - 40, y + 34, { size: 12, family: 'mono', weight: 600, color: rw.ok ? MINT : RO, align: 'right' });
  });
  // SCL liste yolları (ölçütler)
  const ly = R.y + 334;
  text(ctx, 'SCL LİSTE YOLLARI — YOL ÖLÇÜTÜ (küçük iyi) VE CRC', R.x + 24, ly, { size: 10.6, family: 'mono', weight: 600, color: vi, ls: 0.9 });
  (demo.scl.paths || []).slice(0, 4).forEach((p, i) => {
    const y = ly + 16 + i * 40;
    const infoP = infoBitsOf(p.u, demo.frozenSet).join('');
    const crcOk = demo.scl.crcOk ? demo.scl.crcOk[i] : null;
    const isWin = infoP === demo.info.join('');
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 32, 8); ctx.fillStyle = isWin ? withAlpha(MINT, 0.15) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = isWin ? withAlpha(MINT, 0.6) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = isWin ? 1.6 : 1; ctx.stroke();
    text(ctx, `yol ${i + 1}`, R.x + 38, y + 21, { size: 10.6, family: 'mono', weight: 600, color: isWin ? MINT : 'rgba(214,228,246,0.7)' });
    text(ctx, infoP, R.x + 100, y + 21, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(232,240,252,0.86)' });
    text(ctx, `pm ${p.pm.toFixed(2).replace('.', ',')}`, R.x + 250, y + 21, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.64)' });
    text(ctx, crcOk === null ? '—' : crcOk ? 'CRC ✓' : 'CRC ✗', R.x + R.w - 38, y + 21, { size: 10.8, family: 'mono', weight: 600, color: crcOk ? MINT : RO, align: 'right' });
  });
  D.paragraph(ctx, 'Liste çözümleme Tal & Vardy (2011), CRC yardımı Niu & Chen (2012) ile kısa bloklarda neredeyse en iyi olası çözüme ulaşır. 5G NR kontrol kanalları CA-SCL kullanır.', R.x + 26, R.y + 516, R.w - 52, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.42, maxLines: 2 });
}

// ---------- Sahne 4: 5G NR Polar ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kısa Blokların Kralı: 5G NR Polar', '5G NR’de PBCH, PDCCH ve 12 bitten uzun UCI Polar ile korunur. 3–11 bitlik küçük kontrol mesajları Reed-Muller/simpleks kodlarındadır.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  // Sol: kanal kartları
  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '5G NR KONTROL KANALLARI — 3GPP TS 38.212', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'Polar, CRC ve güvenilirlik sırası sabit standartlardadır', L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  const cards = [
    { t: 'PBCH — yayın kanalı', l1: 'BCH: 32 bit bilgi (24+8) + CRC-24C = 56 bit', l2: 'Polar N = 512 (n_max = 9) · rate matching E = 864 bit · QPSK', c: a, sub: 'SSB içinde 4 sembolle yayın' },
    { t: 'PDCCH — indirme kontrol (DCI)', l1: 'DCI + CRC-24C (RNTI ile karıştırılır) → Polar', l2: 'N_max = 512 · dağıtılmış CRC · CA-SCL tipik L = 8', c: b, sub: 'DCI formatları 1_0, 0_0, 1_1…' },
    { t: 'PUSCH / PUCCH — kontrol bilgisi (UCI)', l1: 'A ≥ 12 bit → Polar: 12–19 bit CRC-6, ≥20 bit CRC-11', l2: '18 ≤ K ≤ 25 için 3 PC (parite denetim) biti · n_max = 10 (N ≤ 1024)', c: MINT, sub: 'A ≥ 1013 ya da A ≥ 360 ve E ≥ 1088 → segmentleme' },
    { t: 'Küçük UCI (A ≤ 11)', l1: 'A = 1–2: simpleks / tekrarlı; A = 3–11: Reed-Muller', l2: 'Reed-Muller (32, A) → 12 bit sonra Block-Code-3? Hayır: küçük blok kod ailesi', c: vi, sub: 'Polar’a girmeden küçük blok kodlarıyla taşınır' },
  ];
  cards.forEach((cd, i) => {
    const y = L.y + 64 + i * 108, on = i === Math.floor((t * 0.45) % cards.length);
    D.roundRect(ctx, L.x + 26, y, L.w - 52, 94, 14); ctx.fillStyle = on ? withAlpha(cd.c, 0.1) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(cd.c, 0.5) : withAlpha(cd.c, 0.18); ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    text(ctx, cd.t, L.x + 44, y + 27, { size: 14.4, family: 'display', weight: 600, color: cd.c });
    text(ctx, cd.sub, L.x + L.w - 42, y + 27, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'right' });
    text(ctx, cd.l1, L.x + 44, y + 54, { size: 11.6, family: 'mono', weight: 500, color: 'rgba(228,238,252,0.86)' });
    text(ctx, cd.l2, L.x + 44, y + 76, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  });
  // alt şerit: n_max tablosu
  const ty = L.y + 508;
  const nm = [['DCI / PDCCH', 'n_max 9 → N ≤ 512', b], ['BCH / PBCH', 'n_max 9 → N = 512, E = 864', a], ['UCI', 'n_max 10 → N ≤ 1024', MINT]];
  nm.forEach(([k, v, c], i) => {
    const x = L.x + 26 + i * 286, y = ty;
    D.roundRect(ctx, x, y, 272, 40, 9); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.25); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 12, y + 25, { size: 10.6, family: 'mono', weight: 600, color: c });
    text(ctx, v, x + 260, y + 25, { size: 10.2, family: 'mono', color: 'rgba(226,236,250,0.82)', align: 'right' });
  });

  // Sağ: 5G foto + güvenilirlik sırası
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/tower5g.webp', R.x + 22, R.y + 22, R.w - 44, 196, {
    accent: a, t, badge: 'ARŞİV · 5G', caption: '5G antenleri · Münih (Wikimedia Commons · CC BY-SA 4.0)',
  });
  text(ctx, 'GÜVENİLİRLİK SIRASI Q — 1024 KONUM', R.x + 24, R.y + 250, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // 1024 hücrelik sıra şeridi (32×32) gibi: 64 blok × 16
  const qx = R.x + 24, qy = R.y + 264, cols = 32, rows = 12, cw = 16, chh = 8;
  const scanC = Math.floor((t * 12) % cols);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const idx = r * cols + c;
    const good = idx > 300; // üst sıralara doğru güvenilirlik artar (görsel yön: sol üst düşük, sağ alt yüksek)
    const col = good ? MINT : (idx > 140 ? CY : vi);
    D.roundRect(ctx, qx + c * cw, qy + r * chh, cw - 2, chh - 2, 2);
    ctx.fillStyle = withAlpha(col, 0.2 + 0.55 * (idx / 384)); ctx.fill();
    if (c === scanC) { ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 0.8; ctx.stroke(); }
  }
  text(ctx, 'düşük güvenilirlik → dondurulmuş', qx, qy + rows * chh + 16, { size: 10, family: 'mono', color: withAlpha(vi, 0.85) });
  text(ctx, 'yüksek güvenilirlik → bilgi (Q sırası TC 38.212’de sabit)', qx + cols * cw, qy + rows * chh + 16, { size: 10, family: 'mono', color: withAlpha(MINT, 0.85), align: 'right' });
  // Arıkan → 5G zinciri
  const chain = [['2009', 'Arıkan makalesi', b], ['2016', '3GPP RAN1 kararı', am], ['2017', 'NR Rel-15 kabul', a], ['2018+', 'Ticari 5G NR', MINT]];
  chain.forEach(([yr, lb, c], i) => {
    const x = R.x + 30 + i * 132, y = R.y + 392;
    D.line(ctx, x + 8, y, x + 124, y, { color: withAlpha(c, 0.45), lw: 2 });
    D.circle(ctx, x + 8, y, 7, { fill: withAlpha(c, 0.5), stroke: vs(c), lw: 1.5 });
    text(ctx, yr, x + 8, y - 18, { size: 12.6, family: 'mono', weight: 700, color: c });
    text(ctx, lb, x + 8, y + 28, { size: 10.2, family: 'body', color: 'rgba(214,228,246,0.72)' });
  });
  D.roundRect(ctx, R.x + 24, R.y + 452, R.w - 48, 100, 14); ctx.fillStyle = withAlpha(vi, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(vi, 0.24); ctx.lineWidth = 1; ctx.stroke();
  D.paragraph(ctx, 'Polar kod, kısa bloklarda düşük karmaşıklık ve güçlü performansı nedeniyle 5G NR kontrol kanallarının standardı oldu. Veri kanallarında ise uzun blok avantajı sayesinde LDPC tercih edildi: iki kod ailesi aynı hava arayüzünde iş bölümü yapar.', R.x + 40, R.y + 474, R.w - 80, { size: 11.6, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.46, maxLines: 4 });
  flowDots(ctx, (s) => [R.x + 38 + s * (R.w - 76), R.y + 392], t, { count: 4, speed: 0.12, color: am, r: 2.2, alpha: 0.6 });
}
function vs(c) { return c === MINT ? MINT : c; }

// ---------- Sahne 5: Polar'ın Bedeli ve Geleceği ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Polar’ın Bedeli ve Geleceği', 'Liste çözümleme gücü L ile artar; maliyeti bellek ve gecikmedir. CRC kısa bloklarda oran kaybı yaratır; araştırma daha iyi kısa koda bakıyor.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  const L = { x: 52, y: 170, w: 760, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'LİSTE BOYUTU L — GÜÇ / MALİYET DENGESİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx0 = L.x + 74, gx1 = L.x + L.w - 46, gy0 = L.y + 76, gy1 = L.y + 380;
  const px = (lv) => gx0 + (lv / 5) * (gx1 - gx0); // log2 L = 0..5
  const py = (v) => gy1 - v * (gy1 - gy0);
  for (let k = 0; k <= 4; k++) {
    D.line(ctx, gx0, gy0 + (k / 4) * (gy1 - gy0), gx1, gy0 + (k / 4) * (gy1 - gy0), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, (k / 4).toFixed(1).replace('.', ','), gx0 - 12, gy0 + (k / 4) * (gy1 - gy0) + 4, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'right' });
  }
  for (let lv = 0; lv <= 5; lv++) {
    D.line(ctx, px(lv), gy0, px(lv), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, String(1 << lv), px(lv), gy1 + 22, { size: 10.4, family: 'mono', color: lv === 3 ? AM : 'rgba(214,228,246,0.55)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 }); D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  // işlem yükü: L'ye doğrusal (normalize) — log eksende görsel artış
  const costPts = Array.from({ length: 33 }, (_, i) => { const lv = (i / 32) * 5; return [lv, Math.min(1, (2 ** lv) / 32)]; });
  ctx.save(); ctx.beginPath(); costPts.forEach(([lv, v], i) => { const X = px(lv), Y = py(v); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); });
  ctx.strokeStyle = ro; ctx.lineWidth = 3; ctx.shadowColor = ro; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // BLER kazancı: L arttıkça doyuma giden (temsili kazanç eğrisi)
  const gainPts = Array.from({ length: 33 }, (_, i) => { const lv = (i / 32) * 5; const g = 1 - Math.exp(-(2 ** lv) / 5.5); return [lv, g]; });
  ctx.save(); ctx.beginPath(); gainPts.forEach(([lv, v], i) => { const X = px(lv), Y = py(v); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); });
  ctx.strokeStyle = a; ctx.lineWidth = 3.2; ctx.shadowColor = a; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // L=8 vurgusu
  D.line(ctx, px(3), gy0, px(3), gy1, { color: withAlpha(AM, 0.5), lw: 1.4, dash: [5, 5] });
  D.circle(ctx, px(3), py(1 - Math.exp(-8 / 5.5)), 6, { fill: '#fff', stroke: a, lw: 2 });
  D.circle(ctx, px(3), py(8 / 32), 6, { fill: '#fff', stroke: ro, lw: 2 });
  text(ctx, '5G NR tipik L = 8', px(3) + 10, gy0 + 18, { size: 11.4, family: 'mono', weight: 600, color: AM });
  text(ctx, 'BLER kazancı (doyuma yaklaşır)', px(0.08), py(0.88), { size: 11.4, family: 'mono', weight: 600, color: a });
  text(ctx, 'Bellek & işlem yükü ∝ L', px(2.1), py(0.35), { size: 11.4, family: 'mono', weight: 600, color: ro });
  text(ctx, 'liste boyutu L (log₂ eksen)', gx1, gy1 + 44, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'right' });
  text(ctx, 'göreli ölçek', gx0, gy0 - 14, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.56)' });
  D.paragraph(ctx, 'L’yi 8’den 16’ya çıkarmak çok az ek kazanç getirirken yol belleği ve ölçüt işlemlerini ikiye katlar. Bu yüzden 3GPP değerlendirmeleri L = 8’de karar kıldı. CRC bitleri ise kısa blokta oran kaybı yaratır: 8 bitlik mesajda 4 CRC biti, güvenilirlik için 12 bitlik kod demektir.', L.x + 26, L.y + 480, L.w - 52, { size: 11.8, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.46, maxLines: 3 });

  // Sağ: iş bölümü + gelecek
  const R = { x: 836, y: 170, w: 712, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: withAlpha('#ffffff', 0.09), r: 20 });
  text(ctx, 'İŞ BÖLÜMÜ VE ARAŞTIRMA UFUKLARI', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.15 });
  // karşılaştırma çubukları: blok uzunluğu vs tercih edilen kod
  const compare = [
    ['Kısa blok (kontrol)', 'Polar + CA-SCL', 0.86, a],
    ['Kısa blok', 'LDPC sınırlı', 0.45, b],
    ['Uzun blok (veri)', 'LDPC', 0.92, CY],
    ['Uzun blok', 'Polar liste maliyetli', 0.5, vi],
  ];
  compare.forEach(([l, v, frac, c], i) => {
    const y = R.y + 66 + i * 46;
    text(ctx, l, R.x + 26, y + 18, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.68)' });
    D.roundRect(ctx, R.x + 210, y, 300, 20, 10); ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
    D.roundRect(ctx, R.x + 210, y, 300 * frac, 20, 10); ctx.fillStyle = withAlpha(c, 0.85); ctx.fill();
    text(ctx, v, R.x + 524, y + 15, { size: 11.2, family: 'mono', weight: 600, color: c });
  });
  // araştırma kartları
  const future = [
    ['PAC kodları', 'Polar + evrişimli ön kodlama (Arıkan 2019): kısa blokta daha iyi', a],
    ['CRC dağıtımı', 'Dağıtılmış CRC ile erken budama; 5G NR’de kullanılır', b],
    ['6G çalışmaları', 'eMBB+/URLLC için polar türevleri, düşük gecikmeli SCL', MINT],
  ];
  future.forEach(([tt, d, c], i) => {
    const y = R.y + 264 + i * 88;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 76, 13); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, tt, R.x + 40, y + 27, { size: 14, family: 'display', weight: 600, color: c });
    text(ctx, d, R.x + 40, y + 51, { size: 11.4, family: 'body', color: 'rgba(216,229,245,0.72)', maxWidth: R.w - 84 });
  });
  // kapanış atıf
  D.roundRect(ctx, R.x + 24, R.y + 536, R.w - 48, 26, 8); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
  text(ctx, 'Arıkan: IEEE Trans. Inf. Theory 2009 · Shannon Ödülü 2019 · Hamming Madalyası 2018', R.x + 38, R.y + 554, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  flowDots(ctx, (s) => [L.x + 74 + s * (L.w - 120), L.y + 442], t, { count: 4, speed: 0.15, color: am, r: 2.2, alpha: 0.5 });
}

export function renderCh08(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
