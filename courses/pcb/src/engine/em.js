// ---------------------------------------------------------------------------
// em.js — PCB iletim hattı, empedans, PDN ve termal formülleri
// Laboratuvarlar, sahneler ve scripts/verify-numbers.mjs aynı denklemleri kullanır.
// Mikroşerit / stripline: IPC-2141 (Wadell) yaklaşımları; εeff: Hammerstad.
// ---------------------------------------------------------------------------
export const C0 = 299792458;
export const RHO_CU = 1.72e-8; // Ω·m, 20 °C bakır özdirenci
export const K_CU = 385; // W/(m·K), bakır ısı iletkenliği

/** Mikroşerit karakteristik empedansı (IPC-2141 / Wadell yaklaşımı). */
export function microstripZ0({ w, h, t = 0.035, er }) {
  return (87 / Math.sqrt(er + 1.41)) * Math.log((5.98 * h) / (0.8 * w + t));
}

/** Mikroşerit efektif dielektrik sabiti (Hammerstad yaklaşımı). */
export function microstripEeff({ w, h, er }) {
  return (er + 1) / 2 + ((er - 1) / 2) * Math.pow(1 + (12 * h) / w, -0.5);
}

/** Verilen 50 Ω (veya başka hedef) için mikroşerit iz genişliğini ikiye bölmeyle çözer. */
export function solveMicrostripWidth({ z = 50, h, t = 0.035, er }) {
  let lo = 0.005, hi = 60;
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    if (microstripZ0({ w: mid, h, t, er }) > z) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Hammerstad–Jensen (1980) sıfır kalınlık mikroşerit empedansı (çapraz kontrol). */
export function hammerstadZ0({ w, h, er }) {
  const u = w / h;
  const a = 1 + (1 / 49) * Math.log((u ** 4 + (u / 52) ** 2) / (u ** 4 + 0.432)) + (1 / 18.7) * Math.log(1 + (u / 18.1) ** 3);
  const b = 0.564 * Math.pow((er - 0.9) / (er + 3), 0.053);
  const eeff = (er + 1) / 2 + ((er - 1) / 2) * Math.pow(1 + 10 / u, -a * b);
  let z;
  if (u <= 1) {
    const F = 6 + (2 * Math.PI - 6) * Math.exp(-Math.pow(30.666 / u, 0.7528));
    z = (60 / Math.sqrt(eeff)) * Math.log(F / u + Math.sqrt(1 + Math.pow(2 / u, 2)));
  } else {
    z = (120 * Math.PI) / (Math.sqrt(eeff) * (u + 1.393 + 0.667 * Math.log(u + 1.444)));
  }
  return { z0: z, eeff };
}

/** Stripline (iki düzlem arasında) karakteristik empedansı (IPC-2141). */
export function striplineZ0({ w, b, t = 0.035, er }) {
  return (60 / Math.sqrt(er)) * Math.log((4 * b) / (0.67 * Math.PI * (0.8 * w + t)));
}

export function solveStriplineWidth({ z = 50, b, t = 0.035, er }) {
  let lo = 0.005, hi = 60;
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    if (striplineZ0({ w: mid, b, t, er }) > z) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Kenardan kenara kuplajlı diferansiyel mikroşerit (IPC-2141 yaklaşımı). */
export function diffMicrostripZdiff({ Z0, s, h }) {
  return 2 * Z0 * (1 - 0.48 * Math.exp(-0.96 * s / h));
}

/** Yayılma gecikmesi: √εeff / c → ps/mm. */
export function propDelayPsPerMm(eeff) {
  return (Math.sqrt(eeff) / C0) * 1e12 / 1000;
}

/** Gerçek kondansatör empedansı: Z = ESR + j(2πf·ESL − 1/(2πf·C)). */
export function capImpedance({ C, ESR = 0.01, ESL = 0.5e-9 }, f) {
  const re = ESR;
  const im = 2 * Math.PI * f * ESL - 1 / (2 * Math.PI * f * C);
  return Math.hypot(re, im);
}

export function capSrf(C, ESL) {
  return 1 / (2 * Math.PI * Math.sqrt(ESL * C));
}

/** PDN hedef empedansı: ΔV / ΔI. */
export function pdnTarget({ v, ripplePct, iStep }) {
  return (v * (ripplePct / 100)) / iStep;
}

/** Via cidarının DC direnci (Ω). */
export function viaResistance({ d, plating = 25e-6, length = 1.6e-3, rho = RHO_CU }) {
  return (rho * length) / (Math.PI * d * plating);
}

/** Tek termal via direnci (K/W): L / (k·A); A = π·d·plating. */
export function thermalViaResistance({ d, plating = 25e-6, length = 1.6e-3, k = K_CU }) {
  return length / (k * Math.PI * d * plating);
}

/** IPC-2221 dış/iç iz akım taşıma yaklaşımı (A); w, t mm cinsinden. */
export function ipcTraceCurrent({ wMm, tMm = 0.035, dT = 10, internal = false }) {
  const A = (wMm / 0.0254) * (tMm / 0.0254); // mil²
  return (internal ? 0.024 : 0.048) * Math.pow(dT, 0.44) * Math.pow(A, 0.725);
}

/** Bakır levha direnci (Ω/kare). */
export function sheetResistance(t = 35e-6, rho = RHO_CU) {
  return rho / t;
}
