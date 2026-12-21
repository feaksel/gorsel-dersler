// Reed-Solomon kodlayıcı/çözücü çekirdeği (GF(256), 0x11D, fcr=0)
// - Sistemli RS(n,k): n = 255 (kısaltılabilir), nsym = n − k denetim sembolü
// - Hata çözme: sendrom → Berlekamp-Massey → Chien → Forney (t = ⌊nsym/2⌋ hataya kadar)
// - Silinme (erasure) onarma: bilinen konumlar için sendrom doğrusal sistemi (nsym silinmeye kadar)
import { GF_EXP, gfMul, gfDiv, gfInv, gfPow, GF_LOG } from './gf256.js';
import { rsGenerator } from './gf256.js';

/** Sistemli RS kodlama: k bilgi sembolüne nsym parite ekler (toplam k+nsym). */
export function rsEncode(message, nsym, fcr = 0) {
  const k = message.length;
  const g = rsGenerator(nsym, fcr);
  const out = [...message, ...new Array(nsym).fill(0)];
  for (let i = 0; i < k; i++) {
    const coef = out[i];
    if (coef === 0) continue;
    for (let j = 1; j <= nsym; j++) out[i + j] ^= gfMul(g[j], coef);
  }
  return [...message, ...out.slice(k)]; // [mesaj | kalan]
}

/** Sendromlar S_j = r(α^{fcr+j}), j = 0..nsym−1. */
export function rsSyndromes(codeword, nsym, fcr = 0) {
  const S = new Array(nsym);
  for (let j = 0; j < nsym; j++) {
    const a = GF_EXP[(fcr + j) % 255];
    let v = 0;
    for (let i = 0; i < codeword.length; i++) v = gfMul(v, a) ^ codeword[i];
    S[j] = v;
  }
  return S;
}

/** Berlekamp-Massey: en kısa LFSR / hata bulucu polinomu Λ(x) = 1 + λ1 x + … (artan derece). */
export function berlekampMassey(S) {
  const nsym = S.length;
  let C = [1, ...new Array(nsym).fill(0)];
  let B = [1, ...new Array(nsym).fill(0)];
  let L = 0, m = 1, b = 1;
  for (let n = 0; n < nsym; n++) {
    let d = S[n];
    for (let i = 1; i <= L; i++) d ^= gfMul(C[i], S[n - i]);
    if (d === 0) { m++; continue; }
    const T = C.slice();
    const coef = gfDiv(d, b);
    for (let i = 0; i + m <= nsym; i++) {
      if (B[i]) C[i + m] ^= gfMul(coef, B[i]);
    }
    if (2 * L <= n) {
      L = n + 1 - L;
      B = T;
      b = d;
      m = 1;
    } else {
      m++;
    }
  }
  return { C: C.slice(0, L + 1), L };
}

/** Chien araması: Λ(x)'in köklerini tüm cisimde arar; hata konumlarını (kelime indeksi) döndürür. */
export function chienSearch(lambda, n = 255, fcr = 0) {
  const positions = [];
  const L = lambda.length - 1;
  for (let p = 0; p < n; p++) {
    // Konum p (kelimedeki indeks, 0 = en yüksek dereceli sembol x^{n-1}) → X = α^{n-1-p}
    // fcr = 0: kök koşulu Λ(X^{-1}) = 0, X^{-1} = α^{-(n-1-p)}
    const power = n - 1 - p;
    const xinv = GF_EXP[((-power % 255) + 255) % 255];
    let v = 0;
    for (let i = L; i >= 0; i--) v = gfMul(v, xinv) ^ lambda[i];
    if (v === 0) positions.push({ index: p, power, X: GF_EXP[power % 255] });
  }
  return positions;
}

/** Forney: Ω(x) = S(x)Λ(x) mod x^{nsym}; hata büyüklükleri. */
export function forneyMagnitudes(S, lambda, positions, nsym) {
  const omega = new Array(nsym).fill(0);
  for (let i = 0; i < lambda.length; i++) {
    for (let j = 0; j < S.length && i + j < nsym; j++) omega[i + j] ^= gfMul(lambda[i], S[j]);
  }
  // Biçimsel türev Λ'(x) (karakteristik 2: tek indisler)
  const dlambda = new Array(Math.max(1, lambda.length - 1)).fill(0);
  for (let i = 1; i < lambda.length; i += 2) dlambda[i - 1] = lambda[i];
  const mags = [];
  for (const pos of positions) {
    const X = pos.X;
    const xinv = gfInv(X);
    const num = evalAsc(omega, xinv);
    const den = evalAsc(dlambda, xinv);
    if (den === 0) { mags.push(0); continue; }
    // fcr = 0: e = X^{1-fcr} · Ω(X^{-1}) / Λ'(X^{-1}) = X · Ω/Λ'
    const e = gfMul(gfMul(X, num), gfInv(den));
    mags.push(e);
  }
  return { omega, dlambda, magnitudes: mags };
}

