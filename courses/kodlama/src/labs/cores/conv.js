// Evrişimli kod (K, g1, g2) — kodlayıcı, kafes, Viterbi (sert/yumuşak), serbest mesafe
// Üretici polinomlar sekizliktir; K bit genişliğinde MSB = g0 (girdi bitinin katsayısı).

export const popcount = (x) => {
  let c = 0;
  while (x) { x &= x - 1; c++; }
  return c;
};
export const parity = (x) => popcount(x) & 1;

/** Sekizlik üretici → K bitlik katsayı dizisi [g0, g1, …, g_{K-1}] (MSB önce). */
export function genBits(g, K) {
  return Array.from({ length: K }, (_, i) => (g >> (K - 1 - i)) & 1);
}

/** Durum s: bit (K−2) = u_{t−1} (en yeni), bit 0 = u_{t−K+1}. */
export function stateMask(g, K) {
  const bits = genBits(g, K);
  let mask = 0;
  for (let i = 1; i < K; i++) {
    if (bits[i]) mask |= 1 << (K - 1 - i);
  }
  return mask;
}

export function outputPair(state, u, K, g1, g2, m1, m2) {
  const b1 = genBits(g1, K)[0];
  const b2 = genBits(g2, K)[0];
  const o1 = (b1 & u) ^ parity(state & m1);
  const o2 = (b2 & u) ^ parity(state & m2);
  return [o1, o2];
}

/** Kodlayıcı: u (bilgi bitleri) → [v1_0, v2_0, v1_1, v2_1, …]. terminate: K−1 sıfır kuyruk. */
export function convEncode(bits, K, g1, g2, { terminate = false } = {}) {
  const m1 = stateMask(g1, K), m2 = stateMask(g2, K);
  const inputs = terminate ? [...bits.map((b) => (b ? 1 : 0)), ...new Array(K - 1).fill(0)] : bits.map((b) => (b ? 1 : 0));
  let state = 0;
  const out = [];
  const states = [0];
  for (const u of inputs) {
    const [o1, o2] = outputPair(state, u, K, g1, g2, m1, m2);
    out.push(o1, o2);
    state = ((state >> 1) | (u << (K - 2))) & ((1 << (K - 1)) - 1);
    states.push(state);
  }
  return { coded: out, states, tail: terminate ? K - 1 : 0 };
}

/** Kafes: durum başına [u=0, u=1] geçişleri. */
export function buildTrellis(K, g1, g2) {
  const S = 1 << (K - 1);
  const m1 = stateMask(g1, K), m2 = stateMask(g2, K);
  const trans = [];
  for (let s = 0; s < S; s++) {
    const row = [];
    for (let u = 0; u < 2; u++) {
      const out = outputPair(s, u, K, g1, g2, m1, m2);
      const next = ((s >> 1) | (u << (K - 2))) & (S - 1);
      row.push({ u, next, out });
    }
    trans.push(row);
  }
  return { S, trans };
}

/**
 * Viterbi çözücü.
 * rx: 2L yumuşak değer (LLR benzeri; pozitif → 0, negatif → 1) ya da hard=true ise 0/1 bitler
 * opts: { hard=false, terminated=false, K, g1, g2, maxSteps }
 * Dönüş: { bits, metric, steps: [{metrics, survivors}], bestPath: [state…], survivorsByStage }
 */
