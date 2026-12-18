// Lab 05 — Veri Yolu & Sonlandırma (ARINC 429 / MIL-STD-1553B / AFDX)
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const A = '#60a5fa', B = '#f472b6';
const ZERO = '#f6b64e';

const BUS = {
  '1553': { name: 'MIL-STD-1553B', Z0: 78, wrongZ: 100, limitFt: 20, maxLen: 100, color: '#f6b64e', enc: '1 Mbps · Manchester II (şematik)', unit: 'ft' },
  '429': { name: 'ARINC 429', Z0: 78, wrongZ: 100, limitFt: 20, maxLen: 100, color: '#5ad7e8', enc: 'Bipolar RZ · 12,5/100 kbps', unit: 'ft' },
  'afdx': { name: 'AFDX / 100BASE-TX', Z0: 100, wrongZ: 120, limitFt: 5, maxLen: 100, color: '#c084fc', enc: '100 Mbps · tam çift yönlü', unit: 'ft' },
};
const PAT = { '1553': [1, 1, 0, 1, 0, 0, 1, 0], '429': [1, 0, 1, 1, 0, 1, 0, 0], 'afdx': [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0] };

function compute(st) {
  const cfg = BUS[st.bus];
  const zl = st.term === 'ok' ? cfg.Z0 : st.term === 'yanlis' ? cfg.wrongZ : Infinity;
  const gamma = st.term === 'ok' ? 0 : zl === Infinity ? 1 : (zl - cfg.Z0) / (zl + cfg.Z0);
  const vswr = gamma >= 0.999 ? Infinity : (1 + gamma) / (1 - gamma);
  const stubOver = Math.max(0, st.stub - cfg.limitFt);
  const stubFrac = clamp(st.stub / cfg.limitFt, 0, 2);
  const stubPen = clamp(stubOver / cfg.limitFt, 0, 1) + 0.10 * clamp(stubFrac, 0, 1);
  const lenPen = clamp((st.len - cfg.maxLen * 0.7) / (cfg.maxLen * 0.3), 0, 1);
  const echo = clamp(Math.abs(gamma) + stubPen * 0.55, 0, 1.8);
  let health = 100;
  if (st.term === 'yanlis') health -= 16;
  if (st.term === 'yok') health -= 58;
  health -= clamp(stubPen, 0, 1) * 42;
  health -= lenPen * 16;
  health = Math.round(clamp(health, 0, 100));
  const verdict = health >= 85 && Math.abs(gamma) < 0.2 && stubOver === 0 ? 'TEMİZ' : health >= 60 && stubOver === 0 && st.term !== 'yok' ? 'SINIRDA' : 'BOZULMUŞ';
  return { cfg, zl, gamma, vswr, stubPen, lenPen, echo, health, verdict, stubOver };
}

