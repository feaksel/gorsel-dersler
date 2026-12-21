// Lab 01 — Kapı & Boolean Atölyesi: doğruluk tablosu, Quine–McCluskey, Karnaugh, kapı devresi, dalga
import * as D from '../engine/draw.js';
import * as K from '../chapters/kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const VARS = ['A', 'B', 'C'];
const COL_ORDER = [0, 1, 3, 2]; // Gray: BC = 00, 01, 11, 10

function popcount(x) { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; }
function litStr(imp) {
  let s = '';
  for (let b = 2; b >= 0; b--) {
    if (!(imp.mask & (1 << b))) continue;
    s += VARS[2 - b] + ((imp.val & (1 << b)) ? '' : "'");
  }
  return s || '1';
}
/** 3 değişkenli Quine–McCluskey: en sade SOP kapsamı */
export function minimize(values) {
  const on = []; for (let i = 0; i < 8; i++) if (values[i]) on.push(i);
  if (!on.length) return { sop: '0', terms: [], literals: 0, primes: [] };
  if (on.length === 8) return { sop: '1', terms: [], literals: 0, primes: [] };
  let cur = on.map((m) => ({ mask: 7, val: m, covers: [m] }));
  const primes = new Map();
  const seen = new Set();
  while (cur.length) {
    const used = new Set();
    const next = new Map();
    for (let i = 0; i < cur.length; i++) for (let j = i + 1; j < cur.length; j++) {
      const a = cur[i], b = cur[j];
      if (a.mask !== b.mask) continue;
      const diff = (a.val ^ b.val) & a.mask;
      if (popcount(diff) !== 1) continue;
      used.add(i); used.add(j);
      const nm = a.mask & ~diff, nv = a.val & nm;
      const key2 = `${nm}:${nv}`;
      if (!next.has(key2)) next.set(key2, { mask: nm, val: nv, covers: Array.from(new Set([...a.covers, ...b.covers])).sort((x, y) => x - y) });
    }
    cur.forEach((p, i) => { if (!used.has(i)) { const k = `${p.mask}:${p.val}`; if (!primes.has(k)) primes.set(k, p); } });
    cur = [...next.values()];
  }
  let primeList = [...primes.values()];
  // Zorunlu asal implicantlar
  const remaining = new Set(on);
  const chosen = [];
  const essential = (coverSet) => {
    for (const m of [...coverSet]) {
      const owners = primeList.filter((p) => p.covers.includes(m));
      if (owners.length === 1 && !chosen.includes(owners[0])) {
        chosen.push(owners[0]);
        owners[0].covers.forEach((x) => coverSet.delete(x));
      }
    }
  };
  essential(remaining);
  // Kalan minterimler için en küçük (terim, literal) kapsamı ara
  if (remaining.size) {
    const rest = primeList.filter((p) => !chosen.includes(p) && p.covers.some((m) => remaining.has(m)));
    let best = null;
    for (let mask = 1; mask < (1 << rest.length); mask++) {
      const sel = rest.filter((_, i) => mask & (1 << i));
      const cov = new Set(); sel.forEach((p) => p.covers.forEach((m) => { if (remaining.has(m)) cov.add(m); }));
      if (cov.size !== remaining.size) continue;
      const lits = sel.reduce((a, p) => a + popcount(p.mask), 0);
      const score = sel.length * 100 + lits;
      if (!best || score < best.score) best = { score, sel };
    }
    if (best) chosen.push(...best.sel);
  }
  // Sıralama: daha çok minterim, daha az literal
  chosen.sort((a, b2) => b2.covers.length - a.covers.length || popcount(a.mask) - popcount(b2.mask) || a.val - b2.val);
  const terms = chosen.map((p) => ({ ...p, label: litStr(p), literals: popcount(p.mask) }));
  const literals = terms.reduce((a, t) => a + t.literals, 0);
  const sop = terms.map((t) => t.label).join(' + ');
  return { sop, terms, literals, primes: primeList };
}

