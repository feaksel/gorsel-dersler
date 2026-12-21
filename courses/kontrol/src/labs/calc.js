// Laboratuvarlar ve doğrulama betikleri için ortak sayısal hesap yardımcıları
// (DOM'siz, saf JavaScript — hem tarayıcıda hem Node'da çalışır)

export const c = (re, im = 0) => ({ re, im });
export const cadd = (a, b) => ({ re: a.re + b.re, im: a.im + b.im });
export const csub = (a, b) => ({ re: a.re - b.re, im: a.im - b.im });
export const cmul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
export const cdiv = (a, b) => {
  const d = b.re * b.re + b.im * b.im || 1e-12;
  return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
};
export const cabs = (a) => Math.hypot(a.re, a.im);
export const carg = (a) => Math.atan2(a.im, a.re);
export const cscale = (a, k) => ({ re: a.re * k, im: a.im * k });

// --- Polinomlar: katsayı dizisi [a_n, ..., a_0] (yüksek dereceden aşağı) -----------
export const polyTrim = (p) => {
  const q = p.slice();
  while (q.length > 1 && Math.abs(q[0]) < 1e-12) q.shift();
  return q;
};
export const polyEval = (p, z) => {
  let acc = { re: 0, im: 0 };
  for (const k of p) acc = cadd(cmul(acc, z), { re: k, im: 0 });
  return acc;
};
export const polyEvalReal = (p, x) => p.reduce((acc, k) => acc * x + k, 0);
export const polyMul = (a, b) => {
  const out = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) out[i + j] += a[i] * b[j];
  return out;
};
export const polyAdd = (a, b) => {
  const n = Math.max(a.length, b.length);
  const out = new Array(n).fill(0);
  for (let i = 0; i < n; i++) out[n - 1 - i] = (a[a.length - 1 - i] || 0) + (b[b.length - 1 - i] || 0);
  return out;
};
export const polyDeriv = (p) => (p.length <= 1 ? [0] : p.slice(0, -1).map((k, i) => k * (p.length - 1 - i)));
export const polyFromRoots = (roots) => {
  let p = [1];
  for (const r of roots) {
    if (typeof r === 'number') { p = polyMul(p, [1, -r]); continue; }
    const re = r.re || 0, im = r.im || 0;
    if (Math.abs(im) < 1e-9) { p = polyMul(p, [1, -re]); continue; }
    if (im < 0) continue; // eşlenik çiftin yalnızca üst yarısı çarpılır
    // (s − (re+j·im))(s − (re−j·im)) = s² − 2·re·s + (re²+im²)
    p = polyMul(p, [1, -2 * re, re * re + im * im]);
  }
  return p;
};
export const polyStripLeading = (p) => {
  const q = p.slice();
  while (q.length > 1 && Math.abs(q[0]) < 1e-10) q.shift();
  return q;
};

/** Durand–Kerner karmaşık kök bulucu. p: [a_n..a_0], a_n ≠ 0 */
export function polyRoots(p) {
  const coeffs = polyStripLeading(p);
  const n = coeffs.length - 1;
  if (n <= 0) return [];
  const mon = coeffs.map((k) => k / coeffs[0]);
  if (n === 1) return [c(-mon[1], 0)];
  let r = [];
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n + 0.35;
    const rad = 1.05 + i * 0.13;
    r.push(c(Math.cos(a) * rad, Math.sin(a) * rad));
  }
  for (let it = 0; it < 160; it++) {
    let maxStep = 0;
    for (let i = 0; i < n; i++) {
      let val = polyEval(mon, r[i]);
      let den = c(1, 0);
      for (let j = 0; j < n; j++) if (j !== i) den = cmul(den, csub(r[i], r[j]));
      const step = cdiv(val, den);
      r[i] = csub(r[i], step);
      maxStep = Math.max(maxStep, cabs(step));
    }
    if (maxStep < 1e-12) break;
  }
  // Gerçek eksene çok yakın kökleri temizle
  return r.map((z) => ({ re: Math.abs(z.im) < 1e-7 ? z.re : z.re, im: Math.abs(z.re) < 1e-9 ? z.im : (Math.abs(z.im) < 1e-7 ? 0 : z.im) }));
}

/** Rasyonel fonksiyon N(s)/D(s) → G(jw) */
export function freqEval(num, den, w) {
  const z = c(0, w);
  return cdiv(polyEval(num, z), polyEval(den, z));
}

/** Karmaşık sayı dizisinden gerçek katsayılı polinom (eşlenikleriyle) değilse pay/den ayrı verilir. */