/** Artan dereceli polinom değerlendirme. */
function evalAsc(p, x) {
  let v = 0;
  for (let i = p.length - 1; i >= 0; i--) v = gfMul(v, x) ^ p[i];
  return v;
}

/**
 * Hata düzeltme (errors-only): en fazla t = ⌊nsym/2⌋ hata.
 * Dönüş: { ok, corrected, errorPositions, syndromes, lambda, steps, uncorrectable }
 */
export function rsDecodeErrors(codeword, nsym, n = codeword.length, fcr = 0) {
  const rx = codeword.slice();
  const S = rsSyndromes(rx, nsym, fcr);
  const steps = { syndromes: S, lambda: [1], omega: null, chien: [], magnitudes: [], corrected: false };
  if (S.every((s) => s === 0)) {
    return { ok: true, corrected: rx, errorPositions: [], syndromes: S, lambda: [1], steps, uncorrectable: false };
  }
  const t = Math.floor(nsym / 2);
  const { C: lambda, L } = berlekampMassey(S);
  steps.lambda = lambda;
  if (L > t) {
    return { ok: false, corrected: rx, errorPositions: [], syndromes: S, lambda, steps, uncorrectable: true };
  }
  // Tam uzunluk n için Chien araması
  const positions = chienSearch(lambda, n, fcr);
  steps.chien = positions;
  if (positions.length !== L) {
    return { ok: false, corrected: rx, errorPositions: [], syndromes: S, lambda, steps, uncorrectable: true };
  }
  const { omega, dlambda, magnitudes } = forneyMagnitudes(S, lambda, positions, nsym);
  steps.omega = omega; steps.dlambda = dlambda; steps.magnitudes = magnitudes;
  // Hata büyüklükleri konumlara uygulanır; sendromlar sıfırlanmalı
  const out = rx.slice();
  positions.forEach((p, i) => { out[p.index] ^= magnitudes[i]; });
  const check = rsSyndromes(out, nsym, fcr);
  const good = check.every((s) => s === 0);
  steps.corrected = good;
  return {
    ok: good,
    corrected: out,
    errorPositions: positions.map((p) => p.index),
    syndromes: S,
    lambda,
    steps,
    uncorrectable: !good,
  };
}

/**
 * Silinme onarma: erasurePositions kelime indeksleri (0..n−1), nsym'e kadar silinme.
 * Bilinmeyenler e_j: S_i = Σ_j e_j · X_j^i, i = 0..s−1; Gauss yok etmesiyle çözülür (GF(256)).
 */
export function rsDecodeErasures(codeword, erasurePositions, nsym, n = codeword.length, fcr = 0) {
  const rx = codeword.slice();
  const S = rsSyndromes(rx, nsym, fcr);
  if (S.every((s) => s === 0)) return { ok: true, corrected: rx, magnitudes: [], syndromes: S, solvable: true };
  const s = erasurePositions.length;
  if (s > nsym) return { ok: false, corrected: rx, magnitudes: [], syndromes: S, solvable: false };
  // s bilinmeyen için ilk s (veya hepsi; ilk s yeterli, çözüm doğrulanır) denklem
  const A = [];
  for (let i = 0; i < s; i++) {
    const row = new Array(s + 1).fill(0);
    for (let j = 0; j < s; j++) {
      const power = n - 1 - erasurePositions[j];
      row[j] = GF_EXP[(((fcr + i) % 255) * power) % 255];
    }
    row[s] = S[i];
    A.push(row);
  }
  // Gauss yok etme (yalnızca A: s×s ve sağ taraf)
  for (let c = 0; c < s; c++) {
    let piv = -1;
    for (let r = c; r < s; r++) if (A[r][c] !== 0) { piv = r; break; }
    if (piv < 0) return { ok: false, corrected: rx, magnitudes: [], syndromes: S, solvable: false };
    [A[c], A[piv]] = [A[piv], A[c]];
    const inv = gfInv(A[c][c]);
    for (let j = c; j <= s; j++) A[c][j] = gfMul(A[c][j], inv);
    for (let r = 0; r < s; r++) {
      if (r === c || A[r][c] === 0) continue;
      const f = A[r][c];
      for (let j = c; j <= s; j++) A[r][j] ^= gfMul(f, A[c][j]);
    }
  }
  const mags = A.map((row) => row[s]);
  const out = rx.slice();
  erasurePositions.forEach((p, j) => { out[p] ^= mags[j]; });
  // Tüm sendromları doğrula
  const check = rsSyndromes(out, nsym, fcr);
  const good = check.every((x) => x === 0);
  return { ok: good, corrected: out, magnitudes: mags, syndromes: S, solvable: good };
}

/** Deterministik sözde rastgele bayt dizisi (lab girdileri). */
export function pseudoRandomBytes(len, seed = 7) {
  let s = seed >>> 0;
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    out[i] = (s >>> 24) & 0xff;
  }
  return Array.from(out);
}
