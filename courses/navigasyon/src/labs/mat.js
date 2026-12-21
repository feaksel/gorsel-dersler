// Küçük, bağımlılıksız yoğun matris yardımcıları (laboratuvarlar ve doğrulama için)
// Matrisler satır dizileri olarak temsil edilir: [[a,b],[c,d]]

export const zeros = (r, c) => Array.from({ length: r }, () => new Array(c).fill(0));
export const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
export const clone = (A) => A.map((row) => row.slice());
export const transpose = (A) => {
  const r = A.length, c = A[0].length;
  const T = zeros(c, r);
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) T[j][i] = A[i][j];
  return T;
};
export const add = (A, B) => A.map((row, i) => row.map((v, j) => v + B[i][j]));
export const sub = (A, B) => A.map((row, i) => row.map((v, j) => v - B[i][j]));
export const scale = (A, s) => A.map((row) => row.map((v) => v * s));
export const diag = (v) => v.map((x, i) => v.map((_, j) => (i === j ? x : 0)));

export function mul(A, B) {
  const r = A.length, m = A[0].length, c = B[0].length;
  const C = zeros(r, c);
  for (let i = 0; i < r; i++) {
    for (let k = 0; k < m; k++) {
      const aik = A[i][k];
      if (aik === 0) continue;
      for (let j = 0; j < c; j++) C[i][j] += aik * B[k][j];
    }
  }
  return C;
}

export function mulVec(A, v) {
  return A.map((row) => row.reduce((s, a, j) => s + a * v[j], 0));
}

export const addVec = (a, b) => a.map((v, i) => v + b[i]);
export const subVec = (a, b) => a.map((v, i) => v - b[i]);
export const scaleVec = (v, s) => v.map((x) => x * s);
export const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
export const norm = (v) => Math.hypot(...v);
export const outer = (a, b) => a.map((x) => b.map((y) => x * y));
export const sym = (A) => scale(add(A, transpose(A)), 0.5);
export const trace = (A) => A.reduce((s, row, i) => s + row[i], 0);

/** Gauss-Jordan ile ters (kısmi pivotlama). Tekil matriste hata fırlatır. */
export function inv(A) {
  const n = A.length;
  const M = A.map((row, i) => [...row.map(Number), ...eye(n)[i]]);
  for (let col = 0; col < n; col++) {
    let piv = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    if (Math.abs(M[piv][col]) < 1e-14) throw new Error('Tekil matris: ters alınamıyor');
    if (piv !== col) [M[piv], M[col]] = [M[col], M[piv]];
    const d = M[col][col];
    for (let j = 0; j < 2 * n; j++) M[col][j] /= d;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col];
      if (f === 0) continue;
      for (let j = 0; j < 2 * n; j++) M[r][j] -= f * M[col][j];
    }
  }
  return M.map((row) => row.slice(n));
}

export function solve(A, b) {
  return mulVec(inv(A), b);
}

export function det(A) {
  const n = A.length;
  if (n === 1) return A[0][0];
  if (n === 2) return A[0][0] * A[1][1] - A[0][1] * A[1][0];
  if (n === 3) {
    const [a, b, c] = A[0], [d, e, f] = A[1], [g, h, i] = A[2];
    return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  }
  let total = 0;
  for (let j = 0; j < n; j++) {
    if (A[0][j] === 0) continue;
    const M = A.slice(1).map((row) => row.filter((_, k) => k !== j));
    total += (j % 2 ? -1 : 1) * A[0][j] * det(M);
  }
  return total;
}

/** Simetrik 2×2 matrisin öz ayrışımı: elips yarıçapları (1σ) ve açı (radyan). */
export function eig2(A) {
  const a = A[0][0], b = 0.5 * (A[0][1] + A[1][0]), d = A[1][1];
  const tr = a + d;
  const diff = a - d;
  const disc = Math.sqrt(Math.max(0, diff * diff + 4 * b * b));
  const l1 = 0.5 * (tr + disc), l2 = 0.5 * (tr - disc);
  const angle = 0.5 * Math.atan2(2 * b, diff);
  return { l1: Math.max(0, l1), l2: Math.max(0, l2), angle };
}

export function covEllipse2d(P2) {
  const { l1, l2, angle } = eig2(P2);
  return { a: Math.sqrt(l1), b: Math.sqrt(l2), angle, l1, l2 };
}
