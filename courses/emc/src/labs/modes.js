// Lab 01 — Common/Differential Mode Ayırt Edici
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const ACC = '#ff6b6b', ACC2 = '#ffb347', CYAN = '#38bdf8', GREEN = '#6ee7a8';

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Ortak mod ve diferansiyel mod ayırt edici"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-vn', 'Gürültü genliği', 0, 2, 0.05, 0.8, (v) => `${fmtNum(v, 2)} V`)}
      ${ctlSlider('r-vs', 'Diferansiyel sinyal genliği', 0.2, 2, 0.05, 1, (v) => `${fmtNum(v, 2)} V`)}
      ${ctlSlider('r-ph', 'Gürültü fazı (A–B)', 0, 180, 5, 0, (v) => `${v}°`)}
      ${ctlSeg('s-preset', 'Hızlı mod', [{ v: 'cm', l: 'Ortak (0°)' }, { v: 'mix', l: 'Karışık (90°)' }, { v: 'dm', l: 'Diferansiyel (180°)' }], 'cm')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-icm', l: 'Ortak mod akımı |I_cm|', big: true },
        { id: 'ro-idm', l: 'Diferansiyel akım |I_dm|', big: true },
        { id: 'ro-vcm', l: 'Ortak mod gerilimi' },
        { id: 'ro-vdm', l: 'Net diferansiyel gerilim' },
        { id: 'ro-rad', l: 'Işıma endeksi' },
        { id: 'ro-ratio', l: 'Ortak mod payı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { vn: 0.8, vs: 1, ph: 0, preset: 'cm' };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindRange(root, 'r-vn', state, 'vn', (v) => `${fmtNum(v, 2)} V`);
  bindRange(root, 'r-vs', state, 'vs', (v) => `${fmtNum(v, 2)} V`);
  const phInput = root.querySelector('#r-ph');
  const phApply = () => {
    const n = Number(state.ph);
    if (phInput) {
      phInput.value = String(n);
      phInput.style.setProperty('--fill', `${(n / 180) * 100}%`);
    }
    const lbl = root.querySelector('[data-val="r-ph"]');
    if (lbl) lbl.textContent = `${Math.round(n)}°`;
  };
  bindRange(root, 'r-ph', state, 'ph', (v) => `${v}°`);
  const syncPreset = () => {
    state.preset = state.ph <= 15 ? 'cm' : state.ph >= 165 ? 'dm' : 'mix';
    const wrap = root.querySelector('#s-preset');
    if (!wrap) return;
    wrap.querySelectorAll('button[data-v]').forEach((b) => b.classList.toggle('active', b.dataset.v === state.preset));
    const v = { cm: 'Ortak mod', mix: 'Karışık mod', dm: 'Diferansiyel mod' }[state.preset];
    const valEl = root.querySelector('[data-val="s-preset"]');
    if (valEl) valEl.textContent = v;
  };
  phInput.addEventListener('input', syncPreset);
  bindSeg(root, 's-preset', state, 'preset', () => {}, (v) => v, (v) => ({ cm: 'Ortak mod', mix: 'Karışık mod', dm: 'Diferansiyel mod' }[v] || ''));
  const presetWrap = root.querySelector('#s-preset');
  presetWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-v]');
    if (!btn) return;
    state.ph = btn.dataset.v === 'cm' ? 0 : btn.dataset.v === 'mix' ? 90 : 180;
    phApply();
    syncPreset();
  });
  syncPreset();

  const R_SYS = 50; // Ω sistem empedansı (eğitim modeli)
  const fmtA = (a) => {
    const x = Math.abs(a);
    if (x >= 1) return `${fmtNum(x, 3)} A`;
    if (x >= 1e-3) return `${fmtNum(x * 1e3, 2)} mA`;
    return `${fmtNum(x * 1e6, 1)} µA`;
  };

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const ph = (state.ph * Math.PI) / 180;
    const In = state.vn / R_SYS; // A (gürültü akımı genliği)
    const Icm = In * Math.abs(Math.cos(ph / 2));
    const Idm = In * Math.abs(Math.sin(ph / 2));
    const Vcm = state.vn * Math.abs(Math.cos(ph / 2));
    const Vdm = state.vs + state.vn * Math.sin(ph); // net diferansiyel (faz 90 ise eklenir)
    const rad = Math.hypot(Icm * 1.0, Idm * 0.12);
    const radDb = 20 * Math.log10(Math.max(1e-12, rad) / 1e-6);
    const share = Icm + Idm > 1e-12 ? (Icm / (Icm + Idm)) * 100 : 0;

    ro('ro-icm', fmtA(Icm));
    ro('ro-idm', fmtA(Idm));
    ro('ro-vcm', `${fmtNum(Vcm, 3)} V`);
    ro('ro-vdm', `${fmtNum(Vdm, 3)} V`);
    ro('ro-rad', `${fmtNum(radDb, 1)} dBµA`);
    ro('ro-ratio', `%${fmtNum(share, 0)} CM`);

    // ================= SOL: HAT + OSİLOSKOP =================
    const L = { x: 24, y: 18, w: 676, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'İKİ İLETKENLİ HAT — ANLIK AKIM YÖNLERİ', L.x + 22, L.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC, ls: 1.4 });

    const yA = 112, yB = 190, x0 = 128, x1 = 606;
    // Kaynak kutusu
    D.panel(ctx, L.x + 20, yA - 38, 76, yB - yA + 76, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.12)', r: 12 });
    D.text(ctx, 'GÜRÜLTÜ', L.x + 58, yA - 12, { size: 9.5, family: 'mono', weight: 600, color: ACC2, align: 'center', ls: 0.6 });
    D.text(ctx, '+ SİNYAL', L.x + 58, yA + 4, { size: 9.5, family: 'mono', weight: 600, color: GREEN, align: 'center', ls: 0.6 });
    D.text(ctx, 'kaynak', L.x + 58, yA + 32, { size: 10, family: 'mono', color: 'rgba(210,225,244,0.5)', align: 'center' });
    // Yük kutusu
    D.panel(ctx, x1 + 4, yA - 38, 62, yB - yA + 76, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.12)', r: 12 });
    D.text(ctx, '50 Ω', x1 + 35, (yA + yB) / 2 - 2, { size: 12, family: 'mono', weight: 600, color: 'rgba(235,243,252,0.86)', align: 'center' });
    D.text(ctx, 'yük', x1 + 35, (yA + yB) / 2 + 16, { size: 10, family: 'mono', color: 'rgba(210,225,244,0.5)', align: 'center' });

    // İletkenler
    D.line(ctx, x0, yA, x1, yA, { color: D.withAlpha(ACC2, 0.55), lw: 3 });
    D.line(ctx, x0, yB, x1, yB, { color: D.withAlpha(ACC, 0.55), lw: 3 });
    D.text(ctx, 'İletken A', x0 + 8, yA - 12, { size: 11.5, family: 'mono', weight: 600, color: ACC2 });
    D.text(ctx, 'İletken B', x0 + 8, yB + 22, { size: 11.5, family: 'mono', weight: 600, color: ACC });

    // Anlık akımlar: iA = +Is + In·sin(ωt), iB = -Is + In·sin(ωt+φ)
    const Is = state.vs / R_SYS;
    const w = 2.2;
    const iA = Is + In * Math.sin(w * t);
    const iB = -Is + In * Math.sin(w * t + ph);
    const drawFlow = (y, val, col) => {
      const mag = Math.min(1.6, Math.abs(val) / 0.03);
      const dir = Math.sign(val) || 1;
      const n = 9;
      for (let k = 0; k < n; k++) {
        const s = D.mod(k / n + dir * t * (0.08 + 0.25 * mag), 1);
        const x = x0 + 4 + s * (x1 - x0 - 8);
        const fade = Math.min(1, s * 8, (1 - s) * 8);
        const a = (0.18 + 0.8 * Math.min(1, mag)) * fade;
        if (dir > 0) {
          D.circle(ctx, x, y, 4.4, { fill: D.withAlpha(col, 0.9 * a) });
          D.polygon(ctx, [[x + 8, y], [x + 1, y - 4.5], [x + 1, y + 4.5]], { fill: D.withAlpha(col, 0.85 * a) });
        } else {
          D.circle(ctx, x, y, 4.4, { fill: D.withAlpha(col, 0.9 * a) });
          D.polygon(ctx, [[x - 8, y], [x - 1, y - 4.5], [x - 1, y + 4.5]], { fill: D.withAlpha(col, 0.85 * a) });
        }
      }
    };
    drawFlow(yA, iA, ACC2);
    drawFlow(yB, iB, ACC);

    // Akım rozetleri
    D.tag(ctx, (x0 + x1) / 2, yA - 30, `iA = ${iA >= 0 ? '+' : '−'}${fmtNum(Math.abs(iA) * 1e3, 1)} mA`, { color: ACC2, bg: 'rgba(9,14,26,0.85)', border: D.withAlpha(ACC2, 0.35), size: 11, align: 'center' });
    D.tag(ctx, (x0 + x1) / 2, yB + 34, `iB = ${iB >= 0 ? '+' : '−'}${fmtNum(Math.abs(iB) * 1e3, 1)} mA`, { color: ACC, bg: 'rgba(9,14,26,0.85)', border: D.withAlpha(ACC, 0.35), size: 11, align: 'center' });

    // Ayırıcı
    D.line(ctx, L.x + 22, 250, L.x + L.w - 22, 250, { color: 'rgba(255,255,255,0.08)', lw: 1 });

    // Osiloskop: vA, vB zaman izleri
    D.text(ctx, 'OSİLOSKOP — vA(t) ve vB(t) toprağa göre', L.x + 22, 274, { size: 11, family: 'mono', weight: 600, color: CYAN, ls: 1.2 });
    const ox = L.x + 70, ow = L.w - 104, oy = 348, oamp = 46;
    D.line(ctx, ox, oy, ox + ow, oy, { color: 'rgba(255,255,255,0.14)', lw: 1 });
    for (let gx = 1; gx < 8; gx++) D.line(ctx, ox + (ow * gx) / 8, oy - oamp - 8, ox + (ow * gx) / 8, oy + oamp + 8, { color: 'rgba(255,255,255,0.035)', lw: 1 });
    D.text(ctx, '+', ox - 12, oy - oamp, { size: 11, family: 'mono', color: 'rgba(210,225,244,0.45)', align: 'right', baseline: 'middle' });
    D.text(ctx, '0', ox - 12, oy, { size: 11, family: 'mono', color: 'rgba(210,225,244,0.45)', align: 'right', baseline: 'middle' });
    D.text(ctx, '−', ox - 12, oy + oamp, { size: 11, family: 'mono', color: 'rgba(210,225,244,0.45)', align: 'right', baseline: 'middle' });
    const sc = oamp / 2.2;
    D.plot(ctx, (s) => (state.vs / 2 + state.vn * Math.sin(D.TAU * 2 * s + w * t)) / 2.2, { x: ox, y: oy, w: ow, amp: -oamp, color: ACC2, lw: 2.4, samples: 180, glow: 8 });
    D.plot(ctx, (s) => (-state.vs / 2 + state.vn * Math.sin(D.TAU * 2 * s + w * t + ph)) / 2.2, { x: ox, y: oy, w: ow, amp: -oamp, color: ACC, lw: 2.4, samples: 180, glow: 8 });
    D.plot(ctx, (s) => ((state.vs + state.vn * (Math.sin(D.TAU * 2 * s + w * t) - Math.sin(D.TAU * 2 * s + w * t + ph))) / 2.2), { x: ox, y: oy, w: ow, amp: -oamp * 0.42, color: GREEN, lw: 1.8, dash: [5, 5], samples: 180, alpha: 0.9 });
    D.text(ctx, 'vA', ox + ow + 10, oy - oamp + 2, { size: 11, family: 'mono', weight: 600, color: ACC2 });
    D.text(ctx, 'vB', ox + ow + 10, oy - oamp + 18, { size: 11, family: 'mono', weight: 600, color: ACC });
    D.text(ctx, 'vA−vB', ox + ow + 10, oy - oamp + 34, { size: 11, family: 'mono', weight: 600, color: GREEN });
    D.paragraph(ctx, 'Faz 0° iken A ve B üzerindeki gürültü aynı yönlüdür: iki iletkende ortak mod oluşur, fark alındığında büyük ölçüde silinir. Faz 180° iken gürültü zıt yönlüdür ve doğrudan sinyale biner.', L.x + 24, 430, L.w - 48, { size: 12.4, weight: 500, color: 'rgba(210,225,244,0.64)', lh: 1.5, maxLines: 3 });

    // ================= SAĞ: AYRIŞTIRMA + IŞIMA =================
    const R = { x: 716, y: 18, w: 540, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'MOD AYRIŞTIRMA — i_cm = (iA+iB)/2 · i_dm = (iA−iB)/2', R.x + 20, R.y + 27, { size: 10.8, family: 'mono', weight: 600, color: ACC2, ls: 0.9 });

    // Çubuklar
    const barX = R.x + 24, barW = R.w - 48, maxI = Math.max(In, 1e-9);
    const bars = [
      { label: 'Ortak mod |I_cm|', val: Icm, col: ACC, hint: 'kablo boyunca aynı yön' },
      { label: 'Diferansiyel |I_dm|', val: Idm, col: CYAN, hint: 'gidiş-dönüş halkası' },
    ];
    bars.forEach((b, i) => {
      const y = R.y + 58 + i * 62;
      D.text(ctx, b.label, barX, y, { size: 12.5, family: 'body', weight: 650, color: 'rgba(236,244,253,0.9)' });
      D.text(ctx, fmtA(b.val), barX + barW, y, { size: 12.5, family: 'mono', weight: 600, color: b.col, align: 'right' });
      D.roundRect(ctx, barX, y + 10, barW, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const fw = Math.max(3, barW * Math.min(1, b.val / Math.max(1e-9, maxI)));
      ctx.save(); ctx.shadowColor = b.col; ctx.shadowBlur = 12;
      D.roundRect(ctx, barX, y + 10, fw, 12, 6); ctx.fillStyle = b.col; ctx.fill(); ctx.restore();
      D.text(ctx, b.hint, barX, y + 38, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    });

    // Işıma karşılaştırması: CM monopol vs DM halka
    const iy = R.y + 206;
    D.line(ctx, R.x + 20, iy - 14, R.x + R.w - 20, iy - 14, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'IŞIMA VERİMİ — AYNI AKIMDA ORTAK MOD ~8× DAHA GÜÇLÜ', R.x + 20, iy + 8, { size: 10.6, family: 'mono', weight: 600, color: ACC2, ls: 0.8 });

    // CM görseli (sol): dikey anten
    const cx1 = R.x + 128, cy = R.y + 308;
    D.line(ctx, cx1, cy + 62, cx1, cy - 46, { color: D.withAlpha(ACC, 0.8), lw: 3 });
    D.circle(ctx, cx1, cy + 68, 8, { fill: D.withAlpha(ACC, 0.85) });
    D.text(ctx, 'CM: kablo = anten', cx1, cy + 92, { size: 10.5, family: 'mono', color: D.withAlpha(ACC, 0.9), align: 'center', weight: 600 });
    const cmAmp = Math.min(1, Icm / 0.02);
    for (let k = 0; k < 4; k++) {
      const ph2 = D.mod(t * 0.55 + k / 4, 1);
      const rr = 22 + ph2 * 64;
      const al = (1 - ph2) * (0.15 + 0.7 * cmAmp);
      ctx.save(); ctx.strokeStyle = D.withAlpha(ACC, 0.85); ctx.lineWidth = 2; ctx.globalAlpha = al;
      ctx.beginPath(); ctx.arc(cx1, cy - 8, rr, -0.85, 0.85); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx1, cy - 8, rr, Math.PI - 0.85, Math.PI + 0.85); ctx.stroke();
      ctx.restore();
    }
    // DM görseli (sağ): küçük halka
    const cx2 = R.x + 386, lw2 = 62 + 34 * Math.max(0, Math.sin(ph));
    const loopA = 12 + 26 * (state.vn / 2) * Math.abs(Math.sin(ph / 2));
    D.polygon(ctx, [[cx2 - lw2 / 2, cy - loopA], [cx2 + lw2 / 2, cy - loopA], [cx2 + lw2 / 2, cy + loopA + 12], [cx2 - lw2 / 2, cy + loopA + 12]], { stroke: D.withAlpha(CYAN, 0.85), lw: 2.6, fill: D.withAlpha(CYAN, 0.06) });
    const dmAmp = Math.min(1, Idm / 0.02);
    for (let k = 0; k < 3; k++) {
      const ph3 = D.mod(t * 0.6 + k / 3, 1);
      const rr = 14 + ph3 * 42;
      ctx.save(); ctx.strokeStyle = D.withAlpha(CYAN, 0.8); ctx.lineWidth = 1.8; ctx.globalAlpha = (1 - ph3) * (0.12 + 0.55 * dmAmp);
      ctx.beginPath(); ctx.ellipse(cx2, cy, rr * 1.25, rr * 0.72, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    D.text(ctx, 'DM: küçük halka', cx2, cy + 92, { size: 10.5, family: 'mono', color: D.withAlpha(CYAN, 0.9), align: 'center', weight: 600 });

    // Karar kutusu
    const verdictY = R.y + 424;
    const isCm = Icm >= Idm;
    const vcol = radDb > 70 ? ACC : radDb > 55 ? ACC2 : GREEN;
    D.panel(ctx, R.x + 20, verdictY - 8, R.w - 40, 52, { fill: D.withAlpha(vcol, 0.08), stroke: D.withAlpha(vcol, 0.3), r: 12 });
    D.text(ctx, isCm ? 'Baskın mod: ORTAK MOD — kablo anten gibi ışır' : 'Baskın mod: DİFERANSİYEL — küçük halka, daha az ışıma', R.x + 34, verdictY + 14, { size: 12.4, family: 'body', weight: 700, color: vcol });
    D.text(ctx, `Işıma endeksi ${fmtNum(radDb, 1)} dBµA · ortak mod payı %${fmtNum(share, 0)}`, R.x + 34, verdictY + 32, { size: 11.2, family: 'mono', color: 'rgba(224,234,248,0.72)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
