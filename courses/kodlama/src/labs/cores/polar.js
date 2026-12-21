// Polar kodlar — dönüşüm, BEC/BSC güvenilirlik, SC ve SCL (CRC yardımlı) çözücü
// Arıkan (2009): G_N = G_2^{⊗n}, G_2 = [[1,0],[1,1]]; x = u · G_N

/** N = 2^n; bit dizisi u üzerinde kelebek dönüşümü: x = u · G_N (yerinde kopya). */
export function polarTransform(u) {
  const x = u.slice();
  const N = x.length;
  for (let len = 1; len < N; len <<= 1) {
    for (let i = 0; i < N; i += len << 1) {
      for (let j = 0; j < len; j++) {
        const a = x[i + j], b = x[i + j + len];
        x[i + j] = a ^ b;
        x[i + j + len] = b;
      }
    }
  }
  return x;
}

/** Matris çarpımıyla G_N (küçük N doğrulaması için). */
export function polarMatrix(N) {
  let G = [[1]];
  for (let n = 1; n < N; n <<= 1) {
    const next = Array.from({ length: G.length * 2 }, () => new Array(G.length * 2).fill(0));
    const h = G.length;
    for (let i = 0; i < h; i++) {
      for (let j = 0; j < h; j++) {
        next[i][j] = G[i][j];
        next[i + h][j] = G[i][j];
        next[i + h][j + h] = G[i][j];
      }
    }
    G = next;
  }
  return G;
}

export function polarEncode(infoBits, frozenSet, N) {
  const u = new Array(N).fill(0);
  let k = 0;
  for (let i = 0; i < N; i++) {
    if (!frozenSet[i]) u[i] = infoBits[k++] ? 1 : 0;
  }
  return { u, x: polarTransform(u) };
}

/** BEC(ε) için tam kutuplaşma: Z^- = 2Z − Z², Z^+ = Z². Dizi indeksleri kod bit konumlarıdır. */
export function becZ(eps, n) {
  let arr = [eps];
  for (let lvl = 0; lvl < n; lvl++) {
    const next = [];
    for (const z of arr) {
      next.push(2 * z - z * z, z * z);
    }
    arr = next;
  }
  return arr;
}

/** Genel ikili kanal için Bhattacharyya üst sınırı: Z0 verilir, Z^- ≤ 2Z−Z², Z^+ = Z². */
export function bhattacharyyaZ(z0, n) {
  let arr = [z0];
  for (let lvl = 0; lvl < n; lvl++) {
    const next = [];
    for (const z of arr) next.push(Math.min(1, 2 * z - z * z), z * z);
    arr = next;
  }
  return arr;
}

export function bscBhattacharyya(p) {
  return 2 * Math.sqrt(Math.max(0, p) * (1 - p));
}

/** En güvenilir K konumu bilgi kümesi yapar (küçük Z = iyi kanal). */
export function chooseInfoSet(Z, K) {
  const N = Z.length;
  const idx = Array.from({ length: N }, (_, i) => i).sort((a, b) => (Z[a] - Z[b]) || (b - a));
  const infoIdx = idx.slice(0, K).sort((a, b) => a - b);
  const frozenSet = new Array(N).fill(true);
  infoIdx.forEach((i) => { frozenSet[i] = false; });
  return { infoIdx, frozenSet };
}

const softplus = (x) => (x > 30 ? x : x < -30 ? 0 : Math.log1p(Math.exp(x)));

/** i. bit için SC LLR'i (min-sum f/g), önceki kararlar u[0..i−1] veriliyken. */
function scLlr(y, u, start, len, target) {
  if (len === 1) return y[0];
  const half = len >> 1;
  const left = new Float64Array(half);
  const right = new Float64Array(half);
  if (target < start + half) {
    for (let j = 0; j < half; j++) {
      const a = y[j], b = y[j + half];
      left[j] = (a < 0 ? -1 : 1) * (b < 0 ? -1 : 1) * Math.min(Math.abs(a), Math.abs(b));
    }
    return scLlr(left, u, start, half, target);
  }
  // Sol yarı kararlarından kısmi toplamlar: x_left = u_left · G_half
  const leftU = u.slice(start, start + half);
  const partial = polarTransform(leftU);
  for (let j = 0; j < half; j++) {
    const a = y[j], b = y[j + half];
    right[j] = (partial[j] ? -a : a) + b;
  }
  return scLlr(right, u, start + half, half, target);
}

/** Ardışık iptal (SC) çözücü. llr: + → 0, − → 1 (pozitif LLR 0'ı destekler). */
export function scDecode(llr, frozenSet, N) {
  const u = new Array(N).fill(0);
  const Ls = new Array(N).fill(0);
  for (let i = 0; i < N; i++) {
    const L = scLlr(llr, u, 0, N, i);
    Ls[i] = L;
    u[i] = frozenSet[i] ? 0 : (L >= 0 ? 0 : 1);
  }
  return { u, llrs: Ls };
}

/**
 * Ardışık iptal liste (SCL) çözücü — min-sum LLR, path metric.
 * crc: { width, poly } verilirse liste sonunda CRC'yi geçen en iyi yol seçilir (CA-SCL).
 */
