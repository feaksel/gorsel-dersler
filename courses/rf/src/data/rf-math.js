// ---------------------------------------------------------------------------
// rf-math.js — RF mühendisliği formülleri (saf fonksiyonlar; tarayıcı + Node).
// Laboratuvarlar, sahneler ve scripts/verify-numbers.mjs aynı bağıntıları kullanır.
// ---------------------------------------------------------------------------
export const C0 = 299792458;
export const K_BOLTZMANN = 1.380649e-23;
export const T0 = 290;

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}
export const toDb = (ratio, factor = 10) => factor * Math.log10(Math.max(1e-15, ratio));
export const fromDb = (db, factor = 10) => Math.pow(10, db / factor);

/** Normalize z = r + jx → Γ = (z−1)/(z+1) */
export function gammaOfZ(r, x) {
  const den = (r + 1) * (r + 1) + x * x;
  return { re: (r * r + x * x - 1) / den, im: (2 * x) / den };
}
export function gammaOfZComplex(z) { return gammaOfZ(z.re, z.im); }

/** Yük empedansı (ohm) → Γ */
export function gammaLoad(zlRe, zlIm, z0 = 50) {
  return gammaOfZ(zlRe / z0, zlIm / z0);
}
export function vswrOfGamma(re, im) {
  const g = Math.min(0.99999, Math.hypot(re, im));
  return (1 + g) / (1 - g);
}
export function gammaOfVswr(vswr) { return (vswr - 1) / (vswr + 1); }
export function returnLossDb(gMag) { return -20 * Math.log10(Math.max(1e-12, gMag)); }
export function mismatchLossDb(gMag) { return -10 * Math.log10(Math.max(1e-12, 1 - gMag * gMag)); }

/** Karmaşık sayı yardımcıları */
export const cAdd = (a, b) => ({ re: a.re + b.re, im: a.im + b.im });
export const cSub = (a, b) => ({ re: a.re - b.re, im: a.im - b.im });
export const cMul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
export const cDiv = (a, b) => {
  const d = b.re * b.re + b.im * b.im;
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};
export function cTan(z) {
  const s = cSin(z), c = cCos(z);
  return cDiv(s, c);
}
export function cSin(z) {
  return { re: Math.sin(z.re) * Math.cosh(z.im), im: Math.cos(z.re) * Math.sinh(z.im) };
}
export function cCos(z) {
  return { re: Math.cos(z.re) * Math.cosh(z.im), im: -Math.sin(z.re) * Math.sinh(z.im) };
}

/**
 * Kayıpsız hattın giriş empedansı: Zin = Z0 (ZL + j Z0 tan βl)/(Z0 + j ZL tan βl)
 * zl: {re, im}; betaL: radyan (tek yönlü)
 */
export function zinLossless(zl, z0, betaL) {
  const t = Math.tan(betaL);
  // pay: ZL + j Z0 t ; payda: Z0 + j ZL t
  // j Z0 t = j*(Z0*t) → {re:0,im:Z0*t}
  const num = cAdd(zl, { re: 0, im: z0 * t });
  // j ZL t = j*t*(re + j im) = -t*im + j t*re
  const jZLt = { re: -t * zl.im, im: t * zl.re };
  const den = cAdd({ re: z0, im: 0 }, jZLt);
  return cMul({ re: z0, im: 0 }, cDiv(num, den));
}

/** Γ(l) = ΓL · e^{−2jβl} (yüke doğru konum l; jeneratöre doğru giderken l artar) */
export function gammaAtLength(gL, betaL) {
  const ang = -2 * betaL;
  const rot = { re: Math.cos(ang), im: Math.sin(ang) };
  return cMul(gL, rot);
}

/** L-network: Rlow < Rhigh, direnç dönüşümü. Dönüş: Q, Xs (seri, ohm), Xp (paralel, ohm) */
export function lNetwork(rLow, rHigh) {
  const Q = Math.sqrt(rHigh / rLow - 1);
  return { Q, Xs: Q * rLow, Xp: rHigh / Q };
}
/** Frekansa göre L/C eşdeğerleri: seri L (Xs>0) ve paralel C (Xp>0, yüksek direnç tarafına paralel) */
export function lNetworkValues(rLow, rHigh, fHz) {
  const { Q, Xs, Xp } = lNetwork(rLow, rHigh);
  const w = 2 * Math.PI * fHz;
  return { Q, Xs, Xp, L: Xs / w, C: 1 / (Xp * w) };
}

