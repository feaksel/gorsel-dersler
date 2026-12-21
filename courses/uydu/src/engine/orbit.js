// ---------------------------------------------------------------------------
// orbit.js — Yörünge fiziği sabitleri, gerçek formüller ve ortak çizimler
// Tüm sahnelerde ve laboratuvarlarda aynı Dünya ölçeği ve fizik dili kullanılır.
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { TAU, clamp, lerp, withAlpha, mod, rand } = D;
export const DEG = Math.PI / 180;

// Fiziksel sabitler (km, s, K birim sistemi)
export const MU = 398600.4418;          // Dünya kütleçekim parametresi km³/s²
export const RE = 6371.0;               // Dünya ortalama yarıçapı km
export const C_LIGHT = 299792.458;      // km/s
export const G0 = 9.80665;              // m/s²
export const OMEGA_E = 7.2921159e-5;    // rad/s (yıldız günü)
export const DAY_SIDEREAL = 86164.0905; // s
export const S0 = 1361;                 // W/m²
export const K_B = 1.380649e-23;        // J/K
export const SIGMA_SB = 5.670374419e-8; // W/(m² K⁴)

export const GEO_ALT = 35786;           // km
export const GEO_R = RE + GEO_ALT;      // 42157 km
export const GPS_ALT = 20200;
export const GPS_R = RE + GPS_ALT;      // 26571 km

// ---- Yörünge matematiği ----------------------------------------------------
export function orbitPeriod(a) { return TAU * Math.sqrt((a * a * a) / MU); }         // s
export function circularSpeed(r) { return Math.sqrt(MU / r); }                      // km/s
export function visViva(r, a) { return Math.sqrt(Math.max(0, MU * (2 / r - 1 / a))); } // km/s
export function escapeSpeed(r) { return Math.sqrt(2 * MU / r); }

/** Kepler denklemi M = E − e·sinE çözümü (Newton yinelemesi). */
export function solveKepler(M, e) {
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 12; i++) {
    const f = E - e * Math.sin(E) - M;
    const fp = 1 - e * Math.cos(E);
    const d = f / fp;
    E -= d;
    if (Math.abs(d) < 1e-11) break;
  }
  return E;
}

/** Perifokal düzlemde konum (odak merkezde) ve hız bileşenleri. */
export function keplerState(a, e, M) {
  const E = solveKepler(mod(M, TAU), e);
  const cosE = Math.cos(E), sinE = Math.sin(E);
  const x = a * (cosE - e);
  const y = a * Math.sqrt(Math.max(0, 1 - e * e)) * sinE;
  const r = a * (1 - e * cosE);
  const nu = Math.atan2(Math.sqrt(Math.max(0, 1 - e * e)) * sinE, cosE - e);
  const n = Math.sqrt(MU / (a * a * a));
  const Edot = n / (1 - e * cosE);
  const vx = -a * sinE * Edot;
  const vy = a * Math.sqrt(Math.max(0, 1 - e * e)) * cosE * Edot;
  return { E, nu, r, x, y, vx, vy, speed: Math.hypot(vx, vy) };
}

/** Silindirik gölge modeliyle tutulma oranı (0..1). beta derece. */
export function eclipseFraction(r, betaDeg = 0) {
  const beta = betaDeg * DEG;
  const ratio = Math.sqrt(Math.max(0, r * r - RE * RE)) / (r * Math.cos(beta));
  if (ratio >= 1) return 0;
  return Math.acos(ratio) / Math.PI;
}

/** Serbest uzay yol kaybı: d km, f GHz. */
export function fsplDb(dKm, fGHz) {
  return fspl(dKm, fGHz);
}

// Daha okunur form: 92.4478 + 20log(d_km) + 20log(f_GHz)
export function fspl(dKm, fGHz) {
  return 92.447783 + 20 * Math.log10(dKm) + 20 * Math.log10(fGHz);
}

