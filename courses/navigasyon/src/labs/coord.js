// Lab 01 — Koordinat Dönüştürücü: WGS-84 jeodezik ↔ ECEF ↔ NED + yerel hız & rota açısı
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import { geodeticToEcef, ecefToGeodetic, ecefToNed, courseAngle, primeVerticalRadius, D2R, WGS84 } from './geo.js';

const CITIES = {
  ankara: { name: 'Ankara', lat0: 39.9334, lon0: 32.8597, h0: 890, dLat: 0.012, dLon: 0.016, dH: 25 },
  istanbul: { name: 'İstanbul', lat0: 41.0082, lon0: 28.9784, h0: 40, dLat: 0.012, dLon: 0.016, dH: 25 },
  greenwich: { name: 'Greenwich', lat0: 51.4779, lon0: 0.0, h0: 46, dLat: 0.0115, dLon: 0.0165, dH: 24 },
  singapur: { name: 'Singapur', lat0: 1.3521, lon0: 103.8198, h0: 15, dLat: 0.0118, dLon: 0.0158, dH: 22 },
};

export function render(root, meta) {
  const start = CITIES.ankara;
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Koordinat dönüştürücü laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-city', 'Örnek nokta / referans', [
        { v: 'ankara', l: 'Ankara' }, { v: 'istanbul', l: 'İstanbul' }, { v: 'greenwich', l: 'Greenwich' }, { v: 'singapur', l: 'Singapur' },
      ], 'ankara', { wide: true })}
      ${ctlSlider('r-lat', 'Enlem φ', -80, 80, 0.0005, (start.lat0 + start.dLat).toFixed(4), (v) => `${fmtNum(v, 4)}°`)}
      ${ctlSlider('r-lon', 'Boylam λ', -180, 180, 0.0005, (start.lon0 + start.dLon).toFixed(4), (v) => `${fmtNum(v, 4)}°`)}
      ${ctlSlider('r-h', 'Yükseklik h', 0, 5000, 10, start.h0 + start.dH, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('r-vn', 'Kuzey hızı vN', -60, 60, 1, 25, (v) => `${fmtNum(v, 0)} m/s`)}
      ${ctlSlider('r-ve', 'Doğu hızı vE', -60, 60, 1, 18, (v) => `${fmtNum(v, 0)} m/s`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-ecef', l: 'ECEF X · Y · Z', big: true }, { id: 'ro-ned', l: 'NED (N · E · D)' },
        { id: 'ro-err', l: 'Ters dönüşüm hatası' }, { id: 'ro-speed', l: 'Yer hızı', big: true }, { id: 'ro-course', l: 'Rota açısı', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = {
    lat: start.lat0 + start.dLat, lon: start.lon0 + start.dLon, h: start.h0 + start.dH,
    vN: 25, vE: 18, origin: { ...start },
  };
  bindRange(root, 'r-lat', state, 'lat', (v) => `${fmtNum(v, 4)}°`);
  bindRange(root, 'r-lon', state, 'lon', (v) => `${fmtNum(v, 4)}°`);
  bindRange(root, 'r-h', state, 'h', (v) => `${fmtNum(v, 0)} m`);
  bindRange(root, 'r-vn', state, 'vN', (v) => `${fmtNum(v, 0)} m/s`);
  bindRange(root, 'r-ve', state, 'vE', (v) => `${fmtNum(v, 0)} m/s`);
  bindSeg(root, 'seg-city', state, 'city', () => {
    const c = CITIES[state.city];
    if (!c) return;
    state.origin = { ...c };
    const set = (id, val) => {
      const el = root.querySelector(`#${id}`);
      el.value = String(val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    set('r-lat', (c.lat0 + c.dLat).toFixed(4));
    set('r-lon', (c.lon0 + c.dLon).toFixed(4));
    set('r-h', c.h0 + c.dH);
  });
  root.querySelectorAll('input[type="range"]').forEach((el) => el.addEventListener('input', () => {
    state.city = null;
    root.querySelectorAll('#seg-city button').forEach((b) => b.classList.remove('active'));
  }));

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function drawEarth(c, cx, cy, R, t, latDeg, lonDeg, accent, accent2) {
    const ry = t * 0.22;
    const proj = (x, y, z) => {
      const x1 = x * Math.cos(ry) - y * Math.sin(ry);
      const y1 = x * Math.sin(ry) + y * Math.cos(ry);
      const tilt = -0.42;
      const y2 = y1 * Math.cos(tilt) - z * Math.sin(tilt);
      const z2 = y1 * Math.sin(tilt) + z * Math.cos(tilt);
      return { sx: cx + x1 * R, sy: cy - y2 * R, z: z2 };
    };
    const halo = c.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.7);
    halo.addColorStop(0, D.withAlpha(accent2, 0.22)); halo.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = halo; c.fillRect(cx - R * 1.8, cy - R * 1.8, R * 3.6, R * 3.6);
    c.save();
    c.fillStyle = 'rgba(12,22,44,0.6)'; c.strokeStyle = D.withAlpha(accent2, 0.42); c.lineWidth = 1.4;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill(); c.stroke();
    // enlem/boylam ağı
    c.lineWidth = 1;
    for (let lat = -60; lat <= 60; lat += 30) {
      const la = lat * D2R, rr = Math.cos(la), zz = Math.sin(la);
      c.beginPath(); let st = false;
      for (let a = 0; a <= 80; a++) {
        const th = (a / 80) * Math.PI * 2;
        const q = proj(Math.cos(th) * rr, Math.sin(th) * rr, zz);
        if (q.z > 0.02) { if (!st) { c.moveTo(q.sx, q.sy); st = true; } else c.lineTo(q.sx, q.sy); } else st = false;
      }
      c.strokeStyle = D.withAlpha(accent2, 0.16); c.stroke();
    }
    for (let lon = 0; lon < 180; lon += 30) {
      const lo = lon * D2R;
      c.beginPath(); let st = false;
      for (let a = 0; a <= 80; a++) {
        const th = (a / 80) * Math.PI * 2;
        const q = proj(Math.cos(th) * Math.cos(lo), Math.cos(th) * Math.sin(lo), Math.sin(th));
        if (q.z > 0.02) { if (!st) { c.moveTo(q.sx, q.sy); st = true; } else c.lineTo(q.sx, q.sy); } else st = false;
      }
      c.strokeStyle = D.withAlpha(accent, 0.14); c.stroke();
    }
    // ECEF eksenleri (sabit)
    const axes = [
      { v: [1, 0, 0], l: 'X', col: '#f472b6' }, { v: [0, 1, 0], l: 'Y', col: accent2 }, { v: [0, 0, 1], l: 'Z', col: '#fbbf24' },
    ];
    axes.forEach((ax) => {
      const p0 = proj(0, 0, 0), p1 = proj(ax.v[0] * 1.42, ax.v[1] * 1.42, ax.v[2] * 1.42);
      c.save();
      c.strokeStyle = D.withAlpha(ax.col, 0.85); c.lineWidth = 1.8; c.setLineDash([]);
      c.beginPath(); c.moveTo(p0.sx, p0.sy); c.lineTo(p1.sx, p1.sy); c.stroke();
      c.fillStyle = ax.col;
      c.beginPath(); c.arc(p1.sx, p1.sy, 3, 0, Math.PI * 2); c.fill();
      D.text(c, ax.l, p1.sx + 8, p1.sy - 6, { size: 11, family: 'mono', weight: 600, color: ax.col });
      c.restore();
    });
    // nokta
    const phi = latDeg * D2R, lam = lonDeg * D2R;
    const px = Math.cos(phi) * Math.cos(lam), py = Math.cos(phi) * Math.sin(lam), pz = Math.sin(phi);
    const q = proj(px, py, pz);
    if (q.z > -0.15) {
      D.glowDot(c, q.sx, q.sy, 4.6, accent, 16, 1);
      c.strokeStyle = D.withAlpha(accent, 0.6); c.lineWidth = 1.2; c.setLineDash([3, 4]);
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(q.sx, q.sy); c.stroke();
    } else {
      D.circle(c, cx, cy, 4, { stroke: D.withAlpha(accent, 0.5), dash: [3, 3] });
    }
    // dönme oku
    c.strokeStyle = D.withAlpha('#dbe8ff', 0.35); c.lineWidth = 1.2; c.setLineDash([3, 5]);
    c.beginPath(); c.ellipse(cx, cy, R * 1.12, R * 0.26, 0, 0, Math.PI * 1.5); c.stroke();
    c.restore();
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#c084fc', '#5ad7e8');
    const accent = '#c084fc', accent2 = '#5ad7e8', pink = '#f472b6', gold = '#fbbf24', green = '#6ee7a8';
    const lat = state.lat, lon = state.lon, h = state.h;
    const ecef = geodeticToEcef(lat, lon, h);
    const inv = ecefToGeodetic(ecef.x, ecef.y, ecef.z);
    const o = state.origin;
    const e0 = geodeticToEcef(o.lat0, o.lon0, o.h0);
    const ned = ecefToNed(ecef.x - e0.x, ecef.y - e0.y, ecef.z - e0.z, o.lat0, o.lon0);
    const vel = courseAngle(state.vN, state.vE);
    const latErrM = Math.abs(inv.latDeg - lat) * 111320;
    const lonErrM = Math.abs(inv.lonDeg - lon) * 111320 * Math.cos(lat * D2R);
    const hErrM = Math.abs(inv.h - h);
    const invErr = Math.max(latErrM, lonErrM, hErrM);

    ro('ro-ecef', `${fmtNum(ecef.x / 1000, 3)} · ${fmtNum(ecef.y / 1000, 3)} · ${fmtNum(ecef.z / 1000, 3)} km`);
    ro('ro-ned', `${fmtNum(ned.n / 1000, 2)} · ${fmtNum(ned.e / 1000, 2)} · ${fmtNum(ned.d, 1)} m`);
    ro('ro-err', invErr < 1e-3 ? `${fmtNum(invErr * 1000, 3)} mm` : `${fmtNum(invErr, 2)} m`);
    ro('ro-speed', `${fmtNum(vel.groundSpeed, 1)} m/s`);
    ro('ro-course', `${fmtNum(vel.courseDeg, 1)}°`);

    // ============ PANEL A: JEODEZİK → ECEF ============
    const A = { x: 18, y: 14, w: 604, h: 492 };
    D.panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, '① JEODEZİK → ECEF (WGS-84)', A.x + 22, A.y + 28, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.3 });
    D.text(ctx, 'φ  enlem', A.x + 22, A.y + 62, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,.55)' });
    D.text(ctx, `${fmtNum(lat, 4)}° ${lat >= 0 ? 'K' : 'G'}`, A.x + 22, A.y + 84, { size: 17, family: 'mono', weight: 600, color: '#f6f9fd' });
    D.text(ctx, 'λ  boylam', A.x + 22, A.y + 114, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,.55)' });
    D.text(ctx, `${fmtNum(lon, 4)}° ${lon >= 0 ? 'D' : 'B'}`, A.x + 22, A.y + 136, { size: 17, family: 'mono', weight: 600, color: '#f6f9fd' });
    D.text(ctx, 'h  elipsoit yüksekliği', A.x + 22, A.y + 166, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,.55)' });
    D.text(ctx, `${fmtNum(h, 1)} m`, A.x + 22, A.y + 188, { size: 17, family: 'mono', weight: 600, color: accent2 });
    D.line(ctx, A.x + 22, A.y + 208, A.x + 300, A.y + 208, { color: 'rgba(255,255,255,.09)', lw: 1 });
    D.text(ctx, `N = a / √(1 − e² sin²φ) = ${fmtNum(ecef.N / 1000, 3)} km`, A.x + 22, A.y + 230, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,.66)' });
    const xyz = [['X', ecef.x, pink], ['Y', ecef.y, accent2], ['Z', ecef.z, gold]];
    xyz.forEach(([k, v, col], i) => {
      const yy = A.y + 262 + i * 34;
      D.text(ctx, k, A.x + 22, yy, { size: 13, family: 'mono', weight: 600, color: col });
      D.text(ctx, `${fmtNum(v / 1000, 3)} km`, A.x + 58, yy, { size: 17, family: 'mono', weight: 600, color: '#f6f9fd' });
    });
    D.text(ctx, 'X = (N+h) cosφ cosλ', A.x + 22, A.y + 374, { size: 11, family: 'mono', color: 'rgba(206,222,244,.55)' });
    D.text(ctx, 'Y = (N+h) cosφ sinλ', A.x + 22, A.y + 394, { size: 11, family: 'mono', color: 'rgba(206,222,244,.55)' });
    D.text(ctx, 'Z = (N(1−e²)+h) sinφ', A.x + 22, A.y + 414, { size: 11, family: 'mono', color: 'rgba(206,222,244,.55)' });
    const invTxt = invErr < 1e-3 ? `✓ ters dönüşüm: φ, λ, h — hata ${fmtNum(invErr * 1000, 3)} mm` : `ters dönüşüm hatası: ${fmtNum(invErr, 2)} m`;
    D.tag(ctx, A.x + 22, A.y + 456, invTxt, { color: invErr < 1e-3 ? '#b7f7d8' : '#fecdd3', bg: invErr < 1e-3 ? 'rgba(52,211,153,.1)' : 'rgba(251,113,133,.12)', border: invErr < 1e-3 ? 'rgba(52,211,153,.3)' : 'rgba(251,113,133,.35)', size: 10.5, upper: false, ls: 0.2, padX: 10, padY: 6, r: 8 });
    drawEarth(ctx, A.x + 462, A.y + 246, 102, t, lat, lon, accent, accent2);
    D.text(ctx, 'ECEF eksenleri (Dünya merkezli)', A.x + 462, A.y + 396, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,.5)', align: 'center' });
    D.text(ctx, 'a = 6378,137 km · f = 1/298,257', A.x + 462, A.y + 416, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,.42)', align: 'center' });

    // ============ PANEL B: YEREL NED & HIZ ============
    const B = { x: 632, y: 14, w: 630, h: 492 };
    D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, '② YEREL NED & HIZ', B.x + 22, B.y + 28, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.3 });
    D.text(ctx, `referans: ${o.name}  (${fmtNum(o.lat0, 4)}°, ${fmtNum(o.lon0, 4)}°)`, B.x + 22, B.y + 49, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,.55)' });
    // Vektör grafiği
    const ox = B.x + 150, oy = B.y + 272;
    D.panel(ctx, B.x + 18, B.y + 64, 262, 300, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 13 });
    const maxNE = Math.max(Math.abs(ned.n), Math.abs(ned.e), 10);
    const scale = 96 / maxNE;
    // ızgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.055)'; ctx.lineWidth = 1;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(ox + i * 96, oy - 96); ctx.lineTo(ox + i * 96, oy + 96); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ox - 96, oy + i * 96); ctx.lineTo(ox + 96, oy + i * 96); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, ox, oy + 100, ox, oy - 112, { color: 'rgba(255,255,255,.28)', lw: 1.4 });
    D.line(ctx, ox - 112, oy, ox + 112, oy, { color: 'rgba(255,255,255,.28)', lw: 1.4 });
    D.text(ctx, 'K', ox, oy - 118, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,.72)', align: 'center' });
    D.text(ctx, 'D', ox + 118, oy - 2, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,.72)', align: 'center', baseline: 'middle' });
    D.arrow(ctx, ox, oy, ox + ned.e * scale, oy - ned.n * scale, { color: accent, lw: 2.6, head: 10 });
    D.glowDot(ctx, ox + ned.e * scale, oy - ned.n * scale, 4.4, accent, 12, 1);
    D.circle(ctx, ox, oy, 3.5, { fill: accent2 });
    D.text(ctx, `N ${fmtNum(ned.n / 1000, 2)} km`, B.x + 28, B.y + 350, { size: 10.8, family: 'mono', color: accent2 });
    D.text(ctx, `E ${fmtNum(ned.e / 1000, 2)} km`, B.x + 154, B.y + 350, { size: 10.8, family: 'mono', color: accent });
    // D çubuğu
    const dNorm = D.clamp(0.5 + ned.d / (2 * Math.max(100, Math.abs(ned.d) + 50)), 0.04, 0.96);
    D.text(ctx, `D (aşağı): ${fmtNum(ned.d, 1)} m`, B.x + 28, B.y + 384, { size: 10.8, family: 'mono', color: gold });
    D.roundRect(ctx, B.x + 28, B.y + 394, 242, 8, 4); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, B.x + 28 + 242 * 0.5, B.y + 394, Math.max(2, 242 * (dNorm - 0.5)), 8, 4); ctx.fillStyle = gold; ctx.fill();
    D.text(ctx, 'eğrilik payı: D büyük uzaklıkta km’ye ulaşır', B.x + 28, B.y + 424, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,.45)' });

    // Pusula / hız kadranı
    const ccx = B.x + 448, ccy = B.y + 176, cr = 78;
    D.panel(ctx, B.x + 300, B.y + 64, 312, 300, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 13 });
    ctx.save();
    ctx.strokeStyle = D.withAlpha(accent2, 0.35); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(ccx, ccy, cr, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = D.withAlpha(accent2, 0.16); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(ccx, ccy, cr * 0.55, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const l = i % 9 === 0 ? 12 : i % 3 === 0 ? 7 : 4;
      ctx.strokeStyle = D.withAlpha('#e8f0fc', i % 9 === 0 ? 0.65 : 0.25); ctx.lineWidth = i % 9 === 0 ? 1.6 : 1;
      ctx.beginPath(); ctx.moveTo(ccx + Math.sin(a) * (cr - l), ccy - Math.cos(a) * (cr - l)); ctx.lineTo(ccx + Math.sin(a) * cr, ccy - Math.cos(a) * cr); ctx.stroke();
    }
    ['K', 'D', 'G', 'B'].forEach((L, i) => {
      const a = (i * Math.PI) / 2;
      D.text(ctx, L, ccx + Math.sin(a) * (cr + 14), ccy - Math.cos(a) * (cr + 14), { size: 11, family: 'mono', weight: 600, color: i === 0 ? accent : 'rgba(220,232,247,.62)', align: 'center', baseline: 'middle' });
    });
    // hız vektörü
    const vMax = 85;
    const vx = (state.vE / vMax) * (cr - 8), vy = (state.vN / vMax) * (cr - 8);
    const chiRad = Math.atan2(state.vE, state.vN);
    if (vel.groundSpeed > 0.2) {
      ctx.save();
      ctx.strokeStyle = D.withAlpha(accent, 0.85); ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(ccx, ccy, 34, -Math.PI / 2, -Math.PI / 2 + chiRad, chiRad < 0); ctx.stroke();
      ctx.restore();
      D.arrow(ctx, ccx, ccy, ccx + vx, ccy - vy, { color: accent2, lw: 2.8, head: 10 });
      D.glowDot(ctx, ccx + vx, ccy - vy, 4, accent2, 12, 1);
    }
    D.circle(ctx, ccx, ccy, 3.5, { fill: '#fff' });
    ctx.restore();
    D.text(ctx, `${fmtNum(vel.groundSpeed, 1)} m/s`, B.x + 456, B.y + 300, { size: 19, family: 'display', weight: 600, color: '#f6f9fd', align: 'center' });
    D.text(ctx, `rota açısı χ = ${fmtNum(vel.courseDeg, 1)}°`, B.x + 456, B.y + 322, { size: 11, family: 'mono', weight: 600, color: accent, align: 'center' });
    D.text(ctx, `vN = ${fmtNum(state.vN, 0)} m/s`, B.x + 322, B.y + 388, { size: 10.6, family: 'mono', color: accent2 });
    D.text(ctx, `vE = ${fmtNum(state.vE, 0)} m/s`, B.x + 452, B.y + 388, { size: 10.6, family: 'mono', color: accent });
    D.text(ctx, 'χ = atan2(vE, vN), kuzeyden saat yönü', B.x + 322, B.y + 414, { size: 10, family: 'mono', color: 'rgba(206,222,244,.5)' });
    D.text(ctx, 'ECEF farkı → NED döndürmesi: R_z(λ) · R_y(−φ)', B.x + 22, B.y + 474, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,.46)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