/** Çeyrek dalga trafo */
export function quarterWaveZ0(z0, zl) { return Math.sqrt(z0 * zl); }

/** Tek stub: yük zL (normalize), Z0. Dönüş: iki çözüm (l1/λ, stub tipi ve uzunluğu). */
export function singleStubSolutions(zL, z0 = 50) {
  const gL = gammaOfZ(zL.re, zL.im);
  const mag = Math.hypot(gL.re, gL.im);
  const ang0 = Math.atan2(gL.im, gL.re);
  // g = 1 dairesi: merkez (-0.5, 0), yarıçap 0.5  (admitans düzleminde)
  // |Γ| = mag dairesi ile kesişim: x = (mag² - 0.5) / 1? (x+0.5)^2 + y^2 = 0.25, x^2+y^2=mag^2 → x + 0.25 = (0.25 - mag² + ... ) türet:
  // (x+0.5)^2 - x^2 = 0.25 - mag² → x + 0.25 = 0.25 - mag² → x = -mag² ... check:
  // x^2 + x + 0.25 + y^2 = 0.25; x^2+y^2=mag² → mag² + x = 0 → x = -mag².
  const sols = [];
  if (mag < 1 && mag > 0.01) {
    const x = -mag * mag;
    const y2 = mag * mag - x * x;
    const ys = y2 > 0 ? [Math.sqrt(y2), -Math.sqrt(y2)] : [0];
    for (const y of ys) {
      const ang = Math.atan2(y, x);
      // jeneratöre doğru saat yönü: azalan açı; l = (ang0 - ang) mod 2π / (4π) * λ? 2βl = Δang → l/λ = Δang/(4π)
      let d = ang0 - ang;
      while (d < 0) d += 2 * Math.PI;
      while (d >= 2 * Math.PI) d -= 2 * Math.PI;
      const l1 = d / (4 * Math.PI);
      // Γ noktasından admitans
      const g = { re: x, im: y };
      // y = (1-Γ)/(1+Γ)
      const num = { re: 1 - g.re, im: -g.im };
      const den = { re: 1 + g.re, im: g.im };
      const yNorm = cDiv(num, den);
      const bNeed = -yNorm.im; // stub'ın eklemesi gereken normalize süseptans
      // kısa devre stub: b = -cot(βl) = bNeed → cot(βl) = -bNeed → θ = atan2(1, -bNeed) in (0,π)
      const thetaShort = Math.atan2(1, -bNeed); // 0..π
      const lShort = thetaShort / (2 * Math.PI); // θ/(2π) * λ? βl=θ, l/λ=θ/(2π)
      // açık stub: b = tan(βl) = bNeed → θopen = atan(bNeed) mod π → (0,π)
      let thetaOpen = Math.atan(bNeed);
      while (thetaOpen <= 0) thetaOpen += Math.PI;
      while (thetaOpen >= Math.PI) thetaOpen -= Math.PI;
      const lOpen = thetaOpen / (2 * Math.PI);
      sols.push({ gamma: g, l1, bNeed, lShort, lOpen, yNorm });
    }
  }
  sols.sort((a, b) => a.l1 - b.l1);
  return sols;
}

/** Friis serbest uzay yol kaybı dB: d km, f MHz */
export function fsplDb(fMHz, dKm) {
  return 32.44 + 20 * Math.log10(Math.max(1e-9, dKm)) + 20 * Math.log10(Math.max(1e-9, fMHz));
}
export function fsplExactDb(fHz, dM) {
  return 20 * Math.log10(4 * Math.PI * dM * fHz / C0);
}
/** Friis alınan güç dBm */
export function friisRxDbm({ ptDbm, gtDbi = 0, grDbi = 0, lossesDb = 0, fMHz, dKm }) {
  return ptDbm + gtDbi + grDbi - lossesDb - fsplDb(fMHz, dKm);
}