/** Dairesel yörünge geçişinde (el_max derece) istasyon–uydu geometrisi. */
export function passGeometry(altKm, elMaxDeg) {
  const r = RE + altKm;
  const el = elMaxDeg * DEG;
  const rho = Math.sqrt(r * r - RE * RE * Math.cos(el) * Math.cos(el)) - RE * Math.sin(el);
  const psi = Math.acos(clamp((RE / r) * Math.cos(el), -1, 1)) - el; // rad
  return { r, rho, psi };
}

/** Yer istasyonu–uydu düzlemi: t=0'da TCA. Konumlar 3B yerel çerçevede [x,y,z]. */
export function passState(tSec, altKm, elMaxDeg) {
  const { r, psi } = passGeometry(altKm, elMaxDeg);
  const n = Math.sqrt(MU / (r * r * r));
  const ang = n * tSec;
  // İstasyon (RE,0,0); yörünge düzlemi e1=[cos psi, sin psi,0], e2=[0,0,1]
  const sx = r * Math.cos(ang) * Math.cos(psi);
  const sy = r * Math.cos(ang) * Math.sin(psi);
  const sz = r * Math.sin(ang);
  const vx = -r * n * Math.sin(ang) * Math.cos(psi);
  const vy = -r * n * Math.sin(ang) * Math.sin(psi);
  const vz = r * n * Math.cos(ang);
  const dx = sx - RE, dy = sy, dz = sz;
  const rho = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const vr = (dx * vx + dy * vy + dz * vz) / rho; // km/s (+ uzaklaşıyor)
  const up = dx;
  const horiz = Math.sqrt(dy * dy + dz * dz);
  const el = Math.atan2(up, horiz) / DEG; // derece
  const az = mod(Math.atan2(dy, dz) / DEG, 360); // kuzeyden (z ekseni kuzey) doğuya
  return { sx, sy, sz, rho, vr, el, az, r, psi };
}

// ---- Harita ve Dünya çizimi -------------------------------------------------
export const WORLD_BLOBS = [
  // [lat, lon, yarıEnlem, yarıBoylam]
  [50, -100, 20, 26], [62, -118, 11, 18], [32, -96, 8, 11], [17, -92, 5, 7], [72, -42, 8, 8],
  [-10, -60, 16, 12], [-30, -65, 13, 9], [-45, -70, 6, 5],
  [51, 14, 8, 11], [61, 24, 8, 11], [44, 2, 5, 5], [54, -2, 3.5, 4],
  [16, 16, 17, 19], [-4, 22, 14, 14], [26, 10, 10, 12], [-25, 26, 8, 8], [-19, 47, 4, 3],
  [49, 90, 18, 32], [35, 110, 14, 15], [24, 79, 10, 8], [60, 130, 10, 12], [36, 138, 4, 4],
  [1, 114, 6, 12], [-25, 135, 11, 10], [-41, 173, 4, 3],
  [-82, 0, 5, 120],
];

/** Coğrafi lat/lon'u birim küre koordinatına çevirir; spin (rad) ve tilt (rad) uygular. */
export function globeProject(latDeg, lonDeg, spin = 0, tilt = 0) {
  const la = latDeg * DEG, lo = lonDeg * DEG + spin;
  const x0 = Math.cos(la) * Math.sin(lo);
  const y0 = Math.sin(la);
  const z0 = Math.cos(la) * Math.cos(lo);
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  const y = y0 * ct - z0 * st;
  const z = y0 * st + z0 * ct;
  return { x: x0, y, z };
}

/**
 * Gerçek ölçekli, gündüz/gece sınırı canlı Dünya küresi.
 * opts: { spin, tilt, sunAngle, accent, accent2, night=true, simple=false, labels=false, alpha=1 }
 */
