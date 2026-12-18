// Lab 05 — RTOS Görev Zamanlayıcı
// H (yüksek), M (orta), L (düşük) periyodik görevler; L mutex tutar, H aynı mutex'i ister.
// Öncelik devri açık/kapalı karşılaştırması: Gantt, bekleme süresi, işlemci kullanımı.
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { clamp, withAlpha, text, line, circle, arrow, mod } = D;
const { C, pTitle, panelCard, rr, progressBar, flowNode } = X;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="RTOS görev zamanlama Gantt çizelgesi ve mutex durumu"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-th', 'H · yüksek öncelik periyodu (ms)', 2, 10, 0.5, 5, (v) => `${fmtNum(v, 1)} ms`)}
      ${ctlSlider('r-tm', 'M · orta öncelik periyodu (ms)', 1.5, 8, 0.5, 3, (v) => `${fmtNum(v, 1)} ms`)}
      ${ctlSlider('r-tl', 'L · düşük öncelik periyodu (ms)', 6, 20, 1, 10, (v) => `${v} ms`)}
      ${ctlSlider('r-cl', 'L · mutex tutma süresi (ms)', 1, 5, 0.25, 3, (v) => `${fmtNum(v, 2)} ms`)}
      ${ctlSeg('seg-inherit', 'Öncelik devri (priority inheritance)', [{ v: 'on', l: 'AÇIK' }, { v: 'off', l: 'KAPALI' }], 'on', { wide: true })}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-util', l: 'İşlemci kullanımı', big: true }, { id: 'ro-wait', l: 'H bekleme (son / maks)', big: true },
        { id: 'ro-inv', l: 'Öncelik tersine dönmesi' }, { id: 'ro-state', l: 'CPU / çalışan' }, { id: 'ro-mutex', l: 'Mutex sahibi' }, { id: 'ro-lprio', l: 'L etkin önceliği' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const CH = 0.4, CM = 0.9;
  const state = {
    TH: 5, TM: 3, TL: 10, CL: 3, inherit: true,
    simT: 0, history: [], maxWaitOff: 0, maxWaitOn: 0, lastWait: 0, preemptEvents: 0,
    tasks: null, mutex: null,
  };

  function resetSim(keepHistory = false) {
    state.simT = keepHistory ? state.simT : 0;
    state.tasks = {
      H: { name: 'H', prio: 3, period: state.TH, next: 0.8 + (keepHistory ? state.simT : 0), state: 'idle', remaining: 0, needMutex: true, hasMutex: false, waitStart: null, startT: null },
      M: { name: 'M', prio: 2, period: state.TM, next: 1.5 + (keepHistory ? state.simT : 0), state: 'idle', remaining: 0 },
      L: { name: 'L', prio: 1, period: state.TL, next: 0.2 + (keepHistory ? state.simT : 0), state: 'idle', remaining: 0, needMutex: true, hasMutex: false },
    };
    state.mutex = { owner: null, waiters: [] };
    state.lastWait = 0;
    if (!keepHistory) { state.history = []; state.maxWaitOff = 0; state.maxWaitOn = 0; state.preemptEvents = 0; }
  }
  resetSim(false);

  function bind(id, key, fmt, factor = 1) {
    const input = root.querySelector(`#${id}`);
    const val = root.querySelector(`[data-val="${id}"]`);
    const apply = () => {
      const n = Number(input.value);
      state[key] = n;
      if (val) val.textContent = fmt(n);
      const pct = ((n - Number(input.min)) / Math.max(1e-9, Number(input.max) - Number(input.min))) * 100;
      input.style.setProperty('--fill', `${clamp(pct, 0, 100)}%`);
    };
    input.addEventListener('input', () => {
      apply();
      // yeni parametrelerle gelecekteki zamanlamayı güncelle: mevcut görevleri koru, sonraki release'leri ayarla
      const tasks = state.tasks;
      tasks.H.period = state.TH; tasks.M.period = state.TM; tasks.L.period = state.TL;
      const now = state.simT;
      if (tasks.H.state === 'idle') tasks.H.next = now + 0.7;
      if (tasks.M.state === 'idle') tasks.M.next = now + 1.4;
      if (tasks.L.state === 'idle') tasks.L.next = now + 0.15;
      state.maxWaitOff = 0; state.maxWaitOn = 0;
    });
    apply();
  }
  bind('r-th', 'TH', (v) => `${fmtNum(v, 1)} ms`);
  bind('r-tm', 'TM', (v) => `${fmtNum(v, 1)} ms`);
  bind('r-tl', 'TL', (v) => `${fmtNum(v, 0)} ms`);
  bind('r-cl', 'CL', (v) => `${fmtNum(v, 2)} ms`);
  bindSeg(root, 'seg-inherit', state, 'inherit', () => {
    state.inherit = state.inherit === 'on' || state.inherit === true;
    // bindSeg state[key] = 'on'|'off' yazar; boolean'a çevir
    if (state.inherit === 'on') state.inherit = true;
    else if (state.inherit === 'off') state.inherit = false;
  });

  const inheritOn = () => state.inherit === true || state.inherit === 'on';

  function step(dt) {
    state.simT += dt;
    if (state.simT > 1e7) { resetSim(false); return; }
    const tasks = state.tasks, mutex = state.mutex;
    const T = tasks;
    // periyodik release
    ['H', 'M', 'L'].forEach((k) => {
      const tk = T[k];
      if (state.simT >= tk.next) {
        // biriken periyotları atla
        while (tk.next <= state.simT) tk.next += tk.period;
        if (tk.state === 'idle') {
          tk.state = 'ready';
          tk.remaining = k === 'H' ? CH : k === 'M' ? CM : state.CL;
          if (k === 'H') { tk.waitStart = state.simT; tk.startT = null; tk.needMutex = true; }
          if (k === 'L') { tk.needMutex = true; }
        }
      }
    });
    // H veya L mutex bekliyorsa blocked'a al
    ['H', 'L'].forEach((k) => {
      const tk = T[k];
      if (tk.state === 'ready' && tk.needMutex && !tk.hasMutex && mutex.owner && mutex.owner !== k) {
        tk.state = 'blocked';
        if (!mutex.waiters.includes(k)) mutex.waiters.push(k);
      }
    });
    // etkin öncelik
    const boost = inheritOn() && mutex.owner === 'L' && (T.H.state === 'blocked' || mutex.waiters.includes('H'));
    const eff = { H: 3, M: 2, L: boost ? 3 : 1 };
    // hazır görevler
    const ready = ['H', 'M', 'L'].filter((k) => T[k].state === 'ready' || T[k].state === 'running');
    let run = null;
    if (ready.length) {
      ready.sort((a, b) => (eff[b] - eff[a]) || (T[b].prio - T[a].prio) || (a === 'H' ? -1 : 1));
      run = ready[0];
    }
    // çalıştır
    if (run) {
      const tk = T[run];
      if (tk.needMutex && !tk.hasMutex) {
        if (!mutex.owner) { mutex.owner = run; tk.hasMutex = true; tk.needMutex = false; mutex.waiters = mutex.waiters.filter((w) => w !== run); }
        else { tk.state = 'blocked'; run = null; }
      }
    }
    if (run) {
      const tk = T[run];
      if (tk.state !== 'running') {
        tk.state = 'running';
        if (run === 'H' && tk.startT == null) {
          tk.startT = state.simT;
          const wait = Math.max(0, state.simT - (tk.waitStart ?? state.simT));
          state.lastWait = wait;
          if (inheritOn()) state.maxWaitOn = Math.max(state.maxWaitOn, wait); else state.maxWaitOff = Math.max(state.maxWaitOff, wait);
        }
      }
      tk.remaining -= dt;
      if (tk.remaining <= 1e-6) {
        tk.remaining = 0; tk.state = 'idle';
        if (tk.hasMutex) {
          tk.hasMutex = false;
          if (mutex.owner === run) {
            mutex.owner = null;
            mutex.waiters.slice().forEach((wk) => {
              if (T[wk].state === 'blocked') {
                T[wk].state = 'ready';
                mutex.waiters = mutex.waiters.filter((w) => w !== wk);
              }
            });
          }
        }
      }
    }
    // running olmayan hazır görevlerin state'ini ready yap
    ['H', 'M', 'L'].forEach((k) => { if (T[k].state === 'running' && k !== run) T[k].state = 'ready'; });
    // örnek kaydet
    const sample = { t: state.simT, run: run || 'IDLE', owner: mutex.owner, boost, hState: T.H.state, mState: T.M.state, lState: T.L.state };
    state.history.push(sample);
    const cutoff = state.simT - 30;
    while (state.history.length && state.history[0].t < cutoff) state.history.shift();
    // readouts
    const U = CH / state.TH + CM / state.TM + state.CL / state.TL;
    const inv = !inheritOn() && T.H.state === 'blocked' && mutex.owner === 'L' && (T.M.state === 'running' || T.M.state === 'ready');
    setRO(root, 'ro-util', `%${Math.round(U * 100)}`);
    setRO(root, 'ro-wait', `${fmtNum(state.lastWait, 2)} / ${fmtNum(inheritOn() ? state.maxWaitOn : state.maxWaitOff, 2)} ms`);
    setRO(root, 'ro-inv', inv ? 'VAR · H bloke, M hazır' : (T.H.state === 'blocked' ? 'H mutex bekliyor (devir var)' : 'yok'));
    setRO(root, 'ro-state', run ? run : 'IDLE');
    setRO(root, 'ro-mutex', mutex.owner ? `${mutex.owner} tutuyor` : 'serbest');
    setRO(root, 'ro-lprio', boost ? '3 (devraldı ↑)' : '1');
  }

  let raf = 0, last = performance.now();
  const loop = (now) => {
    const dtReal = Math.min(0.05, (now - last) / 1000); last = now;
    // 1 gerçek saniye = 9 sim ms, 0.025 ms alt adımlar
    let remain = dtReal * 9;
    while (remain > 0) { const st = Math.min(0.025, remain); step(st); remain -= st; }
    draw();
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop); last = performance.now();

  function draw() {
    prepare();
    labBg(ctx, '#ff7d9c', '#6ee7b7');
    const t = state.simT;
    const inherit = inheritOn();
    // ---- Üst: Gantt ----
    panelCard(ctx, 18, 14, 1244, 266, { accent: C.pink });
    pTitle(ctx, 38, 42, `ZAMAN ÇİZELGESİ · son 30 ms · H: C=${CH} ms / T=${fmtNum(state.TH, 1)} ms · M: C=${CM} ms / T=${fmtNum(state.TM, 1)} ms · L: C=${fmtNum(state.CL, 2)} ms / T=${state.TL} ms`, C.pink);
    const gx = 40, gy = 62, labelW = 140, gw = 1200, win = 30;
    const t1 = Math.max(win, t + 0.5), t0 = t1 - win;
    const tx = (v) => gx + labelW + ((v - t0) / win) * gw;
    for (let i = 0; i <= 6; i++) {
      const xx = gx + labelW + (gw * i) / 6;
      line(ctx, xx, gy, xx, gy + 186, { color: 'rgba(255,255,255,0.05)', lw: 1 });
      text(ctx, `${Math.max(0, t0 + (win * i) / 6).toFixed(0)} ms`, xx, gy + 204, { size: 9, family: 'mono', color: 'rgba(196,214,240,0.42)', align: 'center' });
    }
    const rows = [
      { key: 'H', label: 'H · öncelik 3', color: C.pink, y: gy + 4 },
      { key: 'M', label: 'M · öncelik 2', color: C.amber, y: gy + 40 },
      { key: 'L', label: 'L · öncelik 1' + (inherit ? ' (+devir)' : ''), color: C.green, y: gy + 76 },
      { key: 'IDLE', label: 'CPU boşta', color: 'rgba(170,190,216,0.55)', y: gy + 112 },
      { key: 'MUTEX', label: 'MUTEX sahibi', color: C.violet, y: gy + 148 },
    ];
    rows.forEach((r) => {
      text(ctx, r.label, gx, r.y + 15, { size: 10.8, family: 'mono', weight: 700, color: r.color, baseline: 'middle' });
      rr(ctx, gx + labelW, r.y, gw, 26, 6, 'rgba(255,255,255,0.03)', 'rgba(255,255,255,0.05)', 1);
    });
    // örneklerden blokları çiz
    const hist = state.history;
    for (let i = 1; i < hist.length; i++) {
      const s = hist[i];
      const x0 = Math.max(tx(hist[i - 1].t), tx(t0));
      const x1 = Math.min(tx(s.t), tx(t1));
      if (x1 <= x0) continue;
      const r = rows.find((rw) => rw.key === s.run);
      if (r && s.run !== 'IDLE') rr(ctx, x0, r.y + 2, Math.max(1.5, x1 - x0), 22, 3, withAlpha(r.color, 0.82));
      if (s.run === 'IDLE') rr(ctx, x0, rows[3].y + 2, Math.max(1.5, x1 - x0), 22, 3, withAlpha('rgba(170,190,216,0.8)', 0.35));
      if (s.owner) {
        const col = s.owner === 'H' ? C.pink : C.violet;
        rr(ctx, x0, rows[4].y + 2, Math.max(1.5, x1 - x0), 22, 3, withAlpha(col, s.owner === 'L' && s.boost ? 0.9 : 0.5));
        if (s.owner === 'L' && s.boost && x1 - x0 > 16 && i % 8 === 0) line(ctx, x0, rows[4].y + 3, x0 + 8, rows[4].y + 23, { color: 'rgba(255,255,255,0.5)', lw: 1.4 });
      }
    }
    // imleç
    const cx = clamp(tx(t), gx + labelW, gx + labelW + gw);
    line(ctx, cx, gy, cx, gy + 184, { color: '#fff', lw: 1.5, alpha: 0.7 });
    circle(ctx, cx, gy, 4, { fill: '#fff' });
    const modeTxt = inherit ? 'Öncelik devri AÇIK: L, H’nin önceliğini geçici devralır → M araya giremez' : 'Öncelik devri KAPALI: M, kilidi tutan L’yi keser → H uzun süre bekler (inversion)';
    text(ctx, modeTxt, 40, 262, { size: 10.8, family: 'mono', weight: 600, color: inherit ? C.green : C.amber });

    // ---- Alt sol: görev & mutex durumu ----
    panelCard(ctx, 18, 292, 620, 214, { accent: C.green });
    pTitle(ctx, 38, 320, 'GÖREV DURUMLARI & MUTEX', C.green);
    const T = state.tasks;
    const list = [
      ['H', `öncelik 3 · ${T.H.state === 'blocked' ? 'BLOCKED (mutex)' : T.H.state.toUpperCase()}`, C.pink],
      ['M', `öncelik 2 · ${T.M.state.toUpperCase()}`, C.amber],
      ['L', `öncelik 1 → etkin ${T.L.state === 'running' && state.mutex.owner === 'L' && inherit ? '3 ↑' : '1'} · ${T.L.state.toUpperCase()}`, C.green],
    ];
    list.forEach((tk, i) => {
      const xx = 38 + i * 200;
      flowNode(ctx, xx + 94, 368, 184, 58, tk[0], tk[1], { color: tk[2], active: state.history.length && state.history[state.history.length - 1].run === tk[0], t, size: 12.5 });
    });
    // mutex kutusu
    const owner = state.mutex.owner;
    rr(ctx, 38, 412, 580, 46, 10, owner ? withAlpha(C.violet, 0.16) : 'rgba(255,255,255,0.03)', withAlpha(owner ? C.violet : C.soft, owner ? 0.65 : 0.25), 1.2);
    text(ctx, `MUTEX (I²C1 / paylaşılan kaynak): ${owner ? owner + ' tutuyor' : 'serbest'}${state.mutex.waiters.length ? ' · bekleyen: ' + state.mutex.waiters.join(', ') : ''}`, 52, 440, { size: 11, family: 'mono', weight: 700, color: owner ? C.violet : 'rgba(214,228,248,0.76)' });
    text(ctx, 'H her periyotta mutex’i alıp 0,4 ms çalışır; L kilidi C_L süresince tutar; M mutex kullanmaz.', 38, 482, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });

    // ---- Alt sağ: kullanım & AI ─---
    panelCard(ctx, 650, 292, 612, 214, { accent: C.amber });
    pTitle(ctx, 670, 320, 'İŞLEMCİ KULLANIMI & ÖNCELİK DEVRİ', C.amber);
    const U = CH / state.TH + CM / state.TM + state.CL / state.TL;
    progressBar(ctx, 670, 346, 560, 12, U, { color: U > 1 ? C.red : C.amber, label: 'U = CH/TH + CM/TM + CL/TL', right: `%${Math.round(U * 100)}` });
    progressBar(ctx, 670, 394, 560, 12, clamp((inherit ? state.maxWaitOn : state.maxWaitOff) / 10, 0, 1), { color: C.pink, label: 'H en uzun bekleme', right: `${fmtNum(inherit ? state.maxWaitOn : state.maxWaitOff, 2)} ms` });
    rr(ctx, 670, 424, 560, 64, 10, 'rgba(255,255,255,0.032)', withAlpha(C.violet, 0.28), 1.1);
    text(ctx, inherit ? 'Öncelik devri açık: H beklerken L’nin etkin önceliği 3 olur;' : 'Öncelik devri kapalı: M hazır olduğunda L’yi keser, H daha çok bekler;', 684, 450, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.84)' });
    text(ctx, inherit ? 'kilit C_L’de bırakılır, H hemen çalışır.' : 'klasik priority inversion senaryosu (Mars Pathfinder 1997).', 684, 472, { size: 10.4, family: 'mono', color: 'rgba(214,228,248,0.72)' });
  }

  return { destroy() { cancelAnimationFrame(raf); } };
}

void arrow; void circle; void mod;
