// Bölüm 01 — Sinyalin Grameri (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 2) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });

function miniChip(ctx, x, y, label, value, col, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const w1 = D.measureText(ctx, label, { size: 10.5, family: 'mono', weight: 600 });
  const w2 = D.measureText(ctx, value, { size: 15, family: 'display', weight: 600 });
  const w = Math.max(w1, w2) + 26;
  D.panel(ctx, x, y, w, 58, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(col, 0.26), r: 13 });
  D.roundRect(ctx, x + 12, y + 12, 3, 34, 1.5); ctx.fillStyle = col; ctx.fill();
  D.text(ctx, label, x + 23, y + 24, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(col, 0.86), ls: 0.6 });
  D.text(ctx, value, x + 23, y + 45, { size: 15.5, family: 'display', weight: 600, color: '#f5f9fe' });
  ctx.restore();
  return w;
}

// ---------- Sahne 1: Dalganın Anatomisi ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dalganın Anatomisi', 'Sinüzoid, dönen bir okun gölgesidir: boyu genlik, dönüşü frekans, başlangıcı faz.');
  const cx = 290, cy = 446, R = 136;
  const theta = TAU * 0.23 * t + 0.5;
  const col = a, col2 = b, amber = '#fbbf24';

  // Sol: fazör çemberi (sağ dalga ile TAM aynı dikey merkez ve yarıçap!)
  const ap = ep(u, 0.0, 0.1);
  D.panel(ctx, 60, 218, 462, 448, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 22, alpha: ap });
  D.text(ctx, 'FAZÖR — DÖNEN OK', 84, 248, { size: 10.8, family: 'mono', weight: 600, color: col, ls: 1.4, alpha: ap });
  // çember & eksen
  D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.2)', lw: 1.8 });
  D.circle(ctx, cx, cy, R * 0.5, { stroke: 'rgba(255,255,255,0.06)', lw: 1, dash: [4, 6] });
  D.line(ctx, cx - R - 24, cy, cx + R + 24, cy, { color: 'rgba(255,255,255,0.14)', lw: 1.3 });
  D.line(ctx, cx, cy - R - 22, cx, cy + R + 22, { color: 'rgba(255,255,255,0.14)', lw: 1.3 });
  D.text(ctx, 'Re', cx + R + 20, cy + 18, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  D.text(ctx, 'Im', cx + 10, cy - R - 10, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  // dönme yayı izi (saat yönü tersine, -theta)
  ctx.save(); ctx.strokeStyle = withAlpha(col2, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R + 11, -theta, -theta + 0.7); ctx.stroke(); ctx.restore();
  // faz yayı
  const phA = ep(u, 0.5, 0.62);
  if (phA > 0.01) {
    D.circle(ctx, cx, cy, 42, { stroke: withAlpha(amber, 0.3 * phA), lw: 1.4 });
    ctx.save(); ctx.strokeStyle = withAlpha(amber, 0.9 * phA); ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, cy, 42, -mod(theta, TAU), 0, false); ctx.stroke(); ctx.restore();
    D.tag(ctx, 496, 248, 'φ = ωt + φ₀', { color: amber, bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.32)', size: 11.5, align: 'right', upper: false, alpha: phA });
  }
  // fazör oku
  const tipX = cx + R * Math.cos(theta), tipY = cy - R * Math.sin(theta);
  ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tipX, tipY); ctx.stroke(); ctx.restore();
  D.glowDot(ctx, tipX, tipY, 6.5, '#fff', 20, 1);
  D.circle(ctx, cx, cy, 4.5, { fill: col });
  // genlik etiketi A (fazör şaftına dik, asla okla çakışmaz)
  const ampA = ep(u, 0.14, 0.26);
  const midX = (cx + tipX) * 0.5 - Math.sin(theta) * 18;
  const midY = (cy + tipY) * 0.5 - Math.cos(theta) * 18;
  D.text(ctx, 'A', midX, midY, { size: 16, family: 'mono', italic: true, weight: 700, color: amber, align: 'center', baseline: 'middle', alpha: ampA });

  // Sağ: dalga paneli
  const P = { x: 552, y: 218, w: 984, h: 448 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 22 });
  D.text(ctx, 'x(t) = A · sin(ωt + φ)', P.x + 24, P.y + 32, { size: 18.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'ω = 2πf = 2π / T', P.x + P.w - 24, P.y + 32, { size: 13, family: 'mono', color: 'rgba(208,224,246,0.56)', align: 'right' });
  const x0 = P.x + 42, x1 = P.x + P.w - 28, w = x1 - x0, yc = cy, amp = R;
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i < 12; i++) { const xx = x0 + (w * i) / 12; ctx.beginPath(); ctx.moveTo(xx, P.y + 62); ctx.lineTo(xx, yc + amp + 24); ctx.stroke(); }
  for (let j = -2; j <= 2; j++) { const yy = yc - (amp * j) / 2; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, x0, yc, x1, yc, { color: 'rgba(255,255,255,0.2)', lw: 1.5 });
  D.line(ctx, x0, yc - amp - 14, x0, yc + amp + 14, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  // dalga: sol uç (x0) şimdiki an — fazörden doğrudan yatay izdüşüm!
  const waveFn = (uu) => Math.sin(theta - uu * TAU * 1.62);
  D.plot(ctx, waveFn, { x: x0, y: yc, w, amp: -amp, color: col, lw: 3.4, samples: 360, glow: 18 });
  // tam yatay bağlantı çizgisi (tipY === waveNowY, sıfır eğim!)
  const waveNowY = yc - amp * Math.sin(theta);
  D.line(ctx, tipX, tipY, x0, waveNowY, { color: withAlpha(amber, 0.52), lw: 1.6, dash: [5, 5] });
  D.glowDot(ctx, x0, waveNowY, 5.5, col, 16, 1);
  // tepe ve periyot işaretleri
  const freqA = ep(u, 0.34, 0.46);
  if (freqA > 0.01) {
    const peaks = [];
    for (let k = -3; k < 8; k++) {
      // theta - u*TAU*1.62 = π/2 + k*TAU → u = (theta - π/2 - k*TAU) / (TAU*1.62)
      const uu = (theta - Math.PI / 2 - k * TAU) / (TAU * 1.62);
      if (uu > 0.04 && uu < 0.96) peaks.push(x0 + w * uu);
    }
    peaks.sort((p, q) => p - q);
    if (peaks.length >= 2) {
      const p1 = peaks[0], p2 = peaks[1], yy = yc - amp - 14;
      D.line(ctx, p1, yy, p2, yy, { color: amber, lw: 1.8, alpha: freqA });
      D.line(ctx, p1, yy - 5, p1, yy + 5, { color: amber, lw: 1.8, alpha: freqA });
      D.line(ctx, p2, yy - 5, p2, yy + 5, { color: amber, lw: 1.8, alpha: freqA });
      D.line(ctx, p1, yy, p1, yc - amp, { color: withAlpha(amber, 0.3), lw: 1, dash: [3, 4], alpha: freqA });
      D.line(ctx, p2, yy, p2, yc - amp, { color: withAlpha(amber, 0.3), lw: 1, dash: [3, 4], alpha: freqA });
      D.text(ctx, 'T = 1/f (periyot)', (p1 + p2) / 2, yy - 10, { size: 12.5, family: 'mono', weight: 600, color: amber, align: 'center', alpha: freqA });
    }
    // genlik oku: gerçek tepe noktasından merkez eksene
    const pxg = peaks.length ? peaks[peaks.length - 1] : x1 - 40;
    D.arrow(ctx, pxg, yc, pxg, yc - amp, { color: amber, lw: 1.8, head: 7, double: true, alpha: freqA });
    D.text(ctx, 'A', pxg + 14, yc - amp / 2 + 5, { size: 17, family: 'mono', weight: 700, color: amber, align: 'center', alpha: freqA });
  }
  // parametre çipleri (alt güvenli bölgenin üstünde, tam genişlikte dengeli 4 kart)
  const chips = [
    ['GENLİK A', 'Tepe değer — okun boyu', amber],
    ['FREKANS f', 'Saniyede tur — dönüş hızı', col],
    ['FAZ φ', 'Başlangıç açısı — nerede olduğu', col2],
    ['ω = 2πf', 'Açısal frekans (rad/s)', col],
  ];
  const cw = (1476 - 3 * 14) / 4;
  chips.forEach(([l, v, c], i) => {
    const x = 60 + i * (cw + 14), y = 684;
    const al = ep(u, 0.04 + i * 0.08, 0.18 + i * 0.08);
    D.panel(ctx, x, y, cw, 62, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(c, 0.26), r: 14, alpha: al });
    ctx.save(); ctx.globalAlpha *= al;
    D.roundRect(ctx, x + 13, y + 13, 3.5, 36, 1.8); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, l, x + 26, y + 25, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(c, 0.88), ls: 0.7 });
    D.text(ctx, v, x + 26, y + 48, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    ctx.restore();
  });
}

