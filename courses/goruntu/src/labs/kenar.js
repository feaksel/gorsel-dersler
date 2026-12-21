// Lab 04 — Kenar Dedektörleri: Sobel, Canny, Laplastiyen, Hough
import * as D from '../engine/draw.js';
import * as I from './imgproc.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum,
} from './common.js';
import { SAMPLES, loadSampleRGBA } from './samples.js';

const SIZE = 256;

function syntheticScene(size = 256) {
  const g = new Float32Array(size * size);
  const rnd = I.mulberry32(42);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) g[y * size + x] = 62 + 20 * (x / size) + 14 * (y / size);
  const rect = (x0, y0, x1, y1, v) => { for (let y = Math.max(0, y0); y < Math.min(size, y1); y++) for (let x = Math.max(0, x0); x < Math.min(size, x1); x++) g[y * size + x] = v; };
  rect(30, 34, 118, 110, 196);
  // daire
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = x - 182, dy = y - 68;
    if (dx * dx + dy * dy < 35 * 35) g[y * size + x] = 228;
  }
  // üçgen
  for (let y = 132; y < 218; y++) for (let x = 0; x < size; x++) {
    const half = (y - 132) * 0.75;
    if (Math.abs(x - 96) < half) g[y * size + x] = 226;
  }
  // kalın dikey ve yatay çizgiler
  rect(170, 22, 180, 230, 30);
  rect(26, 120, 232, 127, 36);
  // eğik kalın çizgi (45°)
  for (let k = 0; k < 250; k++) {
    const x = 150 + k * 0.42, y = 222 - k * 0.55;
    for (let a = -3; a <= 3; a++) { const xx = Math.round(x + a), yy = Math.round(y); if (xx >= 0 && xx < size && yy >= 0 && yy < size) g[yy * size + xx] = 42; }
  }
  // hafif gürültü
  for (let i = 0; i < g.length; i++) g[i] = I.clamp255(g[i] + (rnd() - 0.5) * 18);
  return g;
}

