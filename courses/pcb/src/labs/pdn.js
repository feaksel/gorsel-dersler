// Lab 04 — Decoupling & PDN Seçici: hedef empedans, ESR/ESL'li kondansatör bankı, empedans eğrisi
import * as D from '../engine/draw.js';
import * as EM from '../engine/em.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const DEFAULTS = { v: 1.0, rip: 5, iStep: 10, bank: '10u', esl: 0.5, esr: 10 };
const BANK_CAPS = {
  base: [{ name: '100 nF', C: 100e-9, esrKey: true, eslKey: true }],
  '1u': [{ name: '100 nF', C: 100e-9, esrKey: true, eslKey: true }, { name: '1 µF', C: 1e-6, ESR: 0.02, ESL: 0.7e-9 }],
  '10u': [{ name: '100 nF', C: 100e-9, esrKey: true, eslKey: true }, { name: '1 µF', C: 1e-6, ESR: 0.02, ESL: 0.7e-9 }, { name: '10 µF', C: 10e-6, ESR: 0.015, ESL: 1.0e-9 }],
  '47u': [{ name: '100 nF', C: 100e-9, esrKey: true, eslKey: true }, { name: '1 µF', C: 1e-6, ESR: 0.02, ESL: 0.7e-9 }, { name: '10 µF', C: 10e-6, ESR: 0.015, ESL: 1.0e-9 }, { name: '47 µF', C: 47e-6, ESR: 0.01, ESL: 1.5e-9 }],
};

export function capModel(cp, state) {
  return { C: cp.C, ESR: cp.esrKey ? state.esr * 1e-3 : cp.ESR, ESL: cp.eslKey ? state.esl * 1e-9 : cp.ESL };
}

/** Paralel kondansatör bankının empedans büyüklüğü (Ω). */
export function bankImpedance(state, f) {
  let gre = 0, gim = 0;
  for (const cp of BANK_CAPS[state.bank]) {
    const m = capModel(cp, state);
    const re = m.ESR, im = 2 * Math.PI * f * m.ESL - 1 / (2 * Math.PI * f * m.C);
    const d = re * re + im * im;
    gre += re / d; gim += -im / d;
  }
  const dm = gre * gre + gim * gim;
  return Math.sqrt(gre / dm * (gre / dm) + (-gim / dm) * (-gim / dm)) || Math.hypot(gre, gim) / dm;
}