/** Fresnel yarıçapı (m): d1,d2 (m), fHz */
export function fresnelRadius(d1, d2, fHz) {
  const lam = C0 / fHz;
  return Math.sqrt((lam * d1 * d2) / (d1 + d2));
}
/** Dünya kabartısı (m), k=4/3: d1,d2 km */
export function earthBulgeM(d1Km, d2Km, k = 4 / 3) {
  const re = 6371e3;
  return (d1Km * 1000 * d2Km * 1000) / (2 * k * re);
}

/** ITU-R P.838-3 yağmur özgül zayıflaması (dB/km). f GHz, R mm/h. */
const P838 = {
  kh: { a: [-5.33980, -0.35351, -0.23789, -0.94158], b: [-0.10008, 1.26970, 0.86036, 0.64552], c: [1.13098, 0.45400, 0.15354, 0.16817], m: -0.18961, c0: 0.71147 },
  kv: { a: [-3.80595, -3.44965, -0.39902, 0.50167], b: [0.56934, -0.22911, 0.73042, 1.07319], c: [0.81061, 0.51059, 0.11899, 0.27195], m: -0.16398, c0: 0.63297 },
  ah: { a: [-0.14318, 0.29591, 0.32177, -5.37610, 16.1721], b: [1.82442, 0.77564, 0.63773, -0.96230, -3.29980], c: [-0.55187, 0.19822, 0.13164, 1.47828, 3.4399], m: 0.67849, c0: -1.95537 },
  av: { a: [-0.07771, 0.56727, -0.20238, -48.2991, 48.5833], b: [2.3384, 0.95545, 1.1452, 0.791669, 0.791459], c: [-0.76284, 0.54039, 0.26809, 0.116226, 0.116479], m: -0.053739, c0: 0.83433 },
};
function p838Sum(f, q) {
  const lf = Math.log10(f);
  let s = 0;
  for (let i = 0; i < q.a.length; i++) s += q.a[i] * Math.exp(-Math.pow((lf - q.b[i]) / q.c[i], 2));
  return s + q.m * lf + q.c0;
}
export function rainCoeffs(fGHz) {
  const kh = Math.pow(10, p838Sum(fGHz, P838.kh));
  const kv = Math.pow(10, p838Sum(fGHz, P838.kv));
  const ah = p838Sum(fGHz, P838.ah);
  const av = p838Sum(fGHz, P838.av);
  return { kh, kv, ah, av };
}
/** Yatay polarizasyon, yatay yol (θ=0, τ=0) için P.838-3 */
export function rainSpecificAttenuationDbKm(fGHz, rainRate, pol = 'H') {
  const { kh, kv, ah, av } = rainCoeffs(fGHz);
  if (pol === 'V') return kv * Math.pow(Math.max(0, rainRate), av);
  if (pol === 'C') {
    const k = (kh + kv) / 2;
    const a = (kh * ah + kv * av) / (2 * k);
    return k * Math.pow(Math.max(0, rainRate), a);
  }
  return kh * Math.pow(Math.max(0, rainRate), ah);
}

/** Termal gürültü tabanı dBm: B Hz, NF dB */
export function noiseFloorDbm(bandHz, nfDb, tK = T0) {
  return 10 * Math.log10(K_BOLTZMANN * tK * bandHz * 1000) + nfDb;
}
export const NOISE_DENSITY_DBM_HZ = 10 * Math.log10(K_BOLTZMANN * T0 * 1000); // ≈ −173.98

export function noiseFigureToFactor(nfDb) { return Math.pow(10, nfDb / 10); }
export function noiseFactorToDb(F) { return 10 * Math.log10(F); }
export function teFromNf(nfDb) { return (noiseFigureToFactor(nfDb) - 1) * T0; }