export function render(root, meta, accent = '#f472b6', accent2 = '#7cc4ff') {
  const state = { sample: 'sentetik', method: 'canny', sigma: 1.2, low: 12, high: 36, hthr: 35, maxLines: 5 };
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-controls g-4">
      ${ctlSeg('seg-method', 'Kenar yöntemi', [{ v: 'sobel', l: 'Sobel' }, { v: 'canny', l: 'Canny' }, { v: 'laplacian', l: 'Laplastiyen' }, { v: 'hough', l: 'Hough çizgileri' }], 'canny', { wide: true })}
      ${ctlSeg('seg-sample', 'Görsel', [{ v: 'sentetik', l: 'Sentetik' }, ...SAMPLES.map((s) => ({ v: s.id, l: s.label.split(' ')[0] }))], 'sentetik')}
      ${ctlSlider('r-sigma', 'Gauss sigma (σ)', 0.5, 3, 0.1, 1.2, (v) => Number(v).toFixed(1))}
      ${ctlSlider('r-low', 'Canny düşük eşik', 0, 120, 2, 12, (v) => `${v}`)}
      ${ctlSlider('r-high', 'Canny yüksek eşik', 10, 240, 2, 36, (v) => `${v}`)}
      ${ctlSlider('r-hthr', 'Hough oy eşiği', 10, 200, 2, 35, (v) => `${v}`)}
      ${ctlSlider('r-lines', 'En fazla çizgi', 1, 10, 1, 5, (v) => `${v}`)}
    </div>
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Kenar dedektörü karşılaştırması ve Hough birikim uzayı"></canvas></div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-edge', l: 'Kenar piksel oranı', big: true }, { id: 'ro-sobel', l: 'Ort. gradyan' }, { id: 'ro-lines', l: 'Bulunan çizgi' },
        { id: 'ro-top', l: 'En güçlü çizgi (θ, ρ)' }, { id: 'ro-thr', l: 'Eşik oranı Tlow/Thigh' }, { id: 'ro-time', l: 'Hesap süresi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  let gray = null, result = null;
  let srcLabel = 'Sentetik sahne (256×256)';
  const grayToCv = (arr, w, h, map = null) => {
    const out = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      let r, g, b;
      if (map) [r, g, b] = map(arr[i], i);
      else { const v = I.clamp255(Math.round(arr[i])); r = g = b = v; }
      out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = 255;
    }
    return out;
  };
  const makeCv = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'); return { cv, cx }; };
  const inCv = makeCv(SIZE, SIZE), sobelCv = makeCv(SIZE, SIZE), resCv = makeCv(SIZE, SIZE), accCv = makeCv(180, 120);
  const putRgba = (c, rgba, w, h) => c.cx.putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);

  function recompute() {
    if (!gray) return;
    const t0 = performance.now();
    const w = SIZE, h = SIZE;
    const sob = I.sobelChannel(gray, w, h);
    let maxS = 1; for (let i = 0; i < sob.mag.length; i++) if (sob.mag[i] > maxS) maxS = sob.mag[i];
    const sobRgb = grayToCv(sob.mag, w, h, (v) => { const t = Math.min(1, v / 600); const c = Math.round(35 + 220 * Math.pow(t, 0.6)); return [c, Math.round(c * 0.82), c]; });
    putRgba(sobelCv, sobRgb, w, h);
    putRgba(inCv, grayToCv(gray, w, h), w, h);

    const can = I.cannyChannel(gray, w, h, { sigma: state.sigma, low: state.low, high: state.high });
    const hg = I.houghFromEdges(can.edges, w, h);
    const peaks = I.houghPeaks(hg, { threshold: state.hthr, maxLines: state.maxLines, minDist: 12 });
    // Hough birikim görüntüsü (180 × rhoCount'u 180×120'ye sıkıştır)
    const aw = 180, ah = 120;
    let maxAcc = 1;
    for (let t = 0; t < hg.thetaSteps; t++) for (let r = 0; r < hg.rhoCount; r++) { const v = hg.acc[t * hg.rhoCount + r]; if (v > maxAcc) maxAcc = v; }
    const accRgba = new Uint8ClampedArray(aw * ah * 4);
    for (let y = 0; y < ah; y++) {
      const r = Math.floor((y / ah) * hg.rhoCount);
      for (let x = 0; x < aw; x++) {
        const t = Math.floor((x / aw) * hg.thetaSteps);
        let v = 0;
        for (let rr = r; rr < Math.min(hg.rhoCount, r + 4); rr++) for (let tt = t; tt < Math.min(hg.thetaSteps, t + 1); tt++) v = Math.max(v, hg.acc[tt * hg.rhoCount + rr]);
        const u = Math.pow(v / maxAcc, 0.55);
        const i = (y * aw + x) * 4;
        accRgba[i] = Math.round(8 + 240 * u); accRgba[i + 1] = Math.round(14 + 130 * u); accRgba[i + 2] = Math.round(34 + 180 * Math.max(0, 1 - Math.abs(u - 0.45) * 2)); accRgba[i + 3] = 255;
      }
    }
    putRgba(accCv, accRgba, aw, ah);

    // Seçili yöntem görüntüsü
    let resLabel = '';
    if (state.method === 'sobel') {
      resLabel = 'Sobel gradyan büyüklüğü';
      putRgba(resCv, sobRgb, w, h);
    } else if (state.method === 'canny') {
      resLabel = 'Canny (maks. bastırma + histerezis)';
      const rgb = grayToCv(can.edges, w, h, (v) => (v ? [255, 142, 202] : [10, 15, 27]));
      putRgba(resCv, rgb, w, h);
    } else if (state.method === 'laplacian') {
      resLabel = 'Laplastiyen |∇²f|';
      const gk = I.gaussKernel(Math.max(3, 2 * Math.ceil(2.5 * state.sigma) + 1), state.sigma);
      const sm = I.convolveChannel(gray, w, h, gk, Math.round(Math.sqrt(gk.length)), { padding: 'replicate' });
      const lap = I.convolveChannel(sm, w, h, [0, 1, 0, 1, -4, 1, 0, 1, 0], 3, { padding: 'replicate', offset: 128 });
      const rgb = grayToCv(lap, w, h, (v, i) => { const base = sm[i]; const c = I.clamp255(Math.round(Math.abs(v - 128) * 1.5)); return [I.clamp255(base * 0.35 + c * 0.8), c * 0.7, I.clamp255(base * 0.35 + c * 0.9 + 18)]; });
      putRgba(resCv, rgb, w, h);
    } else {
      resLabel = 'Hough doğruları (Canny kenarları)';
      const rgb = grayToCv(gray, w, h, (v) => [v * 0.38, v * 0.38, v * 0.44 + 8]);
      putRgba(resCv, rgb, w, h);
    }
    let edgeCount = 0;
    for (let i = 0; i < can.edges.length; i++) edgeCount += can.edges[i];
    const meanSob = sob.mag.reduce((a, b) => a + b, 0) / sob.mag.length;
    const ms = performance.now() - t0;
    result = { can, hg, peaks, edgeCount, meanSob, ms, resLabel, maxS };
    setRO(root, 'ro-edge', `%${fmtNum((edgeCount / (w * h)) * 100, 2)}`);
    setRO(root, 'ro-sobel', fmtNum(meanSob, 1));
    setRO(root, 'ro-lines', `${peaks.length}`);
    if (peaks.length) {
      const p = peaks[0];
      setRO(root, 'ro-top', `${fmtNum((p.theta * 180) / Math.PI, 0)}°, ρ ${fmtNum(p.rho, 1)} px (${p.votes} oy)`);
    } else setRO(root, 'ro-top', '— (eşiği düşürün)');
    setRO(root, 'ro-thr', `${state.low} / ${state.high} = ${fmtNum(state.low / Math.max(1, state.high), 2)}`);
    setRO(root, 'ro-time', `${fmtNum(ms, 1)} ms`);
  }

  const loadSource = async () => {
    if (state.sample === 'sentetik') {
      gray = syntheticScene(SIZE); srcLabel = 'Sentetik sahne (256×256)';
      recompute(); return;
    }
    srcLabel = SAMPLES.find((s) => s.id === state.sample)?.label || state.sample;
    try {
      const rgba = await loadSampleRGBA(state.sample, SIZE);
      gray = I.rgbToGray(rgba.data, SIZE, SIZE);
      recompute();
    } catch (err) { console.warn(err); }
  };

  bindSeg(root, 'seg-method', state, 'method', recompute);
  bindSeg(root, 'seg-sample', state, 'sample', () => loadSource());
  bindRange(root, 'r-sigma', state, 'sigma', (v) => Number(v).toFixed(1), recompute);
  bindRange(root, 'r-low', state, 'low', (v) => `${v}`, recompute);
  bindRange(root, 'r-high', state, 'high', (v) => `${v}`, recompute);
  bindRange(root, 'r-hthr', state, 'hthr', (v) => `${v}`, recompute);
  bindRange(root, 'r-lines', state, 'maxLines', (v) => `${v}`, recompute);

  const lineColors = ['#f472b6', '#7cc4ff', '#6ee7a8', '#fbbf24', '#a78bfa', '#ff8f6b', '#5eead4', '#f9a8d4', '#93c5fd', '#fde68a'];

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const a = accent, b = accent2, amber = '#fbbf24';
    D.text(ctx, 'KENAR DEDEKTÖRLERİ', 28, 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.6 });
    D.text(ctx, srcLabel, 28, 50, { size: 13.5, family: 'body', weight: 600, color: 'rgba(226,236,250,0.82)' });
    D.text(ctx, '|∇f| = √(Gx² + Gy²) · α = atan2(Gy, Gx)', 1252, 32, { size: 14, family: 'mono', color: 'rgba(226,236,250,0.78)', align: 'right' });
    D.text(ctx, `σ ${Number(state.sigma).toFixed(1)} · Tlow ${state.low} · Thigh ${state.high} · Hough oy ≥ ${state.hthr}`, 1252, 52, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });

    const panels = [
      { x: 24, title: 'GİRİŞ', sub: 'gri · 256²' },
      { x: 272, title: 'SOBEL', sub: 'gradyan referansı' },
      { x: 520, title: state.method === 'hough' ? 'HOUGH ÇİZGİLERİ' : state.method === 'canny' ? 'CANNY' : state.method === 'sobel' ? 'SOBEL ÇIKIŞI' : 'LAPLASTİYEN', sub: state.method === 'sobel' ? 'ölçekli' : state.method === 'hough' ? 'üst üste' : 'seçili yöntem' },
      { x: 768, title: 'HOUGH UZAYI', sub: 'θ 0–180° × ρ' },
    ];
    panels.forEach((p) => {
      D.panel(ctx, p.x, 74, 236, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
      D.text(ctx, p.title, p.x + 14, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });
      D.text(ctx, p.sub, p.x + 222, 98, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
    });
    D.panel(ctx, 1016, 74, 240, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'ÇİZGİ DENKLEMİ', 1030, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });

    if (gray && result) {
      const iy = 106, isz = 200;
      [[inCv, 42], [sobelCv, 290], [resCv, 538]].forEach(([cv, x]) => {
        ctx.save(); D.roundRect(ctx, x, iy, isz, isz, 8); ctx.clip(); ctx.drawImage(cv.cv, x, iy, isz, isz); ctx.restore();
        D.roundRect(ctx, x, iy, isz, isz, 8); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
      });
      // Hough modunda çizgileri resCv üzerine çiz
      if (state.method === 'hough') {
        const scale = isz / SIZE;
        ctx.save();
        D.roundRect(ctx, 538, iy, isz, isz, 8); ctx.clip();
        result.peaks.forEach((p, idx) => {
          const col = lineColors[idx % lineColors.length];
          const ct = Math.cos(p.theta), st = Math.sin(p.theta);
          const x0 = p.rho * ct, y0 = p.rho * st;
          const dx = -st, dy = ct;
          const L = 200;
          const ax = 538 + (x0 - dx * L) * scale, ay = iy + (y0 - dy * L) * scale;
          const bx = 538 + (x0 + dx * L) * scale, by = iy + (y0 + dy * L) * scale;
          ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = idx === 0 ? 2.4 : 1.7; ctx.globalAlpha = 0.95; ctx.shadowColor = col; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.restore();
          if (idx < 3) D.tag(ctx, 546 + idx * 0, iy + 16 + idx * 22, `θ=${fmtNum((p.theta * 180) / Math.PI, 0)}° ρ=${fmtNum(p.rho, 0)}`, { color: '#081018', bg: col, size: 9, weight: 700, padX: 5, padY: 3, r: 5 });
        });
        ctx.restore();
      }
      // Canny modunda Canny eşiklerini gösteren canlı vurgu
      const hy = 106;
      // Hough birikim uzayı
      ctx.save(); D.roundRect(ctx, 786, hy, isz, isz, 8); ctx.clip();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(accCv.cv, 786, hy, isz, isz);
      ctx.restore();
      D.roundRect(ctx, 786, hy, isz, isz, 8); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
      // Birikim uzayında tepe işaretleri
      const { hg } = result;
      result.peaks.forEach((p, idx) => {
        const px = 786 + (p.t / hg.thetaSteps) * isz;
        const py = hy + ((p.rho + hg.rhoOffset) / (2 * hg.diag)) * isz;
        const col = lineColors[idx % lineColors.length];
        D.circle(ctx, px, py, 4.2, { stroke: col, lw: 1.6 });
        D.glowDot(ctx, px, py, 1.8, col, 6, 0.9);
      });
      D.text(ctx, 'θ →', 1006, hy + isz + 2, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
      D.text(ctx, 'ρ', 782, hy + 10, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
      // Hareketli tarama çizgisi (birikim uzayında θ taraması)
      const scanX = 786 + ((Math.sin(t * 0.45) * 0.5 + 0.5) * isz);
      D.line(ctx, scanX, hy, scanX, hy + isz, { color: D.withAlpha(amber, 0.55), lw: 1.2, dash: [4, 4] });

      // Sağ panel: denklem + canlı eşik oranı
      D.text(ctx, 'x cosθ + y sinθ = ρ', 1030, 136, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
      D.paragraph(ctx, 'Her kenar pikseli tüm θ açıları için bir ρ oyu verir. Aynı doğru üzerindeki pikseller parametre uzayında tek noktada birikir; en yüksek tepeler doğruları verir.', 1030, 166, 212, { size: 11.8, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.48, maxLines: 5 });
      D.tag(ctx, 1030, 268, `KENAR %${fmtNum((result.edgeCount / (SIZE * SIZE)) * 100, 2)}`, { color: amber, bg: D.withAlpha(amber, 0.1), border: D.withAlpha(amber, 0.3), size: 10.5, upper: true, ls: 0.5 });
      D.tag(ctx, 1030, 296, `ÇİZGİ ${result.peaks.length}`, { color: b, bg: D.withAlpha(b, 0.1), border: D.withAlpha(b, 0.3), size: 10.5, upper: true, ls: 0.5 });

      // Alt bilgi paneli
      D.panel(ctx, 24, 326, 1232, 178, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
      D.text(ctx, 'CANNY ARDIŞIK DÜZENİ', 44, 354, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.5 });
      const steps = [
        ['1 · Gauss yumuşatma', `σ = ${Number(state.sigma).toFixed(1)} → gürültü bastırılır`],
        ['2 · Gradyan', 'Sobel Gx, Gy → büyüklük ve yön'],
        ['3 · Maks. olmayan bastırma', 'gradyan yönünde yerel tepe → 1 px incelik'],
        ['4 · Histerezis', `Tlow=${state.low}, Thigh=${state.high} → güçlüye bağlı zayıflar kalır`],
      ];
      steps.forEach(([h, txt], idx) => {
        const bx = 44 + idx * 300;
        D.roundRect(ctx, bx, 370, 284, 70, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
        D.text(ctx, h, bx + 12, 392, { size: 11.5, family: 'mono', weight: 600, color: idx === 3 ? amber : b });
        D.text(ctx, txt, bx + 12, 420, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.7)', maxWidth: 260 });
      });
      D.text(ctx, 'İpucu: düşük eşiği yükseltmek kenarları koparır; σ büyütmek gürültüyü azaltır ama ince ayrıntıları siler. Hough’ta eşiği düşürmek sahte çizgilerin sayısını artırır.', 44, 474, { size: 11.5, family: 'mono', color: 'rgba(196,216,242,0.56)' });
    }
  }

  loadSource();
  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