export function computePdn(state) {
  const zTarget = EM.pdnTarget({ v: state.v, ripplePct: state.rip, iStep: state.iStep });
  const caps = BANK_CAPS[state.bank].map((cp) => ({ ...capModel(cp, state), name: cp.name }));
  const srf100 = EM.capSrf(100e-9, state.esl * 1e-9) / 1e6;
  const z1M = bankImpedance(state, 1e6), z10M = bankImpedance(state, 10e6), z100M = bankImpedance(state, 100e6);
  const pass10 = z10M <= zTarget, pass100 = z100M <= zTarget;
  return { zTarget, caps, srf100, z1M, z10M, z100M, pass10, pass100 };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Decoupling ve PDN seçici laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-v', 'Çekirdek gerilimi V', 0.8, 3.3, 0.1, 1.0, (v) => `${fmtNum(v, 1)} V`)}
      ${ctlSlider('r-rip', 'İzin verilen dalgalanma', 1, 10, 0.5, 5, (v) => `%${fmtNum(v, 1)}`)}
      ${ctlSlider('r-i', 'Anlık akım basamağı ΔI', 1, 20, 1, 10, (v) => `${fmtNum(v, 0)} A`)}
      ${ctlSeg('seg-bank', 'Kondansatör bankı (100 nF hep var)', [{ v: 'base', l: 'tek 100 nF' }, { v: '1u', l: '+1 µF' }, { v: '10u', l: '+10 µF' }, { v: '47u', l: '+47 µF' }], '10u')}
      ${ctlSlider('r-esl', '100 nF ESL', 0.2, 2.0, 0.05, 0.5, (v) => `${fmtNum(v, 2)} nH`)}
      ${ctlSlider('r-esr', '100 nF ESR', 5, 50, 1, 10, (v) => `${fmtNum(v, 0)} mΩ`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-zt', l: 'Hedef empedans Z_hedef', big: true },
        { id: 'ro-z10', l: '|Z| @ 10 MHz', big: true },
        { id: 'ro-z100', l: '|Z| @ 100 MHz' },
        { id: 'ro-z1', l: '|Z| @ 1 MHz' },
        { id: 'ro-srf', l: '100 nF SRF' },
        { id: 'ro-verdict', l: 'Durum' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { ...DEFAULTS };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindRange(root, 'r-v', state, 'v', (v) => `${fmtNum(v, 1)} V`);
  bindRange(root, 'r-rip', state, 'rip', (v) => `%${fmtNum(v, 1)}`);
  bindRange(root, 'r-i', state, 'iStep', (v) => `${fmtNum(v, 0)} A`);
  bindSeg(root, 'seg-bank', state, 'bank');
  bindRange(root, 'r-esl', state, 'esl', (v) => `${fmtNum(v, 2)} nH`);
  bindRange(root, 'r-esr', state, 'esr', (v) => `${fmtNum(v, 0)} mΩ`);

  function draw(t) {
    prepare();
    labBg(ctx, '#fb7185', '#fbbf24');
    const c = computePdn(state);
    ro('ro-zt', `${fmtNum(c.zTarget * 1000, 1)} mΩ`);
    ro('ro-z10', `${fmtNum(c.z10M * 1000, 1)} mΩ`);
    ro('ro-z100', `${fmtNum(c.z100M * 1000, 1)} mΩ`);
    ro('ro-z1', `${fmtNum(c.z1M * 1000, 1)} mΩ`);
    ro('ro-srf', `${fmtNum(c.srf100, 2)} MHz`);
    ro('ro-verdict', c.pass10 && c.pass100 ? '✓ 10–100 MHz hedef altında' : c.pass10 ? '⚠ 10 MHz tamam, 100 MHz üstünde' : '⚠ bank tek başına yetersiz');

    // ===== SOL: empedans grafiği =====
    D.panel(ctx, 18, 16, 840, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'PDN EMPEDANSI |Z(f)| — KONDANSATÖR BANKI', 38, 44, { size: 11, family: 'mono', weight: 600, color: '#fb7185', ls: 1.1 });
    const gx = 92, gy = 76, gw = 726, gh = 340;
    // log-log ızgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let d = 0; d <= 7; d++) { const x = gx + (d / 7) * gw; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, gy + gh); ctx.stroke(); }
    for (let d = 0; d <= 4; d++) { const y = gy + (d / 4) * gh; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    const fMin = 1e3, fMax = 1e9, zMin = 0.001, zMax = 10;
    const mapX = (f) => gx + (Math.log10(f / fMin) / 6) * gw;
    const mapY = (z) => gy + gh - (Math.max(0, Math.min(1, (Math.log10(z) - Math.log10(zMin)) / (Math.log10(zMax) - Math.log10(zMin))))) * gh;
    ['1 kHz', '10 kHz', '100 kHz', '1 MHz', '10 MHz', '100 MHz', '1 GHz'].forEach((l, i) => D.text(ctx, l, gx + (i / 6) * gw, gy + gh + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' }));
    ['1 mΩ', '10 mΩ', '100 mΩ', '1 Ω', '10 Ω'].forEach((l, i) => D.text(ctx, l, gx - 10, gy + gh - (i / 4) * gh, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' }));
    // hedef empedans çizgisi
    const zt = c.zTarget;
    const ty = mapY(zt);
    D.line(ctx, gx, ty, gx + gw, ty, { color: 'rgba(251,113,133,0.8)', lw: 1.8, dash: [7, 5] });
    D.tag(ctx, gx + gw - 4, Math.max(gy + 16, ty - 18), `Z_hedef = ${fmtNum(zt * 1000, 1)} mΩ`, { color: '#ffe4e6', bg: 'rgba(251,113,133,0.22)', border: 'rgba(251,113,133,0.55)', size: 10, weight: 700, padX: 8, padY: 4, align: 'right' });
    // birleşik bank eğrisi
    const plotZ = (fn, col, lw, glow, alpha = 1) => {
      ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
      ctx.beginPath();
      for (let i = 0; i <= 1200; i++) {
        const f = fMin * Math.pow(fMax / fMin, i / 1200);
        const z = fn(f);
        const X = mapX(f), Y = mapY(z);
        if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.stroke(); ctx.restore();
    };
    // her kondansatör ayrı (soluk) + bank (kalın)
    c.caps.forEach((cp, i) => {
      const col = ['#5ad7e8', '#a3e635', '#fbbf24', '#a78bfa'][i % 4];
      plotZ((f) => EM.capImpedance(cp, f), col, 1.6, 0, 0.55);
      const srf = EM.capSrf(cp.C, cp.ESL);
      if (srf > fMin && srf < fMax) {
        D.circle(ctx, mapX(srf), mapY(cp.ESR), 4.5, { fill: col, stroke: '#fff', lw: 1.1 });
      }
    });
    plotZ((f) => bankImpedance(state, f), '#ffffff', 3.2, 12, 0.95);
    // efsane
    const legX = gx + gw - 176, legY = gy + 14;
    c.caps.forEach((cp, i) => {
      const col = ['#5ad7e8', '#a3e635', '#fbbf24', '#a78bfa'][i % 4];
      D.line(ctx, legX, legY + i * 18, legX + 16, legY + i * 16 + 0 * i, { color: col, lw: 2.4 });
      D.text(ctx, cp.name, legX + 22, legY + i * 18 + 4, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)' });
    });
    // çalışma noktası işaretçisi (akan)
    const fSw = fMin * Math.pow(fMax / fMin, 0.18 + 0.64 * (0.5 + 0.5 * Math.sin(t * 0.5)));
    const zSw = bankImpedance(state, fSw);
    D.line(ctx, mapX(fSw), gy, mapX(fSw), gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1, dash: [3, 4] });
    D.glowDot(ctx, mapX(fSw), mapY(zSw), 5, '#fff', 14, 1);
    const tipW = 168, tipX = mapX(fSw) > gx + gw - tipW - 10 ? mapX(fSw) - tipW - 10 : mapX(fSw) + 10;
    const tipY = Math.max(gy + 4, Math.min(gy + gh - 30, mapY(zSw) - 32));
    D.panel(ctx, tipX, tipY, tipW, 26, { fill: 'rgba(8,13,24,0.94)', stroke: 'rgba(255,255,255,0.18)', r: 7 });
    D.text(ctx, `${fmtNum(fSw / 1e6, 2)} MHz → ${fmtNum(zSw * 1000, 1)} mΩ`, tipX + tipW / 2, tipY + 14, { size: 10, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center', baseline: 'middle' });

    // ===== SAĞ: karar + yerleşim =====
    const rx = 876, rw = 386;
    D.panel(ctx, rx, 16, rw, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'HEDEF EMPEDANS HESABI', rx + 20, 44, { size: 11, family: 'mono', weight: 600, color: '#fbbf24', ls: 1 });
    D.panel(ctx, rx + 18, 60, rw - 36, 70, { fill: 'rgba(251,191,36,0.08)', stroke: 'rgba(251,191,36,0.3)', r: 12 });
    D.text(ctx, 'Z_hedef = ΔV / ΔI = (V · %rip) / ΔI', rx + 32, 88, { size: 11.4, family: 'mono', weight: 600, color: '#f5f9fe', maxWidth: rw - 64 });
    D.text(ctx, `= (${fmtNum(state.v, 1)} × ${fmtNum(state.rip, 1)} %) / ${fmtNum(state.iStep, 0)} A = ${fmtNum(zt * 1000, 1)} mΩ`, rx + 32, 112, { size: 11.6, family: 'mono', weight: 700, color: '#fbbf24' });
    // bant tablosu
    const bands = [
      ['1 MHz', c.z1M, '#5ad7e8'],
      ['10 MHz', c.z10M, '#a3e635'],
      ['100 MHz', c.z100M, '#fb7185'],
    ];
    bands.forEach(([lb, z, col], i) => {
      const y = 150 + i * 42;
      const ok = z <= zt;
      D.text(ctx, lb, rx + 22, y, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.66)' });
      D.roundRect(ctx, rx + 82, y - 9, 162, 11, 5.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const w = Math.min(1, z / (zt * 6)) * 162;
      D.roundRect(ctx, rx + 82, y - 9, Math.max(4, w), 11, 5.5); ctx.fillStyle = D.withAlpha(ok ? '#4ade80' : col, 0.9); ctx.fill();
      D.text(ctx, `${fmtNum(z * 1000, 1)} mΩ`, rx + rw - 22, y, { size: 11.2, family: 'mono', weight: 700, color: ok ? '#4ade80' : col, align: 'right' });
    });
    // yerleşim önerisi çizimi
    D.panel(ctx, rx + 18, 288, rw - 36, 106, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    D.text(ctx, 'YERLEŞİM ÖNERİSİ', rx + 32, 312, { size: 10, family: 'mono', weight: 700, color: '#a3e635', ls: 0.8 });
    // yonga + kondansatör + kısa via
    D.roundRect(ctx, rx + 220, 326, 88, 56, 7); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = 'rgba(90,215,232,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'YONGA', rx + 264, 358, { size: 10.5, family: 'mono', weight: 700, color: '#5ad7e8', align: 'center' });
    D.roundRect(ctx, rx + 110, 340, 46, 28, 4); ctx.fillStyle = '#c9b48c'; ctx.fill();
    D.text(ctx, '100nF', rx + 133, 360, { size: 8.4, family: 'mono', weight: 700, color: '#1a2230', align: 'center' });
    D.line(ctx, rx + 156, 348, rx + 220, 348, { color: '#f6d36b', lw: 4 });
    D.line(ctx, rx + 133, 368, rx + 133, 386, { color: '#5ad7e8', lw: 3 });
    D.line(ctx, rx + 264, 382, rx + 264, 392, { color: '#5ad7e8', lw: 3 });
    D.circle(ctx, rx + 133, 388, 4, { fill: '#f6d36b' });
    D.text(ctx, 'kısa, geniş via', rx + 32, 352, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    D.text(ctx, '+ pad', rx + 32, 365, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    // özet
    const verdictCol = c.pass10 && c.pass100 ? '#4ade80' : '#fbbf24';
    D.panel(ctx, rx + 18, 408, rw - 36, 76, { fill: D.mix('#08101c', verdictCol, 0.08), stroke: D.withAlpha(verdictCol, 0.35), r: 12 });
    D.text(ctx, c.pass10 && c.pass100 ? '✓ BANK HEDEFİ TUTUYOR' : '⚠ BANK TEK BAŞINA YETMİYOR', rx + 34, 434, { size: 11, family: 'mono', weight: 700, color: verdictCol, ls: 0.6 });
    D.paragraph(ctx, c.pass10 && c.pass100 ? 'Düşük ESL ve kısa montaj döngüsü, 10–100 MHz aralığında |Z| değerini hedefin altında tutuyor. 100 MHz üstü için düzlem ve paket tasarımı devreye girer.' : (c.pass10 ? '100 MHz’de endüktif bölge baskın: ESL’yi düşürün veya daha küçük kılıf/via döngüsü seçin.' : 'Düşük frekanslarda toplu kapasite, yüksek frekanslarda düzlem + paket + düşük ESL gerekir; hedef 5 mΩ seviyesindedir.'), rx + 34, 452, rw - 68, { size: 10.2, color: 'rgba(218,232,248,0.78)', lh: 1.35, maxLines: 2 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
