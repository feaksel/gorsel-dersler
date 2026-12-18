// Lab 01 — Kayıt Seviyesi GPIO & Blink
// RCC_AHB1ENR, GPIOA_MODER, GPIOA_ODR / BSRR bitlerini tıklayarak PA5 LED'ini ve pin sinyalini sür.
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO } from './common.js';

const { clamp, withAlpha, text, line, circle, arrow, panel, roundRect, mod } = D;
const { C, pTitle, panelCard, rr, bitsRow, registerBox } = X;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="GPIO register bitleri, çip, LED ve PA5 osiloskobu"></canvas></div>
    <div class="lab-controls">
      ${ctlToggle('sw-auto', 'Otomatik blink', true, 'çıkış kipi açıkken PA5’i set/reset eder')}
      ${ctlSlider('r-delay', 'Yarım periyot (ms)', 20, 1000, 10, 250, (v) => `${v} ms`)}
      ${ctlSeg('seg-write', 'Yazma yöntemi', [{ v: 'bsrr', l: 'BSRR (atomik)' }, { v: 'odr', l: 'ODR read-modify-write' }], 'bsrr')}
    </div>
    <div class="bit-panel">
      <div class="bit-reg">
        <div class="bit-reg-head"><span class="bit-reg-name">RCC_AHB1ENR</span><span class="bit-reg-addr">0x4002 3830</span></div>
        <div class="bit-grid" id="grid-rcc">
          ${['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((p, i) => `<button type="button" class="bit-cell ${i === 0 ? 'hot' : ''}" data-bit="rcc${i}" title="GPIO${p}EN (bit ${i})">${p}</button>`).join('')}
        </div>
        <div class="bit-labels"><span>bit 7</span><span>GPIOAEN = bit 0</span><span>bit 0</span></div>
        <div class="bit-reg-val" data-val="rcc">0x0000 0000</div>
      </div>
      <div class="bit-reg">
        <div class="bit-reg-head"><span class="bit-reg-name">GPIOA_MODER · PA5</span><span class="bit-reg-addr">0x4002 0000 · bit [11:10]</span></div>
        <div class="bit-grid" id="seg-moder" style="grid-template-columns:repeat(4,1fr);gap:4px">
          <button type="button" class="bit-cell" data-v="0" title="00 giriş">00 Giriş</button>
          <button type="button" class="bit-cell active-mod" data-v="1" title="01 çıkış">01 Çıkış</button>
          <button type="button" class="bit-cell" data-v="2" title="10 alternatif işlev">10 AF</button>
          <button type="button" class="bit-cell" data-v="3" title="11 analog">11 Analog</button>
        </div>
        <div class="bit-labels"><span>MODER[11:10]</span><span>çıkış = 01</span></div>
        <div class="bit-reg-val" data-val="moder">00 · giriş</div>
      </div>
      <div class="bit-reg">
        <div class="bit-reg-head"><span class="bit-reg-name">GPIOA_BSRR / ODR</span><span class="bit-reg-addr">0x4002 0018 / 0x14</span></div>
        <div class="btn-row">
          <button type="button" class="chip-btn" id="btn-set" data-bit="set">SET · BS5 (1&lt;&lt;5)</button>
          <button type="button" class="chip-btn danger" id="btn-reset" data-bit="reset">RESET · BR5 (1&lt;&lt;21)</button>
          <button type="button" class="chip-btn" id="btn-odr" data-bit="odr">ODR bit5 toggle</button>
        </div>
        <div class="bit-labels" style="margin-top:8px"><span>atomik yazma: BSRR = 0x00000020 / 0x00200000</span></div>
        <div class="bit-reg-val" data-val="last">son yazma: —</div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-clk', l: 'GPIOA saati' }, { id: 'ro-mode', l: 'PA5 kipi' }, { id: 'ro-pin', l: 'PA5 pini' },
        { id: 'ro-led', l: 'LD2 LED' }, { id: 'ro-freq', l: 'Blink frekansı' }, { id: 'ro-warn', l: 'Durum' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = {
    rcc: false, moder: 0, odr: 0, lastBsrr: '—', auto: true, delay: 250, writeMode: 'bsrr',
    simT: 0, events: [], lastToggleT: 0,
  };
  const $ = (sel) => root.querySelector(sel);
  const moderNames = ['00 · giriş (Hi-Z)', '01 · çıkış (push-pull)', '10 · alternatif işlev', '11 · analog'];
  const warn = () => {
    if (!state.rcc) return 'GPIOA saati kapalı — yazmalar yok sayılıyor';
    if (state.moder !== 1) return 'PA5 çıkış değil — LED sürülmez';
    if (state.writeMode === 'odr') return 'ODR RMW: kesme yarışı riski';
    return 'Akış normal';
  };
  const pinOn = () => state.rcc && state.moder === 1 && ((state.odr >> 5) & 1) === 1;

  function syncUI() {
    // RCC bitleri
    const rccVal = state.rcc ? 1 : 0;
    root.querySelectorAll('#grid-rcc .bit-cell').forEach((b, i) => b.classList.toggle('on', i === 0 ? state.rcc : false));
    root.querySelector('[data-val="rcc"]').textContent = `0x${rccVal.toString(16).toUpperCase().padStart(8, '0')}`;
    root.querySelectorAll('#seg-moder .bit-cell').forEach((b) => b.classList.toggle('on', Number(b.dataset.v) === state.moder));
    root.querySelector('[data-val="moder"]').textContent = moderNames[state.moder];
    root.querySelector('[data-val="last"]').textContent = `son yazma: ${state.lastBsrr}`;
    // readoutlar
    setRO(root, 'ro-clk', state.rcc ? 'AÇIK (1)' : 'KAPALI (0)');
    setRO(root, 'ro-mode', ['00 giriş', '01 çıkış', '10 AF', '11 analog'][state.moder]);
    if (!state.rcc) setRO(root, 'ro-pin', 'saat yok');
    else if (state.moder === 0) setRO(root, 'ro-pin', 'Hi-Z (giriş)');
    else if (state.moder === 1) setRO(root, 'ro-pin', pinOn() ? '1 · 3,3 V' : '0 · 0 V');
    else if (state.moder === 2) setRO(root, 'ro-pin', 'alternatif işlev');
    else setRO(root, 'ro-pin', 'analog');
    setRO(root, 'ro-led', pinOn() ? 'YANIYOR' : 'SÖNÜK');
    setRO(root, 'ro-freq', state.auto && state.rcc && state.moder === 1 ? `${(1000 / (2 * state.delay)).toFixed(2)} Hz` : '—');
    setRO(root, 'ro-warn', warn());
  }

  function setPin(level, via) {
    if (!state.rcc) { state.lastBsrr = `${via} yok sayıldı (saat kapalı)`; syncUI(); return; }
    if (state.moder !== 1) { state.lastBsrr = `${via} yok sayıldı (çıkış değil)`; syncUI(); return; }
    const prev = ((state.odr >> 5) & 1) === 1 ? 1 : 0;
    if (level) state.odr |= (1 << 5); else state.odr &= ~(1 << 5);
    state.lastBsrr = via;
    if (prev !== level) record(level);
    syncUI();
  }
  function record(level) {
    const t = state.simT;
    if (!state.events.length) state.events.push({ t: 0, v: level });
    else state.events.push({ t, v: level });
    if (state.events.length > 400) state.events.shift();
  }

  // Olaylar
  root.querySelector('#grid-rcc').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-bit]'); if (!b) return;
    if (b.dataset.bit === 'rcc0') {
      state.rcc = !state.rcc;
      state.lastBsrr = state.rcc ? 'RCC_AHB1ENR.GPIOAEN = 1' : 'RCC_AHB1ENR.GPIOAEN = 0';
      if (!state.rcc) { record(0); }
      syncUI();
    }
  });
  root.querySelector('#seg-moder').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-v]'); if (!b) return;
    if (!state.rcc) { state.lastBsrr = 'MODER yok sayıldı (saat kapalı)'; syncUI(); return; }
    state.moder = Number(b.dataset.v);
    state.lastBsrr = `MODER[11:10] = 0b${state.moder.toString(2).padStart(2, '0')}`;
    if (state.moder !== 1) record(0);
    syncUI();
  });
  root.querySelector('#btn-set').addEventListener('click', () => setPin(1, state.writeMode === 'bsrr' ? 'BSRR = 0x00000020 (BS5)' : 'ODR |= (1<<5)'));
  root.querySelector('#btn-reset').addEventListener('click', () => setPin(0, state.writeMode === 'bsrr' ? 'BSRR = 0x00200000 (BR5)' : 'ODR &= ~(1<<5)'));
  root.querySelector('#btn-odr').addEventListener('click', () => setPin(pinOn() ? 0 : 1, state.writeMode === 'bsrr' ? 'BSRR (ODR toggle)' : 'ODR ^= (1<<5)'));
  bindToggle(root, 'sw-auto', state, 'auto', () => { state.lastToggleT = state.simT; syncUI(); });
  bindRange(root, 'r-delay', state, 'delay', (v) => `${v} ms`, () => syncUI());
  bindSeg(root, 'seg-write', state, 'writeMode', () => syncUI());
  syncUI();
  record(0);

  let raf = 0, last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    state.simT += dt;
    if (state.auto && state.rcc && state.moder === 1) {
      if (state.lastToggleT === 0) state.lastToggleT = state.simT;
      while (state.simT - state.lastToggleT >= state.delay / 1000) {
        state.lastToggleT += state.delay / 1000;
        const next = pinOn() ? 0 : 1;
        if (next) state.odr |= (1 << 5); else state.odr &= ~(1 << 5);
        state.lastBsrr = next ? 'BSRR = 0x00000020 (oto SET)' : 'BSRR = 0x00200000 (oto RESET)';
        record(next);
        syncUI();
      }
    }
    draw(state.simT);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  last = performance.now();

  function draw(t) {
    prepare();
    labBg(ctx, '#ff7d9c', '#ffb347');
    const on = pinOn();
    // ---- Sol: register blokları ----
    registerBox(ctx, 18, 14, 410, {
      name: 'RCC_AHB1ENR', addr: '0x4002 3830', accent: C.pink, highlight: state.rcc ? 'GPIOAEN' : null, t, fieldH: 34, titleH: 28,
      fields: [
        { name: 'GPIOAEN', bits: 1, color: C.pink, bitsText: '1' },
        { name: 'B', bits: 1, color: C.violet }, { name: 'C', bits: 1, color: C.violet }, { name: 'D', bits: 1, color: C.violet },
        { name: 'res', bits: 4, color: 'rgba(150,170,198,0.55)' },
        { name: 'DMA1EN', bits: 1, color: C.green }, { name: 'DMA2EN', bits: 1, color: C.green },
        { name: 'reserved', bits: 22, color: 'rgba(150,170,198,0.45)' },
      ],
      note: state.rcc ? 'GPIOA saati açık · kayıt yazmaları geçerli' : 'GPIOA saati kapalı · GPIOA yazmaları yok sayılır',
    });
    registerBox(ctx, 18, 168, 410, {
      name: 'GPIOA_MODER', addr: '0x4002 0000', accent: C.amber, highlight: 'PA5', t, fieldH: 34, titleH: 28,
      fields: [
        { name: 'PA0–PA4', bits: 10, color: C.violet },
        { name: 'PA5', bits: 2, color: C.amber, bitsText: ['00', '01', '10', '11'][state.moder] },
        { name: 'PA6–PA15', bits: 20, color: C.violet },
      ],
      note: `MODER[11:10] = 0b${state.moder.toString(2).padStart(2, '0')} · ${moderNames[state.moder]}`,
    });
    registerBox(ctx, 18, 322, 410, {
      name: 'GPIOA_BSRR', addr: '0x4002 0018', accent: C.green, highlight: state.lastBsrr.includes('RESET') ? 'BR[15:0]' : state.lastBsrr.includes('SET') ? 'BS[15:0]' : null, t, fieldH: 34, titleH: 28,
      fields: [
        { name: 'BS[15:0]', bits: 16, color: C.green, bitsText: 'PA5 = bit 5 → 0x0020' },
        { name: 'BR[15:0]', bits: 16, color: C.pink, bitsText: 'PA5 = bit 21 → 0x200000' },
      ],
      note: `son işlem: ${state.lastBsrr}`,
    });
    rr(ctx, 18, 448, 410, 54, 12, 'rgba(255,255,255,0.035)', withAlpha(C.violet, 0.3), 1.1);
    text(ctx, 'Sıra: 1) RCC_AHB1ENR.GPIOAEN=1  2) MODER=01', 34, 470, { size: 11, family: 'mono', weight: 700, color: C.violet });
    text(ctx, '3) BSRR BS5=1 yak · BR5=1 söndür (atomik)', 34, 490, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.82)' });

    // ---- Orta: çip → GPIOA → PA5 → LED ----
    panelCard(ctx, 448, 14, 360, 492, { accent: C.pink });
    pTitle(ctx, 468, 42, 'DONANIM YOLU', C.pink);
    X.chip(ctx, 552, 168, 124, 124, 'STM32', { color: state.rcc ? C.pink : 'rgba(160,180,210,0.6)', sub: 'F446RE', pins: 6, t, labelSize: 18, alive: state.rcc, glow: 14 });
    // GPIOA bloğu
    rr(ctx, 660, 106, 124, 64, 10, state.rcc ? withAlpha(C.amber, 0.14) : 'rgba(255,255,255,0.035)', withAlpha(state.rcc ? C.amber : C.soft, 0.5), 1.3);
    text(ctx, 'GPIOA', 722, 132, { size: 13, family: 'mono', weight: 700, color: C.amber, align: 'center' });
    text(ctx, `MODER ${['00', '01', '10', '11'][state.moder]}`, 722, 152, { size: 10, family: 'mono', color: 'rgba(220,234,250,0.8)', align: 'center' });
    line(ctx, 616, 168, 660, 140, { color: withAlpha(state.rcc ? C.amber : C.soft, 0.55), lw: 2, dash: state.rcc ? [] : [4, 5] });
    // PA5 hattı
    const wireOn = state.rcc && state.moder === 1;
    line(ctx, 722, 170, 722, 300, { color: withAlpha(wireOn ? (on ? C.green : C.ink) : C.soft, 0.7), lw: 2.6, dash: wireOn ? [] : [5, 5] });
    text(ctx, 'PA5', 740, 220, { size: 11.5, family: 'mono', weight: 700, color: C.amber });
    // LED
    X.led(ctx, 722, 350, 40, wireOn && on ? 1 : 0, C.green, { label: wireOn ? (on ? 'PA5 = 1 · YANIYOR' : 'PA5 = 0 · SÖNÜK') : 'çıkış değil', alpha: 1 });
    // pin durumu etiketi
    const pinColor = !state.rcc ? 'rgba(170,190,216,0.7)' : state.moder === 0 ? C.sky : state.moder === 1 ? (on ? C.green : C.pink) : state.moder === 2 ? C.violet : C.amber;
    rr(ctx, 474, 300, 200, 46, 10, withAlpha(pinColor, 0.14), withAlpha(pinColor, 0.5), 1.2);
    text(ctx, 'PA5 ÇIKIŞI', 486, 320, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(pinColor, 0.8) });
    text(ctx, !state.rcc ? 'SAAT KAPALI' : state.moder === 0 ? 'Hi-Z' : state.moder === 1 ? (on ? '1 · 3.3 V' : '0 · 0 V') : state.moder === 2 ? 'AF' : 'ANALOG', 486, 338, { size: 14, family: 'mono', weight: 700, color: pinColor });
    // durum kutusu
    rr(ctx, 468, 424, 320, 60, 11, withAlpha(state.rcc ? (on ? C.green : C.pink) : C.red, 0.11), withAlpha(state.rcc ? (on ? C.green : C.pink) : C.red, 0.4), 1.2);
    text(ctx, state.rcc ? 'RCC.AHB1ENR.GPIOAEN = 1' : 'RCC.AHB1ENR.GPIOAEN = 0', 484, 448, { size: 11, family: 'mono', weight: 700, color: state.rcc ? C.green : C.red });
    text(ctx, state.rcc ? 'GPIOA çevre birimi saat alıyor' : 'GPIOA çevre birimi saatsiz (yazma yok)', 484, 468, { size: 10.2, family: 'mono', color: 'rgba(214,228,248,0.7)' });

    // ---- Sağ: osiloskop ----
    panelCard(ctx, 822, 14, 440, 492, { accent: C.green });
    pTitle(ctx, 842, 42, 'PA5 · OSİLOSKOP (son 4 s)', C.green);
    // ızgara
    const sx = 842, sy = 62, sw = 400, sh = 200;
    rr(ctx, sx, sy, sw, sh, 10, 'rgba(5,10,19,0.72)', withAlpha(C.green, 0.24), 1.2);
    for (let i = 1; i < 8; i++) line(ctx, sx + (sw * i) / 8, sy, sx + (sw * i) / 8, sy + sh, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    for (let j = 1; j < 4; j++) line(ctx, sx, sy + (sh * j) / 4, sx + sw, sy + (sh * j) / 4, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, '3.3 V', sx + 6, sy + 18, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.5)' });
    text(ctx, '0 V', sx + 6, sy + sh - 8, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.5)' });
    const win = 4.0, t1 = Math.max(win, state.simT), t0 = t1 - win;
    const hiY = sy + 40, loY = sy + sh - 40;
    // geçmiş olayları çiz
    const ev = state.events;
    if (ev.length) {
      // pencere başındaki seviye
      let lvl = 0;
      for (const e of ev) { if (e.t <= t0) lvl = e.v; else break; }
      ctx.save();
      ctx.strokeStyle = wireOn ? C.green : 'rgba(170,190,216,0.65)'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      if (wireOn) { ctx.shadowColor = C.green; ctx.shadowBlur = 8; }
      ctx.beginPath();
      ctx.moveTo(sx, lvl ? hiY : loY);
      for (const e of ev) {
        if (e.t < t0) continue;
        if (e.t > t1) break;
        const px = sx + ((e.t - t0) / win) * sw;
        ctx.lineTo(px, lvl ? hiY : loY);
        ctx.lineTo(px, e.v ? hiY : loY);
        lvl = e.v;
      }
      ctx.lineTo(sx + sw, lvl ? hiY : loY);
      ctx.stroke();
      ctx.restore();
    }
    if (!wireOn) text(ctx, state.moder === 0 ? 'GİRİŞ · Hi-Z' : state.moder === 2 ? 'ALTERNATİF İŞLEV' : state.moder === 3 ? 'ANALOG' : 'SAAT KAPALI', sx + sw / 2, sy + sh / 2 + 5, { size: 15, family: 'mono', weight: 700, color: 'rgba(214,228,248,0.7)', align: 'center' });
    // tarama imleci
    const scanX = sx + mod(t * 0.35, 1) * sw;
    line(ctx, scanX, sy, scanX, sy + sh, { color: withAlpha(C.green, 0.3), lw: 1.2 });
    // ölçümler
    const freq = state.auto && wireOn ? 1000 / (2 * state.delay) : 0;
    const meas = [
      ['Periyot', wireOn && state.auto ? `${(2 * state.delay / 1000).toFixed(2)} s` : '—', C.green],
      ['Frekans', freq ? `${freq.toFixed(2)} Hz` : '—', C.amber],
      ['Duty', wireOn && state.auto ? '%50' : '—', C.violet],
      ['Pin', !state.rcc ? 'saat yok' : state.moder === 1 ? (on ? '1 (3.3 V)' : '0 (0 V)') : 'yüksek Z', C.pink],
    ];
    meas.forEach((m, i) => {
      const xx = 842 + (i % 2) * 204, yy = 284 + Math.floor(i / 2) * 58;
      rr(ctx, xx, yy, 194, 48, 10, 'rgba(255,255,255,0.032)', withAlpha(m[2], 0.26), 1.1);
      text(ctx, m[0], xx + 12, yy + 18, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(m[2], 0.82) });
      text(ctx, m[1], xx + 12, yy + 39, { size: 13.5, family: 'mono', weight: 700, color: '#f5f8fd' });
    });
    // uyarı / durum kutusu
    const isWarn = !!warn().match(/kapalı|değil|risk/);
    rr(ctx, 842, 412, 400, 72, 11, withAlpha(isWarn ? C.amber : C.green, 0.11), withAlpha(isWarn ? C.amber : C.green, 0.42), 1.2);
    text(ctx, isWarn ? 'DİKKAT' : 'DURUM', 858, 436, { size: 9.8, family: 'mono', weight: 700, color: isWarn ? C.amber : C.green });
    text(ctx, warn(), 858, 460, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(232,241,252,0.88)', maxWidth: 368 });
  }

  return { destroy() { cancelAnimationFrame(raf); } };
}
