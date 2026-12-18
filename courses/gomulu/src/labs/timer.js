// Lab 03 — Zamanlayıcı & PWM Motor
// PSC/ARR/CCR ile 180 MHz zamanlayıcıdan PWM üret; duty → ortalama gerilim → motor hızı ve enkoder.
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { TAU, clamp, lerp, withAlpha, text, line, circle, arrow, panel, roundRect, mod, digit } = D;
void digit;
const { C, pTitle, panelCard, rr, registerBox, motor, encoderDisc, progressBar } = X;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Zamanlayıcı blok diyagramı, PWM osiloskobu ve motor"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-psc', 'PSC · ön ölçekleyici (÷PSC+1)', 0, 99, 1, 8, (v) => `${v} → ÷${v + 1}`)}
      ${ctlSlider('r-arr', 'ARR · otomatik yeniden yükleme', 99, 1999, 1, 999, (v) => `${v} → ${v + 1} sayım`)}
      ${ctlSlider('r-ccr', 'CCR1 · karşılaştırma (duty)', 0, 1200, 1, 300, (v) => `${v}`)}
      ${ctlSlider('r-load', 'Motor yükü', 0, 100, 5, 40, (v) => `%${v}`)}
      ${ctlSeg('seg-preset', 'Hazır ayar', [{ v: '20k', l: '20 kHz motor' }, { v: '10k', l: '10 kHz' }, { v: '1k', l: '1 kHz' }], '20k', { wide: true })}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-freq', l: 'PWM frekansı', big: true }, { id: 'ro-duty', l: 'Görev döngüsü' }, { id: 'ro-vavg', l: 'Ortalama gerilim' },
        { id: 'ro-rpm', l: 'Motor hızı', big: true }, { id: 'ro-cur', l: 'Motor akımı' }, { id: 'ro-cps', l: 'Enkoder sayı/sn' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { psc: 8, arr: 999, ccr: 300, load: 40, preset: '20k', rpm: 0, angle: 0, simT: 0, cur: 0 };
  const $ = (s) => root.querySelector(s);

  function params() {
    const fTim = 180e6;
    const freq = fTim / ((state.psc + 1) * (state.arr + 1));
    const duty = clamp(state.ccr / (state.arr + 1), 0, 1);
    const vavg = duty * 24; // 24 V motor beslemesi
    const targetRpm = (vavg / 24) * 3000 * (1 - 0.35 * (state.load / 100));
    return { freq, duty, vavg, targetRpm, period: 1000 / freq };
  }

  bindRange(root, 'r-psc', state, 'psc', (v) => `${v} → ÷${v + 1}`, () => setPreset('özel'));
  bindRange(root, 'r-arr', state, 'arr', (v) => `${v} → ${v + 1} sayım`, () => setPreset('özel'));
  bindRange(root, 'r-ccr', state, 'ccr', (v) => `${v}`, () => setPreset('özel'));
  bindRange(root, 'r-load', state, 'load', (v) => `%${v}`);
  function setPreset(v) {
    if (state.preset === v) return;
    state.preset = v;
    root.querySelectorAll('#seg-preset button').forEach((b) => b.classList.toggle('active', b.dataset.v === v));
  }
  function applyPreset(p) {
    state.psc = p.psc; state.arr = p.arr; state.ccr = p.ccr;
    const setRange = (id, val) => {
      const inp = root.querySelector(`#${id}`);
      inp.value = String(val);
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    };
    setRange('r-psc', p.psc); setRange('r-arr', p.arr); setRange('r-ccr', p.ccr);
  }
  bindSeg(root, 'seg-preset', state, 'preset', () => {
    if (state.preset === '20k') applyPreset({ psc: 8, arr: 999, ccr: 300 });
    else if (state.preset === '10k') applyPreset({ psc: 8, arr: 1999, ccr: 600 });
    else if (state.preset === '1k') applyPreset({ psc: 89, arr: 1999, ccr: 600 });
  });

  let raf = 0, last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    state.simT += dt;
    const p = params();
    // motor birinci derece model: hedef hıza yumuşak yaklaşım
    const tau = 0.55;
    state.rpm += (p.targetRpm - state.rpm) * Math.min(1, dt / tau);
    const accel = (p.targetRpm - state.rpm) * 0.6;
    const targetCur = (state.load / 100) * 3.6 + p.duty * 2.4 + clamp(accel / 400, -1.5, 2.5);
    state.cur += (clamp(targetCur, 0, 8) - state.cur) * Math.min(1, dt * 3);
    state.angle += (state.rpm / 60) * TAU * dt * 0.06; // görsel ölçek
    sync(p);
    draw(p);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop); last = performance.now();

  function sync(p) {
    const duty = p.duty;
    setRO(root, 'ro-freq', p.freq >= 1000 ? `${(p.freq / 1000).toFixed(2).replace('.', ',')} kHz` : `${p.freq.toFixed(1).replace('.', ',')} Hz`);
    setRO(root, 'ro-duty', `%${(duty * 100).toFixed(2).replace('.', ',')}`);
    setRO(root, 'ro-vavg', `${p.vavg.toFixed(2).replace('.', ',')} V`);
    setRO(root, 'ro-rpm', `${Math.round(state.rpm)} RPM`);
    setRO(root, 'ro-cur', `${state.cur.toFixed(2)} A`);
    setRO(root, 'ro-cps', `${Math.round(state.rpm / 60 * 2000)} sayı/s`);
  }

  function draw(p) {
    prepare();
    labBg(ctx, '#ffb347', '#ff7d9c');
    const t = state.simT;
    const duty = p.duty;
    // ---- Sol üst: PWM osiloskobu ----
    panelCard(ctx, 18, 14, 620, 238, { accent: C.amber });
    pTitle(ctx, 38, 42, 'PWM ÇIKIŞI · CH1 (PA8) · 24 V SÜRÜCÜ GİRİŞİ', C.amber);
    const sx = 38, sy = 60, sw = 580, sh = 132;
    rr(ctx, sx, sy, sw, sh, 10, 'rgba(5,10,19,0.74)', withAlpha(C.amber, 0.22), 1.2);
    for (let i = 1; i < 10; i++) line(ctx, sx + (sw * i) / 10, sy, sx + (sw * i) / 10, sy + sh, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    const hiY = sy + 26, loY = sy + sh - 26;
    // 2 periyot görünür
    const cycles = 2;
    const ph = mod(t * 0.35, 1);
    ctx.save();
    ctx.strokeStyle = C.amber; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 10;
    ctx.beginPath();
    for (let i = 0; i <= 400; i++) {
      const s = i / 400;
      const u = mod(s * cycles - ph, 1);
      const v = u < duty;
      const px = sx + sw * s, py = v ? hiY : loY;
      if (i === 0) ctx.moveTo(px, py);
      else {
        const up = mod((s - 1 / 400) * cycles - ph, 1) < duty;
        if (v !== up) { ctx.lineTo(px, up ? hiY : loY); ctx.lineTo(px, py); } else ctx.lineTo(px, py);
      }
    }
    ctx.stroke(); ctx.restore();
    // ortalama gerilim çizgisi
    const avgY = loY - (loY - hiY) * duty;
    line(ctx, sx, avgY, sx + sw, avgY, { color: withAlpha(C.pink, 0.9), lw: 2, dash: [6, 5] });
    text(ctx, `V_ort = D × 24 V = ${p.vavg.toFixed(2)} V`, sx + 10, avgY - 8, { size: 10.5, family: 'mono', weight: 700, color: C.pink });
    text(ctx, `${fmtNum(p.freq / 1000, 2)} kHz · periyot ${fmtNum(p.period, 2)} ms`, sx + sw - 8, sy + 18, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)', align: 'right' });
    text(ctx, `duty %${(duty * 100).toFixed(1)}`, sx + 8, sy + 18, { size: 11, family: 'mono', weight: 700, color: C.amber });
    text(ctx, `PSC=${state.psc} · ARR=${state.arr} · CCR=${state.ccr}`, 38, 224, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.66)' });
    text(ctx, duty >= 1 ? 'CCR ≥ ARR+1 → %100 doygun' : state.ccr === 0 ? 'CCR = 0 → çıkış yok' : 'f = 180 MHz / ((PSC+1)(ARR+1))', 638, 224, { size: 10.2, family: 'mono', color: duty >= 1 ? C.pink : 'rgba(206,222,246,0.6)', align: 'right' });

    // ---- Sağ üst: motor ----
    panelCard(ctx, 650, 14, 612, 238, { accent: C.pink });
    pTitle(ctx, 670, 42, 'MOTOR & YÜK', C.pink);
    motor(ctx, 770, 138, 62, state.angle, { color: C.pink, alpha: 1 });
    text(ctx, `${Math.round(state.rpm)} RPM`, 870, 118, { size: 34, family: 'display', weight: 600, color: '#f8faff', ls: -1 });
    text(ctx, `hedef ≈ ${Math.round(p.targetRpm)} RPM · yük %${state.load}`, 870, 142, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.62)' });
    progressBar(ctx, 870, 162, 370, 12, state.rpm / 3000, { color: C.pink, label: 'hız', right: `${Math.round(state.rpm / 3000 * 100)}%` });
    // akım & moment
    progressBar(ctx, 870, 204, 370, 10, clamp(state.cur / 8, 0, 1), { color: state.cur > 5.5 ? C.red : C.amber, label: 'akım', right: `${state.cur.toFixed(2)} A` });
    text(ctx, state.cur > 6 ? '⚠ aşırı akım — akım limiti' : 'akım sensörü · sıcaklık izleme', 870, 238, { size: 9.6, family: 'mono', weight: 600, color: state.cur > 6 ? C.red : 'rgba(206,222,246,0.56)' });

    // ---- Sol alt: zamanlayıcı bloğu ----
    panelCard(ctx, 18, 264, 620, 242, { accent: C.violet });
    pTitle(ctx, 38, 292, 'TIM1 BLOK DİYAGRAMI · 180 MHz', C.violet);
    const cnt = Math.floor(mod(t * 1000 * (1 + state.psc) * 0, 1)); void cnt;
    const count = Math.floor(mod(t * (p.freq * 1000 % 5000 + 600), state.arr + 1));
    const boxes = [
      ['CLK', '180 MHz', C.sky, 38],
      ['PSC', `÷${state.psc + 1}`, C.violet, 166],
      ['CNT', `${count}`, C.amber, 294],
      ['ARR', `${state.arr}`, C.pink, 422],
      ['CCR1', `${state.ccr}`, C.green, 530],
    ];
    boxes.forEach((b, i) => {
      const w = i === 4 ? 86 : 108;
      rr(ctx, b[3], 316, w, 58, 10, withAlpha(b[2], 0.14), withAlpha(b[2], 0.5), 1.3);
      text(ctx, b[0], b[3] + w / 2, 338, { size: 11.5, family: 'mono', weight: 700, color: b[2], align: 'center' });
      text(ctx, b[1], b[3] + w / 2, 360, { size: 13, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
      if (i < boxes.length - 1) {
        const x1 = b[3] + w, x2 = boxes[i + 1][3];
        arrow(ctx, x1 + 2, 345, x2 - 2, 345, { color: 'rgba(210,226,248,0.45)', lw: 2, head: 7 });
        X.flowDots(ctx, (s) => [lerp(x1, x2, s), 345], t, { count: 1, speed: 0.6, color: b[2], size: 3, offset: i * 0.2 });
      }
    });
    // sayaç ilerleme çubuğu
    progressBar(ctx, 38, 392, 420, 10, count / Math.max(1, state.arr), { color: C.amber, label: 'CNT → ARR', right: `${Math.round(count / Math.max(1, state.arr) * 100)}%` });
    // formül
    rr(ctx, 38, 428, 580, 62, 10, 'rgba(255,255,255,0.032)', withAlpha(C.violet, 0.26), 1.1);
    text(ctx, 'f = 180 MHz / ((PSC+1) × (ARR+1))', 52, 454, { size: 13.5, family: 'mono', weight: 700, color: '#f5f6fb' });
    text(ctx, `= 180 000 000 / (( ${state.psc}+1) × (${state.arr}+1)) = ${fmtNum(p.freq, 1)} Hz`, 52, 476, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(C.amber, 0.9) });

    // ---- Sağ alt: enkoder ----
    panelCard(ctx, 650, 264, 612, 242, { accent: C.green });
    pTitle(ctx, 670, 292, 'ENKODER GERİ BESLEMESİ · 2000 SAYI/TUR (4×)', C.green);
    // A/B kare dalgalar; hızla orantılı kaydırma
    const scroll = t * (state.rpm / 3000 * 4 + 0.3);
    const lane = (y, label, off, col) => {
      text(ctx, label, 674, y + 17, { size: 11, family: 'mono', weight: 700, color: col, baseline: 'middle' });
      X.digitalLane(ctx, 700, y, 330, 34, (s) => (mod(s * 6 - scroll + off, 1) < 0.5 ? 1 : 0), { color: col, t, lw: 2.4 });
    };
    lane(316, 'A', 0, C.green);
    lane(356, 'B', 0.25, C.sky);
    // enkoder diski
    encoderDisc(ctx, 1160, 374, 56, state.angle * 3, { color: C.green, slots: 12, t });
    // sayımlar
    const cpr = 2000;
    const revs = ((state.angle / TAU) % 1 + 1) % 1;
    text(ctx, `${Math.round(state.rpm / 60 * cpr)} sayı/s`, 674, 430, { size: 16, family: 'mono', weight: 700, color: '#f5f8fd' });
    text(ctx, `${fmtNum(state.rpm / 60, 2)} tur/s · ${Math.round(state.rpm)} RPM`, 674, 454, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.66)' });
    text(ctx, 'n = Δcount / (4 × CPR × Δt) × 60', 674, 482, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(C.green, 0.88) });
    progressBar(ctx, 1004, 420, 240, 10, revs, { color: C.green, label: 'tur içi konum', right: `${Math.round(revs * 360)}°` });
  }

  return { destroy() { cancelAnimationFrame(raf); } };
}
