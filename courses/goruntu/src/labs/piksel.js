// Lab 01 — Piksel & Histogram Stüdyosu: seviye, kontrast, gama, histogram eşitleme
import * as D from '../engine/draw.js';
import * as I from './imgproc.js';
import {
  LW, LH, labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum,
} from './common.js';
import { SAMPLES, loadSampleRGBA, fileToRGBA, makeImageCanvas } from './samples.js';

const SIZE = 256;

export function render(root, meta, accent = '#f472b6', accent2 = '#7cc4ff') {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-controls g-4">
      ${ctlSeg('seg-sample', 'Görsel kaynağı', SAMPLES.map((s) => ({ v: s.id, l: s.label.split(' ')[0] })), 'earth', { wide: true })}
      ${ctlSlider('r-bright', 'Parlaklık kaydırma', -100, 100, 1, 0, (v) => `${v > 0 ? '+' : ''}${v}`)}
      ${ctlSlider('r-contrast', 'Kontrast çarpanı', 0.4, 2.4, 0.02, 1, (v) => `${fmtNum(v, 2)}×`)}
      ${ctlSlider('r-gamma', 'Gama (γ)', 0.3, 3, 0.05, 1, (v) => `${fmtNum(v, 2)}`)}
      ${ctlSeg('seg-gray', 'Çıktı modu', [{ v: '0', l: 'Renkli' }, { v: '1', l: 'Gri' }], '0')}
      ${ctlSeg('seg-eq', 'Histogram eşitleme', [{ v: '0', l: 'Kapalı' }, { v: '1', l: 'Açık' }], '0')}
    </div>
    <div class="row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px">
      <label class="g-file" title="Kendi fotoğrafınızı yükleyin (tarayıcıda işlenir)">
        <input id="g-upload" type="file" accept="image/*" /> Fotoğraf yükle…
      </label>
      <span class="g-mini-tag" id="g-src-note">Örnek: Dünya (Apollo 17) · 256×256 kırpım · Public domain</span>
    </div>
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Piksel işleme öncesi ve sonrası görüntü, histogram ve LUT eğrisi"></canvas></div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-mean', l: 'Ortalama parlaklık', big: true }, { id: 'ro-std', l: 'Std sapma (kontrast)', big: true },
        { id: 'ro-clip', l: 'Kırpılan piksel' }, { id: 'ro-range', l: 'Kullanılan gri aralık' }, { id: 'ro-gain', l: 'Toplam dönüşüm' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { sample: 'earth', brightness: 0, contrast: 1, gamma: 1, gray: false, eq: false };
  let srcRGBA = null, curName = 'Dünya (Apollo 17) · Public domain';
  let curUploadUrl = null;

  const inCv = makeImageCanvas(SIZE, SIZE);
  const outCv = makeImageCanvas(SIZE, SIZE);

  const compute = () => {
    if (!srcRGBA) return null;
    const out = I.transformRGBA(srcRGBA.data, SIZE, SIZE, {
      brightness: state.brightness, contrast: state.contrast, gamma: state.gamma, equalize: state.eq, gray: state.gray,
    });
    const stIn = I.imageStats(srcRGBA.data, SIZE, SIZE);
    const stOut = I.imageStats(out, SIZE, SIZE);
    const grayIn = I.rgbToGray(srcRGBA.data, SIZE, SIZE);
    const grayOut = I.rgbToGray(out, SIZE, SIZE);
    const hIn = I.histogram(grayIn, 256);
    const hOut = I.histogram(grayOut, 256);
    // Görüntülenen dönüşüm eğrisi (taban LUT / eşitleme LUT’u)
    let lut = new Float32Array(256);
    const tmpLum = new Float32Array(SIZE * SIZE);
    for (let k = 0; k < 256; k++) {
      let v = Math.min(255, Math.max(0, (k - 128) * state.contrast + 128 + state.brightness));
      if (state.gamma !== 1) v = 255 * Math.pow(v / 255, state.gamma);
      lut[k] = v;
    }
    if (state.eq) {
      const baseLut = new Uint8Array(256);
      for (let k = 0; k < 256; k++) baseLut[k] = Math.max(0, Math.min(255, Math.round(lut[k])));
      for (let i = 0; i < SIZE * SIZE; i++) {
        const r = baseLut[srcRGBA.data[i * 4]], g = baseLut[srcRGBA.data[i * 4 + 1]], b = baseLut[srcRGBA.data[i * 4 + 2]];
        tmpLum[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
      lut = Float32Array.from(I.equalizeLut(I.histogram(tmpLum, 256), SIZE * SIZE, 256));
    }
    return { out, stIn, stOut, grayIn, grayOut, hIn, hOut, lut };
  };

  let result = null;
  const recompute = () => {
    result = compute();
    if (!result) return;
    setRO(root, 'ro-mean', `${fmtNum(result.stOut.mean, 1)} / 255`);
    setRO(root, 'ro-std', fmtNum(result.stOut.std, 1));
    setRO(root, 'ro-clip', `%${fmtNum(result.stOut.clippedPct, 2)}`);
    let lo = 0, hi = 255;
    for (let i = 0; i < 256; i++) if (result.hOut[i] > 0) { lo = i; break; }
    for (let i = 255; i >= 0; i--) if (result.hOut[i] > 0) { hi = i; break; }
    setRO(root, 'ro-range', `${lo}–${hi}`);
    setRO(root, 'ro-gain', `${fmtNum(state.contrast, 2)}× · γ ${fmtNum(state.gamma, 2)}${state.eq ? ' · eşit' : ''}`);
  };

  const loadSample = async (id) => {
    curName = SAMPLES.find((s) => s.id === id)?.label || id;
    const note = root.querySelector('#g-src-note');
    if (note) note.textContent = `Örnek: ${curName} · 256×256 kırpım · Public domain`;
    try {
      srcRGBA = await loadSampleRGBA(id, SIZE);
      recompute();
    } catch (err) { console.warn('Örnek yüklenemedi', err); }
  };

  bindSeg(root, 'seg-sample', state, 'sample', (v) => { loadSample(v); });
  bindRange(root, 'r-bright', state, 'brightness', (v) => `${v > 0 ? '+' : ''}${v}`, recompute);
  bindRange(root, 'r-contrast', state, 'contrast', (v) => `${Number(v).toFixed(2)}×`, recompute);
  bindRange(root, 'r-gamma', state, 'gamma', (v) => `${Number(v).toFixed(2)}`, recompute);
  bindSeg(root, 'seg-gray', state, 'gray', recompute, (v) => v === '1');
  bindSeg(root, 'seg-eq', state, 'eq', recompute, (v) => v === '1');

  const upload = root.querySelector('#g-upload');
  upload.addEventListener('change', async () => {
    const file = upload.files && upload.files[0];
    if (!file) return;
    try {
      srcRGBA = await fileToRGBA(file, SIZE);
      curName = `${file.name} · 256×256 kırpım`;
      const note = root.querySelector('#g-src-note');
      if (note) note.textContent = `Yüklenen fotoğraf: ${file.name}`;
      recompute();
    } catch (err) { console.warn(err); }
  });

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const a = accent, b = accent2, amber = '#fbbf24';

    // Başlık şeridi
    D.text(ctx, 'PİKSEL & HİSTOGRAM STÜDYOSU', 28, 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.6 });
    D.text(ctx, curName, 28, 50, { size: 13.5, family: 'body', weight: 600, color: 'rgba(226,236,250,0.82)' });

    // Giriş ve çıkış görüntüleri
    const drawPanel = (x, y, w, h, title, sub) => {
      D.panel(ctx, x, y, w, h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
      D.text(ctx, title, x + 16, y + 25, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
      if (sub) D.text(ctx, sub, x + w - 16, y + 25, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    };
    drawPanel(24, 78, 270, 300, 'GİRİŞ', 'özgün pikseller');
    drawPanel(310, 78, 270, 300, 'ÇIKIŞ', state.eq ? 'eşitlenmiş' : 'işlenmiş');
    if (srcRGBA) {
      inCv.put(srcRGBA.data); outCv.put(result.out);
      ctx.save();
      D.roundRect(ctx, 34, 92, 250, 250, 10); ctx.clip();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(inCv.canvas, 34, 92, 250, 250);
      ctx.restore();
      ctx.save();
      D.roundRect(ctx, 320, 92, 250, 250, 10); ctx.clip();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(outCv.canvas, 320, 92, 250, 250);
      ctx.restore();
      D.roundRect(ctx, 34, 92, 250, 250, 10); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.2; ctx.stroke();
      D.roundRect(ctx, 320, 92, 250, 250, 10); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.2; ctx.stroke();
    } else {
      D.text(ctx, 'Görsel yükleniyor…', 159, 222, { size: 13, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
    }
    // Ok + oynayan tarama noktası
    D.arrow(ctx, 296, 150, 308, 150, { color: b, lw: 2, head: 7 });
    if (srcRGBA && !result) result = compute();

    // Histogram paneli
    const HX = 598, HY = 78, HW = 658, HH = 196;
    D.panel(ctx, HX, HY, HW, HH, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'HİSTOGRAM', HX + 16, HY + 25, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
    D.text(ctx, 'gri seviye 0–255', HX + 104, HY + 25, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    if (result) {
      const hIn = result.hIn, hOut = result.hOut;
      // log ölçekli gösterim (tepeye göre sıkıştırma)
      const logIn = Array.from(hIn, (v) => Math.log1p(v));
      const logOut = Array.from(hOut, (v) => Math.log1p(v));
      const maxV = Math.max(...logIn, ...logOut, 1);
      const px = HX + 18, py = HY + 40, pw = HW - 36, ph = HH - 58;
      // Izgara
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) { const yy = py + (ph * i) / 4; ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + pw, yy); ctx.stroke(); }
      ctx.restore();
      // Giriş histogramı (soluk mavi dolgu)
      ctx.save();
      ctx.beginPath(); ctx.moveTo(px, py + ph);
      for (let k = 0; k < 256; k++) ctx.lineTo(px + (k / 255) * pw, py + ph - (logIn[k] / maxV) * ph);
      ctx.lineTo(px + pw, py + ph); ctx.closePath();
      ctx.fillStyle = 'rgba(124,196,255,0.16)'; ctx.fill();
      ctx.strokeStyle = 'rgba(124,196,255,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.restore();
      // Çıkış histogramı (pembe)
      ctx.save();
      ctx.beginPath(); ctx.moveTo(px, py + ph);
      for (let k = 0; k < 256; k++) ctx.lineTo(px + (k / 255) * pw, py + ph - (logOut[k] / maxV) * ph);
      ctx.lineTo(px + pw, py + ph); ctx.closePath();
      ctx.fillStyle = 'rgba(244,114,182,0.20)'; ctx.fill();
      ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.shadowColor = a; ctx.shadowBlur = 8; ctx.stroke();
      ctx.restore();
      // Eksen etiketleri
      [0, 64, 128, 192, 255].forEach((v) => {
        D.text(ctx, String(v), px + (v / 255) * pw, py + ph + 18, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'center' });
      });
      // Efsane
      D.line(ctx, px + pw - 150, HY + 19, px + pw - 128, HY + 19, { color: 'rgba(124,196,255,0.8)', lw: 2 });
      D.text(ctx, 'giriş', px + pw - 122, HY + 22, { size: 10, family: 'mono', color: 'rgba(212,228,247,0.68)' });
      D.line(ctx, px + pw - 72, HY + 19, px + pw - 50, HY + 19, { color: a, lw: 2.2 });
      D.text(ctx, 'çıkış', px + pw - 44, HY + 22, { size: 10, family: 'mono', color: 'rgba(212,228,247,0.68)' });
    }

    // LUT / dönüşüm eğrisi paneli
    const LX = 598, LY = 292, LWp = 336, LHp = 200;
    D.panel(ctx, LX, LY, LWp, LHp, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'DÖNÜŞÜM EĞRİSİ (LUT)', LX + 16, LY + 25, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.4 });
    {
      const px = LX + 30, py = LY + 42, pw = LWp - 52, ph = LHp - 72;
      D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
      D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
      D.line(ctx, px, py + ph, px + pw, py, { color: 'rgba(255,255,255,0.18)', lw: 1, dash: [4, 5] });
      const lut = result ? result.lut : new Float32Array(256).map((_, k) => k);
      ctx.save();
      ctx.beginPath();
      for (let k = 0; k < 256; k++) {
        const xx = px + (k / 255) * pw, yy = py + ph - (Math.max(0, Math.min(255, lut[k])) / 255) * ph;
        if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke();
      ctx.restore();
      // Kılavuz: canlı örnekleme noktası eğri üzerinde gezinsin
      const u = (Math.sin(t * 0.7) * 0.5 + 0.5);
      const lv = Math.round(u * 255);
      const ox = px + (lv / 255) * pw, oy = py + ph - (Math.max(0, Math.min(255, lut[lv])) / 255) * ph;
      D.line(ctx, ox, py + ph, ox, oy, { color: D.withAlpha(amber, 0.4), lw: 1, dash: [3, 4] });
      D.glowDot(ctx, ox, oy, 3.8, amber, 10, 1);
      D.text(ctx, `${k2(lv)} → ${k2(Math.round(lut[lv]))}`, Math.min(ox + 10, px + pw - 70), Math.max(py + 14, oy - 8), { size: 10, family: 'mono', weight: 600, color: amber });
      D.text(ctx, 'giriş', px + pw, py + ph + 22, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'right' });
      D.text(ctx, 'çıkış', px + 2, py - 8, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.45)', baseline: 'bottom' });
    }

    // Bilgi / formül paneli
    const IX = 950, IY = 292, IW = 306, IH = 200;
    D.panel(ctx, IX, IY, IW, IH, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'NOKTASAL İŞLEM', IX + 16, IY + 25, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
    D.text(ctx, 's = clip( (r − 128)·c + 128 + b )', IX + 16, IY + 56, { size: 14.5, family: 'mono', color: '#f4f8fd' });
    D.text(ctx, 's = 255 · (s / 255)^γ', IX + 16, IY + 82, { size: 14.5, family: 'mono', color: '#f4f8fd' });
    D.text(ctx, `b = ${state.brightness > 0 ? '+' : ''}${state.brightness}   c = ${Number(state.contrast).toFixed(2)}   γ = ${Number(state.gamma).toFixed(2)}`, IX + 16, IY + 110, { size: 12.5, family: 'mono', weight: 600, color: amber });
    if (result) {
      D.text(ctx, `Giriş: ort ${fmtNum(result.stIn.mean, 1)} · std ${fmtNum(result.stIn.std, 1)}`, IX + 16, IY + 140, { size: 11.5, family: 'body', color: 'rgba(214,228,246,0.75)' });
      D.text(ctx, `Çıkış: ort ${fmtNum(result.stOut.mean, 1)} · std ${fmtNum(result.stOut.std, 1)}`, IX + 16, IY + 160, { size: 11.5, family: 'body', color: 'rgba(214,228,246,0.75)' });
      D.text(ctx, state.eq ? 'Eşitleme: CDF tabanlı, renk tonu korunur.' : state.gray ? 'Gri mod: Y = 0.2126R + 0.7152G + 0.0722B' : 'Renkli mod: işlem kanal başına uygulanır.', IX + 16, IY + 182, { size: 10.5, family: 'mono', color: 'rgba(196,216,242,0.52)' });
    }
  }
  const k2 = (n) => String(n).padStart(3, ' ');

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  loadSample('earth');
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); if (curUploadUrl) URL.revokeObjectURL(curUploadUrl); } };
}
