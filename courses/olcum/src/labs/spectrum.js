// Lab 02 — Spektrum Analizörü: RBW, VBW, ortalama, referans seviyesi, iki ton + harmonikler, DANL
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V } = H.C;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Spektrum analizörü ekranı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-df', 'İki ton aralığı Δf', 5, 60, 1, 25, (v) => `${v} kHz`)}
      ${ctlSeg('seg-rbw', 'Çözünürlük bant genişliği (RBW)', [{ v: 1, l: '1 kHz' }, { v: 3, l: '3 kHz' }, { v: 10, l: '10 kHz' }, { v: 30, l: '30 kHz' }, { v: 100, l: '100 kHz' }], 10)}
      ${ctlSlider('r-vbw', 'Video BW (VBW)', 0.1, 10, 0.1, 1, (v) => `${fmtNum(v, 1)} kHz`)}
      ${ctlSlider('r-avg', 'Ortalama sayısı N', 1, 100, 1, 16, (v) => `${v} tarama`)}
      ${ctlSlider('r-ref', 'Referans seviye', -20, 20, 5, 0, (v) => `${v} dBm`)}
      ${ctlToggle('t-pre', 'Ön yükselteç', false, 'NF 10 → 4 dB')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-res', l: 'Çözünürlük', big: true },
        { id: 'ro-danl', l: 'DANL (dBm/Hz değil, RBW)' },
        { id: 'ro-sweep', l: 'Tarama süresi' },
        { id: 'ro-std', l: 'Gürültü std' },
        { id: 'ro-nf', l: 'Gürültü figürü' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { df: 25, rbw: 10, vbw: 1, avg: 16, ref: 0, preamp: false };
  bindRange(root, 'r-df', state, 'df', (v) => `${v} kHz`);
  bindSeg(root, 'seg-rbw', state, 'rbw', () => {}, (v) => Number(v));
  bindRange(root, 'r-vbw', state, 'vbw', (v) => `${fmtNum(v, 1)} kHz`);
  bindRange(root, 'r-avg', state, 'avg', (v) => `${v} tarama`);
  bindRange(root, 'r-ref', state, 'ref', (v) => `${v} dBm`);
  bindToggle(root, 't-pre', state, 'preamp');

  const calc = () => {
    const nf = state.preamp ? 4 : 10;
    const rbwHz = state.rbw * 1000;
    const danl = -174 + nf + 10 * Math.log10(rbwHz);
    const sweep = 2.5 * 10e6 / (rbwHz * rbwHz);
    const std = 5.2 / Math.sqrt(state.avg) * (1 / (1 + 0.12 * Math.log10(1 + state.vbw * 4)));
    const resolved = state.df >= state.rbw * 1.02;
    return { nf, rbwHz, danl, sweep, std, resolved };
  };

  function draw(t) {
    prepare();
    labBg(ctx, '#ffd166', '#5ad7e8');
    const c = calc();
    const sc = H.screen(ctx, 24, 22, 840, 468, {
      label: 'SPEKTRUM ANALİZÖRÜ · 1,000 GHz MERKEZ',
      sub: `SPAN 100 kHz · RBW ${state.rbw} kHz · VBW ${state.vbw.toFixed(1)} kHz · N=${state.avg}`,
      color: B, cols: 10, rows: 8,
    });
    const r = sc;
    const minDb = state.ref - 132, maxDb = state.ref;
    const mapY = (d) => r.y + r.h - ((clamp(d, minDb, maxDb) - minDb) / (maxDb - minDb)) * r.h;
    // ızgara etiketleri
    for (let i = 0; i <= 12; i += 2) {
      const y = r.y + (r.h * i) / 12;
      const dbv = maxDb - (i / 12) * 132;
      D.line(ctx, r.x, y, r.x + r.w, y, { color: 'rgba(255,255,255,0.05)', lw: 1 });
      if (i < 12) D.text(ctx, String(Math.round(dbv)), r.x + 5, y + 11, { size: 8.6, family: 'mono', color: 'rgba(190,215,240,0.42)' });
    }
    // frekans ekseni ±50 kHz
    [-50, -25, 0, 25, 50].forEach((dfk, i) => {
      const x = r.x + ((dfk + 50) / 100) * r.w;
      D.line(ctx, x, r.y + r.h - 5, x, r.y + r.h, { color: 'rgba(255,255,255,0.3)', lw: 1 });
      D.text(ctx, dfk === 0 ? '1,000 GHz' : `${dfk > 0 ? '+' : ''}${dfk} kHz`, x, r.y + r.h - 10, { size: 8.6, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
    });
    // gürültü ve tonlar
    const tone1 = -6, tone2 = -12;
    const amp = 1;
    const wiggle = (u) => c.std * (0.62 * Math.sin(u * 211 + t * 6.3) + 0.38 * Math.sin(u * 97 - t * 4.1) + 0.25 * Math.sin(u * 389 + t * 8.2));
    const spec = (u) => {
      const f = (u - 0.5) * 100;
      const f1 = -state.df / 2, f2 = state.df / 2;
      const sig = state.rbw / 2.355;
      const peak = (f0, db0) => db0 - 2.1715 * ((f - f0) / sig) ** 2; // Gauss güç tepe, dB
      const p1 = peak(f1, tone1), p2 = peak(f2, tone2);
      const noise = c.danl + wiggle(u);
      return Math.max(noise, p1, p2);
    };
    H.spectrumTrace(ctx, sc, spec, { minDb, maxDb, color: A, lw: 2.3, glow: 12, gridY: 0, gridLabels: false });
    // süpürme çizgisi
    const sweepU = mod(t * (0.14 + Math.min(0.25, 0.25 / Math.max(0.2, c.sweep))), 1);
    const sx = r.x + sweepU * r.w;
    D.line(ctx, sx, r.y + 2, sx, r.y + r.h - 4, { color: withAlpha(B, 0.7), lw: 1.6 });
    D.glowDot(ctx, sx, mapY(spec(sweepU)), 3.6, B, 12, 0.9);
    // tepe işaretçileri
    const pk1 = mapY(tone1), x1 = r.x + ((0.5 - state.df / 200)) * r.w;
    const x2 = r.x + ((0.5 + state.df / 200)) * r.w;
    if (c.resolved) {
      D.glowDot(ctx, x1, pk1, 4.2, G, 12, clamp((tone1 - c.danl) / 40, 0.3, 1));
      D.glowDot(ctx, x2, mapY(tone2), 4.2, B, 12, clamp((tone2 - c.danl) / 40, 0.3, 1));
      D.text(ctx, 'f1 −6 dBm', x1 - 8, pk1 - 10, { size: 9.4, family: 'mono', weight: 700, color: G, align: 'right' });
      D.text(ctx, 'f2 −12 dBm', x2 + 8, mapY(tone2) - 10, { size: 9.4, family: 'mono', weight: 700, color: B });
    } else {
      const mx = (x1 + x2) / 2;
      D.glowDot(ctx, mx, pk1, 4.6, R, 14, 1);
      D.text(ctx, 'TONLAR BİRLEŞTİ', mx, pk1 - 14, { size: 10.4, family: 'mono', weight: 700, color: R, align: 'center' });
    }
    // RBW süzgeç şekli (sağ alt)
    const fw = 26 + state.rbw * 1.2;
    const fx = r.x + r.w - 120, fy = r.y + r.h - 38;
    ctx.save(); ctx.beginPath(); ctx.moveTo(fx - 110, fy);
    ctx.lineTo(fx - fw, fy); ctx.lineTo(fx - fw * 0.5, fy - 28); ctx.lineTo(fx + fw * 0.5, fy - 28); ctx.lineTo(fx + fw, fy); ctx.lineTo(fx + 110, fy);
    ctx.strokeStyle = withAlpha(B, 0.85); ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
    D.text(ctx, `RBW ${state.rbw} kHz`, fx, fy - 38, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(B, 0.85), align: 'center' });
    // clip uyarısı
    if (tone1 > state.ref) H.chip(ctx, r.x + r.w - 12, r.y + 24, 'GİRİŞ DOYGUN (REF SEVİYE DÜŞÜK)', { color: R, size: 9.8, align: 'right' });
    // canlı durum
    H.chip(ctx, r.x + 70, r.y + 22, c.resolved ? 'ÇÖZÜLDÜ: iki ayrı tepe' : 'ÇÖZÜLEMEDİ: tek tepe', { color: c.resolved ? G : R, size: 9.8 });

    // Sağ panel
    H.readout(ctx, 884, 22, 372, 76, 'ÇÖZÜNÜRLÜK', c.resolved ? `AYRIK · Δf ${state.df} ≥ ${state.rbw} kHz` : `BİRLEŞTİ · Δf ${state.df} < ${state.rbw} kHz`, { color: c.resolved ? G : R, sub: 'RBW ≲ Δf olmalı', size: 14.5 });
    H.readout(ctx, 884, 108, 180, 80, 'DANL (RBW)', `${fmtNum(c.danl, 1)} dBm`, { color: A, sub: `−174 + ${c.nf} + 10log(${state.rbw}k)`, size: 19 });
    H.readout(ctx, 1076, 108, 180, 80, 'GÜRÜLTÜ FIGÜRÜ', `${c.nf} dB`, { color: V, sub: state.preamp ? 'ön yükselteç AÇIK' : 'ön yükselteç KAPALI', size: 21 });
    H.readout(ctx, 884, 198, 372, 76, 'TARAMA SÜRESİ · SPAN 10 MHz', c.sweep < 1 ? `${fmtNum(c.sweep, 2)} s` : `${fmtNum(c.sweep, 1)} s`, { color: c.sweep > 2 ? R : B, sub: 'ST ≈ 2,5 · span / RBW²', size: 22 });
    H.readout(ctx, 884, 284, 180, 76, 'GÜRÜLTÜ STD', `±${fmtNum(c.std, 2)} dB`, { color: B, sub: '∝ 1/√N', size: 20 });
    H.readout(ctx, 1076, 284, 180, 76, 'ORTALAMA', `${state.avg} tarama`, { color: G, sub: `VBW ${state.vbw.toFixed(1)} kHz`, size: 19 });
    H.readout(ctx, 884, 370, 372, 76, 'REFERANS SEVİYE', `${state.ref} dBm`, { color: A, sub: `görüntüleme ${state.ref - 132} … ${state.ref} dBm`, size: 21 });
    // alt bilgi kutusu
    D.panel(ctx, 884, 456, 372, 34, { r: 8, fill: 'rgba(9,15,27,0.82)', stroke: withAlpha(A, 0.25), lw: 1 });
    D.text(ctx, 'Ortalama tabanı düşürmez; yalnızca dalgalanmayı azaltır.', 898, 476, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.65)' });

    setRO(root, 'ro-res', c.resolved ? `AYRIK (Δf ${state.df} kHz ≥ RBW ${state.rbw} kHz)` : `BİRLEŞTİ (Δf ${state.df} < RBW ${state.rbw})`);
    setRO(root, 'ro-danl', `${fmtNum(c.danl, 1)} dBm @ RBW ${state.rbw} kHz`);
    setRO(root, 'ro-sweep', c.sweep < 1 ? `${fmtNum(c.sweep, 3)} s` : `${fmtNum(c.sweep, 1)} s (span 10 MHz)`);
    setRO(root, 'ro-std', `±${fmtNum(c.std, 2)} dB @ N=${state.avg}`);
    setRO(root, 'ro-nf', `${c.nf} dB (${state.preamp ? 'ön yükselteçli' : 'ön yükselteçsiz'})`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