export function viterbiDecode(rx, K, g1, g2, opts = {}) {
  const { hard = false, terminated = false } = opts;
  const { S, trans } = buildTrellis(K, g1, g2);
  const L = Math.floor(rx.length / 2);
  const sign = (b) => (b ? -1 : 1);
  // Dal maliyeti: küçük olan daha iyi
  const branchCost = (out, sym) => {
    if (hard) {
      const r0 = rx[2 * sym] ? 1 : 0, r1 = rx[2 * sym + 1] ? 1 : 0;
      return (out[0] ^ r0) + (out[1] ^ r1);
    }
    // Yumuşak: beklenen işaret (1−2b) ile rx korelasyonunu en büyükle → maliyet = −korelasyon
    const r0 = rx[2 * sym], r1 = rx[2 * sym + 1];
    return -(sign(out[0]) * r0 + sign(out[1]) * r1);
  };
  const metrics = new Float64Array(S).fill(Infinity);
  metrics[0] = 0;
  const steps = [];
  const surv = []; // her adım: her durum için seçilen geçiş {prev, u, out}
  for (let k = 0; k < L; k++) {
    const next = new Float64Array(S).fill(Infinity);
    const picked = new Array(S).fill(null);
    // Hedef durum v'ye gelen iki (state, u) adayı: deterministik sırayla tara
    for (let s = 0; s < S; s++) {
      if (!Number.isFinite(metrics[s])) continue;
      for (let u = 0; u < 2; u++) {
        const t = trans[s][u];
        const m = metrics[s] + branchCost(t.out, k);
        if (m < next[t.next] - 1e-12) {
          next[t.next] = m;
          picked[t.next] = { prev: s, u, out: t.out };
        }
      }
    }
    // İzleyen adım için normalize (sayısal kararlılık)
    let minM = Infinity;
    for (let s = 0; s < S; s++) if (next[s] < minM) minM = next[s];
    for (let s = 0; s < S; s++) if (Number.isFinite(next[s])) next[s] -= minM;
    metrics.set(next);
    surv.push(picked);
    steps.push({ metrics: Array.from(next), survivors: picked.map((p) => (p ? { ...p } : null)) });
  }
  // Son durum: sonlandırılmışsa 0, değilse en iyi
  let best = 0;
  if (terminated) best = 0;
  else {
    let bm = Infinity;
    for (let s = 0; s < S; s++) if (metrics[s] < bm) { bm = metrics[s]; best = s; }
  }
  const bits = new Array(L).fill(0);
  const bestPath = new Array(L + 1).fill(0);
  bestPath[L] = best;
  let st = best;
  for (let k = L - 1; k >= 0; k--) {
    const p = surv[k][st];
    if (!p) break;
    bits[k] = p.u;
    bestPath[k] = p.prev;
    st = p.prev;
  }
  return { bits, metric: metrics[best], steps, bestPath, stateCount: S };
}

/**
 * Serbest mesafe d_free: durum 0'dan çıkıp 0'a ilk kez dönen sıfırdan farklı
 * girdi yolunun en küçük çıkış ağırlığı (Dijkstra; negatif olmayan kenarlar).
 */
export function freeDistance(K, g1, g2, maxStates = 1 << (K - 1)) {
  const { S, trans } = buildTrellis(K, g1, g2);
  // Dijkstra on (state, started) — started=1 once u=1 seen
  const INF = 1e9;
  const dist = Array.from({ length: S }, () => [INF, INF]);
  const used = Array.from({ length: S }, () => [false, false]);
  dist[0][0] = 0;
  for (let iter = 0; iter < 2 * S; iter++) {
    let bs = -1, bu = 0, bd = INF;
    for (let s = 0; s < S; s++) for (let k = 0; k < 2; k++) if (!used[s][k] && dist[s][k] < bd) { bd = dist[s][k]; bs = s; bu = k; }
    if (bs < 0) break;
    used[bs][bu] = true;
    if (bs === 0 && bu === 1) return bd;
    for (let u = 0; u < 2; u++) {
      const t = trans[bs][u];
      const nk = bu | u;
      const w = t.out[0] + t.out[1];
      if (bd + w < dist[t.next][nk]) dist[t.next][nk] = bd + w;
    }
  }
  return dist[0][1];
}

/** Yumuşak kanal benzetimi için BPSK + AWGN (deterministik PRNG). */
export function makeRng(seed = 123456789) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    gauss() {
      let u = 0, v = 0;
      while (u === 0) u = next();
      while (v === 0) v = next();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    },
    bits(n) { return Array.from({ length: n }, () => (next() < 0.5 ? 1 : 0)); },
  };
}
