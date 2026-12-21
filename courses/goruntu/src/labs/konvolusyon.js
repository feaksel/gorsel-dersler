// Lab 02 — Konvolüsyon Oyun Alanı: 3×3 / 5×5 çekirdek tasarla, canlı uygula
import * as D from '../engine/draw.js';
import * as I from './imgproc.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum,
} from './common.js';
import { SAMPLES, loadSampleRGBA, makeImageCanvas } from './samples.js';

const SIZE = 256;

const PRESETS = [
  { id: 'keskin', label: 'Keskinleştir', k3: [0, -1, 0, -1, 5, -1, 0, -1, 0], k5: [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 25, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1] },
  { id: 'ortalama', label: 'Ortalama', k3: [1, 1, 1, 1, 1, 1, 1, 1, 1], k5: Array(25).fill(1) },
  { id: 'gauss', label: 'Gauss', k3: [1, 2, 1, 2, 4, 2, 1, 2, 1], k5: [1, 4, 6, 4, 1, 4, 16, 24, 16, 4, 6, 24, 36, 24, 6, 4, 16, 24, 16, 4, 1, 4, 6, 4, 1] },
  { id: 'laplacian', label: 'Laplastiyen', k3: [0, 1, 0, 1, -4, 1, 0, 1, 0], k5: [0, 0, -1, 0, 0, 0, -1, -2, -1, 0, -1, -2, 16, -2, -1, 0, -1, -2, -1, 0, 0, 0, -1, 0, 0] },
  { id: 'emboss', label: 'Kabartma', k3: [-2, -1, 0, -1, 1, 1, 0, 1, 2], k5: [-1, -1, -1, 0, 0, -1, -1, 0, 1, 0, -1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1] },
  { id: 'sobelx', label: 'Sobel X', k3: [-1, 0, 1, -2, 0, 2, -1, 0, 1], k5: [-1, -2, 0, 2, 1, -4, -8, 0, 8, 4, -6, -12, 0, 12, 6, -4, -8, 0, 8, 4, -1, -2, 0, 2, 1] },
  { id: 'sobely', label: 'Sobel Y', k3: [-1, -2, -1, 0, 0, 0, 1, 2, 1], k5: [-1, -4, -6, -4, -1, -2, -8, -12, -8, -2, 0, 0, 0, 0, 0, 2, 8, 12, 8, 2, 1, 4, 6, 4, 1] },
  { id: 'kimlik', label: 'Kimlik', k3: [0, 0, 0, 0, 1, 0, 0, 0, 0], k5: new Array(25).fill(0).map((_, i) => (i === 12 ? 1 : 0)) },
];

function syntheticRGBA(size = 256) {
  const out = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / (size - 1), v = y / (size - 1);
      let r = 40 + 140 * u, g = 50 + 120 * v, b = 150 - 60 * u + 40 * Math.sin(v * 8);
      // satranç deseni (yüksek frekans)
      if (x > 22 && x < 100 && y > 22 && y < 100) { const c = ((x >> 3) + (y >> 3)) & 1; r = g = b = c ? 235 : 28; }
      // daire
      const dx = x - 176, dy = y - 62;
      if (dx * dx + dy * dy < 34 * 34) { r = 245; g = 150; b = 70; }
      // elmas
      if (Math.abs(x - 64) + Math.abs(y - 184) < 38) { r = 110; g = 225; b = 190; }
      // ince çizgiler
      if (y > 128 && y < 220 && x > 126 && x < 236 && ((x + y) % 12 < 2)) { r = 250; g = 245; b = 235; }
      if (y > 150 && y < 156 && x > 126) { r = 36; g = 32; b = 48; }
      const i = (y * size + x) * 4;
      out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = 255;
    }
  }
  return { data: out, w: size, h: size };
}