// --- Zaman alanı: RK4 ile doğrusal olmayan ODE integrasyonu --------------------------
/** f(t, x) → xdot dizisi */
export function rk4(f, x0, t0, t1, h, record = null) {
  let x = x0.slice();
  let t = t0;
  const out = [];
  if (record) out.push({ t, x: x.slice() });
  let guard = 0;
  while (t < t1 - 1e-12 && guard < 500000) {
    const step = Math.min(h, t1 - t);
    const k1 = f(t, x);
    const x2 = x.map((v, i) => v + (step / 2) * k1[i]);
    const k2 = f(t + step / 2, x2);
    const x3 = x.map((v, i) => v + (step / 2) * k2[i]);
    const k3 = f(t + step / 2, x3);
    const x4 = x.map((v, i) => v + step * k3[i]);
    const k4 = f(t + step, x4);
    x = x.map((v, i) => v + (step / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    t += step; guard++;
    if (record) out.push({ t, x: x.slice() });
  }
  return out;
}

/** Basamak cevabı ölçüleri (ys son değere göre normalize edilmişse yRef=1) */
export function stepMetrics(ts, ys, yFinal = 1) {
  const n = ys.length;
  let peak = -Infinity, tPeak = 0;
  for (let i = 0; i < n; i++) if (ys[i] > peak) { peak = ys[i]; tPeak = ts[i]; }
  const overshoot = yFinal > 1e-9 ? Math.max(0, (peak - yFinal) / Math.abs(yFinal)) * 100 : 0;
  // %2 yerleşme: son değerin ±%2 bandına en son giriş
  let ts2 = 0;
  const band = 0.02 * Math.abs(yFinal);
  for (let i = n - 1; i >= 0; i--) {
    if (Math.abs(ys[i] - yFinal) > band) { ts2 = i + 1 < n ? ts[i + 1] : ts[n - 1]; break; }
  }
  // %10–%90 yükselme (ilk kez)
  let t10 = null, t90 = null;
  for (let i = 0; i < n; i++) {
    if (t10 === null && ys[i] >= 0.1 * yFinal) t10 = ts[i];
    if (t90 === null && ys[i] >= 0.9 * yFinal) { t90 = ts[i]; break; }
  }
  const rise = t10 !== null && t90 !== null ? Math.max(0, t90 - t10) : null;
  const ess = Math.abs(yFinal - ys[n - 1]);
  return { peak, tPeak, overshoot, settling: ts2, rise, ess };
}

// --- 2. ve 3. mertebe kapalı çevrim yardımcıları ---------------------------------------
export const damping = (re, im) => (Math.hypot(re, im) > 1e-9 ? -re / Math.hypot(re, im) : 0);
export const naturalFreq = (re, im) => Math.hypot(re, im);

/** Kök yer eğrisi: D(s) + K N(s) = 0 */
export function rootLocusAt(num, den, K) {
  // den + K*num → katsayıları hizala
  const n = Math.max(num.length, den.length);
  const N = num.slice(), D = den.slice();
  while (N.length < n) N.unshift(0);
  while (D.length < n) D.unshift(0);
  const poly = D.map((v, i) => v + K * N[i]);
  return polyRoots(poly);
}

/** D(s)+K N(s) için Routh ile kritik kazanç (N sabit katsayılı, D monik olmayabilir) */
export function routhCriticalGain(num, den) {
  // katsayıları eşit uzunluğa getir
  const n = Math.max(num.length, den.length);
  const N = num.slice(), D = den.slice();
  while (N.length < n) N.unshift(0);
  while (D.length < n) D.unshift(0);
  // Sadece 2. ve 3. derece için kapalı form (laboratuvar varsayılanları 2–4 kutup)
  const order = n - 1;
  if (order === 2) {
    // s² + a1 s + a0 + K(b2 s² + b1 s + b0) = 0; sanal eksen: s=jw → gerçek: a0+K b0 - w²(1+K b2)=0, sanal: w(a1+K b1)=0
    // w² = (a0+K b0)/(1+K b2); sanal eksen geçişi için a1+K b1=0 ya da payda sıfırı; Routh: (1+K b2)(a0+K b0) > 0 ve a1+K b1>0
    // Kritik K: a1+K b1 = 0 → K = -a1/b1 (b1>0 ise negatif değil); ya da a0+K b0 = 0 → K = -a0/b0
    const cands = [];
    if (Math.abs(N[2]) < 1e-12 && Math.abs(N[1]) > 1e-12) cands.push(-D[1] / N[1]);
    if (Math.abs(N[0]) > 1e-12) cands.push(-D[2] / N[0]);
    // genel Routh: (1+K b2)(a0+K b0) = (a1+K b1) w², w²>0; kökü K'da tara
    return scanCritical(num, den);
  }
  return scanCritical(num, den);
}

function scanCritical(num, den) {
  // K ≥ 0 aralığında Re(kök)>0 geçişini ikili aramayla bul
  const maxK = 5000;
  let prevStable = true;
  let lo = 0;
  const stableAt = (K) => rootLocusAt(num, den, K).every((z) => z.re < -1e-7);
  for (let i = 1; i <= 2000; i++) {
    const K = (i / 2000) * maxK;
    const st = stableAt(K);
    if (prevStable && !st) {
      let a = lo, b = K;
      for (let j = 0; j < 48; j++) { const m = (a + b) / 2; if (stableAt(m)) a = m; else b = m; }
      const Kc = (a + b) / 2;
      const roots = rootLocusAt(num, den, Kc);
      const imag = Math.max(0, ...roots.map((z) => Math.abs(z.im)));
      return { K: Kc, omega: imag };
    }
    prevStable = st; lo = K;
  }
  return { K: Infinity, omega: 0 };
}

/** Ayrık sistemde gecikme/karmaşık üstel yardımcıları */
export const deg = (rad) => (rad * 180) / Math.PI;
export const rad = (d) => (d * Math.PI) / 180;

/** 2x2 / 3x3 determinant & matris tersi (küçük sistemler için) */
export function det2(M) { return M[0][0] * M[1][1] - M[0][1] * M[1][0]; }
export function inv2(M) {
  const d = det2(M) || 1e-12;
  return [[M[1][1] / d, -M[0][1] / d], [-M[1][0] / d, M[0][0] / d]];
}
export function mulM(A, B) {
  const n = A.length, m = B[0].length, k = B.length;
  const out = Array.from({ length: n }, () => new Array(m).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) for (let q = 0; q < k; q++) out[i][j] += A[i][q] * B[q][j];
  return out;
}
export function matVec(A, v) {
  return A.map((row) => row.reduce((s, a, i) => s + a * v[i], 0));
}
export function transpose(A) {
  return A[0].map((_, i) => A.map((row) => row[i]));
}


/** Kritik kazanç: D(s)+K N(s) köklerinden herhangi birinin sanal ekseni geçtiği en küçük K>0 */
export function criticalGain(num, den, kMax = 2000, steps = 1600) {
  const rootsAt = (K) => rootLocusAt(num, den, K);
  const maxRe = (K) => Math.max(...rootsAt(K).map((z) => z.re));
  const sgn = (v) => (Math.abs(v) < 1e-6 ? 0 : v > 0 ? 1 : -1);
  let prevK = 0, prev = sgn(maxRe(0));
  let lastValid = null;
  for (let i = 1; i <= steps; i++) {
    const K = (i / steps) * kMax;
    const curRaw = maxRe(K);
    const cur = sgn(curRaw);
    if (cur === 0) { prevK = K; if (prev !== 0) lastValid = { K, s: prev }; continue; }
    if (prev === 0) { prev = cur; prevK = K; continue; }
    if (prev !== cur) {
      let a = prevK, b = K;
      const sa = prev <= 0;
      for (let j = 0; j < 52; j++) {
        const m = (a + b) / 2;
        const sm = maxRe(m) <= 0;
        if (sm === sa) a = m; else b = m;
      }
      const Kc = (a + b) / 2;
      const rr = rootsAt(Kc);
      // sanal eksendeki köke en yakın kökün |Im| değeri
      const imag = rr.reduce((best, z) => (Math.abs(z.re) < Math.abs(best.re) ? z : best), rr[0]).im;
      return { K: Kc, omega: Math.abs(imag), crossingIm: imag };
    }
    prevK = K; prev = cur;
  }
  return { K: Infinity, omega: 0, crossingIm: 0 };
}

/** Keyfi transfer fonksiyonu N(s)/D(s) için basamak cevabı (kontrolör kanonik biçim, RK4) */
export function tfStep(num, den, tEnd = 6, h = 0.004, u = 1) {
  const n = Math.max(num.length, den.length);
  const N = num.slice(), D = den.slice();
  while (N.length < n) N.unshift(0);
  while (D.length < n) D.unshift(0);
  const order = n - 1;
  const a0 = D[0];
  const a = D.slice(1).map((v) => v / a0); // s^{n-1} ... s^0 katsayıları
  const b = N.map((v) => v / a0);          // s^n ... s^0
  const d0 = b[0];
  // Pay = d0·D + R (R'nin derecesi < n); gözlenebilir kanonik giriş vektörü q hesaplanır.
  // (Yalnız q_i = b_i yetmez: payda s terimi taşıyan PD/D sıfırlarında q_i = c_i − Σ a_k q_{i-k}.)
  const bi = b.slice(1).map((v, i) => v - d0 * a[i]);
  const q = [];
  for (let i = 0; i < order; i++) {
    let v = bi[i];
    for (let k = 1; k <= i; k++) v -= a[k - 1] * q[i - k];
    q.push(v);
  }
  // x' = A x + B u, y = C x + D u; kanonik: x1' = x2 + q1 u ... xn' = -a_n x1 - ... - a_1 xn + q_n u; y = x1 + d0 u
  const f = (tt, x) => {
    const dx = new Array(order).fill(0);
    const input = typeof u === 'function' ? u(tt) : u;
    for (let i = 0; i < order - 1; i++) dx[i] = x[i + 1] + q[i] * input;
    let acc = 0;
    for (let i = 0; i < order; i++) acc -= a[order - 1 - i] * x[i];
    dx[order - 1] = acc + q[order - 1] * input;
    return dx;
  };
  const out = rk4((tt, x) => f(tt, x), new Array(order).fill(0), 0, tEnd, h, true);
  const ts = [], ys = [];
  for (const pt of out) {
    const input = typeof u === 'function' ? u(pt.t) : u;
    ts.push(pt.t); ys.push(pt.x[0] + d0 * input);
  }
  return { ts, ys };
}


// --- 3×3 matris yardımcıları (Ackermann kutup atama) -------------------------------
export const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
export const matAdd = (A, B) => A.map((r, i) => r.map((v, j) => v + B[i][j]));
export const matScale = (A, k) => A.map((r) => r.map((v) => v * k));
export const matSub = (A, B) => A.map((r, i) => r.map((v, j) => v - B[i][j]));
export function det3(M) {
  return M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
    - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
    + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
}
export function inv3(M) {
  const d = det3(M) || 1e-14;
  const C = [
    [M[1][1] * M[2][2] - M[1][2] * M[2][1], M[0][2] * M[2][1] - M[0][1] * M[2][2], M[0][1] * M[1][2] - M[0][2] * M[1][1]],
    [M[1][2] * M[2][0] - M[1][0] * M[2][2], M[0][0] * M[2][2] - M[0][2] * M[2][0], M[0][2] * M[1][0] - M[0][0] * M[1][2]],
    [M[1][0] * M[2][1] - M[1][1] * M[2][0], M[0][1] * M[2][0] - M[0][0] * M[2][1], M[0][0] * M[1][1] - M[0][1] * M[1][0]],
  ];
  return C.map((r) => r.map((v) => v / d));
}
export function matMul(A, B) { return mulM(A, B); }
export function colVec(v) { return v.map((x) => [x]); }
export function matVec3(A, v) { return matVec(A, v); }
export function transpose3(A) { return transpose(A); }

/** Ackermann formülü: 3 durumlu (A,B) için u = −Kx, istenen kapalı çevrim kutupları (karmaşık {re,im} veya sayı) */
export function ackermann3(A, B, desiredPoles) {
  const A2 = matMul(A, A), A3 = matMul(A2, A);
  const Wc = [0, 1, 2].map((col) => [...B, ...matVec(A, B), ...matVec(A2, B)].map((_, r) => [B, matVec(A, B), matVec(A2, B)][Math.floor(r / 3)][col]));
  // Wc sütunları: [B, AB, A²B]
  const Bc = colVec(B), AB = colVec(matVec(A, B)), A2B = colVec(matVec(A2, B));
  const W = [[Bc[0][0], AB[0][0], A2B[0][0]], [Bc[1][0], AB[1][0], A2B[1][0]], [Bc[2][0], AB[2][0], A2B[2][0]]];
  // istenen karakteristik polinom s³ + a2 s² + a1 s + a0
  const p = polyFromRoots(desiredPoles);
  const a0 = p[3], a1 = p[2], a2 = p[1];
  const phi = matAdd(matAdd(A3, matScale(A2, a2)), matAdd(matScale(A, a1), eye(3).map((r) => r.map((v) => v * a0))));
  const Wp = matVec(matMul(inv3(W), phi), [0, 0, 1]); // W⁻¹ φ(A) [0,0,1]^T satır 3 → aslında [0 0 1] W⁻¹ φ(A)
  // K = [0 0 1] W⁻¹ φ(A) → üçüncü satır
  const M = matMul(inv3(W), phi);
  const K = M[2].slice();
  return { K, W: W, detW: det3(W), phi };
}
