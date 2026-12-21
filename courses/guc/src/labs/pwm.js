// Lab 02 — PWM Harmonik & Kayıp Laboratuvarı
// Darbe dizisinin gerçek DFT'si + sıcaklığa bağlı iletim/anahtarlama/kapı kayıpları.
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const DEVICES = {
  si: { name: 'Si MOSFET 80 V', kind: 'mosfet', vr: 80, r25: 0.004, alpha: 0.006, qg: 30e-9, vgs: 10, trf: 16e-9, coss: 300e-12 },
  sic: { name: 'SiC MOSFET 1200 V', kind: 'mosfet', vr: 1200, r25: 0.012, alpha: 0.0042, qg: 60e-9, vgs: 15, trf: 10e-9, coss: 80e-12 },
  igbt: { name: 'IGBT 1200 V', kind: 'igbt', vr: 1200, vce25: 1.7, tempco: 0.0035, qg: 140e-9, vgs: 15, trf: 70e-9, coss: 60e-12 },
};

export function computePwm(P) {
  const dev = DEVICES[P.device];
  const d = P.d / 100, f = P.f * 1e3, irms = P.iout * Math.sqrt(d);
  const lossAt = (Tj) => {
    const dT = Tj - 25;
    let pcond;
    if (dev.kind === 'mosfet') {
      const R = dev.r25 * (1 + dev.alpha * dT);
      pcond = irms * irms * R;
    } else {
      const vce = dev.vce25 * (1 + dev.tempco * dT);
      pcond = vce * P.iout * d;
    }
    const psw = 0.5 * P.vin * P.iout * dev.trf * f + 0.5 * dev.coss * P.vin * P.vin * f;
    const pgate = dev.qg * dev.vgs * f;
    return { pcond, psw, pgate, total: pcond + psw + pgate };
  };
  let Tj = P.ta + 30;
  let ls = lossAt(Tj);
  for (let i = 0; i < 12; i++) {
    Tj = P.ta + ls.total * P.rth;
    ls = lossAt(Tj);
  }
  const pout = d * P.vin * P.iout;
  const eff = pout / (pout + ls.total);
  // PWM darbe dizisi: DC = d, AC harmonikleri c_n = 2|sin(nπd)|/(nπ)
  const c1 = (2 * Math.abs(Math.sin(Math.PI * d))) / Math.PI;
  const thd = Math.sqrt(Math.max(0, (d * (1 - d)) / (c1 * c1 / 2) - 1));
  return { dev, d, f, irms, ls, Tj, pout, eff, c1, thd, overV: P.vin > dev.vr };
}