// ---------- Sahne 2: Fourier'in Sihirli Prizması ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Fourier'in Sihirli Prizması", 'Köşeli bir kare dalga bile sinüslerin toplamıdır. Prizma sinyali harmoniklerine ayırır.');
  const amber = '#fbbf24', coral = '#ff8a6b';
  const Nmax = 15;
  // harmonik sayısı adım adım artar (1 → 15)
  const nRaw = lerp(1, Nmax, ease.inOutCubic(prog(u, 0.12, 0.84)));
  const N = Math.max(1, nRaw < 2 ? 1 : Math.floor(nRaw / 2) * 2 + 1);
  const harm = []; for (let n = 1; n <= Math.min(N, Nmax); n += 2) harm.push(n);

  const phase = (uu) => TAU * 1.75 * uu - t * 0.55;
  const sumF = (uu, nlim = N) => { let s = 0; for (let n = 1; n <= nlim; n += 2) s += Math.sin(n * phase(uu)) / n; return s * 4 / Math.PI; };

  // Sol: sentezlenen dalga
  const Lp = { x: 40, y: 250, w: 448, h: 274 };
  D.panel(ctx, Lp.x, Lp.y, Lp.w, Lp.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'x(t) — HARMONİKLERİN TOPLAMI', Lp.x + 20, Lp.y + 28, { size: 10.8, family: 'mono', weight: 600, color: amber, ls: 1.25 });
  D.text(ctx, `N = ${N} harmonik`, Lp.x + Lp.w - 20, Lp.y + 28, { size: 13, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
  const lx0 = Lp.x + 22, lw = Lp.w - 44, lyc = Lp.y + 152, lamp = 74;
  D.line(ctx, lx0, lyc, lx0 + lw, lyc, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  // ideal kare dalga (+yukarı)
  D.plot(ctx, (uu) => (Math.sin(phase(uu)) >= 0 ? 1 : -1), { x: lx0, y: lyc, w: lw, amp: -lamp, color: 'rgba(255,255,255,0.17)', lw: 1.8, dash: [5, 5], samples: 280 });
  D.plot(ctx, (uu) => clamp(sumF(uu), -1.35, 1.35), { x: lx0, y: lyc, w: lw, amp: -lamp, color: amber, lw: 3.2, samples: 380, glow: 16 });
  D.text(ctx, 'kesikli: hedef kare dalga', lx0, Lp.y + Lp.h - 18, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.46)' });
  const gibbs = N >= 3 ? ep(u, 0.26, 0.36) : 0;
  // Analitik Gibbs taşması (titremesiz, faz = π/(N+1) noktasında kesin tepe!)
  let peakVal = 0;
  for (let n = 1; n <= N; n += 2) peakVal += Math.sin((n * Math.PI) / (N + 1)) / n;
  peakVal *= 4 / Math.PI;
  const gibbsPct = Math.max(0, ((peakVal - 1) / 2) * 100);
  D.tag(ctx, Lp.x + Lp.w - 20, Lp.y + Lp.h - 22, `Gibbs taşması ≈ %${fmt(gibbsPct, 1)}`, { color: amber, bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.3)', size: 11, align: 'right', alpha: gibbs, upper: false, ls: 0.3 });

  // Prizma (gerçek geometrik yüzey kesişimleriyle kırılan ışınlar)
  const prX = 548, prY = 420, prW = 154;
  const topV = [prX + prW / 2, prY - 78], leftV = [prX, prY + 62], rightV = [prX + prW, prY + 62];
  const edgeXAtY = (vTop, vBot, y) => lerp(vTop[0], vBot[0], (y - vTop[1]) / (vBot[1] - vTop[1]));
  const inY = prY - 12, inX = edgeXAtY(topV, leftV, inY);
  ctx.save();
  const pg = ctx.createLinearGradient(prX, prY - 70, prX + prW, prY + 70);
  pg.addColorStop(0, 'rgba(90,215,232,0.25)'); pg.addColorStop(0.5, 'rgba(154,140,255,0.16)'); pg.addColorStop(1, 'rgba(255,255,255,0.3)');
  ctx.beginPath(); ctx.moveTo(topV[0], topV[1]); ctx.lineTo(rightV[0], rightV[1]); ctx.lineTo(leftV[0], leftV[1]); ctx.closePath();
  ctx.fillStyle = pg; ctx.fill(); ctx.shadowColor = b; ctx.shadowBlur = 26; ctx.strokeStyle = 'rgba(230,240,255,0.65)'; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
  // giriş beyaz ışını — tam sol yüze çarpar
  const beamA = ep(u, 0.06, 0.14);
  D.line(ctx, Lp.x + Lp.w - 2, inY, inX, inY, { color: `rgba(245,250,255,${0.78 * beamA})`, lw: 3.8 });
  // çıkış harmonik ışınları (içte dağılıp tam sağ yüzden çıkar)
  const comps = [
    { n: 1, y: 330, exitY: prY - 22, col: a },
    { n: 3, y: 446, exitY: prY - 2, col: b },
    { n: 5, y: 562, exitY: prY + 18, col: coral },
  ];
  comps.forEach((c, i) => {
    const appear = ep(u, 0.1 + i * 0.05, 0.24 + i * 0.05);
    const outX = edgeXAtY(topV, rightV, c.exitY);
    D.line(ctx, inX, inY, outX, c.exitY, { color: withAlpha(c.col, 0.35 * appear), lw: 1.8 });
    D.line(ctx, outX, c.exitY, 750, c.y, { color: withAlpha(c.col, 0.68 * appear), lw: 2.4 });
  });
  // Harmonik dalgalar (+yukarı)
  const Cx = 752, Cw = 286;
  comps.forEach((c, i) => {
    const appear = ep(u, 0.12 + i * 0.06, 0.26 + i * 0.06);
    if (appear <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= appear;
    D.panel(ctx, Cx, c.y - 48, Cw, 96, { fill: 'rgba(5,10,20,0.58)', stroke: withAlpha(c.col, 0.25), r: 16 });
    D.text(ctx, `${c.n}·f₀`, Cx + 14, c.y - 27, { size: 12.5, family: 'mono', weight: 600, color: c.col });
    D.text(ctx, `genlik ∝ 1/${c.n}`, Cx + Cw - 14, c.y - 27, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    D.plot(ctx, (uu) => Math.sin(c.n * (TAU * 1.5 * uu - t * 0.55)) * (4 / Math.PI) / c.n, { x: Cx + 14, y: c.y + 12, w: Cw - 28, amp: -30, color: c.col, lw: 2.4, samples: 140, glow: 8 });
    ctx.restore();
  });
  D.text(ctx, '+ 7·f₀, 9·f₀ …', Cx + Cw / 2, 642, { size: 13, family: 'mono', color: 'rgba(210,226,246,0.6)', align: 'center', alpha: ep(u, 0.32, 0.44) });
  D.text(ctx, 'HARMONİK BİLEŞENLER', Cx + Cw / 2, 222, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center', ls: 1.2, alpha: ep(u, 0.2, 0.3) });

  // Sağ: spektrum
  const Sp = { x: 1092, y: 244, w: 462, h: 432 };
  D.panel(ctx, Sp.x, Sp.y, Sp.w, Sp.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, '|X(f)| — HARMONİK SPEKTRUMU', Sp.x + 20, Sp.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.25 });
  D.text(ctx, 'x(t) = (4/π) Σ (1/n)·sin(nω₀t)', Sp.x + 20, Sp.y + 56, { size: 15.5, family: 'mono', weight: 500, color: '#f3f8fd' });
  const baseY = Sp.y + Sp.h - 54, topY = Sp.y + 88, slotW = (Sp.w - 44) / 15;
  D.line(ctx, Sp.x + 22, baseY, Sp.x + Sp.w - 22, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  const included = new Set(harm);
  for (let n = 1; n <= Nmax; n += 2) {
    const bx = Sp.x + 22 + (n - 1) * slotW, wBar = slotW - 8;
    const hh = (4 / (Math.PI * n)) / (4 / Math.PI) * (baseY - topY - 6);
    const on = included.has(n);
    const grow = on ? ease.outCubic(clamp((nRaw - (n - 2)) / 2, 0, 1)) : 0;
    ctx.save(); ctx.globalAlpha = on ? 1 : 0.42;
    D.roundRect(ctx, bx + 4, baseY - hh * (on ? Math.max(0.08, grow) : 0.22), wBar, Math.max(3, hh * (on ? Math.max(0.08, grow) : 0.22)), 5);
    if (on) {
      ctx.shadowColor = amber; ctx.shadowBlur = 14;
      const g = ctx.createLinearGradient(0, baseY - hh, 0, baseY); g.addColorStop(0, amber); g.addColorStop(1, 'rgba(251,191,36,0.25)'); ctx.fillStyle = g;
    } else ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fill(); ctx.restore();
    D.text(ctx, `${n}`, bx + slotW / 2, baseY + 18, { size: 10.5, family: 'mono', weight: 600, color: on ? 'rgba(238,245,254,0.8)' : 'rgba(204,220,242,0.34)', align: 'center' });
  }
  D.text(ctx, 'harmonik numarası n (frekans = n·f₀)', Sp.x + Sp.w / 2, baseY + 40, { size: 10.8, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'center' });

  // Alt bilgi şeridi (altyazı güvenli bölgesinin üstünde)
  const infoY = 702;
  D.panel(ctx, 40, infoY, 1514, 58, { fill: 'rgba(8,13,24,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
  const txt1 = N < 15 ? `N = ${N}: yalnızca tek harmonikler (1, 3, 5 …); her yeni harmonik kenarı dikleştirir.` : 'N = 15: kenarlar neredeyse dik. Sonsuz harmonik = kusursuz kare dalga.';
  D.text(ctx, txt1, 62, infoY + 26, { size: 14.5, family: 'body', weight: 600, color: 'rgba(228,238,251,0.9)' });
  D.text(ctx, 'Keskin kenar yüksek frekans ister → daha geniş bant. Gibbs taşması harmonik sayısıyla daralır ama kaybolmaz.', 62, infoY + 46, { size: 12.5, family: 'body', color: 'rgba(208,224,246,0.62)' });
}

// ---------- Sahne 3: Bant Genişliği ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bant Genişliği: Hızın Faturası', 'Zamanda kısa darbe, frekansta geniş spektrum. τ · B ≈ sabit — hız ile bant arasındaki takas.');
  const amber = '#fbbf24', coral = '#ff8a6b';
  const p = ease.inOutCubic(prog(u, 0.08, 0.8));
  const tauPx = lerp(300, 54, p);
  const tauMs = tauPx * 0.5; // 150 ms → 27 ms
  const zeroPx = 16500 / tauPx; // ilk sıfır konumu (piksel)

  // Sol: darbe
  const L = { x: 40, y: 214, w: 650, h: 432 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ZAMAN ALANI — DARBE x(t)', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.25 });
  D.tag(ctx, L.x + L.w - 22, L.y + 30, `τ = ${fmt(tauMs, 1)} ms`, { color: amber, bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.3)', size: 12.5, align: 'right', upper: false, ls: 0.3 });
  const lx0 = L.x + 42, lx1 = L.x + L.w - 30, lc = (lx0 + lx1) / 2, lyc = L.y + 324, lamp = 166;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i < 10; i++) { const xx = lx0 + ((lx1 - lx0) * i) / 10; ctx.beginPath(); ctx.moveTo(xx, L.y + 62); ctx.lineTo(xx, lyc + 8); ctx.stroke(); }
  for (let j = 1; j <= 4; j++) { const yy = lyc - (j * lamp) / 4; ctx.beginPath(); ctx.moveTo(lx0, yy); ctx.lineTo(lx1, yy); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, lx0, lyc, lx1, lyc, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  // darbe dolgusu
  const dl = lc - tauPx / 2, dr = lc + tauPx / 2, dTop = lyc - lamp;
  const pg = ctx.createLinearGradient(0, dTop, 0, lyc); pg.addColorStop(0, withAlpha(a, 0.36)); pg.addColorStop(1, withAlpha(a, 0.04));
  ctx.fillStyle = pg; ctx.fillRect(dl, dTop, tauPx, lamp);
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 3.2; ctx.shadowColor = a; ctx.shadowBlur = 16; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(dl, lyc); ctx.lineTo(dl, dTop); ctx.lineTo(dr, dTop); ctx.lineTo(dr, lyc); ctx.stroke(); ctx.restore();
  // bant sınırlı kanalda yuvarlanan darbe (u > 0.72: anlatıdaki ISI uyarısına doğrudan görsel karşılık)
  const isiA = ep(u, 0.7, 0.82);
  if (isiA > 0.01) {
    D.plot(ctx, (uu) => {
      const xOff = (uu - 0.5) * (lx1 - lx0);
      const s = 1 / (1 + Math.exp(-(xOff + tauPx * 0.5) / 14)) - 1 / (1 + Math.exp(-(xOff - tauPx * 0.5) / 14));
      return clamp(s * 1.05, 0, 1);
    }, { x: lx0, y: lyc, w: lx1 - lx0, amp: -lamp * 0.9, color: coral, lw: 2.2, dash: [6, 5], alpha: isiA * 0.9, samples: 220 });
    D.tag(ctx, L.x + 24, L.y + 62, 'bant sınırlı: köşeler yuvarlanır (ISI)', { color: coral, bg: 'rgba(28,10,12,0.88)', border: withAlpha(coral, 0.35), size: 10.5, upper: false, alpha: isiA });
  }
  D.line(ctx, dl, dTop - 8, dl, lyc, { color: withAlpha(amber, 0.35), lw: 1.2, dash: [4, 5] });
  D.line(ctx, dr, dTop - 8, dr, lyc, { color: withAlpha(amber, 0.35), lw: 1.2, dash: [4, 5] });
  // τ oku
  D.arrow(ctx, dl + 4, dTop - 22, dr - 4, dTop - 22, { color: amber, lw: 2, head: 8, double: true });
  D.text(ctx, 'τ (sembol süresi)', lc, dTop - 34, { size: 13.5, family: 'mono', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'hızlı veri = kısa τ', L.x + 24, L.y + L.h - 22, { size: 12, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  D.tag(ctx, L.x + L.w - 24, L.y + L.h - 28, `≈ ${fmt(1000 / tauMs, 1)} sembol/s`, { color: '#07101a', bg: a, size: 12.5, align: 'right', weight: 700, upper: false, ls: 0.3 });

  // Sağ: spektrum (normalize |X(f)| / τ = |sinc(fτ)|)
  const R = { x: 712, y: 214, w: 842, h: 432 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FREKANS ALANI — |X(f)| / τ = |sinc(fτ)| (NORMALİZE)', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'ilk sıfır: f = ±1/τ', R.x + R.w - 22, R.y + 30, { size: 12.5, family: 'mono', weight: 600, color: amber, align: 'right' });
  const rx0 = R.x + 30, rx1 = R.x + R.w - 30, rw = rx1 - rx0, ryc = R.y + 324, ramp = 176;
  D.line(ctx, rx0, ryc, rx1, ryc, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  D.text(ctx, '0', (rx0 + rx1) / 2, ryc + 22, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  D.text(ctx, 'f →', rx1, ryc + 22, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 1; i < 10; i++) { const xx = rx0 + (rw * i) / 10; ctx.beginPath(); ctx.moveTo(xx, R.y + 62); ctx.lineTo(xx, ryc + 8); ctx.stroke(); }
  ctx.restore();
  // |sinc(fτ)| eğrisi (piksel uzayında — yukarı pozitif)
  const cxm = (rx0 + rx1) / 2, halfW = rw / 2;
  const sincAbsFn = (uu) => {
    const off = (uu * 2 - 1) * halfW;
    const ang = (Math.PI * off) / zeroPx;
    return Math.abs(ang) < 1e-6 ? 1 : Math.abs(Math.sin(ang) / ang);
  };
  // dolgu
  ctx.save(); ctx.beginPath(); ctx.moveTo(rx0, ryc);
  for (let i = 0; i <= 420; i++) { const uu = i / 420; const v = sincAbsFn(uu); ctx.lineTo(rx0 + rw * uu, ryc - ramp * v); }
  ctx.lineTo(rx1, ryc); ctx.closePath(); const fg = ctx.createLinearGradient(0, ryc - ramp, 0, ryc); fg.addColorStop(0, withAlpha(b, 0.28)); fg.addColorStop(1, withAlpha(b, 0.02)); ctx.fillStyle = fg; ctx.fill(); ctx.restore();
  D.plot(ctx, sincAbsFn, { x: rx0, y: ryc, w: rw, amp: -ramp, color: b, lw: 3, samples: 520, glow: 14 });
  // ilk sıfır işaretleri + ana lob genişlik yayı
  [cxm - zeroPx, cxm + zeroPx].forEach((zx, i) => {
    if (zx < rx0 + 6 || zx > rx1 - 6) return;
    D.line(ctx, zx, ryc - ramp - 18, zx, ryc + 10, { color: withAlpha(amber, 0.7), lw: 1.5, dash: [4, 5] });
    D.text(ctx, i === 0 ? '−1/τ' : '+1/τ', zx, ryc + 22, { size: 11.5, family: 'mono', weight: 600, color: amber, align: 'center' });
  });
  D.arrow(ctx, Math.max(rx0 + 10, cxm - zeroPx + 4), ryc - ramp - 16, Math.min(rx1 - 10, cxm + zeroPx - 4), ryc - ramp - 16, { color: amber, lw: 1.8, head: 7, double: true });
  D.text(ctx, 'ana lob genişliği = 2/τ', cxm, ryc - ramp - 28, { size: 12, family: 'mono', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'yan loblar yüksek kenar hızını (keskin köşeyi) taşır', R.x + 24, R.y + R.h - 20, { size: 12, family: 'body', color: 'rgba(208,224,246,0.52)' });

  // Alt: takas şeridi (altyazı güvenli bölgesinin üstünde: y=664..754)
  const y0 = 664, h = 90;
  D.panel(ctx, 40, y0, 1514, h, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(amber, 0.22), r: 18 });
  D.text(ctx, 'τ · B ≈ sabit', 220, y0 + 43, { size: 30, family: 'display', weight: 600, color: amber, align: 'center', ls: -0.5 });
  D.text(ctx, 'belirsizlik ilkesi', 220, y0 + 66, { size: 12, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'center' });
  D.arrow(ctx, 360, y0 + 46, 470, y0 + 46, { color: withAlpha(a, 0.7), lw: 2, head: 9 });
  D.text(ctx, `şu an: τ = ${fmt(lerp(150, 27, p), 1)} ms  →  ${fmt(1000 / lerp(150, 27, p), 1)} sembol/s`, 490, y0 + 36, { size: 15, family: 'mono', weight: 600, color: '#f3f8fd' });
  D.text(ctx, `B ≈ 1/τ:  ${fmt(1000 / 150, 1)} Hz  →  ${fmt(1000 / 27, 1)} Hz`, 490, y0 + 62, { size: 12.5, family: 'mono', color: 'rgba(208,224,246,0.56)' });
  D.text(ctx, '2× hız  =  2× bant genişliği', 1040, y0 + 42, { size: 24, family: 'display', weight: 600, color: a, ls: -0.5 });
  D.text(ctx, 'Darbe yarıya inerse ana lob ve bant iki katına çıkar.', 1040, y0 + 66, { size: 12.5, family: 'body', color: 'rgba(208,224,246,0.56)' });
}

// ---------- Sahne 4: Desibel, Gürültü ve Filtreler ----------
const NOISE4 = Array.from({ length: 1024 }, (_, i) => D.rand(i * 1.317 + 2.2) * 2 - 1);
const nz4 = (x) => { const i = Math.floor(x), f = x - i; return NOISE4[((i % 1024) + 1024) % 1024] * (1 - f) + NOISE4[(((i + 1) % 1024) + 1024) % 1024] * f; };

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Desibel, Gürültü ve Filtreler', 'dB çarpımları toplama çevirir. Her alıcı kTB gürültü denizinde yüzer; filtre spektrumu şekillendirir.');
  const amber = '#fbbf24', red = '#ff7a6b';
  const p = ease.inOutCubic(prog(u, 0.1, 0.72));
  const B = Math.pow(10, 4 + 4 * p); // 10 kHz → 100 MHz
  const NF = 6;
  const N = -174 + 10 * Math.log10(B) + NF;
  const Psig = -80;
  const snr = Psig - N;
  const fmtHz = (hz) => hz >= 1e9 ? `${fmt(hz / 1e9, 1)} GHz` : hz >= 1e6 ? `${fmt(hz / 1e6, 1)} MHz` : hz >= 1e3 ? `${fmt(hz / 1e3, 1)} kHz` : `${fmt(hz, 0)} Hz`;

  // ---- Sol: dBm cetveli + gürültü denizi ----
  const L = { x: 40, y: 224, w: 452, h: 540 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'dBm CETVELİ — GÜÇ DENİZİ', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.25 });
  const rx = L.x + 78, rw = L.w - 108, top = L.y + 66, bot = L.y + L.h - 40, dbTop = -30, dbBot = -140;
  const yDb = (v) => top + ((dbTop - v) / (dbTop - dbBot)) * (bot - top);
  // cetvel (odak aralığı: −30 … −140 dBm)
  for (let v = -40; v >= -140; v -= 20) {
    const yy = yDb(v);
    D.line(ctx, rx - 8, yy, rx + rw, yy, { color: v === -80 ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${v}`, rx - 14, yy, { size: 10.5, family: 'mono', color: v === -80 ? 'rgba(235,244,254,0.72)' : 'rgba(204,220,242,0.45)', align: 'right', baseline: 'middle' });
  }
  D.text(ctx, 'dBm', rx - 14, top - 14, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.42)', align: 'right' });
  // gürültü denizi
  const yN = yDb(N);
  ctx.save();
  const seaG = ctx.createLinearGradient(0, yN, 0, bot);
  seaG.addColorStop(0, 'rgba(255,122,107,0.42)'); seaG.addColorStop(0.4, 'rgba(255,122,107,0.16)'); seaG.addColorStop(1, 'rgba(255,122,107,0.04)');
  ctx.beginPath(); ctx.moveTo(rx, bot);
  for (let i = 0; i <= 90; i++) {
    const xx = rx + (rw * i) / 90;
    const yy = yN + Math.sin(i * 0.62 + t * 2.2) * 4 + Math.sin(i * 1.7 - t * 1.3) * 2.2;
    ctx.lineTo(xx, yy);
  }
  ctx.lineTo(rx + rw, bot); ctx.closePath(); ctx.fillStyle = seaG; ctx.fill();
  ctx.strokeStyle = 'rgba(255,155,145,0.9)'; ctx.lineWidth = 2; ctx.shadowColor = red; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let i = 0; i <= 90; i++) { const xx = rx + (rw * i) / 90; const yy = yN + Math.sin(i * 0.62 + t * 2.2) * 4 + Math.sin(i * 1.7 - t * 1.3) * 2.2; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke();
  ctx.restore();
  D.text(ctx, 'gürültü denizi', rx + 12, bot - 12, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(255,190,184,0.85)' });
  // sinyal çubuğu (solda) + SNR göstergesi (sağda ayrı bölge, tek tip eşik)
  const snrCol = snr > 20 ? '#6ee7a8' : snr > 12 ? amber : red;
  const sx = rx + rw - 116, yS = yDb(Psig), sigX = rx + 20, sigW = sx - 28 - sigX;
  const arrGap = Math.max(0, yN - yS - 14);
  if (arrGap > 10) {
    D.arrow(ctx, sx + 12, yN - 2, sx + 12, yS + 11, { color: snrCol, lw: 2.6, head: clamp(arrGap / 2.6, 4.5, 9), double: true });
  }
  D.panel(ctx, sx + 24, (yS + yN) / 2 - 14, 92, 28, { fill: 'rgba(8,13,24,0.92)', stroke: withAlpha(snrCol, 0.45), r: 8 });
  D.text(ctx, `SNR ${fmt(snr, 1)} dB`, sx + 70, (yS + yN) / 2 + 1, { size: 11.5, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
  // sinyal işareti
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 18; D.roundRect(ctx, sigX, yS - 11, sigW, 22, 7); ctx.fillStyle = withAlpha(a, 0.18); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  D.text(ctx, `SİNYAL  ${Psig} dBm`, sigX + sigW / 2, yS, { size: 13.5, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
  // etiketler (N etiketi su hattının altında — sinyal çubuğuyla asla çakışmaz)
  D.tag(ctx, rx + 8, Math.min(bot - 30, yN + 22), `N = ${fmt(N, 1)} dBm`, { color: '#ffc1ba', bg: 'rgba(28,9,12,0.94)', border: 'rgba(255,122,107,0.35)', size: 11, align: 'left', upper: false, ls: 0.2 });
  D.tag(ctx, sx + 24, yS - 30, `B = ${fmtHz(B)}`.replace('.', ','), { color: '#07101a', bg: a, size: 11, align: 'left', weight: 700, upper: false, ls: 0.2, padX: 9, padY: 5 });
  // formül kutusu altta? panel içinde sol alt:
  D.text(ctx, 'N = −174 + 10log₁₀B + NF', rx, bot + 24, { size: 13, family: 'mono', weight: 600, color: '#eaf2fd' });
  D.text(ctx, `NF = ${NF} dB`, rx + rw, bot + 24, { size: 12, family: 'mono', color: 'rgba(208,224,246,0.56)', align: 'right' });

  // ---- Sağ üst: zaman alanı (gürültülü sinyal) ----
  const RT = { x: 510, y: 224, w: 1046, h: 244 };
  D.panel(ctx, RT.x, RT.y, RT.w, RT.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ZAMAN ALANI — GÜRÜLTÜLÜ SİNYAL (SNR düştükçe dalga kaybolur)', RT.x + 22, RT.y + 29, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, `SNR = ${fmt(snr, 1)} dB`, RT.x + RT.w - 22, RT.y + 29, { size: 13, family: 'mono', weight: 600, color: snrCol, align: 'right' });
  const txc = RT.x + 32, tw = RT.w - 64, tyc = RT.y + 144, tamp = 70;
  D.line(ctx, txc, tyc, txc + tw, tyc, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  // sinyal
  D.plot(ctx, (uu) => Math.cos(TAU * 5.2 * uu - t * 1.1), { x: txc, y: tyc, w: tw, amp: -tamp, color: a, lw: 2.8, alpha: 0.9, samples: 320, glow: 10 });
  // gürültü
  const nAmp = clamp(0.72 * Math.pow(10, -snr / 20) * 2.2, 0.015, 0.82);
  D.plot(ctx, (uu) => clamp(Math.cos(TAU * 5.2 * uu - t * 1.1) + nAmp * (nz4(uu * 640 + t * 60) + 0.6 * nz4(uu * 1400 - t * 110)), -1.3, 1.3), { x: txc, y: tyc, w: tw, amp: -tamp, color: amber, lw: 1.8, alpha: 0.8, samples: 520 });
  D.text(ctx, 'sinyal + AWGN', txc + 6, RT.y + RT.h - 16, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.48)' });

  // ---- Sağ alt: konvolüsyon & filtre ----
  const RB = { x: 510, y: 486, w: 510, h: 278 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'LTI SİSTEM — KONVOLÜSYON', RB.x + 22, RB.y + 29, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.15 });
  D.text(ctx, 'y(t) = x(t) ∗ h(t)   ↔   Y(f) = X(f) · H(f)', RB.x + 22, RB.y + 62, { size: 16, family: 'mono', weight: 600, color: '#f4f8fd' });
  // dürtü → sistem → dürtü yanıtı (+yukarı, dengeli merkez ekseni)
  const iy = RB.y + 150, baseY = RB.y + 186;
  const ix1 = RB.x + 76;
  D.line(ctx, ix1 - 26, baseY, ix1 + 26, baseY, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.arrow(ctx, ix1, baseY, ix1, RB.y + 98, { color: a, lw: 3.2, head: 9 });
  D.text(ctx, 'δ(t)', ix1, baseY + 20, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });
  D.arrow(ctx, ix1 + 36, iy, ix1 + 128, iy, { color: 'rgba(255,255,255,0.4)', lw: 2, head: 8 });
  D.text(ctx, 'sistem', ix1 + 82, iy - 14, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  D.text(ctx, 'h(t)', ix1 + 82, iy + 22, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  // h(t) yanıtı (sönümlü sinüs, ilk lob YUKARI)
  const hx = RB.x + 226, hBaseY = RB.y + 154;
  D.line(ctx, hx, hBaseY, RB.x + RB.w - 26, hBaseY, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.plot(ctx, (uu) => Math.exp(-3.1 * uu) * Math.sin(TAU * 2.5 * uu), { x: hx, y: hBaseY, w: RB.w - 264, amp: -52, color: amber, lw: 2.8, samples: 220, glow: 10 });
  D.text(ctx, 'dürtü yanıtı h(t)', hx + (RB.w - 264) / 2, RB.y + 214, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  D.paragraph(ctx, 'Kaydır – çarp – topla: her giriş, h(t)’nin kaydırılmış kopyalarının toplamıdır.', RB.x + 22, RB.y + RB.h - 40, RB.w - 44, { size: 11.8, weight: 500, color: 'rgba(208,224,246,0.58)', lh: 1.38, maxLines: 2 });

  const RC = { x: 1040, y: 486, w: 516, h: 278 };
  D.panel(ctx, RC.x, RC.y, RC.w, RC.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FİLTRE — RC ALÇAK GEÇİREN', RC.x + 22, RC.y + 29, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.15 });
  D.text(ctx, 'f_c = 1 / (2πRC)', RC.x + RC.w - 22, RC.y + 29, { size: 12.5, family: 'mono', weight: 600, color: amber, align: 'right' });
  const fx0 = RC.x + 54, fx1 = RC.x + RC.w - 26, fyB = RC.y + 196, fyT = RC.y + 56, fw = fx1 - fx0, fh = fyB - fyT, plotH = fh * 0.94;
  // log frekans ekseni: 0.1..10 f_c
  const lx = (dec) => fx0 + ((dec + 1) / 2) * fw; // dec ∈ [-1,1] → 0.1..10 × fc
  D.line(ctx, fx0, fyB, fx1, fyB, { color: 'rgba(255,255,255,0.2)', lw: 1.3 });
  D.line(ctx, fx0, fyB, fx0, fyT - 6, { color: 'rgba(255,255,255,0.2)', lw: 1.3 });
  // -3 dB çizgisi (tam 1/√2 · plotH — nokta eğrinin TAM üzerinde!)
  const db3Y = fyB - Math.SQRT1_2 * plotH;
  D.line(ctx, fx0, db3Y, fx1, db3Y, { color: withAlpha(amber, 0.4), lw: 1.2, dash: [4, 5] });
  D.text(ctx, '−3 dB', fx1, db3Y - 7, { size: 10.5, family: 'mono', color: amber, align: 'right' });
  // |H| eğrisi
  D.plot(ctx, (uu) => 1 / Math.sqrt(1 + Math.pow(Math.pow(10, uu * 2 - 1), 2)), { x: fx0, y: fyB, w: fw, amp: -plotH, color: b, lw: 3, samples: 180, glow: 10 });
  D.line(ctx, lx(0), fyT, lx(0), fyB + 5, { color: withAlpha(b, 0.55), lw: 1.3, dash: [4, 5] });
  D.circle(ctx, lx(0), db3Y, 5.2, { fill: '#fff', stroke: b, lw: 2.4 });
  D.text(ctx, 'f_c', lx(0), fyB + 19, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  D.text(ctx, '0,1 f_c', lx(-1), fyB + 19, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'center' });
  D.text(ctx, '10 f_c', lx(1), fyB + 19, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'center' });
  D.text(ctx, '|H(f)|', lx(-1) - 4, fyT - 10, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.paragraph(ctx, 'Alçak frekanslar geçer, yüksek frekanslar sönümlenir. Frekansta çarpma = zamanda konvolüsyon.', RC.x + 22, RC.y + RC.h - 42, RC.w - 44, { size: 12, weight: 500, color: 'rgba(208,224,246,0.58)', lh: 1.4, maxLines: 2 });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