/** Kaskad Friis gürültü: stages [{gDb, nfDb}] */
export function cascadeNoise(stages) {
  let F = 0, Gprod = 1;
  const contribs = [];
  stages.forEach((s, i) => {
    const Fi = noiseFigureToFactor(s.nfDb);
    const Gi = i === 0 ? 1 : Math.pow(10, stages[i - 1].gDb / 10);
    // standart form: F = F1 + (F2-1)/G1 + ...
    if (i === 0) { F = Fi; Gprod = Math.pow(10, s.gDb / 10); contribs.push(Fi); }
    else {
      const c = (Fi - 1) / Gprod;
      contribs.push(c);
      F += c;
      Gprod *= Math.pow(10, s.gDb / 10);
    }
  });
  return { F, nfDb: noiseFactorToDb(F), contribs, totalGainDb: stages.reduce((a, s) => a + s.gDb, 0) };
}

/** IIP3/OIP3 ve SFDR */
export function sfdrDb(iip3Dbm, noiseFloorDbm) { return (2 / 3) * (iip3Dbm - noiseFloorDbm); }
export function sensitivityDbm({ bandHz, nfDb, snrMinDb }) { return -174 + 10 * Math.log10(bandHz) + nfDb + snrMinDb; }

/** Dizi faktörü: N, d/λ, tarama açısı φ0 (derece, broadside=0), değerlendirme açısı φ (derece, broadside=0) */
export function arrayFactorPower(N, dLambda, phiDeg, steerDeg = 0) {
  const kd = 2 * Math.PI * dLambda;
  const phi = (phiDeg * Math.PI) / 180;
  const phi0 = (steerDeg * Math.PI) / 180;
  const alpha = -kd * Math.sin(phi0);
  const psi = kd * Math.sin(phi) + alpha;
  const den = N * Math.sin(psi / 2);
  if (Math.abs(den) < 1e-9) return 1;
  const num = Math.sin((N * psi) / 2);
  const af = num / den;
  return af * af;
}
export function arrayPatternDb(N, dLambda, phiDeg, steerDeg = 0) {
  return 10 * Math.log10(Math.max(1e-9, arrayFactorPower(N, dLambda, phiDeg, steerDeg)));
}
export function arrayHpbwDeg(N, dLambda, steerDeg = 0) {
  const c = Math.cos((steerDeg * Math.PI) / 180);
  if (c <= 0.05) return 180;
  return (0.886 / (N * dLambda * c)) * (180 / Math.PI);
}
export function gratingLobeLimitD(steerDeg) {
  const s = Math.abs(Math.sin((steerDeg * Math.PI) / 180));
  return 1 / (1 + s);
}

/** Anten kazançları */
export function dishGainDbi(diameterM, fHz, efficiency = 0.65) {
  const lam = C0 / fHz;
  return 10 * Math.log10(efficiency * Math.pow((Math.PI * diameterM) / lam, 2));
}
export function parabolHpbwDeg(diameterM, fHz, k = 70) {
  const lam = C0 / fHz;
  return k * lam / diameterM;
}

