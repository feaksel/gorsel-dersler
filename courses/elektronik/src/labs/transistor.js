// Lab 04 — Transistör Karakteristik & Q Noktası: BJT (beta, sıcaklık, Re) ve MOSFET (Vgs) karşılaştırmalı
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const LW = 1280, LH = 520;
const VT = 0.025852;
const R1 = 47000, R2 = 10000;
const KMOS = 2e-3, VTH25 = 1.5;
const flow = X.flow;

function calcBJT(s) {
  const T = s.temp;
  const vbe = 0.7 - 0.002 * (T - 25);
  const betaT = s.beta * (1 + 0.006 * (T - 25));
  const vbb = s.vcc * R2 / (R1 + R2);
  const rb = (R1 * R2) / (R1 + R2);
  const Rc = s.rc * 1000, Re = s.re * 1000, Vcc = s.vcc;
  let region = 'aktif';
  let ib = (vbb - vbe) / (rb + (betaT + 1) * Re);
  let ic, ie, vce;
  if (ib <= 0 || vbb <= vbe) {
    region = 'kesim'; ib = 0; ic = 0; ie = 0; vce = Vcc;
  } else {
    ic = betaT * ib; ie = (betaT + 1) * ib;
    vce = Vcc - ic * Rc - ie * Re;
    if (vce < 0.2) {
      region = 'doyum'; vce = 0.2;
      ic = (Vcc - 0.2) / (Rc + Re); ie = ic; ib = ic / betaT;
    }
  }
  const gm = region === 'aktif' ? ic / VT : 0;
  const re = ie > 0 ? VT / ie : Infinity;
  const av = region === 'aktif' ? -(Rc / re) : null;
  const avDeg = region === 'aktif' ? -(Rc / (Re + re)) : null;
  const isat = (Vcc - 0.2) / (Rc + Re);
  return { region, vbe, betaT, vbb, rb, ib, ic, ie, vce, gm, re, av, avDeg, isat, Rc, Re, Vcc };
}

