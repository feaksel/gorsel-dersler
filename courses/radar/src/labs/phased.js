// Lab 04 — Faz Dizisi & Hüzme: dizi faktörü, ağırlıklandırma, grating lob
import * as D from '../engine/draw.js';
import { arrayAfDb } from '../engine/radar.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, fmtSigned } from './common.js';

function analyze(st) {
  const steer = (st.steerDeg * Math.PI) / 180;
  const dB = (deg) => arrayAfDb((deg * Math.PI) / 180, { N: st.N, d: st.d, steer, taper: st.taper });
  // Ana hüzme civarında -3 dB genişlik
  const peak = dB(st.steerDeg);
  let lo = st.steerDeg, hi = st.steerDeg;
  const step = 0.1;
  for (let a = st.steerDeg; a > -90; a -= step) { if (dB(a) <= peak - 3) { lo = a; break; } lo = a; }
  for (let a = st.steerDeg; a < 90; a += step) { if (dB(a) <= peak - 3) { hi = a; break; } hi = a; }
  const bw = Math.max(0.1, hi - lo);
  // İlk yan lob: ana hüzme bölgesi dışındaki tepe
  let sll = -60;
  const guard = Math.max(bw * 1.15, 3);
  for (let a = -90; a <= 90; a += 0.15) {
    if (Math.abs(a - st.steerDeg) < guard) continue;
    const v = dB(a); if (v > sll) sll = v;
  }
  const sllRel = sll - peak;
  // Grating lob teorik koşulu d > λ/(1+|sin θ0|)
  const dCrit = 1 / (1 + Math.abs(Math.sin(steer)));
  // Görünür ikinci tepe (yaklaşık): steering dışında > -6 dB tepe
  let grating = st.d > dCrit + 1e-6;
  // Görünür alanda gerçekten tepe var mı diye tara
  let gPeak = -99, gAng = null;
  for (let a = -90; a <= 90; a += 0.25) {
    if (Math.abs(a - st.steerDeg) < Math.max(bw, 4)) continue;
    const v = dB(a);
    if (v > gPeak) { gPeak = v; gAng = a; }
  }
  const gratingVisible = grating || (gPeak > peak - 6);
  const gain = 10 * Math.log10(Math.max(1, st.N * Math.max(0.05, Math.cos(steer))));
  const scanLoss = 10 * Math.log10(Math.max(0.05, Math.cos(steer)));
  // Teorik yaklaşık hüzme: 0.886 λ/(N d cosθ)
  const bwTheory = (0.886 / (st.N * st.d * Math.max(0.15, Math.cos(steer)))) * 180 / Math.PI;
  return { dB, peak, bw, sllRel, dCrit, gratingVisible, grating, gPeak, gAng, gain, scanLoss, bwTheory };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Faz dizisi ve hüzme laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-n', 'Eleman sayısı N', 4, 32, 1, 16, (v) => `${v} eleman`)}
      ${ctlSlider('r-d', 'Eleman aralığı d/λ', 0.3, 1.2, 0.01, 0.5, (v) => `${fmtNum(v, 2)} λ`)}
      ${ctlSlider('r-steer', 'Hüzme yönü θ₀', -60, 60, 1, 25, (v) => `${v > 0 ? '+' : ''}${v}°`)}
      ${ctlSeg('seg-taper', 'Ağırlıklandırma', [{ v: 'uniform', l: 'Düzgün' }, { v: 'hamming', l: 'Hamming' }, { v: 'taylor', l: 'Taylor benzeri' }], 'uniform', { wide: true })}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-bw', l: 'Hüzme genişliği θ₃dB' }, { id: 'ro-sll', l: 'En yüksek yan lob' }, { id: 'ro-gain', l: 'Dizi kazancı (tarama kaybıyla)' }, { id: 'ro-loss', l: 'Tarama kaybı' }, { id: 'ro-grating', l: 'Grating lob durumu', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { N: 16, d: 0.5, steerDeg: 25, taper: 'uniform' };
  bindRange(root, 'r-n', state, 'N', (v) => `${v} eleman`);
  bindRange(root, 'r-d', state, 'd', (v) => `${fmtNum(v, 2)} λ`);
  bindRange(root, 'r-steer', state, 'steerDeg', (v) => `${v > 0 ? '+' : ''}${v}°`);
  bindSeg(root, 'seg-taper', state, 'taper');

  const roCache = {};
  const ro = (id, txt) => { if (roCache[id] !== txt) { roCache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#f472b6', '#fdba74');
    const A = '#f472b6', B = '#fdba74', cy = '#5ad7e8', green = '#6ee7a8', amber = '#fbbf24', red = '#f87171', vi = '#a78bfa', dim = 'rgba(212,226,246,0.6)';
    const an = analyze(state);
    ro('ro-bw', `${fmtNum(an.bw, 1)}° (yaklaşık ${fmtNum(an.bwTheory, 1)}°)`);
    ro('ro-sll', `${fmtSigned(an.sllRel, 1)} dB`);
    ro('ro-gain', `${fmtNum(an.gain, 1)} dBi`);
    ro('ro-loss', `${fmtSigned(an.scanLoss, 2)} dB`);
    ro('ro-grating', an.gratingVisible ? `⚠ Grating lob${an.gAng !== null ? ' ~' + fmtNum(an.gAng, 0) + '°' : ''}` : 'Temiz ✓');

    // ================= SOL: dizi & dalga cepheleri =================
    const L = { x: 24, y: 18, w: 560, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'DİZİ & DALGA CEPHELERİ', L.x + 18, L.y + 24, { size: 10.6, family: 'mono', weight: 600, color: A, ls: 1.1 });
    // Diziyi dikey eksene yerleştir (bir doğrusal dizi gibi, hüzme sağa baksın): elemanlar y ekseninde
    const arrX = L.x + 96, arrY = L.y + 252, arrH = 310;
    const N = state.N;
    const spacingPx = Math.min(22, arrH / Math.max(N - 1, 1));
    const totalH = spacingPx * (N - 1);
    const y0 = arrY - totalH / 2;
    const steer = (state.steerDeg * Math.PI) / 180;
    // Yönlendirme: hedef yönü +x'ten saat yönünde aşağı? Ekranda sağa bakan hüzme açısı θ0 (yukarı pozitif)
    // Eleman fazı: n * 2π d sin(θ0) (ekran yukarı ekseni negatif)
    // Hüzme konisi
    const beamAng = steer;
    ctx.save(); ctx.translate(arrX, arrY); ctx.rotate(-beamAng);
    const bg = ctx.createLinearGradient(0, 0, 380, 0);
    bg.addColorStop(0, D.withAlpha(A, 0.26)); bg.addColorStop(0.55, D.withAlpha(A, 0.09)); bg.addColorStop(1, D.withAlpha(A, 0));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(380, -75); ctx.lineTo(380, 75); ctx.closePath(); ctx.fillStyle = bg; ctx.fill();
    ctx.strokeStyle = D.withAlpha(A, 0.38); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(380, -75); ctx.moveTo(0, 0); ctx.lineTo(380, 75); ctx.stroke();
    ctx.restore();
    // Grating lob varsa ikinci koni
    if (an.gratingVisible && an.gAng !== null) {
      ctx.save(); ctx.translate(arrX, arrY); ctx.rotate(-(an.gAng * Math.PI) / 180);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(360, -60); ctx.lineTo(360, 60); ctx.closePath(); ctx.fillStyle = D.withAlpha(red, 0.14); ctx.fill();
      ctx.strokeStyle = D.withAlpha(red, 0.7); ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
      D.tag(ctx, L.x + L.w - 18, L.y + 50, `grating lob ≈ ${fmtNum(an.gAng, 0)}°`, { color: '#1b0808', bg: red, size: 10.5, align: 'right', weight: 700 });
    }
    // Dalga cepheleri (dizi üzerinden yönlü ışıma)
    for (let k = 0; k < 5; k++) {
      const ph = D.mod(t * 0.35 + k / 5, 1);
      const dist = 30 + ph * 330;
      const cw = 78 + ph * 22;
      const nx = arrX + Math.cos(beamAng) * dist, ny = arrY - Math.sin(beamAng) * dist;
      D.line(ctx, nx + Math.sin(beamAng) * cw, ny + Math.cos(beamAng) * cw, nx - Math.sin(beamAng) * cw, ny - Math.cos(beamAng) * cw, { color: D.withAlpha(cy, (1 - ph) * 0.55), lw: 2.2 });
    }
    // Elemanlar ve faz işaretleri
    for (let n = 0; n < N; n++) {
      const ey = y0 + n * spacingPx;
      const dphi = (n * 2 * Math.PI * state.d * Math.sin(steer)) % (2 * Math.PI);
      const col = onColor(n, t, dphi, A, cy);
      D.glowDot(ctx, arrX, ey, 4.2, onColor(n, 0, dphi, A, '#7dd3fc'), 10, 1);
      D.line(ctx, arrX - 16, ey, arrX - 4, ey, { color: D.withAlpha(col, 0.8), lw: 2.4 });
      if (n < N - 1 && spacingPx >= 12) D.text(ctx, `${fmtSigned((dphi * 180) / Math.PI, 0)}°`, arrX - 24, ey + 3, { size: 8.2, family: 'mono', color: 'rgba(205,222,244,0.44)', align: 'right' });
    }
    D.line(ctx, arrX, y0 - 18, arrX, y0 + totalH + 18, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
    D.text(ctx, `N = ${N} · d = ${fmtNum(state.d, 2)}λ`, arrX, L.y + L.h - 42, { size: 11.5, family: 'mono', weight: 600, color: B, align: 'center' });
    D.text(ctx, `açıklık = ${fmtNum(N * state.d, 1)}λ`, arrX, L.y + L.h - 24, { size: 10.5, family: 'mono', color: dim, align: 'center' });
    // Faz kaydırıcı açıklaması
    D.text(ctx, 'Her elemana komşusundan β = 2π·d·sinθ₀ kadar faz farkı verilir;', L.x + 18, L.y + 56, { size: 10.5, family: 'body', color: 'rgba(212,226,246,0.62)', maxWidth: L.w - 36 });
    D.text(ctx, 'cepheler eğilir ve hüzme elektronik olarak döner.', L.x + 18, L.y + 74, { size: 10.5, family: 'body', color: 'rgba(212,226,246,0.62)' });

    // ================= SAĞ ÜST: polar desen =================
    const P = { x: 604, y: 18, w: 652, h: 300 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'DİZİ FAKTÖRÜ — POLAR DESEN (dB)', P.x + 18, P.y + 24, { size: 10.6, family: 'mono', weight: 600, color: cy, ls: 1.1 });
    // Polar çizim: merkez sol-alt; açı -90..+90 sağa bakan yarım daire (ekranda 0° sağ, ±90 yukarı/aşağı)
    const pcx = P.x + 60, pcy = P.y + 162, pR = 118;
    const map = (deg, rFrac) => { const r = (deg * Math.PI) / 180; return [pcx + Math.cos(r) * pR * rFrac, pcy + Math.sin(r) * pR * rFrac]; };
    // ızgara
    for (let rd = 1; rd <= 3; rd++) { ctx.beginPath(); ctx.arc(pcx, pcy, (pR * rd) / 3, -Math.PI / 2, Math.PI / 2); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1; ctx.stroke(); }
    [-90, -60, -30, 0, 30, 60, 90].forEach((deg) => { const [x2, y2] = map(deg, 1); D.line(ctx, pcx, pcy, x2, y2, { color: deg === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.07)', lw: 1 }); D.text(ctx, `${deg}°`, ...map(deg, 1.12), { size: 9.2, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'center' }); });
    // Desen eğrisi
    const rOf = (db) => D.clamp((db + 40) / 40, 0, 1);
    const pts = [];
    for (let i = 0; i <= 360; i++) { const deg = -90 + (180 * i) / 360; pts.push(map(deg, rOf(an.dB(deg)))); }
    ctx.save(); ctx.beginPath(); ctx.moveTo(pcx, pcy); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath();
    const g = ctx.createRadialGradient(pcx, pcy, 2, pcx, pcy, pR); g.addColorStop(0, D.withAlpha(cy, 0.25)); g.addColorStop(1, D.withAlpha(cy, 0.03)); ctx.fillStyle = g; ctx.fill();
    ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.strokeStyle = cy; ctx.lineWidth = 2.2; ctx.shadowColor = cy; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    // yönlendirme oku
    const [sx2, sy2] = map(state.steerDeg, 1);
    D.arrow(ctx, pcx, pcy, sx2, sy2, { color: D.withAlpha(B, 0.65), lw: 1.6, head: 7, dash: [4, 4] });
    // Sağ taraf: açıklama & dB ölçeği
    const lx = P.x + 248;
    D.text(ctx, 'Eksen: geniş kenardan (±90°) yönlendirilen açıya', lx, P.y + 58, { size: 10.6, family: 'mono', color: dim });
    D.text(ctx, 'İç halka = −40 dB, dış halka = 0 dB', lx, P.y + 76, { size: 10.6, family: 'mono', color: dim });
    // mini dB göstergeleri
    const gauges = [
      { l: 'Ana hüzme yönü', v: `${state.steerDeg > 0 ? '+' : ''}${state.steerDeg}°`, c: B },
      { l: 'θ₃dB', v: `${fmtNum(an.bw, 1)}°`, c: cy },
      { l: 'Yan lob', v: `${fmtSigned(an.sllRel, 1)} dB`, c: an.sllRel > -20 ? amber : green },
      { l: 'Grating koşulu', v: `d ≤ ${fmtNum(an.dCrit, 2)}λ`, c: an.grating ? red : green },
    ];
    gauges.forEach((gg, i) => {
      const yy = P.y + 108 + i * 42;
      D.panel(ctx, lx, yy, P.w - (lx - P.x) - 18, 34, { fill: 'rgba(7,13,24,0.6)', stroke: D.withAlpha(gg.c, 0.22), r: 9 });
      D.text(ctx, gg.l, lx + 12, yy + 22, { size: 11, family: 'mono', color: 'rgba(212,226,246,0.65)' });
      D.text(ctx, gg.v, lx + P.w - (lx - P.x) - 30, yy + 22, { size: 12, family: 'mono', weight: 700, color: gg.c, align: 'right' });
    });
    D.text(ctx, state.taper === 'uniform' ? 'Düzgün ağırlık: dar hüzme, yüksek yan lob (−13 dB)' : state.taper === 'hamming' ? 'Hamming: yan loblar −40 dB altı, hüzme ~1,4× geniş' : 'Taylor benzeri: dengeli yan lob, hafif genişleme', lx, P.y + P.h - 16, { size: 10.2, family: 'mono', color: dim });

    // ================= SAĞ ALT: karşılaştırma / formüller =================
    const C2 = { x: 604, y: 332, w: 652, h: 170 };
    D.panel(ctx, C2.x, C2.y, C2.w, C2.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'FORMÜLLER & ÖDÜNLEŞİMLER', C2.x + 18, C2.y + 24, { size: 10.6, family: 'mono', weight: 600, color: vi, ls: 1.1 });
    D.text(ctx, 'θ₃dB ≈ 0,886·λ / (N·d·cosθ₀)   ·   β = 2π·d·sinθ₀', C2.x + 18, C2.y + 54, { size: 15.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, 'Grating lob yok: d ≤ λ / (1 + |sinθ₀|)   ·   Tarama kaybı ≈ 10log(cosθ₀)', C2.x + 18, C2.y + 80, { size: 12, family: 'mono', color: 'rgba(222,235,250,0.78)' });
    D.line(ctx, C2.x + 18, C2.y + 96, C2.x + C2.w - 18, C2.y + 96, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const notes = [
      ['N ↑', 'Hüzme daralır, kazanç 10log N artar', '+ maliyet, ısı, kalibrasyon'],
      ['d ↑', 'Aynı N ile açıklık ve kazanç artar', 'd > λ/2 → grating lob riski'],
      ['Ağırlık', 'Yan loblar −30…−50 dB’ye iner', 'Ana hüzme genişler, kazanç düşer'],
    ];
    notes.forEach((row, i) => {
      const yy = C2.y + 120 + i * 17;
      D.text(ctx, row[0], C2.x + 18, yy, { size: 10.8, family: 'mono', weight: 700, color: B });
      D.text(ctx, row[1], C2.x + 72, yy, { size: 10.8, family: 'body', color: 'rgba(222,235,250,0.82)' });
      D.text(ctx, row[2], C2.x + C2.w - 18, yy, { size: 10.8, family: 'body', color: 'rgba(248,180,120,0.78)', align: 'right' });
    });
  }

  function onColor(n, t, dphi, A, cy) {
    const v = 0.5 + 0.5 * Math.cos(dphi - t * 0); return v > 0.5 ? A : cy;
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
