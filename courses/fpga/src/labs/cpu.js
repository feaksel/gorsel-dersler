// Lab 04 — Pipeline CPU Adım Simülatörü (gerçek RV32I kodlaması, 5 aşama, ileri besleme + load-use durdurma)
import * as D from '../engine/draw.js';
import * as K from '../chapters/kit.js';
import { createCPU, stepCPU, decode, disassemble, PROGRAMS } from '../data/rv32i.js';
import { labHeader, setupCanvas, labBg, ctlSeg, readoutHtml, labTip, bindSeg, setRO } from './common.js';

const STAGE_COLORS = ['#fbbf24', '#5ad7e8', '#8f8cff', '#6ee7a8', '#f472b6'];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="RV32I pipeline CPU adım simülatörü"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-prog', 'Program', Object.entries(PROGRAMS).map(([k, p]) => ({ v: k, l: p.title })), 'sum10')}
      <div class="ctl"><div class="ctl-top"><span class="ctl-label">Yürütme</span><span class="ctl-val" data-val="runinfo">hazır</span></div>
        <div class="btn-row" style="margin-top:4px">
          <button type="button" class="mini-btn primary" id="btn-step">⏭ Tek adım</button>
          <button type="button" class="mini-btn" id="btn-run">▶ Çalıştır</button>
          <button type="button" class="mini-btn danger" id="btn-reset-cpu">↺ Sıfırla</button>
        </div></div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-cycle', l: 'Çevrim' }, { id: 'ro-pc', l: 'PC' }, { id: 'ro-state', l: 'Durum', big: true }, { id: 'ro-instr', l: 'Son komut' }, { id: 'ro-regs', l: 'Yazmaçlar x1..x5', big: true }, { id: 'ro-mem100', l: 'MEM[0x100] GPIO', big: true }, { id: 'ro-haz', l: 'Stall · Fwd · Flush' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { prog: 'sum10', cpu: createCPU('sum10'), lastEv: null, lastWb: null };
  const progMeta = () => PROGRAMS[state.prog];

  function wordMem(cpu, addr) {
    return (cpu.mem[addr & 0x3ff] | (cpu.mem[(addr + 1) & 0x3ff] << 8) | (cpu.mem[(addr + 2) & 0x3ff] << 16) | (cpu.mem[(addr + 3) & 0x3ff] << 24)) | 0;
  }
  function refreshDom() {
    const cpu = state.cpu;
    setRO(root, 'ro-cycle', `${cpu.cycle}`);
    setRO(root, 'ro-pc', `0x${(cpu.pc >>> 0).toString(16).padStart(8, '0')}`);
    setRO(root, 'ro-state', cpu.halted ? 'DURDU' : (cpu.stalls && state.lastEv && state.lastEv.stall ? 'DURDURMA' : 'ÇALIŞIYOR'));
    const ev = state.lastEv;
    const asm = ev && ev.if ? ev.if.asm : (ev && ev.wb ? ev.wb.asm : '—');
    setRO(root, 'ro-instr', asm || '—');
    setRO(root, 'ro-regs', `x1=${cpu.regs[1]} x2=${cpu.regs[2]} x3=${cpu.regs[3]} x4=${cpu.regs[4]} x5=${cpu.regs[5]}`);
    setRO(root, 'ro-mem100', `${wordMem(cpu, 0x100)} (0x${(wordMem(cpu, 0x100) >>> 0).toString(16).toUpperCase()})`);
    setRO(root, 'ro-haz', `${cpu.stalls} stall · ${cpu.forwards} fwd · ${cpu.flushes} flush`);
    const rv = root.querySelector('[data-val="runinfo"]'); if (rv) rv.textContent = cpu.halted ? 'durdu' : `${cpu.cycle} çevrim`;
  }
  function reset(prog) {
    state.cpu = createCPU(prog); state.lastEv = null; state.lastWb = null; refreshDom();
  }
  function stepOnce() {
    if (state.cpu.halted) return false;
    const ev = stepCPU(state.cpu);
    state.lastEv = ev;
    if (ev.wb) state.lastWb = ev.wb;
    refreshDom();
    return true;
  }
  function runAll() {
    let g = 0;
    while (!state.cpu.halted && g++ < 600) stepOnce();
    refreshDom();
  }
  bindSeg(root, 'seg-prog', state, 'prog', () => { reset(state.prog); });
  root.querySelector('#btn-step').addEventListener('click', () => { stepOnce(); });
  root.querySelector('#btn-run').addEventListener('click', () => { runAll(); });
  root.querySelector('#btn-reset-cpu').addEventListener('click', () => { reset(state.prog); });
  refreshDom();

  function draw(t) {
    prepare();
    labBg(ctx, '#8f8cff', '#5ad7e8');
    const cpu = state.cpu;
    const code = cpu.program.code;
    // ---- Sol: pipeline + yazmaçlar + bellek ----
    D.panel(ctx, 20, 16, 836, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, '5 AŞAMALI PIPELINE — IF · ID · EX · MEM · WB', 40, 42, { size: 11, family: 'mono', weight: 600, color: '#8f8cff', ls: 1.1 });
    D.text(ctx, cpu.halted ? '✓ program durdu (jal x0, 0)' : `çevrim ${cpu.cycle} — her adım bir saat kenarı`, 40, 62, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });

    const stages = [
      { n: 'IF', sub: 'getir', asm: cpu.ifid && cpu.ifid.valid ? disassemble(cpu.ifid.instr) : null, pc: cpu.ifid?.pc },
      { n: 'ID', sub: 'çöz', asm: cpu.idex && cpu.idex.valid ? cpu.idex.asm : null, pc: cpu.idex?.pc },
      { n: 'EX', sub: 'yürüt', asm: cpu.exmem && cpu.exmem.valid ? cpu.exmem.asm : null, pc: cpu.exmem?.pc },
      { n: 'MEM', sub: 'bellek', asm: cpu.memwb && cpu.memwb.valid ? cpu.memwb.asm : null, pc: cpu.memwb?.pc },
      { n: 'WB', sub: 'yaz', asm: state.lastWb ? state.lastWb.asm : null, pc: state.lastWb?.pc },
    ];
    const sx0 = 40, sw = 150, gap = 9, sy = 82;
    stages.forEach((s, i) => {
      const x = sx0 + i * (sw + gap);
      const on = !!s.asm;
      D.roundRect(ctx, x, sy, sw, 98, 11);
      ctx.fillStyle = on ? D.withAlpha(STAGE_COLORS[i], 0.12) : 'rgba(255,255,255,0.025)'; ctx.fill();
      ctx.strokeStyle = D.withAlpha(on ? STAGE_COLORS[i] : '#5a6680', on ? 0.75 : 0.3); ctx.lineWidth = on ? 1.6 : 1; ctx.setLineDash(on ? [] : [4, 4]); ctx.stroke(); ctx.setLineDash([]);
      D.text(ctx, s.n, x + 12, sy + 24, { size: 15, family: 'display', weight: 700, color: on ? STAGE_COLORS[i] : D.withAlpha('#dfe8f8', 0.35) });
      D.text(ctx, s.sub, x + sw - 10, sy + 23, { size: 9.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.4), align: 'right' });
      if (on) {
        const short = s.asm.replace(/\s+/g, ' ');
        D.text(ctx, short.length > 19 ? short.slice(0, 18) + '…' : short, x + 12, sy + 58, { size: 11.4, family: 'mono', weight: 600, color: '#f6f9ff' });
        D.text(ctx, s.pc != null ? `PC 0x${(s.pc >>> 0).toString(16).padStart(4, '0')}` : '', x + 12, sy + 82, { size: 9.8, family: 'mono', color: D.withAlpha('#dfe8f8', 0.5) });
      } else {
        D.text(ctx, i === 2 ? 'kabarcık / boş' : '—', x + sw / 2, sy + 58, { size: 11.5, family: 'mono', color: i === 2 ? D.withAlpha('#ff7a6b', state.lastEv?.stall ? 0.9 : 0.4) : D.withAlpha('#dfe8f8', 0.3), align: 'center' });
      }
      if (i < 4) D.arrow(ctx, x + sw + 1, sy + 49, x + sw + gap - 1, sy + 49, { color: D.withAlpha('#cfdcf2', 0.35), lw: 1.8, head: 6 });
    });
    // durdurma / ileri besleme vurgusu
    if (state.lastEv && state.lastEv.forwards && state.lastEv.forwards.length) {
      const fw = state.lastEv.forwards[0];
      D.tag(ctx, 668, 200, `ileri besleme: ${fw.from} → ${fw.to} (x${fw.reg})`, { color: '#07101a', bg: '#6ee7a8', size: 10.5, align: 'right', weight: 700 });
    } else if (state.lastEv && state.lastEv.stall) {
      D.tag(ctx, 856, 200, 'dur durma: load-use → 1 kabarcık eklendi', { color: '#fff', bg: D.withAlpha('#ff7a6b', 0.9), size: 10.5, align: 'right', weight: 700 });
    }
    // yazmaç dosyası
    D.text(ctx, 'YAZMAÇ DOSYASI (x0–x7)', 40, 220, { size: 10.5, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.1 });
    const wroteRd = state.lastEv && state.lastEv.writes ? state.lastEv.writes.map((w) => w.rd) : [];
    for (let i = 0; i < 8; i++) {
      const v = cpu.regs[i];
      const x = 40 + i * 99, y = 232;
      const wrote = wroteRd.includes(i);
      D.roundRect(ctx, x, y, 92, 54, 8);
      ctx.fillStyle = wrote ? D.withAlpha('#6ee7a8', 0.2) : v ? D.withAlpha('#8f8cff', 0.1) : 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = D.withAlpha(wrote ? '#6ee7a8' : i === 0 ? '#fbbf24' : '#8f8cff', wrote ? 0.85 : 0.3); ctx.lineWidth = wrote ? 1.7 : 1.1; ctx.stroke();
      D.text(ctx, `x${i}`, x + 9, y + 18, { size: 10, family: 'mono', weight: 700, color: i === 0 ? '#fbbf24' : D.withAlpha('#dfe8f8', 0.55) });
      D.text(ctx, String(v), x + 9, y + 42, { size: 18, family: 'mono', weight: 600, color: '#f6f9ff' });
      D.text(ctx, `0x${(v >>> 0).toString(16).toUpperCase().padStart(2, '0')}`, x + 84, y + 42, { size: 9.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.45), align: 'right' });
    }
    // bellek
    D.text(ctx, 'VERİ BELLEĞİ (kelime)', 40, 322, { size: 10.5, family: 'mono', weight: 600, color: '#6ee7a8', ls: 1.1 });
    const addrs = [0x20, 0x24, 0x28, 0x2c, 0x30, 0x40, 0x100];
    addrs.forEach((a, i) => {
      const v = wordMem(cpu, a);
      const x = 40 + (i % 4) * 199, y = 334 + Math.floor(i / 4) * 62;
      const gpio = a === 0x100;
      D.roundRect(ctx, x, y, 190, 50, 8);
      ctx.fillStyle = gpio ? D.withAlpha('#fbbf24', 0.12) : 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = D.withAlpha(gpio ? '#fbbf24' : '#6ee7a8', gpio ? 0.65 : 0.25); ctx.lineWidth = gpio ? 1.6 : 1; ctx.stroke();
      D.text(ctx, `MEM[0x${a.toString(16).toUpperCase().padStart(3, '0')}]${gpio ? ' · GPIO' : ''}`, x + 10, y + 17, { size: 9.8, family: 'mono', weight: 600, color: gpio ? '#fbbf24' : D.withAlpha('#dfe8f8', 0.55) });
      D.text(ctx, `${v}`, x + 10, y + 39, { size: 17, family: 'mono', weight: 600, color: '#f6f9ff' });
      D.text(ctx, `0x${(v >>> 0).toString(16).toUpperCase()}`, x + 180, y + 39, { size: 10.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55), align: 'right' });
    });
    // sonuç / durum satırı
    const gpio = wordMem(cpu, 0x100);
    D.roundRect(ctx, 40, 462, 796, 28, 7); ctx.fillStyle = cpu.halted ? D.withAlpha('#6ee7a8', 0.14) : 'rgba(255,255,255,0.03)'; ctx.fill();
    D.text(ctx, cpu.halted ? `✓ ${progMeta().expect} — ${cpu.retired} komut emekli edildi, CPI = ${(cpu.cycle / Math.max(1, cpu.retired)).toFixed(2)}` : `${progMeta().desc}  ·  beklenen: ${progMeta().expect}`, 52, 480, { size: 11.2, family: 'mono', weight: 600, color: cpu.halted ? '#6ee7a8' : D.withAlpha('#dfe8f8', 0.72) });
    void gpio;

    // ---- Sağ: program listesi ----
    D.panel(ctx, 872, 16, 388, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'PROGRAM BELLEĞİ (IMEM)', 892, 42, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.1 });
    const activePcs = new Set([cpu.pc, cpu.ifid?.pc, cpu.idex?.pc, cpu.exmem?.pc, cpu.memwb?.pc].filter((x) => x != null));
    const lh = 30;
    code.forEach((c, i) => {
      const yy = 62 + i * lh;
      const on = activePcs.has(c.pc);
      const done = cpu.halted || c.pc < (cpu.pc - 20);
      if (on) { D.roundRect(ctx, 884, yy - 4, 364, lh - 2, 6); ctx.fillStyle = D.withAlpha('#8f8cff', 0.16); ctx.fill(); D.roundRect(ctx, 884, yy - 4, 3, lh - 2, 1.5); ctx.fillStyle = '#8f8cff'; ctx.fill(); }
      D.text(ctx, `0x${c.pc.toString(16).padStart(2, '0')}`, 894, yy + 12, { size: 10, family: 'mono', weight: 600, color: on ? '#fff' : D.withAlpha('#dfe8f8', 0.38) });
      D.text(ctx, `0x${(c.word >>> 0).toString(16).padStart(8, '0')}`, 934, yy + 12, { size: 10.4, family: 'mono', weight: 600, color: on ? '#fbbf24' : D.withAlpha('#dfe8f8', 0.62) });
      D.text(ctx, decode(c.word).asm.length > 17 ? decode(c.word).asm.slice(0, 16) + '…' : decode(c.word).asm, 1096, yy + 12, { size: 10.2, family: 'mono', weight: on ? 600 : 500, color: on ? '#f6f9ff' : done ? D.withAlpha('#dfe8f8', 0.34) : D.withAlpha('#dfe8f8', 0.68) });
    });
    // lejant
    D.text(ctx, 'RV32I · 32 bit sabit komut · little-endian', 892, 440, { size: 10.2, family: 'mono', color: D.withAlpha('#dfe8f8', 0.45) });
    D.text(ctx, 'İleri besleme EX/MEM → EX ve MEM/WB → EX; load-use 1 kabarcık.', 892, 460, { size: 10.2, family: 'mono', color: D.withAlpha('#dfe8f8', 0.5) });
    D.text(ctx, '0x0000006F = jal x0, 0 → program durur.', 892, 480, { size: 10.2, family: 'mono', weight: 600, color: '#6ee7a8' });
    void t;
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  window.__lab = { id: 'cpu', snapshot: () => { const c = state.cpu; return { prog: state.prog, cycle: c.cycle, retired: c.retired, halted: c.halted, stalls: c.stalls, forwards: c.forwards, flushes: c.flushes, regs: Array.from(c.regs).slice(0, 8), mem100: wordMem(c, 0x100) }; } };
  return { destroy() { cancelAnimationFrame(raf); if (window.__lab && window.__lab.id === 'cpu') window.__lab = null; } };
}
