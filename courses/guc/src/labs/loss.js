// Lab 04 — Kayıp & Verim Bütçesi Laboratuvarı
// Cihaz türü, sıcaklık bağımlı iletim kaybı, anahtarlama, kapı, manyetik ve termal iterasyon.
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

export const LOSS_DEVICES = {
  sic: { name: 'SiC MOSFET 1200 V', kind: 'mosfet', vr: 1200, r25: 0.012, alpha: 0.0042, qg: 60e-9, vgs: 15, trf: 10e-9, coss: 80e-12, tjmax: 175 },
  si: { name: 'Si MOSFET 100 V', kind: 'mosfet', vr: 100, r25: 0.004, alpha: 0.006, qg: 30e-9, vgs: 10, trf: 16e-9, coss: 300e-12, tjmax: 150 },
  igbt: { name: 'IGBT 1200 V', kind: 'igbt', vr: 1200, vce25: 1.7, tempco: 0.0035, qg: 140e-9, vgs: 15, trf: 70e-9, coss: 60e-12, tjmax: 175 },
};

export function computeLoss(devKey, P) {
  const dev = LOSS_DEVICES[devKey];
  const f = P.f * 1e3, Dn = P.d / 100;
  const evalAt = (Tj) => {
    const dT = Tj - 25;
    const irms = P.iout * Math.sqrt(Dn);
    let pcond;
    if (dev.kind === 'mosfet') pcond = irms * irms * dev.r25 * (1 + dev.alpha * dT);
    else pcond = dev.vce25 * (1 + dev.tempco * dT) * P.iout * Dn;
    const psw = 0.5 * P.vin * P.iout * dev.trf * f + 0.5 * dev.coss * P.vin * P.vin * f;
    const pgate = dev.qg * dev.vgs * f;
    const pout = P.vin * Dn * P.iout;
    const pmag = P.iout * P.iout * 0.004 + 0.0015 * pout;
    const poth = 0.003 * pout;
    const total = pcond + psw + pgate + pmag + poth;
    return { pcond, psw, pgate, pmag, poth, total, pout };
  };
  let Tj = P.ta + 30;
  let ls = evalAt(Tj);
  for (let i = 0; i < 14; i++) { Tj = P.ta + ls.total * P.rth; ls = evalAt(Tj); }
  const eff = ls.pout / (ls.pout + ls.total);
  const rthMax = (dev.tjmax - P.ta) / Math.max(0.01, ls.total);
  return { dev, ls, Tj, eff, rthMax, overV: P.vin > dev.vr };
}

