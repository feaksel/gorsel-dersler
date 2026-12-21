// Küçük (20, 8) düzenli LDPC kodu — girth 6, (dv=3, dc=5), d_min=4
// H_REG: 12×20 düzenli çizge (her sütun 3, her satır 5 bir); H_SYS: sistemli sıra [bilgi 8 | parite 12]
// Kod: (dv=3, dc=5) → tasarım oranı 1 − 3/5 = 0.4; gerçek boyutlar (20,8)

export const H_REG = [
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0],
  [0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0],
  [1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
  [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
  [0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 1],
];

// Sistemli sıra: [veri 8 | parite 12]; H_SYS = H_REG sütunları [12..19, 0..11]
export const H_SYS = [
  [0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
  [0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0],
  [0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  [0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1],
];

// Sistemli üretici G = [I_8 | P^T] (8×20)
export const G_SYS = [
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1],
  [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 1, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0],
];

export const LDPC_N = 20;
export const LDPC_K = 8;

// Kenar listeleri (Tanner çizgesi ve BP için): değişken → denetim komşuları
export const VAR_ADJ = Array.from({ length: LDPC_N }, (_, v) => {
  const out = [];
  for (let c = 0; c < H_SYS.length; c++) if (H_SYS[c][v]) out.push(c);
  return out;
});
export const CHECK_ADJ = H_SYS.map((row) => row.map((b, v) => (b ? v : -1)).filter((v) => v >= 0));

/** 8 bilgi biti → 20 bitlik sistemli kod kelimesi. */
export function ldpcEncode(msg) {
  const cw = new Array(LDPC_N).fill(0);
  for (let i = 0; i < LDPC_K; i++) {
    if (msg[i]) for (let j = 0; j < LDPC_N; j++) cw[j] ^= G_SYS[i][j];
  }
  return cw;
}

export function ldpcSyndrome(bits, H = H_SYS) {
  const s = [];
  for (const row of H) {
    let x = 0;
    for (let j = 0; j < row.length; j++) x ^= row[j] & bits[j];
    s.push(x);
  }
  return s;
}

const softplus = (x) => (x > 30 ? x : x < -30 ? 0 : Math.log1p(Math.exp(x)));

/**
 * İnanç yayılımı (flooding).
 * llr[i] = log P(x_i=0)/P(x_i=1) (pozitif → 0).
 * opts: { maxIter=30, mode='sum-product'|'min-sum', alpha=0.75, damping=0 }
 */
export function ldpcDecodeBP(llr, opts = {}) {
  const { maxIter = 30, mode = 'sum-product', alpha = 0.75, damping = 0 } = opts;
  const m = H_SYS.length;
  const n = LDPC_N;
  // Mesajlar: c2v[c][i] denetim c → değişken v (komşuluk indeksi); v2c[v][j] değişken v → denetim c
  const c2v = Array.from({ length: m }, (_, c) => new Array(CHECK_ADJ[c].length).fill(0));
  const v2c = Array.from({ length: n }, (_, v) => new Array(VAR_ADJ[v].length).fill(0));
  // İndeks haritaları
  const vIndex = Array.from({ length: n }, (_, v) => VAR_ADJ[v].map((c) => CHECK_ADJ[c].indexOf(v)));
  const cIndex = Array.from({ length: m }, (_, c) => CHECK_ADJ[c].map((v) => VAR_ADJ[v].indexOf(c)));
  const history = [];
  let hard = new Array(n).fill(0);
  let totalLlr = llr.slice();
  let ok = false;
  for (let iter = 0; iter <= maxIter; iter++) {
    if (iter > 0) {
      // Değişken → denetim
      for (let v = 0; v < n; v++) {
        let sumAll = llr[v];
        for (let j = 0; j < VAR_ADJ[v].length; j++) sumAll += c2v[VAR_ADJ[v][j]][vIndex[v][j]];
        for (let j = 0; j < VAR_ADJ[v].length; j++) {
          const c = VAR_ADJ[v][j];
          const incoming = c2v[c][vIndex[v][j]];
          v2c[v][j] = sumAll - incoming;
        }
      }
      // Denetim → değişken
      const nextC2v = c2v.map((row) => row.slice());
      for (let c = 0; c < m; c++) {
        const deg = CHECK_ADJ[c].length;
        const inc = new Array(deg);
        for (let k = 0; k < deg; k++) { const v = CHECK_ADJ[c][k]; inc[k] = v2c[v][cIndex[c][k]]; }
        for (let k = 0; k < deg; k++) {
          const others = [];
          for (let j = 0; j < deg; j++) if (j !== k) others.push(inc[j]);
          let out;
          if (mode === 'min-sum') {
            let sign = 1, minAbs = Infinity;
            for (const x of others) {
              if (x < 0) sign = -sign;
              const ax = Math.abs(x);
              if (ax < minAbs) minAbs = ax;
            }
            out = alpha * sign * minAbs;
          } else {
            // Sum-product: 2 atanh(Π tanh(x/2)) — sayısal olarak güvenli sınırlama
            let prod = 1;
            for (const x of others) {
              const t = Math.tanh(Math.max(-30, Math.min(30, x / 2)));
              prod *= t;
            }
            const clipped = Math.max(-0.999999999, Math.min(0.999999999, prod));
            out = 2 * Math.atanh(clipped);
          }
          nextC2v[c][k] = damping > 0 ? (1 - damping) * out + damping * c2v[c][k] : out;
        }
      }
      for (let c = 0; c < m; c++) c2v[c] = nextC2v[c];
    }
    totalLlr = llr.slice();
    for (let v = 0; v < n; v++) {
      for (let j = 0; j < VAR_ADJ[v].length; j++) totalLlr[v] += c2v[VAR_ADJ[v][j]][vIndex[v][j]];
    }
    hard = totalLlr.map((x) => (x < 0 ? 1 : 0));
    const syn = ldpcSyndrome(hard);
    ok = syn.every((x) => x === 0);
    history.push({ iter, hard: hard.slice(), totalLlr: totalLlr.slice(), syndrome: syn, ok, c2v: c2v.map((row) => row.slice()) });
    if (ok) break;
  }
  return { hard, llr: totalLlr, iterations: history.length - 1, ok, history };
}

/** BPSK + AWGN kanal LLR'i: bit 0 → +1, 1 → −1; llr = 2y/σ² (channel LLR). */
export function awgnLlrFromBits(bits, sigma, rng) {
  const llr = new Array(bits.length);
  for (let i = 0; i < bits.length; i++) {
    const x = bits[i] ? -1 : 1;
    const y = x + sigma * rng.gauss();
    llr[i] = 2 * y / (sigma * sigma);
  }
  return llr;
}

/** Deterministik PRNG (Gaussian dahil). */
export function makeRng(seed = 12345) {
  let s = seed >>> 0;
  return {
    next() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    gauss() {
      let u = 0, v = 0;
      while (u === 0) u = this.next();
      while (v === 0) v = this.next();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    },
    bits(n) { return Array.from({ length: n }, () => (this.next() < 0.5 ? 1 : 0)); },
  };
}
