// Lab 02 — FSM Tasarım Tezgâhı: durum diyagramı, durum tablosu, Moore/Mealy, adım adım izleme
import * as D from '../engine/draw.js';
import * as K from '../chapters/kit.js';
import { labHeader, setupCanvas, labBg, ctlSeg, ctlToggle, readoutHtml, labTip, bindSeg, bindToggle, setRO } from './common.js';

const MACHINES = {
  vend: {
    name: 'Otomat (5 / 10 TL)',
    inputs: [{ v: 5, l: '5 TL' }, { v: 10, l: '10 TL' }],
    auto: [5, 5, 10, 5, 5, 5, 10],
    moore: {
      states: ['S0', 'S1', 'S2', 'S3'],
      sub: ['0 TL', '5 TL', '10 TL', '15 TL'],
      trans: [[1, 2], [2, 3], [3, 3], [0, 0]],
      out: (s) => (s === 3 ? 1 : 0),
      outLabel: (s) => (s === 3 ? 'KAHVE' : '—'),
      edgeLabel: (s, inp) => (inp === 5 ? '5' : '10'),
    },
    mealy: {
      states: ['S0', 'S1', 'S2'],
      sub: ['0 TL', '5 TL', '10 TL'],
      trans: [[1, 2], [2, 0], [0, 0]],
      out: (s, inp) => ((s === 1 && inp === 10) || (s === 2 && inp >= 5) ? 1 : 0),
      outLabel: (s, inp) => (((s === 1 && inp === 10) || (s === 2 && inp >= 5)) ? 'KAHVE' : '—'),
      edgeLabel: (s, inp) => (inp === 5 ? '5' : '10'),
    },
  },
  seq: {
    name: '1011 Dizi Dedektörü',
    inputs: [{ v: 0, l: 'Bit 0' }, { v: 1, l: 'Bit 1' }],
    auto: [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    moore: {
      states: ['S0', 'S1', 'S2', 'S3', 'S4'],
      sub: ['""', '"1"', '"10"', '"101"', '"1011"'],
      trans: [[0, 1], [2, 1], [0, 3], [2, 4], [2, 1]],
      out: (s) => (s === 4 ? 1 : 0),
      outLabel: (s) => (s === 4 ? '1' : '0'),
      edgeLabel: (s, inp) => String(inp),
    },
    mealy: {
      states: ['S0', 'S1', 'S2', 'S3'],
      sub: ['""', '"1"', '"10"', '"101"'],
      trans: [[0, 1], [2, 1], [0, 3], [2, 1]],
      out: (s, inp) => (s === 3 && inp === 1 ? 1 : 0),
      outLabel: (s, inp) => (s === 3 && inp === 1 ? '1' : '0'),
      edgeLabel: (s, inp) => String(inp),
    },
  },
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="FSM tasarım tezgâhı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-machine', 'Makine', Object.entries(MACHINES).map(([k, m]) => ({ v: k, l: m.name })), 'vend')}
      ${ctlSeg('seg-mode', 'Çıkış tipi', [{ v: 'moore', l: 'Moore' }, { v: 'mealy', l: 'Mealy' }], 'moore')}
      <div class="ctl"><div class="ctl-top"><span class="ctl-label">Giriş uygula</span><span class="ctl-val" data-val="lastin">—</span></div><div class="seg" id="seg-inputs" role="group" aria-label="Girişler"></div></div>
      <div class="ctl"><div class="ctl-top"><span class="ctl-label">Saat adımı</span><span class="ctl-val" data-val="stepinfo">0 adım</span></div>
        <div class="btn-row" style="margin-top:4px"><button type="button" class="mini-btn primary" id="btn-step">⏭ Tek adım</button><button type="button" class="mini-btn" id="btn-reset-fsm">↺ Sıfırla</button></div></div>
      ${ctlToggle('t-auto', 'Otomatik giriş dizisi', false, 'Açınca her ~1,2 sn’de sıradaki giriş uygulanır')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-state', l: 'Durum', big: true }, { id: 'ro-next', l: 'Sonraki durum' }, { id: 'ro-out', l: 'Çıkış', big: true }, { id: 'ro-steps', l: 'Adım' }, { id: 'ro-mode', l: 'Makine' }, { id: 'ro-durum', l: 'Durum sayısı' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { machine: 'vend', mode: 'moore', stateIdx: 0, hist: [], auto: false, autoI: 0, lastInput: null, lastOut: null, steps: 0 };
  let res = null;

  const spec = () => { const m = MACHINES[state.machine]; return { m, s: state.mode === 'moore' ? m.moore : m.mealy }; };

  function refreshInputs() {
    const m = MACHINES[state.machine];
    const wrap = root.querySelector('#seg-inputs');
    wrap.innerHTML = m.inputs.map((inp) => `<button type="button" data-inp="${inp.v}">${inp.l}</button>`).join('');
    wrap.onclick = (e) => {
      const b = e.target.closest('button[data-inp]'); if (!b) return;
      step(Number(b.dataset.inp));
    };
  }

  function step(inpVal) {
    const { s } = spec();
    const m = MACHINES[state.machine];
    const idx = m.inputs.findIndex((x) => x.v === inpVal);
    if (idx < 0) return;
    const cur = state.stateIdx;
    const out = s.out(cur, inpVal);
    const nxt = s.trans[cur][idx];
    state.hist.push({ input: inpVal, out, stateBefore: cur, stateAfter: nxt });
    if (state.hist.length > 14) state.hist.shift();
    state.stateIdx = nxt; state.lastInput = inpVal; state.lastOut = out; state.steps++;
    refreshDom();
  }

  function refreshDom() {
    const { m, s } = spec();
    res = s;
    const cur = state.stateIdx;
    setRO(root, 'ro-state', `${s.states[cur]} (${s.sub[cur]})`);
    const idxNext = state.lastInput != null ? m.inputs.findIndex((x) => x.v === state.lastInput) : 0;
    const nxt = state.lastInput != null ? s.trans[cur][idxNext] : s.trans[cur][0];
    setRO(root, 'ro-next', s.states[nxt]);
    const lastOutText = state.lastOut == null ? '—' : (s.outLabel(cur, state.lastInput));
    setRO(root, 'ro-out', `${state.lastOut == null ? 0 : state.lastOut} · ${s.outLabel ? s.outLabel(cur, state.lastInput) : ''}`);
    setRO(root, 'ro-steps', String(state.steps));
    setRO(root, 'ro-mode', state.mode === 'moore' ? 'Moore' : 'Mealy');
    setRO(root, 'ro-durum', String(s.states.length));
    const lv = root.querySelector('[data-val="lastin"]'); if (lv) lv.textContent = state.lastInput == null ? '—' : (m.inputs.find((x) => x.v === state.lastInput)?.l || String(state.lastInput));
    const sv = root.querySelector('[data-val="stepinfo"]'); if (sv) sv.textContent = `${state.steps} adım`;
    void lastOutText;
  }

  root.querySelector('#btn-step').addEventListener('click', () => {
    const m = MACHINES[state.machine];
    const inp = m.auto[state.autoI % m.auto.length]; state.autoI++;
    step(inp);
  });
  root.querySelector('#btn-reset-fsm').addEventListener('click', () => {
    const m = MACHINES[state.machine];
    state.stateIdx = 0; state.hist = []; state.lastInput = null; state.lastOut = null; state.steps = 0; state.autoI = 0;
    refreshInputs(); refreshDom();
  });
  bindSeg(root, 'seg-machine', state, 'machine', () => {
    state.stateIdx = 0; state.hist = []; state.lastInput = null; state.lastOut = null; state.steps = 0; state.autoI = 0;
    refreshInputs(); refreshDom();
  });
  bindSeg(root, 'seg-mode', state, 'mode', () => {
    state.stateIdx = 0; state.hist = []; state.lastInput = null; state.lastOut = null; state.steps = 0;
    refreshDom();
  });
  root.querySelector('#t-auto').addEventListener('click', () => {
    state.auto = !state.auto;
    const b = root.querySelector('#t-auto');
    b.classList.toggle('on', state.auto); b.setAttribute('aria-checked', state.auto ? 'true' : 'false');
  });
  refreshInputs(); refreshDom();

  function draw(t) {
    prepare();
    labBg(ctx, '#8f8cff', '#5ad7e8');
    const { m, s } = spec();
    const cur = state.stateIdx;
    const n = s.states.length;
    // Sol panel: diyagram
    D.panel(ctx, 20, 16, 730, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, `${m.name.toUpperCase()} — ${state.mode === 'moore' ? 'MOORE' : 'MEALY'} DURUM DİYAGRAMI`, 40, 42, { size: 11, family: 'mono', weight: 600, color: '#8f8cff', ls: 1.15 });
    const cx = 386, cy = 176, rx = n <= 4 ? 200 : 236, ry = n <= 4 ? 112 : 118;
    const pos = s.states.map((_, i) => {
      const ang = -Math.PI / 2 + (i / n) * Math.PI * 2;
      return [cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry * 0.92];
    });
    // geçişler
    const edges = [];
    s.states.forEach((_, a) => m.inputs.forEach((inp, ii) => { const b = s.trans[a][ii]; edges.push({ a, b, inp: inp.v, label: s.edgeLabel(a, inp.v) }); }));
    edges.forEach((e, k) => {
      const p1 = pos[e.a], p2 = pos[e.b];
      const activeEdge = state.hist.length && state.hist[state.hist.length - 1].stateBefore === e.a && String(state.hist[state.hist.length - 1].input) === String(e.inp);
      const col = activeEdge ? '#fbbf24' : D.withAlpha('#cfdcf2', 0.38);
      if (e.a === e.b) {
        // self-loop
        const sx = p1[0], sy = p1[1];
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = activeEdge ? 2.4 : 1.5;
        ctx.beginPath(); ctx.ellipse(sx + 22, sy - 40, 26, 18, 0.4, 0.2, Math.PI * 1.85); ctx.stroke(); ctx.restore();
        D.text(ctx, e.label, sx + 54, sy - 58, { size: 11, family: 'mono', weight: 600, color: activeEdge ? '#fbbf24' : D.withAlpha('#dfe8f8', 0.65), align: 'center' });
      } else {
        const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy) || 1;
        const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
        const R = 34;
        const samePair = edges.filter((o) => o.a === e.a && o.b === e.b).length > 1;
        const sameUndir = edges.some((o) => o.a === e.b && o.b === e.a && !(o.a === o.b));
        const bend = (sameUndir ? 20 : 0) + (samePair && edges.indexOf(e) === 1 ? 18 : 0);
        const ax = p1[0] + ux * R, ay = p1[1] + uy * R, bx = p2[0] - ux * R, byy = p2[1] - uy * R;
        const mx = (ax + bx) / 2 + nx * bend, my = (ay + byy) / 2 + ny * bend;
        ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = activeEdge ? 2.6 : 1.5;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, bx, byy); ctx.stroke();
        const ang = Math.atan2(byy - my, bx - mx);
        ctx.beginPath(); ctx.moveTo(bx, byy); ctx.lineTo(bx - 10 * Math.cos(ang - 0.4), byy - 10 * Math.sin(ang - 0.4)); ctx.lineTo(bx - 10 * Math.cos(ang + 0.4), byy - 10 * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill(); ctx.restore();
        // etiket
        const lx = (ax + bx) / 2 + nx * (bend + 14), ly = (ay + byy) / 2 + ny * (bend + 14);
        D.tag(ctx, lx, ly, e.label, { color: activeEdge ? '#07101a' : (state.mode === 'mealy' ? '#ffe9b8' : '#dfe8ff'), bg: activeEdge ? '#fbbf24' : 'rgba(10,17,34,0.9)', border: D.withAlpha(activeEdge ? '#fbbf24' : '#5ad7e8', 0.4), size: 10.5, align: 'center', upper: false, padX: 6, padY: 3 });
      }
    });
    // düğümler
    pos.forEach((p, i) => {
      const on = i === cur;
      const col = on ? '#8f8cff' : '#5ad7e8';
      D.circle(ctx, p[0], p[1], 34, { fill: on ? D.withAlpha('#8f8cff', 0.3) : 'rgba(10,16,30,0.92)', stroke: D.withAlpha(col, on ? 0.95 : 0.42), lw: on ? 3 : 1.5 });
      if (on) D.circle(ctx, p[0], p[1], 42 + 3 * Math.sin(t * 5), { stroke: D.withAlpha('#8f8cff', 0.4), lw: 1.4 });
      D.text(ctx, s.states[i], p[0], p[1] - 3, { size: 15, family: 'mono', weight: 700, color: on ? '#fff' : '#dbe6f8', align: 'center' });
      D.text(ctx, s.sub[i], p[0], p[1] + 13, { size: 9.2, family: 'mono', weight: 600, color: on ? '#c9c8ff' : D.withAlpha('#dfe8f8', 0.45), align: 'center' });
      // Moore çıkış etiketi (durumun altında)
      if (state.mode === 'moore') {
        const oval = s.out(i);
        D.tag(ctx, p[0], p[1] + 49, `çıkış=${s.outLabel(i)}`, { color: oval ? '#07101a' : D.withAlpha('#dfe8f8', 0.6), bg: oval ? '#6ee7a8' : 'rgba(255,255,255,0.05)', border: oval ? null : 'rgba(255,255,255,0.12)', size: 9.8, align: 'center', upper: false, padX: 6, padY: 3 });
      }
    });
    // Durum tablosu (alt)
    const ty = 342;
    D.text(ctx, 'DURUM TABLOSU', 42, ty, { size: 10.5, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.2 });
    const cw = (m.inputs.length + 2) * 150 + 20;
    const x0 = 42;
    D.roundRect(ctx, x0, ty + 12, cw, 26, 6); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
    D.text(ctx, 'Durum', x0 + 14, ty + 29, { size: 10.5, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.6) });
    m.inputs.forEach((inp, ii) => D.text(ctx, `Giriş ${inp.l}`, x0 + 150 + ii * 132, ty + 29, { size: 10.5, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.6) }));
    D.text(ctx, state.mode === 'moore' ? 'Çıkış' : 'Çıkış (girişe göre)', x0 + 150 + m.inputs.length * 132, ty + 29, { size: 10.5, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.6) });
    s.states.forEach((st, i) => {
      const yy = ty + 42 + i * 22;
      const on = i === cur;
      if (on) { D.roundRect(ctx, x0, yy - 2, cw, 22, 5); ctx.fillStyle = D.withAlpha('#8f8cff', 0.18); ctx.fill(); }
      D.text(ctx, st, x0 + 14, yy + 13, { size: 11.5, family: 'mono', weight: 700, color: on ? '#fff' : '#cfdcf2' });
      m.inputs.forEach((inp, ii) => {
        const nxt = s.trans[i][ii];
        D.text(ctx, `→ ${s.states[nxt]}`, x0 + 150 + ii * 132, yy + 13, { size: 11.5, family: 'mono', weight: on ? 600 : 500, color: on ? '#fbbf24' : D.withAlpha('#dfe8f8', 0.68) });
      });
      if (state.mode === 'moore') D.text(ctx, String(s.out(i)), x0 + 150 + m.inputs.length * 132, yy + 13, { size: 11.5, family: 'mono', weight: 700, color: s.out(i) ? '#6ee7a8' : D.withAlpha('#dfe8f8', 0.4) });
      else D.text(ctx, m.inputs.map((inp) => String(s.out(i, inp.v))).join(' / '), x0 + 150 + m.inputs.length * 132, yy + 13, { size: 11.5, family: 'mono', weight: 700, color: '#6ee7a8' });
    });
    D.text(ctx, state.mode === 'moore' ? 'Moore: çıkış yalnızca duruma bağlı → yazmaçlanabilir, glitch yok.' : 'Mealy: çıkış durum + girişe bağlı → aynı çevrimde tepki, glitch riski.', 40, 490, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });

    // Sağ panel: dalga formu
    D.panel(ctx, 766, 16, 492, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'ADIM ADIM İZLEME — SON 12 ÇEVİRİM', 786, 42, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.15 });
    const NC = 12;
    const h = state.hist.slice(-NC);
    const pad = NC - h.length;
    const x0w = 856, x1w = 1238, ww = x1w - x0w;
    const rowsY = { clk: 88, inp: 140, state: 196, out: 252 };
    for (let i = 0; i <= NC; i++) D.line(ctx, x0w + (i / NC) * ww, 64, x0w + (i / NC) * ww, 286, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    K.rowLabel(ctx, 'CLK', x0w - 14, rowsY.clk, { color: '#5ad7e8', size: 11.5 });
    K.clockWave(ctx, x0w, rowsY.clk, ww, 18, NC, { phase: 0.2, color: '#5ad7e8', lw: 2.2, glow: 4 });
    K.rowLabel(ctx, 'GİRİŞ', x0w - 14, rowsY.inp, { color: '#fbbf24', size: 11.5 });
    K.busWave(ctx, x0w, rowsY.inp, ww, 24, h.map((e, i) => ({ from: i, to: i + 1, label: m.inputs.find((x) => x.v === e.input)?.l.replace(' TL', '').replace('Bit ', '') || String(e.input), color: '#fbbf24' })), NC, { color: '#fbbf24', size: 10.5 });
    K.rowLabel(ctx, 'DURUM', x0w - 14, rowsY.state, { color: '#8f8cff', size: 11.5 });
    K.busWave(ctx, x0w, rowsY.state, ww, 24, h.map((e, i) => ({ from: i, to: i + 1, label: s.states[e.stateAfter], color: e.stateAfter === cur ? '#8f8cff' : '#6d76a8' })), NC, { color: '#8f8cff', size: 10.5, fillAlpha: 0.1 });
    K.rowLabel(ctx, 'ÇIKIŞ', x0w - 14, rowsY.out, { color: '#6ee7a8', size: 11.5 });
    K.bitWave(ctx, x0w, rowsY.out, ww, 20, h.map((e, i) => ({ from: i, to: i + 1, v: e.out ? 1 : 0 })), NC, { color: '#6ee7a8', lw: 2.6, glow: 6, fillHi: D.withAlpha('#6ee7a8', 0.1) });
    if (!h.length) D.text(ctx, 'Henüz adım yok — bir giriş uygulayın veya otomatiği açın.', x0w, 320, { size: 12, family: 'mono', color: D.withAlpha('#dfe8f8', 0.6) });
    // anlık durum kartı
    const sx = 786, sy = 322;
    D.panel(ctx, sx, sy, 452, 162, { fill: 'rgba(255,255,255,0.03)', stroke: D.withAlpha('#8f8cff', 0.3), r: 13 });
    D.text(ctx, 'ŞU ANKİ DURUM', sx + 16, sy + 24, { size: 10, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.55), ls: 1.1 });
    D.text(ctx, `${s.states[cur]}`, sx + 16, sy + 70, { size: 40, family: 'display', weight: 600, color: '#f5f9ff' });
    D.text(ctx, s.sub[cur], sx + 120, sy + 62, { size: 15, family: 'mono', weight: 600, color: '#8f8cff' });
    const outNow = state.mode === 'moore' ? s.out(cur) : (state.lastOut ?? 0);
    D.text(ctx, state.mode === 'moore' ? `çıkış: ${s.outLabel(cur)}` : `son çıkış: ${s.outLabel(cur, state.lastInput)}`, sx + 120, sy + 88, { size: 13, family: 'mono', weight: 600, color: outNow ? '#6ee7a8' : D.withAlpha('#dfe8f8', 0.55) });
    const lx = 884;
    const mb = 452;
    K.meter(ctx, sx + 16, sy + 118, 420, 12, Math.min(1, state.steps / 16), { color: '#8f8cff' });
    D.text(ctx, `adım: ${state.steps} · ${state.mode === 'moore' ? `${s.states.length} durum` : `${s.states.length} durum (Mealy daha az)`}`, sx + 16, sy + 150, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });
    void lx; void mb; void pad; void cw; void n;

    // otomatik adım zamanlayıcı (çizim döngüsünde)
    if (state.auto && t - (draw._lastAuto || t) > 1.2) {
      draw._lastAuto = t;
      const inp = m.auto[state.autoI % m.auto.length]; state.autoI++;
      step(inp);
    }
    if (!state.auto) draw._lastAuto = t;
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  window.__lab = { id: 'fsm', snapshot: () => ({ machine: state.machine, mode: state.mode, state: state.stateIdx, steps: state.steps, lastOut: state.lastOut, auto: state.auto, states: res?.states.length }) };
  return { destroy() { cancelAnimationFrame(raf); if (window.__lab && window.__lab.id === 'fsm') window.__lab = null; } };
}