/** Mikroşerit (Hammerstad-Jensen basitleştirilmiş) */
export function microstripZ0(wOverH, er, tOverH = 0) {
  const u = wOverH;
  const a = 1 + (1 / 49) * Math.log((u * u + (u / 52) ** 2) / (u * u + 0.432)) + (1 / 18.7) * Math.log(1 + (u / 18.1) ** 3);
  const b = 0.564 * Math.pow((er - 0.9) / (er + 3), 0.053);
  const ee = (er + 1) / 2 + ((er - 1) / 2) * Math.pow(1 + 12 / u, -0.5);
  let z;
  if (u <= 1) z = (60 / Math.sqrt(ee)) * Math.log(8 / u + u / 4);
  else z = (120 * Math.PI) / (Math.sqrt(ee) * (u + 1.393 + 0.667 * Math.log(u + 1.444)));
  // tOverH düzeltmesi ihmal (t << h tipik)
  void a; void b; void tOverH;
  return { z0: z, ee };
}
export function microstripWoverH(z0Target, er) {
  let lo = 0.1, hi = 20;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const { z0 } = microstripZ0(mid, er);
    if (z0 > z0Target) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Haarlem: Dikdörtgen dalga kılavuzu TE10 */
export function wgCutoffGHz(aMeter) { return (C0 / (2 * aMeter)) / 1e9; }
export function wgLambdaGuide(fHz, fcHz) { return (C0 / fHz) / Math.sqrt(1 - (fcHz / fHz) ** 2); }

/** Q, rezonans, filtre */
export function lcResonanceHz(L, C) { return 1 / (2 * Math.PI * Math.sqrt(L * C)); }
export function resonatorQ(w0, L, R) { return (w0 * L) / R; }
export function cohnInsertionLossDb(sumG, qu, fbw) { return (4.343 * sumG) / (qu * fbw); }

/** 3. derece 0.1 dB Chebyshev prototip g değerleri (eşit sonlandırma) */
export const CHEB3_01_G = [1.0316, 1.1474, 1.0316];
export const CHEB3_01_SUM = CHEB3_01_G.reduce((a, b) => a + b, 0);

/** Koaksiyel yaklaşık zayıflama (dB/m) — RG-58 sınıfı için α ≈ 0.019·√f_MHz */
export function coaxAttenDbPerM(fMHz) { return 0.019 * Math.sqrt(fMHz); }
/** Bakır deri derinliği (m) */
export function skinDepthCopper(fHz, sigma = 5.8e7) {
  const mu = 4 * Math.PI * 1e-7;
  return 1 / Math.sqrt(Math.PI * fHz * mu * sigma);
}

/** Polarizasyon uyumsuzluk kaybı (dB), doğrusal-doğrusal açı farkı θ (derece) */
export function polMismatchLossDb(thetaDeg) {
  const c = Math.abs(Math.cos((thetaDeg * Math.PI) / 180));
  return c < 1e-4 ? -40 : 20 * Math.log10(c);
}

/** Uydu: yayılma gecikmesi (ms) */
export function propagationDelayMs(dM) { return (dM / C0) * 1000; }
export function fspl12GHzGeoDb() { return fsplDb(12000, 35786); }

/** Verici alıcı örnek güç (dBm) */
export function dbmFromMw(mw) { return 10 * Math.log10(mw); }
export function mwFromDbm(dbm) { return Math.pow(10, dbm / 10); }
export function dbmFromW(w) { return 10 * Math.log10(w * 1000); }

/** Log-mag S21 örneği: paralel RLC rezonatör (filtre) — 2.4 GHz bant geçiren */
export function resonatorResponseDb(fGHz, f0GHz, Q = 60, ilDb = 1.2) {
  // normalize bant geçiren yanıt: |S21|² = 1 / (1 + (2Q Δf/f0)²), merkezde ilDb kayıp
  const det = 2 * Q * ((fGHz - f0GHz) / f0GHz);
  return -ilDb - 10 * Math.log10(1 + det * det);
}

/** Butterworth alçak geçiren (normalize ω) dB */
export function butterworthDb(w, n = 5) { return -10 * Math.log10(1 + Math.pow(w, 2 * n)); }
/** Chebyshev T_n */
export function chebTn(n, x) {
  if (Math.abs(x) <= 1) return Math.cos(n * Math.acos(x));
  return Math.cosh(n * Math.acosh(x));
}
export function chebyshevLpDb(w, n = 5, rippleDb = 0.5) {
  const eps = Math.sqrt(Math.pow(10, rippleDb / 10) - 1);
  return -10 * Math.log10(1 + eps * eps * chebTn(n, w) ** 2);
}
export function besselLpDb(w, n = 5) {
  // Bessel-Thomson 5. derece yaklaşık grup gecikmesi düz; görsel için Butterworth'dan yumuşak kesim
  return -10 * Math.log10(1 + 0.35 * Math.pow(w, 2 * n));
}
export function ellipticLpDb(w, n = 5) {
  // 5. derece eliptik (0.5 dB dalgalılık) şematik yanıt: durdurma bandı sıfırları 1,6 ve 2,15
  const base = chebyshevLpDb(w, n, 0.5);
  const notch = 15 * Math.log10(1 + 25 * Math.exp(-Math.pow((w - 1.6) / 0.1, 2)) + 25 * Math.exp(-Math.pow((w - 2.15) / 0.13, 2)));
  return Math.max(-70, base - notch);
}

/** Küçük yardımcı: sayı biçimlendirme (tr-TR) */
export function fmtTr(v, d = 1) {
  return Number(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
}