// 512 örnekli gerçek DFT: n = 1..24 harmonikleri (darbe dizisi)
function dftHarmonics(d, N = 512, H = 24) {
  const samples = new Float64Array(N);
  for (let k = 0; k < N; k++) samples[k] = k / N < d ? 1 : 0;
  const out = [];
  for (let n = 1; n <= H; n++) {
    let re = 0, im = 0;
    for (let k = 0; k < N; k++) {
      const ang = (2 * Math.PI * n * k) / N;
      re += samples[k] * Math.cos(ang);
      im -= samples[k] * Math.sin(ang);
    }
    out.push({ n, mag: (2 * Math.sqrt(re * re + im * im)) / N });
  }
  return out;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="PWM harmonik ve kayıp laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('r-dev', 'Anahtar', [{ v: 'si', l: 'Si MOSFET 80 V' }, { v: 'sic', l: 'SiC MOSFET 1200 V' }, { v: 'igbt', l: 'IGBT 1200 V' }], 'si')}
      ${ctlSlider('r-vin', 'Bara gerilimi V_in', 12, 400, 2, 48, (v) => `${v} V`)}
      ${ctlSlider('r-iout', 'Yük akımı I_out', 1, 40, 1, 15, (v) => `${v} A`)}
      ${ctlSlider('r-d', 'Görev oranı D', 10, 90, 1, 40, (v) => `%${v}`)}
      ${ctlSeg('r-f', 'Anahtarlama frekansı', [{ v: 20, l: '20 kHz' }, { v: 50, l: '50 kHz' }, { v: 100, l: '100 kHz' }, { v: 200, l: '200 kHz' }, { v: 400, l: '400 kHz' }], 200)}
      ${ctlSlider('r-ta', 'Ortam sıcaklığı T_a', 25, 85, 1, 45, (v) => `${v} °C`)}
      ${ctlSlider('r-rth', 'Termal direnç R_θJA', 0.3, 4, 0.1, 1.2, (v) => `${fmtNum(v, 1)} °C/W`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-thd', l: 'PWM THD (analitik)', big: true }, { id: 'ro-eff', l: 'Verim η', big: true },
        { id: 'ro-cond', l: 'İletim kaybı' }, { id: 'ro-sw', l: 'Anahtarlama kaybı' }, { id: 'ro-gate', l: 'Kapı sürme kaybı' },
        { id: 'ro-total', l: 'Toplam kayıp' }, { id: 'ro-tj', l: 'Bağlantı sıcaklığı T_j' }, { id: 'ro-vr', l: 'Anahtar gerilim sınıfı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { dev: 'si', vin: 48, iout: 15, d: 40, f: 200, ta: 45, rth: 1.2 };
  bindSeg(root, 'r-dev', state, 'dev');
  bindRange(root, 'r-vin', state, 'vin', (v) => `${v} V`);
  bindRange(root, 'r-iout', state, 'iout', (v) => `${v} A`);
  bindRange(root, 'r-d', state, 'd', (v) => `%${v}`);
  bindSeg(root, 'r-f', state, 'f', () => {}, Number);
  bindRange(root, 'r-ta', state, 'ta', (v) => `${v} °C`);
  bindRange(root, 'r-rth', state, 'rth', (v) => `${fmtNum(v, 1)} °C/W`);

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  const accent = '#ffb347', accent2 = '#5ad7e8';

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const P = { device: state.dev, vin: state.vin, iout: state.iout, d: state.d, f: state.f, ta: state.ta, rth: state.rth };
    const r = computePwm(P);
    const d = r.d, f = r.f;
    const harm = dftHarmonics(d, 512, 24);
    ro('ro-thd', `%${fmtNum(r.thd * 100, 1)}`);
    ro('ro-eff', `%${fmtNum(r.eff * 100, 2)}`);
    ro('ro-cond', `${fmtNum(r.ls.pcond, 2)} W`);
    ro('ro-sw', `${fmtNum(r.ls.psw, 2)} W`);
    ro('ro-gate', `${fmtNum(r.ls.pgate, 2)} W`);
    ro('ro-total', `${fmtNum(r.ls.total, 2)} W`);
    ro('ro-tj', `${fmtNum(r.Tj, 1)} °C${r.Tj > 150 ? ' ⚠' : ''}`);
    ro('ro-vr', `${r.dev.vr} V${r.overV ? ' ⚠ aşıldı' : ' ✓'}`);

    // ============ SOL ÜST: PWM KARŞILAŞTIRMA ============
    const lx = 20, ly = 16, lw = 736;
    D.panel(ctx, lx, ly, lw, 228, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'PWM ÜRETİMİ · TAŞIYICI ↔ REFERANS', lx + 18, ly + 26, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.3 });
    D.text(ctx, `D = %${state.d} · f_sw = ${fmtNum(f / 1e3, 0)} kHz · T = ${fmtNum(1e6 / f, 1)} µs`, lx + lw - 18, ly + 26, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });
    const wx = lx + 34, wy = ly + 46, ww = lw - 60, wh = 160;
    D.roundRect(ctx, wx, wy, ww, wh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); D.roundRect(ctx, wx, wy, ww, wh, 8); ctx.clip();
    for (let i = 1; i < 10; i++) D.line(ctx, wx + (ww * i) / 10, wy, wx + (ww * i) / 10, wy + wh, { color: 'rgba(160,205,220,0.08)', lw: 1 });
    for (let j = 1; j < 4; j++) D.line(ctx, wx, wy + (wh * j) / 4, wx + ww, wy + (wh * j) / 4, { color: 'rgba(160,205,220,0.08)', lw: 1 });
    // taşıyıcı üçgen (3 periyot)
    const triY = (u) => { const ph = (u * 3) % 1; return ph < 0.5 ? ph * 2 : 2 - ph * 2; };
    ctx.strokeStyle = 'rgba(192,132,252,0.85)'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 300; i++) { const u = i / 300; const px = wx + u * ww, py = wy + wh - 10 - triY(u) * (wh - 20); if (!i) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.stroke();
    // referans (D seviyesi) — sabit
    const refY = wy + wh - 10 - d * (wh - 20);
    ctx.strokeStyle = accent2; ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(wx, refY); ctx.lineTo(wx + ww, refY); ctx.stroke(); ctx.setLineDash([]);
    // PWM darbeleri (alt kısımda ayrı renkte)
    ctx.strokeStyle = accent; ctx.lineWidth = 2.4; ctx.beginPath();
    for (let i = 0; i <= 600; i++) {
      const u = i / 600; const ph = (u * 3) % 1; const on = ph < d ? 1 : 0;
      const px = wx + u * ww, py = wy + wh - 8 - on * 30;
      if (!i) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    D.text(ctx, `referans = D·V_tri`, wx + 8, refY - 8, { size: 10, family: 'mono', color: accent2 });
    D.text(ctx, 'taşıyıcı üçgen', wx + ww - 8, wy + 16, { size: 10, family: 'mono', color: '#c084fc', align: 'right' });
    D.text(ctx, 'PWM (0/1)', wx + ww - 8, wy + wh - 42, { size: 10, family: 'mono', color: accent, align: 'right' });
    ctx.restore();

    // ============ SOL ALT: HARMONİK SPEKTRUMU ============
    const hx = 20, hy = 258, hw = 736, hh = 246;
    D.panel(ctx, hx, hy, hw, hh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'HARMONİK SPEKTRUMU · 512 ÖRNEKLİ DFT', hx + 18, hy + 26, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.3 });
    D.text(ctx, `c₁ = ${fmtNum(r.c1, 3)} · THD = %${fmtNum(r.thd * 100, 1)}`, hx + hw - 18, hy + 26, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'right' });
    const bx0 = hx + 48, bx1 = hx + hw - 22, by0 = hy + 46, by1 = hy + hh - 44;
    const bw = bx1 - bx0, bh = by1 - by0;
    D.line(ctx, bx0, by1, bx1, by1, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
    D.line(ctx, bx0, by0, bx0, by1, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
    const H = harm.length, slot = bw / H;
    const maxMag = Math.max(...harm.map((x) => x.mag), 0.05);
    harm.forEach((h, i) => {
      const cx = bx0 + i * slot + slot / 2;
      const hgt = Math.max(2, (h.mag / maxMag) * (bh - 20));
      const isFund = h.n === 1;
      const pulse = 0.78 + 0.22 * Math.sin(t * 2.2 + i * 0.6);
      ctx.save();
      if (isFund) { ctx.shadowColor = accent; ctx.shadowBlur = 14; }
      const grd = ctx.createLinearGradient(0, by1 - hgt, 0, by1);
      if (isFund) { grd.addColorStop(0, '#ffe3a8'); grd.addColorStop(1, accent); }
      else if (h.n % 2 === 0) { grd.addColorStop(0, D.withAlpha(accent2, 0.55)); grd.addColorStop(1, D.withAlpha(accent2, 0.18)); }
      else { grd.addColorStop(0, D.withAlpha('#ffffff', 0.85 * pulse)); grd.addColorStop(1, D.withAlpha(accent2, 0.55)); }
      ctx.fillStyle = grd;
      D.roundRect(ctx, cx - slot * 0.32, by1 - hgt, slot * 0.64, hgt, 3); ctx.fill();
      ctx.restore();
      if (h.n === 1 || h.n === 2 || h.n === 3 || h.n === 5 || h.n === 10 || h.n === 15 || h.n === 20 || h.n === 24) {
        D.text(ctx, `${h.n}`, cx, by1 + 16, { size: 9.4, family: 'mono', color: h.n === 1 ? accent : 'rgba(204,222,244,0.5)', align: 'center' });
      }
    });
    D.text(ctx, 'harmonik mertebesi n (f = n · f_sw)', (bx0 + bx1) / 2, by1 + 34, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.44)', align: 'center' });
    D.text(ctx, `f_sw = ${fmtNum(f / 1e3, 0)} kHz`, bx0 - 6, by0 + 4, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
    D.text(ctx, `1. harmonik genliği c₁=${fmtNum(r.c1, 3)}; DC bileşeni D=${fmtNum(d, 2)}`, hx + 18, hy + hh - 14, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)' });

    // ============ SAĞ: KAYIP BÜTÇESİ VE SICAKLIK ============
    const rx = 772, ry = 16, rw = 488, rh = 488;
    D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'KAYIP BÜTÇESİ · ' + r.dev.name.toLocaleUpperCase('tr-TR'), rx + 20, ry + 28, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    if (r.overV) {
      D.tag(ctx, rx + rw - 18, ry + 26, `⚠ V_in > ${r.dev.vr} V sınıfı`, { color: '#fecaca', bg: 'rgba(239,68,68,0.2)', border: 'rgba(248,113,113,0.5)', size: 10, align: 'right', padX: 8, padY: 4, r: 6, family: 'mono', weight: 700 });
    }
    const losses = [
      { l: 'İletim', v: r.ls.pcond, c: accent },
      { l: 'Anahtarlama', v: r.ls.psw, c: '#ff7a4d' },
      { l: 'Kapı sürme', v: r.ls.pgate, c: accent2 },
    ];
    const pTot = Math.max(r.ls.total, 0.01);
    // yatay yığılmış çubuk
    const sx0 = rx + 24, sx1 = rx + rw - 24, sy0 = ry + 62, sw = sx1 - sx0;
    D.roundRect(ctx, sx0, sy0, sw, 26, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    let cur = sx0;
    losses.forEach((it) => {
      const w = (it.v / pTot) * sw;
      if (w > 0.5) { D.roundRect(ctx, cur, sy0, Math.max(w, 1.5), 26, 4); ctx.fillStyle = it.c; ctx.fill(); }
      cur += w;
    });
    losses.forEach((it, i) => {
      const yy = ry + 122 + i * 40;
      D.circle(ctx, rx + 30, yy - 4, 5, { fill: it.c });
      D.text(ctx, it.l, rx + 44, yy, { size: 12, family: 'body', weight: 600, color: 'rgba(226,236,248,0.86)' });
      D.text(ctx, `${fmtNum(it.v, 2)} W  (%${fmtNum((it.v / pTot) * 100, 0)})`, rx + rw - 24, yy, { size: 12, family: 'mono', weight: 600, color: it.c, align: 'right' });
      const fw = (it.v / pTot) * (rw - 48);
      D.roundRect(ctx, rx + 24, yy + 9, rw - 48, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, rx + 24, yy + 9, Math.max(2, fw), 4, 2); ctx.fillStyle = it.c; ctx.fill();
    });
    // toplam & verim
    const ty = ry + 258;
    D.line(ctx, rx + 24, ty, rx + rw - 24, ty, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'TOPLAM KAYIP', rx + 24, ty + 26, { size: 10, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.5)', ls: 1 });
    D.text(ctx, `${fmtNum(r.ls.total, 2)} W`, rx + 24, ty + 62, { size: 30, family: 'display', weight: 600, color: '#f7fafd' });
    D.text(ctx, 'VERİM η', rx + rw - 24, ty + 26, { size: 10, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.5)', ls: 1, align: 'right' });
    D.text(ctx, `%${fmtNum(r.eff * 100, 2)}`, rx + rw - 24, ty + 62, { size: 30, family: 'display', weight: 600, color: accent, align: 'right' });
    D.text(ctx, `P_out = D·V_in·I_out = ${fmtNum(r.pout, 1)} W`, rx + 24, ty + 88, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.56)' });
    // sıcaklık termometresi
    const my = ry + 380;
    D.line(ctx, rx + 24, my - 14, rx + rw - 24, my - 14, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'BAĞLANTI SICAKLIĞI T_j', rx + 24, my + 12, { size: 10.2, family: 'mono', weight: 700, color: accent, ls: 1.2 });
    D.text(ctx, `${fmtNum(r.Tj, 1)} °C / ${r.dev.kind === 'igbt' || state.dev === 'sic' ? 175 : 150} °C`, rx + rw - 24, my + 12, { size: 11.5, family: 'mono', weight: 600, color: r.Tj > 150 ? '#fca5a5' : '#f7fafd', align: 'right' });
    const tjmax = state.dev === 'si' ? 150 : 175;
    const frac = D.clamp(r.Tj / tjmax, 0, 1.1);
    D.roundRect(ctx, rx + 24, my + 26, rw - 48, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const tg = ctx.createLinearGradient(rx + 24, 0, rx + rw - 24, 0);
    tg.addColorStop(0, '#4ade80'); tg.addColorStop(0.6, '#fbbf24'); tg.addColorStop(1, '#ef4444');
    D.roundRect(ctx, rx + 24, my + 26, (rw - 48) * Math.min(1, frac), 12, 6); ctx.fillStyle = tg; ctx.fill();
    D.line(ctx, rx + rw - 24 - (rw - 48) * (150 / tjmax), my + 22, rx + rw - 24 - (rw - 48) * (150 / tjmax), my + 42, { color: 'rgba(255,255,255,0.5)', lw: 1.5, dash: [3, 3] });
    D.text(ctx, `T_j = T_a + P_toplam · R_θ = ${state.ta} + ${fmtNum(r.ls.total, 2)} × ${fmtNum(state.rth, 1)} °C/W`, rx + 24, my + 66, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.6)' });
    D.text(ctx, `R_DS(on)(T) = R_25·[1+α(T−25)] · α = ${state.dev === 'igbt' ? 'V_CE sıcaklık katsayısı' : state.dev === 'sic' ? '0,0042/°C' : '0,006/°C'}`, rx + 24, my + 86, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.44)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
