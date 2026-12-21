// Lab 06 — Bring-up Test Sırası: direnç kontrolü, akım sınırlı ilk enerji, ray/saat doğrulama, kısa devre senaryosu
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum, LW, LH } from './common.js';

const DEFAULTS = { vset: 5.0, ilim: 0.25, fault: false };

/** Güç kaynağı + kart yükü basit Ohm kanunu modeli. */
export function simulateBringup(state) {
  const { powered, inspected, measured, verified, vset, ilim, fault } = state;
  const R_IDLE = 5.0 / 0.108; // 5 V'ta 108 mA boşta akım → ≈ 46,3 Ω
  const R_SHORT = 0.8; // 3V3 kısa devre eşdeğeri
  const out = {
    v5: 0, v33: 0, v12: 0, i: 0, ripple: 0, clock: 0, cc: false, overV: false, overI: false, faulted: false,
    status: 'off', msg: 'Çıkış kapalı. Önce muayene ve direnç ölçümü, sonra akım sınırı.', col: '#94a3b8',
  };
  if (state.faultedLatch) {
    return { ...out, faulted: true, status: 'fault', col: '#fb7185', msg: state.faultedLatch };
  }
  if (!powered) return out;
  const R = fault ? R_SHORT : R_IDLE;
  const iDemand = vset / R;
  const cc = iDemand > ilim + 1e-9;
  const i = Math.min(iDemand, ilim);
  const v5 = i * R; // CC modunda kaynak gerilimi çöker
  if (vset > 5.6) {
    return { ...out, faulted: true, overV: true, status: 'fault', col: '#fb7185', msg: 'Aşırı gerilim! 5 V kart için V_ayar çok yüksek — enerji kesildi.' };
  }
  if (fault && ilim > 0.5) {
    return { ...out, faulted: true, overI: true, status: 'fault', col: '#fb7185', msg: 'Aşırı akım! Kısa devrede akım sınırı çok yüksek (~1 A) — kart ısındı.' };
  }
  out.v5 = v5; out.i = i; out.cc = cc;
  if (cc) {
    // sınır devrede: gerilim çöker, raylar düşük kalır
    out.v33 = Math.max(0, v5 - 0.15);
    out.v12 = 0;
    out.status = fault ? 'limit' : 'cc';
    out.ripple = 0;
    out.clock = 0;
    out.col = fault ? '#fbbf24' : '#fbbf24';
    out.msg = fault
      ? 'Kısa devre! Akım sınırı devrede, gerilim çöktü (CC modu) — kart güvende kaldı.'
      : 'Akım sınırı çok düşük: kaynak CC moduna girdi, kart tam gerilime ulaşamıyor.';
    return out;
  }
  out.v33 = v5 >= 3.45 ? 3.31 : Math.max(0, v5 - 0.14);
  out.v12 = v5 >= 3.3 ? 1.19 : 0;
  out.ripple = v5 >= 4.5 ? 18 : 0;
  out.clock = v5 >= 4.5 ? 8.0 : 0;
  if (v5 < 1.0) {
    out.status = 'weak'; out.col = '#fb7185'; out.msg = 'Gerilim çok düşük — V_ayar değerini 5,0 V’a getirin.';
  } else if (v5 < 4.5) {
    out.status = 'under'; out.col = '#fbbf24'; out.msg = `Düşük gerilim: 5 V giriş ${fmtNum(v5, 2)} V — 3V3/1V2 rayları çalışmaz.`;
  } else {
    out.status = 'ok'; out.col = '#4ade80';
    out.msg = verified ? '✓ Doğrulama tamam: 3V3 3,31 V · 1V2 1,19 V · ripple 18 mV · saat 8,000 MHz.' : 'Raylar yerinde: 3V3 3,31 V, 1V2 1,19 V, akım 108 mA. Saat ve ripple doğrulamasını yapın.';
  }
  return out;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Bring-up test sırası laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-vset', 'Kaynak gerilimi V_ayar', 1, 12, 0.1, 5.0, (v) => `${fmtNum(v, 1)} V`)}
      ${ctlSlider('r-ilim', 'Akım sınırı I_sınır', 0.05, 1.5, 0.05, 0.25, (v) => `${fmtNum(v, 2)} A`)}
      ${ctlToggle('t-fault', 'Kısa devre arızası senaryosu', false, 'Aç: 3V3 rayında 0,8 Ω kısa devre varmış gibi davran')}
    </div>
    <div class="lab-actions" role="group" aria-label="Test adımları">
      <button type="button" class="btn ghost small step-btn" id="bu-inspect">1 · Görsel muayene</button>
      <button type="button" class="btn ghost small step-btn" id="bu-measure">2 · Enerjisiz direnç ölçümü</button>
      <button type="button" class="btn primary small step-btn" id="bu-power">3 · Enerji ver</button>
      <button type="button" class="btn ghost small step-btn" id="bu-verify">4 · Rayları & saati doğrula</button>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-v5', l: '5 V giriş', big: true },
        { id: 'ro-v33', l: '3V3 rayı', big: true },
        { id: 'ro-v12', l: '1V2 çekirdek', big: true },
        { id: 'ro-i', l: 'Kaynak akımı' },
        { id: 'ro-rip', l: '3V3 ripple' },
        { id: 'ro-state', l: 'Durum' },
      ])}
    </div>
    <div class="lab-tip" id="bu-msg" role="status" aria-live="polite"></div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { vset: 5.0, ilim: 0.25, fault: false, inspected: false, measured: false, powered: false, verified: false, faultedLatch: '' };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindRange(root, 'r-vset', state, 'vset', (v) => `${fmtNum(v, 1)} V`);
  bindRange(root, 'r-ilim', state, 'ilim', (v) => `${fmtNum(v, 2)} A`);
  bindToggle(root, 't-fault', state, 'fault');
  const msgEl = root.querySelector('#bu-msg');
  const btnInspect = root.querySelector('#bu-inspect');
  const btnMeasure = root.querySelector('#bu-measure');
  const btnPower = root.querySelector('#bu-power');
  const btnVerify = root.querySelector('#bu-verify');
  const syncBtns = () => {
    btnInspect.classList.toggle('done', state.inspected);
    btnMeasure.classList.toggle('done', state.measured);
    btnPower.classList.toggle('done', state.powered && !simulateBringup(state).faulted);
    btnVerify.classList.toggle('done', state.verified);
    btnPower.textContent = state.powered ? '3 · Enerji kes' : '3 · Enerji ver';
  };
  btnInspect.addEventListener('click', () => { state.inspected = true; syncBtns(); });
  btnMeasure.addEventListener('click', () => { state.measured = true; syncBtns(); });
  btnPower.addEventListener('click', () => {
    if (state.powered) { state.powered = false; state.verified = false; state.faultedLatch = ''; syncBtns(); return; }
    if (!state.inspected || !state.measured) {
      state.powered = false; state.faultedLatch = '';
      msgEl.innerHTML = '<strong>Önce 1 ve 2:</strong> enerji vermeden önce görsel muayene ve enerjisiz direnç ölçümü yapılmalı.';
      return;
    }
    state.powered = true; state.verified = false; state.faultedLatch = '';
    // Anlık güvenlik değerlendirmesi (aşırı gerilim / aşırı akım kilidi)
    const sim = simulateBringup(state);
    if (sim.faulted) { state.faultedLatch = sim.msg; state.powered = false; state.verified = false; }
    syncBtns();
  });
  btnVerify.addEventListener('click', () => {
    const sim = simulateBringup(state);
    if (sim.status === 'ok' && state.powered) { state.verified = true; } else { state.verified = false; }
    syncBtns();
  });
  syncBtns();

  function draw(t) {
    prepare();
    labBg(ctx, '#5ad7e8', '#a3e635');
    const sim = simulateBringup(state);
    const poweredLive = state.powered && !sim.faulted;
    ro('ro-v5', `${fmtNum(sim.v5, 2)} V`);
    ro('ro-v33', `${fmtNum(sim.v33, 2)} V`);
    ro('ro-v12', `${fmtNum(sim.v12, 2)} V`);
    ro('ro-i', `${fmtNum(sim.i, 3)} A${sim.cc ? ' · CC' : ''}`);
    ro('ro-rip', sim.ripple ? `${fmtNum(sim.ripple, 0)} mV_pp` : '—');
    ro('ro-state', sim.faulted ? '✗ ARIZA' : sim.status === 'ok' ? (state.verified ? '✓ DOĞRULANDI' : '✓ ray ok') : sim.status === 'limit' ? '⚠ sınır devrede' : sim.status === 'off' ? 'kapalı' : '⚠ kontrol et');
    if (msgEl) {
      const html = `<strong>${sim.faulted ? 'Güvenlik uyarısı:' : sim.status === 'ok' ? 'Durum:' : 'Adım:'}</strong> ${sim.msg}`;
      if (msgEl.dataset.msg !== html) { msgEl.dataset.msg = html; msgEl.innerHTML = html; msgEl.style.borderColor = D.withAlpha(sim.col, 0.35); }
    }

    // ===== SOL: tezgâh kaynağı =====
    D.panel(ctx, 18, 16, 420, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'TEZGÂH GÜÇ KAYNAĞI', 38, 44, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.1 });
    D.panel(ctx, 38, 58, 380, 134, { fill: '#04121a', stroke: D.withAlpha('#5ad7e8', 0.4), r: 14 });
    D.text(ctx, 'V', 58, 86, { size: 11, family: 'mono', weight: 700, color: 'rgba(90,215,232,0.7)' });
    D.text(ctx, `${fmtNum(sim.v5, 2)} V`, 58, 132, { size: 40, family: 'display', weight: 600, color: sim.faulted ? '#fb7185' : '#5ad7e8' });
    D.text(ctx, 'I', 270, 86, { size: 11, family: 'mono', weight: 700, color: 'rgba(163,230,53,0.75)' });
    D.text(ctx, `${fmtNum(sim.i, 2)} A`, 270, 128, { size: 25, family: 'display', weight: 600, color: sim.cc ? '#fbbf24' : '#a3e635' });
    D.text(ctx, sim.cc ? 'CC · SINIR' : 'CV · sabit V', 270, 152, { size: 9.6, family: 'mono', weight: 700, color: sim.cc ? '#fbbf24' : 'rgba(214,228,246,0.56)' });
    D.text(ctx, `V_ayar ${fmtNum(state.vset, 1)} V`, 58, 166, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.66)' });
    D.text(ctx, `I_sınır ${fmtNum(state.ilim, 2)} A`, 220, 166, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.66)' });
    // düğmeler (çizim)
    const knob = (x, y, lab, ang, col) => {
      D.circle(ctx, x, y, 30, { fill: '#0c1520', stroke: 'rgba(255,255,255,0.18)', lw: 2 });
      D.line(ctx, x, y, x + 20 * Math.cos(ang), y + 20 * Math.sin(ang), { color: col, lw: 3 });
      D.text(ctx, lab, x, y + 48, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
    };
    knob(110, 252, 'gerilim', -2.3 + ((state.vset - 1) / 11) * 2.2, '#5ad7e8');
    knob(220, 252, 'akım sınırı', -2.3 + ((state.ilim - 0.05) / 1.45) * 2.2, '#fbbf24');
    // kısa devre göstergesi
    D.panel(ctx, 292, 222, 126, 58, { fill: state.fault ? 'rgba(251,113,133,0.12)' : 'rgba(255,255,255,0.03)', stroke: state.fault ? 'rgba(251,113,133,0.5)' : 'rgba(255,255,255,0.08)', r: 10 });
    D.text(ctx, state.fault ? 'KISA DEVRE' : 'yük normal', 355, 246, { size: 10, family: 'mono', weight: 700, color: state.fault ? '#fb7185' : 'rgba(214,228,246,0.6)', align: 'center' });
    D.text(ctx, state.fault ? '3V3 ↔ GND 0,8 Ω' : 'R_yük ≈ 46,3 Ω', 355, 266, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'center' });
    // adım kontrol listesi
    const steps = [
      ['01', 'Görsel muayene', state.inspected],
      ['02', 'Enerjisiz direnç ölçümü', state.measured],
      ['03', 'Akım sınırlı ilk enerji', state.powered && !sim.faulted],
      ['04', 'Ray + saat doğrulama', state.verified],
    ];
    steps.forEach(([no, lab, done], i) => {
      const y = 332 + i * 38;
      const col = done ? '#4ade80' : 'rgba(214,228,246,0.5)';
      D.circle(ctx, 62, y, 11, { fill: done ? D.withAlpha('#4ade80', 0.18) : 'rgba(255,255,255,0.04)', stroke: D.withAlpha(done ? '#4ade80' : '#94a3b8', done ? 0.7 : 0.3), lw: 1.3 });
      D.text(ctx, no, 62, y + 4, { size: 8.8, family: 'mono', weight: 700, color: col, align: 'center' });
      D.text(ctx, lab, 82, y + 4, { size: 12, family: 'body', weight: done ? 700 : 500, color: done ? '#f4f8fd' : 'rgba(214,228,246,0.72)' });
    });
    // küçük osiloskop (ripple + saat)
    P_scope(ctx, 38, 386, 380, 100, t, sim);

    // ===== ORTA: kart =====
    D.panel(ctx, 456, 16, 430, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'HEDEF KART — CANLI DURUM', 476, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1.1 });
    // kart yüzeyi
    D.roundRect(ctx, 476, 62, 390, 300, 14); ctx.fillStyle = sim.faulted ? '#2a1014' : '#0a1f15'; ctx.fill();
    ctx.strokeStyle = sim.faulted ? 'rgba(251,113,133,0.6)' : 'rgba(163,230,53,0.4)'; ctx.lineWidth = 1.8; ctx.stroke();
    // USB-C konnektörü
    D.roundRect(ctx, 496, 166, 34, 92, 6); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = D.withAlpha('#5ad7e8', 0.7); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'USB-C', 513, 216, { size: 9, family: 'mono', weight: 700, color: '#5ad7e8', align: 'center' });
    // MCU
    D.roundRect(ctx, 650, 178, 108, 100, 9); ctx.fillStyle = '#08101b'; ctx.fill(); ctx.strokeStyle = D.withAlpha('#5ad7e8', 0.6); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'MCU', 704, 232, { size: 14, family: 'mono', weight: 700, color: '#5ad7e8', align: 'center' });
    // giriş izi ve LED'ler
    const on = poweredLive && sim.status === 'ok';
    D.line(ctx, 530, 212, 650, 212, { color: poweredLive ? '#f6b64e' : 'rgba(246,182,78,0.35)', lw: 5 });
    const leds = [
      { x: 590, y: 120, l: '5V0', col: '#fb7185', on: poweredLive && sim.v5 > 4.5 },
      { x: 680, y: 120, l: '3V3', col: '#fbbf24', on: on && sim.v33 > 3.15 },
      { x: 770, y: 120, l: '1V2', col: '#a3e635', on: on && sim.v12 > 1.1 },
    ];
    leds.forEach((ld, i) => {
      const pulse = ld.on ? 0.65 + 0.35 * Math.sin(t * 4 + i * 1.4) : 0.15;
      D.glowDot(ctx, ld.x, ld.y, 6, ld.col, 16, pulse);
      D.text(ctx, ld.l, ld.x, ld.y + 24, { size: 10, family: 'mono', weight: 700, color: ld.on ? ld.col : 'rgba(214,228,246,0.4)', align: 'center' });
    });
    // sıcaklık uyarısı / normal
    D.text(ctx, sim.faulted ? '⚠ AŞIRI AKIM / AŞIRI GERİLİM — ENERJİ KESİLDİ' : on ? '✓ 3V3 = 3,31 V · 1V2 = 1,19 V' : poweredLive ? 'Kaynak açık — gerilim/limit kontrol edin' : 'Kart enerjisiz', 674, 388, { size: 11, family: 'mono', weight: 700, color: sim.faulted ? '#fb7185' : on ? '#4ade80' : 'rgba(214,228,246,0.66)', align: 'center' });
    // direnç ölçüm tablosu
    D.panel(ctx, 476, 404, 390, 86, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    D.text(ctx, 'ENERJİSİZ DİRENÇ ÖLÇÜMÜ (3V3↔GND)', 492, 428, { size: 9.8, family: 'mono', weight: 700, color: state.measured ? '#a3e635' : 'rgba(206,224,244,0.56)', ls: 0.6 });
    if (state.measured) {
      const rows = state.fault ? [['5V0', '4,52 kΩ', '✓'], ['3V3', '0,8 Ω', '✗ KISA!'], ['1V2', '860 Ω', '✓']] : [['5V0', '4,52 kΩ', '✓'], ['3V3', '1,24 kΩ', '✓'], ['1V2', '860 Ω', '✓']];
      rows.forEach(([r, v, ok], i) => {
        const x = 492 + i * 124;
        D.text(ctx, r, x, 454, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
        D.text(ctx, v, x, 472, { size: 11, family: 'mono', weight: 700, color: ok === '✓' ? '#4ade80' : '#fb7185' });
      });
    } else {
      D.text(ctx, 'Henüz ölçülmedi — “2 · Enerjisiz direnç ölçümü” adımını çalıştırın.', 492, 462, { size: 10.4, family: 'body', color: 'rgba(214,228,246,0.62)' });
    }

    // ===== SAĞ: dalga formları + karar =====
    D.panel(ctx, 902, 16, 360, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'ÖLÇÜM PANELİ', 922, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1.1 });
    // 3V3 ripple grafiği
    waveCard(ctx, 920, 60, 324, 118, '3V3 RIPPLE (AC)', sim.ripple ? `${fmtNum(sim.ripple, 0)} mV_pp` : '—', sim.ripple > 0, t, 'ripple', sim);
    // saat grafiği
    waveCard(ctx, 920, 190, 324, 118, '8 MHz SAAT (CLK)', sim.clock ? '8,000 MHz' : '—', sim.clock > 0, t, 'clock', sim);
    // durum kutusu
    D.panel(ctx, 920, 322, 324, 90, { fill: D.mix('#08101c', sim.faulted ? '#fb7185' : state.verified ? '#4ade80' : '#5ad7e8', 0.08), stroke: D.withAlpha(sim.faulted ? '#fb7185' : state.verified ? '#4ade80' : '#5ad7e8', 0.36), r: 12 });
    D.text(ctx, sim.faulted ? 'GÜVENLİK UYARISI' : state.verified ? 'DOĞRULAMA TAMAM' : 'KONTROL LİSTESİ', 936, 348, { size: 10, family: 'mono', weight: 700, color: sim.faulted ? '#fb7185' : state.verified ? '#4ade80' : '#5ad7e8', ls: 0.7 });
    D.text(ctx, sim.faulted ? 'Kart zarar görmedi; sınırı düşürün.' : state.verified ? 'Kart bring-up’tan geçti: ✓' : 'Sırayla: 1 → 2 → 3 → 4', 936, 372, { size: 11.4, family: 'body', weight: 600, color: '#f4f8fd' });
    D.text(ctx, sim.faulted ? 'V_ayar ≤ 5,0 V · I_sınır ≤ 0,5 A' : `V_ayar ${fmtNum(state.vset, 1)} V · I_sınır ${fmtNum(state.ilim, 2)} A ${state.vset > 5.6 ? '(çok yüksek!)' : ''}`, 936, 394, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.66)' });
    D.paragraph(ctx, 'Doğru sıra: 1) gözle muayene, 2) enerjisiz direnç ölçümü, 3) 5,0 V + 0,25 A sınırla ilk enerji, 4) ray ve saat doğrulaması.', 920, 432, 324, { size: 10.2, color: 'rgba(214,228,246,0.66)', lh: 1.38, maxLines: 3 });
  }

  function P_scope(ctx2, x, y, w, h, t, sim) { /* ayrı mini scope kullanılmıyor; dalga kartları sağda */ }

  function waveCard(ctx2, x, y, w, h, title, val, active, t, kind, sim) {
    D.panel(ctx2, x, y, w, h, { fill: 'rgba(5,10,18,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    ctx2.save(); D.roundRect(ctx2, x, y, w, h, 12); ctx2.clip();
    ctx2.strokeStyle = 'rgba(255,255,255,0.05)'; ctx2.lineWidth = 1;
    for (let i = 1; i < 5; i++) { const gx = x + (w * i) / 5; ctx2.beginPath(); ctx2.moveTo(gx, y); ctx2.lineTo(gx, y + h); ctx2.stroke(); }
    const gy = y + h * 0.56; ctx2.beginPath(); ctx2.moveTo(x, gy); ctx2.lineTo(x + w, gy); ctx2.strokeStyle = 'rgba(255,255,255,0.12)'; ctx2.stroke();
    ctx2.restore();
    D.text(ctx2, title, x + 12, y + 20, { size: 9.6, family: 'mono', weight: 700, color: 'rgba(206,224,244,0.62)', ls: 0.5 });
    D.text(ctx2, val, x + w - 12, y + 22, { size: 14, family: 'mono', weight: 700, color: active ? '#a3e635' : 'rgba(214,228,246,0.45)', align: 'right' });
    if (!active) { D.text(ctx2, 'sinyal yok', x + w / 2, gy + 4, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.4)', align: 'center' }); return; }
    ctx2.save(); ctx2.strokeStyle = kind === 'ripple' ? '#5ad7e8' : '#a3e635'; ctx2.lineWidth = 2.2; ctx2.lineJoin = 'round'; ctx2.shadowColor = ctx2.strokeStyle; ctx2.shadowBlur = 8;
    ctx2.beginPath();
    const x0 = x + 12, ww = w - 24;
    for (let i = 0; i <= 160; i++) {
      const s = i / 160;
      const v = kind === 'ripple'
        ? 0.5 * Math.sin(2 * Math.PI * 5 * s - t * 3) + 0.22 * Math.sin(2 * Math.PI * 14 * s + t * 4) + 0.1 * Math.sin(2 * Math.PI * 31 * s)
        : Math.sign(Math.sin(2 * Math.PI * 3 * s - t * 2)) * (0.72 + 0.06 * Math.sin(t * 6));
      const X = x0 + s * ww, Y = gy - v * (kind === 'ripple' ? 20 : 28);
      if (i === 0) ctx2.moveTo(X, Y); else ctx2.lineTo(X, Y);
    }
    ctx2.stroke(); ctx2.restore();
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