export function sclDecode(llr, frozenSet, N, listSize = 4, crc = null) {
  let paths = [{ u: new Array(N).fill(0), pm: 0, llrs: new Array(N).fill(0) }];
  for (let i = 0; i < N; i++) {
    const next = [];
    for (const p of paths) {
      const L = scLlr(llr, p.u, 0, N, i);
      if (frozenSet[i]) {
        p.u[i] = 0;
        p.llrs[i] = L;
        next.push(p);
      } else {
        for (let b = 0; b <= 1; b++) {
          const pm = p.pm + softplus((b === 0 ? -1 : 1) * L);
          const u = p.u.slice();
          u[i] = b;
          const llrs = p.llrs.slice();
          llrs[i] = L;
          next.push({ u, pm, llrs });
        }
      }
    }
    next.sort((a, b) => a.pm - b.pm);
    paths = next.slice(0, listSize);
  }
  let chosen = paths[0];
  let crcOk = null;
  if (crc) {
    crcOk = paths.map((p) => crcCheck(infoBitsOf(p.u, frozenSet), crc.width, crc.poly));
    const goodIdx = crcOk.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    chosen = goodIdx.length ? paths[Math.min(...goodIdx)] : paths[0];
  }
  return { u: chosen.u, pm: chosen.pm, survivors: paths.length, crcOk, paths };
}

export function infoBitsOf(u, frozenSet) {
  const out = [];
  for (let i = 0; i < u.length; i++) if (!frozenSet[i]) out.push(u[i]);
  return out;
}

/** CRC — mesaj bitlerine width bit CRC ekler (polinom leading bit dahil, ör. 0x13 = x⁴+x+1). */
export function crcAppend(bits, width = 4, poly = 0x13) {
  const mask = (1 << width) - 1;
  // Tam polinom bölmesi: M(x)·x^width mod G(x)
  let r = 0;
  const msg = [...bits.map((b) => (b ? 1 : 0)), ...new Array(width).fill(0)];
  for (const b of msg) {
    r = (r << 1) | b;
    if (r & (1 << width)) r ^= poly;
  }
  const crc = r & mask;
  const crcBits = Array.from({ length: width }, (_, i) => (crc >> (width - 1 - i)) & 1);
  return [...bits.map((b) => (b ? 1 : 0)), ...crcBits];
}

export function crcCheck(bits, width = 4, poly = 0x13) {
  let r = 0;
  for (const b of bits) {
    r = (r << 1) | (b ? 1 : 0);
    if (r & (1 << width)) r ^= poly;
  }
  return (r & ((1 << width) - 1)) === 0;
}

/** BSC benzetimi: x → { received (0/1), llr }. */
export function bscChannel(x, p, rng) {
  const lc = Math.log((1 - Math.min(0.499, Math.max(1e-6, p))) / Math.min(0.499, Math.max(1e-6, p)));
  const received = x.map((b) => ((rng.next() < p ? 1 : 0) ^ b));
  const llr = received.map((b) => (b ? -lc : lc));
  return { received, llr };
}

/** BEC benzetimi: silinen bitler LLR=0, diğerleri ±Lc. */
export function becChannel(x, eps, rng, Lc = 24) {
  const erased = x.map(() => rng.next() < eps);
  const llr = x.map((b, i) => (erased[i] ? 0 : (b ? -Lc : Lc)));
  return { erased, llr };
}

/** Deterministik PRNG (mulberry32). */
export function makeRng(seed = 2026) {
  let s = seed >>> 0;
  return {
    next() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    bits(n) { return Array.from({ length: n }, () => (this.next() < 0.5 ? 1 : 0)); },
  };
}

/** Tek çerçeve için SC / SCL / CA-SCL benzetimi. */
export function polarSimulate({ N = 16, K = 8, eps = 0.1, channel = 'bec', trials = 200, listSize = 4, crcWidth = 4,
  crcPoly = 0x13, seed = 7, useCrc = true }) {
  const n = Math.log2(N);
  const Z = channel === 'bec' ? becZ(eps, n) : bhattacharyyaZ(bscBhattacharyya(eps), n);
  const { frozenSet } = chooseInfoSet(Z, K);
  const rng = makeRng(seed);
  const dataK = useCrc ? K - crcWidth : K;
  let scErr = 0, sclErr = 0, cascErr = 0;
  const snapshots = [];
  for (let t = 0; t < trials; t++) {
    const data = rng.bits(dataK);
    const info = useCrc ? crcAppend(data, crcWidth, crcPoly) : data;
    const { x } = polarEncode(info, frozenSet, N);
    const ch = channel === 'bec' ? becChannel(x, eps, rng) : bscChannel(x, eps, rng);
    const sc = scDecode(ch.llr, frozenSet, N);
    const scl = sclDecode(ch.llr, frozenSet, N, listSize, null);
    const casc = useCrc ? sclDecode(ch.llr, frozenSet, N, listSize, { width: crcWidth, poly: crcPoly }) : scl;
    const infoEqual = (u) => infoBitsOf(u, frozenSet).join('') === info.join('');
    if (!infoEqual(sc.u)) scErr++;
    if (!infoEqual(scl.u)) sclErr++;
    if (!infoEqual(casc.u)) cascErr++;
    if (t < 1) snapshots.push({ data, info, x, ch, sc, scl, casc });
  }
  return { N, K, eps, channel, trials, listSize, useCrc, scErr, sclErr, cascErr, Z, frozenSet, snapshots };
}