export function effCurve(devKey, P, Iout) {
  const r = computeLoss(devKey, { ...P, iout: Iout });
  return r.eff * 100;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Kayıp ve verim bütçesi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('r-dev', 'Anahtar teknolojisi', [{ v: 'sic', l: 'SiC MOSFET 1200 V' }, { v: 'si', l: 'Si MOSFET 100 V' }, { v: 'igbt', l: 'IGBT 1200 V' }], 'sic')}
      ${ctlSlider('r-vin', 'Bara gerilimi V_in', 24, 800, 4, 400, (v) => `${v} V`)}
      ${ctlSlider('r-iout', 'Çıkış akımı I_out', 2, 60, 1, 20, (v) => `${v} A`)}
      ${ctlSlider('r-d', 'Görev oranı D', 20, 80, 5, 50, (v) => `%${v}`)}
      ${ctlSeg('r-f', 'Anahtarlama frekansı', [{ v: 20, l: '20 kHz' }, { v: 50, l: '50 kHz' }, { v: 100, l: '100 kHz' }, { v: 200, l: '200 kHz' }, { v: 400, l: '400 kHz' }], 100)}
      ${ctlSlider('r-ta', 'Ortam sıcaklığı T_a', 25, 85, 1, 45, (v) => `${v} °C`)}
      ${ctlSlider('r-rth', 'Soğutucu R_θJA', 0.2, 6, 0.1, 1.5, (v) => `${fmtNum(v, 1)} °C/W`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-eff', l: 'Verim η', big: true }, { id: 'ro-total', l: 'Toplam kayıp', big: true },
        { id: 'ro-cond', l: 'İletim' }, { id: 'ro-sw', l: 'Anahtarlama' }, { id: 'ro-gate', l: 'Kapı' },
        { id: 'ro-mag', l: 'Manyetik + diğer' }, { id: 'ro-tj', l: 'Bağlantı sıcaklığı T_j' }, { id: 'ro-rthmax', l: 'İzin verilen R_θ (maks)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { dev: 'sic', vin: 400, iout: 20, d: 50, f: 100, ta: 45, rth: 1.5 };
  bindSeg(root, 'r-dev', state, 'dev');
  bindRange(root, 'r-vin', state, 'vin', (v) => `${v} V`);
  bindRange(root, 'r-iout', state, 'iout', (v) => `${v} A`);
  bindRange(root, 'r-d', state, 'd', (v) => `%${v}`);
  bindSeg(root, 'r-f', state, 'f', () => {}, Number);
  bindRange(root, 'r-ta', state, 'ta', (v) => `${v} °C`);
  bindRange(root, 'r-rth', state, 'rth', (v) => `${fmtNum(v, 1)} °C/W`);

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  const accent = '#f97316', accent2 = '#60a5fa';

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const P = { vin: state.vin, iout: state.iout, d: state.d, f: state.f, ta: state.ta, rth: state.rth };
    const r = computeLoss(state.dev, P);
    ro('ro-eff', `%${fmtNum(r.eff * 100, 2)}`);
    ro('ro-total', `${fmtNum(r.ls.total, 1)} W`);
    ro('ro-cond', `${fmtNum(r.ls.pcond, 2)} W`);
    ro('ro-sw', `${fmtNum(r.ls.psw, 2)} W`);
    ro('ro-gate', `${fmtNum(r.ls.pgate, 2)} W`);
    ro('ro-mag', `${fmtNum(r.ls.pmag + r.ls.poth, 2)} W`);
    ro('ro-tj', `${fmtNum(r.Tj, 1)} °C${r.Tj > r.dev.tjmax ? ' ⚠' : ''}`);
    ro('ro-rthmax', `${fmtNum(r.rthMax, 2)} °C/W`);

    // ============ SOL: VERİM EĞRİSİ ============
    const lx = 20, ly = 16, lw = 716, lh = 488;
    D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'VERİM EĞRİSİ η(I_out)', lx + 20, ly + 28, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.3 });
    D.text(ctx, `T_a=${state.ta} °C · R_θ=${fmtNum(state.rth, 1)} °C/W · V_in=${state.vin} V · f=${state.f} kHz · D=%${state.d}`, lx + lw - 20, ly + 28, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)', align: 'right' });
    const gx = lx + 68, gy = ly + 56, gw = lw - 104, gh = lh - 128;
    D.roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); D.roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
    // ızgara
    const Imin = 1, Imax = 60, eMin = 80, eMax = 100;
    const mapX = (I) => gx + ((I - Imin) / (Imax - Imin)) * gw;
    const mapY = (e) => gy + gh - ((D.clamp(e, eMin, eMax) - eMin) / (eMax - eMin)) * gh;
    for (let e = 80; e <= 100; e += 5) {
      D.line(ctx, gx, mapY(e), gx + gw, mapY(e), { color: D.withAlpha(accent2, e === 100 ? 0.25 : 0.1), lw: 1 });
      D.text(ctx, `%${e}`, gx - 10, mapY(e), { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right', baseline: 'middle' });
    }
    for (let I = 10; I <= 60; I += 10) {
      D.line(ctx, mapX(I), gy, mapX(I), gy + gh, { color: D.withAlpha(accent2, 0.1), lw: 1 });
      D.text(ctx, `${I}`, mapX(I), gy + gh + 17, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' });
    }
    // eğri
    const pts = [];
    for (let I = 2; I <= 60; I += 1) {
      const e = effCurve(state.dev, P, I);
      pts.push([I, e]);
    }
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(mapX(pts[0][0]), mapY(pts[0][1]));
    pts.forEach(([I, e]) => ctx.lineTo(mapX(I), mapY(e)));
    ctx.lineTo(mapX(60), mapY(80)); ctx.lineTo(mapX(2), mapY(80)); ctx.closePath();
    const fg = ctx.createLinearGradient(0, gy, 0, gy + gh); fg.addColorStop(0, D.withAlpha(accent, 0.26)); fg.addColorStop(1, D.withAlpha(accent, 0.02));
    ctx.fillStyle = fg; ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 14;
    ctx.beginPath();
    pts.forEach(([I, e], i) => { const x = mapX(I), y = mapY(e); if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.stroke(); ctx.restore();
    // çalışma noktası
    const ox = mapX(state.iout), oy = mapY(r.eff * 100);
    D.line(ctx, ox, gy, ox, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 4] });
    D.line(ctx, gx, oy, ox, oy, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 4] });
    D.glowDot(ctx, ox, oy, 6.4, '#ffffff', 18, 1);
    const tipW = 196, tipX = ox > gx + gw - tipW - 18 ? ox - tipW - 14 : ox + 14, tipY = Math.max(gy + 6, oy - 40);
    D.panel(ctx, tipX, tipY, tipW, 32, { fill: 'rgba(8,13,24,0.94)', stroke: 'rgba(255,255,255,0.16)', r: 8 });
    D.text(ctx, `${fmtNum(state.iout, 0)} A → η %${fmtNum(r.eff * 100, 2)}`, tipX + tipW / 2, tipY + 16.5, { size: 10.8, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center', baseline: 'middle' });
    ctx.restore();
    D.text(ctx, 'I_out (A)', gx + gw, gy + gh + 36, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
    D.text(ctx, 'η (%)', gx - 10, gy - 10, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'left' });
    D.text(ctx, `P_out = D·V_in·I_out = ${fmtNum(r.ls.pout, 1)} W  ·  ${r.dev.name}  ·  ${r.ls.pout >= 0 ? 'η = P_out / (P_out + P_kayıp)' : ''}`, lx + 20, ly + lh - 16, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.52)' });
    if (r.overV) D.tag(ctx, lx + lw - 20, ly + 56, `⚠ V_in > ${r.dev.vr} V sınıfı`, { color: '#fecaca', bg: 'rgba(239,68,68,0.22)', border: 'rgba(248,113,113,0.5)', size: 10.5, align: 'right', padX: 9, padY: 5, r: 7, family: 'mono', weight: 700 });

    // ============ SAĞ: KAYIP BÜTÇESİ + TERMAL ============
    const rx = 756, ry = 16, rw = 504, rh = 488;
    D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
    D.text(ctx, 'KAYIP BÜTÇESİ', rx + 20, ry + 28, { size: 11.5, family: 'mono', weight: 700, color: accent2, ls: 1.3 });
    const losses = [
      { l: 'İletim (R_DS(on)/V_CE)', v: r.ls.pcond, c: accent },
      { l: 'Anahtarlama (t_r+t_f, C_oss)', v: r.ls.psw, c: '#ff7a4d' },
      { l: 'Kapı sürme (Q_g)', v: r.ls.pgate, c: '#c084fc' },
      { l: 'Manyetik (DCR + çekirdek)', v: r.ls.pmag, c: accent2 },
      { l: 'Diğer (ESR, kontrol, yardımcı)', v: r.ls.poth, c: '#4ade80' },
    ];
    const pTot = Math.max(r.ls.total, 0.01);
    const sx0 = rx + 24, sx1 = rx + rw - 24, sy0 = ry + 48, sw = sx1 - sx0;
    D.roundRect(ctx, sx0, sy0, sw, 24, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    let cur = sx0;
    losses.forEach((it) => { const w = (it.v / pTot) * sw; if (w > 0.6) { D.roundRect(ctx, cur, sy0, Math.max(w, 1.5), 24, 4); ctx.fillStyle = it.c; ctx.fill(); } cur += w; });
    losses.forEach((it, i) => {
      const yy = ry + 104 + i * 35;
      D.circle(ctx, rx + 30, yy - 4, 5, { fill: it.c });
      D.text(ctx, it.l, rx + 44, yy, { size: 12.2, family: 'body', weight: 600, color: 'rgba(226,236,248,0.86)' });
      D.text(ctx, `${fmtNum(it.v, 2)} W  (%${fmtNum((it.v / pTot) * 100, 1)})`, rx + rw - 24, yy, { size: 11.8, family: 'mono', weight: 600, color: it.c, align: 'right' });
    });
    // toplam satırı
    const ty = ry + 286;
    D.line(ctx, rx + 24, ty, rx + rw - 24, ty, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'TOPLAM KAYIP', rx + 24, ty + 24, { size: 10, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.5)', ls: 1 });
    D.text(ctx, `${fmtNum(r.ls.total, 2)} W`, rx + 24, ty + 58, { size: 28, family: 'display', weight: 600, color: '#f7fafd' });
    D.text(ctx, 'VERİM', rx + rw - 24, ty + 24, { size: 10, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.5)', ls: 1, align: 'right' });
    D.text(ctx, `%${fmtNum(r.eff * 100, 2)}`, rx + rw - 24, ty + 58, { size: 28, family: 'display', weight: 600, color: accent, align: 'right' });
    // termal bölüm
    const my = ry + 366;
    D.line(ctx, rx + 24, my - 12, rx + rw - 24, my - 12, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'TERMAL MARJ', rx + 24, my + 10, { size: 10.2, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
    const ok = r.Tj <= r.dev.tjmax;
    D.tag(ctx, rx + rw - 24, my + 8, ok ? '✓ Soğutucu yeterli' : '⚠ Soğutucu yetersiz', { color: ok ? '#86efac' : '#fecaca', bg: ok ? 'rgba(74,222,128,0.14)' : 'rgba(239,68,68,0.2)', border: ok ? 'rgba(74,222,128,0.4)' : 'rgba(248,113,113,0.5)', size: 10, align: 'right', padX: 8, padY: 4, r: 6, family: 'mono', weight: 700 });
    const frac = D.clamp(r.Tj / r.dev.tjmax, 0, 1.08);
    D.roundRect(ctx, rx + 24, my + 26, rw - 48, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const tg = ctx.createLinearGradient(rx + 24, 0, rx + rw - 24, 0);
    tg.addColorStop(0, '#4ade80'); tg.addColorStop(0.62, '#fbbf24'); tg.addColorStop(1, '#ef4444');
    D.roundRect(ctx, rx + 24, my + 26, (rw - 48) * Math.min(1, frac), 12, 6); ctx.fillStyle = tg; ctx.fill();
    D.line(ctx, rx + rw - 24, my + 20, rx + rw - 24, my + 44, { color: 'rgba(255,255,255,0.55)', lw: 1.6 });
    D.text(ctx, `T_j = ${fmtNum(r.Tj, 1)} °C  (sınır ${r.dev.tjmax} °C)`, rx + 24, my + 60, { size: 13, family: 'mono', weight: 600, color: ok ? '#f7fafd' : '#fca5a5' });
    D.text(ctx, `T_j = T_a + P_toplam · R_θ = ${state.ta} + ${fmtNum(r.ls.total, 1)} × ${fmtNum(state.rth, 1)} = ${fmtNum(r.Tj, 1)} °C`, rx + 24, my + 80, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
    D.text(ctx, `İzin verilen en büyük R_θ = (${r.dev.tjmax} − ${state.ta}) / ${fmtNum(r.ls.total, 1)} = ${fmtNum(r.rthMax, 2)} °C/W  →  şimdiki ${fmtNum(state.rth, 1)} °C/W`, rx + 24, my + 98, { size: 10.4, family: 'mono', color: ok ? 'rgba(134,239,172,0.75)' : 'rgba(252,165,165,0.85)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