function calcMOS(s) {
  const T = s.temp;
  const Vth = VTH25 - 0.003 * (T - 25);
  const Rs = s.re * 1000, Rd = s.rc * 1000, Vcc = s.vcc;
  const Vov = s.vgs - Vth;
  let region = 'kesim', id = 0, vds = Vcc, gm = 0, av = null;
  if (Vov > 0) {
    if (Rs <= 0) {
      id = 0.5 * KMOS * Vov * Vov;
    } else {
      // id = ½k(Vov − id·Rs)² denkleminin fiziksel kökü için ikili arama
      let lo = 0, hi = 0.5 * KMOS * Vov * Vov;
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        const veff = Vov - mid * Rs;
        const f = (veff > 0 ? 0.5 * KMOS * veff * veff : 0) - mid;
        if (f > 0) lo = mid; else hi = mid;
      }
      id = (lo + hi) / 2;
    }
    vds = Vcc - id * (Rd + Rs);
    const vovEff = Vov - id * Rs;
    if (vds >= vovEff) {
      region = 'doyum'; gm = KMOS * vovEff;
      av = -(gm * Rd) / (1 + gm * Rs);
    } else {
      region = 'triyot';
      gm = KMOS * Math.max(0, vds);
    }
  }
  return { region, Vth, Vov, id, vds, gm, av, Rd, Rs, Vcc };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Transistör karakteristik ve Q noktası laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-dev', 'Transistör', [{ v: 'bjt', l: 'BJT (NPN)' }, { v: 'mos', l: 'MOSFET (NMOS)' }], 'bjt')}
      ${ctlSlider('r-vcc', 'Besleme Vcc / Vdd', 5, 24, 1, 12, (v) => `${v} V`)}
      ${ctlSlider('r-beta', 'BJT akım kazancı β', 50, 300, 10, 150, (v) => `${v}`)}
      ${ctlSlider('r-vgs', 'MOSFET kapı Vgs', 0, 5, 0.1, 2.5, (v) => `${fmtNum(v, 1)} V`)}
      ${ctlSlider('r-re', 'Emetör Re / Kaynak Rs', 0, 2, 0.1, 1, (v) => `${fmtNum(v, 1)} kΩ`)}
      ${ctlSlider('r-rc', 'Kollektör Rc / Savak Rd', 0.5, 5, 0.1, 2.2, (v) => `${fmtNum(v, 1)} kΩ`)}
      ${ctlSlider('r-temp', 'Sıcaklık', 25, 100, 5, 25, (v) => `${v} °C`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-region', l: 'Çalışma bölgesi', big: true }, { id: 'ro-ib', l: 'Ib / Vov', big: true },
        { id: 'ro-ic', l: 'Ic / Id', big: true }, { id: 'ro-vce', l: 'Vce / Vds' },
        { id: 'ro-gm', l: 'Diklik gm' }, { id: 'ro-av', l: 'Kazanç Av' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { device: 'bjt', vcc: 12, beta: 150, vgs: 2.5, re: 1, rc: 2.2, temp: 25 };
  bindSeg(root, 'seg-dev', state, 'device', () => {
    state.re = state.device === 'mos' ? 0 : 1;
    const inp = root.querySelector('#r-re');
    if (inp) { inp.value = String(state.re); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    cacheReset();
  });
  bindRange(root, 'r-vcc', state, 'vcc', (v) => `${v} V`);
  bindRange(root, 'r-beta', state, 'beta', (v) => `${v}`);
  bindRange(root, 'r-vgs', state, 'vgs', (v) => `${fmtNum(v, 1)} V`);
  bindRange(root, 'r-re', state, 're', (v) => `${fmtNum(v, 1)} kΩ`);
  bindRange(root, 'r-rc', state, 'rc', (v) => `${fmtNum(v, 1)} kΩ`);
  bindRange(root, 'r-temp', state, 'temp', (v) => `${v} °C`);
  const labels = [...root.querySelectorAll('.lab-readouts .readout span')];
  const cache = {};
  function cacheReset() { Object.keys(cache).forEach((k) => delete cache[k]); Object.keys(labelCache).forEach((k) => delete labelCache[k]); }
  const labelCache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };
  const setLabels = (arr) => arr.forEach((l, i) => { if (labels[i] && labelCache[i] !== l) { labelCache[i] = l; labels[i].textContent = l; } });

  function draw(t) {
    prepare();
    labBg(ctx, '#f98b6a', '#ffd166');
    const isBJT = state.device === 'bjt';
    const b = isBJT ? calcBJT(state) : calcMOS(state);
    const colRegion = b.region === 'kesim' ? 'rgba(206,222,244,0.85)' : b.region === 'doyum' ? '#4de1d0' : b.region === 'triyot' ? '#4de1d0' : '#ffd166';

    if (isBJT) {
      setLabels(['Çalışma bölgesi', 'Baz akımı Ib', 'Kollektör akımı Ic', 'Kollektör-emetör Vce', 'Diklik gm = Ic/VT', 'Kazanç Av = −Rc/re′ (Re baypaslı)']);
      ro('ro-region', b.region.toLocaleUpperCase('tr-TR'));
      ro('ro-ib', `${fmtNum(b.ib * 1e6, 2)} µA`);
      ro('ro-ic', `${fmtNum(b.ic * 1e3, 3)} mA`);
      ro('ro-vce', `${fmtNum(b.vce, 2)} V`);
      ro('ro-gm', b.gm ? `${fmtNum(b.gm * 1e3, 2)} mS` : '—');
      ro('ro-av', b.av == null ? '— (aktif değil)' : `${fmtNum(b.av, 1)}  (Re’siz: ${fmtNum(b.avDeg, 2)})`);
    } else {
      setLabels(['Çalışma bölgesi', 'Aşırı sürme Vov = Vgs − Vth', 'Savak akımı Id', 'Savak-kaynak Vds', 'Diklik gm = k·Vov', 'Kazanç Av = −gm·Rd/(1+gm·Rs)']);
      ro('ro-region', b.region.toLocaleUpperCase('tr-TR'));
      ro('ro-ib', `${fmtNum(b.Vov, 2)} V`);
      ro('ro-ic', `${fmtNum(b.id * 1e3, 3)} mA`);
      ro('ro-vce', `${fmtNum(b.vds, 2)} V`);
      ro('ro-gm', b.gm ? `${fmtNum(b.gm * 1e3, 2)} mS` : '—');
      ro('ro-av', b.av == null ? '— (doyum değil)' : `${fmtNum(b.av, 2)}`);
    }

    // Sol: çıkış karakteristikleri
    D.panel(ctx, 24, 16, 748, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isBJT ? 'ÇIKIŞ KARAKTERİSTİKLERİ — Ic(Vce) VE YÜK DOĞRUSU' : 'ÇIKIŞ KARAKTERİSTİKLERİ — Id(Vds) VE YÜK DOĞRUSU', 48, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.15 });
    const gx = 96, gy = 86, gw = 634, gh = 356;
    let xMax = b.Vcc;
    let yMax, curves = [], qx = b.vce, qy = b.ic * 1000, idSat, loadFn;
    if (isBJT) {
      yMax = Math.max(4, Math.ceil(Math.max(b.betaT * 40e-6 * 1.25 * 1000, b.isat * 1000 * 1.2, b.ic * 1000 * 1.5) / 2) * 2);
      const ibs = [10, 20, 30, 40];
      curves = ibs.map((iba, i) => ({
        label: `${iba} µA`, color: i === 1 ? '#ffd166' : i === 2 ? '#4de1d0' : D.withAlpha('#9fb6d8', 0.55), lw: i === 1 ? 3 : 1.9,
        fn: (v) => (b.betaT * iba * 1e-6 * 1000) * (1 - Math.exp(-(v / 0.2))) * (1 + 0.02 * Math.max(0, v)),
      }));
      idSat = b.isat * 1000;
      loadFn = (v) => Math.max(0, (b.Vcc - v) / ((b.Rc + b.Re) / 1000));
    } else {
      const vth = b.Vth;
      const vgsList = [2.0, 2.5, 3.0, 3.5];
      const maxId = Math.max(...vgsList.map((vg) => 0.5 * KMOS * Math.pow(Math.max(0, vg - vth), 2) * 1000));
      yMax = Math.max(2, Math.ceil(Math.max(maxId * 1.25, (b.Vcc / ((b.Rd + b.Rs) / 1000)) * 1.15) / 2) * 2);
      curves = vgsList.map((vg, i) => {
        const vov = Math.max(0, vg - vth);
        return {
          label: `Vgs=${fmtNum(vg, 1)}`, color: i === 1 ? '#ffd166' : i === 2 ? '#4de1d0' : D.withAlpha('#9fb6d8', 0.55), lw: i === 1 ? 3 : 1.9,
          fn: (v) => {
            if (vov <= 0) return 0;
            if (v < vov) return KMOS * (vov * v - 0.5 * v * v) * 1000;
            return 0.5 * KMOS * vov * vov * 1000 * (1 + 0.015 * (v - vov));
          },
        };
      });
      qx = b.vds; qy = b.id * 1000;
      loadFn = (v) => Math.max(0, (b.Vcc - v) / ((b.Rd + b.Rs) / 1000));
    }
    X.graphFrame(ctx, gx, gy, gw, gh, {
      xLabel: isBJT ? 'Vce (V)' : 'Vds (V)', yLabel: isBJT ? 'Ic (mA)' : 'Id (mA)', gridX: 6, gridY: 4,
      xTicks: Array.from({ length: 7 }, (_, i) => ({ p: (i * xMax / 6) / xMax, l: fmtNum(i * xMax / 6, 0) })),
      yTicks: [0, 0.5, 1].map((v) => ({ p: v, l: fmtNum(v * yMax, 1) })),
    });
    // doyum/kesim gölgesi
    ctx.fillStyle = D.withAlpha('#4de1d0', 0.06); ctx.fillRect(gx, gy, (isBJT ? 0.2 : 0.15) / xMax * gw, gh);
    curves.forEach((c) => {
      X.plotXY(ctx, gx, gy, gw, gh, c.fn, { xMin: 0, xMax: xMax, yMin: 0, yMax: yMax, color: c.color, lw: c.lw, glow: c.lw > 2.5 ? 8 : 0 });
      const yv = D.clamp(c.fn(xMax * 0.82), 0, yMax * 0.96);
      D.text(ctx, c.label, gx + gw - 8, gy + gh - (yv / yMax) * gh - 7, { size: 10.2, family: 'mono', weight: 600, color: c.color, align: 'right' });
    });
    // yük doğrusu
    X.plotXY(ctx, gx, gy, gw, gh, loadFn, { xMin: 0, xMax: xMax, yMin: 0, yMax: yMax, color: '#ff8f6b', lw: 2.6, dash: [6, 5] });
    D.text(ctx, 'yük doğrusu', gx + 16, gy + 26, { size: 10.5, family: 'mono', weight: 600, color: '#ff8f6b' });
    // Q noktası
    const qpx = gx + (D.clamp(qx, 0, xMax) / xMax) * gw;
    const qpy = gy + gh - (D.clamp(qy, 0, yMax) / yMax) * gh;
    D.line(ctx, qpx, gy + gh, qpx, qpy, { color: D.withAlpha('#ffd166', 0.45), lw: 1.2, dash: [4, 5] });
    D.line(ctx, gx, qpy, qpx, qpy, { color: D.withAlpha('#ffd166', 0.45), lw: 1.2, dash: [4, 5] });
    D.glowDot(ctx, qpx, qpy, 6.5, '#ffffff', 16, 1);
    D.circle(ctx, qpx, qpy, 14 + 4 * Math.sin(t * 2.8), { stroke: D.withAlpha('#ffd166', 0.45), lw: 1.6 });
    D.tag(ctx, qpx + (qpx > gx + gw - 160 ? -12 : 12), qpy - 28, `Q (${fmtNum(qx, 2)} V · ${fmtNum(qy, 2)} mA)`, { color: '#0a101c', bg: colRegion === 'rgba(206,222,244,0.85)' ? '#ffd166' : colRegion, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: qpx > gx + gw - 160 ? 'right' : 'left' });
    // alt bilgi
    if (isBJT) {
      D.text(ctx, `Vbb = ${fmtNum(b.vbb, 2)} V  ·  Rb = ${fmtNum(b.rb / 1000, 2)} kΩ  ·  Vbe(T) = ${fmtNum(b.vbe, 3)} V  ·  β(T) = ${fmtNum(b.betaT, 1)}`, 48, 466, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
      D.text(ctx, `Ib = (Vbb − Vbe)/(Rb + (β+1)Re)   ·   Vce = Vcc − Ic·Rc − Ie·Re   ·   re′ = VT/Ie = ${b.re === Infinity ? '∞' : fmtNum(b.re, 1) + ' Ω'}`, 48, 490, { size: 10.5, family: 'mono', color: 'rgba(212,226,244,0.58)' });
    } else {
      D.text(ctx, `Vth(T) = ${fmtNum(b.Vth, 3)} V  ·  Vov = ${fmtNum(b.Vov, 2)} V  ·  k = 2 mA/V²  ·  Id = ½·k·Vov²  ·  Vds = Vdd − Id(Rd+Rs)`, 48, 466, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
      D.text(ctx, `Doyum sınırı: Vds ≥ Vov  ·  gm = k·Vov  ·  sıcaklıkla Vth ≈ −3 mV/°C`, 48, 490, { size: 10.5, family: 'mono', color: 'rgba(212,226,244,0.58)' });
    }

    // Sağ: şema + sıcaklık
    D.panel(ctx, 788, 16, 468, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isBJT ? 'NPN ÖNYARGI DEVRESİ' : 'NMOS KAYNAK DİRENÇLİ STAGE', 812, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.2 });
    // şematik
    const sx0 = 812, syTop = 120, syBot = 368;
    // Vcc rayı
    X.wire(ctx, [[sx0, syTop], [1210, syTop]], { color: X.COL.wire, lw: 2.6 });
    D.text(ctx, isBJT ? '+Vcc' : '+Vdd', sx0 + 4, syTop - 12, { size: 11, family: 'mono', weight: 600, color: '#ffd166' });
    // Rc / Rd dikey
    X.wire(ctx, [[1030, syTop], [1030, 150]], { color: X.COL.wire, lw: 2.4 });
    X.resistor(ctx, 1030, 194, 84, { orient: 'v', color: '#dbe7fb', active: 0.4 });
    X.wire(ctx, [[1030, 236], [1030, 264]], { color: X.COL.wire, lw: 2.4 });
    D.text(ctx, isBJT ? `Rc ${fmtNum(state.rc, 1)} kΩ` : `Rd ${fmtNum(state.rc, 1)} kΩ`, 1058, 190, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc' });
    // transistör
    if (isBJT) X.bjt(ctx, 1030, 300, { type: 'npn', scale: 0.62, color: '#dbe7fb', active: 0.4 });
    else X.mosfet(ctx, 1030, 300, { type: 'nmos', scale: 0.62, color: '#dbe7fb', active: 0.4 });
    // emetör/kaynak Re
    X.wire(ctx, [[1030, 346], [1030, 368]], { color: X.COL.wire, lw: 2.4 });
    if (state.re > 0.001) {
      X.resistor(ctx, 1030, 392, 48, { orient: 'v', color: '#dbe7fb', active: 0.35 });
      X.wire(ctx, [[1030, 416], [1030, 440]], { color: X.COL.wire, lw: 2.4 });
      D.text(ctx, isBJT ? `Re ${fmtNum(state.re, 1)} kΩ` : `Rs ${fmtNum(state.re, 1)} kΩ`, 1058, 388, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc' });
    } else {
      X.wire(ctx, [[1030, 368], [1030, 440]], { color: X.COL.wire, lw: 2.4 });
    }
    X.ground(ctx, 1030, 446, { s: 0.72 });
    // BJT baz bölücü (sol)
    if (isBJT) {
      X.wire(ctx, [[878, syTop], [878, 168]], { color: X.COL.wire, lw: 2.2 });
      X.resistor(ctx, 878, 204, 64, { orient: 'v', color: '#dbe7fb', active: 0.25 });
      X.wire(ctx, [[878, 236], [878, 300], [962, 300]], { color: X.COL.wire, lw: 2.2 });
      D.text(ctx, 'R₁ 47k', 850, 200, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
      X.wire(ctx, [[878, 300], [878, 322]], { color: X.COL.wire, lw: 2.2 });
      X.resistor(ctx, 878, 352, 56, { orient: 'v', color: '#dbe7fb', active: 0.2 });
      X.wire(ctx, [[878, 380], [878, 442], [1030, 442]], { color: X.COL.wire, lw: 2.2 });
      D.text(ctx, 'R₂ 10k', 850, 350, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
      X.nodeDot(ctx, 878, 300, { r: 4 });
      flow(ctx, [[878, 300], [962, 300]], t, { count: 2, speed: 32, color: '#ffd166', size: 2.8 });
    } else {
      // gate sürücü
      X.wire(ctx, [[902, 300], [962, 300]], { color: X.COL.wire, lw: 2.2 });
      D.tag(ctx, 878, 300, `Vgs ${fmtNum(state.vgs, 1)} V`, { color: '#ffd166', bg: D.withAlpha('#ffd166', 0.08), border: D.withAlpha('#ffd166', 0.24), size: 10.5, weight: 600, align: 'right' });
    }
    flow(ctx, [[1030, syTop], [1030, 152]], t, { count: 2, speed: 55, color: '#4de1d0', size: 3.0 });
    flow(ctx, [[1030, 236], [1030, 270]], t, { count: 2, speed: 55, color: '#4de1d0', size: 3.0 });
    if (b.region !== 'kesim') flow(ctx, [[1030, 346], [1030, 440]], t, { count: 3, speed: 65, color: '#4de1d0', size: 3.0 });

    // bölge kutusu + sıcaklık
    D.tag(ctx, 1208, 300, `BÖLGE: ${b.region.toUpperCase()}`, { color: colRegion, bg: D.withAlpha(colRegion, 0.1), border: D.withAlpha(colRegion, 0.32), size: 11.5, weight: 700, align: 'right' });
    D.text(ctx, `T = ${state.temp} °C`, 812, 486, { size: 11.5, family: 'mono', weight: 600, color: state.temp > 25 ? '#ff8f6b' : 'rgba(214,228,246,0.7)' });
    D.roundRect(ctx, 920, 474, 304, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const tg = ctx.createLinearGradient(920, 0, 1224, 0); tg.addColorStop(0, '#ffd166'); tg.addColorStop(1, '#ff6b6b');
    D.roundRect(ctx, 920, 474, Math.max(8, 304 * ((state.temp - 25) / 75)), 10, 5); ctx.fillStyle = tg; ctx.fill();
    // sıcaklık notu
    D.text(ctx, isBJT ? 'Vbe −2 mV/°C · β +0,6%/°C · Re kaymayı geri besler' : 'Vth −3 mV/°C · kapı kapasitesi sürücü ister', 812, 130, { size: 10.5, family: 'mono', color: 'rgba(212,226,244,0.58)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
