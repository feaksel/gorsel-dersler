// Lab 06 — Gürültü & Dinamik Aralık: kaskad NF (Friis), duyarlılık, IP3 ve SFDR
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH,
} from './common.js';
import {
  cascadeNoise, noiseFloorDbm, noiseFigureToFactor, sfdrDb, sensitivityDbm,
} from '../data/rf-math.js';

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Gürültü ve dinamik aralık laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-snr', 'Hedef minimum SNR', [
        { v: '6', l: '6 dB' }, { v: '10', l: '10 dB' }, { v: '15', l: '15 dB' },
      ], '10', { wide: true })}
      ${ctlSlider('r-gl', 'LNA kazancı G_LNA', 5, 30, 0.5, 15, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-nfl', 'LNA gürültü sayısı NF_LNA', 0.5, 8, 0.1, 1.2, (v) => `${fmtNum(v, 2)} dB`)}
      ${ctlSlider('r-nfm', 'Karıştırıcı NF', 3, 15, 0.1, 7, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-cable', 'LNA öncesi kablo kaybı', 0, 6, 0.1, 0, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-b', 'Bant genişliği B', 1, 200, 1, 20, (v) => `${fmtNum(v, 0)} MHz`)}
      ${ctlSlider('r-iip3', 'Giriş IIP3', -10, 20, 0.5, 10, (v) => `${fmtNum(v, 1)} dBm`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-nf', l: 'Toplam NF' }, { id: 'ro-gain', l: 'Toplam kazanç' }, { id: 'ro-floor', l: 'Gürültü tabanı (çıkış)' },
        { id: 'ro-sens', l: 'Duyarlılık' }, { id: 'ro-oip3', l: 'OIP3' }, { id: 'ro-sfdr', l: 'SFDR', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { snrMin: 10, gl: 15, nfl: 1.2, nfm: 7, cable: 0, b: 20, iip3: 10 };
  bindRange(root, 'r-gl', state, 'gl', (v) => `${fmtNum(v, 1)} dB`);
  bindRange(root, 'r-nfl', state, 'nfl', (v) => `${fmtNum(v, 2)} dB`);
  bindRange(root, 'r-nfm', state, 'nfm', (v) => `${fmtNum(v, 1)} dB`);
  bindRange(root, 'r-cable', state, 'cable', (v) => `${fmtNum(v, 1)} dB`);
  bindRange(root, 'r-b', state, 'b', (v) => `${fmtNum(v, 0)} MHz`);
  bindRange(root, 'r-iip3', state, 'iip3', (v) => `${fmtNum(v, 1)} dBm`);
  bindSeg(root, 'seg-snr', state, 'snrMin', () => {}, (v) => Number(v));

  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };

  function compute() {
    const stages = [];
    if (state.cable > 0.01) stages.push({ name: 'Kablo', sub: `−${fmtNum(state.cable, 1)} dB`, gDb: -state.cable, nfDb: state.cable, col: '#fb7185' });
    stages.push({ name: 'LNA', sub: `+${fmtNum(state.gl, 1)} dB · NF ${fmtNum(state.nfl, 2)}`, gDb: state.gl, nfDb: state.nfl, col: '#34e7a8' });
    stages.push({ name: 'Karıştırıcı', sub: `+8 dB · NF ${fmtNum(state.nfm, 1)}`, gDb: 8, nfDb: state.nfm, col: '#fbbf24' });
    stages.push({ name: 'IF yükselteç', sub: '+20 dB · NF 4,0', gDb: 20, nfDb: 4, col: '#a78bfa' });
    const casc = cascadeNoise(stages);
    const added = casc.F - 1;
    const shares = stages.map((s, i) => {
      const fi = noiseFigureToFactor(s.nfDb);
      let c;
      if (i === 0) c = fi - 1;
      else {
        const gPrev = stages.slice(0, i).reduce((a, s2) => a * Math.pow(10, s2.gDb / 10), 1);
        c = (fi - 1) / gPrev;
      }
      return added > 1e-9 ? c / added : 0;
    });
    const BHz = state.b * 1e6;
    const floor = noiseFloorDbm(BHz, casc.nfDb);
    // Duyarlılık: girişe indirgenmiş N_in = −174 + 10logB + NF; sens = N_in + SNRmin = floor − totalGain + SNRmin
    const sensInputRef = noiseFloorDbm(BHz, casc.nfDb) - casc.totalGainDb;
    const sens = sensitivityDbm({ bandHz: BHz, nfDb: casc.nfDb, snrMinDb: state.snrMin });
    const oip3 = state.iip3 + casc.totalGainDb;
    const sfdr = sfdrDb(state.iip3, sensInputRef); // IIP3 ve girişe indirgenmiş gürültü tabanı
    return { stages, casc, shares, floor, sensInputRef, sens, oip3, sfdr };
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#fbbf24', '#fb7185');
    const a = '#fbbf24', b = '#fb7185', amber = '#fbbf24', green = '#34e7a8', violet = '#a78bfa', red = '#fb7185';
    const c = compute();

    ro('ro-nf', `${fmtNum(c.casc.nfDb, 2)} dB`);
    ro('ro-gain', `+${fmtNum(c.casc.totalGainDb, 1)} dB`);
    ro('ro-floor', `${fmtNum(c.floor, 2)} dBm`);
    ro('ro-sens', `${fmtNum(c.sens, 2)} dBm`);
    ro('ro-oip3', `${fmtNum(c.oip3, 2)} dBm`);
    ro('ro-sfdr', `${fmtNum(c.sfdr, 2)} dB`);

    // ============ SOL: ALICI ZİNCİRİ ============
    D.panel(ctx, 24, 18, 742, 484, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'ALICI ZİNCİRİ  ·  FRİİS KASKAD GÜRÜLTÜ VE KATKILAR', 44, 44, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.5 });
    D.text(ctx, `F_toplam = ${fmtNum(c.casc.F, 4)}  →  NF = ${fmtNum(c.casc.nfDb, 2)} dB`, 744, 44, { size: 11, family: 'mono', weight: 600, color: green, align: 'right' });
    // bloklar
    const stages = c.stages;
    const n = stages.length;
    const bw = n === 4 ? 150 : 186, gap = n === 4 ? 24 : 36;
    const x0 = 56;
    const by = 92, bh = 118;
    // anten ikonu
    D.line(ctx, 44, by + 50, 44, by + 84, { color: 'rgba(226,238,254,0.5)', lw: 3 });
    D.circle(ctx, 44, by + 46, 5, { fill: a });
    D.text(ctx, 'ANT', 44, by + 104, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
    stages.forEach((st, i) => {
      const bx = x0 + i * (bw + gap);
      const act = D.mod(t * 0.26 - i * 0.1, 1) < 0.34;
      D.panel(ctx, bx, by, bw, bh, { fill: act ? D.mix('#0b1424', st.col, 0.16) : 'rgba(9,15,27,0.8)', stroke: D.withAlpha(st.col, act ? 0.8 : 0.3), r: 13, lw: act ? 2 : 1.3, shadow: act });
      D.text(ctx, st.name, bx + 14, by + 30, { size: 15, family: 'display', weight: 600, color: '#f7fafe' });
      D.text(ctx, st.sub, bx + 14, by + 56, { size: 9.8, family: 'mono', weight: 600, color: st.col, maxWidth: bw - 26 });
      D.text(ctx, `gürültüye katkı %${fmtNum(c.shares[i] * 100, 1)}`, bx + 14, by + 82, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.72)' });
      const barW = bw - 28;
      D.roundRect(ctx, bx + 14, by + 94, barW, 7, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
      D.roundRect(ctx, bx + 14, by + 94, Math.max(3, barW * c.shares[i]), 7, 4); ctx.fillStyle = st.col; ctx.fill();
      if (i < n - 1) D.arrow(ctx, bx + bw + 2, by + bh / 2, bx + bw + gap - 2, by + bh / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.8, head: 6 });
    });
    // sinyal + gürültü akışı
    const xEnd = x0 + (n - 1) * (bw + gap) + bw;
    D.line(ctx, 58, by + 42, xEnd - 6, by + 42, { color: 'rgba(255,255,255,0.08)', lw: 2 });
    for (let k = 0; k < 6; k++) {
      const s = D.mod(t * 0.3 + k / 6, 1), px = D.lerp(62, xEnd - 6, s);
      D.glowDot(ctx, px, by + 42, 3.4, a, 10, Math.min(1, s * 8, (1 - s) * 8));
    }
    for (let i = 0; i < 18; i++) {
      const s = D.mod(t * 0.13 + i / 18, 1), px = D.lerp(62, xEnd - 6, s), py = by + 16 + ((i * 37) % 52);
      D.circle(ctx, px, py, 1.7 + 1.4 * s, { fill: red, alpha: 0.2 + 0.45 * s });
    }
    // katkı yığın çubuğu
    const sy = 248, sw = 662, sx = 64;
    D.text(ctx, 'F − 1 gürültü bütçesi: ilk katın payı (%)', sx, sy - 10, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(214,228,247,0.68)' });
    let cxp = sx;
    stages.forEach((st, i) => {
      const w = Math.max(2, sw * c.shares[i]);
      D.roundRect(ctx, cxp, sy, w, 26, 5); ctx.fillStyle = D.withAlpha(st.col, 0.82); ctx.fill();
      if (w > 66) D.text(ctx, `%${fmtNum(c.shares[i] * 100, 0)} ${st.name}`, cxp + 8, sy + 17, { size: 9.4, family: 'mono', weight: 700, color: '#06101c' });
      cxp += w;
    });
    // duyarlılık paneli
    D.panel(ctx, 56, 298, 678, 82, { fill: D.withAlpha(green, 0.065), stroke: D.withAlpha(green, 0.28), r: 12 });
    D.text(ctx, 'DUYARLILIK  ·  P_sens = −174 + 10log₁₀B + NF + SNR_min', 72, 324, { size: 10.6, family: 'mono', weight: 600, color: green });
    D.text(ctx, `= −174 + ${fmtNum(10 * Math.log10(state.b * 1e6), 2)} + ${fmtNum(c.casc.nfDb, 2)} + ${state.snrMin} = ${fmtNum(c.sens, 2)} dBm`, 72, 352, { size: 14, family: 'mono', weight: 600, color: '#f6f9fe' });
    D.text(ctx, `Girişe indirgenmiş gürültü tabanı: ${fmtNum(c.sensInputRef, 2)} dBm  ·  çıkışta: ${fmtNum(c.floor, 2)} dBm`, 72, 372, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.65)' });
    // SFDR çubuğu
    D.panel(ctx, 56, 394, 678, 88, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    D.text(ctx, 'SFDR = (2/3) · (IIP3 − N_giriş)', 72, 420, { size: 10.6, family: 'mono', weight: 600, color: a });
    D.text(ctx, `= (2/3) · (${fmtNum(state.iip3, 1)} − (${fmtNum(c.sensInputRef, 2)})) = ${fmtNum(c.sfdr, 2)} dB`, 72, 444, { size: 13.5, family: 'mono', weight: 600, color: '#f6f9fe' });
    // görsel eksen
    const bx0 = 72, bx1 = 718, barY = 464;
    D.line(ctx, bx0, barY, bx1, barY, { color: 'rgba(255,255,255,0.16)', lw: 4, cap: 'round' });
    const frac = D.clamp(c.sfdr / 90, 0, 1);
    D.line(ctx, bx0, barY, bx0 + (bx1 - bx0) * frac, barY, { color: D.withAlpha(a, 0.85), lw: 4, cap: 'round' });
    D.line(ctx, bx0 + (bx1 - bx0) * frac, barY - 6, bx0 + (bx1 - bx0) * frac, barY + 6, { color: amber, lw: 2 });
    D.text(ctx, 'N_giriş', bx0, barY + 16, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    D.text(ctx, `IIP3 ${fmtNum(state.iip3, 1)} dBm`, bx1, barY + 16, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });

    // ============ SAĞ: FORMÜL VE SONUÇ ============
    D.panel(ctx, 786, 18, 470, 484, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'KASKAD GÜRÜLTÜ (FRİİS)', 806, 44, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 0.5 });
    D.text(ctx, 'F = F₁ + (F₂−1)/G₁ + (F₃−1)/(G₁G₂) + …', 806, 78, { size: 13.4, family: 'mono', weight: 600, color: '#f6f9fe' });
    D.text(ctx, 'NF = 10 log₁₀ F   ·   T_e = (F−1)·290 K', 806, 102, { size: 11.4, family: 'mono', color: 'rgba(214,228,247,0.78)' });
    // sayısal döküm
    const lines = [
      `F_toplam = ${fmtNum(c.casc.F, 4)}`,
      `NF_toplam = ${fmtNum(c.casc.nfDb, 2)} dB`,
      `Kazanç = +${fmtNum(c.casc.totalGainDb, 1)} dB`,
      `T_e = ${fmtNum((c.casc.F - 1) * 290, 1)} K`,
    ];
    lines.forEach((l, i) => {
      const yy = 136 + i * 30;
      D.roundRect(ctx, 806, yy - 18, 430, 26, 7); ctx.fillStyle = i === 1 ? D.withAlpha(green, 0.1) : 'rgba(255,255,255,0.03)'; ctx.fill();
      D.text(ctx, l, 818, yy, { size: 12.2, family: 'mono', weight: i === 1 ? 600 : 500, color: i === 1 ? green : '#e9f1fb' });
    });
    // büyük sonuç kartı
    D.panel(ctx, 806, 270, 430, 86, { fill: D.mix('#08101d', green, 0.08), stroke: D.withAlpha(green, 0.32), r: 13 });
    D.text(ctx, 'TOPLAM GÜRÜLTÜ SAYISI', 822, 294, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.6)' });
    D.text(ctx, `${fmtNum(c.casc.nfDb, 2)} dB`, 822, 330, { size: 32, family: 'display', weight: 600, color: green, ls: -0.6 });
    D.text(ctx, 'Gürültü tabanı ve duyarlılık', 806, 386, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.4 });
    D.text(ctx, `N = −174 + 10log(${state.b} MHz) + ${fmtNum(c.casc.nfDb, 2)} = ${fmtNum(c.floor, 2)} dBm`, 806, 410, { size: 11.2, family: 'mono', color: '#eef5fe' });
    D.text(ctx, `P_sens (${state.snrMin} dB SNR) = ${fmtNum(c.sens, 2)} dBm`, 806, 434, { size: 11.2, family: 'mono', color: '#eef5fe' });
    D.text(ctx, `IIP3 = ${fmtNum(state.iip3, 1)} dBm → OIP3 = ${fmtNum(c.oip3, 2)} dBm  ·  SFDR = ${fmtNum(c.sfdr, 1)} dB`, 806, 458, { size: 11, family: 'mono', weight: 600, color: amber });
    D.text(ctx, 'LNA’yı antene yaklaştır: önündeki her 1 dB kayıp NF’yi ≈ 1 dB artırır.', 806, 484, { size: 9.6, family: 'body', color: 'rgba(204,222,244,0.58)', maxWidth: 430 });
    void LW; void LH; void violet;
  }

  let raf = 0;
  const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
