// Lab 03 — Diyot Doğrultucu Tezgâhı: yarım dalga / köprü + kapasitör; zener regülasyonu
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const LW = 1280, LH = 520;
const VDROP = 0.7;

function calcRect(s) {
  const vp = s.vs * Math.SQRT2;
  const topo = s.topo;
  const drop = topo === 'bridge' ? 2 * VDROP : VDROP;
  const vpOut = vp - drop;
  const fr = topo === 'bridge' ? 2 * s.f : s.f;
  const C = s.c * 1e-6, RL = s.rl;
  const vdc = vpOut / (1 + 1 / (2 * RL * fr * C));
  const vr = vdc / (RL * fr * C);
  const il = vdc / RL;
  const idAvg = topo === 'bridge' ? il / 2 : il;
  return { vp, vpOut, fr, vdc, vr, il, idAvg, C, RL };
}
function calcZener(s) {
  const iRs = (s.vs - s.vz) / s.rs;
  const il = s.vz / s.rl;
  const iz = iRs - il;
  const pz = s.vz * Math.max(0, iz);
  const prs = (s.vs - s.vz) * iRs;
  const ok = iz >= 0;
  return { iRs, il, iz, pz, prs, ok, vout: ok ? s.vz : s.vz * s.rl / (s.rl + s.rs) };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Diyot doğrultucu ve zener regülasyon laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mode', 'Çalışma', [{ v: 'rect', l: 'Doğrultucu' }, { v: 'zener', l: 'Zener' }], 'rect')}
      ${ctlSeg('seg-topo', 'Doğrultucu tipi', [{ v: 'bridge', l: 'Köprü' }, { v: 'half', l: 'Yarım dalga' }], 'bridge')}
      ${ctlSlider('r-vs', 'Kaynak Vs (rms)', 6, 24, 1, 12, (v) => `${v} V`)}
      ${ctlSeg('seg-f', 'Şebeke frekansı', [{ v: 50, l: '50 Hz' }, { v: 60, l: '60 Hz' }], 50)}
      ${ctlSlider('r-c', 'Filtre C', 100, 4700, 100, 1000, (v) => `${v} µF`)}
      ${ctlSlider('r-rl', 'Yük RL', 100, 2000, 50, 1000, (v) => `${v} Ω`)}
      ${ctlSlider('r-rs', 'Zener seri Rs', 100, 500, 10, 220, (v) => `${v} Ω`)}
      ${ctlSeg('seg-vz', 'Zener Vz', [{ v: 3.3, l: '3,3 V' }, { v: 5.1, l: '5,1 V' }, { v: 9.1, l: '9,1 V' }], 5.1)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-vp', l: 'Tepe gerilim Vp', big: true }, { id: 'ro-vdc', l: 'Ortalama Vdc', big: true },
        { id: 'ro-vr', l: 'Dalgalanma Vr (pp)', big: true }, { id: 'ro-fr', l: 'Dalgalanma frekansı' },
        { id: 'ro-il', l: 'Yük akımı IL' }, { id: 'ro-id', l: 'Diyot ort. akımı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mode: 'rect', topo: 'bridge', vs: 12, f: 50, c: 1000, rl: 1000, rs: 220, vz: 5.1 };
  bindSeg(root, 'seg-mode', state, 'mode', () => {});
  bindSeg(root, 'seg-topo', state, 'topo', () => {});
  bindRange(root, 'r-vs', state, 'vs', (v) => `${v} V`);
  bindSeg(root, 'seg-f', state, 'f', () => {}, (v) => Number(v));
  bindRange(root, 'r-c', state, 'c', (v) => `${v} µF`);
  bindRange(root, 'r-rl', state, 'rl', (v) => `${v} Ω`);
  bindRange(root, 'r-rs', state, 'rs', (v) => `${v} Ω`);
  bindSeg(root, 'seg-vz', state, 'vz', () => {}, (v) => Number(v));
  const labels = [...root.querySelectorAll('.lab-readouts .readout span')];
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };
  const labelCache = {};
  const setLabels = (arr) => arr.forEach((l, i) => { if (labels[i] && labelCache[i] !== l) { labelCache[i] = l; labels[i].textContent = l; } });

  function diodeAt(x, y, deg, len = 56) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(deg);
    X.diode(ctx, 0, 0, len, { color: '#dbe7fb', lit: 0.3 + 0.3 * Math.sin(D.TAU * 0 + 0) });
    ctx.restore();
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#ff8f6b', '#ffe08a');
    const isZ = state.mode === 'zener';
    const c = isZ ? calcZener(state) : calcRect(state);

    if (isZ) {
      setLabels(['Zener Vz (regüle)', 'Çıkış Vout', 'Zener akımı Iz', 'Rs akımı I_Rs', 'Yük akımı IL', 'Zener gücü Pz']);
      ro('ro-vp', `${fmtNum(c.ok ? state.vz : state.vz, 2)} V`);
      ro('ro-vdc', `${fmtNum(c.vout, 2)} V${c.ok ? '' : ' (regüle değil)'}`);
      ro('ro-vr', `${fmtNum(c.iz * 1000, 2)} mA`);
      ro('ro-fr', `${fmtNum(c.iRs * 1000, 2)} mA`);
      ro('ro-il', `${fmtNum(c.il * 1000, 2)} mA`);
      ro('ro-id', `${fmtNum(c.pz * 1000, 1)} mW`);
    } else {
      setLabels(['Tepe çıkış Vp (diyot sonrası)', 'Ortalama Vdc', 'Dalgalanma Vr (pp)', 'Dalgalanma frekansı', 'Yük akımı IL', 'Diyot ort. akımı']);
      ro('ro-vp', `${fmtNum(c.vpOut, 2)} V`);
      ro('ro-vdc', `${fmtNum(c.vdc, 2)} V`);
      ro('ro-vr', `${fmtNum(c.vr, 3)} V`);
      ro('ro-fr', `${fmtNum(c.fr, 0)} Hz`);
      ro('ro-il', `${fmtNum(c.il * 1000, 2)} mA`);
      ro('ro-id', `${fmtNum(c.idAvg * 1000, 2)} mA`);
    }

    // Sol şema paneli
    D.panel(ctx, 24, 16, 700, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isZ ? 'ZENER REGÜLATÖRÜ' : (state.topo === 'bridge' ? 'KÖPRÜ DOĞRULTUCU + FİLTRE' : 'YARIM DALGA + FİLTRE'), 48, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.3 });

    if (!isZ) {
      // kaynak
      const sx = 98, sy = 236;
      D.circle(ctx, sx, sy, 28, { fill: 'rgba(9,15,27,0.95)', stroke: '#ffd166', lw: 2.4 });
      ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, 23, 0, D.TAU); ctx.clip();
      D.plot(ctx, (u) => Math.sin(D.TAU * 1.5 * u - t * 2.4), { x: sx - 28, y: sy, w: 56, amp: 13, color: '#ffd166', lw: 2.2, samples: 60 });
      ctx.restore();
      D.text(ctx, `${state.vs} V rms`, sx, sy - 42, { size: 12, family: 'mono', weight: 600, color: '#ffd166', align: 'center' });
      D.text(ctx, `${state.f} Hz`, sx, sy + 46, { size: 11, family: 'mono', color: X.COL.dim, align: 'center' });
      const outTop = 112, outBot = 388, cx = 500, rx = 612;
      if (state.topo === 'half') {
        X.wire(ctx, [[126, sy], [246, sy]], { color: X.COL.wire, lw: 2.8 });
        X.diode(ctx, 300, sy, 104, { color: '#dbe7fb', lit: 0.4 + 0.3 * Math.sin(t * 2.6) });
        D.text(ctx, 'D', 300, sy - 40, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
        X.wire(ctx, [[352, sy], [430, sy]], { color: X.COL.wire, lw: 2.8 });
        X.wire(ctx, [[430, sy], [460, sy], [460, outTop], [rx, outTop]], { color: X.COL.wire, lw: 2.8 });
        X.wire(ctx, [[70, sy], [54, sy], [54, 420], [460, 420], [460, outBot], [rx, outBot]], { color: X.COL.wire, lw: 2.4, alpha: 0.75 });
        X.wire(ctx, [[430, sy], [430, 420]], { color: X.COL.wire, lw: 2.2, alpha: 0.0 });
      } else {
        const L = [226, sy], T = [300, 162], R = [374, sy], B = [300, 310];
        X.wire(ctx, [[126, sy], [L[0], L[1]]], { color: X.COL.wire, lw: 2.8 });
        X.wire(ctx, [[70, sy], [54, sy], [54, 420], [374, 420], [374, 310], [R[0], R[1]]], { color: X.COL.wire, lw: 2.4, alpha: 0.75 });
        const edges = [
          [L, T], [T, R], [R, B], [B, L],
        ];
        edges.forEach(([a, b2], i) => {
          const ang = Math.atan2(b2[1] - a[1], b2[0] - a[0]);
          const mx = (a[0] + b2[0]) / 2, my = (a[1] + b2[1]) / 2;
          const dx = Math.cos(ang), dy = Math.sin(ang);
          X.wire(ctx, [a, [mx - dx * 30, my - dy * 30]], { color: X.COL.wire, lw: 2.4 });
          X.wire(ctx, [[mx + dx * 30, my + dy * 30], b2], { color: X.COL.wire, lw: 2.4 });
          diodeAt(mx, my, ang, 54);
        });
        X.wire(ctx, [T, [300, outTop], [rx, outTop]], { color: X.COL.wire, lw: 2.8 });
        X.wire(ctx, [B, [300, outBot], [rx, outBot]], { color: X.COL.wire, lw: 2.8 });
        X.nodeDot(ctx, 300, outTop, { r: 4.5 });
      }
      // C ve RL çıkışa paralel
      const yT = outTop, yB = outBot;
      X.wire(ctx, [[cx, yT], [cx, 216]], { color: X.COL.wire, lw: 2.6 });
      X.wire(ctx, [[cx, 284], [cx, yB]], { color: X.COL.wire, lw: 2.6 });
      X.capacitor(ctx, cx, 250, 68, { orient: 'v', color: '#dbe7fb', polarized: true, charge: 0.55 + 0.3 * Math.sin(t * 2.2), label: '', value: '' });
      D.text(ctx, `${state.c} µF`, cx - 26, 244, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
      X.wire(ctx, [[rx, yT], [rx, 224]], { color: X.COL.wire, lw: 2.6 });
      X.wire(ctx, [[rx, 330], [rx, yB]], { color: X.COL.wire, lw: 2.6 });
      X.resistor(ctx, rx, 277, 106, { orient: 'v', color: '#ffe08a', active: 0.45 });
      D.text(ctx, `${state.rl} Ω`, rx + 28, 272, { size: 11.5, family: 'mono', weight: 600, color: '#ffe08a' });
      X.nodeDot(ctx, cx, yT, { r: 4.5 }); X.nodeDot(ctx, cx, yB, { r: 4.5 });
      X.nodeDot(ctx, rx, yT, { r: 4.5 });
      X.ground(ctx, 380, yB + 6, { s: 0.8 });
      D.tag(ctx, 612, outTop - 30, `Vdc = ${fmtNum(c.vdc, 2)} V`, { color: '#0a101c', bg: '#ffd166', size: 11, weight: 700, padX: 8, padY: 4, r: 6, align: 'center' });
      D.tag(ctx, 612, 350, `Vr = ${fmtNum(c.vr, 3)} V`, { color: '#4de1d0', bg: D.withAlpha('#4de1d0', 0.09), border: D.withAlpha('#4de1d0', 0.28), size: 10.5, weight: 600, align: 'center' });
      // akış
      X.flow(ctx, [[126, sy], [226, sy]], t, { count: 3, speed: 110, color: '#ffd166', size: 3.2 });
      X.flow(ctx, [[cx, yT], [cx, 216]], t, { count: 2, speed: 70, color: '#4de1d0', size: 3.2 });
      X.flow(ctx, [[cx, 284], [cx, yB], [rx, yB], [rx, 330]], t, { count: 4, speed: 95, color: '#4de1d0', size: 3.2 });
      D.text(ctx, `Vp = Vs·√2 = ${fmtNum(c.vp, 2)} V   →   diyot düşüşü ${state.topo === 'bridge' ? '2×0,7 V' : '0,7 V'}   →   ${fmtNum(c.vpOut, 2)} V`, 56, 452, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
      D.text(ctx, `Vdc ≈ Vp_out / (1 + 1/(2·RL·fr·C)) = ${fmtNum(c.vdc, 2)} V   ·   Vr ≈ Vdc/(RL·fr·C) = ${fmtNum(c.vr, 3)} V`, 56, 480, { size: 10.5, family: 'mono', color: 'rgba(212,226,244,0.62)' });
    } else {
      // zener devresi
      const topY = 176, gndY = 408, xV = 96, xRs = 260, xN = 420, xL = 590;
      X.wire(ctx, [[xV, gndY], [xV, topY]], { color: X.COL.wire, lw: 2.8 });
      X.wire(ctx, [[xV, topY], [202, topY]], { color: X.COL.wire, lw: 2.8 });
      X.wire(ctx, [[318, topY], [xN, topY]], { color: X.COL.wire, lw: 2.8 });
      X.wire(ctx, [[xN, topY], [xL, topY], [xL, 220]], { color: X.COL.wire, lw: 2.8 });
      X.wire(ctx, [[xN, topY], [xN, 220]], { color: X.COL.wire, lw: 2.8 });
      X.wire(ctx, [[xL, 340], [xL, gndY]], { color: X.COL.wire, lw: 2.8 });
      X.wire(ctx, [[xV, gndY], [xL, gndY]], { color: X.COL.wire, lw: 2.8 });
      X.wire(ctx, [[xN, 324], [xN, gndY]], { color: X.COL.wire, lw: 2.8 });
      X.battery(ctx, xV, 292, { orient: 'v', value: null, label: null, color: '#ffd166', size: 0.74 });
      D.tag(ctx, xV, 118, `Vin = ${state.vs} V`, { color: '#ffd166', bg: D.withAlpha('#ffd166', 0.08), border: D.withAlpha('#ffd166', 0.26), size: 12, weight: 600, align: 'center' });
      X.resistor(ctx, xRs, topY, 116, { color: '#dbe7fb', active: 0.5 });
      D.text(ctx, `Rs = ${state.rs} Ω`, xRs, topY - 32, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
      X.nodeDot(ctx, xN, topY, { r: 5.5 });
      D.text(ctx, `Vout = ${fmtNum(c.vout, 2)} V`, xN + 16, 152, { size: 13.5, family: 'mono', weight: 700, color: '#ffd166' });
      X.diode(ctx, xN, 272, 104, { orient: 'v', flip: true, type: 'zener', color: '#dbe7fb', lit: 0.45 + 0.3 * Math.sin(t * 2.4) });
      D.text(ctx, `Dz ${state.vz} V`, xN - 28, 266, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
      X.resistor(ctx, xL, 280, 120, { orient: 'v', color: '#ffe08a', active: 0.4 });
      D.text(ctx, `RL = ${state.rl} Ω`, xL + 28, 274, { size: 12, family: 'mono', weight: 600, color: '#ffe08a' });
      X.ground(ctx, 340, gndY + 6, { s: 0.82 });
      const izOK = c.ok;
      X.flow(ctx, [[xV, gndY], [xV, topY], [202, topY], [318, topY], [xN, topY], [xN, 220]], t, { count: 6, speed: 135, color: '#4de1d0', size: 3.4 });
      if (izOK) X.flow(ctx, [[xN, 324], [xN, gndY]], t, { count: 6, speed: 110, color: '#ffd166', size: 3.4 });
      X.flow(ctx, [[xL, 220], [xL, 340]], t, { count: 2, speed: 50, color: '#ffe08a', size: 3.0 });
      D.text(ctx, `I_Rs = (Vin − Vz)/Rs = ${fmtNum(c.iRs * 1000, 2)} mA   ·   IL = Vz/RL = ${fmtNum(c.il * 1000, 2)} mA`, 56, 452, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
      D.text(ctx, `Iz = I_Rs − IL = ${fmtNum(c.iz * 1000, 2)} mA ${izOK ? '' : '→ NEGATİF: zener kesimde, regülasyon yok!'}`, 56, 480, { size: 11, family: 'mono', weight: 600, color: izOK ? '#ffd166' : '#ff7a6b' });
    }

    // Sağ panel: dalga şekilleri
    D.panel(ctx, 740, 16, 516, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isZ ? 'REGÜLASYON — ÇIKIŞ VE AKIMLAR' : 'ÇIKIŞ DALGASI — Vdc VE DALGALANMA', 764, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.2 });
    if (!isZ) {
      // üst grafik: 0..Vp
      const gx = 792, gy = 82, gw = 436, gh = 170;
      const yMax = Math.ceil(c.vp);
      X.graphFrame(ctx, gx, gy, gw, gh, {
        gridX: 4, gridY: 3, xLabel: '', yLabel: 'V (V)',
        yTicks: [0, 0.5, 1].map((v) => ({ p: v, l: fmtNum(v * yMax, 0) })),
      });
      const px = (u) => gx + u * gw;
      const py = (v) => gy + gh - D.clamp(v, 0, yMax) / yMax * gh;
      // ideal doğrultulmuş |sin| (gri) ve kapasitörlü
      X.plotXY(ctx, gx, gy, gw, gh, (u) => Math.abs(Math.sin(Math.PI * 2 * u)) * c.vp, { xMin: 0, xMax: 1, yMin: 0, yMax: yMax, color: D.withAlpha('#9fb6d8', 0.35), lw: 1.6, dash: [5, 5], samples: 200 });
      const periods = 4;
      const outFn = (u) => {
        const ph = D.mod(u * periods, 1);
        const rise = 0.1;
        if (ph < rise) return c.vpOut;
        return c.vpOut - c.vr * ((ph - rise) / (1 - rise));
      };
      X.plotXY(ctx, gx, gy, gw, gh, outFn, { xMin: 0, xMax: 1, yMin: 0, yMax: yMax, color: '#4de1d0', lw: 2.8, glow: 8, samples: 400 });
      D.line(ctx, gx, py(c.vdc), gx + gw, py(c.vdc), { color: D.withAlpha('#ffd166', 0.45), lw: 1.2, dash: [4, 5] });
      D.text(ctx, `Vdc ${fmtNum(c.vdc, 2)} V`, gx + gw - 4, py(c.vdc) - 8, { size: 10.5, family: 'mono', weight: 600, color: '#ffd166', align: 'right' });
      // alt zoom: dalgalanma
      D.text(ctx, 'DALGALANMA (BÜYÜTÜLMÜŞ)', 792, 300, { size: 10.5, family: 'mono', weight: 600, color: '#4de1d0', ls: 1.1 });
      const zx = 792, zy = 318, zw = 436, zh = 128;
      X.graphFrame(ctx, zx, zy, zw, zh, { gridX: 8, gridY: 2, xLabel: `${fmtNum(c.fr, 0)} Hz → ${fmtNum(1000 / c.fr, 1)} ms`, yLabel: 'ΔV' });
      const zLow = c.vdc - c.vr * 1.25, zHigh = c.vdc + c.vr * 0.2;
      X.plotXY(ctx, zx, zy, zw, zh, (u) => { const ph = D.mod(u * 4, 1); const rise = 0.1; return ph < rise ? c.vpOut : c.vpOut - c.vr * ((ph - rise) / (1 - rise)); }, { xMin: 0, xMax: 1, yMin: zLow, yMax: zHigh, color: '#4de1d0', lw: 2.8, glow: 8, samples: 360 });
      // canlı tarayıcı
      const s = D.mod(t * 0.25, 1);
      D.line(ctx, gx + s * gw, gy, gx + s * gw, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
      D.glowDot(ctx, gx + s * gw, py(outFn(s)), 4.5, '#ffffff', 12, 1);
      D.text(ctx, `Vr = ${fmtNum(c.vr * 1000, 1)} mV pp  ·  RL·fr·C = ${fmtNum(c.RL * c.fr * c.C, 1)}`, 792, 478, { size: 11, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.82)' });
    } else {
      // zener: Vout + akım dağılımı çubukları
      const gx = 792, gy = 96, gw = 436, gh = 176;
      const vScaleMax = Math.max(state.vs * 1.1, state.vz * 1.3);
      X.graphFrame(ctx, gx, gy, gw, gh, { gridX: 6, gridY: 3, yLabel: 'V (V)', yTicks: [0, 0.5, 1].map((v) => ({ p: v, l: fmtNum(v * vScaleMax, 0) })), xLabel: 'zaman' });
      // giriş DC + dalgalanma ve regüle çıkış
      X.plotXY(ctx, gx, gy, gw, gh, (u) => state.vs + 0.6 * Math.sin(D.TAU * 3 * u - t * 2.4), { xMin: 0, xMax: 1, yMin: 0, yMax: vScaleMax, color: D.withAlpha('#ffd166', 0.6), lw: 1.8, dash: [5, 5], samples: 160 });
      X.plotXY(ctx, gx, gy, gw, gh, (u) => c.vout + (c.ok ? 0.03 * Math.sin(D.TAU * 3 * u - t * 2.4) : 0.5 * Math.sin(D.TAU * 3 * u - t * 2.4)), { xMin: 0, xMax: 1, yMin: 0, yMax: vScaleMax, color: '#4de1d0', lw: 2.8, glow: 8, samples: 160 });
      D.text(ctx, 'giriş (kesikli) · regüle çıkış (düz)', gx + 8, gy + 20, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.66)' });
      // akım çubukları
      const total = Math.max(1e-9, c.iRs);
      const bars = [
        { l: 'I_Rs', v: c.iRs, c: '#4de1d0' },
        { l: 'IL', v: c.il, c: '#ffe08a' },
        { l: 'Iz', v: Math.max(0, c.iz), c: '#ff8f6b' },
      ];
      D.text(ctx, 'AKIM DAĞILIMI: I_Rs = IL + Iz', 792, 312, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
      bars.forEach((b, i) => {
        const yy = 334 + i * 44;
        D.text(ctx, b.l, 792, yy + 16, { size: 12, family: 'mono', weight: 700, color: b.c });
        D.roundRect(ctx, 842, yy + 3, 320, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
        D.roundRect(ctx, 842, yy + 3, Math.max(3, 320 * D.clamp(b.v / total, 0, 1)), 18, 9); ctx.fillStyle = b.c; ctx.fill();
        D.text(ctx, `${fmtNum(b.v * 1000, 2)} mA`, 1220, yy + 16, { size: 12, family: 'mono', weight: 600, color: b.c, align: 'right' });
      });
      D.text(ctx, c.ok ? `Zener iletimde: Vout = ${fmtNum(state.vz, 2)} V sabit` : 'Zener kesimde: çıkış yük bölücüsüne düşer!', 792, 482, { size: 11.5, family: 'mono', weight: 600, color: c.ok ? '#ffd166' : '#ff7a6b' });
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
      D.glowDot(ctx, 1200, 70, 5, c.ok ? '#7ee0a8' : '#ff7a6b', 14, 0.5 + 0.5 * pulse);
    }
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
