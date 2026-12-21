// Lab 03 — Frekans Atlama vs Takip Edici: dwell, yakalama süresi, bant genişliği, BER
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

// Abramowitz–Stegun 7.1.26 erfc yaklaşımı (|hata| < 1.5e-7)
function erfc(x) {
  const z = Math.abs(x);
  const tt = 1 / (1 + 0.5 * z);
  const ans = tt * Math.exp(-z * z - 1.26551223 + tt * (1.00002368 + tt * (0.37409196 + tt * (0.09678418 + tt * (-0.18628806 + tt * (0.27886807 + tt * (-1.13520398 + tt * (1.48851587 + tt * (-0.82215223 + tt * 0.17087277)))))))));
  return x >= 0 ? ans : 2 - ans;
}
const berBpsk = (ebn0Db, jsLin = 0) => {
  const g = 10 ** (ebn0Db / 10);
  const eff = 1 / (1 / g + jsLin); // Eb/(N0+J0)
  return Math.min(0.5, 0.5 * erfc(Math.sqrt(eff)));
};

function activeJam(state) {
  const dwellMs = 1000 / state.hopRate;
  const B_H = state.hopBand * 1e6;
  const B_s = Math.max(1e3, state.symRate * 1e3); // BPSK ana lob yaklaşık sembol hızı
  const jsLinMatched = 10 ** (state.jsDb / 10);
  if (state.jammer === 'follower') {
    const f = state.acqMs < dwellMs ? D.clamp(1 - state.acqMs / dwellMs, 0, 1) : 0;
    return { dwellMs, B_H, B_s, jamFrac: f, hitProb: 1, inBandJsDb: state.jsDb, jsLin: jsLinMatched, bwLossDb: 0, symbolsPerDwell: state.symRate * 1000 / state.hopRate };
  }
  const frac = D.clamp(state.jamBandFrac, 0.02, 1);
  const B_j = Math.max(B_s, frac * B_H);
  const lossDb = 10 * Math.log10(B_j / B_s);
  const inBandJsDb = state.jsDb - lossDb;
  const jsLin = 10 ** (inBandJsDb / 10);
  const hitProb = Math.min(1, frac);
  return { dwellMs, B_H, B_s, jamFrac: hitProb, hitProb, inBandJsDb, jsLin, bwLossDb: lossDb, symbolsPerDwell: state.symRate * 1000 / state.hopRate };
}

