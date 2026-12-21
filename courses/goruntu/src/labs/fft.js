// Lab 03 — 2B FFT & Homomorfik Filtre: gerçek FFT, maske, çentik, homomorfik
import * as D from '../engine/draw.js';
import * as I from './imgproc.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum,
} from './common.js';
import { SAMPLES, loadSampleRGBA, makeImageCanvas } from './samples.js';

const N = 128;
const FX = 10, FY = 6; // periyodik gürültü (görüntü başına çevrim)

export function render(root, meta, accent = '#f472b6', accent2 = '#7cc4ff') {
  const state = {
    sample: 'earth', mode: 'lowpass', D0: 20, order: 2, notch: 4, amp: 16,
    gammaL: 0.5, gammaH: 2.0, c: 1.0, noise: true, shadow: false,
  };
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-controls g-4">
      ${ctlSeg('seg-mode', 'Filtre türü', [
        { v: 'lowpass', l: 'Alçak geçiren' }, { v: 'highpass', l: 'Yüksek geçiren' }, { v: 'bandpass', l: 'Bant geçiren' },
        { v: 'notch', l: 'Çentik' }, { v: 'homo', l: 'Homomorfik' },
      ], 'lowpass', { wide: true })}
      ${ctlSeg('seg-sample', 'Görsel', SAMPLES.map((s) => ({ v: s.id, l: s.label.split(' ')[0] })), 'earth')}
      ${ctlSlider('r-d0', 'Kesim frekansı D₀ (piksel)', 4, 64, 1, 20, (v) => `${v}`)}
      ${ctlSlider('r-order', 'Butterworth derecesi n', 1, 6, 1, 2, (v) => `${v}`)}
      ${ctlSlider('r-notch', 'Çentik yarıçapı r₀', 1, 14, 1, 4, (v) => `${v} px`)}
      ${ctlSlider('r-amp', 'Periyodik gürültü genliği', 0, 40, 1, 16, (v) => `${v}`)}
      ${ctlSlider('r-gl', 'γ_L (alçak)', 0.2, 1, 0.02, 0.5, (v) => Number(v).toFixed(2))}
      ${ctlSlider('r-gh', 'γ_H (yüksek)', 1, 3, 0.05, 2, (v) => Number(v).toFixed(2))}
      ${ctlSlider('r-c', 'Homomorfik geçiş c', 0.5, 3, 0.1, 1, (v) => Number(v).toFixed(1))}
      ${ctlSeg('seg-noise', 'Periyodik gürültü', [{ v: '1', l: 'Açık' }, { v: '0', l: 'Kapalı' }], '1')}
      ${ctlSeg('seg-shadow', 'Aydınlatma gölgesi', [{ v: '0', l: 'Kapalı' }, { v: '1', l: 'Açık' }], '0')}
    </div>
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Görüntü, 2B FFT spektrumu, maske ve filtrelenmiş çıktı"></canvas></div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-mode', l: 'Etkin filtre', big: true }, { id: 'ro-dc', l: 'DC enerji payı' }, { id: 'ro-peak', l: 'Baskın frekans (DC dışı)' },
        { id: 'ro-peakmag', l: 'Gürültü tepe/içerik' }, { id: 'ro-std', l: 'Std (önce→sonra)' }, { id: 'ro-time', l: 'Hesap süresi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  let srcRGBA = null, result = null;
  let srcLabel = 'Dünya (Apollo 17)';
  const inCv = makeImageCanvas(N, N), outCv = makeImageCanvas(N, N), specCv = makeImageCanvas(N, N), maskCv = makeImageCanvas(N, N);
  const specRgb = new Uint8ClampedArray(N * N * 4);
  const maskRgb = new Uint8ClampedArray(N * N * 4);

  const heatColor = (v) => {
    // koyu lacivert → mavi → pembe → beyaz
    if (v < 0.35) { const k = v / 0.35; return [Math.round(6 + 40 * k), Math.round(14 + 92 * k), Math.round(38 + 170 * k)]; }
    if (v < 0.72) { const k = (v - 0.35) / 0.37; return [Math.round(46 + 194 * k), Math.round(106 + 10 * k), Math.round(208 - 6 * k)]; }
    const k = (v - 0.72) / 0.28; return [Math.round(240 + 15 * k), Math.round(116 + 125 * k), Math.round(202 + 53 * k)];
  };

  const maskFor = (mode) => {
    const { D0, order, notch, gammaL, gammaH, c } = state;
    if (mode === 'lowpass') return (D) => 1 / (1 + Math.pow(D / D0, 2 * order));
    if (mode === 'highpass') return (D) => 1 - 1 / (1 + Math.pow(D / D0, 2 * order));
    if (mode === 'bandpass') { const bw = D0 * 0.3 + 2.5; return (D) => Math.exp(-((D - D0) * (D - D0)) / (2 * bw * bw)); }
    if (mode === 'notch') return (D, kx, ky) => {
      const d1 = Math.hypot(kx - FX, ky - FY), d2 = Math.hypot(kx + FX, ky + FY);
      return (d1 < notch || d2 < notch) ? 0 : 1;
    };
    return (D) => (gammaH - gammaL) * (1 - Math.exp(-c * D * D / (D0 * D0))) + gammaL;
  };

  function recompute() {
    if (!srcRGBA) return;
    const t0 = performance.now();
    const w = N, h = N;
    const base = new Uint8ClampedArray(srcRGBA.data.length);
    // gölge ve periyodik gürültü uygula
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        let shade = 1;
        if (state.shadow) {
          const u = x / (w - 1), v = y / (h - 1);
          shade = 0.2 + 0.8 * Math.exp(-(Math.pow(u - 0.15, 2) + Math.pow(v - 0.22, 2)) / 0.26);
        }
        const nz = state.noise ? state.amp * Math.sin((2 * Math.PI * (FX * x + FY * y)) / N + 0.6) : 0;
        for (let ch = 0; ch < 3; ch++) base[i + ch] = Math.max(0, Math.min(255, srcRGBA.data[i + ch] * shade + nz));
        base[i + 3] = 255;
      }
    }
    const maskFn = maskFor(state.mode);
    const homo = state.mode === 'homo';
    const channels = [];
    let lastRe = null, lastIm = null;
    for (let ch = 0; ch < 3; ch++) {
      const plane = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) plane[i] = base[i * 4 + ch];
      const f = I.filterFrequencyChannel(plane, w, h, maskFn, { logSpace: homo, logAdd: 1, expBack: homo });
      channels.push(f.out);
      if (ch === 0) { lastRe = f.re; lastIm = f.im; }
    }
    const out = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      out[i * 4] = channels[0][i]; out[i * 4 + 1] = channels[1][i]; out[i * 4 + 2] = channels[2][i]; out[i * 4 + 3] = 255;
    }
    if (homo) {
      // γ_L < 1 log-domeninde ortalama parlaklığı düşürür; gösterim için ortalamayı girişe eşle
      const lum = (buf) => { let s = 0; for (let i = 0; i < w * h; i++) s += 0.2126 * buf[i * 4] + 0.7152 * buf[i * 4 + 1] + 0.0722 * buf[i * 4 + 2]; return s / (w * h); };
      const gN = lum(base) / Math.max(1, lum(out));
      for (let i = 0; i < w * h; i++) for (let ch = 0; ch < 3; ch++) out[i * 4 + ch] = I.clamp255(out[i * 4 + ch] * gN);
    }
    // Girişin (gürültülü) luminans spektrumu
    const lum = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) lum[i] = 0.2126 * base[i * 4] + 0.7152 * base[i * 4 + 1] + 0.0722 * base[i * 4 + 2];
    const re = Float64Array.from(lum), im = new Float64Array(w * h);
    I.fft2d(re, im, w, h, false);
    const spec = I.logMagnitudeShifted(re, im, w, h);
    // DC payı ve baskın frekans
    let totalPow = 0, maxPow = -1, peakKx = 0, peakKy = 0, peakVal = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const p = re[y * w + x] ** 2 + im[y * w + x] ** 2;
        totalPow += p;
        const kx = x >= w / 2 ? x - w : x, ky = y >= h / 2 ? y - h : y;
        if (kx === 0 && ky === 0) continue;
        if (p > maxPow) { maxPow = p; peakKx = kx; peakKy = ky; peakVal = Math.hypot(re[y * w + x], im[y * w + x]); }
      }
    }
    const dcFrac = totalPow > 0 ? ((re[0] ** 2 + im[0] ** 2) / totalPow) * 100 : 0;
    // spektrum görüntüsü + maske görüntüsü
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const [r, g, b] = heatColor(spec[i]);
      specRgb[i * 4] = r; specRgb[i * 4 + 1] = g; specRgb[i * 4 + 2] = b; specRgb[i * 4 + 3] = 255;
      const kx = x >= w / 2 ? x - w : x, ky = y >= h / 2 ? y - h : y;
      const Dv = Math.hypot(kx, ky);
      const H = Math.max(0, Math.min(1.6, maskFn(Dv, kx, ky)));
      const t = H / 1.6;
      maskRgb[i * 4] = Math.round(10 + 236 * t); maskRgb[i * 4 + 1] = Math.round(18 + 130 * t); maskRgb[i * 4 + 2] = Math.round(36 + 175 * (1 - Math.abs(t - 0.5) * 1.5)); maskRgb[i * 4 + 3] = 255;
    }
    const stIn = I.imageStats(base, w, h), stOut = I.imageStats(out, w, h);
    const ms = performance.now() - t0;
    result = { base, out, spec, maskFn, dcFrac, peakKx, peakKy, peakVal, stIn, stOut, ms, specRe: lastRe, specIm: lastIm };
    const modeNames = { lowpass: 'Butterworth LP', highpass: 'Butterworth HP', bandpass: 'Gauss bant geçiren', notch: 'Çentik (notch)', homo: 'Homomorfik' };
    setRO(root, 'ro-mode', modeNames[state.mode]);
    setRO(root, 'ro-dc', `%${fmtNum(dcFrac, 1)}`);
    setRO(root, 'ro-peak', `(${peakKx}, ${peakKy})`);
    setRO(root, 'ro-peakmag', state.noise ? `gürültü (${FX}, ${FY})` : `içerik ${fmtNum(peakVal, 1)}`);
    setRO(root, 'ro-std', `${fmtNum(stIn.std, 1)} → ${fmtNum(stOut.std, 1)}`);
    setRO(root, 'ro-time', `${fmtNum(ms, 1)} ms`);
  }

  const loadSource = async () => {
    srcLabel = SAMPLES.find((s) => s.id === state.sample)?.label || state.sample;
    try { srcRGBA = await loadSampleRGBA(state.sample, N); recompute(); } catch (err) { console.warn(err); }
  };

  // Mod değişince gölge varsayılanı: homomorfikte açık, diğerlerinde kapalı
  const setSegUI = (id, val) => {
    const wrap = root.querySelector(`#${id}`);
    if (!wrap) return;
    wrap.querySelectorAll('button[data-v]').forEach((b) => b.classList.toggle('active', b.dataset.v === String(val)));
  };
  bindSeg(root, 'seg-mode', state, 'mode', (v) => {
    const shadowOn = v === 'homo';
    state.shadow = shadowOn;
    setSegUI('seg-shadow', shadowOn ? '1' : '0');
    if (v === 'notch') { state.noise = true; setSegUI('seg-noise', '1'); }
    recompute();
  });
  bindSeg(root, 'seg-sample', state, 'sample', () => loadSource());
  bindRange(root, 'r-d0', state, 'D0', (v) => `${v}`, recompute);
  bindRange(root, 'r-order', state, 'order', (v) => `${v}`, recompute);
  bindRange(root, 'r-notch', state, 'notch', (v) => `${v} px`, recompute);
  bindRange(root, 'r-amp', state, 'amp', (v) => `${v}`, recompute);
  bindRange(root, 'r-gl', state, 'gammaL', (v) => Number(v).toFixed(2), recompute);
  bindRange(root, 'r-gh', state, 'gammaH', (v) => Number(v).toFixed(2), recompute);
  bindRange(root, 'r-c', state, 'c', (v) => Number(v).toFixed(1), recompute);
  bindSeg(root, 'seg-noise', state, 'noise', recompute, (v) => v === '1');
  bindSeg(root, 'seg-shadow', state, 'shadow', recompute, (v) => v === '1');

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const a = accent, b = accent2, amber = '#fbbf24';
    D.text(ctx, '2B FFT & HOMOMORFİK FİLTRE', 28, 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.6 });
    D.text(ctx, srcLabel, 28, 50, { size: 13.5, family: 'body', weight: 600, color: 'rgba(226,236,250,0.82)' });
    D.text(ctx, 'G(u,v) = H(u,v) · F(u,v)', 1252, 32, { size: 14, family: 'mono', color: 'rgba(226,236,250,0.78)', align: 'right' });
    D.text(ctx, '128×128 · radix-2 FFT · gerçek hesaplama', 1252, 52, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });

    const panels = [
      { x: 24, w: 236, title: 'GİRİŞ', sub: state.shadow ? 'gölgeli' : 'eşit ışık' },
      { x: 272, w: 236, title: 'SPEKTRUM', sub: 'log|F| · fftshift' },
      { x: 520, w: 236, title: 'MASKE H(u,v)', sub: 'filtre kazancı' },
      { x: 768, w: 236, title: 'ÇIKIŞ', sub: 'ters FFT' },
      { x: 1016, w: 240, title: 'RADYAL H(D)', sub: '0–64 px' },
    ];
    panels.forEach((p) => {
      D.panel(ctx, p.x, 74, p.w, 236, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
      D.text(ctx, p.title, p.x + 14, 98, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });
      D.text(ctx, p.sub, p.x + p.w - 14, 98, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
    });

    if (srcRGBA && result) {
      inCv.put(result.base); outCv.put(result.out); specCv.put(specRgb); maskCv.put(maskRgb);
      const imgSize = 200, imgY = 106;
      [[inCv, 42], [specCv, 290], [maskCv, 538], [outCv, 786]].forEach(([cv, x]) => {
        ctx.save(); D.roundRect(ctx, x, imgY, imgSize, imgSize, 8); ctx.clip();
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(cv.canvas, x, imgY, imgSize, imgSize);
        ctx.restore();
        D.roundRect(ctx, x, imgY, imgSize, imgSize, 8); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.stroke();
      });

      // Spektrum üzerinde gürültü tepeleri ve DC işareti
      const sx0 = 290, sy0 = imgY, sc = imgSize / N;
      const cx = sx0 + (N / 2) * sc, cy = sy0 + (N / 2) * sc;
      D.circle(ctx, cx, cy, 4, { stroke: amber, lw: 1.4 });
      if (state.noise) {
        [[FX, FY], [-FX, -FY]].forEach(([fx, fy], idx) => {
          const px = sx0 + (N / 2 + fx) * sc, py = sy0 + (N / 2 + fy) * sc;
          const pulse = 1 + 0.15 * Math.sin(t * 3 + idx);
          D.circle(ctx, px, py, (state.mode === 'notch' ? state.notch : 4.2) * sc * pulse, { stroke: a, lw: 1.6 });
          D.glowDot(ctx, px, py, 2.2, a, 8, 0.9);
        });
      }
      // Çıkış üzerinde canlı tarama kutusu
      const sweep = (Math.sin(t * 0.5) * 0.5 + 0.5) * (imgSize - 46);
      ctx.save(); D.roundRect(ctx, 786 + sweep, imgY + 14 + sweep * 0.4, 46, 46, 5);
      ctx.strokeStyle = amber; ctx.lineWidth = 1.6; ctx.shadowColor = amber; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();

      // Radyal kesit paneli
      const RX = 1030, RY = 126, RW = 210, RH = 146;
      D.line(ctx, RX, RY + RH, RX + RW, RY + RH, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
      D.line(ctx, RX, RY, RX, RY + RH, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
      const maxD = 64, maxH = 2.2;
      // yatay ızgara
      for (let k = 1; k <= 3; k++) D.line(ctx, RX, RY + RH - (k * RH) / 3.2, RX + RW, RY + RH - (k * RH) / 3.2, { color: 'rgba(255,255,255,0.06)', lw: 1 });
      const pts = [];
      for (let Dv = 0; Dv <= maxD; Dv += 1) {
        const H = Math.max(0, Math.min(maxH, result.maskFn(Dv, Dv, 0)));
        pts.push([RX + (Dv / maxD) * RW, RY + RH - (H / maxH) * RH]);
      }
      D.polygon(ctx, pts, { fill: D.withAlpha(b, 0.12), stroke: b, lw: 2, closed: false });
      // D0 işaretçisi
      const d0x = RX + (Math.min(maxD, state.D0) / maxD) * RW;
      D.line(ctx, d0x, RY, d0x, RY + RH, { color: a, lw: 1.3, dash: [4, 4] });
      const hAt = Math.max(0, Math.min(maxH, result.maskFn(state.D0, state.D0, 0)));
      const hAtY = RY + RH - (hAt / maxH) * RH;
      D.glowDot(ctx, d0x, hAtY, 4, a, 10, 1);
      D.text(ctx, `D₀=${state.D0} → H=${fmtNum(hAt, 3)}`, RX + 4, RY + 14, { size: 10, family: 'mono', weight: 600, color: amber });
      D.text(ctx, '0', RX, RY + RH + 14, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)' });
      D.text(ctx, '64', RX + RW, RY + RH + 14, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
      D.text(ctx, 'D (merkezden, px)', RX + RW / 2, RY + RH + 14, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'center' });
      D.text(ctx, state.mode === 'homo' ? 'H=(γH−γL)(1−e^(−cD²/D₀²))+γL' : state.mode === 'notch' ? 'H=0 (±(10,6) çevresinde r₀)' : state.mode === 'bandpass' ? 'H=exp(−(D−D₀)²/2bw²)' : 'H=1/(1+(D/D₀)^(2n))', RX + 4, 294, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    }

    // Alt bilgi paneli
    D.panel(ctx, 24, 326, 1232, 178, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
    const infoX = 44;
    D.text(ctx, 'FREKANS ALANINDA NE OLUYOR?', infoX, 354, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.5 });
    const lines = state.mode === 'homo'
      ? [
        'Homomorfik filtre: ln(f) → FFT → H → IFFT → exp. Logaritma, aydınlatma (alçak frekans) ile yansıtmayı (yüksek frekans) toplamsal hale getirir.',
        'γ_L < 1 alçak frekansları bastırıp gölge/ışık farkını düzleştirir; γ_H > 1 yüksek frekansları güçlendirip ayrıntıları belirginleştirir. D₀ geçişin merkezini belirler.',
        '“Aydınlatma gölgesi” açıkken sol üst parlak, sağ alt karanlıktır. Filtre sonrası iki bölge arasındaki ortalama farkın azaldığını istatistiklerden izleyin.',
      ]
      : state.mode === 'notch'
        ? [
          'Periyodik gürültü sin(2π(10x + 6y)/128) uzamsal alanda çapraz dalgalar üretir; spektrumda DC’ye göre simetrik iki parlak tepe olarak belirir: (+10, +6) ve (−10, −6).',
          'Çentik filtre bu iki tepenin çevresindeki r₀ yarıçaplı diskleri sıfırlar. r₀ büyüdükçe gürültü tamamen kaybolur ama fazla büyütmek gerçek görüntü enerjisini de siler.',
          'Gürültüyü kapatıp spektrumu karşılaştırın: tepeler kaybolur ve spektrum yalnızca görüntünün doğal enerji dağılımını gösterir.',
        ]
        : [
          'Spektrumun merkezi DC bileşendir (ortalama parlaklık); merkezden uzaklaştıkça uzamsal frekans artar. Yatay kenarlar düşey eksende, düşey kenarlar yatay eksende enerji üretir.',
          state.mode === 'lowpass' ? 'Alçak geçiren maske yüksek frekansları söndürür: görüntü bulanıklaşır, gürültü azalır. D₀ küçüldükçe bulanıklık artar; Butterworth derecesi n kesimi keskinleştirir.' : state.mode === 'highpass' ? 'Yüksek geçiren maske DC’yi ve alçak frekansları bastırır: kenarlar ve gürültü öne çıkar; ortalama parlaklık sıfıra yaklaştığı için görüntü koyulaşır.' : 'Bant geçiren maske D₀ çevresindeki frekansları tutar: belirli bir ölçekteki dokular seçilir, geri kalanı silinir.',
          state.noise ? 'Periyodik gürültü açıkken spektrumda (+10,+6) ve (−10,−6) çevresinde iki parlak tepe görünür. Çentik moduna geçip bu tepeleri hedefleyin.' : 'Periyodik gürültü kapalı: spektrum yalnızca görüntünün kendi enerjisini gösterir.',
        ];
    lines.forEach((ln, idx) => {
      D.paragraph(ctx, ln, infoX, 382 + idx * 36, 1188, { size: 13.2, weight: 500, color: 'rgba(214,228,246,0.76)', lh: 1.45, maxLines: 2 });
    });
    D.text(ctx, 'İşlem sırası: görüntü → (gölge/gürültü) → 2B FFT → maske çarpımı → 2B ters FFT → görüntü. Maske eşlenik simetrik olduğundan çıkış gerçektir.', infoX, 490, { size: 10.5, family: 'mono', color: 'rgba(196,216,242,0.5)' });
  }

  loadSource();
  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