function kmapGroups(terms) {
  const out = [];
  terms.forEach((t) => {
    const fixA = (t.mask & 4) !== 0, fixB = (t.mask & 2) !== 0, fixC = (t.mask & 1) !== 0;
    const valA = (t.val & 4) ? 1 : 0, valB = (t.val & 2) ? 1 : 0, valC = (t.val & 1) ? 1 : 0;
    const cols = [];
    for (let c = 0; c < 4; c++) {
      const bc = COL_ORDER[c];
      if ((!fixB && !fixC) || (fixB && !fixC && (((bc >> 1) & 1) === valB)) || (!fixB && fixC && ((bc & 1) === valC)) || (fixB && fixC && bc === (valB * 2 + valC))) cols.push(c);
    }
    if (!cols.length) return;
    const r0 = fixA ? valA : 0, r1 = fixA ? valA : 1;
    let c0 = Math.min(...cols), c1 = Math.max(...cols);
    if (fixC && !fixB && valC === 0) cols.forEach((c) => out.push({ r0, r1, c0: c, c1: c, color: t.color, term: t.label }));
    else out.push({ r0, r1, c0, c1, color: t.color, term: t.label });
  });
  return out;
}

const PRESETS = {
  majority: { l: 'Çoğunluk', v: [0, 0, 0, 1, 0, 1, 1, 1] },
  carryC: { l: 'F = C', v: [0, 1, 0, 1, 0, 1, 0, 1] },
  parity: { l: 'Tek eşlik', v: [0, 1, 1, 0, 1, 0, 0, 1] },
  and: { l: 'A·B', v: [0, 0, 0, 0, 0, 0, 1, 1] },
  zero: { l: 'Sabit 0', v: [0, 0, 0, 0, 0, 0, 0, 0] },
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Kapı ve Boolean atölyesi"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Hazır fonksiyon', Object.entries(PRESETS).map(([k, p]) => ({ v: k, l: p.l })), 'majority')}
      <div class="ctl"><div class="ctl-top"><span class="ctl-label">Girişler A · B · C</span><span class="ctl-val" data-val="inp"></span></div>
        <div class="seg" id="seg-inputs" role="group" aria-label="Girişler">
          <button type="button" data-bit="2">A = 0</button><button type="button" data-bit="1">B = 0</button><button type="button" data-bit="0">C = 0</button>
        </div></div>
      ${ctlToggle('t-nand', 'Yalnızca NAND kapıları', false, 'AND-OR devresini NAND eşdeğerine çevir')}
    </div>
    <div class="lab-box" style="margin-top:10px"><h3>Doğruluk Tablosu <small>bir çıkış hücresine tıklayarak F’yi değiştir — sadeleştirme anında yenilenir</small></h3>
      <div class="lab-prog-list" id="tt-buttons" style="grid-template-columns:repeat(8,minmax(0,1fr))"></div></div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-sop', l: 'En sade SOP', big: true }, { id: 'ro-terms', l: 'Terim' }, { id: 'ro-lits', l: 'Literal' }, { id: 'ro-gates', l: 'Kapı' }, { id: 'ro-out', l: 'F' }, { id: 'ro-active', l: 'Aktif minterim' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { values: [...PRESETS.majority.v], bits: 0, nand: false };
  const colorList = ['#fbbf24', '#5ad7e8', '#6ee7a8', '#a78bfa'];
  const ttWrap = root.querySelector('#tt-buttons');
  let mini = null;

  function compute() {
    const r = minimize(state.values);
    r.terms = r.terms.map((t, i) => ({ ...t, color: colorList[i % colorList.length] }));
    return r;
  }
  let res = compute();

  function refreshDom() {
    res = compute();
    const A = (state.bits >> 2) & 1, B = (state.bits >> 1) & 1, C = state.bits & 1;
    const out = state.values[state.bits] ? 1 : 0;
    setRO(root, 'ro-sop', res.sop);
    setRO(root, 'ro-terms', String(res.terms.length));
    setRO(root, 'ro-lits', String(res.literals));
    setRO(root, 'ro-gates', res.terms.length === 0 ? '0' : (res.terms.length === 1 ? '1 AND' : `${res.terms.length} AND + 1 OR`));
    setRO(root, 'ro-out', String(out));
    setRO(root, 'ro-active', `m${state.bits} (${A}${B}${C})`);
    const iv = root.querySelector('[data-val="inp"]'); if (iv) iv.textContent = `${A} ${B} ${C}`;
    root.querySelectorAll('#seg-inputs button').forEach((b) => {
      const i = Number(b.dataset.bit), v = (state.bits >> i) & 1;
      b.textContent = `${VARS[2 - i]} = ${v}`;
      b.classList.toggle('active', !!v);
    });
    ttWrap.innerHTML = state.values.map((v, i) => `<button type="button" class="mini-btn ${v ? 'active' : ''}" data-minterm="${i}" style="padding:0 4px;font-size:10px">m${i}<br>F=${v}</button>`).join('');
  }
  ttWrap.addEventListener('click', (e) => {
    const b = e.target.closest('[data-minterm]'); if (!b) return;
    const i = Number(b.dataset.minterm);
    state.values[i] = state.values[i] ? 0 : 1;
    refreshDom();
  });
  root.querySelector('#seg-inputs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bit]'); if (!b) return;
    state.bits ^= (1 << Number(b.dataset.bit));
    refreshDom();
  });
  bindSeg(root, 'seg-preset', state, 'preset', () => { state.values = [...PRESETS[state.preset].v]; refreshDom(); });
  bindToggle(root, 't-nand', state, 'nand');

  function draw(t) {
    prepare();
    labBg(ctx, '#8f8cff', '#5ad7e8');
    const A = (state.bits >> 2) & 1, B = (state.bits >> 1) & 1, C = state.bits & 1;
    const out = state.values[state.bits] ? 1 : 0;
    // ---- K-map ----
    D.panel(ctx, 22, 18, 652, 242, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'KARNAUGH HARİTASI — QUINE–McCLUSKEY İLE SADELEŞTİRME', 42, 44, { size: 11, family: 'mono', weight: 600, color: '#8f8cff', ls: 1.2 });
    K.kmap(ctx, 92, 106, 62, { values: state.values, groups: kmapGroups(res.terms), active: state.bits, accent: '#8f8cff', accent2: '#5ad7e8', labels: true });
    D.text(ctx, 'BC', 92 + 124, 66, { size: 11, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.5), align: 'center' });
    // terim listesi
    D.text(ctx, 'ASAL KAPSAM TERİMLERİ', 400, 78, { size: 10.5, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.1 });
    if (!res.terms.length) {
      D.text(ctx, res.sop === '1' ? 'Tüm minterimler 1 → F = 1 (kapı gerekmez)' : 'Hiç minterim yok → F = 0 (kapı gerekmez)', 400, 112, { size: 13.5, family: 'mono', weight: 600, color: '#6ee7a8' });
    } else {
      res.terms.forEach((tm, i) => {
        const yy = 104 + i * 38;
        D.roundRect(ctx, 398, yy, 250, 30, 8); ctx.fillStyle = D.withAlpha(tm.color, 0.12); ctx.fill(); ctx.strokeStyle = D.withAlpha(tm.color, 0.45); ctx.lineWidth = 1.1; ctx.stroke();
        D.text(ctx, tm.label, 412, yy + 20, { size: 15, family: 'mono', weight: 700, color: tm.color });
        D.text(ctx, `${tm.covers.length} hücre`, 560, yy + 19, { size: 10.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });
        D.text(ctx, `m${tm.covers.join(', m')}`, 634, yy + 19, { size: 9.8, family: 'mono', color: D.withAlpha('#dfe8f8', 0.5), align: 'right' });
      });
      D.text(ctx, `F = ${res.sop}`, 400, 104 + res.terms.length * 38 + 20, { size: 16.5, family: 'mono', weight: 600, color: '#f5f9ff' });
    }
    // ---- Kapı devresi ----
    D.panel(ctx, 692, 18, 566, 242, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, state.nand ? 'KAPI DEVRESİ — YALNIZCA NAND (UNIVERSAL)' : 'KAPI DEVRESİ — AND-OR (SOP)', 712, 44, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.1 });
    if (!res.terms.length) {
      D.text(ctx, res.sop === '1' ? 'F = 1  →  VDD’ye bağlı sabit çıkış' : 'F = 0  →  GND’ye bağlı sabit çıkış', 712, 128, { size: 17, family: 'mono', weight: 600, color: '#f4f8ff' });
      K.led(ctx, 1090, 124, 16, res.sop === '1', '#6ee7a8', 1);
    } else {
      const n = res.terms.length;
      const gateY = 100, stepX = Math.min(142, 430 / n);
      res.terms.forEach((tm, i) => {
        const gx = 760 + i * stepX, gy = gateY + (i % 2) * 36;
        const termOn = tm.covers.includes(state.bits);
        K.gate(ctx, state.nand ? 'nand' : 'and', gx, gy, 21, { color: tm.color, lw: 2.3 });
        D.text(ctx, tm.label, gx, gy + 42, { size: 12, family: 'mono', weight: 700, color: tm.color, align: 'center' });
        const pts = [[gx + 30, gy], [990, gy], [990, 178 - i * 10], [1040, 178 - i * 10]];
        D.line(ctx, gx + 28, gy, 1002, gy, { color: D.withAlpha(tm.color, termOn ? 0.85 : 0.3), lw: 2 });
        D.line(ctx, 1002, gy, 1002, 170 - i * 6, { color: D.withAlpha(tm.color, termOn ? 0.85 : 0.3), lw: 2 });
        D.line(ctx, 1002, 170 - i * 6, 1046, 170 - i * 6, { color: D.withAlpha(tm.color, termOn ? 0.85 : 0.3), lw: 2 });
        void pts;
        if (termOn) K.pulsesAlong(ctx, [[gx, gy], [1002, gy], [1002, 170 - i * 6], [1042, 170 - i * 6]], t, { count: 2, speed: 0.55, size: 3.2, color: tm.color, tail: 0.02 });
      });
      K.gate(ctx, state.nand ? 'nand' : 'or', 1080, 178, 26, { color: '#8f8cff', lw: 2.6 });
      D.line(ctx, 1114, 178, 1156, 178, { color: D.withAlpha('#6ee7a8', out ? 0.95 : 0.35), lw: 2.8 });
      K.led(ctx, 1178, 178, 15, out, '#6ee7a8', 1);
      D.text(ctx, 'F', 1178, 214, { size: 12, family: 'mono', weight: 700, color: '#6ee7a8', align: 'center' });
      D.text(ctx, `NAND eşdeğeri: her AND → 2 NAND, OR → 3 NAND · toplam ≈ ${n * 2 + 3} NAND`, 712, 246, { size: 10.2, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });
    }
    // ---- Dalga formu ----
    D.panel(ctx, 22, 276, 1236, 226, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'ZAMAN DALGASI — 8 GİRİŞ BİRLEŞİMİ (000 → 111), CANLI ÇIKIŞ', 42, 302, { size: 11, family: 'mono', weight: 600, color: '#6ee7a8', ls: 1.15 });
    const x0 = 132, x1 = 1220, w = x1 - x0, NC = 8;
    const rowsY = { A: 342, B: 388, C: 434, F: 476 };
    for (let i = 0; i <= NC; i++) D.line(ctx, x0 + (i / NC) * w, 322, x0 + (i / NC) * w, 494, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    for (let i = 0; i < NC; i++) D.text(ctx, `m${i}`, x0 + (i + 0.5) * (w / NC), 320, { size: 10, family: 'mono', color: i === state.bits ? '#fff' : D.withAlpha('#dfe8f8', 0.45), align: 'center' });
    const segsFor = (fn) => Array.from({ length: NC }, (_, i) => ({ from: i, to: i + 1, v: fn(i) ? 1 : 0 }));
    [['A', (i) => (i >> 2) & 1, '#8f8cff'], ['B', (i) => (i >> 1) & 1, '#5ad7e8'], ['C', (i) => i & 1, '#fbbf24'], ['F', (i) => state.values[i], '#6ee7a8']].forEach(([nm, fn, col]) => {
      K.rowLabel(ctx, nm, x0 - 16, rowsY[nm], { color: col, size: 12.5 });
      K.bitWave(ctx, x0, rowsY[nm], w, 20, segsFor(fn), NC, { color: col, lw: nm === 'F' ? 2.8 : 2.2, glow: nm === 'F' ? 8 : 4, fillHi: D.withAlpha(col, nm === 'F' ? 0.12 : 0.05) });
    });
    // canlı giriş vurgusu
    const cx = x0 + ((state.bits + 0.5) / NC) * w;
    K.cursorLine(ctx, cx, 318, 496, { color: '#ffffff', alpha: 0.55 });
    D.text(ctx, `Giriş A=${A} B=${B} C=${C} → F=${out}`, x1, 302, { size: 12.5, family: 'mono', weight: 600, color: out ? '#6ee7a8' : '#ff7a6b', align: 'right' });
    void fmtNum;
  }

  refreshDom();
  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  window.__lab = { id: 'gates', snapshot: () => ({ values: [...state.values], bits: state.bits, nand: state.nand, sop: res.sop }) };
  return { destroy() { cancelAnimationFrame(raf); if (window.__lab && window.__lab.id === 'gates') window.__lab = null; } };
}
