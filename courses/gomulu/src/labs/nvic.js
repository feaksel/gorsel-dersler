// Lab 02 — Kesme Önceliği & NVIC
// Üç kesmeyi tetikle; öncelik değerleri ve PRIGROUP'a göre preemption, bekleyen kuyruk ve gecikmeyi izle.
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { clamp, lerp, withAlpha, text, line, circle, arrow, panel, roundRect, mod } = D;
const { C, pTitle, panelCard, rr, bitsRow, registerBox } = X;

const IRQS = [
  { id: 0, name: 'EXTI0', irq: 6, dur: 3.0, color: '#ff7d9c' },
  { id: 1, name: 'TIM2', irq: 28, dur: 5.0, color: '#ffb347' },
  { id: 2, name: 'EXTI15_10', irq: 40, dur: 4.0, color: '#67e8f9' },
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="NVIC öncelikli kesme zaman çizelgesi ve kayıtları"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-a', 'IRQ6 · EXTI0 önceliği (0–15)', 0, 15, 1, 4, (v) => `0x${v.toString(16).toUpperCase().padStart(2, '0')}`)}
      ${ctlSlider('r-b', 'IRQ28 · TIM2 önceliği (0–15)', 0, 15, 1, 8, (v) => `0x${v.toString(16).toUpperCase().padStart(2, '0')}`)}
      ${ctlSlider('r-c', 'IRQ40 · EXTI15_10 önceliği (0–15)', 0, 15, 1, 12, (v) => `0x${v.toString(16).toUpperCase().padStart(2, '0')}`)}
      ${ctlSeg('seg-group', 'PRIGROUP', [{ v: 3, l: '3 · 4+0' }, { v: 4, l: '4 · 3+1' }, { v: 5, l: '5 · 2+2' }, { v: 6, l: '6 · 1+3' }, { v: 7, l: '7 · 0+4' }], 5, { wide: false })}
    </div>
    <div class="bit-panel" style="grid-template-columns:1fr">
      <div class="bit-reg">
        <div class="bit-reg-head"><span class="bit-reg-name">Kesme tetikleme (NVIC_ISPR yazımı)</span><span class="bit-reg-addr">süreler: EXTI0 3 µs · TIM2 5 µs · EXTI15_10 4 µs</span></div>
        <div class="btn-row">
          <button type="button" class="chip-btn" id="btn-a" data-bit="a">IRQ6 · EXTI0 tetikle</button>
          <button type="button" class="chip-btn" id="btn-b" data-bit="b">IRQ28 · TIM2 tetikle</button>
          <button type="button" class="chip-btn" id="btn-c" data-bit="c">IRQ40 · EXTI15_10 tetikle</button>
          <button type="button" class="chip-btn" id="btn-burst" data-bit="burst">Art arda: B → A → C</button>
          <button type="button" class="chip-btn" id="btn-same" data-bit="same">Aynı anda A + B + C</button>
        </div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-active', l: 'CPU / çalışan' }, { id: 'ro-pending', l: 'Bekleyen' }, { id: 'ro-lat', l: 'Son gecikme' },
        { id: 'ro-pre', l: 'Preemption' }, { id: 'ro-group', l: 'Öncelik bölünmesi' }, { id: 'ro-split', l: 'Grup / alt' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = {
    prio: [4, 8, 12], prigroup: 5,
    simT: 0, pending: [], running: [], segments: [], completed: 0, preemptCount: 0, lastLatency: null,
  };
  const groupBits = () => 7 - state.prigroup; // preemption bit sayısı (0..4)
  const preemptOf = (irqPrio) => { const g = groupBits(); return g === 0 ? 0 : (irqPrio >> (4 - g)); };
  const subOf = (irqPrio) => { const g = groupBits(); const sb = 4 - g; return sb === 0 ? 0 : (irqPrio & ((1 << sb) - 1)); };
  const effKey = (irqId) => [preemptOf(state.prio[irqId]), subOf(state.prio[irqId]), IRQS[irqId].irq];
  const better = (x, y) => { const a = effKey(x), b = effKey(y); for (let i = 0; i < 3; i++) { if (a[i] !== b[i]) return a[i] < b[i]; } return false; };

  function trigger(irqId, delay = 0.35) {
    // zaten bekleyen veya çalışan aynı kesme tekrar tetiklenmez (NVIC pending bit tekildir)
    if (state.pending.some((p) => p.irq === irqId) || state.running.some((r) => r.irq === irqId)) return;
    state.pending.push({ irq: irqId, arrived: state.simT + delay });
  }
  root.querySelector('#btn-a').addEventListener('click', () => trigger(0));
  root.querySelector('#btn-b').addEventListener('click', () => trigger(1));
  root.querySelector('#btn-c').addEventListener('click', () => trigger(2));
  root.querySelector('#btn-burst').addEventListener('click', () => { trigger(1, 0.3); trigger(0, 1.6); trigger(2, 2.4); });
  root.querySelector('#btn-same').addEventListener('click', () => { trigger(0, 0.4); trigger(1, 0.4); trigger(2, 0.4); });
  // her slider kendi köprüsüyle state.prio[idx]'i günceller
  const bridge = (id, idx) => {
    const input = root.querySelector(`#${id}`);
    const val = root.querySelector(`[data-val="${id}"]`);
    const apply = () => {
      const n = Number(input.value);
      state.prio[idx] = n;
      if (val) val.textContent = `0x${n.toString(16).toUpperCase().padStart(2, '0')}`;
      const pct = ((n - Number(input.min)) / Math.max(1, Number(input.max) - Number(input.min))) * 100;
      input.style.setProperty('--fill', `${clamp(pct, 0, 100)}%`);
    };
    input.addEventListener('input', apply);
    apply();
  };
  bridge('r-a', 0); bridge('r-b', 1); bridge('r-c', 2);
  bindSeg(root, 'seg-group', state, 'prigroup', () => {}, (v) => Number(v));

  function step(dt) {
    state.simT += dt;
    // bekleyenleri aktive et
    const ready = state.pending.filter((p) => p.arrived <= state.simT);
    if (ready.length) {
      // CPU boşsa veya daha iyi öncelik geldiyse
      if (!state.running.length) {
        let best = ready[0];
        ready.forEach((p) => { if (better(p.irq, best.irq)) best = p; });
        state.pending.splice(state.pending.indexOf(best), 1);
        const lat = state.simT - (best.arrived - 0.35);
        state.lastLatency = Math.max(0, lat);
        state.running.push({ irq: best.irq, remaining: IRQS[best.irq].dur, start: state.simT, resumed: false });
        state.segments.push({ irq: best.irq, a: state.simT, b: state.simT, preempted: false });
      } else {
        const top = state.running[state.running.length - 1];
        let best = null;
        ready.forEach((p) => { if (better(p.irq, top.irq) && (!best || better(p.irq, best.irq))) best = p; });
        if (best) {
          state.pending.splice(state.pending.indexOf(best), 1);
          // mevcut segmenti kapat
          state.segments[state.segments.length - 1].b = state.simT;
          state.preemptCount++;
          state.running.push({ irq: best.irq, remaining: IRQS[best.irq].dur, start: state.simT, resumed: false });
          state.segments.push({ irq: best.irq, a: state.simT, b: state.simT, preempted: true });
        }
      }
    }
    if (state.running.length) {
      const top = state.running[state.running.length - 1];
      top.remaining -= dt;
      state.segments[state.segments.length - 1].b = state.simT;
      if (top.remaining <= 0) {
        state.running.pop();
        state.completed++;
        if (state.running.length) {
          const prev = state.running[state.running.length - 1];
          state.running.pop();
          state.running.push({ irq: prev.irq, remaining: prev.remaining, start: state.simT, resumed: true });
          state.segments.push({ irq: prev.irq, a: state.simT, b: state.simT, preempted: false, resumed: true });
        }
      }
    }
    // eski segmentleri temizle
    const cutoff = state.simT - 60;
    state.segments = state.segments.filter((s) => s.b > cutoff || s.b === s.a).slice(-120);
  }

  let raf = 0, last = performance.now();
  const loop = (now) => {
    const dtReal = Math.min(0.05, (now - last) / 1000); last = now;
    // 1 gerçek saniye ≈ 7.5 sim µs → ISR'ler izlenebilir
    step(dtReal * 7.5);
    syncReadouts();
    draw(state.simT);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop); last = performance.now();

  function syncReadouts() {
    const top = state.running[state.running.length - 1];
    setRO(root, 'ro-active', top ? `${IRQS[top.irq].name} · ${top.remaining.toFixed(1)} µs` : 'IDLE');
    const pend = state.pending.filter((p) => p.arrived <= state.simT).map((p) => IRQS[p.irq].name);
    setRO(root, 'ro-pending', pend.length ? pend.join(', ') : '—');
    setRO(root, 'ro-lat', state.lastLatency == null ? '—' : `${state.lastLatency.toFixed(2)} µs`);
    setRO(root, 'ro-pre', `${state.preemptCount}`);
    setRO(root, 'ro-group', `PRIGROUP=${state.prigroup} · ${groupBits()} bit grup`);
    setRO(root, 'ro-split', IRQS.map((q, i) => `${q.name}: ${preemptOf(state.prio[i])}/${subOf(state.prio[i])}`).join(' · '));
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#ff7d9c', '#ffb347');
    // ---- Üst: Gantt ----
    panelCard(ctx, 18, 14, 1244, 248, { accent: C.pink });
    pTitle(ctx, 38, 42, 'KESME ZAMAN ÇİZELGESİ · son 45 µs · kesme süreleri EXTI0 3 µs, TIM2 5 µs, EXTI15_10 4 µs', C.pink);
    const gx = 40, gy = 64, gw = 1200, rows = [null, 0, 1, 2];
    const win = 45;
    const t1 = Math.max(win, state.simT + 1.5), t0 = t1 - win;
    const tx = (v) => gx + 126 + ((v - t0) / win) * (gw - 126);
    // grid
    for (let i = 0; i <= 9; i++) {
      const xx = gx + 126 + ((gw - 126) * i) / 9;
      line(ctx, xx, gy, xx, gy + 150, { color: 'rgba(255,255,255,0.05)', lw: 1 });
      text(ctx, `${(t0 + (win * i) / 9).toFixed(0)} µs`, xx, gy + 168, { size: 9, family: 'mono', color: 'rgba(196,214,240,0.42)', align: 'center' });
    }
    // CPU satırı (running segmentler)
    const rowY = (idx) => gy + (idx === null ? 0 : idx + 1) * 34;
    text(ctx, 'CPU', gx, rowY(null) + 16, { size: 11.5, family: 'mono', weight: 700, color: 'rgba(232,241,252,0.86)', baseline: 'middle' });
    rr(ctx, gx + 100, rowY(null), gw - 130, 26, 6, 'rgba(255,255,255,0.035)');
    // CPU segmentleri: tüm segmentler birleşik zaman çizgisi
    state.segments.forEach((s) => {
      if (s.b < t0 || s.a > t1 || s.b <= s.a) return;
      const x0 = Math.max(tx(s.a), tx(t0)), x1 = Math.min(tx(s.b), tx(t1));
      if (x1 - x0 < 1) return;
      rr(ctx, x0, rowY(null) + 2, x1 - x0, 22, 4, withAlpha(IRQS[s.irq].color, 0.82));
    });
    // görev satırları
    IRQS.forEach((q, idx) => {
      const yy = rowY(q.id);
      text(ctx, `${q.name} · 0x${state.prio[idx].toString(16).toUpperCase().padStart(2, '0')}`, gx, yy + 12, { size: 10.6, family: 'mono', weight: 700, color: q.color, baseline: 'middle' });
      text(ctx, `g${preemptOf(state.prio[idx])} / a${subOf(state.prio[idx])}`, gx, yy + 24, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.55)', baseline: 'middle' });
      rr(ctx, gx + 100, yy, gw - 130, 26, 6, 'rgba(255,255,255,0.032)', 'rgba(255,255,255,0.05)', 1);
      state.segments.forEach((s) => {
        if (s.irq !== q.id || s.b < t0 || s.a > t1 || s.b <= s.a) return;
        const x0 = Math.max(tx(s.a), tx(t0)), x1 = Math.min(tx(s.b), tx(t1));
        if (x1 - x0 < 1) return;
        rr(ctx, x0, yy + 2, x1 - x0, 22, 4, withAlpha(q.color, s.preempted ? 0.62 : 0.85), withAlpha('#fff', 0.25), 1);
      });
    });
    // bekleyen işaretleri
    state.pending.forEach((p) => {
      if (p.arrived > state.simT) return;
      const q = IRQS[p.irq];
      const yy = rowY(q.id);
      const xx = clamp(tx(state.simT), gx + 100, gx + gw - 30);
      for (let k = 0; k < 10; k += 2) { rr(ctx, xx, yy + 2, 4, 22, 2, withAlpha(q.color, 0.5)); }
      text(ctx, 'pending', xx + 8, yy + 16, { size: 9, family: 'mono', weight: 700, color: q.color });
    });
    // imleç
    const cx = tx(state.simT);
    line(ctx, cx, gy - 4, cx, gy + 156, { color: '#fff', lw: 1.6, alpha: 0.75 });
    circle(ctx, cx, gy - 4, 4, { fill: '#fff' });
    // alt not
    text(ctx, `PRIGROUP = ${state.prigroup} → ${groupBits()} bit grup (preemption) + ${4 - groupBits()} bit alt öncelik · küçük değer yüksek öncelik`, 38, 246, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.88) });

    // ---- Alt sol: kayıtlar ----
    const iprBits = state.prio.map((p) => p << 4);
    registerBox(ctx, 18, 276, 610, {
      name: 'NVIC_IPR0..3', addr: '0xE000 E400', accent: C.violet, t, fieldH: 36, titleH: 28,
      fields: [
        { name: 'IRQ6', bits: 8, color: IRQS[0].color, bitsText: `0x${iprBits[0].toString(16).toUpperCase().padStart(2, '0')}` },
        { name: 'IRQ28', bits: 8, color: IRQS[1].color, bitsText: `0x${iprBits[1].toString(16).toUpperCase().padStart(2, '0')}` },
        { name: 'IRQ40', bits: 8, color: IRQS[2].color, bitsText: `0x${iprBits[2].toString(16).toUpperCase().padStart(2, '0')}` },
        { name: 'reserved', bits: 8, color: 'rgba(150,170,198,0.5)' },
      ],
      note: 'üst 4 bit öncelik: [preemption | alt] · SCB_AIRCR.PRIGROUP bölünmeyi belirler',
    });
    // Bekleyen ve etkin bitler
    panelCard(ctx, 18, 422, 610, 84, { accent: C.green });
    pTitle(ctx, 36, 446, 'NVIC_ISPR0 (bekleyen) · NVIC_ISER0 (etkin)', C.green);
    const pendBits = new Array(16).fill(0);
    state.pending.forEach((p) => { if (p.arrived <= state.simT + 0.01) { const irq = IRQS[p.irq].irq; pendBits[irq % 16] = 1; } });
    const iserBits = new Array(16).fill(0); [6, 12, 8].forEach((b) => (iserBits[b] = 1));
    bitsRow(ctx, 36, 460, 270, 24, { bits: pendBits, labels: [], highlight: pendBits.map((v, i) => (v ? i : -1)).filter((i) => i >= 0), t, size: 8.5, activeColor: C.sky });
    bitsRow(ctx, 340, 460, 270, 24, { bits: iserBits, labels: [], highlight: [6, 8, 12], t, size: 8.5, activeColor: C.green });
    text(ctx, 'ISPR: pending bit', 36, 498, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.55)' });
    text(ctx, 'ISER: bit6 EXTI0 · bit8 EXTI15_10? (IRQ40 → ISER1)', 340, 498, { size: 8.8, family: 'mono', color: 'rgba(206,222,246,0.55)' });

    // ---- Alt sağ: durum & öğretici ----
    panelCard(ctx, 644, 276, 618, 230, { accent: C.amber });
    pTitle(ctx, 664, 304, 'DURUM & KURAL ÖZETİ', C.amber);
    const top = state.running[state.running.length - 1];
    const lines = [
      ['Çalışan', top ? `${IRQS[top.irq].name} (${top.remaining.toFixed(1)} µs kaldı)` : 'IDLE (boşta)', top ? IRQS[top.irq].color : 'rgba(206,222,246,0.6)'],
      ['Bekleyen', state.pending.filter((p) => p.arrived <= state.simT).map((p) => IRQS[p.irq].name).join(', ') || '—', C.sky],
      ['Tamamlanan', `${state.completed} kesme · ${state.preemptCount} preemption`, C.green],
      ['Son gecikme', state.lastLatency == null ? '—' : `${state.lastLatency.toFixed(2)} µs`, C.pink],
    ];
    lines.forEach((l, i) => {
      const yy = 326 + i * 30;
      text(ctx, l[0], 664, yy, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.62)' });
      text(ctx, l[1], 1242, yy, { size: 11.2, family: 'mono', weight: 700, color: l[2], align: 'right' });
    });
    rr(ctx, 664, 444, 578, 48, 9, 'rgba(255,255,255,0.03)', withAlpha(C.amber, 0.22), 1);
    text(ctx, 'Kural: yüksek grup önceliği düşük işleyiciyi KESER; aynı grup içindekiler', 678, 464, { size: 10, family: 'mono', color: 'rgba(226,238,252,0.82)' });
    text(ctx, 'yalnızca sıraya girer (alt öncelik sıralar, kesmez).', 678, 482, { size: 10, family: 'mono', color: 'rgba(226,238,252,0.82)' });
  }

  return { destroy() { cancelAnimationFrame(raf); } };
}

void fmtNum; void ctlSeg; void arrow; void mod;
