// Lab 05 — CubeSat Güç Bütçesi (yörünge tutulması + enerji dengesi + batarya çevrimi)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const PRESETS = {
  '1u': { name: '1U · eğitim', area: 0.025, eff: 0.28, alt: 550, beta: 0, bus: 2.0, pay: 3.0, duty: 25, bat: 6, dod: 30 },
  '3u': { name: '3U · gözlem', area: 0.08, eff: 0.30, alt: 550, beta: 0, bus: 3.0, pay: 8.0, duty: 38, bat: 12, dod: 40 },
  '6u': { name: '6U · gelişmiş', area: 0.22, eff: 0.32, alt: 600, beta: 20, bus: 8.0, pay: 25.0, duty: 45, bat: 40, dod: 50 },
};
const S0 = 1361, KILL = 0.55, EFF_CHG = 0.9;

function compute(st) {
  const r = O.RE + st.alt;
  const T = O.orbitPeriod(r);
  const fe = O.eclipseFraction(r, st.beta);
  const tEcl = fe * T, tSun = (1 - fe) * T;
  const Psa = S0 * st.area * st.eff * KILL;
  const Pavg = st.bus + st.pay * (st.duty / 100);
  const Egen = Psa * tSun / 3600;
  const Euse = Pavg * T / 3600;
  const margin = Egen - Euse;
  const Eecl = Pavg * tEcl / 3600;
  const usable = st.bat * (st.dod / 100);
  const EbatReq = Eecl / (st.dod / 100);
  const surplusSun = (Psa - Pavg) * tSun / 3600;
  const chargeReq = Eecl / EFF_CHG;
  let status, statusCol;
  if (margin < 0) { status = 'KIRMIZI · yörünge enerji açığı'; statusCol = '#ff6b7a'; }
  else if (usable < Eecl) { status = 'TURUNCU · batarya tutulmada yetmez'; statusCol = '#ff9b6a'; }
  else if (surplusSun < chargeReq) { status = 'SARI · şarj yetersiz'; statusCol = '#f6b64e'; }
  else { status = 'YEŞİL · enerji dengesi sağlam'; statusCol = '#6ee7a8'; }
  // Batarya SoC zaman serisi (2 yörünge): sun 0..tSun, eclipse tSun..T
  const soc = [];
  let eb = Math.min(usable, Eecl) * 0.5;
  const N = 120;
  for (let k = 0; k <= N * 2; k++) {
    const tt = (k / (N * 2)) * 2 * T;
    soc.push(eb);
    if (k === N * 2) break;
    const dtStep = (2 * T) / (N * 2) / 3600; // saat
    const inSun = (tt % T) < tSun;
    if (inSun) eb = Math.min(usable, eb + Math.max(0, (Psa * EFF_CHG - Pavg)) * dtStep);
    else eb = Math.max(0, eb - Pavg * dtStep);
  }
  return { r, T, fe, tEcl, tSun, Psa, Pavg, Egen, Euse, margin, Eecl, usable, EbatReq, surplusSun, chargeReq, status, statusCol, soc };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="CubeSat güç bütçesi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'CubeSat boyutu', Object.entries(PRESETS).map(([k, v]) => ({ v: k, l: v.name.split(' · ')[0] })), '3u', { wide: true })}
      ${ctlSlider('r-area', 'Güneş paneli alanı A', 0.01, 0.5, 0.005, 0.08, (v) => `${fmtNum(v, 3)} m²`)}
      ${ctlSlider('r-eff', 'Hücre verimi η', 0.15, 0.38, 0.01, 0.30, (v) => `%${fmtNum(v * 100, 0)}`)}
      ${ctlSlider('r-alt', 'Yörünge irtifası', 400, 1200, 10, 550, (v) => `${v} km`)}
      ${ctlSlider('r-beta', 'Beta açısı β', 0, 90, 1, 0, (v) => `${v}°`)}
      ${ctlSlider('r-bus', 'Platform yükü (sürekli)', 1, 20, 0.5, 3, (v) => `${fmtNum(v, 1)} W`)}
      ${ctlSlider('r-pay', 'Yük gücü (aktifken)', 0, 25, 0.5, 8, (v) => `${fmtNum(v, 1)} W`)}
      ${ctlSlider('r-duty', 'Yük görev çevrimi', 0, 100, 1, 38, (v) => `%${v}`)}
      ${ctlSlider('r-bat', 'Batarya kapasitesi', 2, 50, 0.5, 12, (v) => `${fmtNum(v, 1)} Wh`)}
      ${ctlSlider('r-dod', 'İzin verilen DoD', 20, 80, 5, 40, (v) => `%${v}`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-period', l: 'Yörünge periyodu' },
        { id: 'ro-ecl', l: 'Tutulma / güneşli' },
        { id: 'ro-psa', l: 'Panel gücü (güneşli)' },
        { id: 'ro-pavg', l: 'Ortalama yük' },
        { id: 'ro-margin', l: 'Enerji marjı / yörünge' },
        { id: 'ro-bat', l: 'Batarya ihtiyacı' },
        { id: 'ro-status', l: 'Denge durumu', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { preset: '3u', area: 0.08, eff: 0.30, alt: 550, beta: 0, bus: 3.0, pay: 8.0, duty: 38, bat: 12, dod: 40 };
  const syncPreset = () => {
    let active = null;
    for (const [k, p] of Object.entries(PRESETS)) {
      if (Math.abs(p.area - state.area) < 1e-4 && Math.abs(p.eff - state.eff) < 1e-4 && p.alt === state.alt && p.beta === state.beta && Math.abs(p.bus - state.bus) < 1e-4 && Math.abs(p.pay - state.pay) < 1e-4 && p.duty === state.duty && p.bat === state.bat && p.dod === state.dod) active = k;
    }
    root.querySelectorAll('#seg-preset button').forEach((b) => {
      b.classList.toggle('active', b.dataset.v === active);
      b.setAttribute('aria-pressed', b.dataset.v === active ? 'true' : 'false');
    });
  };
  bindRange(root, 'r-area', state, 'area', (v) => `${fmtNum(v, 3)} m²`, syncPreset);
  bindRange(root, 'r-eff', state, 'eff', (v) => `%${fmtNum(v * 100, 0)}`, syncPreset);
  bindRange(root, 'r-alt', state, 'alt', (v) => `${v} km`, syncPreset);
  bindRange(root, 'r-beta', state, 'beta', (v) => `${v}°`, syncPreset);
  bindRange(root, 'r-bus', state, 'bus', (v) => `${fmtNum(v, 1)} W`, syncPreset);
  bindRange(root, 'r-pay', state, 'pay', (v) => `${fmtNum(v, 1)} W`, syncPreset);
  bindRange(root, 'r-duty', state, 'duty', (v) => `%${v}`, syncPreset);
  bindRange(root, 'r-bat', state, 'bat', (v) => `${fmtNum(v, 1)} Wh`, syncPreset);
  bindRange(root, 'r-dod', state, 'dod', (v) => `%${v}`, syncPreset);
  bindSeg(root, 'seg-preset', state, 'preset', () => {
    const p = PRESETS[state.preset]; if (!p) return;
    const set = (id, val) => { const inp = root.querySelector(`#${id}`); if (!inp) return; inp.value = String(val); inp.dispatchEvent(new Event('input', { bubbles: true })); };
    set('r-area', p.area); set('r-eff', p.eff); set('r-alt', p.alt); set('r-beta', p.beta); set('r-bus', p.bus); set('r-pay', p.pay); set('r-duty', p.duty); set('r-bat', p.bat); set('r-dod', p.dod);
    syncPreset();
  });

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#6c8cff', '#5ad7e8');
    const accent = '#6c8cff', accent2 = '#5ad7e8', amber = '#f6b64e', green = '#6ee7a8', violet = '#c4b5fd', red = '#ff6b7a';
    const c = compute(state);

    ro('ro-period', `${fmtNum(c.T / 60, 1)} dk`);
    ro('ro-ecl', `${fmtNum(c.tEcl / 60, 1)} / ${fmtNum(c.tSun / 60, 1)} dk (%${fmtNum(c.fe * 100, 1)})`);
    ro('ro-psa', `${fmtNum(c.Psa, 2)} W`);
    ro('ro-pavg', `${fmtNum(c.Pavg, 2)} W`);
    ro('ro-margin', `${c.margin >= 0 ? '+' : ''}${fmtNum(c.margin, 2)} Wh`);
    ro('ro-bat', `${fmtNum(c.EbatReq, 1)} Wh (kullanılabilir ${fmtNum(c.usable, 1)})`);
    ro('ro-status', c.status);

    // ============ SOL: YÖRÜNGE VE TUTULMA ============
    const L = { x: 14, y: 14, w: 594, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'YÖRÜNGE AYDINLANMA ORANI VE TUTULMA', L.x + 20, L.y + 26, { size: 10.4, family: 'mono', weight: 600, color: accent2, ls: 1.0 });
    const cx = L.x + 286, cy = L.y + 252, orbR = 152;
    const scale = orbR / (O.RE + state.alt);
    const Re = O.RE * scale;
    // güneş ışınları (sağdan)
    for (let k = 0; k < 6; k++) {
      const yy = L.y + 90 + k * 62;
      D.line(ctx, L.x + L.w - 10, yy, cx + orbR + 24, yy, { color: 'rgba(255,214,140,0.16)', lw: 1.3, dash: [6, 8] });
    }
    D.circle(ctx, L.x + L.w - 38, L.y + 68, 18, { fill: '#ffd98a', alpha: 0.9 });
    D.text(ctx, 'güneş', L.x + L.w - 38, L.y + 104, { size: 9.2, family: 'mono', color: '#ffd98a', align: 'center' });
    // gölge konisi (sol)
    ctx.save();
    ctx.beginPath();
    const aLim = Math.asin(D.clamp(O.RE / (O.RE + state.alt), -1, 1));
    // silindirik gölge: sol yarıda |y-cy| < Re
    ctx.rect(L.x + 16, cy - Re, cx - L.x - 16, Re * 2);
    const grd = ctx.createLinearGradient(cx, 0, L.x + 16, 0);
    grd.addColorStop(0, 'rgba(2,4,10,0.62)'); grd.addColorStop(1, 'rgba(2,4,10,0.05)');
    ctx.fillStyle = grd; ctx.fill();
    ctx.restore();
    D.text(ctx, 'Dünya gölgesi', L.x + 26, cy - Re - 8, { size: 9.2, family: 'mono', color: D.withAlpha(violet, 0.8) });
    O.drawEarth(ctx, cx, cy, Re, { spin: t * 0.08, tilt: -0.22, sunAngle: 0.12, accent, accent2, grid: Re > 50 });
    // yörünge dairesi
    D.circle(ctx, cx, cy, orbR, { stroke: D.withAlpha(accent2, 0.4), lw: 1.5 });
    // gölge yayı vurgusu: x<cx ve |y-cy|<Re → açı: π−aLim .. π+aLim
    if (c.fe > 0.001) {
      ctx.save();
      ctx.strokeStyle = D.withAlpha(violet, 0.75); ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, orbR, Math.PI - aLim, Math.PI + aLim); ctx.stroke();
      ctx.restore();
    }
    // güneşli yay
    ctx.save();
    ctx.strokeStyle = D.withAlpha(amber, 0.6); ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy, orbR, Math.PI + aLim, 2 * Math.PI + Math.PI - aLim); ctx.stroke();
    ctx.restore();
    // uydu canlı
    const ang = -t * 0.55 + 0.5;
    const sx = cx + Math.cos(ang) * orbR, sy = cy + Math.sin(ang) * orbR;
    const inShadow = Math.cos(ang) < 0 && Math.abs(Math.sin(ang)) <= Re / orbR;
    O.drawSat(ctx, sx, sy, 0.62, { color: inShadow ? '#8fb4ff' : '#f6b64e', color2: accent2, rot: ang + Math.PI / 2, t });
    // etiketler
    D.tag(ctx, L.x + 20, L.y + 64, `irtifa ${state.alt} km · β ${state.beta}°`, { color: '#07101a', bg: accent2, size: 10, weight: 700, upper: false });
    D.tag(ctx, L.x + 20, cy + 2, inShadow ? 'GÖLGEDE · batarya deşarj' : 'GÜNEŞLİ · panel üretiyor', { color: inShadow ? '#dbe6ff' : '#07101a', bg: inShadow ? 'rgba(30,42,78,0.95)' : amber, size: 10, weight: 700, upper: false });
    // alt açıklama kartı
    D.panel(ctx, L.x + 16, L.y + 400, L.w - 32, 76, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, `P_sa = S₀ · A · η · k_ill = 1361 × ${fmtNum(state.area, 3)} × ${fmtNum(state.eff, 2)} × 0,55 = ${fmtNum(c.Psa, 2)} W`, L.x + 30, L.y + 424, { size: 10, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `T = 2π√(r³/μ) = ${fmtNum(c.T / 60, 1)} dk · f_e = (1/π)arccos(√(r²−R⊕²)/(r cosβ)) = %${fmtNum(c.fe * 100, 1)}`, L.x + 30, L.y + 446, { size: 9.2, family: 'mono', color: accent2, maxWidth: L.w - 60 });
    D.text(ctx, `güneşli ${fmtNum(c.tSun / 60, 1)} dk · gölge ${fmtNum(c.tEcl / 60, 1)} dk`, L.x + 30, L.y + 466, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.72)' });

    // ============ SAĞ ÜST: ENERJİ BÜTÇESİ ÇUBUKLARI ============
    const R1 = { x: 622, y: 14, w: 644, h: 222 };
    D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'YÖRÜNGE ENERJİ BÜTÇESİ (Wh / yörünge)', R1.x + 20, R1.y + 26, { size: 10.6, family: 'mono', weight: 600, color: accent, ls: 0.9 });
    const items = [
      { l: 'Üretim E_üret', v: c.Egen, c: amber },
      { l: 'Tüketim E_tüket', v: c.Euse, c: accent2 },
      { l: 'Batarya ihtiyacı', v: c.EbatReq, c: violet },
      { l: 'Kullanılabilir batarya', v: c.usable, c: green },
    ];
    const maxV = Math.max(1, ...items.map((i) => i.v)) * 1.15;
    const bx = R1.x + 190, bw = R1.w - 300;
    items.forEach((it, i) => {
      const yy = R1.y + 48 + i * 38;
      D.text(ctx, it.l, R1.x + 20, yy + 14, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(228,240,253,0.86)' });
      D.roundRect(ctx, bx, yy + 2, bw, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      const w = bw * D.clamp(it.v / maxV, 0, 1) * (0.97 + 0.03 * Math.sin(t * 2 + i));
      D.roundRect(ctx, bx, yy + 2, Math.max(3, w), 16, 8); ctx.fillStyle = D.withAlpha(it.c, 0.82); ctx.fill();
      D.text(ctx, `${fmtNum(it.v, 2)} Wh`, R1.x + R1.w - 20, yy + 15, { size: 11.4, family: 'mono', weight: 600, color: it.c, align: 'right' });
    });
    // marj etiketi
    D.tag(ctx, R1.x + 20, R1.y + 200, `marj ${c.margin >= 0 ? '+' : ''}${fmtNum(c.margin, 2)} Wh/yörünge · şarj için fazla ${fmtNum(c.surplusSun, 2)} Wh (gerek ${fmtNum(c.chargeReq, 2)})`, { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: D.withAlpha(c.statusCol, 0.4), size: 9.4, upper: false });

    // ============ SAĞ ALT: BATARYA ŞARJ/DEŞARJ ÇEVRİMİ ============
    const R2 = { x: 622, y: 250, w: 644, h: 256 };
    D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'BATARYA ENERJİSİ · 2 YÖRÜNGE (güneşli / gölge)', R2.x + 20, R2.y + 26, { size: 10.4, family: 'mono', weight: 600, color: green, ls: 0.8 });
    const gx = R2.x + 64, gy = R2.y + 48, gw = R2.w - 92, gh = 148;
    const yMax = Math.max(0.5, c.usable * 1.08, Math.max(...c.soc) * 1.08);
    const yOf = (v) => gy + gh - D.clamp(v / yMax, 0, 1) * gh;
    D.panel(ctx, gx - 40, gy - 8, gw + 56, gh + 44, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 12 });
    // gölge/güneş bölgeleri
    const T2 = 2 * c.T;
    for (let o = 0; o < 2; o++) {
      const x1 = gx + ((o * c.T) / T2) * gw, x2 = gx + ((o * c.T + c.tSun) / T2) * gw, x3 = gx + (((o + 1) * c.T) / T2) * gw;
      ctx.fillStyle = 'rgba(246,182,78,0.055)'; ctx.fillRect(x1, gy, x2 - x1, gh);
      ctx.fillStyle = 'rgba(196,181,253,0.09)'; ctx.fillRect(x2, gy, x3 - x2, gh);
    }
    // kullanılabilir sınır
    D.line(ctx, gx, yOf(c.usable), gx + gw, yOf(c.usable), { color: D.withAlpha(green, 0.45), lw: 1.2, dash: [5, 5] });
    D.text(ctx, `kullanılabilir ${fmtNum(c.usable, 1)} Wh`, gx + gw, yOf(c.usable) - 5, { size: 8.6, family: 'mono', color: D.withAlpha(green, 0.8), align: 'right' });
    // eğri
    const pts = c.soc.map((v, i) => [gx + (i / (c.soc.length - 1)) * gw, yOf(v)]);
    D.polygon(ctx, pts, { fill: null, closed: false, stroke: accent2, lw: 2.6 });
    const mi = Math.floor(D.mod(t / 10, 1) * (pts.length - 1));
    D.line(ctx, pts[mi][0], gy, pts[mi][0], gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1 });
    D.glowDot(ctx, pts[mi][0], pts[mi][1], 4.6, '#fff', 12, 1);
    D.text(ctx, 'zaman → (güneşli: şarj · gölge: deşarj)', gx + gw, gy + gh + 22, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
    [0, yMax / 2, yMax].forEach((v) => D.text(ctx, `${fmtNum(v, 1)}`, gx - 8, yOf(v), { size: 8.4, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'right', baseline: 'middle' }));
    // durum
    D.text(ctx, c.status, R2.x + 20, R2.y + R2.h - 14, { size: 11.4, family: 'mono', weight: 700, color: c.statusCol });
    D.text(ctx, `şarj verimi %90 · k_ill = 0,55 · Li-iyon`, R2.x + R2.w - 20, R2.y + R2.h - 14, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}

export const _test = { compute, PRESETS };
