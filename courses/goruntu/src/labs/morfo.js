// Lab 05 — Morfoloji & Segmentasyon: erozyon/genişleme, açma/kapama, Otsu, watershed
import * as D from '../engine/draw.js';
import * as I from './imgproc.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum,
} from './common.js';
import { SAMPLES, loadSampleRGBA } from './samples.js';

const N = 128;

export function render(root, meta, accent = '#f472b6', accent2 = '#7cc4ff') {
  const state = {
    mode: 'morfo', source: 'hucre', op: 'open', se: 'square3', specks: 12,
    marker: 'on', minDist: 7, otsuMode: 'auto', manualT: 128, sigma: 0.8,
  };
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-controls g-4">
      ${ctlSeg('seg-mode', 'Çalışma modu', [{ v: 'morfo', l: 'Morfoloji' }, { v: 'otsu', l: 'Otsu eşikleme' }, { v: 'wavet', l: 'Watershed' }], 'morfo', { wide: true })}
      ${ctlSeg('seg-source', 'Görsel', [{ v: 'hucre', l: 'Hücre sentetiği' }, { v: 'delta', l: 'Lena Deltası' }, { v: 'earth', l: 'Dünya' }], 'hucre')}
      ${ctlSeg('seg-op', 'Morfolojik operatör', [
        { v: 'erode', l: 'Erozyon' }, { v: 'dilate', l: 'Genişleme' }, { v: 'open', l: 'Açma' }, { v: 'close', l: 'Kapama' }, { v: 'skeleton', l: 'İskelet' }, { v: 'gradient', l: 'Gradyan' },
      ], 'open', { wide: true })}
      ${ctlSeg('seg-se', 'Yapı elemanı', [{ v: 'square3', l: 'Kare 3×3' }, { v: 'disk5', l: 'Disk 5×5' }, { v: 'cross3', l: 'Çarpı 3×3' }, { v: 'square5', l: 'Kare 5×5' }], 'square3')}
      ${ctlSlider('r-specks', 'Gürültü lekesi (sentetik)', 0, 40, 1, 12, (v) => `${v} adet`)}
      ${ctlSlider('r-sigma', 'Ön bulanıklık σ (Otsu)', 0, 3, 0.2, 0.8, (v) => Number(v).toFixed(1))}
      ${ctlSeg('seg-otsu', 'Eşik seçimi', [{ v: 'auto', l: 'Otsu otomatik' }, { v: 'manual', l: 'Manuel' }], 'auto')}
      ${ctlSlider('r-manual', 'Manuel eşik T', 1, 254, 1, 128, (v) => `${v}`)}
      ${ctlSeg('seg-marker', 'Watershed işaretçi', [{ v: 'on', l: 'Uzaklık maksimumları' }, { v: 'off', l: 'Yok (aşırı bölütleme)' }], 'on', { wide: true })}
      ${ctlSlider('r-mindist', 'Min. işaretçi mesafesi', 3, 16, 1, 7, (v) => `${v} px`)}
    </div>
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Morfoloji, Otsu eşikleme ve watershed sonuçları"></canvas></div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-info', l: 'Etkin işlem', big: true }, { id: 'ro-otsu', l: 'Otsu eşiği T' }, { id: 'ro-var', l: 'Sınıflar arası varyans' },
        { id: 'ro-fore', l: 'Ön plan oranı' }, { id: 'ro-comp', l: 'Bileşen / bölge' }, { id: 'ro-time', l: 'Hesap süresi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  let gray = null, result = null, sampleCache = {};
  let srcLabel = 'Hücre sentetiği (128×128)';
  const cvIn = mk(N), cvRes = mk(N), cvAux = mk(N), cvAux2 = mk(N);
  function mk(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); return { cv: c, cx: x, put(rgba) { x.putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0); } }; }
  const RGBA = (w, h) => new Uint8ClampedArray(w * h * 4);
  const setPx = (buf, i, r, g, b) => { buf[i * 4] = r; buf[i * 4 + 1] = g; buf[i * 4 + 2] = b; buf[i * 4 + 3] = 255; };
  const grayRgba = (g) => { const o = RGBA(N, N); for (let i = 0; i < N * N; i++) { const v = I.clamp255(Math.round(g[i])); setPx(o, i, v, v, v); } return o; };
  const maskRgba = (m, col = [244, 114, 182]) => { const o = RGBA(N, N); for (let i = 0; i < N * N; i++) { if (m[i]) setPx(o, i, col[0], col[1], col[2]); else setPx(o, i, 9, 14, 26); } return o; };

  const getSE = () => {
    if (state.se === 'square3') return I.makeSE('square', 3);
    if (state.se === 'disk5') return I.makeSE('disk', 5);
    if (state.se === 'cross3') return I.makeSE('cross', 3);
    return I.makeSE('square', 5);
  };

  const heat = (v) => {
    v = Math.max(0, Math.min(1, v));
    if (v < 0.5) { const k = v / 0.5; return [Math.round(8 + 40 * k), Math.round(14 + 110 * k), Math.round(34 + 170 * k)]; }
    const k = (v - 0.5) / 0.5;
    return [Math.round(48 + 200 * k), Math.round(124 + 60 * k), Math.round(204 + 40 * k)];
  };

  function recompute() {
    if (!gray) return;
    const t0 = performance.now();
    const w = N, h = N;
    // Kaynak gri görüntü ve Otsu
    const sigma = state.sigma;
    const smoothed = sigma > 0.05
      ? I.convolveChannel(gray, w, h, I.gaussKernel(Math.max(3, 2 * Math.ceil(2.5 * sigma) + 1), sigma), Math.max(3, 2 * Math.ceil(2.5 * sigma) + 1), { padding: 'replicate' })
      : gray;
    const hist = I.histogram(smoothed, 256);
    const otsu = I.otsuFromHist(hist, w * h);
    const T = state.otsuMode === 'manual' ? state.manualT : otsu.threshold;
    const mask = new Uint8Array(w * h);
    let fore = 0;
    for (let i = 0; i < w * h; i++) { if (smoothed[i] > T) { mask[i] = 1; fore++; } }
    // Otsu histogram görüntüsü (128×128 için 256 kova → 120×110)
    const histRgba = RGBA(N, N);
    const hW = 120, hH = 96, hX = 4, hY = 24;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) setPx(histRgba, y * N + x, 7, 12, 23);
    let hMax = 1; for (let k = 0; k < 256; k++) if (hist[k] > hMax) hMax = hist[k];
    for (let x = 0; x < hW; x++) {
      const k = Math.floor((x / hW) * 256);
      const bh = Math.round((hist[k] / hMax) * hH);
      for (let y = 0; y < bh; y++) {
        const yy = hY + hH - y;
        const cls = k <= T;
        const col = cls ? [244, 114, 182] : [124, 196, 255];
        for (let dx = 0; dx < 1; dx++) setPx(histRgba, yy * N + hX + x, col[0] * 0.8, col[1] * 0.8, col[2] * 0.8);
      }
    }
    const tX = hX + Math.round((T / 256) * hW);
    for (let y = hY - 6; y <= hY + hH + 4; y++) setPx(histRgba, y * N + Math.max(0, Math.min(N - 1, tX)), 251, 191, 36);
    cvAux.put(histRgba);

    // Moda özel hesaplar
    let labels = null, boundary = null, markers = [], dist = null, se = getSE();
    const baseMask = mask;
    if (state.mode === 'morfo') {
      let outMask;
      if (state.op === 'erode') outMask = I.erodeMask(baseMask, w, h, se);
      else if (state.op === 'dilate') outMask = I.dilateMask(baseMask, w, h, se);
      else if (state.op === 'open') outMask = I.morphOpen(baseMask, w, h, se);
      else if (state.op === 'close') outMask = I.morphClose(baseMask, w, h, se);
      else if (state.op === 'gradient') outMask = I.morphGradient(baseMask, w, h, se);
      else outMask = I.skeletonMask(baseMask, w, h);
      const ccIn = I.labelComponents(baseMask, w, h, true);
      const ccOut = I.labelComponents(outMask, w, h, true);
      // Fark haritası: korunan beyaz-gri, silinen kırmızı, eklenen yeşil
      const diff = RGBA(N, N);
      let removed = 0, added = 0;
      for (let i = 0; i < N * N; i++) {
        if (baseMask[i] && !outMask[i]) { setPx(diff, i, 251, 113, 133); removed++; }
        else if (!baseMask[i] && outMask[i]) { setPx(diff, i, 110, 231, 168); added++; }
        else if (outMask[i]) setPx(diff, i, 238, 228, 244);
        else setPx(diff, i, 8, 12, 22);
      }
      result = { T, otsu, fore, histRgba, outMask, labels: null, boundary: null, markers, dist, removed, added, ccIn, ccOut, ms: 0, opName: state.op, outRgba: diff };
      setRO(root, 'ro-info', { erode: 'Erozyon', dilate: 'Genişleme', open: 'Açma', close: 'Kapama', skeleton: 'İskelet', gradient: 'Morfolojik gradyan' }[state.op]);
      setRO(root, 'ro-comp', `${ccIn.count} → ${ccOut.count} bileşen`);
      result.diffRgba = diff;
    } else if (state.mode === 'otsu') {
      result = { T, otsu, fore, histRgba, outMask: baseMask, labels: null, boundary: null, markers, dist, ms: 0, opName: 'Otsu' };
      setRO(root, 'ro-info', state.otsuMode === 'manual' ? `Manuel T = ${T}` : `Otsu T = ${T}`);
      const cc = I.labelComponents(baseMask, w, h, true);
      setRO(root, 'ro-comp', `${cc.count} bileşen`);
    } else {
      // Watershed modu
      dist = I.distanceTransform(baseMask, w, h);
      let maxD = 1; for (let i = 0; i < dist.length; i++) if (dist[i] > maxD) maxD = dist[i];
      if (state.marker === 'on') {
        markers = I.localMaximaInMask(dist, baseMask, w, h, state.minDist, 1.8);
      } else {
        // işaretçisiz: düşük eşikli tüm yerel tepeler → aşırı bölütleme
        markers = I.localMaximaInMask(dist, baseMask, w, h, 2, 1.0);
      }
      markers = markers.map((m, i) => ({ x: m.x, y: m.y, id: i + 1, v: m.v }));
      const ws = I.watershed(smoothed, baseMask, w, h, markers);
      labels = ws.labels; boundary = ws.boundary;
      // Etiket renklendirme
      const labRgba = RGBA(N, N);
      const regionColors = (id) => {
        const hue = (id * 137.508) % 360;
        const c = 0.58, l = 0.52 + (id % 3) * 0.07;
        const k = (n) => (n + hue / 30) % 12;
        const a = c * Math.min(l, 1 - l);
        const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
        return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
      };
      for (let i = 0; i < N * N; i++) {
        if (!baseMask[i]) { setPx(labRgba, i, 8, 12, 21); continue; }
        if (labels[i] > 0) { const [r, g, b] = regionColors(labels[i]); if (boundary[i]) setPx(labRgba, i, 255, 240, 250); else setPx(labRgba, i, r, g, b); }
        else setPx(labRgba, i, 30, 36, 52);
      }
      const distRgba = RGBA(N, N);
      for (let i = 0; i < N * N; i++) {
        if (!baseMask[i]) setPx(distRgba, i, 7, 12, 23);
        else { const [r, g, b] = heat(dist[i] / maxD); setPx(distRgba, i, r, g, b); }
      }
      cvAux.put(distRgba);
      result = { T, otsu, fore, histRgba, outMask: baseMask, labels, boundary, markers, dist, ms: 0, opName: 'Watershed', labRgba, maxD };
      setRO(root, 'ro-info', `Watershed · ${state.marker === 'on' ? 'işaretçili' : 'işaretçisiz'}`);
      setRO(root, 'ro-comp', `${markers.length} işaretçi → ${ws.regionCount} bölge`);
    }
    result.ms = performance.now() - t0;
    setRO(root, 'ro-otsu', `${T}`);
    setRO(root, 'ro-var', fmtNum(otsu.variance, 1));
    setRO(root, 'ro-fore', `%${fmtNum((fore / (w * h)) * 100, 1)}`);
    setRO(root, 'ro-time', `${fmtNum(result.ms, 1)} ms`);
  }

  const loadSource = async () => {
    if (state.source === 'hucre') {
      gray = I.syntheticCells(N, N, { specks: state.specks, holes: 5, touching: true, seed: 7 });
      srcLabel = 'Hücre sentetiği (128×128)'; recompute(); return;
    }
    srcLabel = SAMPLES.find((s) => s.id === state.source)?.label || state.source;
    try {
      if (!sampleCache[state.source]) sampleCache[state.source] = I.rgbToGray((await loadSampleRGBA(state.source, N)).data, N, N);
      gray = sampleCache[state.source]; recompute();
    } catch (err) { console.warn(err); }
  };

  bindSeg(root, 'seg-mode', state, 'mode', recompute);
  bindSeg(root, 'seg-source', state, 'source', () => loadSource());
  bindSeg(root, 'seg-op', state, 'op', recompute);
  bindSeg(root, 'seg-se', state, 'se', recompute);
  bindRange(root, 'r-specks', state, 'specks', (v) => `${v} adet`, () => { if (state.source === 'hucre') loadSource(); });
  bindRange(root, 'r-sigma', state, 'sigma', (v) => Number(v).toFixed(1), recompute);
  bindSeg(root, 'seg-otsu', state, 'otsuMode', recompute);
  bindRange(root, 'r-manual', state, 'manualT', (v) => `${v}`, recompute);
  bindSeg(root, 'seg-marker', state, 'marker', recompute);
  bindRange(root, 'r-mindist', state, 'minDist', (v) => `${v} px`, recompute);

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const a = accent, b = accent2, amber = '#fbbf24';
    D.text(ctx, 'MORFOLOJİ & SEGMENTASYON', 28, 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.6 });
    D.text(ctx, srcLabel, 28, 50, { size: 13.5, family: 'body', weight: 600, color: 'rgba(226,236,250,0.82)' });
    D.text(ctx, state.mode === 'morfo' ? 'A ∘ B = (A ⊖ B) ⊕ B  ·  A • B = (A ⊕ B) ⊖ B' : state.mode === 'otsu' ? 'σ_B²(t) = ω₀ω₁(μ₀ − μ₁)² → maks' : 'işaretçiler ↓  →  taşırma  →  havza sınırları', 1252, 32, { size: 13.5, family: 'mono', color: 'rgba(226,236,250,0.78)', align: 'right' });
    D.text(ctx, `T = ${result ? result.T : '—'} · ön plan %${result ? fmtNum((result.fore / (N * N)) * 100, 1) : '—'} · SE: ${state.se}`, 1252, 52, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });

    const titles = state.mode === 'morfo'
      ? ['GİRİŞ', 'YAPI ELEMANI', 'SONUÇ', 'FARK']
      : state.mode === 'otsu'
        ? ['GİRİŞ', 'HİSTOGRAM', 'İKİLİ MASKE', 'SINIR']
        : ['MASKE', 'MESAFE', 'BÖLGELER', 'İŞARETÇİLER'];
    const subs = state.mode === 'morfo'
      ? ['ikili maske', `${state.se}`, { erode: 'erozyon', dilate: 'genişleme', open: 'açma', close: 'kapama', skeleton: 'Zhang–Suen', gradient: 'gradyant' }[state.op], 'silinen/eklenen']
      : state.mode === 'otsu'
        ? ['σ yumuşatma', state.otsuMode === 'manual' ? 'manuel T' : 'Otsu', `f > ${result ? result.T : '—'}`, 'girişe göre']
        : ['eşik', 'şamfer', state.marker === 'on' ? 'işaretçili' : 'işaretçisiz', `${result ? result.markers.length : 0} işaretçi`];
    [24, 272, 520, 768].forEach((x, i) => {
      D.panel(ctx, x, 74, 236, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
      D.text(ctx, titles[i], x + 14, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });
      D.text(ctx, subs[i], x + 222, 98, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
    });
    D.panel(ctx, 1016, 74, 240, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'ÖLÇÜMLER', 1030, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });

    if (gray && result) {
      const iy = 106, isz = 200, sc = isz / N;
      // Panel 1: giriş
      cvIn.put(state.mode === 'morfo' || state.mode === 'wavet' ? grayRgba(gray) : grayRgba(gray));
      if (state.mode === 'morfo') cvAux.put(maskRgba(result.outMask));
      if (state.mode === 'otsu') cvAux.put(maskRgba(result.outMask));
      if (state.mode === 'wavet') { /* cvAux zaten uzaklık haritası */ }
      cvRes.put(state.mode === 'wavet' ? result.labRgba : (state.mode === 'morfo' ? result.diffRgba : maskRgba(result.outMask)));

      const drawImg = (cv, x, y, sz) => {
        ctx.save(); D.roundRect(ctx, x, y, sz, sz, 8); ctx.clip();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(cv, x, y, sz, sz);
        ctx.restore();
        D.roundRect(ctx, x, y, sz, sz, 8); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
      };
      drawImg(cvIn.cv, 42, iy, isz);
      if (state.mode === 'morfo') {
        // Panel 2: yapı elemanı görseli
        cvAux.put(maskRgba(new Uint8Array(N * N).fill(0)));
        drawImg(cvAux.cv, 290, iy, isz);
        const se = getSE();
        const maxR = Math.max(...se.map(([x, y]) => Math.max(Math.abs(x), Math.abs(y))));
        const cell = 26, cx0 = 290 + isz / 2, cy0 = iy + isz / 2;
        for (let y = -maxR; y <= maxR; y++) for (let x = -maxR; x <= maxR; x++) {
          const on = se.some(([sx, sy]) => sx === x && sy === y);
          const rx = cx0 + x * cell - cell / 2 + 1, ry = cy0 + y * cell - cell / 2 + 1;
          D.roundRect(ctx, rx, ry, cell - 2, cell - 2, 5);
          ctx.fillStyle = on ? D.withAlpha(x === 0 && y === 0 ? amber : a, x === 0 && y === 0 ? 0.92 : 0.7) : 'rgba(255,255,255,0.03)'; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
        }
        D.text(ctx, `SE: ${se.length} piksel`, 290 + isz / 2, iy + isz - 12, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.7)', align: 'center' });
      } else {
        drawImg(cvAux.cv, 290, iy, isz);
      }
      drawImg(cvRes.cv, 538, iy, isz);

      // Panel 4: moda göre
      if (state.mode === 'morfo') {
        // sonuç maskesini tekrar koyu zeminle + kaynak sınırını ince çiz
        cvAux2.put(maskRgba(result.outMask, [236, 228, 245]));
        drawImg(cvAux2.cv, 786, iy, isz);
        // hareketli tarama çizgisi
        const sx = 786 + ((Math.sin(t * 0.5) * 0.5 + 0.5) * isz);
        D.line(ctx, sx, iy, sx, iy + isz, { color: D.withAlpha(amber, 0.45), lw: 1.2, dash: [4, 4] });
      } else if (state.mode === 'otsu') {
        const overlay = RGBA(N, N);
        for (let i = 0; i < N * N; i++) { const g = I.clamp255(Math.round(gray[i] * 0.55)); setPx(overlay, i, g, g, g); }
        for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
          const i = y * N + x;
          if (result.outMask[i] && (!result.outMask[i - 1] || !result.outMask[i + 1] || !result.outMask[i - N] || !result.outMask[i + N])) setPx(overlay, i, 255, 130, 195);
        }
        cvAux2.put(overlay); drawImg(cvAux2.cv, 786, iy, isz);
      } else {
        const ov = RGBA(N, N);
        for (let i = 0; i < N * N; i++) { const [r, g, bb] = [result.labRgba[i * 4], result.labRgba[i * 4 + 1], result.labRgba[i * 4 + 2]]; setPx(ov, i, r * 0.75, g * 0.75, bb * 0.75); }
        result.markers.forEach((m) => {
          for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
            if (Math.abs(dx) + Math.abs(dy) > 4) continue;
            const x = m.x + dx, y = m.y + dy;
            if (x >= 0 && y >= 0 && x < N && y < N) setPx(ov, y * N + x, 251, 191, 36);
          }
        });
        cvAux2.put(ov); drawImg(cvAux2.cv, 786, iy, isz);
      }

      // Sağ panel: özet ve mini göstergeler
      const RX = 1030, RY = 120;
      const rows = state.mode === 'morfo' ? [
        ['Operatör', { erode: 'Erozyon', dilate: 'Genişleme', open: 'Açma', close: 'Kapama', skeleton: 'İskelet', gradient: 'Gradyan' }[state.op]],
        ['Giriş bileşeni', `${result.ccIn.count}`],
        ['Çıkış bileşeni', `${result.ccOut.count}`],
        ['Silinen piksel', `${result.removed}`],
        ['Eklenen piksel', `${result.added}`],
        ['Yapı elemanı', `${getSE().length} px`],
      ] : state.mode === 'otsu' ? [
        ['Otsu eşiği', `${result.otsu.threshold}`],
        ['Seçilen T', `${result.T}`],
        ['Sınıflar arası varyans', fmtNum(result.otsu.variance, 1)],
        ['ω₀ (koyu sınıf)', fmtNum(result.otsu.omega0, 3)],
        ['μ₀ → μ₁', `${fmtNum(result.otsu.mu0, 1)} → ${fmtNum(result.otsu.mu1, 1)}`],
        ['Ön plan', `%${fmtNum((result.fore / (N * N)) * 100, 1)}`],
      ] : [
        ['İşaretçi', `${result.markers.length}`],
        ['Bölge sayısı', `${new Set(Array.from(result.labels).filter((v) => v > 0)).size}`],
        ['Maks. uzaklık', `${fmtNum(result.maxD, 1)} px`],
        ['Min. işaretçi aralığı', state.marker === 'on' ? `${state.minDist} px` : 'kapalı'],
        ['Tohumlama', state.marker === 'on' ? 'uzaklık maksimumları' : 'tüm yerel tepeler'],
        ['Ön plan', `%${fmtNum((result.fore / (N * N)) * 100, 1)}`],
      ];
      rows.forEach(([l, v], idx) => {
        D.text(ctx, l, RX, RY + idx * 29, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.5 });
        D.text(ctx, String(v), RX + 212, RY + idx * 29, { size: 13, family: 'mono', weight: 600, color: idx === 0 ? amber : '#f2f6fc', align: 'right' });
      });

      // Alt bilgi paneli
      D.panel(ctx, 24, 326, 1232, 178, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
      D.text(ctx, state.mode === 'morfo' ? 'MORFOLOJİK OPERATÖRLER NE YAPAR?' : state.mode === 'otsu' ? 'OTSU EŞİKLEME' : 'İŞARETÇİ TABANLI WATERSHED', 44, 354, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.5 });
      const txt = state.mode === 'morfo'
        ? [
          'Erozyon: yapı elemanı tamamen nesnenin içine düşmedikçe merkezi siler → nesneler küçülür, ince köprüler ve küçük adacıklar kaybolur. Genişleme bunun tersidir: nesne büyür, delikler kapanır.',
          'Açma (önce erozyon, sonra genişleme) parlak gürültü lekelerini silerken büyük nesnelerin boyutunu korur. Kapama (önce genişleme, sonra erozyon) iç delikleri doldurur. İskelet, nesneyi 1 piksel kalınlığında orta çizgiye indirger.',
          'Fark haritasında kırmızı = operatörün sildiği pikseller, yeşil = eklediği pikseller. Gürültü lekesi sayacını artırıp açmanın adacıkları nasıl temizlediğini izleyin.',
        ]
        : state.mode === 'otsu'
          ? [
            'Otsu yöntemi tüm eşik adaylarını dener ve sınıflar arası varyansı σ_B² = ω₀ω₁(μ₀−μ₁)² en büyük yapan T’yi seçer. Histogramdaki iki tepe arasındaki vadiye oturur.',
            'Sınıflar arası varyans, toplam varyansın sınıflar arası payıdır; sıfıra yakınsa görüntü tek modludur ve eşikleme anlamsızdır. Kırmızı barlar T altı (koyu sınıf), mavi barlar T üstü (parlak sınıf) piksellerdir.',
            '“Manuel” seçeneğiyle T’yi kaydırın: T düşükken ön plan büyür ve gürültü de dâhil olur; yüksekken nesneler parçalanır. Ön bulanıklık σ gürültüyü azaltarak Otsu eşiğini kararlı kılar.',
          ]
          : [
            'Uzaklık dönüşümü her hücre pikseline en yakın sınıra olan mesafeyi yazar; her hücrenin merkezinde yerel tepe oluşur. Bu tepeler işaretçi seçilirse taşırma yalnızca merkezlerden başlar ve değen hücreler ayrılır.',
            'İşaretçiler kapatıldığında tüm küçük yerel tepeler tohum olur; aynı hücre onlarca parçaya bölünür (aşırı bölütleme). Min. işaretçi mesafesini büyütmek işaretçi sayısını azaltır; çok büyütmek komşu hücreleri birleştirebilir.',
            'Renkli alanlar farklı havzalardır; açık çizgiler iki havzanın buluştuğu watershed sınırlarıdır. Sarı noktalar işaretçi tohumlarıdır.',
          ];
      txt.forEach((ln, idx) => D.paragraph(ctx, ln, 44, 382 + idx * 36, 1190, { size: 13.2, weight: 500, color: 'rgba(214,228,246,0.76)', lh: 1.45, maxLines: 2 }));
    }
  }

  loadSource();
  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
