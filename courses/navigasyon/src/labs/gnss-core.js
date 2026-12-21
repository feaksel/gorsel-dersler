// GNSS çekirdeği: görüş geometrisi, DOP, yinelemeli en küçük kareler trilaterasyonu
import { add, sub, mul, mulVec, transpose, inv, addVec, subVec, trace, covEllipse2d } from './mat.js';
// Not: vektör işlemleri için subVec kullanılır; mat.sub yalnızca matrisler içindir.
import { WGS84 } from './geo.js';

export const GNSS = {
  c: WGS84.c,
  fL1: 1575.42e6,
  fL2: 1227.60e6,
  fL5: 1176.45e6,
  caChipRate: 1.023e6,
  orbitAlt: 20200e3,
  satRange: 20200e3 + 6378e3,
};

export const wavelength = (f) => GNSS.c / f;

/** Yerel ENU'da azimut (kuzeyden saat yönü) ve yükseklik açısından uydu konumu. */
export function satPosFromAzEl(azDeg, elDeg, range = GNSS.satRange, origin = [0, 0, 0]) {
  const az = (azDeg * Math.PI) / 180, el = (elDeg * Math.PI) / 180;
  const ce = Math.cos(el);
  const u = [ce * Math.sin(az), ce * Math.cos(az), Math.sin(el)]; // Doğu, Kuzey, Yukarı
  return [origin[0] + u[0] * range, origin[1] + u[1] * range, origin[2] + u[2] * range];
}

/** Geometri matrisi H: satırlar [−u_E, −u_N, −u_U, 1]. */
export function geometryMatrix(satPositions, receiverPos) {
  return satPositions.map((s) => {
    const d = subVec(s, receiverPos);
    const r = Math.hypot(d[0], d[1], d[2]);
    return [-d[0] / r, -d[1] / r, -d[2] / r, 1];
  });
}

export function dopFromH(H, sigma = 1) {
  const Ht = transpose(H);
  const Q = inv(mul(Ht, H));
  const hdop = Math.sqrt(Q[0][0] + Q[1][1]);
  const vdop = Math.sqrt(Math.max(0, Q[2][2]));
  const pdop = Math.sqrt(Q[0][0] + Q[1][1] + Q[2][2]);
  const tdop = Math.sqrt(Math.max(0, Q[3][3]));
  const gdop = Math.sqrt(Math.max(0, trace(Q)));
  const covariance = Q.map((row) => row.map((v) => v * sigma * sigma));
  return { Q, covariance, hdop, vdop, pdop, tdop, gdop };
}

/** Uydu konumları ve sözde mesafelerden [E, N, U, b] çözümü (Gauss-Newton). */
export function trilaterate(sats, ranges, opts = {}) {
  const { maxIter = 20, tol = 1e-7, initial = [0, 0, 0, 0] } = opts;
  if (sats.length < 4) throw new Error('En az 4 uydu gerekli');
  let p = initial.slice(0, 3);
  let b = initial[3] || 0;
  let lastResidual = Infinity;
  let H = null;
  let iter = 0;
  for (; iter < maxIter; iter++) {
    const pred = sats.map((s) => Math.hypot(s[0] - p[0], s[1] - p[1], s[2] - p[2]) + b);
    const residual = ranges.map((r, i) => r - pred[i]);
    lastResidual = Math.hypot(...residual);
    H = geometryMatrix(sats, p);
    const Ht = transpose(H);
    const N = mul(Ht, H);
    let delta;
    try {
      delta = mulVec(inv(N), mulVec(Ht, residual));
    } catch {
      break;
    }
    p = [p[0] + delta[0], p[1] + delta[1], p[2] + delta[2]];
    b += delta[3];
    if (Math.hypot(delta[0], delta[1], delta[2]) < tol) break;
  }
  const dop = dopFromH(H, opts.sigma || 1);
  return { pos: p, bias: b, H, iter: iter + 1, residualNorm: lastResidual, ...dop };
}

/** Gürültüsüz model mesafeleri (test/doğrulama için). */
export function trueRanges(sats, receiverTrue, clockBiasMeters = 0) {
  return sats.map((s) => Math.hypot(s[0] - receiverTrue[0], s[1] - receiverTrue[1], s[2] - receiverTrue[2]) + clockBiasMeters);
}

export function horizontalEllipse(dop, sigma = 1) {
  const c = dop.covariance;
  return covEllipse2d([[c[0][0], c[0][1]], [c[1][0], c[1][1]]]);
}

/** İyonosferden arındırılmış çift frekans kombinasyonu. */
export function ionoFree(rho1, rho2, f1 = GNSS.fL1, f2 = GNSS.fL5) {
  return (f1 * f1 * rho1 - f2 * f2 * rho2) / (f1 * f1 - f2 * f2);
}

/** Tek uydu mesafesinden ışık hızıyla zaman eşdeğeri (ms). */
export const metersToMs = (m) => (m / GNSS.c) * 1000;