function compute(state) {
  const a = activeJam(state);
  const cleanBer = berBpsk(state.ebno);
  const jamBer = berBpsk(state.ebno, a.jsLin);
  const avgBer = (1 - a.jamFrac) * cleanBer + a.jamFrac * jamBer;
  return { ...a, cleanBer, jamBer, avgBer };
}
const fmtSci = (v) => {
  if (!Number.isFinite(v) || v <= 0) return '0';
  if (v >= 0.01) return fmtNum(v, 4);
  const e = Math.floor(Math.log10(v));
  const m = v / 10 ** e;
  return `${fmtNum(m, 2)}×10^${e}`;
};
const fmtRate = (v) => (v >= 1000 ? `${fmtNum(v / 1000, 1)} khop/s` : `${fmtNum(v, 0)} hop/s`);

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Frekans atlama ve karıştırıcı yarışı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-jammer', 'Karıştırıcı türü', [{ v: 'follower', l: 'Takip edici' }, { v: 'barrage', l: 'Tam baraj' }, { v: 'partial', l: 'Kısmi bant' }], 'follower', { wide: true })}
      ${ctlSlider('r-hop', 'Atlama hızı (hop rate)', 50, 5000, 50, 500, fmtRate)}
      ${ctlSlider('r-sym', 'Sembol hızı', 5, 100, 5, 20, (v) => `${fmtNum(v, 0)} ksym/s`)}
      ${ctlSlider('r-band', 'Atlama bandı B_H', 20, 200, 10, 100, (v) => `${fmtNum(v, 0)} MHz`)}
      ${ctlSlider('r-acq', 'Takipçi yakalama süresi', 0.05, 5, 0.05, 0.4, (v) => `${fmtNum(v, 2)} ms`)}
      ${ctlSlider('r-js', 'Eşleşmiş bant J/S', 0, 40, 1, 20, (v) => `${fmtNum(v, 0)} dB`)}
      ${ctlSlider('r-jfrac', 'Karıştırıcı bant oranı B_j/B_H', 0.05, 1, 0.01, 0.15, (v) => `${fmtNum(v * 100, 0)} %`)}
      ${ctlSlider('r-ebno', 'Temiz Eb/N0', 0, 16, 0.5, 10, (v) => `${fmtNum(v, 1)} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-dwell', l: 'Dwell (kanalda kalma)', big: false }, { id: 'ro-sym', l: 'Sembol / dwell' },
        { id: 'ro-jam', l: 'Karıştırılan oran', big: true }, { id: 'ro-inband', l: 'Bant içi J/S' },
        { id: 'ro-ber', l: 'Ortalama BER', big: true }, { id: 'ro-clean', l: 'Temiz BER' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { jammer: 'follower', hopRate: 500, symRate: 20, hopBand: 100, acqMs: 0.4, jsDb: 20, jamBandFrac: 0.15, ebno: 10 };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindSeg(root, 'seg-jammer', state, 'jammer', () => syncControls());
  bindRange(root, 'r-hop', state, 'hopRate', fmtRate);
  bindRange(root, 'r-sym', state, 'symRate', (v) => `${fmtNum(v, 0)} ksym/s`);
  bindRange(root, 'r-band', state, 'hopBand', (v) => `${fmtNum(v, 0)} MHz`);
  bindRange(root, 'r-acq', state, 'acqMs', (v) => `${fmtNum(v, 2)} ms`);
  bindRange(root, 'r-js', state, 'jsDb', (v) => `${fmtNum(v, 0)} dB`);
  bindRange(root, 'r-jfrac', state, 'jamBandFrac', (v) => `${fmtNum(v * 100, 0)} %`);
  bindRange(root, 'r-ebno', state, 'ebno', (v) => `${fmtNum(v, 1)} dB`);
  const acqCtl = root.querySelector('#r-acq')?.closest('.ctl');
  const fracCtl = root.querySelector('#r-jfrac')?.closest('.ctl');
  function syncControls() {
    if (acqCtl) { acqCtl.style.opacity = state.jammer === 'follower' ? '1' : '0.38'; acqCtl.style.pointerEvents = state.jammer === 'follower' ? 'auto' : 'none'; }
    if (fracCtl) { fracCtl.style.opacity = state.jammer === 'follower' ? '0.38' : '1'; fracCtl.style.pointerEvents = state.jammer === 'follower' ? 'none' : 'auto'; }
  }
  syncControls();

  function draw(t) {
    prepare();
    labBg(ctx, '#ff5d73', '#ffb347');
    const accent = '#ff5d73', accent2 = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff', red = '#ff7a8a';
    const c = compute(state);
    ro('ro-dwell', `${fmtNum(c.dwellMs, 2)} ms`);
    ro('ro-sym', fmtNum(c.symbolsPerDwell, 1));
    ro('ro-jam', state.jammer === 'follower' ? `%${fmtNum(c.jamFrac * 100, 0)} dwell` : `%${fmtNum(c.hitProb * 100, 0)} hop isabet`);
    ro('ro-inband', `${fmtNum(c.inBandJsDb, 1)} dB`);
    ro('ro-ber', fmtSci(c.avgBer));
    ro('ro-clean', fmtSci(c.cleanBer));

    // ============ SOL ÜST: FREKANS–ZAMAN (SPEKTROGRAM) ============
    const Sx = 18, Sy = 14, Sw = 632, Sh = 300;
    D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'FREKANS–ZAMAN · ATLAMA DESENİ VE KARIŞTIRICI', Sx + 18, Sy + 23, { size: 10.6, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const fx0 = Sx + 56, fy0 = Sy + 46, fw = Sw - 80, fh = Sh - 84;
    // ızgara
    const fMinG = 0, fMaxG = state.hopBand;
    const FX = (mhz) => fx0 + (D.clamp(mhz, fMinG, fMaxG) / fMaxG) * fw;
    D.text(ctx, 'frekans →', fx0 + fw, Sy + Sh - 12, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'right' });
    for (let i = 0; i <= 4; i++) {
      const mhz = (i / 4) * fMaxG;
      D.line(ctx, FX(mhz), fy0, FX(mhz), fy0 + fh, { color: 'rgba(255,255,255,0.045)', lw: 1 });
      D.text(ctx, `${fmtNum(mhz, 0)}`, FX(mhz), fy0 + fh + 16, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'center' });
    }
    D.text(ctx, 'MHz', FX(fMaxG) + 16, fy0 + fh + 16, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'center' });
    // kısmi bant / baraj karıştırıcı bandı
    if (state.jammer !== 'follower') {
      const bwFrac = D.clamp(state.jamBandFrac, 0.02, 1);
      const bandX = fx0 + fw * 0.08;
      ctx.save();
      ctx.fillStyle = D.withAlpha(accent2, 0.10);
      ctx.fillRect(bandX, fy0, fw * bwFrac * 0.84, fh);
      ctx.strokeStyle = D.withAlpha(accent2, 0.42); ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.strokeRect(bandX, fy0, fw * bwFrac * 0.84, fh);
      ctx.restore();
      D.text(ctx, `karıştırıcı bandı · ${fmtNum(bwFrac * 100, 0)} % B_H`, bandX + 8, fy0 + 14, { size: 9, family: 'mono', weight: 600, color: accent2 });
    }
    // satırlar: geçmiş hop'lar yukarıda, güncel altta; yumuşak kaydırma
    const rows = 12;
    const rowH = fh / rows;
    const Nch = 48;
    const hopAt = (n) => ({ f: D.rand(n * 3.71 + 5.3), hop: n });
    const visBase = t * 2.2; // satır kaydırma hızı
    const baseN = Math.floor(visBase);
    const frac = visBase - baseN;
    for (let r = 0; r < rows; r++) {
      const idx = baseN - (rows - 2 - r); // yukarıdan aşağıya eski→yeni
      const yy = fy0 + r * rowH - frac * rowH;
      if (yy < fy0 - rowH || yy > fy0 + fh) continue;
      const { f } = hopAt(idx);
      const freq = (Math.floor(f * Nch) + 0.5) / Nch * fMaxG;
      const cellW = Math.max(7, fw / Nch * 0.8);
      // hop hücresi
      const isCurrent = r === rows - 2;
      ctx.save();
      ctx.fillStyle = D.withAlpha(isCurrent ? cyan : violet, isCurrent ? 0.5 : 0.26);
      D.roundRect(ctx, FX(freq) - cellW / 2, Math.max(fy0, yy + 2), cellW, Math.max(3, rowH - 4), 2); ctx.fill();
      ctx.restore();
      // karıştırıcı etkisi
      if (state.jammer === 'follower') {
        if (c.jamFrac > 0 && rowH > 6) {
          const jf = D.clamp(1 - (state.acqMs / c.dwellMs), 0, 1);
          const jamW = cellW * jf * 1.5;
          ctx.save();
          ctx.fillStyle = D.withAlpha(accent2, 0.72);
          ctx.fillRect(FX(freq) - cellW / 2, Math.max(fy0, yy + 2 + rowH * 0.35), Math.max(1, jamW), Math.max(2, rowH * 0.3));
          ctx.restore();
        }
        // takipçi tarama izi (canlı)
        if (isCurrent) {
          const searchX = FX(freq) + Math.sin(t * 4) * 6;
          D.circle(ctx, searchX, yy + rowH / 2, 8, { stroke: D.withAlpha(accent2, 0.55), lw: 1.3 });
          D.line(ctx, fx0, yy + rowH / 2, fx0 + fw, yy + rowH / 2, { color: D.withAlpha(accent2, 0.22), lw: 1 });
        }
      } else {
        const bwFrac = D.clamp(state.jamBandFrac, 0.02, 1);
        const bandLo = 0.08, bandHi = 0.08 + 0.84 * bwFrac;
        if (f >= bandLo * 0 + 0.08 * 1 && f <= bandHi) { /* görsel isabet (aşağıda gerçek isabet hesabı) */ }
      }
    }
    // yatay zaman çizgisi (şimdi)
    const nowY = fy0 + fh - rowH * 0.25;
    D.line(ctx, fx0, nowY, fx0 + fw, nowY, { color: D.withAlpha('#ffffff', 0.22), lw: 1 });
    // canlı hop imleci
    const curF = hopAt(baseN).f;
    const curFreq = (Math.floor(curF * Nch) + 0.5) / Nch * fMaxG;
    D.glowDot(ctx, FX(curFreq), nowY, 3, cyan, 12, 0.9);
    // zaman ekseni etiketi
    D.text(ctx, 'zaman ↑', fx0 - 22, fy0 + 12, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.42)' });
    D.text(ctx, `sembol süresi ${fmtNum(1e6 / (state.symRate * 1000), 1)} µs`, fx0 + fw, Sy + 23, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });

    // ============ SAĞ ÜST: BER – ATLAMA HIZI ============
    const Bx = 664, By = 14, Bw = 598, Bh = 300;
    D.panel(ctx, Bx, By, Bw, Bh, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'ORTALAMA BER – ATLAMA HIZI', Bx + 18, By + 23, { size: 10.6, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const bx0 = Bx + 62, by0 = By + 52, bw2 = Bw - 92, bh2 = Bh - 106;
    const hopMin = 50, hopMax = 5000, berMinLog = -8, berMaxLog = -1;
    const BX = (hr) => bx0 + ((Math.log10(hr) - Math.log10(hopMin)) / (Math.log10(hopMax) - Math.log10(hopMin))) * bw2;
    const BY = (ber) => by0 + bh2 - ((D.clamp(Math.log10(Math.max(ber, 1e-12)), berMinLog, berMaxLog) - berMinLog) / (berMaxLog - berMinLog)) * bh2;
    for (let k = 0; k <= 4; k++) {
      const lk = berMaxLog - k * ((berMaxLog - berMinLog) / 4);
      const yy = by0 + (k * bh2) / 4;
      D.line(ctx, bx0, yy, bx0 + bw2, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 });
      D.text(ctx, `1e${lk}`, bx0 - 9, yy, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right', baseline: 'middle' });
    }
    [50, 200, 500, 2000, 5000].forEach((hr) => {
      const xx = BX(hr);
      D.line(ctx, xx, by0, xx, by0 + bh2, { color: 'rgba(255,255,255,0.04)', lw: 1 });
      D.text(ctx, hr >= 1000 ? `${hr / 1000}k` : `${hr}`, xx, by0 + bh2 + 16, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
    });
    D.text(ctx, 'hop/s (log)', bx0 + bw2, by0 + bh2 + 29, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.42)', align: 'right' });
    D.text(ctx, 'BER', bx0, by0 - 8, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
    // eğri
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const hr = 10 ** (Math.log10(hopMin) + (i / 100) * (Math.log10(hopMax) - Math.log10(hopMin)));
      const cc = compute({ ...state, hopRate: hr });
      const xx = BX(hr), yy = BY(cc.avgBer);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = accent; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10; ctx.stroke();
    ctx.restore();
    // temiz BER referansı
    const cleanY = BY(c.cleanBer);
    D.line(ctx, bx0, cleanY, bx0 + bw2, cleanY, { color: D.withAlpha(green, 0.55), lw: 1.4, dash: [5, 4] });
    D.text(ctx, `temiz BER ${fmtSci(c.cleanBer)}`, bx0 + bw2 - 4, cleanY - 7, { size: 8.8, family: 'mono', color: green, align: 'right' });
    // çalışma noktası
    const px = BX(state.hopRate), py = BY(c.avgBer);
    D.line(ctx, px, by0, px, by0 + bh2, { color: D.withAlpha(cyan, 0.35), lw: 1.2, dash: [3, 4] });
    const pulse = 0.5 + 0.5 * Math.sin(t * 3);
    D.circle(ctx, px, py, 8 + pulse * 4, { stroke: D.withAlpha(cyan, 0.4 * (1.2 - pulse)), lw: 1.3 });
    D.glowDot(ctx, px, py, 4.4, accent2, 14, 1);
    D.tag(ctx, Math.min(px + 12, bx0 + bw2 - 74), Math.max(by0 + 14, py - 16), fmtSci(c.avgBer), { color: '#fff4e2', bg: 'rgba(42,24,8,0.94)', border: D.withAlpha(accent2, 0.4), size: 9.6, upper: false });

    // ============ SOL ALT: HOP ZAMAN İZİ ============
    const Tx = 18, Ty = 330, Tw = 632, Th = 172;
    D.panel(ctx, Tx, Ty, Tw, Th, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KANAL FREKANSI · ZAMAN İZİ', Tx + 18, Ty + 23, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const tx0 = Tx + 38, ty0 = Ty + 44, tw = Tw - 64, th = 92;
    const nCycles = 6;
    const X3 = (s) => tx0 + D.clamp(s, 0, 1) * tw;
    const Y3 = (f) => ty0 + th - f * th;
    D.line(ctx, tx0, ty0 + th, tx0 + tw, ty0 + th, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    // adım dalgası (son nCycles hop, animasyonlu akış)
    const cyclePos = D.mod(t * 1.4, 1);
    const hopPulse = D.mod(t * 3.2, 1);
    ctx.save();
    ctx.beginPath();
    const hopAtLocal = (k) => 0.12 + 0.76 * D.rand((Math.floor(t * 1.4) - k) * 5.1 + 2.7);
    for (let k = 0; k < nCycles; k++) {
      const f = hopAtLocal(k);
      const x1 = tx0 + ((k + cyclePos) / nCycles) * tw;
      const x2 = tx0 + ((k + 1 + cyclePos) / nCycles) * tw;
      if (k === 0) ctx.moveTo(Math.max(tx0, x1), Y3(f));
      ctx.lineTo(x2, Y3(f));
      if (k < nCycles - 1) ctx.lineTo(x2, Y3(hopAtLocal(k + 1)));
    }
    ctx.strokeStyle = cyan; ctx.lineWidth = 2.4; ctx.shadowColor = cyan; ctx.shadowBlur = 8; ctx.stroke();
    ctx.restore();
    // karıştırıcı gösterimi
    if (state.jammer === 'follower') {
      for (let k = 0; k < nCycles; k++) {
        const f = hopAtLocal(k);
        const x1 = tx0 + ((k + cyclePos) / nCycles) * tw;
        const x2 = tx0 + ((k + 1 + cyclePos) / nCycles) * tw;
        const acqFrac = D.clamp(state.acqMs / c.dwellMs, 0, 1);
        const jx1 = x1 + (x2 - x1) * acqFrac;
        if (acqFrac < 1) {
          ctx.save(); ctx.fillStyle = D.withAlpha(accent2, 0.65);
          ctx.fillRect(Math.max(tx0, jx1), Y3(f) - 4, Math.max(0, x2 - Math.max(tx0, jx1)), 8);
          ctx.restore();
        }
      }
    } else {
      const bwFrac = D.clamp(state.jamBandFrac, 0.02, 1);
      const fLow = 0.12, fHigh = 0.12 + 0.76 * bwFrac;
      ctx.save(); ctx.fillStyle = D.withAlpha(accent2, 0.12);
      ctx.fillRect(tx0, Y3(fHigh), tw, Y3(fLow) - Y3(fHigh));
      ctx.strokeStyle = D.withAlpha(accent2, 0.4); ctx.setLineDash([4, 4]); ctx.strokeRect(tx0, Y3(fHigh), tw, Y3(fLow) - Y3(fHigh));
      ctx.restore();
    }
    D.text(ctx, 'frekans', tx0 - 28, ty0 + 10, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.42)' });
    D.text(ctx, `${state.jammer === 'follower' ? `takipçi gecikmesi ${fmtNum(state.acqMs, 2)} ms` : `bant içi kayıp ${fmtNum(c.bwLossDb, 1)} dB`}`, Tx + Tw - 20, Ty + Th - 18, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'right' });

    // ============ SAĞ ALT: MODEL & DURUM ============
    const Cx = 664, Cy = 330, Cw = 598, Ch = 172;
    D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'BER MODELİ · BPSK + JAMMER', Cx + 18, Cy + 23, { size: 10.4, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    D.text(ctx, 'BER = ½·erfc( √[ 1 / (1/(Eb/N₀) + J/S) ] )', Cx + 18, Cy + 47, { size: 11.8, family: 'mono', color: '#eef5fe' });
    D.text(ctx, `dwell = 1/hop = ${fmtNum(c.dwellMs, 2)} ms  ·  sembol/dwell = ${fmtNum(c.symbolsPerDwell, 1)}`, Cx + 18, Cy + 69, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.64)' });
    D.text(ctx, state.jammer === 'follower'
      ? `yakalama oranı = max(0, 1 - t_acq/dwell) = ${fmtNum(c.jamFrac * 100, 0)} %`
      : `isabet olasılığı = B_j/B_H = ${fmtNum(c.hitProb * 100, 0)} % · bant kaybı = ${fmtNum(c.bwLossDb, 1)} dB`, Cx + 18, Cy + 89, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.64)' });
    // temiz / karışmış / ortalama BER barları
    const barY = Cy + 116, barW = Cw - 38;
    const logPos = (v) => D.clamp((Math.log10(Math.max(v, 1e-10)) - (-8)) / (7), 0, 1);
    const segments = [
      { l: 'temiz', v: c.cleanBer, c: green },
      { l: 'karışmış hop', v: c.jamBer, c: accent2 },
      { l: 'ortalama', v: c.avgBer, c: accent },
    ];
    segments.forEach((sg, i) => {
      const yy = barY + i * 17;
      D.text(ctx, sg.l, Cx + 18, yy + 4, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.55)' });
      D.roundRect(ctx, Cx + 94, yy - 4, barW - 106, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, Cx + 94, yy - 4, Math.max(2, (barW - 106) * logPos(sg.v)), 7, 3.5); ctx.fillStyle = sg.c; ctx.fill();
      D.text(ctx, fmtSci(sg.v), Cx + Cw - 18, yy + 4, { size: 9.2, family: 'mono', weight: 600, color: sg.c, align: 'right' });
    });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
