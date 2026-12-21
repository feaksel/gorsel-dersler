// Lab 01 — İletim Hattı & VSWR Hesaplayıcı
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, setVal, fmtNum, LW, LH,
} from './common.js';
import {
  gammaLoad, gammaAtLength, vswrOfGamma, returnLossDb, mismatchLossDb, zinLossless, fromDb,
} from '../data/rf-math.js';

const PRESETS = {
  matched: { z0: 50, rl: 50, xl: 0, name: '50 Ω uyumlu yük' },
  r100: { z0: 50, rl: 100, xl: 0, name: '100 Ω yük' },
  r25: { z0: 50, rl: 25, xl: 0, name: '25 Ω yük' },
  short: { z0: 50, rl: 0.5, xl: 0, name: 'kısa devreye yakın' },
  open: { z0: 50, rl: 400, xl: 0, name: 'açığa yakın yük' },
  complex: { z0: 50, rl: 50, xl: 50, name: '50 + j50 Ω yük' },
  z75: { z0: 75, rl: 100, xl: 0, name: '75 Ω hat + 100 Ω yük' },
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="İletim hattı ve VSWR laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Hazır senaryo', [
        { v: 'matched', l: '50 Ω uyum' }, { v: 'r100', l: '100 Ω' }, { v: 'r25', l: '25 Ω' },
        { v: 'short', l: 'Kısa' }, { v: 'open', l: 'Açık' }, { v: 'complex', l: '50+j50' }, { v: 'z75', l: '75 Ω hat' },
      ], 'r100', { wide: true })}
      ${ctlSlider('r-z0', 'Hat empedansı Z₀', 25, 120, 1, 50, (v) => `${v} Ω`)}
      ${ctlSlider('r-rl', 'Yük direnci R_L', 0.5, 400, 0.5, 100, (v) => `${fmtNum(v, 1)} Ω`)}
      ${ctlSlider('r-xl', 'Yük reaktansı X_L', -150, 150, 5, 0, (v) => `${v > 0 ? '+' : ''}${v} Ω`)}
      ${ctlSlider('r-len', 'Hat uzunluğu l', 0, 1, 0.005, 0.125, (v) => `${fmtNum(v, 3)} λ`)}
      ${ctlSlider('r-alpha', 'Zayıflama α', 0, 3, 0.05, 0.15, (v) => `${fmtNum(v, 2)} dB/λ`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-g', l: '|Γ|' }, { id: 'ro-ang', l: '∠Γ' }, { id: 'ro-vswr', l: 'VSWR' },
        { id: 'ro-rl', l: 'Dönüş kaybı' }, { id: 'ro-refl', l: 'Yansıyan güç' }, { id: 'ro-zin', l: 'Giriş empedansı Z_in', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { canvas, ctx, prepare } = setupCanvas(root);
  const state = { preset: 'r100', z0: 50, rl: 100, xl: 0, len: 0.125, alpha: 0.15 };

  const syncPreset = () => {
    const hit = Object.keys(PRESETS).find((k) => {
      const p = PRESETS[k];
      return Math.abs(p.z0 - state.z0) < 0.01 && Math.abs(p.rl - state.rl) < 0.26 && Math.abs(p.xl - state.xl) < 0.01;
    });
    state.preset = hit || null;
    root.querySelectorAll('#seg-preset button').forEach((b) => {
      b.classList.toggle('active', b.dataset.v === hit);
      b.setAttribute('aria-pressed', b.dataset.v === hit ? 'true' : 'false');
    });
  };
  const setSlider = (id, val) => {
    const inp = root.querySelector(`#${id}`);
    if (!inp) return;
    inp.value = String(val);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  };
  bindRange(root, 'r-z0', state, 'z0', (v) => `${v} Ω`, syncPreset);
  bindRange(root, 'r-rl', state, 'rl', (v) => `${fmtNum(v, 1)} Ω`, syncPreset);
  bindRange(root, 'r-xl', state, 'xl', (v) => `${v > 0 ? '+' : ''}${v} Ω`, syncPreset);
  bindRange(root, 'r-len', state, 'len', (v) => `${fmtNum(v, 3)} λ`, syncPreset);
  bindRange(root, 'r-alpha', state, 'alpha', (v) => `${fmtNum(v, 2)} dB/λ`, syncPreset);
  const applyPreset = (key) => {
    const p = PRESETS[key]; if (!p) return;
    setSlider('r-z0', p.z0); setSlider('r-rl', p.rl); setSlider('r-xl', p.xl);
    syncPreset();
  };
  bindSeg(root, 'seg-preset', state, 'preset', () => applyPreset(state.preset));
  syncPreset();

  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#38bdf8', '#818cf8');
    const a = '#38bdf8', b = '#818cf8', amber = '#fbbf24', red = '#fb7185', green = '#34e7a8';
    const zl = { re: state.rl, im: state.xl };
    const gL = gammaLoad(zl.re, zl.im, state.z0);
    const mag = Math.min(0.9999, Math.hypot(gL.re, gL.im));
    const ang = (Math.atan2(gL.im, gL.re) * 180) / Math.PI;
    const betaL = 2 * Math.PI * state.len;
    const gIn = gammaAtLength(gL, betaL);
    const magIn = Math.hypot(gIn.re, gIn.im);
    const vswr = (1 + mag) / (1 - mag);
    const rl = returnLossDb(mag);
    const zin = zinLossless(zl, state.z0, betaL);

    ro('ro-g', fmtNum(mag, 3));
    ro('ro-ang', `${fmtNum(ang, 1)}°`);
    ro('ro-vswr', vswr > 40 ? '∞' : fmtNum(vswr, 2));
    ro('ro-rl', mag < 0.002 ? '> 50 dB' : `${fmtNum(rl, 2)} dB`);
    ro('ro-refl', `%${fmtNum(mag * mag * 100, mag * mag < 0.01 ? 2 : 1)}`);
    ro('ro-zin', `${fmtNum(zin.re, 1)} ${zin.im >= 0 ? '+' : '−'} j${fmtNum(Math.abs(zin.im), 1)} Ω`);

    // ============ SOL ÜST: HAT SAHNESİ ============
    const P = { x: 24, y: 18, w: 1232, h: 204 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'İLETİM HATTI  ·  İLERİ VE YANSIYAN DALGALAR', P.x + 20, P.y + 26, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.0 });
    D.text(ctx, `Z₀ = ${state.z0} Ω  ·  ZL = ${fmtNum(zl.re, 1)} ${zl.im >= 0 ? '+' : '−'} j${fmtNum(Math.abs(zl.im), 1)} Ω  ·  l = ${fmtNum(state.len, 3)} λ`, P.x + P.w - 20, P.y + 26, { size: 11, family: 'mono', color: 'rgba(214,228,247,0.75)', align: 'right' });
    const ly = P.y + 92, lx0 = P.x + 150, lx1 = P.x + P.w - 150;
    // hat iletkenleri
    D.line(ctx, lx0, ly, lx1, ly, { color: 'rgba(226,238,254,0.55)', lw: 3.4 });
    D.line(ctx, lx0, ly + 34, lx1, ly + 34, { color: 'rgba(226,238,254,0.22)', lw: 2 });
    // jeneratör ve yük kutuları
    D.roundRect(ctx, lx0 - 108, ly - 18, 86, 70, 12); ctx.fillStyle = 'rgba(10,18,32,0.92)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, 'JENERATÖR', lx0 - 65, ly + 6, { size: 9, family: 'mono', weight: 700, color: a, align: 'center' });
    D.text(ctx, 'Zin', lx0 - 65, ly + 30, { size: 13, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center' });
    D.roundRect(ctx, lx1 + 20, ly - 24, 118, 86, 12); ctx.fillStyle = D.mix('#0a1322', b, 0.16); ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, 'YÜK ZL', lx1 + 79, ly + 2, { size: 9.4, family: 'mono', weight: 700, color: b, align: 'center' });
    D.text(ctx, `${fmtNum(zl.re, 1)} Ω`, lx1 + 79, ly + 24, { size: 15, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
    D.text(ctx, zl.im === 0 ? 'dirençli' : `${zl.im > 0 ? '+j' : '−j'}${fmtNum(Math.abs(zl.im), 0)} Ω`, lx1 + 79, ly + 46, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.72)', align: 'center' });
    // ileri / yansıyan dalga okları
    const phase = t * 1.8;
    D.arrow(ctx, lx0 + 16, ly - 24, lx0 + 172, ly - 24, { color: a, lw: 2.2, head: 8 });
    D.arrow(ctx, lx1 - 12, ly + 58, lx1 - 168, ly + 58, { color: red, lw: 2, head: 8, alpha: 0.35 + 0.65 * mag });
    // hareketli paketler
    for (let k = 0; k < 6; k++) {
      const s = D.mod(t * 0.3 + k / 6, 1);
      const px = D.lerp(lx0 + 20, lx1 - 16, s);
      D.glowDot(ctx, px, ly, 4.2, a, 10, Math.min(1, s * 8, (1 - s) * 8));
    }
    for (let k = 0; k < 5; k++) {
      const s = D.mod(t * 0.26 + k / 5 + 0.2, 1);
      const px = D.lerp(lx1 - 16, lx0 + 20, s);
      D.glowDot(ctx, px, ly + 34, 2.2 + 2.6 * mag, red, 10, Math.min(1, s * 8, (1 - s) * 8) * (0.2 + 0.8 * mag));
    }
    // hat uzunluğu ölçeği
    for (let k = 0; k <= 4; k++) {
      const px = D.lerp(lx0, lx1, k / 4);
      D.line(ctx, px, ly + 50, px, ly + 58, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
      D.text(ctx, `${fmtNum(k * 0.25, 2)}λ`, px, ly + 72, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.48)', align: 'center' });
    }
    // duran dalga zarfları (l kaydırmalı)
    const lenPx = (lx1 - lx0) * Math.min(1, state.len > 0 ? state.len : 0.02);
    const tailX0 = lx1 - lenPx;
    D.line(ctx, tailX0, ly + 46, tailX0, ly + 60, { color: amber, lw: 1.8, dash: [3, 3] });
    // yansıyan dalganın hat boyunca sönümlenmesi: α dB/λ
    const alphaNpPerLam = state.alpha / 8.686;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const uu = i / 200;
      const distFromLoad = (1 - uu) * state.len; // λ cinsinden yükten uzaklık (çizilen kısım)
      const gx = mag * Math.exp(-2 * alphaNpPerLam * distFromLoad);
      const theta = 2 * Math.PI * 2 * distFromLoad - Math.atan2(gL.im, gL.re);
      const val = Math.sqrt(1 + gx * gx + 2 * gx * Math.cos(theta));
      const px = lx1 - lenPx * (1 - uu);
      const py = ly + 6 - (val - 1) * 56;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = amber; ctx.lineWidth = 2.2; ctx.shadowColor = amber; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
    // VSWR göstergesi (üst sağ)
    const gx = P.x + P.w - 300, gy = P.y + 16;
    D.panel(ctx, gx, gy, 280, 42, { fill: 'rgba(5,10,20,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 10 });
    D.text(ctx, 'VSWR', gx + 14, gy + 26, { size: 10, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.6)' });
    const frac = D.clamp((vswr - 1) / 4, 0, 1);
    D.roundRect(ctx, gx + 58, gy + 16, 150, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const colV = vswr < 1.5 ? green : vswr < 2.5 ? amber : red;
    D.roundRect(ctx, gx + 58, gy + 16, Math.max(4, 150 * frac), 10, 5); ctx.fillStyle = colV; ctx.fill();
    D.text(ctx, vswr > 40 ? '∞' : fmtNum(vswr, 2), gx + 266, gy + 27, { size: 14, family: 'mono', weight: 600, color: colV, align: 'right' });

    // ============ SOL ALT: GERİLİM ZARFI ============
    const S = { x: 24, y: 232, w: 820, h: 172 };
    D.panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'HAT ÜZERİNDE GERİLİM ZARFI  |V(z)| (yükten jeneratöre)', S.x + 20, S.y + 24, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.7 });
    const gx0 = S.x + 58, gx1 = S.x + S.w - 28, gy0 = S.y + 44, gy1 = S.y + S.h - 26;
    D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
    D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
    // zarf: x = 0 yük, x = 0.5λ jeneratöre doğru (tam ölçek 1λ)
    but: {
      const o = { x: gx0, y: gy0, w: gx1 - gx0, h: gy1 - gy0 };
      const amp = o.h * 0.46;
      const midY = o.y + amp + 2;
      D.line(ctx, o.x, midY, o.x + o.w, midY, { color: 'rgba(255,255,255,0.09)', lw: 1 });
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const q = i / 240, dist = q * 1.0; // λ
        const gx2 = mag * Math.exp(-2 * alphaNpPerLam * Math.min(dist, state.len));
        const theta = 2 * Math.PI * 2 * dist - Math.atan2(gL.im, gL.re);
        const val = Math.sqrt(1 + gx2 * gx2 + 2 * gx2 * Math.cos(theta)) / (1 + Math.exp(-2 * alphaNpPerLam * state.len) * mag);
        const px = o.x + q * o.w, py = midY - val * amp;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = amber; ctx.lineWidth = 2.4; ctx.shadowColor = amber; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      // alt ayna
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const q = i / 240, dist = q * 1.0;
        const gx2 = mag * Math.exp(-2 * alphaNpPerLam * Math.min(dist, state.len));
        const theta = 2 * Math.PI * 2 * dist - Math.atan2(gL.im, gL.re);
        const val = Math.sqrt(1 + gx2 * gx2 + 2 * gx2 * Math.cos(theta)) / (1 + Math.exp(-2 * alphaNpPerLam * state.len) * mag);
        const px = o.x + q * o.w, py = midY + val * amp;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = D.withAlpha(amber, 0.38); ctx.lineWidth = 1.6; ctx.stroke();
      // uzunluk işareti
      const lx = o.x + o.w * D.clamp(state.len, 0, 1);
      D.line(ctx, lx, o.y, lx, o.y + o.h, { color: 'rgba(255,255,255,0.4)', lw: 1.2, dash: [4, 4] });
      D.text(ctx, 'YÜK', o.x + 4, o.y + 10, { size: 9, family: 'mono', weight: 600, color: b });
      D.text(ctx, 'jeneratöre →', o.x + o.w - 4, o.y + 10, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });
      D.text(ctx, `l = ${fmtNum(state.len, 3)} λ`, lx + 6, o.y + 12, { size: 9.2, family: 'mono', weight: 600, color: amber });
      [0, 0.25, 0.5, 0.75, 1].forEach((q, i) => {
        const px = o.x + q * o.w;
        D.line(ctx, px, o.y + o.h, px, o.y + o.h + 6, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
        D.text(ctx, ['0', 'λ/4', 'λ/2', '3λ/4', 'λ'][i], px, o.y + o.h + 18, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
      });
    }

    // ============ SAĞ PANEL: OKUMALAR ============
    const R = { x: 860, y: 232, w: 396, h: 172 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'EMPEDANS DÖNÜŞÜMÜ', R.x + 20, R.y + 24, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 0.7 });
    D.text(ctx, `Zin = ${fmtNum(zin.re, 2)} ${zin.im >= 0 ? '+' : '−'} j${fmtNum(Math.abs(zin.im), 2)} Ω`, R.x + 20, R.y + 54, { size: 17, family: 'mono', weight: 600, color: '#f6f9fe' });
    D.text(ctx, `|Γ_in| = ${fmtNum(magIn, 3)}  →  VSWR_giriş = ${magIn > 0.998 ? '∞' : fmtNum((1 + magIn) / (1 - magIn), 2)}`, R.x + 20, R.y + 82, { size: 11.4, family: 'mono', color: 'rgba(214,228,247,0.78)' });
    D.line(ctx, R.x + 20, R.y + 96, R.x + R.w - 20, R.y + 96, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, '• λ/4: Zin = Z₀² / ZL (empedans ters döner)', R.x + 20, R.y + 118, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.72)' });
    D.text(ctx, '• λ/2: Zin = ZL (yük tekrarlanır)', R.x + 20, R.y + 138, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.72)' });
    D.text(ctx, `• Uyumsuzluk kaybı: ${mag < 0.002 ? '≈ 0,00' : fmtNum(mismatchLossDb(mag), 2)} dB  ·  kalan güç %${fmtNum((1 - mag * mag) * 100, 1)}`, R.x + 20, R.y + 158, { size: 10, family: 'mono', color: withAlphaSafe(amber, 0.85) });
    void phase; void LW; void LH; void fromDb; void setVal;
  }
  function withAlphaSafe(col, al) { return D.withAlpha(col, al); }

  let raf = 0;
  const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
