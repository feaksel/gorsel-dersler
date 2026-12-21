// Kalman filtresi çekirdekleri: 1B sabit konum + 2B sabit hızlı EKF (saf matris işlemleri)
import { add, sub, mul, mulVec, transpose, inv, addVec, subVec, eye, zeros, covEllipse2d } from './mat.js';

export function gaussPdf(x, mu, sigma) {
  const s = Math.max(1e-9, sigma);
  return Math.exp(-0.5 * ((x - mu) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
}

// ---------------------------------------------------------------------------
// 1B Kalman: sabit konum, sabit süreç gürültüsü Q, ölçüm gürültüsü R
// ---------------------------------------------------------------------------
export function kalman1dPredict(x, P, Q = 0, F = 1, u = 0) {
  return { x: F * x + u, P: F * P * F + Q };
}

export function kalman1dUpdate(x, P, z, R, H = 1) {
  const y = z - H * x;                 // yenilik (innovation)
  const S = H * P * H + R;             // yenilik varyansı
  const K = (P * H) / S;               // Kalman kazancı
  const xNew = x + K * y;
  const PNew = (1 - K * H) * P;
  return { x: xNew, P: PNew, y, S, K, nis: (y * y) / S };
}

/** Q, R sabitken kararlı hâl kovaryansı: P² + Q·P − Q·R = 0. */
export function kalman1dSteadyState(Q, R) {
  const P = (-Q + Math.sqrt(Q * Q + 4 * Q * R)) / 2;
  const Ppred = P + Q;
  const S = Ppred + R;
  const K = Ppred / S;
  return { P, K, S, Ppred };
}

// ---------------------------------------------------------------------------
// 2B sabit hızlı EKF: durum [x, y, vx, vy] (yerel düzlem, m ve m/s)
// ---------------------------------------------------------------------------
export function ekf2dF(dt) {
  return [
    [1, 0, dt, 0],
    [0, 1, 0, dt],
    [0, 0, 1, 0],
    [0, 0, 0, 1],
  ];
}

/** Beyaz ivme gürültüsü yoğunluğu q (m²/s³) için süreç gürültüsü Q. */
export function ekf2dQ(dt, q) {
  const dt2 = dt * dt, dt3 = dt2 * dt;
  return [
    [q * dt3 / 3, 0, q * dt2 / 2, 0],
    [0, q * dt3 / 3, 0, q * dt2 / 2],
    [q * dt2 / 2, 0, q * dt, 0],
    [0, q * dt2 / 2, 0, q * dt],
  ];
}

export const ekf2dH = () => [
  [1, 0, 0, 0],
  [0, 1, 0, 0],
];

export function ekf2dPredict(x, P, dt, q) {
  const F = ekf2dF(dt);
  const Q = ekf2dQ(dt, q);
  const xp = mulVec(F, x);
  const FPFt = mul(mul(F, P), transpose(F));
  const Pp = add(FPFt, Q);
  return { x: xp, P: Pp, F, Q };
}

export function ekf2dUpdate(x, P, z, R) {
  // R: 2×2 ölçüm gürültüsü kovaryansı
  const H = ekf2dH();
  const Hx = mulVec(H, x);
  const y = subVec(z, Hx);
  const Ht = transpose(H);
  const S = add(mul(mul(H, P), Ht), R);
  const Sinv = inv(S);
  const K = mul(mul(P, Ht), Sinv);
  const xNew = addVec(x, mulVec(K, y));
  // Joseph formu: P = (I−KH)P(I−KH)ᵀ + K R Kᵀ
  const I = eye(4);
  const IKH = sub(I, mul(K, H));
  const PNew = add(mul(mul(IKH, P), transpose(IKH)), mul(mul(K, R), transpose(K)));
  const nis = mulVec(Sinv, y).reduce((s, v, i) => s + v * y[i], 0);
  return { x: xNew, P: PNew, y, S, K, nis, H };
}

/** 4×4 kovaryansın konum bloğundan 2×2 kovaryans ve elips. */
export function posCov2(P) {
  return [
    [P[0][0], P[0][1]],
    [P[1][0], P[1][1]],
  ];
}

export function posEllipse(P) {
  return covEllipse2d(posCov2(P));
}

/** Doğrusal sabit hızlı Kalman (EKF ile aynı denklemler, yalnızca doğrusal model) — test/karşılaştırma. */
export function linear2dStep(x, P, dt, q, z, R) {
  const pr = ekf2dPredict(x, P, dt, q);
  if (!z) return { x: pr.x, P: pr.P, updated: false };
  const up = ekf2dUpdate(pr.x, pr.P, z, R);
  return { x: up.x, P: up.P, ...up, updated: true };
}
