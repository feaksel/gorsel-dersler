// Lab 02 — Geçiş Tahmini & Yer İzi (TLE benzeri dairesel yörünge, 48 saat analizi)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const DEG = Math.PI / 180;
const STATIONS = {
  istanbul: { name: 'İstanbul', lat: 41.0, lon: 29.0 },
  ankara: { name: 'Ankara', lat: 39.9, lon: 32.8 },
  svalbard: { name: 'Svalbard', lat: 78.2, lon: 15.6 },
  quito: { name: 'Quito', lat: -0.2, lon: -78.5 },
};

function satEcef(tSec, alt, incDeg, raanDeg) {
  const r = O.RE + alt;
  const n = Math.sqrt(O.MU / (r * r * r));
  const u = n * tSec;
  const inc = incDeg * DEG, raan = raanDeg * DEG;
  const x = r * (Math.cos(raan) * Math.cos(u) - Math.sin(raan) * Math.sin(u) * Math.cos(inc));
  const y = r * (Math.sin(raan) * Math.cos(u) + Math.cos(raan) * Math.sin(u) * Math.cos(inc));
  const z = r * (Math.sin(u) * Math.sin(inc));
  const th = O.OMEGA_E * tSec;
  const xe = x * Math.cos(th) + y * Math.sin(th);
  const ye = -x * Math.sin(th) + y * Math.cos(th);
  return [xe, ye, z];
}
function ground(tSec, alt, inc, raan) {
  const p = satEcef(tSec, alt, inc, raan);
  const lat = Math.asin(D.clamp(p[2] / Math.hypot(p[0], p[1], p[2]), -1, 1)) / DEG;
  let lon = Math.atan2(p[1], p[0]) / DEG;
  if (lon > 180) lon -= 360; if (lon < -180) lon += 360;
  return { lat, lon };
}
function look(tSec, st) {
  const s = satEcef(tSec, st.alt, st.inc, st.raan);
  const lat = st.lat * DEG, lon = st.lon * DEG;
  const sp = [O.RE * Math.cos(lat) * Math.cos(lon), O.RE * Math.cos(lat) * Math.sin(lon), O.RE * Math.sin(lat)];
  const dx = s[0] - sp[0], dy = s[1] - sp[1], dz = s[2] - sp[2];
  const rho = Math.hypot(dx, dy, dz);
  const up = [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
  const east = [-Math.sin(lon), Math.cos(lon), 0];
  const north = [-Math.sin(lat) * Math.cos(lon), -Math.sin(lat) * Math.sin(lon), Math.cos(lat)];
  const el = Math.asin(D.clamp((dx * up[0] + dy * up[1] + dz * up[2]) / rho, -1, 1)) / DEG;
  let az = Math.atan2(dx * east[0] + dy * east[1] + dz * east[2], dx * north[0] + dy * north[1] + dz * north[2]) / DEG;
  if (az < 0) az += 360;
  return { el, az, rho };
}
function findPasses(st) {
  const passes = [];
  const horizon = 48 * 3600, step = 5;
  let cur = null;
  let prevT = 0, prevEl = -90;
  for (let tSec = 0; tSec <= horizon; tSec += step) {
    const L = look(tSec, st);
    if (L.el >= st.mask && !cur) {
      cur = { aos: tSec, los: tSec, tca: tSec, maxEl: L.el, minRho: L.rho, aosAz: L.az, losAz: L.az, tcaAz: L.az };
    } else if (cur && L.el >= st.mask) {
      cur.los = tSec; cur.losAz = L.az;
      if (L.el > cur.maxEl) { cur.maxEl = L.el; cur.tca = tSec; cur.minRho = L.rho; cur.tcaAz = L.az; }
    } else if (cur && L.el < st.mask) {
      passes.push(cur); cur = null;
      if (passes.length >= 8) break;
    }
  }
  if (cur) passes.push(cur);
  return passes;
}

function fmtClock(sec) {
  const s = Math.round(sec);
  const m = Math.floor(s / 60), ss = s % 60;
  return `${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Geçiş tahmini ve yer izi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Yer istasyonu', Object.entries(STATIONS).map(([k, v]) => ({ v: k, l: v.name })), 'istanbul', { wide: true })}
      ${ctlSlider('r-lat', 'İstasyon enlemi', -70, 70, 0.5, 41.0, (v) => `${fmtNum(v, 1)}° ${v >= 0 ? 'K' : 'G'}`)}
      ${ctlSlider('r-lon', 'İstasyon boylamı', -180, 180, 1, 29, (v) => `${fmtNum(v, 0)}° ${v >= 0 ? 'D' : 'B'}`)}
      ${ctlSlider('r-alt', 'Yörünge irtifası', 400, 1500, 10, 550, (v) => `${v} km`)}
      ${ctlSlider('r-inc', 'Eğim i', 0, 100, 1, 53, (v) => `${v}°`)}
      ${ctlSlider('r-raan', 'Ω (RAAN)', 0, 360, 5, 30, (v) => `${v}°`)}
      ${ctlSlider('r-mask', 'Elevasyon maskesi', 0, 30, 1, 10, (v) => `${v}°`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-count', l: '48 saatte geçiş' },
        { id: 'ro-next', l: 'İlk geçiş AOS' },
        { id: 'ro-maxel', l: 'Azami elevasyon' },
        { id: 'ro-dur', l: 'Geçiş süresi' },
        { id: 'ro-minrho', l: 'En kısa menzil' },
        { id: 'ro-az', l: 'Canlı azimut' },
        { id: 'ro-el', l: 'Canlı elevasyon', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { lat: 41.0, lon: 29.0, alt: 550, inc: 53, raan: 30, mask: 10 };
  let dirty = true, passes = [];
  const markDirty = () => { dirty = true; };
  const syncPreset = () => {
    let active = null;
    for (const [k, p] of Object.entries(STATIONS)) if (Math.abs(p.lat - state.lat) < 0.01 && Math.abs(p.lon - state.lon) < 0.01) active = k;
    root.querySelectorAll('#seg-preset button').forEach((b) => {
      b.classList.toggle('active', b.dataset.v === active);
      b.setAttribute('aria-pressed', b.dataset.v === active ? 'true' : 'false');
    });
  };
  bindRange(root, 'r-lat', state, 'lat', (v) => `${fmtNum(v, 1)}° ${v >= 0 ? 'K' : 'G'}`, () => { markDirty(); syncPreset(); });
  bindRange(root, 'r-lon', state, 'lon', (v) => `${fmtNum(v, 0)}° ${v >= 0 ? 'D' : 'B'}`, () => { markDirty(); syncPreset(); });
  bindRange(root, 'r-alt', state, 'alt', (v) => `${v} km`, markDirty);
  bindRange(root, 'r-inc', state, 'inc', (v) => `${v}°`, markDirty);
  bindRange(root, 'r-raan', state, 'raan', (v) => `${v}°`, markDirty);
  bindRange(root, 'r-mask', state, 'mask', (v) => `${v}°`, markDirty);
  bindSeg(root, 'seg-preset', state, 'preset', () => {
    const p = STATIONS[state.preset]; if (!p) return;
    const set = (id, val) => { const inp = root.querySelector(`#${id}`); if (!inp) return; inp.value = String(val); inp.dispatchEvent(new Event('input', { bubbles: true })); };
    set('r-lat', p.lat); set('r-lon', p.lon);
    syncPreset();
  });

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#6c8cff', '#5ad7e8');
    const accent = '#6c8cff', accent2 = '#5ad7e8', amber = '#f6b64e', green = '#6ee7a8', violet = '#c4b5fd';
    if (dirty) { passes = findPasses(state); dirty = false; }

    const p0 = passes[0] || null;
    const curTime = t * 55; // canlı animasyon için hızlandırılmış görev zamanı
    // sky plot'ta canlı nokta ilk geçişte ilerler
    const passNow = p0 ? D.lerp(p0.aos, p0.los, D.mod(t / 10, 1)) : 0;
    const live = look(passNow, state);
    ro('ro-count', `${passes.length}${passes.length >= 8 ? '+' : ''}`);
    ro('ro-next', p0 ? `${fmtClock(p0.aos)} (T+${fmtNum(p0.aos / 60, 0)} dk)` : 'yok');
    ro('ro-maxel', p0 ? `${fmtNum(p0.maxEl, 1)}°` : '—');
    ro('ro-dur', p0 ? `${fmtNum((p0.los - p0.aos) / 60, 1)} dk` : '—');
    ro('ro-minrho', p0 ? `${fmtNum(p0.minRho, 0)} km` : '—');
    ro('ro-az', p0 ? `${fmtNum(live.az, 1)}°` : '—');
    ro('ro-el', p0 ? `${fmtNum(live.el, 1)}°` : '—');

    // ============ SOL: DÜNYA HARİTASI + YER İZİ ============
    const L = { x: 14, y: 14, w: 632, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'YER İZİ ve GÜNDÜZ/GECE SINIRI', L.x + 20, L.y + 26, { size: 10.8, family: 'mono', weight: 600, color: accent2, ls: 1.0 });
    const mapX = L.x + 18, mapY = L.y + 40, mapW = L.w - 36, mapH = 268;
    const subLon = ((t * 9) % 360) - 180;
    const decl = 14 * Math.sin(t * 0.15);
    O.drawWorldMap(ctx, mapX, mapY, mapW, mapH, { subsolarLon: subLon, declDeg: decl, accent: accent2 });
    // Yer izi (mevcut yörünge çevresi)
    const Torb = O.orbitPeriod(O.RE + state.alt);
    const tBase = curTime;
    const pts = [];
    ctx.save(); ctx.beginPath(); ctx.rect(mapX, mapY, mapW, mapH); ctx.clip();
    ctx.strokeStyle = D.withAlpha(amber, 0.85); ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.beginPath();
    let prev = null;
    for (let i = 0; i <= 220; i++) {
      const tau = tBase + D.lerp(-Torb * 0.75, Torb * 0.75, i / 220);
      const gp = ground(tau, state.alt, state.inc, state.raan);
      const pt = O.mapXY(gp.lat, gp.lon, mapX, mapY, mapW, mapH);
      if (!prev || Math.abs(pt[0] - prev[0]) > mapW * 0.5) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
      prev = pt;
    }
    ctx.stroke();
    // İstasyon ve kapsama dairesi
    const [stx, sty] = O.mapXY(state.lat, state.lon, mapX, mapY, mapW, mapH);
    const psi = Math.acos(D.clamp((O.RE / (O.RE + state.alt)) * Math.cos(state.mask * DEG), -1, 1)) - state.mask * DEG;
    const fxR = (psi / DEG / 360) * mapW;
    const fyR = (psi / DEG / 180) * mapH;
    ctx.save();
    ctx.beginPath(); ctx.ellipse(stx, sty, fxR, fyR, 0, 0, D.TAU);
    ctx.fillStyle = D.withAlpha(accent2, 0.09); ctx.fill();
    ctx.strokeStyle = D.withAlpha(accent2, 0.55); ctx.lineWidth = 1.3; ctx.setLineDash([3, 4]); ctx.stroke();
    ctx.restore();
    D.glowDot(ctx, stx, sty, 4.6, amber, 12, 1);
    D.text(ctx, `${STATIONS[state.preset]?.name || 'İstasyon'}`, stx + 8, sty - 8, { size: 9.6, family: 'mono', weight: 600, color: amber });
    // Canlı uydu alt noktası
    const gpNow = ground(tBase, state.alt, state.inc, state.raan);
    const [ux, uy] = O.mapXY(gpNow.lat, gpNow.lon, mapX, mapY, mapW, mapH);
    D.circle(ctx, ux, uy, 12 + 3 * Math.sin(t * 4), { stroke: D.withAlpha('#fff', 0.4), lw: 1.4 });
    D.glowDot(ctx, ux, uy, 4.8, '#fff', 14, 1);
    ctx.restore();
    D.text(ctx, 'yer izi enlem aralığı ±' + fmtNum(state.inc, 0) + '°', mapX + 6, mapY + mapH - 10, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    D.text(ctx, 'gündüz / gece sınırı canlı', mapX + mapW - 6, mapY + mapH - 10, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });

    // Alt bilgi: ilk geçiş ve sonraki geçişler
    const infoY = mapY + mapH + 16;
    D.panel(ctx, L.x + 18, infoY, L.w - 36, 88, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    if (p0) {
      D.text(ctx, 'İLK GEÇİŞ', L.x + 32, infoY + 22, { size: 9.2, family: 'mono', weight: 600, color: accent, ls: 0.8 });
      const cols = [
        ['AOS', `${fmtClock(p0.aos)} · az ${p0.aosAz.toFixed(0)}°`, accent2],
        ['TCA', `${fmtClock(p0.tca)} · el ${p0.maxEl.toFixed(1)}°`, green],
        ['LOS', `${fmtClock(p0.los)} · az ${p0.losAz.toFixed(0)}°`, accent2],
      ];
      cols.forEach((c, i) => {
        const xx = L.x + 110 + i * 170;
        D.text(ctx, c[0], xx, infoY + 22, { size: 9.2, family: 'mono', weight: 600, color: c[2] });
        D.text(ctx, c[1], xx, infoY + 44, { size: 11.6, family: 'mono', weight: 600, color: '#f4f8fd' });
      });
      D.text(ctx, `süre ${((p0.los - p0.aos) / 60).toFixed(1)} dk · en kısa menzil ${p0.minRho.toFixed(0)} km · maks el ${p0.maxEl.toFixed(1)}°`, L.x + 32, infoY + 72, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.65)' });
    } else {
      D.text(ctx, '48 saatte görünür geçiş yok', L.x + 32, infoY + 32, { size: 13.5, family: 'display', weight: 600, color: '#ff9b6a' });
      D.text(ctx, `İstasyon enlemi (${state.lat.toFixed(0)}°) yörünge eğiminden (${state.inc}°) büyükse uydu ufkun üzerine çıkmaz. Eğimi artırın veya istasyonu değiştirin.`, L.x + 32, infoY + 56, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.72)', maxWidth: L.w - 64 });
    }
    // Sonraki geçişler şeridi
    D.text(ctx, 'SONRAKİ GEÇİŞLER: ' + (passes.slice(1, 5).map((p) => `${fmtClock(p.aos)} (${p.maxEl.toFixed(0)}°)`).join('  ·  ') || '—'), L.x + 20, L.y + L.h - 14, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', maxWidth: L.w - 40 });

    // ============ SAĞ: KUTUP DİYAGRAMI ============
    const R = { x: 660, y: 14, w: 606, h: 492 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.085)', r: 18 });
    D.text(ctx, 'GÖKYÜZÜ KUTUP DİYAGRAMI · İLK GEÇİŞ', R.x + 20, R.y + 26, { size: 10.8, family: 'mono', weight: 600, color: accent, ls: 1.0 });
    const cx = R.x + 200, cy = R.y + 248, Rmax = 152;
    const polar = (az, el) => { const r = D.clamp((90 - el) / 90, 0, 1) * Rmax; const ar = az * DEG; return [cx + Math.sin(ar) * r, cy - Math.cos(ar) * r]; };
    [0, 30, 60].forEach((el) => {
      const rr = ((90 - el) / 90) * Rmax;
      D.circle(ctx, cx, cy, rr, { stroke: el === 0 ? 'rgba(226,238,252,0.36)' : 'rgba(255,255,255,0.1)', lw: el === 0 ? 1.7 : 1 });
      D.text(ctx, `${el}°`, cx + 6, cy - rr - 5, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.48)' });
    });
    ['K', 'D', 'G', 'B'].forEach((dir, i) => {
      const ang = i * Math.PI / 2;
      D.line(ctx, cx, cy, cx + Math.sin(ang) * Rmax, cy - Math.cos(ang) * Rmax, { color: 'rgba(255,255,255,0.09)', lw: 1 });
      D.text(ctx, dir, cx + Math.sin(ang) * (Rmax + 16), cy - Math.cos(ang) * (Rmax + 16) + 4, { size: 11, family: 'mono', weight: 700, color: 'rgba(232,242,255,0.72)', align: 'center' });
    });
    if (p0) {
      // geçiş yayı
      const arc = [];
      for (let i = 0; i <= 160; i++) {
        const tau = D.lerp(p0.aos, p0.los, i / 160);
        const lk = look(tau, state);
        if (lk.el >= state.mask) arc.push(polar(lk.az, lk.el));
      }
      if (arc.length > 2) D.polygon(ctx, arc, { fill: null, closed: false, stroke: D.withAlpha(amber, 0.85), lw: 2.8 });
      // nokta işaretleri
      [[p0.aosAz, state.mask, 'AOS', accent2], [p0.tcaAz, p0.maxEl, 'TCA', green], [p0.losAz, state.mask, 'LOS', accent2]].forEach(([az, el, l, col]) => {
        const [px, py] = polar(az, el);
        D.circle(ctx, px, py, 4.8, { fill: col, stroke: '#07101a', lw: 1.3 });
        D.text(ctx, l, px + 8, py - 6, { size: 9.4, family: 'mono', weight: 700, color: col });
      });
      // canlı uydu
      const [lx, ly] = polar(live.az, live.el);
      D.circle(ctx, lx, ly, 9 + 3 * Math.sin(t * 4), { stroke: D.withAlpha('#fff', 0.4), lw: 1.4 });
      D.glowDot(ctx, lx, ly, 4.8, '#fff', 12, 1);
      D.text(ctx, `${live.az.toFixed(0)}° / ${live.el.toFixed(0)}°`, lx + 10, ly + 16, { size: 9.4, family: 'mono', weight: 600, color: '#f4f8fd' });
      O.drawDish(ctx, cx, cy + 4, 0.62, { color: amber, color2: accent2, rot: 0 });
    } else {
      D.text(ctx, 'GÖRÜNÜR GEÇİŞ YOK', cx, cy + 6, { size: 16, family: 'display', weight: 600, color: '#ff9b6a', align: 'center' });
      D.text(ctx, 'eğim ≥ |enlem| gerekir', cx, cy + 30, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.65)', align: 'center' });
    }
    // Sağ bilgi paneli
    const bx = R.x + 382;
    D.panel(ctx, bx, R.y + 54, 204, 178, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, 'İSTASYON', bx + 14, R.y + 78, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.6 });
    D.text(ctx, `${state.lat.toFixed(1)}°K, ${state.lon.toFixed(0)}°D`, bx + 14, R.y + 102, { size: 14.5, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, 'YÖRÜNGE', bx + 14, R.y + 130, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.6 });
    D.text(ctx, `${state.alt} km · i=${state.inc}°`, bx + 14, R.y + 152, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `T = ${(O.orbitPeriod(O.RE + state.alt) / 60).toFixed(1)} dk`, bx + 14, R.y + 174, { size: 11, family: 'mono', color: accent2 });
    D.text(ctx, `maske ${state.mask}° · Ω ${state.raan}°`, bx + 14, R.y + 198, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.62)' });
    // Formül kartı
    D.panel(ctx, R.x + 20, R.y + 376, R.w - 40, 96, { fill: 'rgba(108,140,255,0.07)', stroke: D.withAlpha(accent, 0.26), r: 14 });
    D.text(ctx, 'GEÇİŞ GEOMETRİSİ', R.x + 36, R.y + 400, { size: 9.2, family: 'mono', weight: 600, color: accent, ls: 0.7 });
    D.text(ctx, 'ρ = √(r² − R⊕²cos²θ) − R⊕sinθ', R.x + 36, R.y + 426, { size: 15, family: 'display', weight: 600, color: '#f7f9fd' });
    D.text(ctx, 'ψ = arccos((R⊕/r)·cosθ) − θ  ·  550 km ufuk açısı ≈ 23°', R.x + 36, R.y + 452, { size: 10.4, family: 'mono', color: accent2 });
    D.text(ctx, 'Dairesel yörünge + dönen Dünya modeli; SGP4 yerine kinematik yayılım.', R.x + 36, R.y + 468, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
