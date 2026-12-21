// Lab 01 — IQ Karıştırıcı & Negatif Frekans (gerçek FFT, karma çarpma, IQ dengesizliği)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, setVal, fmtNum, LW, LH } from './common.js';

const { TAU, clamp, withAlpha, mod } = D;
const { COL } = K;
const FS = 48000;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="IQ karıştırıcı ve negatif frekans laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-dir', 'Sinyal türü', [{ v: 'pos', l: 'e^(+jωt) turuncu' }, { v: 'neg', l: 'e^(−jωt) eşlenik' }, { v: 'real', l: 'cos(ωt) gerçek' }], 'pos', { wide: true })}
      ${ctlSlider('r-f0', 'İşaret frekansı |f₀|', 0.5, 18, 0.5, 6, (v) => `${fmtNum(v, 1)} kHz`)}
      ${ctlToggle('t-mixer', 'Karıştırıcı açık', true, '× e^(−j2π f_mix n)')}
      ${ctlSlider('r-fmix', 'Karıştırıcı frekansı f_mix', -18, 18, 0.5, 4, (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 1)} kHz`)}
      ${ctlToggle('t-imbalance', 'IQ dengesizliği ekle', false, 'DC + %8 kazanç + 3° faz')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-dir', l: 'Dönüş yönü' }, { id: 'ro-f0', l: 'İşaret frekansı' }, { id: 'ro-fmix', l: 'NCO frekansı' }, { id: 'ro-fout', l: 'Karıştırma sonrası' }, { id: 'ro-irr', l: 'Görüntü bastırma' }, { id: 'ro-imgs', l: 'Spektrumda çizgi' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { dir: 'pos', f0: 6, fmix: 4, mixer: true, imbalance: false };
  bindSeg(root, 'seg-dir', state, 'dir');
  bindRange(root, 'r-f0', state, 'f0', (v) => `${fmtNum(v, 1)} kHz`);
  bindRange(root, 'r-fmix', state, 'fmix', (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 1)} kHz`);
  bindToggle(root, 't-mixer', state, 'mixer');
  bindToggle(root, 't-imbalance', state, 'imbalance');
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  function buildIQ(n, t, withImbalance) {
    const f0 = (state.dir === 'neg' ? -1 : 1) * state.f0 * 1000 / FS;
    const tq = Math.floor(t * 12);
    const iq = new Array(n);
    for (let k = 0; k < n; k++) {
      const nk = k + Math.floor(t * 18); // zamanla dönen fazör
      let re, im;
      if (state.dir === 'real') {
        re = Math.cos(TAU * f0 * nk + 0.3); im = 0;
      } else {
        re = Math.cos(TAU * f0 * nk + 0.3); im = Math.sin(TAU * f0 * nk + 0.3);
      }
      im += DSP.gauss(500 + tq * 1.3 + k * 1.7) * 0.006;
      re += DSP.gauss(900 + tq * 1.3 + k * 2.1) * 0.006;
      if (withImbalance) {
        const eps = 0.08, dphi = (3 * Math.PI) / 180, dc = 0.035;
        const I2 = re * (1 + eps / 2) + dc;
        const q0 = im * (1 - eps / 2);
        im = q0 * Math.cos(dphi) + I2 * Math.sin(dphi) + dc * 0.6;
        re = I2;
      }
      iq[k] = [re, im];
    }
    return iq;
  }

  function draw(t) {
    prepare();
    labBg(ctx, COL.cyan, COL.violet);
    const N = 256;
    const iq = buildIQ(N, t, state.imbalance);
    const f0 = (state.dir === 'neg' ? -1 : 1) * state.f0 * 1000 / FS;
    const fm = state.fmix * 1000 / FS;
    const mixed = state.mixer ? DSP.mixFrequency(iq, fm) : iq;
    const binsIn = DSP.spectrumDb(iq, { fftSize: N, window: 'hann' });
    const binsOut = DSP.spectrumDb(mixed, { fftSize: N, window: 'hann' });

    // --- IQ düzlemi ---
    K.iqPlane(ctx, 22, 12, 342, { span: 1.6, color: COL.cyan });
    // draw plane again properly: use helper with returned coords
    // (K.iqPlane already draws frame; draw overlays using computed coords)
    const plane = { x: 22, y: 12, size: 342, cx: 22 + 171, cy: 12 + 171, sc: (342 / 2 - 14) / 1.6, mx: (v) => 22 + 171 + v * ((342 / 2 - 14) / 1.6), my: (v) => 12 + 171 - v * ((342 / 2 - 14) / 1.6) };
    K.panelHead(ctx, 36, 36, 'IQ DÜZLEMİ — DÖNEN FAZÖR', state.dir === 'pos' ? 'pozitif frekans: saat yönü tersi' : state.dir === 'neg' ? 'negatif frekans: saat yönü' : 'gerçek kosinüs: iki zıt fazör', COL.cyan);
    const fDraw = (state.dir === 'neg' ? -1 : 1) * Math.max(0.35, state.f0 / 6);
    for (let k = 36; k >= 1; k--) {
      const a = TAU * fDraw * 0.25 * (t - k * 0.035) + 0.3;
      const r = state.dir === 'real' ? Math.cos(a) : 1.0;
      const q = state.dir === 'real' ? 0 : Math.sin(a);
      D.circle(ctx, plane.mx(r), plane.my(q), 2.4, { fill: withAlpha(state.dir === 'neg' ? COL.violet : COL.cyan, 0.5 * (1 - k / 38)) });
    }
    const ang = TAU * fDraw * 0.25 * t + 0.3;
    const rr = state.dir === 'real' ? Math.cos(ang) : 1.0, qq = state.dir === 'real' ? 0 : Math.sin(ang);
    const px = plane.mx(rr), py = plane.my(qq);
    D.line(ctx, plane.cx, plane.cy, px, py, { color: COL.cyan, lw: 3.4 });
    D.line(ctx, px, py, px, plane.cy, { color: COL.cyan, lw: 1.5, dash: [4, 4] });
    D.line(ctx, px, py, plane.cx, py, { color: COL.violet, lw: 1.5, dash: [4, 4] });
    if (state.dir === 'real') {
      const px2 = plane.mx(-rr), py2 = plane.my(-qq);
      D.line(ctx, plane.cx, plane.cy, px2, py2, { color: COL.violet, lw: 2.4, alpha: 0.7 });
    }
    D.glowDot(ctx, px, py, 6, '#fff', 16, 1);
    D.circle(ctx, plane.cx, plane.cy, plane.sc, { stroke: withAlpha(COL.amber, 0.25), lw: 1.2, dash: [3, 5] });
    D.text(ctx, state.dir === 'neg' ? '↻ saat yönü' : state.dir === 'real' ? '↔ iki yön' : '↺ saat yönü tersi', 190, 334, { size: 11.5, family: 'mono', weight: 700, color: state.dir === 'neg' ? COL.violet : COL.cyan, align: 'center' });

    // --- Giriş spektrumu ---
    const drawSpec = (x, y, w, h, bins, title, sub, col) => {
      K.frame(ctx, x, y, w, h, { corners: col });
      K.panelHead(ctx, x + 18, y + 26, title, sub, col);
      const px0 = x + 48, py0 = y + 58, pw = w - 70, ph = h - 84;
      K.spectrumAxes(ctx, px0, py0, pw, ph, { minDb: -74, maxDb: 4, dbStep: 20, color: col, fLabels: ['−24 kHz', '0', '+24 kHz'], yLabel: 'dB' });
      K.spectrumPlot(ctx, px0, py0, pw, ph, bins, { minDb: -74, maxDb: 4, color: col, lw: 2.2, glow: 9, fillAlpha: 0.17 });
      return { px0, py0, pw, ph };
    };
    const A1 = drawSpec(380, 12, 428, 342, binsIn, 'GİRİŞ SPEKTRUMU — GERÇEK FFT', state.dir === 'pos' ? 'tek yan bant: +f₀' : state.dir === 'neg' ? 'tek yan bant: −f₀ (eşlenik)' : 'gerçek sinyal: ±f₀ simetrik', COL.cyan);
    const f0k = state.f0; // kHz
    const fx1 = (khz) => A1.px0 + (khz / 24 + 0.5) * A1.pw;
    if (state.dir === 'pos') D.tag(ctx, fx1(f0k), A1.py0 + 16, '+f₀ tek çizgi', { color: COL.cyan, bg: 'rgba(76,201,240,0.14)', border: withAlpha(COL.cyan, 0.45), size: 10, align: 'center', upper: false });
    if (state.dir === 'neg') D.tag(ctx, fx1(-f0k), A1.py0 + 16, '−f₀ (negatif frekans)', { color: COL.violet, bg: 'rgba(180,140,255,0.16)', border: withAlpha(COL.violet, 0.45), size: 10, align: 'center', upper: false });
    if (state.dir === 'real') {
      D.tag(ctx, fx1(-f0k), A1.py0 + 16, '−f₀', { color: COL.violet, bg: 'rgba(180,140,255,0.14)', border: withAlpha(COL.violet, 0.45), size: 10, align: 'center', upper: false });
      D.tag(ctx, fx1(f0k), A1.py0 + 16, '+f₀', { color: COL.cyan, bg: 'rgba(76,201,240,0.14)', border: withAlpha(COL.cyan, 0.45), size: 10, align: 'center', upper: false });
    }
    if (state.imbalance) {
      const imgF = state.dir === 'real' ? f0k : -f0k;
      D.tag(ctx, fx1(imgF), A1.py0 + 38, 'hayalet (ayna)', { color: COL.coral, bg: 'rgba(255,122,107,0.14)', border: withAlpha(COL.coral, 0.45), size: 9.8, align: 'center', upper: false });
      D.text(ctx, 'DC', fx1(0) + 4, A1.py0 + 42, { size: 9.8, family: 'mono', weight: 700, color: COL.amber });
    }

    // --- Çıkış spektrumu ---
    const A2 = drawSpec(824, 12, 434, 342, binsOut, state.mixer ? 'KARIŞTIRMA ÇIKIŞI — GERÇEK FFT' : 'ÇIKIŞ — KARIŞTIRICI KAPALI', state.mixer ? `× e^(−j2π·${fmtNum(state.fmix, 1)} kHz·n)` : 'giriş doğrudan çıkışa', COL.violet);
    const fOut = ((f0 * 1000 - (state.mixer ? fm * FS : 0)) % FS + FS) % FS;
    const fOutK = (fOut > FS / 2 ? fOut - FS : fOut) / 1000;
    const fx2 = (khz) => A2.px0 + (khz / 24 + 0.5) * A2.pw;
    if (state.mixer) {
      K.vLine(ctx, A2.px0, A2.py0, A2.pw, A2.ph, state.fmix / 24 / 2 + 0.5, { color: COL.amber, dash: [4, 5], alpha: 0.7 });
      D.text(ctx, `NCO ${state.fmix > 0 ? '+' : ''}${fmtNum(state.fmix, 1)}k`, fx2(state.fmix) + 5, A2.py0 + A2.ph - 8, { size: 9.4, family: 'mono', weight: 700, color: COL.amber });
    }
    D.tag(ctx, fx2(fOutK), A2.py0 + 16, `çıkış ${fOutK > 0 ? '+' : ''}${fmtNum(fOutK, 1)} kHz`, { color: COL.violet, bg: 'rgba(180,140,255,0.16)', border: withAlpha(COL.violet, 0.5), size: 10, align: 'center', upper: false });
    if (state.dir === 'real' && state.mixer) {
      const f2 = ((-f0 * 1000 - fm * FS) % FS + FS) % FS; const f2k = (f2 > FS / 2 ? f2 - FS : f2) / 1000;
      D.tag(ctx, fx2(f2k), A2.py0 + 38, `${f2k > 0 ? '+' : ''}${fmtNum(f2k, 1)} kHz`, { color: 'rgba(220,232,247,0.82)', bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.2)', size: 9.8, align: 'center', upper: false });
    }

    // --- alt bilgi kartları ---
    const iy = 368;
    K.frame(ctx, 22, iy, 404, 134, { corners: COL.amber });
    K.panelHead(ctx, 40, iy + 26, 'DÖNÜŞ YÖNÜ = FREKANSIN İŞARETİ', null, COL.amber);
    D.paragraph(ctx, state.dir === 'pos' ? 'e^(+jωt) birim çemberde saat yönünün tersine döner; spektrumda yalnız +f₀ çizgisi vardır.' : state.dir === 'neg' ? 'e^(−jωt) eşlenik üsteldir, saat yönünde döner ve −f₀’da tek çizgi verir. Negatif frekans yön bilgisidir.' : 'cos(ωt) = ½(e^(+jωt) + e^(−jωt)): iki zıt fazör, ±f₀’da simetrik iki çizgi. Gerçek sensör frekans işaretini ayırt edemez.', 40, iy + 56, 368, { size: 11.6, color: 'rgba(220,232,247,0.78)', lh: 1.45, maxLines: 4 });

    K.frame(ctx, 444, iy, 404, 134, { corners: COL.violet });
    K.panelHead(ctx, 462, iy + 26, 'KARMA KARIŞTIRMA', null, COL.violet);
    D.paragraph(ctx, state.mixer ? `Giriş e^(−j2π·${fmtNum(state.fmix, 1)} kHz·n) ile çarpılır: tüm çizgiler ${fmtNum(-state.fmix, 1)} kHz kayar. Çıkış frekansı ${fOutK > 0 ? '+' : ''}${fmtNum(fOutK, 1)} kHz (fs/2 = 24 kHz içinde katlandı).` : 'Karıştırıcı kapalı: çıkış spektrumu girişle aynı. Karıştırıcıyı açıp f_mix’i kaydırın.', 462, iy + 56, 368, { size: 11.6, color: 'rgba(220,232,247,0.78)', lh: 1.45, maxLines: 4 });

    K.frame(ctx, 866, iy, 392, 134, { corners: COL.green });
    K.panelHead(ctx, 884, iy + 26, 'NE GÖRÜYORSUN?', null, COL.green);
    D.paragraph(ctx, state.imbalance ? 'IQ dengesizliği açık: DC lekesi ve istenen tonun aynası olan hayalet belirdi. Dengesizliği kapatınca hayalet kaybolur.' : (state.dir === 'real' ? 'Gerçek sinyalde ±f₀ aynı güçte. Karıştırıcıyla sağa/sola kaydırınca iki çizgi birlikte hareket eder.' : 'Temiz karma ton: tek çizgi, hayalet yok. Eşleniğe geçince nokta ve çizgi ters yöne döner.'), 884, iy + 56, 356, { size: 11.6, color: 'rgba(220,232,247,0.78)', lh: 1.45, maxLines: 4 });

    // --- HTML okumalar ---
    ro('ro-dir', state.dir === 'pos' ? 'saat yönü tersi (+)' : state.dir === 'neg' ? 'saat yönü (−)' : 'çift yön (gerçek)');
    ro('ro-f0', `${fmtNum(state.f0, 1)} kHz`);
    ro('ro-fmix', state.mixer ? `${state.fmix > 0 ? '+' : ''}${fmtNum(state.fmix, 1)} kHz` : 'kapalı');
    ro('ro-fout', `${fOutK > 0 ? '+' : ''}${fmtNum(fOutK, 1)} kHz`);
    // IRR: tek bin DFT ile istenen ve görüntü
    let irrText = '∞ (temiz)';
    if (state.imbalance) {
      const ampAt = (fcyc) => { let sr = 0, si = 0; for (let k = 0; k < N; k++) { const nk = k + Math.floor(t * 18); sr += iq[k][0] * Math.cos(-TAU * fcyc * nk) - iq[k][1] * Math.sin(-TAU * fcyc * nk); si += iq[k][0] * Math.sin(-TAU * fcyc * nk) + iq[k][1] * Math.cos(-TAU * fcyc * nk); } return Math.hypot(sr, si) / N; };
      const ad = ampAt(Math.abs(f0)), ai = ampAt(-Math.abs(f0));
      irrText = `${fmtNum(clamp(20 * Math.log10(ad / Math.max(ai, 1e-6)), 0, 40), 1)} dB`;
    }
    ro('ro-irr', irrText);
    ro('ro-imgs', state.dir === 'real' ? '±f₀ (2 çizgi)' : state.imbalance ? 'f₀ + hayalet' : 'tek çizgi');
    // preset chips
    D.text(ctx, 'FS 48 kS/s · N 256 · RBW 187,5 Hz', 40, 512 - 2, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.0)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