export function render(root, meta, accent = '#f472b6', accent2 = '#7cc4ff') {
  const state = {
    sample: 'earth', size: 3, preset: 'keskin', padding: 'replicate', normalize: true, gain: 1, offset: 0,
    kernel: [...PRESETS[0].k3],
  };
  const renderShell = () => {
    root.innerHTML = `
      ${labHeader(meta)}
      <div class="lab-controls g-4">
        ${ctlSeg('seg-sample', 'Görsel', [...SAMPLES.map((s) => ({ v: s.id, l: s.label.split(' ')[0] })), { v: 'sentetik', l: 'Sentetik' }], state.sample, { wide: true })}
        ${ctlSeg('seg-size', 'Çekirdek boyutu', [{ v: '3', l: '3×3' }, { v: '5', l: '5×5' }], String(state.size))}
        ${ctlSeg('seg-pad', 'Sınır dolgusu', [{ v: 'replicate', l: 'Kopyala' }, { v: 'zero', l: 'Sıfır' }, { v: 'reflect', l: 'Yansıt' }, { v: 'wrap', l: 'Sarmala' }], state.padding)}
        ${ctlSeg('seg-norm', 'Normalize (Σw = 1)', [{ v: '1', l: 'Açık' }, { v: '0', l: 'Kapalı' }], state.normalize ? '1' : '0')}
        ${ctlSlider('r-gain', 'Kazanç (gain)', 0.25, 4, 0.05, state.gain, (v) => `${Number(v).toFixed(2)}×`)}
        ${ctlSlider('r-offset', 'Kaydırma (offset)', -128, 128, 1, state.offset, (v) => `${v > 0 ? '+' : ''}${v}`)}
      </div>
      <div class="g-kernel-wrap g-mt">
        <div>
          <span class="g-lab-sub">ÇEKİRDEK (düzenlenebilir)</span>
          <div class="g-kernel-grid" id="g-kgrid" style="grid-template-columns:repeat(${state.size}, 44px)"></div>
        </div>
        <div>
          <span class="g-lab-sub">HAZIR ÇEKİRDEKLER</span>
          <div class="g-presets" id="g-presets">${PRESETS.map((p) => `<button type="button" data-preset="${p.id}" class="${p.id === state.preset ? 'active' : ''}">${p.label}</button>`).join('')}</div>
          <div class="g-mini-tag" style="margin-top:6px">Hücre değerleri elle de değiştirilebilir; değişiklik anında uygulanır.</div>
        </div>
      </div>
      <div class="lab-stage"><canvas id="lab-canvas" aria-label="Özgün görüntü, çekirdek ve filtrelenmiş çıktı"></canvas></div>
      <div class="lab-readouts">
        ${readoutHtml([
          { id: 'ro-sum', l: 'Çekirdek toplamı', big: true }, { id: 'ro-eff', l: 'Etkin toplam' },
          { id: 'ro-mean', l: 'Çıkış ort.' }, { id: 'ro-std', l: 'Çıkış std' }, { id: 'ro-time', l: 'Hesap süresi' },
        ])}
      </div>
      ${labTip(meta)}`;
    renderKernelGrid();
    bindAll();
  };

  let ctx, prepare;
  let srcRGBA = null, result = null, synthetic = syntheticRGBA(SIZE);
  const inCv = makeImageCanvas(SIZE, SIZE), outCv = makeImageCanvas(SIZE, SIZE), diffCv = makeImageCanvas(SIZE, SIZE);
  let srcLabel = 'Dünya (Apollo 17)';

  const kernelInputs = () => [...root.querySelectorAll('#g-kgrid input')];
  const readKernel = () => kernelInputs().map((el) => { const v = Number(String(el.value).replace(',', '.')); return Number.isFinite(v) ? v : 0; });

  function renderKernelGrid() {
    const grid = root.querySelector('#g-kgrid');
    if (!grid) return;
    const n = state.size * state.size;
    grid.style.gridTemplateColumns = `repeat(${state.size}, 44px)`;
    grid.innerHTML = state.kernel.slice(0, n).map((v, i) => `<input type="number" step="0.25" value="${+Number(v).toFixed(3)}" data-k="${i}" aria-label="Çekirdek hücresi ${i + 1}" />`).join('');
    grid.querySelectorAll('input').forEach((inp) => {
      inp.classList.toggle('zero', Number(inp.value) === 0);
      inp.addEventListener('input', () => {
        inp.classList.toggle('zero', Number(inp.value) === 0);
        state.kernel = readKernel();
        state.preset = 'custom';
        root.querySelectorAll('#g-presets button').forEach((b) => b.classList.remove('active'));
        recompute();
      });
    });
  }

  function recompute() {
    if (!srcRGBA) return;
    const t0 = performance.now();
    const rawSum = I.kernelSum(state.kernel);
    let effK = state.kernel.slice();
    let effSum = rawSum;
    if (state.normalize && Math.abs(rawSum) > 1e-6) {
      effK = effK.map((v) => v / rawSum);
      effSum = 1;
    }
    const out = I.convolveRGB(srcRGBA.data, SIZE, SIZE, effK, state.size, {
      padding: state.padding, gain: state.gain, offset: state.offset, bias: 0,
    });
    const st = I.imageStats(out, SIZE, SIZE);
    const ms = performance.now() - t0;
    // fark haritası
    const diff = new Uint8ClampedArray(out.length);
    for (let i = 0; i < SIZE * SIZE; i++) {
      const dr = Math.abs(out[i * 4] - srcRGBA.data[i * 4]);
      const dg = Math.abs(out[i * 4 + 1] - srcRGBA.data[i * 4 + 1]);
      const db = Math.abs(out[i * 4 + 2] - srcRGBA.data[i * 4 + 2]);
      const v = Math.min(255, Math.max(dr, dg, db) * 2.2);
      diff[i * 4] = Math.min(255, v * 1.05); diff[i * 4 + 1] = v * 0.72; diff[i * 4 + 2] = Math.min(255, v * 0.95 + 10);
      diff[i * 4 + 3] = 255;
    }
    result = { out, diff, rawSum, effSum, st, ms };
    setRO(root, 'ro-sum', fmtNum(rawSum, 2));
    setRO(root, 'ro-eff', state.normalize && Math.abs(rawSum) > 1e-6 ? '1,00 (normalize)' : `${fmtNum(effSum, 2)} (ham)`);
    setRO(root, 'ro-mean', fmtNum(st.mean, 1));
    setRO(root, 'ro-std', fmtNum(st.std, 1));
    setRO(root, 'ro-time', `${fmtNum(ms, 1)} ms`);
  }

  const loadSource = async () => {
    if (state.sample === 'sentetik') { srcRGBA = synthetic; srcLabel = 'Sentetik test deseni (256×256)'; recompute(); return; }
    srcLabel = SAMPLES.find((s) => s.id === state.sample)?.label || state.sample;
    try { srcRGBA = await loadSampleRGBA(state.sample, SIZE); recompute(); } catch (err) { console.warn(err); }
  };

  function applyPreset(id) {
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return;
    state.preset = id;
    state.kernel = (state.size === 3 ? p.k3 : p.k5).slice();
    // bazı kenar çekirdekleri görünür olsun diye kullanıcı kazancını sıfırlamıyoruz; yalnız normalize durumunu koruyoruz
    root.querySelectorAll('#g-presets button').forEach((b) => b.classList.toggle('active', b.dataset.preset === id));
    renderKernelGrid();
    recompute();
  }

  function bindAll() {
    bindSeg(root, 'seg-sample', state, 'sample', () => loadSource());
    bindSeg(root, 'seg-size', state, 'size', (v) => {
      state.size = Number(v);
      const p = PRESETS.find((x) => x.id === state.preset) || PRESETS[0];
      if (state.preset !== p.id) {
        state.preset = p.id;
        root.querySelectorAll('#g-presets button').forEach((b) => b.classList.toggle('active', b.dataset.preset === p.id));
      }
      state.kernel = (state.size === 3 ? p.k3 : p.k5).slice();
      renderKernelGrid(); recompute();
    }, (v) => Number(v));
    bindSeg(root, 'seg-pad', state, 'padding', recompute);
    bindSeg(root, 'seg-norm', state, 'normalize', recompute, (v) => v === '1');
    bindRange(root, 'r-gain', state, 'gain', (v) => `${Number(v).toFixed(2)}×`, recompute);
    bindRange(root, 'r-offset', state, 'offset', (v) => `${v > 0 ? '+' : ''}${v}`, recompute);
    root.querySelector('#g-presets').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-preset]');
      if (btn) applyPreset(btn.dataset.preset);
    });
  }

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const a = accent, b = accent2, amber = '#fbbf24';
    D.text(ctx, 'KONVOLÜSYON OYUN ALANI', 28, 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.6 });
    D.text(ctx, srcLabel, 28, 50, { size: 13.5, family: 'body', weight: 600, color: 'rgba(226,236,250,0.82)' });
    D.text(ctx, 'g(x,y) = Σ w(i,j) · f(x−i, y−j)', 1252, 32, { size: 14, family: 'mono', color: 'rgba(226,236,250,0.78)', align: 'right' });
    D.text(ctx, `${state.size}×${state.size} · dolgu: ${state.padding} · gain ${Number(state.gain).toFixed(2)} · offset ${state.offset}`, 1252, 52, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });

    const panel = (x, y, w, h, title, sub) => {
      D.panel(ctx, x, y, w, h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
      D.text(ctx, title, x + 16, y + 25, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
      if (sub) D.text(ctx, sub, x + w - 16, y + 25, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    };
    panel(24, 78, 276, 292, 'GİRİŞ', '256×256');
    panel(312, 78, 276, 292, 'ÇIKIŞ (KONVOLÜSYON)', state.normalize ? 'normalize' : 'ham ağırlıklar');
    panel(602, 78, 236, 292, 'ÇEKİRDEK', `${state.size}×${state.size}`);
    panel(852, 78, 404, 292, 'FARK HARİTASI & İSTATİSTİK', '×2,2 abartılmış');

    if (srcRGBA && result) {
      inCv.put(srcRGBA.data); outCv.put(result.out); diffCv.put(result.diff);
      const bx = 34, by = 96, bs = 256;
      ctx.save(); D.roundRect(ctx, bx, by, bs, bs, 10); ctx.clip(); ctx.drawImage(inCv.canvas, bx, by, bs, bs); ctx.restore();
      const ox = 322, oy = 96;
      ctx.save(); D.roundRect(ctx, ox, oy, bs, bs, 10); ctx.clip(); ctx.drawImage(outCv.canvas, ox, oy, bs, bs); ctx.restore();
      D.roundRect(ctx, bx, by, bs, bs, 10); ctx.strokeStyle = 'rgba(255,255,255,0.17)'; ctx.lineWidth = 1.2; ctx.stroke();
      D.roundRect(ctx, ox, oy, bs, bs, 10); ctx.strokeStyle = 'rgba(255,255,255,0.17)'; ctx.lineWidth = 1.2; ctx.stroke();

      // Kayan çekirdek penceresi (giriş ve çıkışta eşzamanlı)
      const half = Math.floor(state.size / 2);
      const span = 256 - state.size * 22 - 6;
      const px = Math.round((Math.sin(t * 0.55) * 0.5 + 0.5) * span) + 3;
      const py = Math.round((Math.sin(t * 0.37 + 1.2) * 0.5 + 0.5) * span) + 3;
      const winS = state.size * 22;
      [bx + px, ox + px].forEach((wx) => {
        ctx.save();
        D.roundRect(ctx, wx, by + py, winS, winS, 4);
        ctx.fillStyle = D.withAlpha(amber, 0.14); ctx.fill();
        ctx.strokeStyle = amber; ctx.lineWidth = 1.8; ctx.shadowColor = amber; ctx.shadowBlur = 10; ctx.stroke();
        ctx.restore();
      });
      D.glowDot(ctx, ox + px + winS / 2, oy + py + winS / 2, 3.2, a, 10, 0.95);

      // Çekirdek matrisi görselleştirme
      const kx = 616, ky = 104, kw = 208;
      const cs = Math.min(46, (kw - (state.size - 1) * 5) / state.size);
      const kTotal = cs * state.size + (state.size - 1) * 5;
      const kx0 = kx + (kw - kTotal) / 2;
      const k = state.kernel;
      const maxAbs = Math.max(1e-6, ...k.map((v) => Math.abs(v)));
      for (let j = 0; j < state.size; j++) {
        for (let i = 0; i < state.size; i++) {
          const v = k[j * state.size + i];
          const x = kx0 + i * (cs + 5), y = ky + j * (cs + 5);
          const al = Math.min(1, Math.abs(v) / maxAbs);
          const col = v > 0 ? D.withAlpha(b, 0.14 + 0.5 * al) : v < 0 ? D.withAlpha(a, 0.14 + 0.5 * al) : 'rgba(255,255,255,0.035)';
          D.roundRect(ctx, x, y, cs, cs, 7); ctx.fillStyle = col; ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; ctx.stroke();
          D.text(ctx, Number.isInteger(v) ? String(v) : v.toFixed(2), x + cs / 2, y + cs / 2 + 4, {
            size: cs * 0.36, family: 'mono', weight: 700, color: v === 0 ? 'rgba(206,222,244,0.4)' : '#f8fbff', align: 'center',
          });
        }
      }
      D.text(ctx, `Ham toplam: ${fmtNum(result.rawSum, 2)}`, 720, 338, { size: 11, family: 'mono', weight: 600, color: result.rawSum === 1 ? b : amber, align: 'center' });
      D.text(ctx, Math.abs(result.rawSum) < 1e-6 ? 'Toplam 0 → kenar/türev filtresi' : state.normalize ? 'Normalize: parlaklık korunur' : 'Normalize kapalı: toplam ≠ 1', 720, 356, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'center' });

      // Fark haritası + istatistik
      ctx.save(); D.roundRect(ctx, 868, 114, 130, 130, 8); ctx.clip(); ctx.drawImage(diffCv.canvas, 868, 114, 130, 130); ctx.restore();
      D.roundRect(ctx, 868, 114, 130, 130, 8); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
      const sx = 1024;
      D.text(ctx, 'Çıkış ort.', sx, 126, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.8 });
      D.text(ctx, fmtNum(result.st.mean, 1), sx, 150, { size: 23, family: 'display', weight: 600, color: '#f5f8fd' });
      D.text(ctx, 'Çıkış std', sx, 182, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.8 });
      D.text(ctx, fmtNum(result.st.std, 1), sx, 206, { size: 23, family: 'display', weight: 600, color: a });
      D.text(ctx, 'Kırpılan', sx, 238, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', ls: 0.8 });
      D.text(ctx, `%${fmtNum(result.st.clippedPct, 2)}`, sx, 262, { size: 20, family: 'display', weight: 600, color: b });
      // Mini histogram
      const h = I.histogram(I.rgbToGray(result.out, SIZE, SIZE), 32);
      const hm = Math.max(...h, 1);
      for (let i = 0; i < 32; i++) {
        const bh = (h[i] / hm) * 58;
        ctx.fillStyle = D.withAlpha(i < 16 ? b : a, 0.75);
        D.roundRect(ctx, 1028 + i * 6.4, 358 - bh, 5, bh, 2); ctx.fill();
      }
      D.line(ctx, 1028, 358, 1236, 358, { color: 'rgba(255,255,255,0.18)', lw: 1 });
      D.text(ctx, 'Çıkış histogramı (32 kova)', 868, 264, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.45)' });
    } else {
      D.text(ctx, 'Görsel yükleniyor…', 640, 230, { size: 13, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
    }

    // Alt bilgi şeridi
    D.panel(ctx, 24, 386, 1232, 116, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
    D.text(ctx, 'NASIL ÇALIŞIR?', 44, 412, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.5 });
    D.paragraph(ctx, 'Çekirdek görüntü üzerinde kaydırılır; altındaki pikseller ağırlıklarla çarpılıp toplanır. Ağırlık toplamı 1 ise ortalama parlaklık korunur; 0 ise (Sobel, Laplastiyen) düz bölgeler sıfırlanır ve kenarlar öne çıkar. Kenar çekirdeklerinde çıkış 0–255 dışına taşabilir; kazanç ve kaydırma ile ölçekleyin.', 44, 436, 1190, { size: 13.5, weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.5, maxLines: 2 });
    D.text(ctx, 'Sınır dolgusu: kopyala (replicate) kenarları tekrar eder; sıfır (zero) kenarda koyu çerçeve üretir; yansıt (reflect) ve sarmala (wrap) diğer seçeneklerdir.', 44, 484, { size: 11.5, family: 'mono', color: 'rgba(196,216,242,0.55)' });
  }

  renderShell();
  ({ ctx, prepare } = setupCanvas(root));
  loadSource();
  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