function bitVal(u, pat, mode) {
  if (u < 0 || u > 1) return 0;
  const n = pat.length, x = u * n, i = Math.min(n - 1, Math.floor(x)), fr = x - i, b = pat[i];
  if (mode === 'rz') return fr < 0.5 ? (b ? 1 : -1) : 0;
  if (mode === 'manch') {
    // bit 1: 1 → -1 ortada geçiş; bit 0: -1 → 1
    return b ? (fr < 0.5 ? 1 : -1) : (fr < 0.5 ? -1 : 1);
  }
  return b ? 1 : -1;
}
function sigAt(u, st, echo, mode) {
  const pat = PAT[st.bus];
  let v = bitVal(u, pat, mode);
  if (echo > 0.005) {
    v += echo * 0.62 * bitVal(u - 0.075, pat, mode) + echo * 0.30 * bitVal(u - 0.15, pat, mode);
    v += echo * 0.18 * Math.sin(u * 110) * Math.exp(-stdPulse(u)) * (mode === 'rz' ? 1 : 0.7);
  }
  return v;
}
function stdPulse(u) { const f = (u * PAT['1553'].length) % 1; return f * 6; }

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Veri yolu topolojisi ve osiloskop dalga formu"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-bus', 'Veri yolu', [{ v: '1553', l: 'MIL-STD-1553B' }, { v: '429', l: 'ARINC 429' }, { v: 'afdx', l: 'AFDX / Ethernet' }], '1553', { wide: true })}
      ${ctlSeg('seg-term', 'Sonlandırma', [{ v: 'ok', l: 'Doğru (Z₀)' }, { v: 'yanlis', l: 'Yanlış direnç' }, { v: 'yok', l: 'Yok / açık uç' }], 'ok', { wide: true })}
      ${ctlSlider('r-stub', 'Stub / drop uzunluğu', 0, 40, 1, 0, (v) => `${v} ft`)}
      ${ctlSlider('r-len', 'Hat uzunluğu', 5, 100, 5, 25, (v) => `${v} m`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-gamma', l: 'Γ (sonlandırma)' }, { id: 'ro-vswr', l: 'VSWR' }, { id: 'ro-stub', l: 'Stub sınırı' }, { id: 'ro-health', l: 'Sinyal sağlığı' }, { id: 'ro-verdict', l: 'DURUM', big: true }])}
    </div>
    <div class="lab-tip" id="bus-note"></div>
    ${labTip(meta)}
  `;
  const { ctx } = setupCanvas(root);
  const state = { bus: '1553', term: 'ok', stub: 0, len: 25 };
  let clock = 0, raf = 0, alive = true;

  function draw() {
    const c = compute(state);
    const cfg = c.cfg;
    ctx.setTransform(1.5, 0, 0, 1.5, 0, 0); ctx.clearRect(0, 0, LW, LH); labBg(ctx, A, B);
    D.text(ctx, `${cfg.name.toUpperCase()} · SONLANDIRMA VE YANSIMA`, 44, 46, { size: 13, family: 'mono', weight: 700, color: cfg.color, ls: 1.2 });
    D.text(ctx, cfg.enc, 1236, 46, { size: 12, family: 'mono', weight: 600, color: 'rgba(216,232,250,0.62)', align: 'right' });

    // ÜST: topoloji
    D.roundRect(ctx, 40, 68, 1200, 158, 16); ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
    const yLine = 126;
    // hat
    D.line(ctx, 196, yLine, 1116, yLine, { color: D.withAlpha(cfg.color, 0.4), lw: 12, cap: 'round' });
    D.line(ctx, 196, yLine, 1116, yLine, { color: cfg.color, lw: 5, glow: 8 });
    // kaynak
    D.roundRect(ctx, 50, 98, 110, 58, 12); ctx.fillStyle = '#12203a'; ctx.fill(); ctx.strokeStyle = cfg.color; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, state.bus === '1553' ? 'BC' : 'TX', 105, 124, { size: 17, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
    D.text(ctx, state.bus === '1553' ? 'Bus Controller' : 'Verici', 105, 144, { size: 9.2, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
    // terminatörler
    const termCol = state.term === 'ok' ? '#6ee7a8' : state.term === 'yanlis' ? '#fbbf24' : '#fb7185';
    const termTxt = state.term === 'ok' ? `${cfg.Z0} Ω` : state.term === 'yanlis' ? `${cfg.wrongZ} Ω` : 'AÇIK';
    [[166], [1106]].forEach(([x]) => {
      D.roundRect(ctx, x, yLine - 17, 62, 34, 9); ctx.fillStyle = '#1a2639'; ctx.fill(); ctx.strokeStyle = termCol; ctx.lineWidth = 1.8; ctx.stroke();
      D.text(ctx, termTxt, x + 31, yLine + 4, { size: 10.5, family: 'mono', weight: 700, color: termCol, align: 'center' });
    });
    D.text(ctx, 'SONLANDIRMA', 197, 92, { size: 9.2, family: 'mono', weight: 600, color: termCol, align: 'center', ls: 0.6 });
    D.text(ctx, 'SONLANDIRMA', 1137, 92, { size: 9.2, family: 'mono', weight: 600, color: termCol, align: 'center', ls: 0.6 });
    // stub / drop
    const sn = state.bus === '1553' || state.bus === '429' ? 'STUB' : 'DROP (noktadan noktaya)';
    const dropX = 760, dropLen = 16 + clamp(state.stub / 40, 0, 1) * 58;
    const over = c.stubOver > 0;
    D.circle(ctx, dropX, yLine, 7, { fill: '#0b1424', stroke: over ? '#fb7185' : cfg.color, lw: 2.2 });
    D.line(ctx, dropX, yLine, dropX, yLine + dropLen, { color: over ? '#fb7185' : cfg.color, lw: 4, dash: over ? [5, 4] : null });
    D.roundRect(ctx, dropX - 54, yLine + dropLen, 108, 22, 7); ctx.fillStyle = '#12203a'; ctx.fill(); ctx.strokeStyle = over ? '#fb7185' : cfg.color; ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, state.bus === '1553' ? 'RT / kuplaj' : 'RX / yük', dropX, yLine + dropLen + 15, { size: 9.4, family: 'mono', weight: 600, color: '#e8f2ff', align: 'center' });
    D.tag(ctx, dropX + 70, yLine + dropLen + 10, `${sn}: ${state.stub} ft (sınır ${cfg.limitFt} ft)`, { color: over ? '#fff1f2' : 'rgba(222,236,252,0.8)', bg: over ? 'rgba(251,113,133,0.25)' : 'rgba(255,255,255,0.05)', border: over ? 'rgba(251,113,133,0.6)' : 'rgba(255,255,255,0.12)', size: 9.4 });
    D.tag(ctx, 260, 154, `Hat uzunluğu: ${state.len} m`, { color: 'rgba(222,236,252,0.72)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 9.6 });
    if (state.bus === 'afdx') D.tag(ctx, 1180, 154, 'Noktadan noktaya: stub yok (0 ft)', { color: 'rgba(222,236,252,0.72)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 9.6, align: 'right' });

    // ALT: osiloskop
    D.roundRect(ctx, 40, 240, 1200, 252, 16); ctx.fillStyle = 'rgba(3,8,15,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
    const gx = 78, gy = 268, gw = 1124, gh = 176;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let i = 1; i < 14; i++) { const x = gx + (gw * i) / 14; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, gy + gh); ctx.stroke(); }
    for (let i = 1; i < 4; i++) { const y = gy + (gh * i) / 4; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke(); }
    ctx.restore();
    const midY = gy + gh / 2, ampPx = 60;
    const mode = state.bus === '429' ? 'rz' : state.bus === '1553' ? 'manch' : 'nrz';
    const fn = (u) => (state.bus === '1553') ? sigAt(u, state, c.echo, 'manch') * 0.7 : state.bus === '429' ? sigAt(u, state, c.echo, 'rz') * 0.7 : sigAt(u, state, c.echo, 'nrz') * 0.55;
    // ideal (soluk)
    D.plot(ctx, (u) => (state.bus === '1553' ? bitVal(u, PAT[state.bus], 'manch') * 0.7 : state.bus === '429' ? bitVal(u, PAT[state.bus], 'rz') * 0.7 : bitVal(u, PAT[state.bus], 'nrz') * 0.55), { x: gx + 8, y: midY, w: gw - 16, amp: ampPx, color: 'rgba(255,255,255,0.22)', lw: 1.4, dash: [4, 5], samples: 700 });
    // gerçek
    D.plot(ctx, fn, { x: gx + 8, y: midY, w: gw - 16, amp: ampPx, color: c.verdict === 'BOZULMUŞ' ? '#fb7185' : c.verdict === 'SINIRDA' ? '#fbbf24' : cfg.color, lw: 2.8, samples: 700, glow: 9 });
    D.line(ctx, gx, midY, gx + gw, midY, { color: 'rgba(255,255,255,0.16)', lw: 1, dash: [2, 4] });
    D.text(ctx, 'ALICI UCUNDA GERİLİM', 58, 262, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.65)', ls: 0.8 });
    D.tag(ctx, 72, 452, 'kesikli: ideal', { color: 'rgba(226,238,252,0.62)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 9.2 });
    D.tag(ctx, 206, 452, `hat: ${c.verdict}`, { color: c.verdict === 'BOZULMUŞ' ? '#fecdd3' : c.verdict === 'SINIRDA' ? '#fde68a' : '#d1fae5', bg: c.verdict === 'BOZULMUŞ' ? 'rgba(251,113,133,0.15)' : c.verdict === 'SINIRDA' ? 'rgba(251,191,36,0.13)' : 'rgba(110,231,168,0.12)', border: 'rgba(255,255,255,0.14)', size: 9.2 });
    D.text(ctx, `Γ = ${state.term === 'ok' ? '0,00' : (c.gamma === 1 ? '+1,00' : fmtNum(c.gamma, 2))}  →  ${state.term === 'yok' ? 'tam yansıma' : state.term === 'yanlis' ? 'empedans uyumsuzluğu' : 'yansıma yok'}`, 1190, 454, { size: 10.2, family: 'mono', weight: 600, color: termCol, align: 'right' });
  }

  function update() {
    const c = compute(state);
    setRO(root, 'ro-gamma', state.term === 'ok' ? '0,00' : c.gamma === 1 ? '+1,00' : fmtNum(c.gamma, 2));
    setRO(root, 'ro-vswr', !isFinite(c.vswr) ? '∞' : fmtNum(c.vswr, 2));
    setRO(root, 'ro-stub', c.stubOver > 0 ? `AŞILDI (+${c.stubOver} ft)` : `Uygun (${state.stub}/${c.cfg.limitFt} ft)`);
    setRO(root, 'ro-health', `${c.health} / 100`);
    setRO(root, 'ro-verdict', c.verdict);
    const el = root.querySelector('[data-ro="ro-verdict"]'); if (el) el.style.color = c.verdict === 'TEMİZ' ? '#6ee7a8' : c.verdict === 'SINIRDA' ? '#fbbf24' : '#fb7185';
    const note = root.querySelector('#bus-note');
    let msg = '';
    if (state.term === 'yok') msg = 'Sonlandırma yok: dalga uçlardan tam yansır (Γ = +1). Hat empedansı boyunca duran dalga ve osilasyon oluşur.';
    else if (state.term === 'yanlis') msg = `Yanlış sonlandırma (${compute(state).cfg.wrongZ} Ω): gelen enerjinin bir kısmı geri yansır; VSWR ≈ ${fmtNum(compute(state).vswr, 2)}.`;
    else if (c.stubOver > 0) msg = `Stub sınırı aşıldı (${state.stub} ft > ${c.cfg.limitFt} ft): yansıma darbenin üzerine binerek bozulma yaratır.`;
    else if (c.verdict === 'TEMİZ') msg = 'Sonlandırma doğru, stub sınırı içinde: alıcıda temiz darbe.';
    note.innerHTML = `<strong>Gözlem:</strong> ${msg} &nbsp; <span style="opacity:.65">Şematik model; gerçek analiz TDR/VNA ve standart dalga biçimi testleriyle yapılır.</span>`;
    draw();
  }
  bindSeg(root, 'seg-bus', state, 'bus', update);
  bindSeg(root, 'seg-term', state, 'term', update);
  bindRange(root, 'r-stub', state, 'stub', (v) => `${v} ft`, update);
  bindRange(root, 'r-len', state, 'len', (v) => `${v} m`, update);
  update();
  return { destroy() { alive = false; cancelAnimationFrame(raf); } };
}
