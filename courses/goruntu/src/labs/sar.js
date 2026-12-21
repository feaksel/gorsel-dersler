// Lab 06 — SAR Odaklama & Speckle: ham faz tarihçesi → eşleşen filtre; benek ve filtreler
import * as D from '../engine/draw.js';
import * as I from './imgproc.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum,
} from './common.js';

const N = 128;
const C_LIGHT = 299792458;
const THETA_INC = 30 * Math.PI / 180;

const heatMap = (v, mode = 'mag') => {
  v = Math.max(0, Math.min(1, v));
  if (v < 0.35) { const k = v / 0.35; return [Math.round(6 + 26 * k), Math.round(12 + 82 * k), Math.round(32 + 160 * k)]; }
  if (v < 0.72) { const k = (v - 0.35) / 0.37; return [Math.round(32 + 206 * k), Math.round(94 + 44 * k), Math.round(192 + 28 * k)]; }
  const k = (v - 0.72) / 0.28; return [Math.round(238 + 17 * k), Math.round(138 + 112 * k), Math.round(220 + 35 * k)];
};

export function render(root, meta, accent = '#f472b6', accent2 = '#7cc4ff') {
  const state = {
    tab: 'focus', B: 60, D: 8, focus: true,
    looks: 4, filter: 'lee', win: 5,
  };
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-controls g-4">
      ${ctlSeg('seg-tab', 'Deney', [{ v: 'focus', l: 'SAR Odaklama' }, { v: 'speckle', l: 'Speckle & Çoklu Bakış' }], 'focus', { wide: true })}
    </div>
    <div class="lab-controls g-4" id="g-focus-ctls" style="margin-top:8px">
      ${ctlSlider('r-B', 'Bant genişliği B (MHz)', 10, 100, 5, 60, (v) => `${v} MHz`)}
      ${ctlSlider('r-D', 'Anten uzunluğu D (m)', 2, 16, 0.5, 8, (v) => `${Number(v).toFixed(1)} m`)}
      ${ctlSeg('seg-focus', 'Görüntüleme', [{ v: '1', l: 'Odaklanmış' }, { v: '0', l: 'Ham veri' }], '1')}
    </div>
    <div class="lab-controls g-4" id="g-speckle-ctls" style="margin-top:8px;display:none">
      ${ctlSlider('r-looks', 'Bakış sayısı L (çoklu bakış)', 1, 16, 1, 4, (v) => `${v} bakış`)}
      ${ctlSeg('seg-filter', 'Benek filtresi', [{ v: 'none', l: 'Yok' }, { v: 'boxcar', l: 'Kutu' }, { v: 'lee', l: 'Lee' }, { v: 'frost', l: 'Frost' }, { v: 'median', l: 'Medyan' }], 'lee', { wide: true })}
      ${ctlSlider('r-win', 'Filtre penceresi', 3, 7, 2, 5, (v) => `${v}×${v}`)}
    </div>
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="SAR odaklama ve benek filtresi laboratuvarı"></canvas></div>
    <div class="lab-readouts" id="g-readouts"></div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const roWrap = root.querySelector('#g-readouts');
  const setReadouts = (items) => { roWrap.innerHTML = readoutHtml(items); };
  const setROitems = (obj) => { Object.entries(obj).forEach(([k, v]) => setRO(root, k, v)); };

  let resFocus = null, resSpeckle = null;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); return { cv: c, cx: x, put(rgba) { x.putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0); } }; };
  const cv1 = mk(N, N), cv2 = mk(N, N);

  // ------------------------------ ODAKLAMA ------------------------------
  function computeFocus() {
    const t0 = performance.now();
    const raw = I.sarGenerateRaw({ n: N, B: state.B, D: state.D });
    const foc = I.sarFocus(raw);
    // Ham veri genliği (görüntü için normalize + gamma)
    const rawMag = new Float32Array(N * N);
    let rawMax = 1e-9, rawPow = 0;
    for (let i = 0; i < N * N; i++) {
      const m = Math.hypot(raw.re[i], raw.im[i]);
      rawMag[i] = m; rawPow += m * m; if (m > rawMax) rawMax = m;
    }
    rawPow /= N * N;
    const rawRgba = new Uint8ClampedArray(N * N * 4);
    for (let i = 0; i < N * N; i++) {
      const v = Math.pow(rawMag[i] / rawMax, 0.55);
      const [r, g, b] = heatMap(v);
      rawRgba[i * 4] = r; rawRgba[i * 4 + 1] = g; rawRgba[i * 4 + 2] = b; rawRgba[i * 4 + 3] = 255;
    }
    // Odaklanmış görüntü dB ölçeği (60 dB dinamik)
    const focRgba = new Uint8ClampedArray(N * N * 4);
    for (let i = 0; i < N * N; i++) {
      const mag = Math.max(1e-6, foc.mag[i]);
      const db = 20 * Math.log10(mag);
      const v = Math.max(0, Math.min(1, (db + 42) / 42));
      const [r, g, b] = heatMap(v);
      focRgba[i * 4] = r; focRgba[i * 4 + 1] = g; focRgba[i * 4 + 2] = b; focRgba[i * 4 + 3] = 255;
    }
    // Ana hedef (r=42, a=44): matris indeksi y=r, x=a
    const tg = raw.params.targets[0];
    const y0 = Math.round(tg.r), x0 = Math.round(tg.a);
    // tepeyi hedef çevresinde ara (±4)
    let best = { v: -1, x: x0, y: y0 };
    for (let y = y0 - 4; y <= y0 + 4; y++) for (let x = x0 - 4; x <= x0 + 4; x++) {
      const v = foc.mag[y * N + x]; if (v > best.v) best = { v, x, y };
    }
    const rangeProf = [], azProf = [];
    for (let dy = -40; dy <= 40; dy++) { const yy = ((best.y + dy) % N + N) % N; rangeProf.push(foc.mag[yy * N + best.x]); }
    for (let dx = -40; dx <= 40; dx++) { const xx = ((best.x + dx) % N + N) % N; azProf.push(foc.mag[best.y * N + xx]); }
    const mRange = I.measurePSLR(rangeProf);
    const mAz = I.measurePSLR(azProf);
    // odaklama kazancı: tepe yoğunluğu / ortalama ham güç
    const peakPow = foc.max * foc.max;
    const gainDb = 10 * Math.log10(Math.max(1e-9, peakPow / Math.max(1e-12, rawPow * 0.5)));
    // Sinc referans (teorik PSLR)
    const res = {
      rawRgba, focRgba, foc, best, rangeProf, azProf, mRange, mAz, gainDb, targetY: y0, targetX: x0,
      ms: performance.now() - t0,
    };
    res.rawRgba = rawRgba;
    resFocus = res;
    const deltaR = C_LIGHT / (2 * state.B * 1e6);
    const deltaGr = deltaR / Math.sin(THETA_INC);
    const deltaA = state.D / 2;
    setReadouts([
      { id: 'ro-th', l: 'Teorik çözünürlük (eğik/yer, azimut)', big: true },
      { id: 'ro-pslr', l: 'Ölçülen PSLR (menzil)' }, { id: 'ro-fwhm', l: 'FWHM menzil / azimut (bin)' },
      { id: 'ro-gain', l: 'Odaklama kazancı' }, { id: 'ro-peak', l: 'Ana hedef (menzil, azimut)' }, { id: 'ro-time', l: 'Hesap süresi' },
    ]);
    setROitems({
      'ro-th': `δr ${fmtNum(deltaR, 2)} m · δrg ${fmtNum(deltaGr, 2)} m · δa ${fmtNum(deltaA, 1)} m`,
      'ro-pslr': `${fmtNum(state.focus ? mRange.pslrDb : 0, 1)} dB (ideal −13,2)`,
      'ro-fwhm': state.focus ? `${mRange.fwhmBins} / ${mAz.fwhmBins} bin` : '—',
      'ro-gain': state.focus ? `${fmtNum(gainDb, 1)} dB` : 'odaklanmadı',
      'ro-peak': `(${best.y}, ${best.x})`,
      'ro-time': `${fmtNum(res.ms, 1)} ms`,
    });
  }

  // ------------------------------ SPECKLE ------------------------------
  function computeSpeckle() {
    const t0 = performance.now();
    const sp = I.synthSpeckle({ w: N, h: N, looks: state.looks, seed: 11 });
    const out = I.speckleFilter(sp.img, N, N, { filter: state.filter, looks: state.looks, win: state.win });
    // kalibrasyon: görüntü için 0..5 yoğunluğu → 0..1 (sqrt)
    const toRgba = (arr) => {
      const o = new Uint8ClampedArray(N * N * 4);
      for (let i = 0; i < N * N; i++) {
        const v = Math.pow(Math.min(1, arr[i] / 4.5), 0.7);
        const [r, g, b] = heatMap(v);
        o[i * 4] = r; o[i * 4 + 1] = g; o[i * 4 + 2] = b; o[i * 4 + 3] = 255;
      }
      return o;
    };
    const inRgba = toRgba(sp.img), outRgba = toRgba(out);
    // sol üst homojen bölge (hedef noktasından uzak): x 4..28, y 4..56
    const rIn = I.enlOfRegion(sp.img, N, 4, 4, 28, 56);
    const rOut = I.enlOfRegion(out, N, 4, 4, 28, 56);
    const rOutR = I.enlOfRegion(out, N, 76, 4, 124, 56);
    const edgeRatio = rOutR.mean / Math.max(1e-9, rOut.mean);
    // yatay yoğunluk kesiti (y = 96, hedef dışı)
    const profIn = [], profOut = [];
    for (let x = 0; x < N; x++) { profIn.push(sp.img[96 * N + x]); profOut.push(out[96 * N + x]); }
    // homojen bölge histogramı (giriş/çıkış), 0..3 aralığı 36 kova
    const bins = 36, hIn = new Float32Array(bins), hOut = new Float32Array(bins);
    for (let y = 4; y < 56; y++) for (let x = 4; x < 28; x++) {
      const a = sp.img[y * N + x], b = out[y * N + x];
      if (a < 3) hIn[Math.floor((a / 3) * bins)]++;
      if (b < 3) hOut[Math.floor((b / 3) * bins)]++;
    }
    resSpeckle = {
      inRgba, outRgba, rIn, rOut, edgeRatio, profIn, profOut, hIn, hOut, img: sp.img, out,
      ms: performance.now() - t0,
    };
    setReadouts([
      { id: 'ro-enlin', l: 'ENL giriş (L bakış)', big: true }, { id: 'ro-enlout', l: 'ENL çıkış (filtre sonrası)', big: true },
      { id: 'ro-cv', l: 'Çıkış varyasyon katsayısı' }, { id: 'ro-edge', l: 'Bölge ort. oranı (sağ/sol)' },
      { id: 'ro-group', l: 'Filtre / pencere' }, { id: 'ro-time', l: 'Hesap süresi' },
    ]);
    const fname = { none: 'Yok', boxcar: 'Kutu (ortalama)', lee: 'Lee', frost: 'Frost', median: 'Medyan' }[state.filter];
    setROitems({
      'ro-enlin': `${fmtNum(rIn.enl, 2)} (teorik ${state.looks})`,
      'ro-enlout': `${fmtNum(rOut.enl, 2)}`,
      'ro-cv': `%${fmtNum(rOut.cv * 100, 1)}`,
      'ro-edge': `${fmtNum(edgeRatio, 2)}× (gerçek 2,6)`,
      'ro-group': `${fname} · ${state.win}×${state.win}`,
      'ro-time': `${fmtNum(resSpeckle.ms, 1)} ms`,
    });
  }

  const recompute = () => {
    if (state.tab === 'focus') computeFocus(); else computeSpeckle();
  };
  const swapControls = () => {
    root.querySelector('#g-focus-ctls').style.display = state.tab === 'focus' ? '' : 'none';
    root.querySelector('#g-speckle-ctls').style.display = state.tab === 'speckle' ? '' : 'none';
  };

  bindSeg(root, 'seg-tab', state, 'tab', () => { swapControls(); recompute(); });
  bindRange(root, 'r-B', state, 'B', (v) => `${v} MHz`, () => { if (state.tab === 'focus') computeFocus(); });
  bindRange(root, 'r-D', state, 'D', (v) => `${Number(v).toFixed(1)} m`, () => { if (state.tab === 'focus') computeFocus(); });
  bindSeg(root, 'seg-focus', state, 'focus', () => { if (state.tab === 'focus') computeFocus(); }, (v) => v === '1');
  bindRange(root, 'r-looks', state, 'looks', (v) => `${v} bakış`, () => { if (state.tab === 'speckle') computeSpeckle(); });
  bindSeg(root, 'seg-filter', state, 'filter', () => { if (state.tab === 'speckle') computeSpeckle(); });
  bindRange(root, 'r-win', state, 'win', (v) => `${v}×${v}`, () => { if (state.tab === 'speckle') computeSpeckle(); });

  function drawFocus(t) {
    const a = accent, b = accent2, amber = '#fbbf24';
    const R = resFocus;
    if (!R) return;
    cv1.put(R.rawRgba); cv2.put(state.focus ? R.focRgba : R.rawRgba);
    const panels = [
      { x: 24, title: 'HAM VERİ |s|', sub: 'faz tarihçesi' },
      { x: 272, title: state.focus ? 'ODAKLANMIŞ' : 'HAM VERİ', sub: state.focus ? 'dB · eşleşen filtre' : 'odaklanmadı' },
      { x: 520, title: 'MENZİL KESİTİ', sub: 'ana hedef' },
      { x: 768, title: 'AZİMUT KESİTİ', sub: 'ana hedef' },
    ];
    panels.forEach((p) => {
      D.panel(ctx, p.x, 74, 236, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
      D.text(ctx, p.title, p.x + 14, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });
      D.text(ctx, p.sub, p.x + 222, 98, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
    });
    D.panel(ctx, 1016, 74, 240, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'ÇÖZÜNÜRLÜK & PSLR', 1030, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });

    const iy = 106, isz = 200;
    [[cv1, 42], [cv2, 290]].forEach(([cv, x]) => {
      ctx.save(); D.roundRect(ctx, x, iy, isz, isz, 8); ctx.clip();
      ctx.imageSmoothingEnabled = state.focus ? true : false;
      ctx.drawImage(cv.cv, x, iy, isz, isz); ctx.restore();
      D.roundRect(ctx, x, iy, isz, isz, 8); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
    });
    // Odaklanmış görüntüde hedefleri işaretle + canlı nabız
    if (state.focus) {
      const sc = isz / N;
      R.foc.params.targets.forEach((tg, idx) => {
        const px = 290 + tg.a * sc, py = iy + tg.r * sc;
        const pulse = 1 + 0.2 * Math.sin(t * 2.6 + idx * 1.7);
        D.circle(ctx, px, py, (idx === 0 ? 15 : 11) * sc * 0.7 * pulse, { stroke: idx === 0 ? amber : b, lw: idx === 0 ? 1.8 : 1.3 });
        if (idx === 0) D.tag(ctx, px + 14, py - 12, 'HEDEF 1', { color: '#081018', bg: amber, size: 8.8, weight: 700, padX: 5, padY: 2.5, r: 5 });
      });
    } else {
      D.tag(ctx, 300, 126, 'Odaklanmamış: enerji 128×128 hücreye yayılmış', { color: '#081018', bg: amber, size: 9.3, weight: 700, padX: 6, padY: 3.5, r: 6 });
    }
    // Kesit grafikleri
    const plotCut = (x, prof, title, color) => {
      const px = x + 16, py = iy + 8, pw = 204, ph = 168;
      D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
      D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
      for (let k = 1; k <= 3; k++) D.line(ctx, px, py + ph - (k * ph) / 4, px + pw, py + ph - (k * ph) / 4, { color: 'rgba(255,255,255,0.055)', lw: 1 });
      const n = prof.length;
      if (!state.focus) {
        // ham veri kesiti: normalize genlik
        D.plot(ctx, (u) => 0.5 + 0.35 * Math.sin(u * 40 + t * 0.5) * Math.sin(u * 9 + 1), { x: px, y: py + ph * 0.5, w: pw, amp: 46, color: D.withAlpha(color, 0.5), lw: 1.6, samples: 120 });
        D.text(ctx, 'gürültü benzeri genlik', px + pw / 2, py + ph * 0.5 - 56, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
        return;
      }
      D.plot(ctx, (u) => {
        const idx = Math.min(n - 1, Math.max(0, Math.round(u * (n - 1))));
        return -Math.min(1, prof[idx]);
      }, { x: px, y: py + ph - 6, w: pw, amp: ph - 16, color, lw: 2.2, glow: 8, samples: 160 });
      // -13.2 dB referans çizgisi
      const yRef = py + ph - 6 - (ph - 16) * Math.pow(10, -13.26 / 20);
      D.line(ctx, px, yRef, px + pw, yRef, { color: D.withAlpha(amber, 0.55), lw: 1, dash: [4, 4] });
      D.text(ctx, '−13,2 dB', px + 4, yRef - 5, { size: 9, family: 'mono', color: amber });
      D.text(ctx, title, px + 4, py + 14, { size: 10, family: 'mono', weight: 600, color });
      D.text(ctx, `${n} bin kesit`, px + pw - 2, py + 14, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
    };
    plotCut(520, R.rangeProf, `PSLR ${fmtNum(R.mRange.pslrDb, 1)} dB`, a);
    plotCut(768, R.azProf, `FWHM ${R.mAz.fwhmBins} bin`, b);

    // Sağ panel
    const deltaR = C_LIGHT / (2 * state.B * 1e6);
    const deltaGr = deltaR / Math.sin(THETA_INC);
    const deltaA = state.D / 2;
    D.text(ctx, 'δr = c / (2B)', 1030, 130, { size: 13, family: 'mono', color: '#f5f8fd' });
    D.text(ctx, `${fmtNum(deltaR, 2)} m eğik · ${fmtNum(deltaGr, 2)} m yer`, 1030, 152, { size: 11.5, family: 'mono', color: amber });
    D.text(ctx, 'δa ≈ D / 2', 1030, 182, { size: 13, family: 'mono', color: '#f5f8fd' });
    D.text(ctx, `${fmtNum(deltaA, 1)} m (anten ${Number(state.D).toFixed(1)} m)`, 1030, 204, { size: 11.5, family: 'mono', color: amber });
    D.line(ctx, 1030, 220, 1242, 220, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, 'PSLR (ideal sinc): −13,26 dB', 1030, 242, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.76)' });
    D.text(ctx, state.focus ? `Ölçülen: ${fmtNum(R.mRange.pslrDb, 2)} dB` : 'Ölçüm için odaklayın', 1030, 262, { size: 11, family: 'mono', weight: 600, color: a });
    D.text(ctx, `Odaklama kazancı: ${state.focus ? fmtNum(R.gainDb, 1) : '—'} dB`, 1030, 284, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.76)' });
    D.text(ctx, `Bant genişliği B ↑ → δr ↓ (daha ince)`, 1030, 300, { size: 9.8, family: 'mono', color: 'rgba(196,216,242,0.5)' });

    // Alt bilgi
    D.panel(ctx, 24, 326, 1232, 178, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
    D.text(ctx, 'HAM VERİDEN ODAKLANMIŞ GÖRÜNTÜYE', 44, 354, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.5 });
    const lines = [
      'Ham SAR verisi: 3 nokta hedef için menzil yönünde chirp (doğrusal FM darbe), azimut yönünde Doppler faz tarihçesi. Genlik görüntüsü odaklanmamış veride neredeyse düzgün bir gürültü bulutudur.',
      state.focus ? 'Odaklama (eşleşen filtre): 2B FFT alınır, referans chirp’lerin eşlenik spektrumuyla çarpılır ve ters FFT alınır. Enerji, hedeflerin konumunda sinc benzeri keskin tepelerde toplanır.' : 'Odaklanmış görüntüyü görmek için “Odaklanmış” seçeneğine geçin: enerjinin nokta hedeflerde nasıl toplandığını ve kesitlerde −13,2 dB yan lob seviyesini izleyin.',
      `B = ${state.B} MHz → eğik menzil çözünürlüğü δr = c/(2B) = ${fmtNum(deltaR, 2)} m; 30° bakışta yer çözünürlüğü ${fmtNum(deltaGr, 2)} m. Anten D = ${Number(state.D).toFixed(1)} m → ideal azimut çözünürlüğü δa = D/2 = ${fmtNum(deltaA, 1)} m. D büyüdükçe azimut yanıtı genişler (çözünürlük kötüleşir).`,
    ];
    lines.forEach((ln, idx) => D.paragraph(ctx, ln, 44, 382 + idx * 36, 1190, { size: 13.2, weight: 500, color: 'rgba(214,228,246,0.76)', lh: 1.45, maxLines: 2 }));
  }

  function drawSpeckle(t) {
    const a = accent, b = accent2, amber = '#fbbf24';
    const R = resSpeckle;
    if (!R) return;
    cv1.put(R.inRgba); cv2.put(R.outRgba);
    const panels = [
      { x: 24, title: 'GİRİŞ', sub: `L = ${state.looks} bakış` },
      { x: 272, title: 'FİLTRELENMİŞ', sub: { none: 'filtre yok', boxcar: 'kutu', lee: 'Lee', frost: 'Frost', median: 'medyan' }[state.filter] },
      { x: 520, title: 'YOĞUNLUK KESİTİ', sub: 'y = 96 · giriş/çıkış' },
      { x: 768, title: 'HOMOJEN HİST.', sub: 'giriş vs çıkış' },
    ];
    panels.forEach((p) => {
      D.panel(ctx, p.x, 74, 236, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
      D.text(ctx, p.title, p.x + 14, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });
      D.text(ctx, p.sub, p.x + 222, 98, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
    });
    D.panel(ctx, 1016, 74, 240, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'BENEK İSTATİSTİĞİ', 1030, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });

    const iy = 106, isz = 200;
    [[cv1, 42], [cv2, 290]].forEach(([cv, x]) => {
      ctx.save(); D.roundRect(ctx, x, iy, isz, isz, 8); ctx.clip(); ctx.drawImage(cv.cv, x, iy, isz, isz); ctx.restore();
      D.roundRect(ctx, x, iy, isz, isz, 8); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
    });
    // Görüntülerde canlı kenar vurgusu (x=64 sınırı)
    const edgeX = 42 + (64 / N) * isz, edgeX2 = 290 + (64 / N) * isz;
    [edgeX, edgeX2].forEach((ex) => {
      D.line(ctx, ex, iy, ex, iy + isz, { color: D.withAlpha(amber, 0.32 + 0.18 * Math.sin(t * 2)), lw: 1.2, dash: [4, 5] });
      D.text(ctx, 'homojen', ex - 8, iy + isz - 8, { size: 8.5, family: 'mono', color: 'rgba(255,255,255,0.7)', align: 'right' });
    });
    D.text(ctx, 'kenar', edgeX + 6, iy + 12, { size: 8.5, family: 'mono', color: 'rgba(255,255,255,0.7)' });

    // Kesit grafiği
    {
      const px = 536, py = iy + 6, pw = 204, ph = 168;
      D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
      D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
      const maxV = 4.2;
      const toY = (v) => Math.min(1, v / maxV);
      D.plot(ctx, (u) => -toY(R.profIn[Math.min(N - 1, Math.round(u * (N - 1)))]), { x: px, y: py + ph, w: pw, amp: ph, color: 'rgba(124,196,255,0.45)', lw: 1.3, samples: 128 });
      D.plot(ctx, (u) => -toY(R.profOut[Math.min(N - 1, Math.round(u * (N - 1)))]), { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.2, glow: 8, samples: 128 });
      D.line(ctx, px + pw * 0.5, py, px + pw * 0.5, py + ph, { color: D.withAlpha(amber, 0.5), lw: 1, dash: [3, 4] });
      D.text(ctx, 'giriş', px + 6, py + 14, { size: 10, family: 'mono', color: 'rgba(124,196,255,0.85)' });
      D.text(ctx, 'çıkış', px + 42, py + 14, { size: 10, family: 'mono', weight: 600, color: a });
      D.text(ctx, 'iki bölge: ort. 1,0 ↔ 2,6', px + pw - 4, py + ph - 6, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
    }
    // Histogram
    {
      const px = 784, py = iy + 6, pw = 204, ph = 170;
      D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
      D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
      let hm = 1; for (let i = 0; i < R.hIn.length; i++) hm = Math.max(hm, R.hIn[i], R.hOut[i]);
      const bins = R.hIn.length, bw = pw / bins;
      for (let i = 0; i < bins; i++) {
        ctx.fillStyle = 'rgba(124,196,255,0.34)';
        const h1 = (R.hIn[i] / hm) * ph;
        ctx.fillRect(px + i * bw, py + ph - h1, bw - 0.8, h1);
        ctx.fillStyle = D.withAlpha(a, 0.72);
        const h2 = (R.hOut[i] / hm) * ph;
        D.roundRect(ctx, px + i * bw + 0.5, py + ph - h2, bw - 1.8, h2, 2); ctx.fill();
      }
      D.text(ctx, '0', px, py + ph + 14, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)' });
      D.text(ctx, '3,0 (yoğunluk)', px + pw, py + ph + 14, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
      D.text(ctx, 'Homojen bölge: varyans daraldıkça ENL artar', px + pw / 2, py + 14, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
    }

    // Sağ panel
    const RX = 1030, RY = 126;
    const rows = [
      ['Giriş ENL', fmtNum(R.rIn.enl, 2)],
      ['Çıkış ENL', fmtNum(R.rOut.enl, 2)],
      ['Giriş CV', `%${fmtNum(R.rIn.cv * 100, 1)}`],
      ['Çıkış CV', `%${fmtNum(R.rOut.cv * 100, 1)}`],
      ['Kenar oranı', `${fmtNum(R.edgeRatio, 2)}×`],
      ['σ/μ = 1/√L', `%${fmtNum((1 / Math.sqrt(state.looks)) * 100, 1)}`],
    ];
    rows.forEach(([l, v], idx) => {
      D.text(ctx, l, RX, RY + idx * 27, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.5 });
      D.text(ctx, v, RX + 212, RY + idx * 27, { size: 13, family: 'mono', weight: 600, color: idx === 1 ? amber : '#f2f6fc', align: 'right' });
    });

    // Alt bilgi
    D.panel(ctx, 24, 326, 1232, 178, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
    D.text(ctx, 'BENEK (SPECKLE) NEDEN OLUŞUR, NASIL AZALTILIR?', 44, 354, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.5 });
    const lines = [
      'SAR’da her çözünürlük hücresi çok sayıda mikro saçıcının rastgele girişimini içerir. Yoğunluk, üstel dağılıma uyar: tek bakışta varyasyon katsayısı σ/μ = %100’dür (ENL = 1).',
      'Çoklu bakış: L bağımsız örneğin ortalaması alınınca σ/μ = 1/√L olur (L = 4 → %50, L = 16 → %25). Görüntüdeki grenli doku azalır; ancak etkin çözünürlük bir miktar kötüleşir.',
      'Lee ve Frost gibi uyarlanabilir filtreler homojen bölgede ortalamaya yaklaşırken kenar yakınında piksel değerine ağırlık verir; böylece ENL artarken iki bölge arasındaki 2,6× kontrast oranı korunur. Kutu filtre kenarı da bulanıklaştırır.',
    ];
    lines.forEach((ln, idx) => D.paragraph(ctx, ln, 44, 382 + idx * 36, 1190, { size: 13.2, weight: 500, color: 'rgba(214,228,246,0.76)', lh: 1.45, maxLines: 2 }));
  }

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const a = accent, b = accent2;
    D.text(ctx, 'SAR ODAKLAMA & SPECKLE', 28, 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.6 });
    D.text(ctx, state.tab === 'focus' ? `Odaklama · B = ${state.B} MHz · D = ${Number(state.D).toFixed(1)} m · ${state.focus ? 'odaklanmış' : 'ham veri'}` : `Benek analizi · L = ${state.looks} bakış · ${state.filter} · ${state.win}×${state.win}`, 28, 50, { size: 13.5, family: 'body', weight: 600, color: 'rgba(226,236,250,0.82)' });
    D.text(ctx, state.tab === 'focus' ? 'δr = c/(2B) · δrg = c/(2B sinθ) · δa ≈ D/2' : 'I = f · s,  E[s] = 1,  σ/μ = 1/√L', 1252, 32, { size: 13.5, family: 'mono', color: 'rgba(226,236,250,0.78)', align: 'right' });
    D.text(ctx, state.tab === 'focus' ? 'gerçek 2B eşleşen filtre (FFT) · λ C-bandı 5,55 cm' : 'çarpımsal üstel benek · sentetik iki bölgeli sahne', 1252, 52, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    if (state.tab === 'focus') drawFocus(t); else drawSpeckle(t);
  }

  swapControls();
  recompute();
  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
