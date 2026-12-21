// Lab 05 — FOC Vektör Kontrol Tezgâhı
// Gerçek zamanlı d−q motor modeli: PI hız döngüsü, akım halkası, gerilim ve akım sınırları.
import * as D from '../engine/draw.js';
import { motor } from '../engine/power.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';

export const FOC = {
  p: 4, lam: 0.08, Ld: 0.00025, Lq: 0.00055, Rs: 0.08, Vdc: 400, J: 0.03, B: 0.002,
  Kp: 1.1, Ki: 14, tauI: 0.0025, tauId: 0.004,
};
FOC.Vmax = FOC.Vdc / Math.sqrt(3);

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Anlık tork (N·m) — IPM relüktans torku dahil. */
export function torqueOf(id, iq) {
  return 1.5 * FOC.p * (FOC.lam * iq + (FOC.Ld - FOC.Lq) * id * iq);
}

/** Verilen id ve elektriksel hızda gerilim sınırına uyan en büyük pozitif iq (yoksa 0). */
export function maxIqForVoltage(id, omegaE) {
  const a = FOC.Rs * id, b = omegaE * (FOC.Ld * id + FOC.lam);
  const A = (omegaE * FOC.Lq) ** 2 + FOC.Rs * FOC.Rs;
  const B = -2 * a * omegaE * FOC.Lq + 2 * b * FOC.Rs;
  const C = a * a + b * b - FOC.Vmax * FOC.Vmax;
  if (A < 1e-9) return Infinity;
  const f = (iq) => A * iq * iq + B * iq + C;
  if (f(0) > 0) return 0;
  const disc = B * B - 4 * A * C;
  if (disc <= 0) return Infinity;
  return Math.max(0, (-B + Math.sqrt(disc)) / (2 * A));
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="FOC vektör kontrol laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-speed', 'Hız referansı n*', 1000, 9000, 100, 3000, (v) => `${fmtNum(v, 0)} d/d`)}
      ${ctlSlider('r-load', 'Yük torku T_L', 0, 40, 1, 8, (v) => `${v} N·m`)}
      ${ctlSlider('r-id', 'd ekseni akımı i_d*', -80, 10, 1, 0, (v) => `${v} A`)}
      ${ctlSlider('r-imax', 'Akım sınırı I_max', 20, 150, 5, 100, (v) => `${v} A`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-speed', l: 'Gerçek hız', big: true }, { id: 'ro-torque', l: 'Tork T_e', big: true },
        { id: 'ro-power', l: 'Mekanik güç' }, { id: 'ro-id', l: 'i_d (ölçülen)' }, { id: 'ro-iq', l: 'i_q (ölçülen)' },
        { id: 'ro-vmag', l: 'Gerilim |v_dq|' }, { id: 'ro-ilim', l: 'Akım |i_dq| / I_max' }, { id: 'ro-mode', l: 'Çalışma bölgesi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { speed: 3000, load: 8, id: 0, imax: 100 };
  bindRange(root, 'r-speed', state, 'speed', (v) => `${fmtNum(v, 0)} d/d`);
  bindRange(root, 'r-load', state, 'load', (v) => `${v} N·m`);
  bindRange(root, 'r-id', state, 'id', (v) => `${v} A`);
  bindRange(root, 'r-imax', state, 'imax', (v) => `${v} A`);

  // Simülasyon durumu
  const sim = { omega: (1500 * TAU) / 60, iq: 0, id: 0, thetaE: 0, integ: 0, torque: 0, vsat: 0, t: 0 };
  let lastNow = null;

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  const accent = '#ff9f43', accent2 = '#4ade80', violet = '#a78bfa', cyan = '#5ad7e8';

  function step(dt) {
    const sub = 4, h = dt / sub;
    for (let s = 0; s < sub; s++) {
      const wref = (state.speed * TAU) / 60;
      const err = wref - sim.omega;
      const we = FOC.p * sim.omega;
      sim.integ += FOC.Ki * err * h;
      sim.integ = clamp(sim.integ, -30, state.imax * 1.6);
      let iqCmd = FOC.Kp * err + sim.integ;
      const idLim = Math.sqrt(Math.max(0, state.imax * state.imax - sim.id * sim.id));
      const iqLimV = maxIqForVoltage(sim.id, we);
      const iqMaxEff = Math.min(idLim, iqLimV);
      const sat = iqCmd > iqMaxEff;
      if (sat) { sim.vsat = iqLimV < idLim ? 1 : 0; sim.integ -= FOC.Ki * err * h * 0.8; }
      else if (iqCmd < 0) { sim.vsat = 0; }
      else sim.vsat = 0;
      const iqLim = clamp(iqCmd, 0, iqMaxEff);
      // id referansı (gerçek sürücüde alan zayıflatma otomatik yapılır; burada kullanıcı belirler)
      const idRef = Math.min(state.id, 10);
      sim.id += (idRef - sim.id) * Math.min(1, h / FOC.tauId);
      sim.id = Math.max(sim.id, -idLim); // akım çemberi içinde kal
      sim.iq += (iqLim - sim.iq) * Math.min(1, h / FOC.tauI);
      const Te = torqueOf(sim.id, sim.iq);
      sim.torque = Te;
      sim.omega += ((Te - state.load - FOC.B * sim.omega) / FOC.J) * h;
      sim.omega = clamp(sim.omega, 0, 1100);
      sim.thetaE += FOC.p * sim.omega * h;
      sim.t += h;
    }
  }

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const we = FOC.p * sim.omega;
    const vd = FOC.Rs * sim.id - we * FOC.Lq * sim.iq;
    const vq = FOC.Rs * sim.iq + we * (FOC.Ld * sim.id + FOC.lam);
    const vmag = Math.hypot(vd, vq);
    const imag = Math.hypot(sim.id, sim.iq);
    const rpm = (sim.omega * 60) / TAU;
    const pmech = sim.torque * sim.omega;
    let mode = 'Kararlı';
    if (sim.vsat) mode = 'Gerilim sınırı — alan zayıflatma gerekli';
    else if (sim.id < -5) mode = 'Alan zayıflatma (i_d < 0)';
    else if (rpm < state.speed - 60) mode = 'Hızlanıyor / tork sınırı';
    else if (state.load <= 0.5) mode = 'Boşta';
    ro('ro-speed', `${fmtNum(rpm, 0)} d/d`);
    ro('ro-torque', `${fmtNum(sim.torque, 1)} N·m`);
    ro('ro-power', `${fmtNum(pmech / 1000, 2)} kW`);
    ro('ro-id', `${fmtNum(sim.id, 1)} A`);
    ro('ro-iq', `${fmtNum(sim.iq, 1)} A`);
    ro('ro-vmag', `${fmtNum(vmag, 1)} / ${fmtNum(FOC.Vmax, 1)} V`);
    ro('ro-ilim', `${fmtNum(imag, 1)} / ${state.imax} A`);
    ro('ro-mode', mode);

    // ============ SOL: MOTOR ============
    const lx = 20, ly = 16, lw = 400, lh = 488;
    D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'IPM MOTOR · d−q VEKTÖRLERİ', lx + 18, ly + 26, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    D.text(ctx, `4 kutup çifti · λ_m 0,08 Wb · L_d 0,25 mH · L_q 0,55 mH`, lx + 18, ly + 44, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)' });
    const mc = { x: lx + lw / 2, y: ly + 214, R: 122 };
    const thetaMech = sim.thetaE / FOC.p;
    // dönen alan açısı: rotor akı açısı (d ekseni) = thetaE
    motor(ctx, mc.x, mc.y, mc.R, { angle: thetaMech, color: accent, color2: accent2, torque: clamp(Math.abs(sim.torque) / 38, 0, 1), label: `rotor (mekanik açı)`, t, fieldAngle: thetaMech + 0.0 });
    // d ekseni (akı) oku ve akım vektörü
    const th = thetaMech;
    const dx = mc.x + Math.cos(th) * mc.R * 0.94, dy = mc.y + Math.sin(th) * mc.R * 0.94;
    D.text(ctx, 'd (akı)', dx, dy, { size: 10.5, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
    const iAng = Math.atan2(sim.iq, sim.id);
    const iMag = Math.min(1, imag / 120);
    const ix = mc.x + Math.cos(th + iAng) * mc.R * (0.35 + 0.45 * iMag), iy = mc.y + Math.sin(th + iAng) * mc.R * (0.35 + 0.45 * iMag);
    D.arrow(ctx, mc.x, mc.y, ix, iy, { color: cyan, lw: 3.2, head: 11 });
    D.text(ctx, 'i_s', ix, iy - 10, { size: 11, family: 'mono', weight: 700, color: cyan, align: 'center' });
    // sayısal büyük hız / tork
    const by = ly + 374;
    D.line(ctx, lx + 20, by - 12, lx + lw - 20, by - 12, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, `${fmtNum(rpm, 0)}`, lx + 22, by + 28, { size: 34, family: 'display', weight: 600, color: '#f7fafd', ls: -1 });
    D.text(ctx, 'd/d', lx + 142, by + 26, { size: 12, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    D.text(ctx, `${fmtNum(sim.torque, 1)} N·m`, lx + lw - 22, by + 24, { size: 19, family: 'display', weight: 600, color: accent2, align: 'right' });
    D.text(ctx, `referans ${fmtNum(state.speed, 0)} d/d · yük ${fmtNum(state.load, 0)} N·m`, lx + 22, by + 52, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    D.text(ctx, `T_e = 1,5·p·[λ_m i_q + (L_d−L_q)·i_d·i_q]`, lx + 22, by + 78, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.46)' });

    // ============ ORTA: d−q AKIM DÜZLEMİ ============
    const mx = 436, my = 16, mw = 380, mh = 488;
    D.panel(ctx, mx, my, mw, mh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'AKIM DÜZLEMİ · d−q', mx + 18, my + 26, { size: 11, family: 'mono', weight: 700, color: cyan, ls: 1.2 });
    D.text(ctx, 'i_d ← negatif akı zayıflatır', mx + mw - 18, my + 26, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
    const px0 = mx + 44, px1 = mx + mw - 22, py0 = my + 52, py1 = my + mh - 74;
    const idMin = -state.imax - 15, idMax = 30, iqMin = -20, iqMax = state.imax + 20;
    const pH = py1 - py0, pW = px1 - px0;
    const mapD = (id) => px0 + ((id - idMin) / (idMax - idMin)) * pW;
    const mapQ = (iq) => py1 - ((iq - iqMin) / (iqMax - iqMin)) * pH;
    D.roundRect(ctx, px0, py0, pW, pH, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); D.roundRect(ctx, px0, py0, pW, pH, 8); ctx.clip();
    for (let g = Math.ceil(idMin / 20) * 20; g <= idMax; g += 20) {
      D.line(ctx, mapD(g), py0, mapD(g), py1, { color: 'rgba(160,205,220,0.085)', lw: 1 });
      if (g !== 0) D.text(ctx, `${g}`, mapD(g), py1 + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'center' });
    }
    for (let g = 0; g <= iqMax; g += 20) {
      D.line(ctx, px0, mapQ(g), px1, mapQ(g), { color: 'rgba(160,205,220,0.085)', lw: 1 });
      D.text(ctx, `${g}`, px0 - 8, mapQ(g), { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right', baseline: 'middle' });
    }
    D.line(ctx, mapD(0), py0, mapD(0), py1, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
    D.line(ctx, px0, mapQ(0), px1, mapQ(0), { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
    // akım sınırı çemberi
    ctx.save();
    ctx.strokeStyle = D.withAlpha(accent2, 0.75); ctx.lineWidth = 2.4; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.arc(mapD(0), mapQ(0), (state.imax / (idMax - idMin)) * pW, 0, TAU); ctx.stroke();
    ctx.restore();
    D.text(ctx, `akım sınırı I_max=${state.imax} A`, mapD(-state.imax * 0.72), mapQ(state.imax * 0.78), { size: 9.6, family: 'mono', weight: 600, color: accent2 });
    // gerilim sınırı eğrisi (mevcut hız için)
    ctx.save();
    ctx.strokeStyle = D.withAlpha('#f472b6', 0.9); ctx.lineWidth = 2.4;
    ctx.beginPath();
    let started = false;
    for (let idv = idMin; idv <= idMax; idv += 2) {
      const iqv = maxIqForVoltage(idv, we);
      if (iqv === 0 && maxIqForVoltage(idv, we) === 0) { started = false; continue; }
      const shown = Math.min(iqv, iqMax);
      const X = mapD(idv), Y = mapQ(shown);
      if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
    }
    ctx.stroke(); ctx.restore();
    D.text(ctx, `gerilim sınırı |v|=${fmtNum(FOC.Vmax, 0)} V`, px0 + 8, py0 + 18, { size: 9.6, family: 'mono', weight: 600, color: '#f9a8d4' });
    // çalışma noktası
    const ox = mapD(sim.id), oy = mapQ(sim.iq);
    D.line(ctx, px0, oy, ox, oy, { color: 'rgba(255,255,255,0.28)', lw: 1.1, dash: [3, 4] });
    D.line(ctx, ox, oy, ox, py1, { color: 'rgba(255,255,255,0.28)', lw: 1.1, dash: [3, 4] });
    D.arrow(ctx, mapD(0), mapQ(0), ox, oy, { color: cyan, lw: 3, head: 10 });
    D.glowDot(ctx, ox, oy, 6, '#ffffff', 16, 1);
    ctx.restore();
    D.text(ctx, 'i_d (A)', px1, py1 + 34, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
    D.text(ctx, 'i_q (A)', px0 - 8, py0 - 8, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.46)' });
    // alan zayıflatma uyarısı
    D.text(ctx, sim.vsat ? '⚠ Gerilim sınırı: i_d’yi negatif yapın' : (sim.id < -5 ? '✓ Alan zayıflatma etkin' : 'i_d = 0: yüzey mıknatıs gibi çalışıyor'), mx + mw / 2, my + mh - 52, { size: 10.4, family: 'mono', weight: 600, color: sim.vsat ? '#fca5a5' : sim.id < -5 ? '#86efac' : 'rgba(204,222,244,0.58)', align: 'center' });
    D.text(ctx, `|i| = ${fmtNum(imag, 1)} A · |v| = ${fmtNum(vmag, 1)} V`, mx + mw / 2, my + mh - 30, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)', align: 'center' });
    D.text(ctx, `T_e = ${fmtNum(sim.torque, 1)} N·m`, mx + mw / 2, my + mh - 10, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)', align: 'center' });

    // ============ SAĞ: ÜÇ FAZ AKIMLARI ============
    const rxp = 832, ryp = 16, rwp = 428, rhp = 488;
    D.panel(ctx, rxp, ryp, rwp, rhp, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'ÜÇ FAZ AKIMLARI · TERS PARK', rxp + 18, ryp + 26, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    D.text(ctx, `θ_e = ${fmtNum(((sim.thetaE * 180 / Math.PI) % 360 + 360) % 360, 0)}° · f_e = ${fmtNum((we / TAU), 1)} Hz`, rxp + rwp - 18, ryp + 26, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });
    const wxp = rxp + 26, wyp = ryp + 54, wwp = rwp - 46, whp = 250;
    D.roundRect(ctx, wxp, wyp, wwp, whp, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); D.roundRect(ctx, wxp, wyp, wwp, whp, 8); ctx.clip();
    const mid = wyp + whp / 2;
    for (let i = 1; i < 8; i++) D.line(ctx, wxp + (wwp * i) / 8, wyp, wxp + (wwp * i) / 8, wyp + whp, { color: 'rgba(160,205,220,0.07)', lw: 1 });
    for (let j = 1; j < 4; j++) D.line(ctx, wxp, wyp + (whp * j) / 4, wxp + wwp, wyp + (whp * j) / 4, { color: 'rgba(160,205,220,0.07)', lw: 1 });
    D.line(ctx, wxp, mid, wxp + wwp, mid, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
    const amp = Math.max(12, Math.min(1, imag / Math.max(20, state.imax)) * 0.82);
    const phases = [0, -TAU / 3, TAU / 3];
    const cols = [accent, cyan, '#f472b6'];
    const names = ['i_a', 'i_b', 'i_c'];
    const th0 = sim.thetaE;
    phases.forEach((ph, k) => {
      ctx.save();
      ctx.strokeStyle = cols[k]; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.shadowColor = cols[k]; ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const u = i / 220;
        // zaman ilerledikçe sağa akan dalga: geriye doğru faz = th0 - 2*TAU*u*? 1.5 periyot
        const ang = th0 - 2 * TAU * (1 - u) * 1.2;
        const iq_ = sim.iq, id_ = sim.id;
        const ial = id_ * Math.cos(ang) - iq_ * Math.sin(ang);
        const ib = -0.5 * ial + (Math.sqrt(3) / 2) * (id_ * Math.sin(ang) + iq_ * Math.cos(ang));
        const iA = ial, iB = ib;
        const val = k === 0 ? iA : k === 1 ? -0.5 * iA + (Math.sqrt(3) / 2) * (iq_ * Math.cos(ang) + id_ * Math.sin(ang)) : -0.5 * iA - (Math.sqrt(3) / 2) * (iq_ * Math.cos(ang) + id_ * Math.sin(ang));
        const X = wxp + u * wwp, Y = mid - (val / Math.max(30, state.imax)) * (whp / 2 - 12);
        if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.stroke(); ctx.restore();
    });
    // akım tepe ölçeği
    D.text(ctx, `±${state.imax} A`, wxp + 8, wyp + 16, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.48)' });
    ctx.restore();
    // faz açıklaması + güç
    const fy = ryp + 334;
    [['i_a', accent, '0°'], ['i_b', cyan, '−120°'], ['i_c', '#f472b6', '+120°']].forEach(([nm, col, ang], i) => {
      D.circle(ctx, rxp + 34 + i * 126, fy, 5, { fill: col });
      D.text(ctx, `${nm}  ${ang}`, rxp + 46 + i * 126, fy + 4, { size: 11, family: 'mono', weight: 600, color: 'rgba(222,234,248,0.8)' });
    });
    D.line(ctx, rxp + 22, fy + 24, rxp + rwp - 22, fy + 24, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const stat = [
      ['Mekanik güç', `${fmtNum(pmech / 1000, 2)} kW`],
      ['Bakır kaybı (1,5·R_s·|i|²)', `${fmtNum(1.5 * FOC.Rs * (sim.id * sim.id + sim.iq * sim.iq), 0)} W`],
      ['Elektriksel giriş (P_mech+P_Cu)', `${fmtNum((pmech + 1.5 * FOC.Rs * (sim.id * sim.id + sim.iq * sim.iq)) / 1000, 2)} kW`],
      ['Verim (bakır dahil)', pmech + 1.5 * FOC.Rs * (sim.id * sim.id + sim.iq * sim.iq) > 10 ? `%${fmtNum((100 * pmech) / (pmech + 1.5 * FOC.Rs * (sim.id ** 2 + sim.iq ** 2)), 1)}` : '—'],
      ['Durum', mode],
    ];
    stat.forEach(([l, v], i) => {
      const yy = fy + 52 + i * 25;
      D.text(ctx, l, rxp + 26, yy, { size: 10.8, family: 'body', weight: 500, color: 'rgba(204,222,244,0.6)' });
      D.text(ctx, v, rxp + rwp - 26, yy, { size: 11, family: 'mono', weight: 600, color: i === 4 ? (sim.vsat ? '#fca5a5' : '#f7fafd') : '#f7fafd', align: 'right' });
    });
  }

  let raf = 0;
  const loop = (now) => {
    if (lastNow === null) lastNow = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    step(dt);
    draw(now / 1000);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
