// Lab 01 — Sinyal Karıştırıcı & Örnekleme Osiloskobu: Nyquist, aliasing, anti-alias
import * as D from '../engine/draw.js';
import { randnGen } from '../engine/dsp.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const NOISE = (() => { const r = randnGen(2025); return Array.from({ length: 256 }, () => r()); })();

function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Örnekleme ve aliasing osiloskobu"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-f1', 'Ton 1 frekansı f₁', 200, 2500, 50, 700, (v) => `${fmtNum(v, 0)} Hz`)}
      ${ctlSlider('r-f2', 'Ton 2 frekansı f₂', 200, 5500, 50, 2300, (v) => `${fmtNum(v, 0)} Hz`)}
      ${ctlSlider('r-fs', 'Örnekleme hızı f_s', 1000, 10000, 100, 6000, (v) => `${fmtNum(v / 1000, 1)} kHz`)}
      ${ctlToggle('t-aa', 'Anti-alias filtresi', false, 'Örneklemeden önce Nyquist üstünü bastır')}
      ${ctlToggle('t-noise', 'Gürültü', true, 'Genliğe hafif rastgele gürültü ekle')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-fs', l: 'Örnekleme' }, { id: 'ro-nyq', l: 'Nyquist sınırı' },
        { id: 'ro-alias', l: 'f₂ katlanması' }, { id: 'ro-state', l: 'Durum' },
        { id: 'ro-aa', l: 'Anti-alias' }, { id: 'ro-samples', l: 'Saniyede örnek' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { f1: 700, f2: 2300, fs: 6000, aa: false, noise: true };
  bindRange(root, 'r-f1', state, 'f1', (v) => `${fmtNum(v, 0)} Hz`);
  bindRange(root, 'r-f2', state, 'f2', (v) => `${fmtNum(v, 0)} Hz`);
  bindRange(root, 'r-fs', state, 'fs', (v) => `${fmtNum(v / 1000, 1)} kHz`);
  bindToggle(root, 't-aa', state, 'aa');
  bindToggle(root, 't-noise', state, 'noise');
  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#3fe0c5', '#7cc4ff');
    const { f1, f2, fs, aa, noise } = state;
    const nyq = fs / 2;
    // Anti-alias: 4. derece Butterworth benzeri analog LPF, fc = 0.44 fs
    const Haa = (f) => 1 / Math.sqrt(1 + Math.pow(f / (0.44 * fs), 8));
    const comps = [
      { f: f1, a: 0.62, ph: 0.3, name: 'f₁' },
      { f: f2, a: 0.44, ph: 1.2, name: 'f₂' },
    ].map((c) => {
      const g = aa ? Haa(c.f) : 1;
      const amp = c.a * g;
      let fa = c.f, ph = c.ph, folded = false, m = 0;
      if (c.f > nyq) {
        m = Math.round(c.f / fs);
        const raw = c.f - m * fs;
        fa = Math.abs(raw); folded = true;
        if (raw < 0) ph = -ph;
      }
      return { ...c, g, amp, fa, ph, folded, kept: amp > 0.02 };
    });
    const audible = comps.filter((c) => c.kept);
    const aliasOf2 = comps[1];
    const hasAlias = aliasOf2.folded && aliasOf2.kept && Math.abs(aliasOf2.amp) > 0.02;
    const aliasSuppressed = aliasOf2.folded && aa && Math.abs(aliasOf2.amp) < 0.02;

    // --- Panel A: osiloskop ---
    D.panel(ctx, 20, 16, 760, 356, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'ZAMAN ALANI · 20 ms PENCERE · ÖRNEKLER (amber) ve KATLANAN HAYALET (kırmızı)', 38, 42, { size: 11.5, family: 'mono', weight: 600, color: '#3fe0c5', ls: 0.8 });
    const gx = 54, gy = 62, gw = 700, gh = 230;
    // ızgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.065)'; ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) { ctx.beginPath(); ctx.moveTo(gx + (gw * i) / 10, gy); ctx.lineTo(gx + (gw * i) / 10, gy + gh); ctx.stroke(); }
    for (let j = 1; j < 4; j++) { ctx.beginPath(); ctx.moveTo(gx, gy + (gh * j) / 4); ctx.lineTo(gx + gw, gy + (gh * j) / 4); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.18)', lw: 1.1 });
    const Tend = 0.02; // 20 ms
    const py = (v) => gy + gh / 2 - v * (gh / 2.25);
    const cont = (tt) => {
      let v = 0;
      for (const c of comps) if (!c.folded) v += Math.abs(c.amp) * Math.cos(TAU * c.f * tt + c.ph);
      return v;
    };
    // sürekli sinyal (gerçek analog giriş; filtre varsa zayıflatılmış)
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 640; i++) { const tt = (i / 640) * Tend; const v = cont(tt); const xx = gx + (i / 640) * gw, yy = py(v); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = '#7cc4ff'; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.shadowColor = '#7cc4ff'; ctx.shadowBlur = 7; ctx.stroke(); ctx.restore();
    // alias hayaleti: örneklere birebir uyan düşük frekanslı dalga (karmaşık bileşenlerin katlanmış hali)
    if (hasAlias) {
      ctx.save(); ctx.beginPath();
      for (let i = 0; i <= 320; i++) {
        const tt = (i / 320) * Tend;
        let v = 0;
        if (audible[0] && !audible[0].folded) v += 0; // sadece katlanan bileşenler
        for (const c of comps) if (c.folded && c.kept) v += Math.abs(c.amp) * Math.cos(TAU * c.fa * tt + c.ph);
        const xx = gx + (i / 320) * gw, yy = py(v);
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.strokeStyle = '#ff7a6b'; ctx.lineWidth = 2; ctx.setLineDash([8, 5]); ctx.shadowColor = '#ff7a6b'; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
    }
    // örnekler (ambalaj: 20 ms * fs/1000 örnek; çoksa en fazla 80 göster)
    const nShow = Math.min(80, Math.max(8, Math.round((fs * Tend))));
    for (let k = 0; k <= nShow; k++) {
      const tt = (k / nShow) * Tend;
      let v = 0;
      for (const c of comps) {
        if (c.folded) { if (!aa || c.kept) v += (aa ? c.amp : c.a) * Math.cos(TAU * c.f * tt + c.ph); }
        else v += Math.abs(c.amp) * Math.cos(TAU * c.f * tt + c.ph);
      }
      if (noise) v += 0.022 * NOISE[k % NOISE.length];
      const xx = gx + (tt / Tend) * gw, yy = py(v);
      D.line(ctx, xx, gy + gh / 2, xx, yy, { color: withAlpha('#ffc266', 0.45), lw: 1.1 });
      const active = k === Math.floor(mod(t * 26, nShow + 1));
      D.circle(ctx, xx, yy, active ? 4.8 : 3.6, { fill: active ? '#ffc266' : '#08111f', stroke: '#ffc266', lw: 1.7 });
    }
    // etiketler
    D.text(ctx, `0`, gx, gy + gh + 18, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
    D.text(ctx, '10 ms', gx + gw / 2, gy + gh + 18, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
    D.text(ctx, '20 ms', gx + gw, gy + gh + 18, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
    let lx = gx;
    [['sürekli x(t)', '#7cc4ff', false], ['örnekler (fs)', '#ffc266', 'dot'], ...(hasAlias ? [['alias dalgası', '#ff7a6b', true]] : [])].forEach(([lab, c, kind]) => {
      if (kind === 'dot') D.circle(ctx, lx + 5, gy + gh + 38, 3.6, { fill: '#08111f', stroke: c, lw: 1.7 });
      else D.line(ctx, lx, gy + gh + 38, lx + 16, gy + gh + 38, { color: c, lw: 2.2, dash: kind === true ? [5, 4] : null });
      lx += 22 + D.text(ctx, lab, lx + 18, gy + gh + 42, { size: 11, family: 'mono', color: 'rgba(212,228,246,0.7)' }) + 14;
    });
    // hoparlör benzetmesi: saniyedeki örnek sayısı
    D.text(ctx, `fs = ${fmtNum(fs, 0)} Hz → 20 ms’de ${Math.round(fs * Trop(0.02))} örnek`.replace('Trop(0.02)', '0.02'), gx + gw, gy + gh + 42, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.52)', align: 'right' });

    // --- Panel B: spektrum ve katlanma ---
    D.panel(ctx, 796, 16, 464, 356, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'TABAN BANT SPEKTRUMU (0 … fs/2)', 814, 42, { size: 11.5, family: 'mono', weight: 600, color: '#7cc4ff', ls: 0.8 });
    const sx = 834, sy = 78, sw = 390, sh = 200;
    // eksen
    D.line(ctx, sx, sy + sh, sx + sw, sy + sh, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
    for (let i = 0; i <= 4; i++) { const xx = sx + (sw * i) / 4; D.line(ctx, xx, sy + sh, xx, sy + sh + 5, { color: 'rgba(255,255,255,0.25)', lw: 1 }); D.text(ctx, fmtNum((nyq * i) / 4 / 1000, 1), xx, sy + sh + 20, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' }); }
    D.text(ctx, 'kHz', sx + sw, sy + sh + 38, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
    // gürültü tabanı
    ctx.fillStyle = withAlpha('#8fa3bd', 0.08); ctx.fillRect(sx, sy + sh - 8, sw, 8);
    // giriş tonları (hedef) ve alias
    const drawTone = (f, amp, col, lab, dash = null) => {
      if (!(f >= 0) || f > nyq) return;
      const x = sx + (f / nyq) * sw, hh = clamp(amp * 250, 6, 172);
      ctx.save(); ctx.fillStyle = withAlpha(col, 0.24); ctx.strokeStyle = col; ctx.lineWidth = 2; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(x - 16, sy + sh); ctx.lineTo(x, sy + sh - hh); ctx.lineTo(x + 16, sy + sh); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      D.text(ctx, lab, x, sy + sh - hh - 9, { size: 10.5, family: 'mono', weight: 600, color: col, align: 'center' });
    };
    comps.forEach((c, i) => {
      const col = i === 0 ? '#7cc4ff' : (c.folded ? '#ff7a6b' : '#ffc266');
      if (c.folded) {
        if (c.kept) drawTone(c.fa, c.amp, '#ff7a6b', `f₂→${fmtNum(c.fa, 0)}`, [5, 4]);
        else D.text(ctx, `f₂ bastırıldı (${(20 * Math.log10(Math.max(c.g, 1e-6))).toFixed(0)} dB)`, sx + sw, sy + 18, { size: 10.5, family: 'mono', weight: 600, color: '#6ee7a8', align: 'right' });
      } else drawTone(c.f, c.amp, i === 0 ? '#7cc4ff' : '#ffc266', `${c.name} ${fmtNum(c.f, 0)}`);
    });
    if (!hasAlias && !aliasSuppressed) {
      ctx.save(); ctx.setLineDash([4, 4]); D.line(ctx, sx + sw, sy, sx + sw, sy + sh, { color: 'rgba(255,194,102,0.4)', lw: 1.1 }); ctx.restore();
      D.text(ctx, 'Nyquist: fs/2', sx + sw - 4, sy + 14, { size: 10, family: 'mono', color: '#ffc266', align: 'right' });
    }
    // büyük durum etiketi
    D.tag(ctx, 814, 326, hasAlias ? 'ALIASING — KATLANMA' : aliasSuppressed ? 'ANTI-ALIAS BASTIRDI' : 'NYQUIST SAĞLANIYOR', {
      color: hasAlias ? '#ffb4aa' : aliasSuppressed ? '#a7f3d0' : '#c7f9ef',
      bg: hasAlias ? 'rgba(255,122,107,0.12)' : 'rgba(63,224,197,0.1)',
      border: hasAlias ? 'rgba(255,122,107,0.4)' : 'rgba(63,224,197,0.3)', size: 11.5, upper: true,
    });

    // --- Alt formül paneli ---
    D.panel(ctx, 20, 384, 1240, 118, { fill: 'rgba(5,10,19,0.68)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
    D.text(ctx, 'fs > 2·fm  ·  f_alias = |f − k·fs| (en yakın k)  ·  Δf = fs/N', 40, 416, { size: 14, family: 'mono', weight: 600, color: '#f4f8fe' });
    const a2 = aliasOf2;
    let line2;
    if (!a2.folded) line2 = a2.kept ? `f₂ = ${fmtNum(a2.f, 0)} Hz < fs/2 = ${fmtNum(nyq, 0)} Hz → katlanma yok, örnekler sinyali temsil eder.` : '';
    else {
      const m = Math.round(a2.f / fs);
      line2 = `f₂ = ${fmtNum(a2.f, 0)} Hz, fs = ${fmtNum(fs, 0)} Hz → |${fmtNum(a2.f, 0)} − ${m}×${fmtNum(fs, 0)}| = ${fmtNum(a2.fa, 0)} Hz alias` + (aa && !a2.kept ? ' (anti-alias filtresi önce bastırdı ✓)' : aa ? ` (anti-alias kazancı ${(20 * Math.log10(a2.g)).toFixed(1)} dB, hâlâ görünür)` : ' — örneklerden ayırt edilemez ✕');
    }
    D.text(ctx, line2, 40, 444, { size: 12, family: 'mono', color: hasAlias ? '#ffb4a8' : 'rgba(214,228,246,0.82)' });
    D.text(ctx, `Anti-alias filtresi: 4. derece LPF, fc ≈ 0,44·fs = ${fmtNum(0.44 * fs, 0)} Hz · gürültü ${noise ? 'açık' : 'kapalı'}`, 40, 474, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.6)' });
    // canlı tarama imleci
    const swp = gx + gw * mod(t * 0.12, 1);
    D.line(ctx, swp, gy, swp, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.1 });

    // --- readouts ---
    ro('ro-fs', `${fmtNum(fs / 1000, 1)} kHz`);
    ro('ro-nyq', `${fmtNum(nyq / 1000, 2)} kHz`);
    ro('ro-alias', a2.folded ? `${fmtNum(a2.f, 0)} → ${fmtNum(a2.fa, 0)} Hz${a2.kept ? '' : ' (bastırıldı)'}` : 'yok (f₂ < fs/2)');
    ro('ro-state', hasAlias ? '✕ ALIASING' : aliasSuppressed ? '✓ Filtre bastırdı' : '✓ Nyquist');
    ro('ro-aa', aa ? 'açık' : 'kapalı');
    ro('ro-samples', `${fmtNum(fs, 0)} örnek/s`);
  }
  function Trop(x) { return x; }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
export { render };