export function drawEarth(ctx, cx, cy, R, opts = {}) {
  const {
    spin = 0, tilt = -0.25, sunAngle = 0.7, accent = '#6c8cff', accent2 = '#5ad7e8',
    night = true, alpha = 1, atmosphere = true, grid = true, rim = true,
  } = opts;
  if (alpha <= 0.001 || R <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;

  // Atmosfer halesi
  if (atmosphere) {
    const halo = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.32);
    halo.addColorStop(0, withAlpha(accent2, 0.34));
    halo.addColorStop(0.45, withAlpha(accent, 0.14));
    halo.addColorStop(1, withAlpha(accent2, 0));
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.32, 0, TAU); ctx.fill();
  }

  // Okyanus küresi
  const g = ctx.createRadialGradient(cx - R * 0.38, cy - R * 0.42, R * 0.08, cx, cy, R * 1.05);
  g.addColorStop(0, '#2b5f92');
  g.addColorStop(0.45, '#163b63');
  g.addColorStop(1, '#07182e');
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = g; ctx.fill();

  // Kara parçaları (küre üzerinde ortografik izdüşüm; yalnız ön yüz)
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  for (const [la, lo, ry, rx] of WORLD_BLOBS) {
    const p = globeProject(la, lo, spin, tilt);
    if (p.z <= -0.15) continue;
    const k = clamp((p.z + 0.15) / 1.15, 0, 1);
    const sx = cx + p.x * R, sy = cy - p.y * R;
    const rxPx = Math.max(2, (rx * DEG) * R * Math.sqrt(Math.max(0.12, 1 - p.x * p.x * 0.55)));
    const ryPx = Math.max(1.5, (ry * DEG) * R * Math.max(0.35, p.z));
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate((lo * DEG + spin) * 0.15 + tilt * 0.4);
    ctx.beginPath(); ctx.ellipse(0, 0, rxPx, ryPx, 0, 0, TAU);
    ctx.fillStyle = `rgba(86, 176, 168, ${(0.12 + 0.34 * k).toFixed(3)})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(150, 226, 214, ${(0.05 + 0.16 * k).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }
  // Enlem/boylam ızgarası (ince)
  if (grid) {
    ctx.lineWidth = 1;
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 6) {
        const p = globeProject(lat, lon, spin, tilt);
        if (p.z > 0.02) {
          const sx = cx + p.x * R, sy = cy - p.y * R;
          if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        } else started = false;
      }
      ctx.strokeStyle = withAlpha(accent2, 0.1);
      ctx.stroke();
    }
    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -84; lat <= 84; lat += 4) {
        const p = globeProject(lat, lon, spin, tilt);
        if (p.z > 0.02) {
          const sx = cx + p.x * R, sy = cy - p.y * R;
          if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        } else started = false;
      }
      ctx.strokeStyle = withAlpha(accent2, 0.075);
      ctx.stroke();
    }
  }

  // Gece tarafı ve yumuşak terminatör
  if (night) {
    const ux = Math.cos(sunAngle), uy = Math.sin(sunAngle);
    const lg = ctx.createLinearGradient(cx + ux * R, cy + uy * R, cx - ux * R, cy - uy * R);
    lg.addColorStop(0, 'rgba(2,5,12,0)');
    lg.addColorStop(0.4, 'rgba(2,5,12,0)');
    lg.addColorStop(0.53, 'rgba(2,5,12,0.48)');
    lg.addColorStop(0.72, 'rgba(2,5,12,0.78)');
    lg.addColorStop(1, 'rgba(2,5,12,0.9)');
    ctx.fillStyle = lg;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    // Gece tarafında şehir ışıkları (hareketli pırıltı)
    for (let i = 0; i < 34; i++) {
      const la = (rand(i * 3.1 + 5) - 0.5) * 120;
      const lo = (rand(i * 7.7 + 2) - 0.5) * 340;
      const p = globeProject(la, lo, spin, tilt);
      if (p.z <= 0.15) continue;
      const side = p.x * ux * -1 + p.y * uy * -1; // güneşe dik projeksiyon
      const sx = cx + p.x * R, sy = cy - p.y * R;
      const nightDot = clamp(-(p.x * ux + p.y * uy) * 1.8 - 0.1, 0, 1);
      if (nightDot > 0.25) {
        ctx.beginPath(); ctx.arc(sx, sy, 1.1 + 0.6 * rand(i * 2.2), 0, TAU);
        ctx.fillStyle = `rgba(255, 214, 140, ${(nightDot * 0.5).toFixed(2)})`;
        ctx.fill();
      }
    }
  }
  ctx.restore();

  // Kenar ışığı ve çerçeve
  if (rim) {
    const rimG = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.5, cx, cy, R);
    rimG.addColorStop(0, 'rgba(255,255,255,0)');
    rimG.addColorStop(0.82, 'rgba(255,255,255,0)');
    rimG.addColorStop(1, withAlpha(accent2, 0.32));
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = rimG; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
    ctx.strokeStyle = withAlpha(accent2, 0.34); ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();
}

/** 1600×900 sahneleri için stilize uydu ikonu. */
export function drawSat(ctx, x, y, scale = 1, opts = {}) {
  const { color = '#6c8cff', color2 = '#5ad7e8', rot = 0, alpha = 1, glow = true, panels = true, t = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  if (glow) { ctx.shadowColor = color2; ctx.shadowBlur = 14; }
  // Güneş panelleri
  if (panels) {
    for (const dir of [-1, 1]) {
      const px = dir * 34;
      ctx.fillStyle = withAlpha(color, 0.24);
      ctx.strokeStyle = withAlpha(color, 0.85);
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(px - 17, -10, 34, 20, 3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = withAlpha(color2, 0.45);
      ctx.lineWidth = 1;
      for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(px + k * 10, -9); ctx.lineTo(px + k * 10, 9); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(px - 16, 0); ctx.lineTo(px + 16, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(dir * 17, 0); ctx.lineTo(dir * 15, 0); ctx.stroke();
    }
  }
  // Gövde
  const bg = ctx.createLinearGradient(-16, -14, 16, 14);
  bg.addColorStop(0, '#203152'); bg.addColorStop(0.5, '#0c172c'); bg.addColorStop(1, '#17233c');
  ctx.fillStyle = bg; ctx.strokeStyle = color2; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-16, -13, 32, 26, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = withAlpha('#ffd166', 0.7);
  ctx.fillRect(-11, -9, 9, 7);
  // Anten yansıtıcı
  ctx.strokeStyle = withAlpha(color2, 0.9); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 17, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 13); ctx.lineTo(0, 20); ctx.stroke();
  ctx.fillStyle = color2;
  ctx.beginPath(); ctx.arc(0, 21, 2.2, 0, TAU); ctx.fill();
  // Sinyal halkaları
  if (t > 0) {
    const p = mod(t * 0.8, 1);
    ctx.strokeStyle = withAlpha(color2, (1 - p) * 0.5);
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 21, 4 + p * 16, -0.25, Math.PI + 0.25); ctx.stroke();
  }
  ctx.restore();
}

/** Yer istasyonu çanağı ikonu. */
export function drawDish(ctx, x, y, scale = 1, opts = {}) {
  const { color = '#5ad7e8', color2 = '#6c8cff', alpha = 1, rot = -0.6, beam = false } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Direk ve taban
  ctx.strokeStyle = withAlpha(color, 0.8); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, 24); ctx.lineTo(0, 2); ctx.lineTo(16, 24); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, 15); ctx.lineTo(10, 15); ctx.stroke();
  ctx.fillStyle = withAlpha(color, 0.5);
  ctx.beginPath(); ctx.roundRect(-22, 23, 44, 5, 2.5); ctx.fill();
  // Çanak
  ctx.save();
  ctx.translate(0, -6); ctx.rotate(rot);
  ctx.strokeStyle = color; ctx.fillStyle = withAlpha(color, 0.16); ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 10, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 19); ctx.stroke();
  ctx.fillStyle = color2; ctx.beginPath(); ctx.arc(0, -7, 3, 0, TAU); ctx.fill();
  if (beam) {
    ctx.strokeStyle = withAlpha(color2, 0.22); ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(46, -54); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/** Düz harita için lat/lon → piksel. */
export function mapXY(lat, lon, mx, my, mw, mh) {
  return [mx + ((lon + 180) / 360) * mw, my + ((90 - lat) / 180) * mh];
}

/** Equirectangular dünya haritası (stilize kıtalar) + isteğe bağlı gece gölgesi. */
export function drawWorldMap(ctx, mx, my, mw, mh, opts = {}) {
  const { t = 0, night = true, subsolarLon = 0, declDeg = 15, grid = true, alpha = 1, frame = true, accent = '#5ad7e8' } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // Okyanus
  const g = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
  g.addColorStop(0, '#0a1c33'); g.addColorStop(0.5, '#0b2440'); g.addColorStop(1, '#071626');
  ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 12); ctx.fillStyle = g; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 12); ctx.clip();
  // Kara kütleleri
  for (const [la, lo, ry, rx] of WORLD_BLOBS) {
    const [x, y] = mapXY(la, lo, mx, my, mw, mh);
    const rxp = (rx / 360) * mw;
    const ryp = (ry / 180) * mh;
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(1.5, rxp), Math.max(1.5, ryp), 0, 0, TAU);
    ctx.fillStyle = 'rgba(78, 158, 154, 0.42)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(140, 220, 212, 0.2)'; ctx.lineWidth = 1; ctx.stroke();
  }
  // Izgara
  if (grid) {
    ctx.strokeStyle = 'rgba(160, 215, 255, 0.07)'; ctx.lineWidth = 1;
    for (let lon = -150; lon <= 150; lon += 30) {
      const [x] = mapXY(0, lon, mx, my, mw, mh);
      ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x, my + mh); ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const [, y] = mapXY(lat, 0, mx, my, mw, mh);
      ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + mw, y); ctx.stroke();
    }
  }
  // Gece bölgesi (terminatör)
  if (night) {
    const decl = declDeg * DEG;
    const yNight = (lonDeg) => {
      const H = (lonDeg - subsolarLon) * DEG;
      const phi = Math.atan(-Math.cos(H) / Math.max(0.2, Math.abs(Math.tan(decl)))) / DEG;
      return clamp(phi, -90, 90);
    };
    ctx.beginPath();
    const steps = 90;
    if (declDeg >= 0) {
      // Kuzey yazı: kuzey kutbu gündüz, gece güneyde (φ < phi_terminator)
      ctx.moveTo(mx, my + mh);
      for (let i = 0; i <= steps; i++) {
        const lon = -180 + (360 * i) / steps;
        const lat = declDeg > 0.5 ? Math.max(-85, yNight(lon)) : 90;
        const [x, y] = mapXY(lat, lon, mx, my, mw, mh);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(mx + mw, my + mh);
    } else {
      ctx.moveTo(mx, my);
      for (let i = 0; i <= steps; i++) {
        const lon = -180 + (360 * i) / steps;
        const lat = declDeg < -0.5 ? Math.min(85, yNight(lon)) : -90;
        const [x, y] = mapXY(lat, lon, mx, my, mw, mh);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(mx + mw, my);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(2, 5, 12, 0.56)';
    ctx.fill();
    // Güneş alt noktası
    const [sx, sy] = mapXY(declDeg, subsolarLon, mx, my, mw, mh);
    const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, mw * 0.12);
    sg.addColorStop(0, 'rgba(255, 216, 140, 0.28)'); sg.addColorStop(1, 'rgba(255, 216, 140, 0)');
    ctx.fillStyle = sg; ctx.fillRect(sx - mw * 0.12, sy - mw * 0.12, mw * 0.24, mw * 0.24);
  }
  ctx.restore();
  if (frame) {
    ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 12);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();
}

/** Yazılımda test edilebilir sabitler ve doğrulama yardımcıları. */
export const UYDU = {
  fspl,
  fsplDb,
  orbitPeriod,
  circularSpeed,
  visViva,
  solveKepler,
  keplerState,
  eclipseFraction,
  passGeometry,
  passState,
};
